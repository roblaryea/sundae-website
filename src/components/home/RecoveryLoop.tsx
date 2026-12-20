'use client';

import { memo, useId } from 'react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { resolveRecoveryFigure, type RecoveryFigure } from '@/lib/recovery-figure';
import { usePacingFormat } from './PacingFormat';
import { recoveryStory } from './recoveryStory';
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import { recoveryLoopCopy } from './recoveryLoopCopy';
import styles from './RecoveryLoop.module.css';

// A continuous, quiet track keeps the operating loop legible without a moving
// reflection. The active segment changes with the selected stage, not a timer
// or animation of its own.
const Band = memo(function Band({ step }: { step: number }) {
  return (
    <svg aria-hidden="true" viewBox="-260 -210 520 420" className={styles.band}>
      <circle className={styles.track} r="157" fill="none" />
      <circle className={styles.innerTrack} r="149" fill="none" />
      <g transform={'rotate(' + (step * 72 - 90) + ')'}>
        <circle className={styles.activeArc} r="157" fill="none" pathLength="100" strokeDasharray="15 85" strokeDashoffset="7.5" />
      </g>
    </svg>
  );
});

type LoopProps = { figure?: RecoveryFigure; step: number; playing: boolean; onSelect: (i: number) => void };

export function RecoveryLoop({ figure, step, playing, onSelect }: LoopProps) {
  const { locale } = useWebsiteI18n();
  const copy = recoveryLoopCopy[locale as keyof typeof recoveryLoopCopy] ?? recoveryLoopCopy.en;
  const { names, captions } = recoveryStory[locale as keyof typeof recoveryStory];
  const fig = figure ?? resolveRecoveryFigure(locale);
  const display = usePacingFormat(fig.intlLocale, fig.currency);
  const amount = display?.recovery ?? new Intl.NumberFormat(fig.intlLocale, {
    style: 'currency', currency: fig.currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  }).format(fig.amount);
  const note = useId();

  return (
    <figure className={styles.loop} aria-label={copy.loopTitle}>
      <div className={styles.dial} dir="ltr">
        <div className={styles.glass} aria-hidden />
        <Band step={step} />
        <div className={styles.reading} dir="auto">
          <span>{copy.recoveredThisWeek}</span>
          <bdi style={{ fontSize: Math.min(12.5, 81 / amount.length) + 'cqi' }}>{amount}</bdi>
          <small>{copy.measuredVsBaseline}</small>
        </div>
        <div data-recovery-stops role="group" aria-label={copy.loopTitle} className={styles.stops}>
          {names.map((name, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === step}
              aria-describedby={i === step ? note : undefined}
              onClick={() => onSelect(i)}
            >
              <span dir="auto" data-long={name.length > 7 || undefined}>{name}</span>
            </button>
          ))}
        </div>
      </div>
      <figcaption>
        <div className={styles.notes} id={note} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          {captions.map((line, i) => (
            <span key={i} aria-hidden={step !== i}>{line}</span>
          ))}
        </div>
        <small>{operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.illustrationDisclosure}</small>
      </figcaption>
    </figure>
  );
}
