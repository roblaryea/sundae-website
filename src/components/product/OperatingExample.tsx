'use client'

import { useId } from 'react'
import { CycleFrames, ExampleCycleControl, useExampleLoop } from './ExampleCycle'
import Link from 'next/link'
import { ArrowUpRight, Check, Play } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { getLocalizedPathname } from '@/lib/i18n'
import { productWalkthroughs, PRODUCT_WALKTHROUGHS_PATH, type ProductWalkthrough } from '@/lib/productWalkthroughs'
import films from '@/content/product-walkthroughs.json'
import type { WebsiteLocale } from '@/lib/i18n'
import type { Example } from './operatingExamples'
import styles from './operatingExample.module.css'

// Like the native product walkthroughs, these examples use an English interface.
// Label the sample in the surrounding page's language before the language switch.
export const sample: Record<WebsiteLocale, string> = {
  en: 'Illustrative example · Sample data', ar: 'مثال توضيحي · بيانات تجريبية بالإنجليزية',
  fr: 'Exemple illustratif · Données fictives en anglais', es: 'Ejemplo · Datos ficticios en inglés',
  de: 'Beispiel · Fiktive Daten auf Englisch', nl: 'Voorbeeld · Fictieve gegevens in het Engels',
  pt: 'Exemplo · Dados fictícios em inglês', hi: 'उदाहरण · अंग्रेज़ी में नमूना डेटा',
  ur: 'مثال · انگریزی میں فرضی ڈیٹا', it: 'Esempio · Dati fittizi in inglese',
  pl: 'Przykład · Fikcyjne dane w języku angielskim', tr: 'Örnek · İngilizce örnek veriler',
  'zh-Hans': '示例 · 英文模拟数据', ja: '使用例 · 英語のサンプルデータ', ko: '예시 · 영어 샘플 데이터',
  id: 'Contoh · Data simulasi dalam bahasa Inggris', vi: 'Ví dụ · Dữ liệu mẫu bằng tiếng Anh',
  ro: 'Exemplu · Date fictive în engleză', sv: 'Exempel · Fiktiva uppgifter på engelska',
  bn: 'উদাহরণ · ইংরেজিতে নমুনা তথ্য', th: 'ตัวอย่าง · ข้อมูลจำลองภาษาอังกฤษ', ms: 'Contoh · Data rekaan dalam bahasa Inggeris',
}

export function WalkthroughLink({ id }: { id: ProductWalkthrough['id'] }) {
  const { locale } = useWebsiteI18n()
  const copy = films[locale as keyof typeof films]
  const film = productWalkthroughs.find(f => f.id === id)!
  const seconds = Math.round(film.durationSeconds)
  return (
    <Link className={styles.film} href={getLocalizedPathname(PRODUCT_WALKTHROUGHS_PATH, locale) + '#' + id}>
      <Play size={16} aria-hidden fill="currentColor" />
      <span>{copy.watch} · {copy[`${id}Title`]}</span>
      <bdi dir="ltr">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</bdi>
      <ArrowUpRight size={17} aria-hidden className="rtl:-scale-x-100" />
    </Link>
  )
}

export function OperatingExample({ example, film, first = 0, onSelection }: {
  example: Example
  film?: ProductWalkthrough['id']
  first?: number
  onSelection?: (index: number) => void
}) {
  const { locale } = useWebsiteI18n()
  const cycle = useExampleLoop(example.steps.length, { first, interval: 6000, onChoice: onSelection })
  const { ref } = cycle
  const active = cycle.step
  const label = example.steps[active][0]
  const panel = useId()
  const chart = example.percentiles
  return (
    <figure ref={ref} className={styles.example} data-operating-example data-example-playing={cycle.playing}>
      <figcaption>
        {sample[locale as keyof typeof sample]}
        <ExampleCycleControl cycle={cycle} />
      </figcaption>
      <div dir="ltr" lang="en">
        <h2>{example.title}</h2>
        <p className={styles.context}>{example.context}</p>
        <div role="group" aria-label={example.title} className={styles.controls}>
          {example.steps.map(([name], index) => (
            <button type="button" key={name} aria-controls={panel} aria-pressed={index === active}
              onClick={() => cycle.choose(index)}>
              <Check size={15} aria-hidden />{name}
            </button>
          ))}
        </div>
        <div id={panel} aria-live={cycle.playing ? 'off' : 'polite'} aria-atomic="true">
          <CycleFrames active={active}>
            {example.steps.map(([name, value, facts, detail], index) => (
              <div key={name}>
                <div className={styles.readout}>
                  <div className={styles.result}><span>{name}</span><strong>{value}</strong></div>
                  <dl>{facts.map(([key, fact]) => <div key={key}><dt>{key}</dt><dd>{fact}</dd></div>)}</dl>
                </div>
                {chart && chart.step === index && (
                  <div aria-hidden className={styles.plot}>
                    {chart.minutes.map(minutes => (
                      <span key={minutes} style={{ left: (minutes / 16) * 100 + '%' }}>{minutes}</span>
                    ))}
                    <b style={{ left: (chart.observed / 16) * 100 + '%' }}>{chart.observed} min</b>
                  </div>
                )}
                <p className={styles.note}>{detail}</p>
              </div>
            ))}
          </CycleFrames>
        </div>
        {example.sources && (
          <details className={styles.sources} onToggle={event => { if (event.currentTarget.open) cycle.pause() }}>
            <summary>Check the source · {label}</summary>
            <p aria-live={cycle.playing ? 'off' : 'polite'}>{example.sources[active]}</p>
          </details>
        )}
      </div>
      {film && <WalkthroughLink id={film} />}
    </figure>
  )
}
