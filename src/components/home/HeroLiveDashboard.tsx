'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { useInView } from 'framer-motion'
import { Activity, Pause, Play, RotateCcw, UsersRound } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { getWebsiteIntlLocale } from '@/lib/i18n'
import type { RecoveryFigure } from '@/lib/recovery-figure'
import { currencyByLocale, heroDashboardCopy } from './heroDashboardCopy'
import { recoveryLoopCopy } from './recoveryLoopCopy'
import { shiftCopy } from './shiftCopy'
import { shiftControls } from './sections/shiftControls'
import { pacingLabels } from './pacingLabels'
import { pacingSeries, stops, type PacingStage } from './pacingSeries'
import styles from './HeroLiveDashboard.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'
const animationState = () => window.matchMedia(motionQuery).matches ? 'still' : document.hidden ? 'hidden' : 'ready'
const serverState = () => 'still' as const
function subscribe(notify: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', notify)
  document.addEventListener('visibilitychange', notify)
  return () => {
    preference.removeEventListener('change', notify)
    document.removeEventListener('visibilitychange', notify)
  }
}

export function HeroLiveDashboard({ figure, suspended = false }: { figure?: RecoveryFigure; suspended?: boolean } = {}) {
  const { locale } = useWebsiteI18n()
  const copy = heroDashboardCopy[locale as keyof typeof heroDashboardCopy]
  const notes = shiftCopy[locale as keyof typeof shiftCopy]
  const [sample, sales, expected, goal, check, review] = pacingLabels[locale as keyof typeof pacingLabels]
  const controls = shiftControls[locale as keyof typeof shiftControls]
  const phases = recoveryLoopCopy[locale as keyof typeof recoveryLoopCopy].stages
  const labels = locale === 'en' ? ['Signal', 'Response', 'Review'] : [phases[0], phases[2], phases[3]]
  const id = useId()
  const board = useRef<HTMLElement>(null)
  const visible = useInView(board, { amount: 0.32 })
  const motion = useSyncExternalStore(subscribe, animationState, serverState)
  const [stage, select] = useState<PacingStage>(0)
  const [paused, pause] = useState(false)
  const [minute, inspect] = useState<number | null>(null)
  const finished = stage === 2
  const playing = !suspended && !finished && !paused && visible && motion === 'ready'
  const mode = finished ? 'replay' : paused ? 'play' : 'pause'

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => select(stage === 0 ? 1 : 2), 6400)
    return () => window.clearTimeout(timer)
  }, [playing, stage])

  const localCurrency = currencyByLocale[locale as keyof typeof currencyByLocale]
  // The server's example figure uses 5,120 reference units for USD. Its
  // local magnitude scales the sample only, with no live exchange-rate claim.
  const currency = figure?.currency ?? localCurrency.code
  const scale = figure ? figure.amount / 5120 : localCurrency.scale
  const data = pacingSeries(stage, scale)
  // The plot extends its time window as service progresses. Values at the
  // cursor always use recorded samples, including the four-minute handover.
  const full = pacingSeries(2, scale)
  const selected = minute === null ? data.end : data.points.reduce((closest, point) =>
    Math.abs(point.minute - minute) < Math.abs(closest.minute - minute) ? point : closest)
  const intl = getWebsiteIntlLocale(locale)
  const money = new Intl.NumberFormat(intl, {
    currency, style: 'currency', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  })
  const short = new Intl.NumberFormat(intl, { notation: 'compact', maximumFractionDigits: 1 })
  const clock = new Intl.DateTimeFormat(intl, { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' })
  const time = (minute: number) => clock.format(Date.UTC(2026, 0, 1, 18, minute))
  const mark = (value: number) => money.format(value)
  const chartLabel = [time(data.now), sales, mark(data.end.actual), expected, mark(data.end.expected)].join(' · ')
  const pointLabel = [time(selected.minute), sales, mark(selected.actual), expected, mark(selected.expected)].join(' · ')
  const actualValue = mark(data.end.actual)
  const expectedValue = mark(data.end.expected)

  return (
    <section className={styles.board} ref={board} aria-labelledby={id + '-label'} data-pacing-stage={stage}>
      <div className={styles.top}>
        <div className={styles.heading} id={id + '-label'}>
          <Activity size={23} strokeWidth={1.8} aria-hidden />
          <span>{locale === 'en' ? 'Pulse · Sales pacing' : copy.frameLabel}</span>
        </div>
        <span className={styles.sample}>{sample}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.plotBlock}>
          <div className={styles.figures}>
            <div>
              <span className={styles.label}><i aria-hidden />{sales}</span>
              <bdi className={styles.value} data-pacing-actual={data.end.actual}>{actualValue}</bdi>
            </div>
            <div>
              <span className={styles.label}><i aria-hidden />{expected}</span>
              <bdi className={styles.value} data-pacing-expected={data.end.expected}>{expectedValue}</bdi>
            </div>
          </div>
          <div className={styles.chart} data-pacing-chart role="group" aria-label={chartLabel} dir="ltr">
            <div className={styles.axis}>
              {data.ticks.map(tick => <span key={tick}>{short.format(tick)}</span>)}
            </div>
            <div className={styles.canvas}>
              <div className={styles.window}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden style={{ width: (100 * full.now / data.now) + '%' }}>
                  <defs>
                    <linearGradient id={id + '-mint'} x1="0" x2="0" y1="0" y2="1">
                      <stop stopColor="currentColor" stopOpacity=".26" />
                      <stop offset="1" stopColor="currentColor" stopOpacity=".01" />
                    </linearGradient>
                  </defs>
                  {[0, 25, 50, 75, 100].map(y => (
                    <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--paper)"
                      strokeOpacity={y % 50 ? '.065' : '.17'} vectorEffect="non-scaling-stroke" />
                  ))}
                  <polygon points={'0,100 ' + full.actualPath + ' 100,100'} fill={'url(#' + id + '-mint)'} />
                  <polygon points={full.actualPath + ' ' + full.points.slice().reverse().map(p => p.x + ',' + p.expectedY).join(' ')}
                    fill="var(--champagne)" opacity=".16" />
                  <polyline points={full.expectedPath} stroke="var(--champagne)" fill="none"
                    strokeWidth="2" strokeDasharray="5 5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  <polyline points={full.actualPath} stroke="currentColor" fill="none"
                    strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <i className={styles.expectedDot} style={{ top: data.end.expectedY + '%' }} />
              <i className={styles.actualDot} style={{ top: data.end.actualY + '%' }} />
              <input
                type="range" min={0} max={data.now} value={selected.minute}
                aria-label={copy.paceLabel} aria-valuetext={pointLabel}
                className={styles.scrub}
                onPointerDown={event => {
                  const box = event.currentTarget.getBoundingClientRect()
                  pause(true)
                  inspect(data.now * (event.clientX - box.left) / box.width)
                }}
                onFocus={() => { pause(true); inspect(current => current ?? data.now) }}
                onChange={event => inspect(+event.target.value)}
                onBlur={() => inspect(null)}
                onKeyDown={event => {
                  if (event.key === 'Escape') event.currentTarget.blur()
                  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
                  event.preventDefault()
                  const direction = ['ArrowRight', 'ArrowUp'].includes(event.key) ? 1 : -1
                  const index = data.points.indexOf(selected) + direction
                  if (data.points[index]) inspect(data.points[index].minute)
                }}
              />
              {minute !== null && (
                <>
                  <span aria-hidden className={styles.crosshair} style={{ left: selected.x + '%' }}>
                    <i style={{ top: selected.actualY + '%' }} />
                  </span>
                  <span aria-hidden data-pacing-readout className={styles.readout} dir="auto">
                    <bdi>{time(selected.minute)}</bdi>
                    <bdi>{mark(selected.actual)}</bdi>
                    <bdi>{mark(selected.expected)}</bdi>
                  </span>
                </>
              )}
              <div className={styles.hours}>
                {[0, 30, 60, data.now].map(minute => (
                  <span key={minute} style={{ left: (100 * minute / data.now) + '%' }}>{time(minute)}</span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.summary}>
            <span><bdi data-pacing-delta={data.delta}>{mark(data.delta)}</bdi> {copy.vsPace}</span>
            <span>{goal} <bdi data-pacing-goal={data.goal}>{mark(data.goal)}</bdi></span>
          </div>
        </div>
        <div className={styles.coach} data-pacing-coach aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div className={styles.coachHead}>
            <div className={styles.coachLabel}><UsersRound size={18} aria-hidden />{copy.coachTitle}</div>
            <p className={styles.time}><bdi>{time(data.now)}</bdi> · {stage === 1 ? 'Crew' : 'Pulse'}</p>
          </div>
          <div key={stage} className={styles.insight}>
            <p className={styles.note}>{notes[stage]}</p>
            <p className={styles.action}>{stage === 0 ? check : stage === 1
              ? <><bdi>{time(stops[0])}</bdi> · {notes[0]}</> : review}</p>
          </div>
        </div>
      </div>
      <div className={styles.transport}>
        <div role="group" data-pacing-stops aria-label={copy.paceLabel} className={styles.stops}>
          {stops.map((minute, index) => (
            <button type="button" key={minute} aria-pressed={stage === index}
              onClick={() => { pause(true); select(index as PacingStage) }}>
              <span>{labels[index]}</span><bdi>{time(minute)}</bdi>
            </button>
          ))}
        </div>
        {motion !== 'still' && (
          <button type="button" data-pacing-play data-mode={mode} className={styles.playback}
            aria-label={finished ? controls[5] : paused ? notes[4] : notes[3]}
            onClick={() => {
              if (finished) { select(0); pause(false) }
              else pause(current => !current)
            }}>
            {finished ? <RotateCcw size={18} aria-hidden /> : paused ? <Play size={17} fill="currentColor" aria-hidden /> : <Pause size={17} fill="currentColor" aria-hidden />}
          </button>
        )}
      </div>
    </section>
  )
}
