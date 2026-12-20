import { useId } from 'react'
import { ArrowRight, Clock3, UsersRound } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { sample } from '@/components/product/OperatingExample'
import { CycleFrames, ExampleCycleControl, type ExampleCycle } from '@/components/product/ExampleCycle'
import type { Example } from '@/components/product/operatingExamples'
import s from './platform.module.css'

/** Each section has two four-tops and two six-tops. The two unseated
 * six-tops stay visible when cover is arranged, until seating is confirmed. */
function Table({ row, number }: { row: number; number: number }) {
  const six = row > 1
  const round = row === 0
  const seats = six ? [-20, 0, 20] : [-10, 10]
  const width = six ? 58 : 38
  return <g>
    {[-1, 1].flatMap(side => seats.map(x =>
      <rect key={side + '/' + x} x={x - 6} y={side * 19 - 4} width="12" height="8" rx="3.5" fill="currentColor" opacity=".64" />
    ))}
    <rect x={-width / 2} y="-13" width={width} height="26" rx={round ? 13 : 5}
      fill="currentColor" fillOpacity=".12" stroke="currentColor" />
    <text y="4" textAnchor="middle" fontSize="12" fontWeight="650" fill="currentColor">{number}</text>
  </g>
}

function SectionCover({ assigned }: { assigned: boolean }) {
  return <g className={assigned ? s.seated : s.gold}>
    <rect x="-41" y="29" width="82" height="232" rx="10" fill="currentColor" fillOpacity=".065"
      stroke="currentColor" strokeDasharray={assigned ? undefined : '4 4'} />
    <rect className={s.sectionTrace} x="-41" y="29" width="82" height="232" rx="10"
      fill="none" stroke="currentColor" strokeWidth="2.5" pathLength="1" strokeDasharray=".21 .79" />
    <circle cx="20" cy="40" r="7.5" fill="currentColor" fillOpacity={assigned ? 1 : 0}
      stroke="currentColor" strokeDasharray={assigned ? undefined : '3 2'} />
    {assigned && <path className={s.assignedTick} d="m16 40 3 3 5-6" pathLength="1" fill="none"
      stroke="var(--inset)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />}
  </g>
}

function Room({ step }: {step: number}) {
  return <svg viewBox="0 0 484 280" className={s.floor} aria-hidden="true">
    <path d="M13 37V10H175M305 10H471V37M13 219V268H170M314 268H471V219" fill="none" stroke="currentColor" opacity=".45" />
    <text x="242" y="14" textAnchor="middle" fill="currentColor" fontSize="11" letterSpacing="2">KITCHEN</text>
    <path d="M13 154h458" stroke="currentColor" strokeDasharray="2 5" opacity=".3" />
    {['A','B','C','D','E'].map((section, column) => {
      const short = column === 4
      return <g transform={`translate(${62 + column * 90} 0)`} key={section}>
        {short && step > 0 && <SectionCover key={step} assigned={step === 2} />}
        <text y="44" fill="currentColor" textAnchor="middle" fontWeight="600" fontSize="12">{section}</text>
        {[0,1,2,3].map(row => <g key={row} transform={`translate(0 ${[73,125,184,236][row]})`}
          className={short && row > 1 ? s.empty : s.seated}>
          {short && row > 1 && step === 0 && <rect className={s.openSignal} x="-33" y="-23"
            width="66" height="46" rx="9" fill="none" stroke="currentColor" strokeWidth="2"
            style={{ animationDelay: row === 2 ? '0s' : '.42s' }} />}
          <Table row={row} number={column * 4 + row + 1} />
        </g>)}
      </g>
    })}
    <text x="242" y="273" textAnchor="middle" fill="currentColor" fontSize="11" letterSpacing="2">HOST STAND</text>
  </svg>
}

export function DinnerPlan({ example, cycle }: { example: Example; cycle: ExampleCycle }) {
  const {locale} = useWebsiteI18n()
  const id = useId()
  const { ref, step, choose, playing } = cycle
  return <figure ref={ref} className={s.dinner} data-operating-example data-example-playing={playing}>
    <figcaption>{sample[locale as keyof typeof sample]}</figcaption>
    <div className={s.panel} lang="en" dir="ltr">
      <div className={s.dinnerHeader}>
        <div className={s.venue}>
          <span>Market <i>/</i> Main dining room</span>
          <span><Clock3 size={14} aria-hidden /> Fri · {step === 2 ? '8:00' : '7:15'} pm</span>
        </div>
        <ExampleCycleControl cycle={cycle} />
      </div>
      <div className={s.switcher} role="group" aria-label={example.title}>
        {example.steps.map(([name], index) => <button type="button" key={name} aria-controls={id} aria-pressed={step === index} onClick={() => choose(index)}>{name}</button>)}
      </div>
      <div id={id} data-readout aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <CycleFrames active={step}>
          {example.steps.map(([name, value, facts], index) => (
            <div className={s.stats} key={name}>
              <div><strong className={index === 2 ? s.seated : s.empty}>{value}</strong><span>{['vs cover plan','in section E','Cover arranged'][index]}</span></div>
              {facts.map(([label, fact]) => <div key={label}><strong>{fact}</strong><span>{label}</span></div>)}
            </div>
          ))}
        </CycleFrames>
        <Room step={step} />
        <div className={s.legend}>
          <span><b className={s.seated} />Seated</span>
          <span><b className={s.empty}/>Open</span>
          <CycleFrames active={step === 2 ? 1 : 0}>
            <span><UsersRound size={15} aria-hidden />4 on duty</span>
            <span className={s.seated}><UsersRound size={15} aria-hidden />5 assigned</span>
          </CycleFrames>
        </div>
        <CycleFrames active={step}>
          {example.steps.map(([name, , , note]) => (
            <div key={name} className={s.note}><ArrowRight aria-hidden size={18}/><p>{note}</p></div>
          ))}
        </CycleFrames>
      </div>
    </div>
  </figure>
}
