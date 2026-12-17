'use client';

import { ChevronRight } from 'lucide-react';
import { usePhoneScreen } from '../ui/PhoneCarousel';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewWorkforceHealthMobile.locales';

const EN = {
  allOutletsLive: 'All outlets · live',
  verdict: 'Verdict · all outlets',
  healthy: 'Healthy',
  turnoverDown: 'Turnover down',
  shiftsNoShowTonight: 'shifts at no-show risk tonight',
  kpiHeadcount: 'Headcount',
  vsLastMonth: 'vs last month',
  kpiTurnover: 'Turnover',
  down: 'down',
  kpiNoShowRisk: 'No-show risk',
  low: 'Low',
  shiftsTonight: 'shifts tonight',
  kpiLaborCost: 'Labor cost',
  onTarget: 'on target',
  laborCostTrend: 'Labor-cost trend',
  ptsThisMonth: 'pts this month',
  workforceHealth: 'Workforce Health',
  lineUpCover: 'Line up cover',
} as const;

function Kpi({ label, value, sub, vColor, set }: { label: string; value: string; sub: string; vColor?: string; set?: string }) {
  return (
    <div style={{ flex: 1, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: 12 }}>
      <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.04em', color: T.tx3 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 4 }}>
        <span style={{ font: `700 17px ${FONT}`, color: vColor || T.tx }}>{value}</span>
        {set && <span style={{ font: `600 11px ${FONT}`, color: T.posk }}>{set}</span>}
      </div>
      <div style={{ font: `500 11px ${FONT}`, color: T.tx3, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

export function CrewWorkforceHealthMobile() {
  const showScreen = usePhoneScreen();
  const { t } = useCrewScreen(EN, LOC);
  // The first and last observations reconcile to the monthly change.
  const costs = [29.8, 29.4, 29.7, 29.1, 29.3, 28.7, 28.4];
  const points = costs.map((cost, i) => `${6 + i * 36},${6 + (30 - cost) * 24}`).join(' ');
  return (
    <div className={styles.screen} data-crew-screen="WorkforceHealth">
      <CrewAppBar initials="AR" />

      <div style={{ margin: '14px 2px 0' }}>
        <div style={{ font: `700 20px ${FONT}`, letterSpacing: '-.02em' }}>{t.workforceHealth}</div>
        <div style={{ font: `500 11px ${FONT}`, color: T.tx3, marginTop: 2 }}>{t.allOutletsLive}</div>
      </div>

      {/* verdict */}
      <div style={{ marginTop: 12, background: T.hero, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15, position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: T.acc }} />
        <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.verdict}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: T.acc }} />
          <span style={{ font: `700 24px ${FONT}`, color: T.posk, letterSpacing: '-.01em' }}>{t.healthy}</span>
        </div>
        <div style={{ font: `500 12px ${FONT}`, color: T.tx2, marginTop: 7 }}>{t.turnoverDown} 6% · 2 {t.shiftsNoShowTonight}.</div>
      </div>

      {/* KPI grid */}
      <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
        <Kpi label={t.kpiHeadcount} value="412" set="+8" sub={t.vsLastMonth} />
        <Kpi label={t.kpiTurnover} value="8.2% ↓" vColor={T.posk} sub={`${t.down} 6%`} />
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <Kpi label={t.kpiNoShowRisk} value={t.low} vColor={T.warnk} sub={`2 ${t.shiftsTonight}`} />
        <Kpi label={t.kpiLaborCost} value="28.4%" sub={t.onTarget} />
      </div>

      <button type="button" onClick={() => showScreen(2)}
        style={{ display: 'block', width: '100%', marginTop: 11, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: 12 }}>
        <span className={styles.row}>
          <span style={{ font: `650 12px ${FONT}`, color: T.tx }}>{t.laborCostTrend}</span>
          <span style={{ font: `680 11px ${FONT}`, color: T.posk }}>−1.4 {t.ptsThisMonth}</span>
          <ChevronRight aria-hidden size={15} />
        </span>
        <svg className={styles.trend} viewBox="0 0 228 52" fill="none" aria-hidden="true">
          <path d="M6 6H222 M6 26H222 M6 46H222" stroke={T.bd} strokeDasharray="3 3" />
          <polygon points={`6,50 ${points} 222,50`} fill={T.post} />
          <polyline className={styles.trace} points={points} stroke={T.acc} strokeWidth={2.25} strokeLinejoin="round" pathLength={100} strokeDasharray="100 100" />
          <circle cx="222" cy="44.4" r="3.6" fill={T.acc} />
        </svg>
      </button>

      {/* needs a decision */}
      <div style={{ marginTop: 11, display: 'flex', alignItems: 'center', gap: 10, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: '11px 13px' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: T.warn, flex: 'none' }} />
        <span style={{ flex: 1, font: `500 11px ${FONT}`, color: T.tx2 }}>2 {t.shiftsNoShowTonight}</span>
        <button type="button" onClick={() => showScreen(1)} style={{ minHeight: 40, display: 'inline-flex', alignItems: 'center', borderRadius: 9, background: T.acc, color: T.acck, font: `700 11px ${FONT}`, padding: '0 11px' }}>{t.lineUpCover}</button>
      </div>
    </div>
  );
}
