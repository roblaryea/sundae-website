'use client';

import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import proofCopy from '@/content/workflow-proof.json';
import { getCoreNavigation } from '@/lib/coreNavigation';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import styles from './Footer.module.css';
import videoCopy from '@/content/product-walkthroughs.json';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './ui/Button';
import { useCta } from '@/lib/cta';
import { PRICING_URL } from '@/lib/links';
import { appendCampaign } from '@/lib/campaign';
import { getAccessRequestCopy } from '@/lib/accessRequestCopy';
import { crewNavLocales } from '@/lib/crewNavLocales';
import { useWebsiteI18n } from './i18n/LocaleProvider';
import { LocaleSwitcher } from './i18n/LocaleSwitcher';
import { localizeWebsiteHref, parseWebsiteLocaleFromPathname } from '@/lib/i18n';
import { SundaeLogotype } from './ui/SundaeLogotype';

type FooterLink = {
  name: string;
  href: string;
  description?: string;
};

type FooterResourceLink = FooterLink & {
  tracked?: boolean;
};

// Only mobile headings are disclosures. Desktop headings are static or
// direct links, so there are no redundant tab stops or false collapsed states.
function FooterGroup({ id, label, href, children }: {
  id: string;
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const controls = `footer-${id}`;
  const parent = href && <Link href={href}>{label}<ArrowRight size={15} aria-hidden /></Link>;
  return (
    <section className={styles.group}>
      <h3>
        <span className={styles.heading}>{parent || label}</span>
        <button
          type="button"
          aria-controls={controls}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {label}<ChevronDown size={18} aria-hidden />
        </button>
      </h3>
      <div id={controls} className={styles.links} data-expanded={expanded}>
        {parent && <div className={styles.mobileParent}>{parent}</div>}
        {children}
      </div>
    </section>
  );
}

const Footer = () => {
  const { locale, messages } = useWebsiteI18n();
  const footer = messages.footer;
  const brand = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand;
  const nav = messages.navbar;
  const cta = useCta();
  const currentYear = new Date().getFullYear();
  const localizeHref = (href: string) => localizeWebsiteHref(href, locale);
  const pathname = usePathname() ?? '/';
  // All other pages have their own closing action.
  const showPreCta = parseWebsiteLocaleFromPathname(pathname).pathname === '/faq';

  // Show ALL pillars (incl. Foresight) so the footer stays in sync with the
  // header's product menu - both read from navbar.pillars.
  const pillarLinks = [
    ...getCoreNavigation(nav.pillars, locale).map((item) => ({ name: item.name, href: item.href })),
  ];

  // plansList already carries every purchasable line (Foresight & Action, Core,
  // Crew). The old extra row pointed at /report-vs-core, a comparison between
  // the retired Report ladder and Core that price book v1.7 leaves with nothing
  // to compare, so the row is gone rather than repointed at a duplicate.
  const planLinks = [
    ...nav.plansList.map((item) => ({ name: item.name, href: item.href })),
  ];

  // Sundae Crew operational modules — mirrors the header's "Sundae Crew" group.
  // Uses the 22-locale crewNavLocales source (same as the navbar) so the footer
  // stays in sync and never crashes on a locale missing nav.crewList.
  const cn = crewNavLocales[locale as keyof typeof crewNavLocales] ?? crewNavLocales.en;
  const crewLinks = [
    ...cn.crewList.map((item) => ({ name: item.name, href: item.href })),
    { name: operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links.tasks, href: '/restaurant-task-management' },
    { name: operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links.logbook, href: '/restaurant-logbook' },
    { name: operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links.tips, href: '/restaurant-tip-management' },
  ];

  const solutionsBySegment: ReadonlyArray<FooterLink> = nav.solutionsSegments;

  const solutionsByRole: ReadonlyArray<FooterLink> = nav.solutionsRoles;

  const resourceLinks: ReadonlyArray<FooterResourceLink> = [
    { name: videoCopy[locale as keyof typeof videoCopy].label, href: '/resources/product-walkthroughs' },
    ...nav.resourcesList.map(item => ({ ...item, tracked: item.href === '/tools' })),
    ...footer.extraResources,
    { name: `${operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links.comparison} · Restaurant365`, href: '/restaurant365-alternative' },
  ];

  const companyLinks: ReadonlyArray<FooterLink> = [{ name: proofCopy[locale as keyof typeof proofCopy].whySundae, href: '/why-sundae' }, ...footer.companyLinks.filter(item => item.href !== '/why-sundae')];

  const list = (items: readonly FooterResourceLink[]) => (
    <ul>
      {items.map(link => (
        <li key={link.href}>
          {link.tracked ? (
            <Button
              href={localizeHref(link.href)}
              trackingLabel="view_tools_footer"
              trackingMetadata={{ location: 'footer', destination: localizeHref(link.href) }}
              variant="ghost"
              size="sm"
            >
              {link.name}
            </Button>
          ) : (
            <Link href={localizeHref(link.href)}>{link.name}</Link>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Pre-footer CTA - suppressed on pages that ship their own closing CTA
          (home, /solutions hub, /solutions/* persona pages) to avoid stacking
          two competing CTA blocks at the bottom of the page. */}
      {showPreCta && (
        <div className="border-b border-[var(--border-default)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3 tracking-tight">
              {footer.readyTitle}
            </h2>
            <p className="text-[var(--text-muted)] mb-8 max-w-xl mx-auto text-base">
              {footer.readyDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => cta(localizeHref("/demo"), "book_demo_footer", { location: "footer" })}
              >
                {footer.bookDemo}
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                href={localizeHref("/get-started")}
              >
                {getAccessRequestCopy(locale).title}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.inner}>
        <div className={styles.signature}>
          <div className={styles.signatureBrand}>
            <Link href={localizeHref('/')} aria-label={brand.title}>
              <SundaeLogotype />
            </Link>
            <p><span>{brand.homeHeadline}</span>{' '}<span>{brand.homeTagline}</span>{' '}<em>{brand.homeOutcome}</em></p>
          </div>
          <div className={styles.social}>
              <a
                href="https://x.com/sundae_io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Follow Sundae on X (formerly Twitter)"
              >
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/sundae-io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Follow Sundae on LinkedIn"
              >
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Sundae_io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Subscribe to Sundae on YouTube"
              >
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
          </div>
        </div>
        <div className={styles.directory}>
          <FooterGroup id="core" label="Sundae Core" href={localizeHref('/core')}>
            {list(pillarLinks)}
          </FooterGroup>
          <FooterGroup id="crew" label="Sundae Crew" href={localizeHref('/crew')}>
            {list(crewLinks)}
          </FooterGroup>
          <FooterGroup id="solutions" label={footer.sectionSolutions} href={localizeHref('/solutions')}>
            {list(solutionsBySegment)}
            {list(solutionsByRole)}
          </FooterGroup>
          <FooterGroup id="resources" label={footer.sectionResources}>
            {list(resourceLinks)}
          </FooterGroup>
          <FooterGroup id="company" label={footer.sectionCompany}>
            {list(companyLinks)}
          </FooterGroup>
          <FooterGroup id="product" label={footer.sectionProduct} href={localizeHref('/product')}>
            <Link href={localizeHref('/restaurant-management-platform')}>
              {operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links.platform}
            </Link>
            <a
              href={PRICING_URL}
              onClick={event => { event.currentTarget.href = appendCampaign(PRICING_URL); }}
            >
              {footer.pricing}<ArrowUpRight size={15} aria-hidden />
            </a>
            {list(planLinks)}
          </FooterGroup>
        </div>
        <div className={styles.legal}>
          <div className={styles.locale}>
            <LocaleSwitcher />
            <span>{footer.global} · {footer.allCurrencies}</span>
          </div>
          <p>&copy; {currentYear} Sundae. {footer.copyrightSuffix}</p>
          <div className="flex items-center gap-5">
            <Link href={localizeHref('/privacy')}>{footer.privacy}</Link>
            <Link href={localizeHref('/terms')}>{footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
