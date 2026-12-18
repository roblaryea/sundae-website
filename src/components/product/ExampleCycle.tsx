'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider'
import { shiftControls } from '@/components/home/sections/shiftControls'
import styles from './exampleCycle.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'
const readMotion = () => window.matchMedia(motionQuery).matches ? 'still' : document.hidden ? 'hidden' : 'ready'
const serverMotion = () => 'still' as const
function subscribe(notify: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', notify)
  document.addEventListener('visibilitychange', notify)
  return () => {
    preference.removeEventListener('change', notify)
    document.removeEventListener('visibilitychange', notify)
  }
}

type LoopOptions = { first?: number; interval?: number; suspended?: boolean; onChoice?: (index: number) => void }

/** Only explicit choices have side effects such as changing the product in a pricing link. */
export function useExampleLoop(count: number, { first = 0, interval = 4800, suspended = false, onChoice }: LoopOptions = {}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(first)
  const [paused, setPaused] = useState(false)
  const state = useSyncExternalStore(subscribe, readMotion, serverMotion)
  const playing = count > 1 && visible && !suspended && !paused && state === 'ready'

  useEffect(() => {
    const panel = ref.current
    if (!panel || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1]
      setVisible(entry.intersectionRatio >= 0.25)
    }, { threshold: 0.25 })
    observer.observe(panel)
    // Hold the example for keyboard readers. A user can still toggle playback
    // without the focus change reversing the action of the button.
    function onFocus(event: FocusEvent) {
      const el = event.target
      if (el instanceof Element && !el.closest('[data-cycle-toggle]') && el.matches(':focus-visible')) setPaused(true)
    }
    panel.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      panel.removeEventListener('focusin', onFocus)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setStep(current => (current + 1) % count), interval)
    return () => window.clearInterval(timer)
  }, [count, interval, playing])

  function choose(index: number) {
    setPaused(true)
    setStep(index)
    onChoice?.(index)
  }
  return {
    ref, step, choose, playing, paused, interval, motion: state !== 'still',
    pause: () => setPaused(true),
    toggle: () => setPaused(current => !current),
  }
}

export type ExampleCycle = ReturnType<typeof useExampleLoop>

export function ExampleCycleControl({ cycle }: { cycle: ExampleCycle }) {
  const { locale } = useWebsiteI18n()
  const labels = shiftControls[locale as keyof typeof shiftControls]
  const label = labels[cycle.paused ? 3 : 4]
  if (!cycle.motion) return <span aria-hidden className={styles.space} />
  return (
    <button className={styles.toggle} type="button" data-cycle-toggle="" onClick={cycle.toggle}
      lang={locale} aria-label={label} title={label}>
      <svg aria-hidden className={styles.track} viewBox="0 0 40 40" fill="none" stroke="currentColor">
        <circle cx="20" cy="20" r="17" opacity=".22" />
        {cycle.playing && <circle key={cycle.step} className={styles.progress} cx="20" cy="20" r="17"
          pathLength="1" strokeWidth="2" strokeLinecap="round" strokeDasharray="1"
          style={{ animationDuration: cycle.interval + 'ms' }} />}
      </svg>
      {cycle.paused ? <Play size={14} fill="currentColor" aria-hidden /> : <Pause size={14} fill="currentColor" aria-hidden />}
    </button>
  )
}

// Size the area to the longest state, including wrapped text at narrow widths.
// Only the selected state is visible, focusable or exposed to assistive technology.
export function CycleFrames({ active, children }: { active: number; children: ReactNode[] }) {
  return <div className={styles.frames}>
    {children.map((child, index) => <div key={index} className={styles.frame}
      aria-hidden={index !== active} inert={index !== active}>{child}</div>)}
  </div>
}
