'use client';

import discoveryCopy from '@/content/discovery-navigation.json';
import videoCopy from '@/content/product-walkthroughs.json';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import { SundaeLogotype } from './ui/SundaeLogotype';
import { trackCta, useCta } from '@/lib/cta';
import { PRICING_URL } from '@/lib/links';
import { appendCampaign } from '@/lib/campaign';
import { ThemeToggle } from './ui/ThemeToggle';
import { useWebsiteI18n } from './i18n/LocaleProvider';
import { LocaleSwitcher } from './i18n/LocaleSwitcher';
import { localizeWebsiteHref } from '@/lib/i18n';
import { crewNavLocales } from '@/lib/crewNavLocales';
import storyCopy from '@/content/platform-story.json';
import closerCopy from '@/content/positioning-closer.json';
import proofCopy from '@/content/workflow-proof.json';
import { getCoreNavigation } from '@/lib/coreNavigation';
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';

type NavbarLink = {
  name: string;
  href: string;
  description?: string;
};

type MenuId = 'product' | 'solutions' | 'resources';

// Navigation disclosures use normal links and Tab order. Arrow keys are a
// shortcut, not a requirement for exploring the links.
function Disclosure({ id, title, active, onChange, children }: {
  id: MenuId;
  title: string;
  active: MenuId | null;
  onChange: (id: MenuId | null) => void;
  children: React.ReactNode;
}) {
  const open = active === id;
  const trigger = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const preview = useRef(false);
  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  useEffect(() => cancelHover, []);

  const handleKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      cancelHover();
      if (open) {
        event.preventDefault();
        onChange(null);
        trigger.current?.focus();
      }
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    cancelHover();
    preview.current = false;
    onChange(id);
    const down = event.key === 'ArrowDown';
    requestAnimationFrame(() => {
      const items = Array.from(links.current?.querySelectorAll('a') ?? []);
      const current = items.findIndex(item => item === document.activeElement);
      const next = current < 0 ? (down ? 0 : -1) : current + (down ? 1 : -1);
      items.at(next % items.length)?.focus();
    });
  };

  return (
    <div
      className={styles.disclosure}
      data-menu={id}
      onKeyDown={handleKeys}
      onPointerEnter={event => {
        if (event.pointerType !== 'mouse' || open) return;
        hoverTimer.current = window.setTimeout(() => {
          preview.current = true;
          onChange(id);
        }, 150);
      }}
      onPointerLeave={event => {
        cancelHover();
        // Pointer movement must not dismiss a disclosure being used by keyboard.
        if (event.pointerType === 'mouse' && open && !event.currentTarget.contains(document.activeElement)) onChange(null);
      }}
      onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) onChange(null);
      }}
    >
      <button
        ref={trigger}
        type="button"
        onClick={event => {
          cancelHover();
          // A click after pausing over a trigger should keep its preview open.
          const keepOpen = event.detail > 0 && preview.current;
          preview.current = false;
          onChange(open && !keepOpen ? null : id);
        }}
        aria-controls={`nav-${id}`}
        aria-expanded={open}
      >
        {title}
        <ChevronDown size={14} aria-hidden />
      </button>
      <div ref={links} id={`nav-${id}`} className={styles.panel} hidden={!open}>
        {open && <div className={styles.sheet}>{children}</div>}
      </div>
    </div>
  );
}

// Mobile Accordion Section Component
interface AccordionSectionProps {
  title: string;
  id: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const AccordionSection = ({ title, id, isExpanded, onToggle, children }: AccordionSectionProps) => {
  const headerId = `accordion-header-${id}`;
  const contentId = `accordion-content-${id}`;
  
  return (
    <div className="border-b border-[var(--border-default)]">
      <button
        type="button"
        id={headerId}
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 px-4 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5C4D]"
        aria-expanded={isExpanded}
        aria-controls={contentId}
      >
        <span className="text-lg font-semibold text-[var(--text-display)]">
          {title}
        </span>
        <ChevronDown size={18} aria-hidden />
      </button>
      {/* Grid-based expand/collapse for smooth animation without clipping */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={headerId}
        className="grid transition-all duration-200 ease-out"
        style={{
          gridTemplateRows: isExpanded ? '1fr' : '0fr',
        }}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
      >
        <div className="overflow-hidden">
          <div className="pb-2 ps-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

// Mobile Nav Link Component
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
  isHighlighted?: boolean;
  dataAttributes?: Record<string, string>;
}

const MobileNavLink = ({ href, children, onClick, isHighlighted = false, dataAttributes = {} }: NavLinkProps) => (
  <Link
    href={href}
    onClick={onClick}
    className={`block min-h-11 w-full break-words px-4 py-2.5 text-start text-sm font-medium leading-6 transition-colors duration-150 ${
      isHighlighted
        ? 'text-[var(--nav-accent)] hover:bg-[var(--surface-hover)]'
        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
    }`}
    {...dataAttributes}
  >
    {children}
  </Link>
);

const Navbar = () => {
  const { locale, messages } = useWebsiteI18n();
  const nav = messages.navbar;
  const cta = useCta();
  // Crew + Core nav labels come from a per-locale source (the i18n.ts navbar
  // blocks predate these fields), so every locale gets them translated.
  const cn = crewNavLocales[locale as keyof typeof crewNavLocales] ?? crewNavLocales.en;
  const workflow = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links;
  const story = storyCopy[locale as keyof typeof storyCopy];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const [activeDropdown, setActiveDropdown] = useState<MenuId | null>(null);
  const desktopNav = useRef<HTMLDivElement>(null);
  const mobileOpener = useRef<HTMLButtonElement>(null);
  
  // Show every destination on first open, even on short screens.
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    product: false,
    solutions: false,
    resources: false,
    core: false,
    crew: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open - works globally on all pages
  useEffect(() => {
    if (isMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;
      const scrollY = window.scrollY;
      
      // Calculate scrollbar width to prevent layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      
      // Lock scroll and preserve position
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      document.body.classList.add('mobile-menu-open');

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        document.body.classList.remove('mobile-menu-open');
        window.scrollTo({ top: scrollY, behavior: 'instant' });
      };
    }
  }, [isMenuOpen]);

  // Keep keyboard focus in the modal and return it to the opener on close.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousFocus = mobileOpener.current;
    const desktopControls = desktopNav.current;
    const frame = requestAnimationFrame(() => mobileCloseRef.current?.focus({ preventScroll: true }));
    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const dialog = mobileDialogRef.current;
      if (!dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(el => el.tabIndex >= 0 && el.getClientRects().length > 0 && !el.closest('[inert], [aria-hidden="true"]'));
      const first = controls[0];
      const last = controls.at(-1);
      const outside = !dialog.contains(document.activeElement);
      if (first && ((!event.shiftKey && (document.activeElement === last || outside)) || (event.shiftKey && (document.activeElement === first || outside)))) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus({ preventScroll: true });
      }
    };
    const desktop = window.matchMedia('(min-width: 80rem)');
    const closeOnDesktop = () => { if (desktop.matches) setIsMenuOpen(false); };
    document.addEventListener('keydown', handleTab, true);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleTab, true);
      desktop.removeEventListener('change', closeOnDesktop);
      // The mobile opener is hidden after resizing to desktop. Restore focus to
      // a visible desktop control instead of leaving it inside the closed drawer.
      const returnFocus = desktop.matches
        ? desktopControls?.querySelector<HTMLElement>('button, a')
        : previousFocus;
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!activeDropdown && !isMenuOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!desktopNav.current?.contains(event.target as Node)) setActiveDropdown(null);
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setIsMenuOpen(false);
      setActiveDropdown(null);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [activeDropdown, isMenuOpen]);

  // Toggle accordion section
  const toggleSection = useCallback((section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  // Close menu and navigate
  const handleMobileNavClick = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Six Intelligence Layers
  const pillars: ReadonlyArray<NavbarLink> = getCoreNavigation(nav.pillars, locale);

  // Sundae Crew operational modules (Product → Sundae Crew group)
  const crewFunctions: Record<string, string> = {
    '/crew/scheduling': discoveryCopy[locale as keyof typeof discoveryCopy].scheduling,
    '/crew/time-attendance': discoveryCopy[locale as keyof typeof discoveryCopy].attendance,
    '/crew/payroll': discoveryCopy[locale as keyof typeof discoveryCopy].payroll,
    '/crew/people': discoveryCopy[locale as keyof typeof discoveryCopy].people,
    '/crew/people-intelligence': discoveryCopy[locale as keyof typeof discoveryCopy].workforce,
  };
  const crewLinks: ReadonlyArray<NavbarLink> = cn.crewList.map(link => ({ ...link, description: crewFunctions[link.href] ?? link.description }));
  const workflowLinks = [
    { name: workflow.tasks, href: '/restaurant-task-management' },
    { name: workflow.logbook, href: '/restaurant-logbook' },
    { name: workflow.tips, href: '/restaurant-tip-management' },
  ];

  // Solutions organized by category
  const solutionsSegments: ReadonlyArray<NavbarLink> = nav.solutionsSegments;

  const solutionsRoles: ReadonlyArray<NavbarLink> = nav.solutionsRoles;

  const securityLink = messages.footer.companyLinks.find(item => item.href === '/security');
  const resources: ReadonlyArray<NavbarLink> = [...new Map<string, NavbarLink>([
    { name: videoCopy[locale as keyof typeof videoCopy].label, href: '/resources/product-walkthroughs' },
    { name: nav.about, href: '/about' },
    ...nav.resourcesList,
    ...(securityLink ? [securityLink] : []),
  ].map(item => [item.href, item])).values()];
  const localizeHref = (href: string) => localizeWebsiteHref(href, locale);

  const groups: { id: string; name: string; role: string; links: readonly NavbarLink[] }[] = [
    { id: 'core', name: 'Sundae Core', role: story.coreRole, links: pillars },
    { id: 'crew', name: 'Sundae Crew', role: story.crewRole, links: [...crewLinks, ...workflowLinks] },
  ];
  const disclosure = { active: activeDropdown, onChange: setActiveDropdown };
  const closeDesktop = () => setActiveDropdown(null);

  const links = (items: readonly NavbarLink[]) => items.map(item => (
    <Link key={item.href} href={localizeHref(item.href)} onClick={closeDesktop} className={styles.item}>
      <span>{item.name}</span>
      {item.description && <small>{item.description}</small>}
    </Link>
  ));

  const action = (type: 'demo' | 'sign-in', mobile = false) => {
    const destination = localizeHref('/' + type);
    const label = type === 'demo'
      ? (mobile ? 'book_demo_mobile_nav' : 'book_demo_navbar')
      : (mobile ? 'sign_in_mobile_nav' : 'sign_in_navbar');
    const location = mobile ? 'mobile-nav' : 'navbar';
    return (
      <a
        href={destination}
        className={type === 'demo' ? styles.demo : styles.signIn}
        data-cta={label}
        data-source={location}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            event.currentTarget.href = appendCampaign(destination);
            trackCta(label, { destination, location });
            return;
          }
          event.preventDefault();
          if (mobile) handleMobileNavClick();
          // Preserve a partially completed booking and any pricing selection.
          if (type === 'demo' && window.location.pathname === destination) {
            trackCta(label, { destination, location });
            requestAnimationFrame(() => document.getElementById('demo-form')?.scrollIntoView());
            return;
          }
          cta(destination, label, { location });
        }}
      >
        {type === 'demo' ? nav.bookDemo : nav.signIn}
      </a>
    );
  };

  const pricingLink = (placement: 'desktop' | 'mobile') => (
    <a
      href={PRICING_URL}
      data-pricing-link={placement}
      onClick={event => {
        event.currentTarget.href = appendCampaign(PRICING_URL);
        trackCta('nav_pricing', { destination: PRICING_URL, placement });
        handleMobileNavClick();
        closeDesktop();
      }}
    >
      {nav.pricing}
      <ArrowUpRight size={15} aria-hidden />
    </a>
  );

  return (
    <nav className={styles.nav} data-scrolled={isScrolled}>
      {/* Keep the backdrop filter off the containing block of the fixed drawer. */}
      <div aria-hidden className={styles.surface} />
      <div className={styles.row}>
        <Link href={localizeHref('/')} className={styles.brand} aria-label={operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.title}>
          <SundaeLogotype />
        </Link>

        <div data-site-navigation="desktop" ref={desktopNav} className={styles.desktop}>
          <Disclosure id="product" title={nav.products} {...disclosure}>
            <Link href={localizeHref('/product')} onClick={closeDesktop} className={styles.overview}>
              {workflow.platform}<ArrowRight size={18} aria-hidden />
            </Link>
            <div className={styles.columns} data-desktop-product-groups>
              {groups.map(group => (
                <div key={group.id} data-nav-offering={group.id}>
                  <Link href={localizeHref(`/${group.id}`)} onClick={closeDesktop} className={styles.product}>
                    <span>{group.name}<ArrowRight size={17} aria-hidden /></span>
                    <small>{group.role}</small>
                  </Link>
                  <div className="grid grid-cols-2">{links(group.links)}</div>
                </div>
              ))}
            </div>
          </Disclosure>
          <Disclosure id="solutions" title={nav.solutions} {...disclosure}>
            <Link href={localizeHref('/solutions')} onClick={closeDesktop} className={styles.overview} data-solutions-overview="desktop">
              {closerCopy[locale as keyof typeof closerCopy].overview}<ArrowRight size={18} aria-hidden />
            </Link>
            <div className={styles.columns}>
              <div><h3>{nav.bySegment}</h3>{links(solutionsSegments)}</div>
              <div><h3>{nav.byRole}</h3>{links(solutionsRoles)}</div>
            </div>
          </Disclosure>
          {pricingLink('desktop')}
          <Link href={localizeHref('/why-sundae')}>
            {proofCopy[locale as keyof typeof proofCopy].whySundae}
          </Link>
          <Disclosure id="resources" title={nav.resources} {...disclosure}>
            <h3>{nav.learn}</h3>
            {links(resources)}
          </Disclosure>
        </div>

        <div className={styles.actions}>
          <LocaleSwitcher />
          <ThemeToggle />
          {action('sign-in')}
          {action('demo')}
        </div>

        <div className={styles.mobileActions}>
          {action('demo', true)}
          <button
            ref={mobileOpener}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label={nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={24} aria-hidden />
          </button>
        </div>
      </div>

      {/* Mobile Menu Full-Screen Drawer */}
      <div
        ref={mobileDialogRef}
        className={`fixed inset-0 z-[60] xl:hidden transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-modal="true"
        role="dialog"
        aria-label={nav.mobileNavigation}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        {/* Backdrop Overlay */}
        <button
          type="button"
          className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
          aria-label={nav.closeNavigation}
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* Slide-in Drawer Panel */}
        <nav
          id="mobile-menu"
          className={`${styles.drawer} absolute inset-y-0 end-0 w-full max-w-md h-dvh bg-[var(--navy)] shadow-[0_0_60px_rgba(0,0,0,0.5)] flex flex-col transform transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
          }`}
        >
          {/* Drawer Header with Close Button */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--border-default)] flex-shrink-0">
            <span className="flex items-center gap-2.5">
              <SundaeLogotype className="text-[24px] text-[#FBF8F4] [html.light_&]:text-[#2A2320]" />
            </span>
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-[var(--surface-hover)] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C4D]"
              aria-label={nav.closeNavigation}
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          {/* Scrollable Menu Content - iOS momentum scrolling */}
          <div
            className={styles.mobileLinks}
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Products Section */}
            <AccordionSection
              title={nav.products}
              id="product"
              isExpanded={expandedSections.product}
              onToggle={() => toggleSection('product')}
            >
              <MobileNavLink href={localizeHref('/product')} onClick={handleMobileNavClick} isHighlighted>
                {workflow.platform}
              </MobileNavLink>
              {groups.map(group => (
                <div key={group.id} className="border-b border-[var(--border-default)]" data-mobile-nav-offering={group.id}>
                  <div className="flex items-center gap-2 pe-3">
                    <Link href={localizeHref(`/${group.id}`)} onClick={handleMobileNavClick} className="min-w-0 flex-1 px-4 py-4 text-sm font-semibold text-[var(--text-primary)]">
                      <span className="flex items-center gap-2">{group.name}<ArrowRight size={15} aria-hidden /></span>
                      <span className="mt-1 block text-[13px] font-normal leading-relaxed text-[var(--text-secondary)]">{group.role}</span>
                    </Link>
                    <button type="button" id={`accordion-header-${group.id}`} aria-label={group.name} aria-expanded={expandedSections[group.id]} aria-controls={`accordion-content-${group.id}`} onClick={() => toggleSection(group.id)} className="rounded-lg p-3 text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-[var(--warm-coral)]">
                      <ChevronDown size={18} aria-hidden />
                    </button>
                  </div>
                  <div id={`accordion-content-${group.id}`} className="ms-4 border-s border-[var(--border-default)] pb-2 ps-1" hidden={!expandedSections[group.id]} inert={!expandedSections[group.id]}>
                    {group.links.map(link => <MobileNavLink key={link.href} href={localizeHref(link.href)} onClick={handleMobileNavClick}><span className="block">{link.name}</span>{link.description && <span className="mt-0.5 block text-[13px] font-normal leading-snug text-[var(--text-secondary)]">{link.description}</span>}</MobileNavLink>)}
                  </div>
                </div>
              ))}
            </AccordionSection>

            {/* Solutions Section */}
            <AccordionSection
              title={nav.solutions}
              id="solutions"
              isExpanded={expandedSections.solutions}
              onToggle={() => toggleSection('solutions')}
            >
              <MobileNavLink href={localizeHref('/solutions')} onClick={handleMobileNavClick}>
                {closerCopy[locale as keyof typeof closerCopy].overview}
              </MobileNavLink>
              <div className="px-4 pt-1 pb-1">
                <span className="eyebrow text-[var(--text-muted)]">{nav.bySegment}</span>
              </div>
              <div className="ms-4 border-s border-[var(--border-default)] ps-1">
              {solutionsSegments.map((solution) => (
                <MobileNavLink
                  key={solution.name}
                  href={localizeHref(solution.href)}
                  onClick={handleMobileNavClick}
                >
                  {solution.name}
                </MobileNavLink>
              ))}
              </div>
              <div className="border-t border-[var(--border-default)] my-2 mx-4"></div>
              <div className="px-4 pt-1 pb-1">
                <span className="eyebrow text-[var(--text-muted)]">{nav.byRole}</span>
              </div>
              <div className="ms-4 border-s border-[var(--border-default)] ps-1">
              {solutionsRoles.map((solution) => (
                <MobileNavLink
                  key={solution.name}
                  href={localizeHref(solution.href)}
                  onClick={handleMobileNavClick}
                >
                  {solution.name}
                </MobileNavLink>
              ))}
              </div>
            </AccordionSection>

            {pricingLink('mobile')}

            <MobileNavLink href={localizeHref('/why-sundae')} onClick={handleMobileNavClick}>
              {proofCopy[locale as keyof typeof proofCopy].whySundae}
            </MobileNavLink>

            {/* Resources Section */}
            <AccordionSection
              title={nav.resources}
              id="resources"
              isExpanded={expandedSections.resources}
              onToggle={() => toggleSection('resources')}
            >
              {resources.map((resource) => (
                <MobileNavLink
                  key={resource.name}
                  href={localizeHref(resource.href)}
                  onClick={handleMobileNavClick}
                >
                  {resource.name}
                </MobileNavLink>
              ))}
            </AccordionSection>
          </div>

          <div className={styles.drawerActions}>
            <div className="flex items-center justify-between gap-3">
              <LocaleSwitcher />
              <ThemeToggle />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {action('sign-in', true)}
              {action('demo', true)}
            </div>
          </div>
        </nav>
      </div>
    </nav>
  );
};

export default Navbar;
