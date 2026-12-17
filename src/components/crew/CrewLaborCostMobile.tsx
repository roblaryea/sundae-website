'use client';

import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewLaborCostMobile.locales';

const EN = {
  title: 'Labor cost',
  subtitleLive: 'Live',
  subtitleVsTarget: 'vs target',
  heroLabel: 'Cost of labor',
  heroPeriod: 'MTD',
  onTarget: 'On target',
  underTarget: 'pts under target',
  actual: 'Actual',
  target: 'Target',
  trend: 'Trend',
  trendWeeks: '7 weeks',
  pts: 'pts',
  byOutlet: 'By outlet',
  cta: 'Open labor cost',
} as const;

function OutletBar({ name, value, width, color }: { name: string; value: string; width: string; color: string }) {
  return (
    <div style={{ padding: '12px 0 2px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
        <span style={{ font: `600 13px ${FONT}`, color: T.tx }}>{name}</span>
        <span style={{ font: `600 12px ${FONT}`, color: T.tx2 }}>{value}</span>
      </div>
      <div style={{ height: 8, borderRadius: 99, background: T.bd, overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width, background: color, borderRadius: 99 }} />
      </div>
    </div>
  );
}

export function CrewLaborCostMobile() {
  const { t } = useCrewScreen(EN, LOC);
  const trend = [64, 62, 60, 58, 57, 56, 55];
  return (
    <div className={styles.screen} data-crew-screen="LaborCost">
      <CrewAppBar initials="AR" />

      {/* title */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', margin: '16px 2px 4px' }}>
        <div>
          <h2 style={{ font: `700 23px ${FONT}`, letterSpacing: '-.02em', color: T.tx, margin: 0 }}>{t.title}</h2>
          <div style={{ font: `500 12px ${FONT}`, color: T.tx3, marginTop: 3 }}>{t.subtitleLive} · {t.subtitleVsTarget}</div>
        </div>
      </div>

      {/* hero verdict */}
      <div style={{ marginTop: 12, background: T.hero, border: `1px solid ${T.bd}`, borderRadius: 20, padding: 17, position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: T.acc }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.heroLabel} · {t.heroPeriod}</span>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.post, color: T.posk, borderRadius: 7, padding: '5px 9px', flex: 'none', whiteSpace: 'normal' }}>{t.onTarget}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, marginTop: 8 }}>
          <span style={{ font: `700 34px ${FONT}`, letterSpacing: '-.02em', color: T.tx }}>28.4%</span>
          <span style={{ font: `600 13px ${FONT}`, color: T.posk }}>1.6 {t.underTarget}</span>
        </div>
        <div style={{ marginTop: 14, position: 'relative' }}>
          <div style={{ height: 8, borderRadius: 99, background: T.bd, overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '100%', width: '95%', background: T.acc, borderRadius: 99 }} />
          </div>
          <span style={{ position: 'absolute', top: -3, left: '100%', transform: 'translateX(-100%)', width: 2, height: 14, background: T.tx3 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7 }}>
          <span style={{ font: `500 11px ${FONT}`, color: T.tx3 }}>{t.actual} 28.4%</span>
          <span style={{ font: `500 11px ${FONT}`, color: T.tx3 }}>{t.target} 30%</span>
        </div>
      </div>

      {/* trend */}
      <div style={{ marginTop: 12, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 20, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.trend} · {t.trendWeeks}</span>
          <span style={{ font: `700 11px ${FONT}`, color: T.posk }}>−1.4 {t.pts}</span>
        </div>
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 7, height: 64 }}>
            {trend.map((h, i) => (
              <span key={i} style={{ flex: 1, height: h, borderRadius: 5, background: i === trend.length - 1 ? T.acc : T.bd }} />
            ))}
          </div>
        </div>
      </div>

      {/* by outlet */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '18px 2px 8px' }}>{t.byOutlet}</div>
      <div style={{ background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18, padding: '4px 16px 14px' }}>
        <div style={{ padding: '2px 0 2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
            <span style={{ font: `600 13px ${FONT}`, color: T.tx }}>Sundae - DIFC</span>
            <span style={{ font: `600 12px ${FONT}`, color: T.tx2 }}>27.1%</span>
          </div>
          <div style={{ height: 8, borderRadius: 99, background: T.bd, overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '100%', width: '90%', background: T.acc, borderRadius: 99 }} />
          </div>
        </div>
        <OutletBar name="Sundae - Marina" value="28.0%" width="93%" color={T.acc} />
        <OutletBar name="Sundae - JBR" value="31.2%" width="104%" color={T.warn} />
      </div>

      {/* CTA */}
      <div style={{ width: '100%', minHeight: 48, marginTop: 18, border: 'none', borderRadius: 14, background: T.acc, color: T.acck, font: `700 14px ${FONT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t.cta}
      </div>
    </div>
  );
}
