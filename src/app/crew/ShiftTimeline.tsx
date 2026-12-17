'use client'

import { useId, useState } from 'react'
import { CalendarDays, CheckCheck, Clock3 } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { productExamples } from '@/components/product/productExamples'
import { sample, WalkthroughLink } from '@/components/product/OperatingExample'
import s from './ShiftTimeline.module.css'

// The axis runs from 16:00 to 23:00, in local hours. The close is the only
// entry that changes, keeping the published schedule visible for comparison.
const team = [
  { name: 'Noor', role: 'Manager', start: 16, end: 23 },
  { name: 'Alex', role: 'Server', start: 17, end: 22 },
  { name: 'Ella', role: 'Host', start: 16.5, end: 21.5 },
  { name: 'Sam', role: 'Bar', start: 18, end: 23 },
]
const ticks = [16, 17, 18, 19, 20, 21, 22, 23]
const position = (hour: number) => ((hour - 16) / 7) * 100 + '%'
const time = (hour: number) => Math.floor(hour) + (hour % 1 ? ':30' : ':00')
const phases = [CalendarDays, Clock3, CheckCheck]

export function ShiftTimeline() {
  const { locale } = useWebsiteI18n()
  const [step, select] = useState(0)
  const panel = useId()
  const { steps, title } = productExamples.crew
  const [label, value, facts, detail] = steps[step]
  const final = step === 2
  return (
    <figure id="crew-shift" data-operating-example data-crew-shift className={s.stage}>
      <div className={s.sheet} dir="ltr" lang="en" data-stage={step}>
        <header className={s.heading}>
          <div>
            <p>Market · Friday dinner</p>
            <h2>{title}</h2>
          </div>
          <div aria-hidden className={s.index}><b>0{step + 1}</b> / 03</div>
        </header>
        <div role="group" aria-label={title} className={s.choices}>
          {steps.map(([name], i) => {
            const Icon = phases[i]
            return <button type="button" key={name} onClick={() => select(i)}
              aria-pressed={step === i} aria-controls={panel}>
              <Icon size={16} aria-hidden />{name}
            </button>
          })}
        </div>
        <div id={panel}>
          <div className={s.plot}>
            <div className={s.ticks} aria-hidden>
              {ticks.map(tick => <span key={tick} style={{ left: position(tick) }}>{tick}<i>:00</i></span>)}
            </div>
            {team.map(({ name, role, start, end }) => {
              const focus = name === 'Alex'
              const range = time(start) + ' – ' + (focus && step ? '22:15' : time(end))
              return (
                <div key={name} className={s.row} data-highlight={focus}>
                  <span className={s.name}>{name}<small>{role}</small></span>
                  <div className={s.track}>
                    <span className={s.bar} style={{ left: position(start), width: (end - start) / 7 * 100 + "%" }}>
                      {range}
                      {focus && step > 0 && <i aria-hidden />}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className={s.readout} aria-live="polite" aria-atomic="true">
            <dl>
              <div><dt>{label}</dt><dd>{value}</dd></div>
              {facts.map(([key, fact]) => <div key={key}><dt>{key}</dt><dd>{fact}</dd></div>)}
            </dl>
            <p key={step}>{final && <CheckCheck size={18} aria-hidden />}{detail}</p>
          </div>
        </div>
      </div>
      <figcaption>
        <span>{sample[locale as keyof typeof sample]}</span>
        <WalkthroughLink id="attendance" />
      </figcaption>
    </figure>
  )
}
