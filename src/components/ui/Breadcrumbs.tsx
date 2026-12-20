'use client';

import videoCopy from '@/content/product-walkthroughs.json';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_URL } from '@/lib/urls';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { getLocalizedPathname, parseWebsiteLocaleFromPathname } from '@/lib/i18n';
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/components_ui_Breadcrumbs'
import { generatedUiLabels } from '@/lib/generatedUiLabels'
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation'
import proofCopy from '@/content/workflow-proof.json'
import { crewNavLocales } from '@/lib/crewNavLocales';
import buyerCopy from '@/content/buyer-clarity/shared.json'
import { crewWorkflowScope } from '@/lib/crewWorkflowCoverage'
import { getAccessRequestCopy } from '@/lib/accessRequestCopy'

const LABEL_MAP: Record<string, Record<string, string>> = {
  en: {
    product: 'Products',
    solutions: 'Solutions',
    core: 'Sundae Core',
    watchtower: 'Watchtower',
    blog: 'Blog',
    company: 'Company',
    about: 'About',
    pricing: 'Pricing',
    security: 'Security',
    integrations: 'Integrations',
    contact: 'Contact',
    faq: 'FAQ',
    demo: 'Demo',
    modules: 'Modules',
    insights: 'Insights',
    resources: 'Resources',
    'sign-in': 'Sign in',
    signin: 'Sign in',
    'technology-teams': 'Technology Teams',
    'hr-teams': 'HR Teams',
    'operations-leaders': 'Operations Leaders',
    'finance-teams': 'Finance Teams',
    'franchise-operators': 'Franchise Operators',
    'independent-operators': 'Independent Operators',
    architecture: 'Architecture',
    scout: 'Sundae Core',
    pulse: 'Pulse',
    forge: 'Ask Sundae',
    canvas: 'Sundae Core',
  },
  ar: {
    product: 'المنتجات',
    solutions: 'الحلول',
    core: 'Sundae Core',
    watchtower: 'Watchtower',
    blog: 'المدونة',
    company: 'الشركة',
    about: 'حول',
    pricing: 'الأسعار',
    security: 'الأمان',
    integrations: 'التكاملات',
    contact: 'اتصل',
    faq: 'الأسئلة الشائعة',
    demo: 'عرض توضيحي',
    modules: 'الوحدات',
    insights: 'الرؤى',
    resources: 'الموارد',
    'sign-in': 'تسجيل الدخول',
    signin: 'تسجيل الدخول',
    architecture: 'البنية',
    scout: 'Sundae Core',
    pulse: 'Pulse',
    forge: 'Ask Sundae',
    canvas: 'Sundae Core',
  },
  fr: {
    product: 'Produits',
    solutions: 'Solutions',
    core: 'Sundae Core',
    watchtower: 'Watchtower',
    blog: 'Blog',
    company: 'Entreprise',
    about: 'À propos',
    pricing: 'Tarifs',
    security: 'Sécurité',
    integrations: 'Integrations',
    contact: 'Contact',
    faq: 'FAQ',
    demo: 'Demo',
    modules: 'Modules',
    insights: 'Insights',
    resources: 'Ressources',
    'sign-in': 'Connexion',
    signin: 'Connexion',
    architecture: 'Architecture',
    scout: 'Sundae Core',
    pulse: 'Pulse',
    forge: 'Ask Sundae',
    canvas: 'Sundae Core',
  },
  es: {
    product: 'Productos',
    solutions: 'Soluciones',
    core: 'Sundae Core',
    watchtower: 'Watchtower',
    blog: 'Blog',
    company: 'Empresa',
    about: 'Acerca de',
    pricing: 'Precios',
    security: 'Seguridad',
    integrations: 'Integraciones',
    contact: 'Contacto',
    faq: 'FAQ',
    demo: 'Demo',
    modules: 'Módulos',
    insights: 'Insights',
    resources: 'Recursos',
    'sign-in': 'Iniciar sesión',
    signin: 'Iniciar sesión',
    architecture: 'Arquitectura',
    scout: 'Sundae Core',
    pulse: 'Pulse',
    forge: 'Ask Sundae',
    canvas: 'Sundae Core',
  },
};

// Title-case minor words that stay lowercase mid-phrase by convention, so an
// unlabeled slug like `core-vs-crew` renders "Core vs Crew" (not "Core Vs
// Crew"). Root-cause fix for the whole class - any current/future "-vs-"/"-and-"
// slug without an explicit LABEL_MAP entry is formatted correctly.
const MINOR_SEGMENT_WORDS = new Set([
  'vs', 'and', 'or', 'the', 'a', 'an', 'of', 'to', 'for', 'per', 'by', 'with', 'at', 'in', 'on', 'via',
]);

function formatSegment(segment: string, labels: Record<string, string>): string {
  if (labels[segment]) return labels[segment];
  return segment
    .split('-')
    .map((w, i) =>
      i > 0 && MINOR_SEGMENT_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(' ');
}

export function Breadcrumbs({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const { locale, messages } = useWebsiteI18n();
  const { pathname: unlocalizedPathname } = parseWebsiteLocaleFromPathname(pathname);
  const workflow = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links;
  const labels = {
    ...(LABEL_MAP[locale] ?? getGeneratedLocalCopy(LABEL_MAP, generatedLocalCopy.LABEL_MAP, locale) ?? LABEL_MAP.en),
    product: messages.navbar.products,
    careers: messages.footer.companyLinks.find(link => link.href === '/careers')?.name ?? 'Careers',
    crew: 'Sundae Crew',
    ...(unlocalizedPathname.startsWith('/solutions/') ? Object.fromEntries([...messages.navbar.solutionsSegments, ...messages.navbar.solutionsRoles].map(link => [link.href.split('/').pop()!, link.name])) : {}),
    ...(unlocalizedPathname.startsWith('/crew/') ? Object.fromEntries(crewNavLocales[locale as keyof typeof crewNavLocales].crewList.map(link => [link.href.split('/').pop()!, link.name])) : {}),
    results: buyerCopy[locale as keyof typeof buyerCopy].resultsLabel,
    'product-walkthroughs': videoCopy[locale as keyof typeof videoCopy].label,
    'get-started': getAccessRequestCopy(locale).title,
    'why-sundae': proofCopy[locale as keyof typeof proofCopy].whySundae,
    'restaurant-management-platform': workflow.platform,
    'restaurant-task-management': workflow.tasks,
    'restaurant-logbook': workflow.logbook,
    'restaurant-tip-management': workflow.tips,
    'restaurant365-alternative': `${workflow.comparison} · Restaurant365`,
  };
  const uiLabels = generatedUiLabels[locale as keyof typeof generatedUiLabels] ?? generatedUiLabels.en;
  const homeLabel =
    locale === 'ar' ? 'الرئيسية' :
    locale === 'fr' ? 'Accueil' :
    locale === 'es' ? 'Inicio' :
    uiLabels.home;

  // Don't render on homepage
  if (unlocalizedPathname === '/') return null;

  // Don't render on internal preview routes - keeps "Home / Preview / V2 / Home"
  // out of the redesign preview and avoids 404 prefetch noise on /preview itself.
  if (unlocalizedPathname.startsWith('/preview')) return null;

  const segments = unlocalizedPathname.split('/').filter(Boolean);
  const crumbs = segments.map((seg, i) => ({
    label: formatSegment(seg, labels),
    href: getLocalizedPathname('/' + segments.slice(0, i + 1).join('/'), locale),
  }));
  if (segments.length === 1 && crewWorkflowScope(segments[0])) {
    crumbs.unshift({ label: 'Sundae Crew', href: getLocalizedPathname('/crew', locale) });
  }
  const homeHref = getLocalizedPathname('/', locale);

  // JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: messages.layout.skipToContent ? homeLabel : generatedUiLabels.en.home, item: `${SITE_URL}${homeHref}` },
      ...crumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: crumb.label,
        item: `${SITE_URL}${crumb.href}`,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex items-center gap-1.5 flex-wrap">
          <li>
            <Link
              href={homeHref}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              {homeLabel}
            </Link>
          </li>
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-1.5">
                <span className="text-[var(--text-muted)]" aria-hidden="true">/</span>
                {isLast ? (
                  <span className="text-[var(--text-primary)] font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
