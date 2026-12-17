'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { WalkthroughLink } from '@/components/product/OperatingExample';
import { ProductFilm } from '@/components/product/ProductStory';
import { CrewShiftStory } from './CrewShiftStory';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import styles from './crewModule.module.css';
import { SundaeIcon } from '@/components/icons';
import sharedBuyerCopy from '@/content/buyer-clarity/shared.json';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { crewNavLocales } from '@/lib/crewNavLocales';
import { crewPricingLocales } from '@/lib/crewPricingLocales';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';
import { CREW_MODULES, type CrewModuleSlug } from './crewModules';
import { CrewWorkflowCoverage } from '@/components/seo/CrewWorkflowCoverage';
import { buildCrewCapabilityUrl } from '@/lib/pricingNavigation';
import type { PricingIntent } from '@/lib/pricingIntent';
import { getLocalizedPathname } from '@/lib/i18n';

export type CrewModuleCopy = {
  badge: string;
  heroLine1: string;
  heroLine2: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  heroProof: { value: string; label: string }[];

  featuresEyebrow: string;
  featuresTitle: string;
  featuresDescription: string;
  features: { title: string; body: string; chips: string[] }[];

  howEyebrow: string;
  howTitle: string;
  howSteps: { title: string; body: string }[];

  loopLine: string;

  creamEyebrow: string;
  creamStatement: string;
  creamLede: string;

  relatedEyebrow: string;
  relatedTitle: string;

  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;

  // Soft pricing line (optional — English fallbacks until the i18n pass fills them).
  // No per-location field: Crew SKUs are flat monthly under price book v1.7.
  pricingFrom?: string;
  pricingPerMonth?: string;
  pricingCta?: string;
};


export function CrewModulePage({
  slug,
  copy,
  heroVisual,
}: {
  slug: CrewModuleSlug;
  copy: CrewModuleCopy;
  heroVisual: ReactNode;
}) {
  // Localized name + tagline for the related-module cards (icons stay from the
  // canonical module list); falls back to English for any locale that lacks them.
  const { locale } = useWebsiteI18n();
  const cn = crewNavLocales[locale as keyof typeof crewNavLocales] ?? crewNavLocales.en;
  const pl = crewPricingLocales[locale as keyof typeof crewPricingLocales] ?? crewPricingLocales.en;
  const capabilityIds: Record<CrewModuleSlug, PricingIntent['crewSkus'][number]> = {
    scheduling: 'crew_scheduling', 'time-attendance': 'crew_tna', people: 'crew_operations',
    payroll: 'crew_payroll', 'people-intelligence': 'crew_people_intelligence',
  };
  const pricingHref = buildCrewCapabilityUrl(capabilityIds[slug]);
  const related = CREW_MODULES.filter((m) => m.slug !== slug).map((m) => {
    const loc = cn.crewList.find((c) => c.href === m.href);
    return { ...m, name: loc?.name ?? m.name, tagline: loc?.description ?? m.tagline };
  });

  const crewHref = getLocalizedPathname('/crew', locale);
  const demoHref = getLocalizedPathname('/demo', locale);
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <Link href={crewHref} className={styles.back}>
            <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden />{copy.badge}
          </Link>
          <h1>{copy.heroLine1} <em>{copy.heroLine2}</em></h1>
          <p>{copy.description}</p>
          <div className={styles.actions}>
            <BookDemoButton href={demoHref} variant="primary" trackingLabel="crew_module_hero_primary"
              trackingMetadata={{ module: slug, destination: '/demo' }} />
            <Button href={getLocalizedPathname('/results', locale) + '#crew-workflows'} variant="outline-light"
              trackingLabel="crew_module_hero_secondary" trackingMetadata={{ module: slug, destination: '/results#crew-workflows' }}>
              {sharedBuyerCopy[locale as keyof typeof sharedBuyerCopy].proofLink}
            </Button>
          </div>
          {slug === 'time-attendance' && <WalkthroughLink id="attendance" />}
          <div className={styles.estimate} data-crew-capability-estimate={slug}>
            <a href={pricingHref}>{pl.cta}<ArrowRight size={17} className="rtl:rotate-180" aria-hidden /></a>
            <p>{getCommercialCopy(locale).crewEstimateNote}</p>
          </div>
        </div>
        <CrewShiftStory slug={slug} />
      </section>

      <dl className={styles.proof}>
        {copy.heroProof.map(({ value, label }) => (
          <div key={value}><dt>{value}</dt><dd>{label}</dd></div>
        ))}
      </dl>

      <section id="crew-features" className={styles.features} data-crew-features>
        <div className={styles.featureCopy}>
          <p className={styles.label}>{copy.featuresEyebrow}</p>
          <h2>{copy.featuresTitle}</h2>
          <p className={styles.description}>{copy.featuresDescription}</p>
        </div>
        <div className={styles.device}>{heroVisual}</div>
        <div className={styles.details}>
          {copy.features.map((feature, i) => (
            <details name={slug + '-features'} key={feature.title} open={i === 0}>
              <summary>{feature.title}<Plus size={19} aria-hidden /></summary>
              <p>{feature.body}</p>
              <ul>{feature.chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
            </details>
          ))}
        </div>
      </section>

      <section id="crew-workflow" className={styles.workflow}>
        <div className={styles.sequence}>
          <div>
            <p className={styles.label}>{copy.howEyebrow}</p>
            <h2>{copy.howTitle}</h2>
            <p className={styles.description}>{copy.creamLede}</p>
          </div>
          <div>
            <ol>
              {copy.howSteps.map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden className={styles.marker}>0{i + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.body}</p></div>
                </li>
              ))}
            </ol>
            <p className={styles.handoff}>{copy.loopLine}</p>
          </div>
        </div>
      </section>

      {slug === 'time-attendance' && <ProductFilm id="attendance" />}
      {(slug === 'people' || slug === 'payroll') &&
        <CrewWorkflowCoverage locale={locale} scope={slug === 'payroll' ? 'payroll' : 'operations'} />}

      <section className={styles.related}>
        <h2>{copy.relatedEyebrow}</h2>
        <div>
          {related.map(({ slug, href, name, icon, tagline }) => (
            <Link key={slug} href={getLocalizedPathname(href, locale)}>
              <SundaeIcon name={icon} size="sm" />
              <div><h3>{name}</h3><p>{tagline}</p></div>
              <ArrowRight size={19} aria-hidden className="rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <div>
          <h2>{copy.ctaTitle}</h2>
          <p className={styles.description}>{copy.ctaDescription}</p>
          <div className={styles.actions}>
            <BookDemoButton href={demoHref} variant="cta" trackingLabel="crew_module_closing_primary"
              trackingMetadata={{ module: slug, destination: '/demo' }} />
            <Button href={crewHref} variant="outline-light" trackingLabel="crew_module_closing_secondary"
              trackingMetadata={{ module: slug, destination: '/crew' }}>
              {copy.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
