import { useId } from 'react'
import { CycleFrames, ExampleCycleControl, useExampleLoop } from '@/components/product/ExampleCycle'
import { ArrowRight, Music2, Footprints, Utensils, UsersRound, UserRound, ReceiptText } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { sample } from '@/components/product/OperatingExample'
import { productExamples } from '@/components/product/productExamples'
import { examples, type Example } from '@/components/product/operatingExamples'
import { pacingSeries, type PacingStage } from '@/components/home/pacingSeries'
import s from './platform.module.css'

const usd = (n: number) => '$' + n.toLocaleString('en-US')
const pace = ([0, 1, 2] as const).map(stage => pacingSeries(stage, 1))
const pulse: Example = {
  title: 'Are dinner sales keeping up?',
  context: 'Market · Friday · Sales since opening',
  steps: pace.map(({now, end, delta}, index) => [
    '7:' + (now - 60) + ' pm', '−' + usd(Math.abs(delta)),
    [['Sales', usd(end.actual)], ['Plan', usd(end.expected)]],
    [
      'Sales are behind plan. Two tables are open while guests wait. Check who can cover the section.',
      'The manager has reassigned two tables. Check the next seating to see whether the gap narrows.',
      'The gap is down to $150. Review the final seating before changing next Friday’s schedule.',
    ][index],
  ]),
}
function Pacing({stage}: {stage: number}) {
  const id = useId()
  const {points,end} = pace[stage as PacingStage]
  // Keep time and dollars on fixed scales as the shift progresses.
  const x = (minute: number) => 100 * minute / 95
  const path = (field: 'actualY' | 'expectedY') => points.map(p => [x(p.minute),p[field]].join(',')).join(' ')
  return <div className={s.chart} aria-hidden>
    <div className={s.scale}><span>$15k</span><span>$12.5k</span><span>$10k</span></div>
    <div className={s.plot}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".34"/><stop offset="1" stopColor="currentColor" stopOpacity=".02"/></linearGradient></defs>
        <polygon points={`0,100 ${path('actualY')} ${x(end.minute)},100`} fill={`url(#${id})`} />
        <polyline points={path('expectedY')} vectorEffect="non-scaling-stroke" stroke="var(--amber)" strokeWidth="2.2" strokeDasharray="5 5" fill="none" />
        <polyline points={path('actualY')} vectorEffect="non-scaling-stroke" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="none" />
      </svg>
      <i style={{left:x(end.minute)+'%',top:end.actualY+'%'}}/>
      <div><span>6 pm</span><span style={{left:x(30)+'%'}}>6:30</span><span style={{left:x(60)+'%'}}>7 pm</span><span>7:35</span></div>
    </div>
  </div>
}

const peers = examples['multi-location-groups']
function Benchmarks({stage}: {stage:number}) {
  return <div className={s.comparison} aria-hidden>
    <span>Peer median</span>
    {peers.steps.map(([name, change, facts], i) => {
      const percent = 70 * parseInt(facts[0][1].replace(/[^0-9]/g, '')) / 5000
      return <div key={name} data-current={i === stage} data-below={change.startsWith('−')}><span>{facts[0][0]}</span>
        <div><i style={{width:percent+'%'}} /></div><strong>{change}</strong>
      </div>
    })}
  </div>
}

function Concert({stage}: {stage:number}) {
  return <div className={s.concert} aria-hidden>
    <svg viewBox="0 0 540 138" preserveAspectRatio="none">
      <path d="M-10 83L122 74L203 -5M117 -5L314 172M251 173L375 -12M442 154L320 -14M458 -5L457 65L568 29M-13 122L558 82M56 -8L64 165M116 166L196 52L555 9" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d="M69 117L182 109L213 50L360 33L414 90L458 87L457 21" fill="none" stroke="var(--amber)" strokeWidth="3.4" strokeDasharray="7 4" />
    </svg>
    <span><Utensils size={18}/>Market</span><span><Footprints size={17}/>8 min</span><span><Music2 size={18}/>Concert</span>
    <p>{['Doors open at 7 pm', '20 more diners on similar nights', '12 more diners than a typical Friday'][stage]}</p>
  </div>
}

const costs = examples['cloud-kitchens']
function Channel({stage}: {stage:number}) {
  const [,net,facts] = costs.steps[stage]
  const part = (s:string) => Number(s.replace(/[^0-9]/g, ''))
  const gross = part(facts[0][1])
  const segments = [['Retained',net], ...facts.slice(1)]
  return <div aria-hidden className={s.breakdown}>
    <div>{segments.map(([title,amount]) => <i key={title} style={{width:100 * part(amount)/gross+'%'}} />)}</div>
    {segments.map(([title,amount]) => <span key={title}><b />{title}<strong>{amount}</strong></span>)}
  </div>
}
function Receipts({stage}: {stage:number}) {
  const counts = stage === 0 ? [88,25] : [100,24]
  return <div className={s.receipt} aria-hidden>
    <span><ReceiptText size={18} /> Source · POS closed checks</span>
    <div><span>5 June</span><span>100 × $25</span><strong>$2,500</strong></div>
    <div><span>12 June</span><span>{counts[0]} × {usd(counts[1])}</span><strong>{usd(counts[0]*counts[1])}</strong></div>
  </div>
}
function Staffing({stage}: {stage:number}) {
  return <div className={s.servers} aria-hidden>
    <span><UsersRound size={16}/>One server per 20 diners</span>
    <div>{Array.from({length:7},(_,i) => <i key={i} data-on={i < 4+stage}><UserRound size={22}/></i>)}</div>
    <p>Original plan · 5 servers</p>
  </div>
}

export const capabilities = [
  { id:'pulse', story:pulse, Graphic:Pacing, result:'vs plan' },
  { id:'benchmarking', story:peers, Graphic:Benchmarks, result:'vs peers' },
  { id:'watchtower', story:productExamples.watchtower, Graphic:Concert, result:'Concert night' },
  { id:'insights', story:costs, Graphic:Channel, result:'Retained' },
  { id:'intelligence', story:productExamples.intelligence, Graphic:Receipts, result:'Sales change' },
  { id:'foresight', story:productExamples.foresight, Graphic:Staffing, result:'Staff needed' },
]

export function CoreScenario({index}:{index:number}) {
  const { locale } = useWebsiteI18n()
  const {story, result, Graphic, id} = capabilities[index]
  const cycle = useExampleLoop(story.steps.length, { interval: 5400 })
  const { ref } = cycle
  const stage = cycle.step
  const readout = useId()
  return <figure ref={ref} data-example-playing={cycle.playing} className={s.scenario} data-scenario={id}>
    <figcaption>{sample[locale as keyof typeof sample]}</figcaption>
    <div className={s.panel} lang="en" dir="ltr">
      <div className={s.scenarioHead}>
        <div><p className={s.place}>{story.context}</p><h4>{story.title}</h4></div>
        <ExampleCycleControl cycle={cycle} />
      </div>
      <div className={s.switcher} role="group" aria-label={story.title}>
        {story.steps.map(([name], i) => <button type="button" key={name} aria-pressed={i===stage} aria-controls={readout} onClick={() => cycle.choose(i)}>{name.replace(/^0\d · /,'')}</button>)}
      </div>
      <div id={readout} data-readout aria-live={cycle.playing ? 'off' : 'polite'} aria-atomic="true">
        <CycleFrames active={stage}>
          {story.steps.map(([label, value, facts]) => (
            <div className={s.stats} key={label}>
              <div><strong className={value.startsWith('−') ? s.empty : s.seated}>{value}</strong><span>{result}</span></div>
              {facts.slice(0,2).map(([key,v], i) => <div key={key}><strong>{v}</strong>
                <span>{index === 0 && <b className={i === 0 ? s.seated : s.gold}/>}{key}</span></div>)}
            </div>
          ))}
        </CycleFrames>
        <Graphic stage={stage}/>
        <CycleFrames active={stage}>
          {story.steps.map(([label, , , detail]) => (
            <div key={label} className={s.note}><ArrowRight aria-hidden size={18}/><p>{detail}</p></div>
          ))}
        </CycleFrames>
      </div>
    </div>
  </figure>
}
