'use client';

import { memo, useId } from 'react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { resolveRecoveryFigure, type RecoveryFigure } from '@/lib/recovery-figure';
import { positioningCopy } from '@/generated-locales/positioning_recovery';
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import { recoveryLoopCopy } from './recoveryLoopCopy';
import styles from './RecoveryLoop.module.css';

const captions = [
  'Spot where a shift is losing money.',
  'Choose the fix with the strongest evidence.',
  'Give one person ownership of the next step.',
  'Compare the result with the original baseline.',
  'Use what worked to guide the next shift.',
];

// One continuous band. Its width changes as the metal twists from face to edge.
function edge(fraction: number) {
  return Array.from({ length: 181 }, (_, i) => {
    const angle = i * Math.PI / 90;
    const r = 157 + fraction * (4.1 + 3.05 * Math.sin(angle * 3 - .84));
    return (i ? 'L' : 'M') + (r * Math.sin(angle)).toFixed(2) + ' ' + (-r * Math.cos(angle)).toFixed(2);
  }).join('') + 'Z';
}
const outer = edge(1);
const inner = edge(-1);
const bevel = edge(-.55);

const Band = memo(function Band() {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="-260 -210 520 420" className={styles.band}>
      <defs>
        <linearGradient id={id + 'gold'} x1="7%" y1="84%" x2="95%" y2="17%">
          <stop stopColor="#ffce7f" />
          <stop offset=".08" stopColor="#784015" />
          <stop offset=".18" stopColor="#e3a559" />
          <stop offset=".28" stopColor="#fff0bf" />
          <stop offset=".37" stopColor="#b56825" />
          <stop offset=".57" stopColor="#67330e" />
          <stop offset=".72" stopColor="#cf9049" />
          <stop offset=".83" stopColor="#fff0be" />
          <stop offset=".91" stopColor="#b46932" />
          <stop offset="1" stopColor="#ffdf97" />
        </linearGradient>
        <linearGradient id={id + 'edge'} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#693b14" />
          <stop offset=".1" stopColor="#fff1bc" />
          <stop offset=".38" stopColor="#da9449" />
          <stop offset=".65" stopColor="#fff4cd" />
          <stop offset=".86" stopColor="#925126" />
          <stop offset="1" stopColor="#ffeaad" />
        </linearGradient>
      </defs>
      <path d={outer + inner} fillRule="evenodd" fill={'url(#' + id + 'gold)'} stroke={'url(#' + id + 'edge)'} strokeWidth="1.45" />
      <path d={inner + bevel} fillRule="evenodd" fill={'url(#' + id + 'edge)'} />
      <path d={bevel} stroke="#56290d" strokeOpacity=".57" fill="none" />
      <circle r="140" stroke="#ffda92" strokeOpacity=".72" strokeWidth="4" fill="none" pathLength="100" strokeDasharray=".08 .92" />
      <circle r="136" stroke="#ffe0a9" strokeOpacity=".25" strokeWidth=".7" fill="none" />
    </svg>
  );
});

type LoopProps = { figure?: RecoveryFigure; step: number; playing: boolean; onSelect: (i: number) => void };

export function RecoveryLoop({ figure, step, playing, onSelect }: LoopProps) {
  const { locale } = useWebsiteI18n();
  const copy = recoveryLoopCopy[locale as keyof typeof recoveryLoopCopy] ?? recoveryLoopCopy.en;
  const { stages } = positioningCopy[locale as keyof typeof positioningCopy].recovery;
  const fig = figure ?? resolveRecoveryFigure(locale);
  const amount = new Intl.NumberFormat(fig.intlLocale, {
    style: 'currency', currency: fig.currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  }).format(fig.amount);
  const note = useId();
  const angle = 2 * Math.PI * step / stages.length;
  const c = Math.cos(angle).toFixed(5);
  const s = Math.sin(angle).toFixed(5);

  return (
    <figure className={styles.loop} aria-label={copy.loopTitle}>
      <div className={styles.dial} dir="ltr">
        <div className={styles.glass} aria-hidden />
        <Band />
        <div aria-hidden className={styles.shine} style={{ transform: 'matrix(' + [c,s,-Number(s),c,0,0].join(',') + ')' }} />
        <div className={styles.reading} dir="auto">
          <span>{copy.recoveredThisWeek}</span>
          <bdi style={{ fontSize: Math.min(12.5, 81 / amount.length) + 'cqi' }}>{amount}</bdi>
          <small>{copy.measuredVsBaseline}</small>
        </div>
        <div data-recovery-stops role="group" aria-label={copy.loopTitle} className={styles.stops}>
          {stages.map(({ name }, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === step}
              aria-describedby={i === step ? note : undefined}
              onClick={() => onSelect(i)}
            >
              <span dir="auto">{name}</span>
            </button>
          ))}
        </div>
      </div>
      <figcaption>
        <div className={styles.notes} id={note} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          {stages.map(({ line }, i) => (
            <span key={i} aria-hidden={step !== i}>{locale === 'en' ? captions[i] : line}</span>
          ))}
        </div>
        <small>{operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.illustrationDisclosure}</small>
      </figcaption>
    </figure>
  );
}
