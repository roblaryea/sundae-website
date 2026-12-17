'use client';

import { useState } from 'react';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewTimeOffMobile.locales';

const EN = {
  title: 'Time off',
  subtitle: 'Your balance & requests',
  balanceLabel: 'Balance',
  daysLeft: 'days left',
  annual: 'Annual',
  sick: 'Sick',
  daysUnit: 'days',
  dayUnit: 'day',
  requestsLabel: 'Your requests',
  annualLeave: 'Annual leave',
  approved: 'Approved',
  pending: 'Pending',
  requestCta: 'Request time off',
} as const;

function Request({ dot, when, detail, status, tone, tonet }: { dot: string; when: string; detail: string; status: string; tone: string; tonet: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: '11px 12px' }}>
      <span style={{ width: 22, height: 22, borderRadius: '50%', background: tonet, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot }} />
      </span>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ font: `700 12px ${FONT}`, color: T.tx }}>{when}</div>
        <div style={{ font: `500 11px ${FONT}`, color: T.tx3, marginTop: 1 }}>{detail}</div>
      </div>
      <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: tonet, color: tone, borderRadius: 7, padding: '4px 8px', flex: 'none' }}>{status}</span>
    </div>
  );
}

export function CrewTimeOffMobile() {
  const [requested, setRequested] = useState(false);
  const { t, locale } = useCrewScreen(EN, LOC);
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date('2026-05-12T00:00:00Z'));
  return (
    <div className={styles.screen} data-crew-screen="TimeOff">
      <CrewAppBar />

      <div style={{ margin: '14px 2px 0' }}>
        <div style={{ font: `700 20px ${FONT}`, letterSpacing: '-.02em' }}>{t.title}</div>
        <div style={{ font: `500 11px ${FONT}`, color: T.tx3, marginTop: 2 }}>{t.subtitle}</div>
      </div>

      {/* balance hero */}
      <div style={{ marginTop: 12, background: T.hero, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15, position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: T.acc }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.balanceLabel}</span>
          <span style={{ font: `600 11px ${FONT}`, color: T.tx2, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '3px 8px' }}>2026</span>
        </div>
        <div className={styles.row} style={{ marginTop: 10 }}>
          <div className={styles.dial}>
            <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" strokeWidth="8">
              <g transform="rotate(-90 50 50)">
                <circle cx="50" cy="50" r="44" pathLength="100" stroke={T.warn} />
                <circle cx="50" cy="50" r="44" pathLength="100" stroke={T.acc} strokeDasharray="80 100" className={styles.trace} />
              </g>
            </svg>
            <strong>12.5</strong>
          </div>
          <div style={{ display: 'grid', gap: 7, flex: '1 1 92px' }}>
            <strong style={{ fontSize: 15 }}>{t.daysLeft}</strong>
            {([[t.annual, 10, T.acc], [t.sick, 2.5, T.warn]] as const).map(([label, amount, tone]) => (
              <div key={label} className={styles.key}>
                <span style={{ flex: 'none', width: 7, height: 7, borderRadius: '50%', background: tone }} />
                {label} · {amount} {t.daysUnit}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* requests */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '16px 2px 9px' }}>{t.requestsLabel}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <Request dot={T.pos} when="14 - 16 Apr" detail={`3 ${t.daysUnit} · ${t.annualLeave}`} status={t.approved} tone={T.posk} tonet={T.post} />
        <Request dot={T.warn} when="2 May" detail={`1 ${t.dayUnit} · ${t.annualLeave}`} status={t.pending} tone={T.warnk} tonet={T.warnt} />
      </div>

      <button
        type="button"
        className={styles.week}
        aria-label={t.requestCta}
        aria-pressed={requested}
        onClick={() => setRequested(value => !value)}
      >
        <span aria-live="polite">{requested ? t.pending : t.requestCta}</span>
        <strong>{day}</strong>
      </button>
    </div>
  );
}
