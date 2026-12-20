'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import { useState } from 'react';
import { GuideSearch, guideLabels, matchTerms } from '../resources/GuideSearch';
import { Button } from '@/components/ui/Button';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { GuidanceClose, GuidanceHero, GuidanceReveal } from '@/components/support/GuidanceLayout';
import { SystemCloseActions } from '@/components/support/SystemPresentation';
import { getLocalizedPathname } from '@/lib/i18n';
import copyByLocale from '@/content/support-system.json';
import guidanceByLocale from '@/content/support-guidance.json';
import sources from '@/content/integration-source-examples.json';
import { integrationsBuyerCopy } from './integrationsCopy';

export default function IntegrationsPage() {
  const { locale } = useWebsiteI18n();
  const copy = copyByLocale[locale as keyof typeof copyByLocale];
  const guidance = guidanceByLocale[locale as keyof typeof guidanceByLocale];
  const buyer = integrationsBuyerCopy[locale as keyof typeof integrationsBuyerCopy];
  const labels = sources.labels[locale as keyof typeof sources.labels];
  const [query, setQuery] = useState('');
  const matches = matchTerms(query, locale);
  const directory = sources.examples.flatMap((names, index) => {
    const label = labels[index];
    const matching = names.filter(name => matches(label, name));
    return matching.length ? [{ label, names: matching }] : [];
  });
  const local = (path: string) => getLocalizedPathname(path, locale);
  const steps = [{ title: copy.i1t, body: copy.i1b }, { title: copy.i2t, body: copy.i2b }, { title: copy.i3t, body: copy.i3b }, { title: copy.i4t, body: copy.i4b }];
  return (
    <div className="search-brand-page min-h-screen bg-[var(--navy-deep)]">
      <GuidanceHero label={copy.iLabel} lead={copy.iLead} emphasis={copy.iEm} description={buyer.description} compactDescription>
        <Button variant="cta" size="lg" href="#sources" trackingLabel="integrations_search" className="max-w-full whitespace-normal! text-start">{buyer.findSystems}</Button>
        <BookDemoButton variant="outline-light" size="lg" href={local('/demo')} trackingLabel="integrations_system_review" className="max-w-full whitespace-normal! text-start" />
      </GuidanceHero>
      <section id="sources" className="scroll-mt-24 bg-[var(--surface-faint)] px-5 py-10 text-[var(--text-primary)] sm:px-8 lg:px-12 lg:py-16" aria-labelledby="sources-title">
        <div className="mx-auto max-w-7xl">
          <GuidanceReveal className="max-w-4xl">
            <h2 id="sources-title" className="font-display text-3xl leading-tight sm:text-5xl">{copy.iDirectory}</h2>
            <p data-source-coverage className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-supporting)]">{copy.iNote}</p>
          </GuidanceReveal>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <div className="w-full max-w-xl">
              <GuideSearch locale={locale} value={query} onChange={setQuery} scope={copy.iLabel} />
            </div>
            <span role="status" className="text-sm font-medium tabular-nums text-[var(--text-supporting)]">
              {directory.length ? `${directory.length} / ${labels.length}` : guideLabels(locale).noResults}
            </span>
          </div>
          <dl data-source-directory className="mt-8 grid border-t border-[var(--border-default)] lg:grid-cols-2 lg:gap-x-14">
            {directory.map(({ label, names }) => (
              <div key={label} className="min-w-0 border-b border-[var(--border-default)] py-6">
                <dt className="font-display text-2xl leading-tight">{label}</dt>
                <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-base leading-relaxed text-[var(--text-supporting)]">
                  {names.map((name, i) => (
                    <span key={name} className="min-w-0 [overflow-wrap:anywhere]">
                      {i > 0 && <span aria-hidden className="me-3 text-[var(--text-warm)]">·</span>}<bdi>{name}</bdi>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <a href="#connection-scope" className="mt-6 inline-flex min-h-11 items-center gap-3 font-semibold underline underline-offset-4">{copy.iScopeTitle} <span aria-hidden>↓</span></a>
        </div>
      </section>
      <section id="connection-scope" className="scroll-mt-24 px-6 py-16 sm:px-8 lg:px-12 lg:py-24" aria-labelledby="connection-scope-title">
        <div className="mx-auto max-w-7xl">
          <GuidanceReveal>
            <h2 id="connection-scope-title" className="max-w-4xl font-display text-3xl leading-tight text-[var(--text-primary)] sm:text-5xl">{copy.iScopeTitle}</h2>
            <p className="mb-12 mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-supporting)]">{copy.iBody}</p>
          </GuidanceReveal>
          <ol className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
            {steps.map((step, index) => <li key={step.title} className="py-8 sm:py-10"><GuidanceReveal className="grid gap-5 sm:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"><span aria-hidden="true" className="font-display text-4xl text-[var(--text-warm)]">{String(index + 1).padStart(2, '0')}</span><h3 className="min-w-0 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">{step.title}</h3><p className="min-w-0 text-lg leading-relaxed text-[var(--text-supporting)] sm:col-start-2 lg:col-start-auto">{step.body}</p></GuidanceReveal></li>)}
          </ol>
          <Button variant="outline-light" href={local('/architecture')} trackingLabel="integrations_architecture" className="mt-8 max-w-full whitespace-normal! text-start">{copy.architectureCta}</Button>
        </div>
      </section>
      <GuidanceClose title={copy.iCloseTitle} description={copy.iCloseBody}>
        <SystemCloseActions locale={locale} secondaryHref="/getting-started" secondaryLabel={guidance.planCta} prefix="integrations_close" />
      </GuidanceClose>
    </div>
  );
}
