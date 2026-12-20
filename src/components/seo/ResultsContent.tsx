'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import { Button } from '@/components/ui/Button';
import { PageCTA } from '@/components/ui/PageAnimations';
import { useState } from 'react';
import { getCustomerStories } from '@/content/customer-stories';
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import styles from '@/styles/company.module.css';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { NativeWorkflowProof } from '@/components/seo/NativeWorkflowProof';
import { CustomerStoryDetails } from '@/components/seo/CustomerStoryDetails';
import { getLocalizedPathname } from '@/lib/i18n';
import resultsCopy from '@/content/buyer-clarity/results.json';
import openingCopy from '@/content/operator-openings.json';

export function ResultsContent() {
  const { locale } = useWebsiteI18n();
  const copy = resultsCopy[locale as keyof typeof resultsCopy];
  const local = (pathname: string) => getLocalizedPathname(pathname, locale);
  const stories = getCustomerStories(locale);
  const links = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].links;
  const views = ['tasks', 'logbook', 'tips'] as const;
  const [view, setView] = useState<typeof views[number]>('tasks');
  return (
    <div className={`search-brand-page min-h-screen ${styles.page}`}>
      <header className={styles.opening}>
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 className="font-display">{copy.title}</h1>
          <p>{copy.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookDemoButton variant="cta" size="lg" href={local('/demo')} trackingLabel="results_walkthrough_hero" />
            <Button variant="outline-light" size="lg" href="#crew-workflows" trackingLabel="results_workflows_hero">{copy.secondaryCta}</Button>
          </div>
        </div>
        <nav aria-label={copy.storiesTitle}>
          <h2 className="mb-6 font-display text-3xl leading-tight">{copy.storiesTitle}</h2>
          <div className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
            {stories.map(story => (
              <a key={story.id} href={`#${story.id}`} className="group flex items-center justify-between gap-4 py-4">
                <span>
                  <span className="block text-sm text-[var(--text-supporting)]">{story.segment}</span>
                  <span className="block text-lg font-semibold group-hover:underline">{story.challenge}</span>
                </span>
                <span aria-hidden className="text-lg text-[var(--text-warm)]">↓</span>
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section id="crew-workflows" className="border-t border-[var(--border-default)] px-5 pt-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="section-h2 mb-5 max-w-3xl">{copy.workflowTitle}</h2>
          <p className="body-lg max-w-3xl text-[var(--text-supporting)]">{copy.workflowDescription}</p>
          <div role="group" aria-label={copy.workflowTitle} className="mt-6 grid gap-2 md:grid-cols-3">
            {views.map(item => (
              <button type="button" key={item} onClick={() => setView(item)}
                aria-controls="workflow-proof" aria-pressed={view === item}
                className="min-h-12 rounded-lg border border-[var(--border-emphasis)] px-4 py-2 text-start font-semibold hover:bg-[var(--surface-faint)] aria-pressed:bg-[var(--text-primary)] aria-pressed:text-[var(--navy-deep)]">
                {links[item]}
              </button>
            ))}
          </div>
        </div>
      </section>
      <div id="workflow-proof" aria-live="polite">
        <NativeWorkflowProof key={view} locale={locale} view={view} />
      </div>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 border-y border-[var(--border-default)] py-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <h2 className="font-display mb-4 text-3xl text-[var(--text-primary)]">Sundae Core</h2>
            <p className="body-lg text-[var(--text-supporting)]">{openingCopy[locale as keyof typeof openingCopy].coreDescription}</p>
          </div>
          <Button variant="outline-light" href={local('/core')} trackingLabel="results_explore_core">Sundae Core →</Button>
        </div>
      </section>
      <section className="px-4 pt-12 sm:px-6 lg:px-8" aria-labelledby="customer-stories">
        <div className="mx-auto max-w-6xl">
          <h2 id="customer-stories" className="section-h2 scroll-mt-28 mb-5 max-w-3xl">{copy.storiesTitle}</h2>
          <p className="body-lg max-w-3xl text-[var(--text-supporting)]">{copy.storiesDescription}</p>
        </div>
      </section>
      <CustomerStoryDetails />
      <PageCTA title={copy.ctaTitle} description={copy.ctaDescription}>
        <BookDemoButton variant="cta" size="lg" href={local('/demo')} trackingLabel="results_walkthrough_closing" />
      </PageCTA>
    </div>
  );
}
