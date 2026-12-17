import { Bell } from 'lucide-react';
import styles from './CrewPreview.module.css';

export const FONT = 'var(--font-hanken), ui-sans-serif, system-ui, sans-serif';

export const T = {
  bg: 'var(--phone-bg)',
  surf: 'var(--phone-surface)',
  surf2: 'var(--phone-panel)',
  bd: 'var(--phone-line)',
  trk: 'var(--phone-line)',
  tx: 'var(--phone-ink)',
  tx2: 'var(--phone-detail)',
  tx3: 'var(--phone-note)',
  acc: 'var(--phone-mint)',
  acck: 'var(--phone-action-ink)',
  pos: 'var(--phone-mint)',
  posk: 'var(--phone-mint)',
  post: 'color-mix(in srgb, var(--phone-mint) 12%, transparent)',
  warn: 'var(--phone-gold)',
  warnk: 'var(--phone-gold)',
  warnt: 'color-mix(in srgb, var(--phone-gold) 14%, transparent)',
  neg: 'var(--phone-coral)',
  negk: 'var(--phone-coral)',
  info: 'var(--phone-blue)',
  infok: 'var(--phone-blue)',
  infot: 'color-mix(in srgb, var(--phone-blue) 14%, transparent)',
  hero: 'color-mix(in srgb, var(--phone-mint) 6%, var(--phone-surface))',
  flagged: 'color-mix(in srgb, var(--phone-gold) 7%, var(--phone-surface))',
} as const;

export function CrewAppBar({ venue = 'Sundae · DIFC', initials = 'LM' }: { venue?: string; initials?: string }) {
  return (
    <div className={styles.bar}>
      <span className={styles.mark} aria-hidden="true" />
      <span className={styles.venue}>{venue}</span>
      <Bell aria-hidden="true" strokeWidth={1.6} size={17} />
      <span className={styles.profile} aria-hidden="true">{initials}</span>
    </div>
  );
}
