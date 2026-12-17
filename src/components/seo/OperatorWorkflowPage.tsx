'use client'

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import { getLocalizedPathname, type WebsiteLocale } from '@/lib/i18n'
import type { OperatorWorkflowCopy } from '@/lib/operatorWorkflowCopy'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'
import { examples } from './workflowExamples'
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation'
import styles from '@/styles/company.module.css'
import { StaggerContainer, StaggerItem } from '@/components/ui/PageAnimations'
import { BrandEmphasis } from '@/components/ui/BrandEmphasis'
import brandEmphasis from '@/content/brand-emphasis.json'
import { NativeWorkflowProof } from './NativeWorkflowProof'
import { CrewWorkflowCoverage } from './CrewWorkflowCoverage'
import { getWorkflowContinuation } from '@/lib/operatorWorkflowContinuation'
import { crewWorkflowScope } from '@/lib/crewWorkflowCoverage'

export type OperatorWorkflowQuestion = {
  question: string
  answer: string
}

export type OperatorWorkflowPageProps = {
  shared: OperatorWorkflowCopy['shared']
  locale: WebsiteLocale
  proof: 'tasks' | 'logbook' | 'tips'
  eyebrow: string
  title: string
  description: string
  problemTitle: string
  helpTitle: string
  outcomesTitle: string
  challenges: string[]
  capabilities: string[]
  outcomes: string[]
  questions: OperatorWorkflowQuestion[]
  related: { label: string; href: string }[]
}

export function OperatorWorkflowPage({
  eyebrow,
  title,
  description,
  problemTitle,
  helpTitle,
  outcomesTitle,
  challenges,
  capabilities,
  outcomes,
  questions,
  related,
  shared,
  locale,
  proof,
}: OperatorWorkflowPageProps) {
  const href = (path: string) => getLocalizedPathname(path, locale)
  const currentPath = usePathname()
  const slug = currentPath.split('/').filter(Boolean).at(-1) ?? ''
  const crewScope = crewWorkflowScope(slug)
  const nextSection = getWorkflowContinuation(locale, slug, { title: shared.connectedTitle, body: shared.connectedDescription })
  const titleIndex = ['restaurant-management-platform', 'restaurant-task-management', 'restaurant-logbook', 'restaurant-tip-management'].indexOf(slug)
  const emphasis = brandEmphasis[locale as keyof typeof brandEmphasis][titleIndex]
  const demoHref = `${href('/demo')}?workflow=${encodeURIComponent(currentPath.split('/').filter(Boolean).at(-1) ?? '')}`
  const entries = examples[locale as keyof typeof examples]
  const daily = {
    tasks: { photo: 'dining-candlelit', times: ['07:30', '07:36', '07:40'], notes: entries.slice(0, 3) },
    logbook: { photo: 'dining-night', times: ['22:45', '07:15', '07:50'], notes: entries.slice(3, 6) },
    tips: {
      photo: 'service-warm', times: ['22:10', '22:15', '22:25'],
      notes: [
        <span key="rule">{entries[6]} · <bdi>AED 180</bdi></span>,
        <bdi key="distribution">Maya · 8 h · AED 120<br />Leo · 4 h · AED 60</bdi>,
        entries[7],
      ],
    },
  }[proof]
  const disclosure = operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.illustrationDisclosure
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="search-brand-page min-h-screen overflow-x-hidden bg-[var(--navy-deep)] text-[var(--text-primary)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className={`${styles.page} ${styles.opening}`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-display"><BrandEmphasis text={title} phrase={emphasis} /></h1>
          <p>{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookDemoButton href={demoHref} variant="primary" size="lg" className="max-w-full whitespace-normal! text-center break-words" trackingLabel="operator_workflow_hero_primary" trackingMetadata={{ destination: demoHref }} />
            <Button href={href('/crew')} variant="outline-light" size="lg" className="max-w-full whitespace-normal! text-center break-words" trackingLabel="operator_workflow_hero_crew" trackingMetadata={{ destination: href('/crew') }}>{shared.secondaryCta}</Button>
            {!crewScope && <Button href={href('/core')} variant="outline-light" size="lg">Sundae Core</Button>}
          </div>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--surface-faint)]">
          <div className={`${styles.photo} aspect-[2.3/1]! rounded-none!`}>
            <Image src={`/images/editorial/${daily.photo}.jpg`} fill alt="" priority sizes="(max-width: 1023px) 100vw, 540px" />
          </div>
          <p className="eyebrow px-5 pt-5 sm:px-7">{shared.rhythmEyebrow}</p>
          <ol className="divide-y divide-[var(--border-default)] px-5 sm:px-7">
            {daily.times.map((time, i) => (
              <li key={time} className="grid grid-cols-[auto_1fr] items-baseline gap-5 py-4">
                <time dir="ltr" className="font-semibold tabular-nums text-[var(--text-warm)]">{time}</time>
                <span>{daily.notes[i]}</span>
              </li>
            ))}
          </ol>
          <figcaption className="px-5 pb-5 text-sm text-[var(--text-supporting)] sm:px-7">{disclosure}</figcaption>
        </figure>
      </section>

      {crewScope && <CrewWorkflowCoverage locale={locale} scope={crewScope} handover={slug === 'restaurant-logbook'} />}

      <NativeWorkflowProof locale={locale} view={proof} />

      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">{shared.problemEyebrow}</p>
            <h2 className="section-h2 mb-8">{problemTitle}</h2>
            <StaggerContainer className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
              {challenges.map((challenge, index) => (
                <StaggerItem key={challenge} className="flex gap-5 py-5">
                  <span className="font-display text-xl italic text-[var(--text-warm)]">0{index + 1}</span>
                  <p className="text-[var(--text-supporting)]">{challenge}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
          <div>
            <p className="eyebrow mb-4">{shared.helpEyebrow}</p>
            <h2 className="section-h2 mb-8">{helpTitle}</h2>
            <div className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
              {capabilities.map((capability) => (
                <div key={capability} className="py-5 text-lg font-medium text-[var(--text-primary)]">
                  {capability}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="search-outcomes px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-4 text-center">{shared.outcomesEyebrow}</p>
          <h2 className="section-h2 mx-auto mb-10 max-w-3xl text-center">{outcomesTitle}</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {outcomes.map((outcome, index) => (
              <div key={outcome} data-outcome className="border-t-2 pt-5">
                <div data-outcome-number className="mb-4 font-display text-3xl italic text-[var(--text-warm)]">0{index + 1}</div>
                <p className="text-lg font-semibold leading-snug">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow mb-4">{shared.faqEyebrow}</p>
          <h2 className="section-h2 mb-8">{shared.faqTitle}</h2>
          <div className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary className="cursor-pointer py-5 text-lg font-semibold">{question}</summary>
                <p className="body-base max-w-3xl pb-6 text-[var(--text-supporting)]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="search-connected px-4 py-20 sm:px-6 lg:px-8" data-workflow-next={slug}>
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow mb-4">{shared.connectedEyebrow}</p>
          <h2 className="section-h2 mb-5">{nextSection.title}</h2>
          <p className="body-lg mb-8 max-w-3xl text-[var(--text-supporting)]">
            {nextSection.body}
          </p>
          <div className="flex flex-wrap gap-3">
            {related.map(({ label, href }) => (
              <Link key={href} href={getLocalizedPathname(href, locale)} className="rounded-full border border-[var(--border-default)] px-4 py-2 brand-action-link text-sm font-medium transition hover:border-[var(--accent-warm)] hover:bg-[var(--surface-subtle)]">
                {label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream)] px-4 py-20 text-center text-[var(--ink)] sm:px-6 lg:px-8">
        <h2 className="section-h2 mx-auto mb-5 max-w-3xl" style={{ color: 'var(--ink)' }}>{shared.ctaTitle}</h2>
        <p className="body-lg mx-auto mb-8 max-w-2xl text-black/65">{shared.ctaDescription}</p>
        <BookDemoButton href={demoHref} variant="cta" size="lg" className="max-w-full whitespace-normal! text-center break-words" trackingLabel="operator_workflow_closing_primary" trackingMetadata={{ destination: demoHref }} />
      </section>
    </div>
    </MotionConfig>
  )
}
