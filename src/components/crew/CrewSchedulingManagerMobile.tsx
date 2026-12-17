'use client';

import { useState } from 'react';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewSchedulingManagerMobile.locales';

const EN = {
  orgName: 'Sundae - DIFC',
  title: 'Team Scheduling',
  todaysCoverage: "Today's coverage",
  needsAttention: 'Needs attention',
  ofShiftsFilled: 'of 20 shifts filled',
  gaps: 'gaps',
  legendFilled: 'filled',
  legendOpen: 'open',
  legendNoShowRisk: 'no-show risk',
  today: 'Today',
  week: 'Week',
  group: 'Group',
  byShift: 'By shift',
  byPerson: 'By person',
  byRole: 'By role',
  openShiftsActNow: 'Open shifts · act now',
  open: 'Open',
  roleServer: 'Server',
  calledOut: 'called out',
  fill: 'Fill',
} as const;

function LegendDot({ c, children }: { c: string; children: React.ReactNode }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `500 11px ${FONT}`, color: T.tx2 }}>
      <span style={{ width: 9, height: 9, borderRadius: 3, background: c }} />
      {children}
    </span>
  );
}

export function CrewSchedulingManagerMobile() {
  const [filled, setFilled] = useState([false, false]);
  const gaps = filled.filter(value => !value).length;
  const { t } = useCrewScreen(EN, LOC);
  return (
    <div className={styles.screen} data-crew-screen="SchedulingManager">
      <CrewAppBar venue={t.orgName} initials="AR" />

      <div style={{ font: `700 19px ${FONT}`, color: T.tx, margin: '14px 2px 0' }}>{t.title}</div>

      {/* coverage meter */}
      <div style={{ marginTop: 13, background: gaps ? T.flagged : T.hero, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.todaysCoverage}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', color: T.warnk }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: gaps ? T.warn : T.acc }} />{gaps ? t.needsAttention : t.legendFilled}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ font: `700 24px ${FONT}`, color: T.tx }}>{20 - gaps} <span style={{ font: `600 14px ${FONT}`, color: T.tx2 }}>{t.ofShiftsFilled}</span></span>
          <span style={{ font: `700 13px ${FONT}`, color: T.warnk }}>{gaps} {t.legendOpen}</span>
        </div>
        <div style={{ marginTop: 10, height: 9, borderRadius: 99, background: T.trk, overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: `${(20 - gaps) * 5}%`, background: T.pos }} />
          <div style={{ flex: 1, background: `repeating-linear-gradient(45deg, ${T.warnt}, ${T.warnt} 5px, transparent 5px, transparent 10px)` }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 9, flexWrap: 'wrap' }}>
          <LegendDot c={T.pos}>{20 - gaps} {t.legendFilled}</LegendDot>
          <LegendDot c={T.warn}>{gaps} {t.legendOpen}</LegendDot>
          <LegendDot c={T.neg}>1 {t.legendNoShowRisk}</LegendDot>
        </div>
      </div>

      <div aria-live="polite" className={styles.row} style={{ marginBlock: 15 }}>
        <strong>{gaps ? t.openShiftsActNow : t.todaysCoverage}</strong>
        <span style={{ color: gaps ? T.warnk : T.pos }}>{gaps} {t.legendOpen}</span>
      </div>
      {['5:30 – 11:00 PM', '6:00 – 10:00 PM'].map((slot, index) => (
        <button
          key={slot}
          type="button"
          className={styles.week}
          style={{ textAlign: 'start', justifyContent: 'space-between' }}
          aria-pressed={filled[index]}
          aria-label={`${t.fill} · ${slot}`}
          onClick={() => setFilled(current => current.map((value, i) => index === i ? !value : value))}
        >
          <span>
            <span style={{ color: T.tx }}>{slot}</span>
            <small style={{ display: 'block', marginTop: 4, color: T.tx2, fontSize: 12 }}>
              {t.roleServer} · {filled[index] ? (index ? 'Leo' : 'Ana') : index ? t.open : `Marcus ${t.calledOut}`}
            </small>
          </span>
          <span>{filled[index] ? t.legendFilled : t.fill}</span>
        </button>
      ))}
    </div>
  );
}
