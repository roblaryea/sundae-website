'use client'

import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { productWalkthroughs, type ProductWalkthrough } from '@/lib/productWalkthroughs'
import { WalkthroughPlayer } from '@/components/resources/WalkthroughPlayer'
import films from '@/content/product-walkthroughs.json'
import { OperatingExample } from './OperatingExample'
import { productExamples } from './productExamples'
import styles from './operatingExample.module.css'

export function ProductStory({ topic, film }: {
  topic: keyof typeof productExamples
  film?: ProductWalkthrough['id']
}) {
  return (
    <section className={styles.band}>
      <OperatingExample example={productExamples[topic]} first={topic === 'foresight' ? 1 : 0} film={film} />
    </section>
  )
}

export function ProductFilm({ id }: { id: ProductWalkthrough['id'] }) {
  const { locale } = useWebsiteI18n()
  const copy = films[locale as keyof typeof films]
  const film = productWalkthroughs.find(f => f.id === id)!
  const title = copy[`${id}Title`]
  return (
    <section className="mx-auto grid max-w-6xl items-start gap-6 px-5 pb-14 text-start lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
      <div>
        <p className="eyebrow">{copy.label} · <bdi dir="ltr">0:{Math.round(film.durationSeconds)}</bdi></p>
        <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-balance text-[var(--text-primary)] sm:text-4xl">{title}</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-supporting)]">{copy[`${id}Body`]}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-supporting)]">{copy.language}</p>
      </div>
      <div className="min-w-0">
        <WalkthroughPlayer film={film} title={title} watchLabel={copy.watch} retryLabel={copy.retry} errorLabel={copy.error} />
        <details className="mt-2">
          <summary className="w-fit cursor-pointer py-3 text-sm font-medium text-[var(--text-primary)] underline underline-offset-4">{copy.transcript}</summary>
          <div lang="en" dir="ltr" className="space-y-4 text-start text-base leading-relaxed text-[var(--text-supporting)]">
            {film.transcript.map((text, i) => <p key={i}>{text}</p>)}
          </div>
        </details>
      </div>
    </section>
  )
}
