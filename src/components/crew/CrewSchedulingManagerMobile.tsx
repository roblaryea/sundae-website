'use client';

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
  const { t } = useCrewScreen(EN, LOC);
  return (
    <div className={styles.screen} data-crew-screen="SchedulingManager">
      <CrewAppBar venue={t.orgName} initials="AR" />

      <div style={{ font: `700 19px ${FONT}`, color: T.tx, margin: '14px 2px 0' }}>{t.title}</div>

      {/* coverage meter */}
      <div style={{ marginTop: 13, background: T.flagged, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.todaysCoverage}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', color: T.warnk }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: T.warn }} />{t.needsAttention}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ font: `700 24px ${FONT}`, color: T.tx }}>18 <span style={{ font: `600 14px ${FONT}`, color: T.tx2 }}>{t.ofShiftsFilled}</span></span>
          <span style={{ font: `700 13px ${FONT}`, color: T.warnk }}>2 {t.gaps}</span>
        </div>
        <div style={{ marginTop: 10, height: 9, borderRadius: 99, background: T.trk, overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: '90%', background: T.pos }} />
          <div style={{ flex: 1, background: `repeating-linear-gradient(45deg, ${T.warnt}, ${T.warnt} 5px, transparent 5px, transparent 10px)` }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginTop: 9, flexWrap: 'wrap' }}>
          <LegendDot c={T.pos}>18 {t.legendFilled}</LegendDot>
          <LegendDot c={T.warn}>2 {t.legendOpen}</LegendDot>
          <LegendDot c={T.neg}>1 {t.legendNoShowRisk}</LegendDot>
        </div>
      </div>

      {/* today/week + view modes */}
      <div style={{ marginTop: 15 }}>
        <div style={{ display: 'flex', gap: 4, background: T.surf2, border: `1px solid ${T.bd}`, borderRadius: 12, padding: 4 }}>
          <span style={{ flex: 1, textAlign: 'center', minHeight: 32, display: 'grid', placeItems: 'center', borderRadius: 9, font: `700 12px ${FONT}`, background: T.acc, color: T.acck }}>{t.today}</span>
          <span style={{ flex: 1, textAlign: 'center', minHeight: 32, display: 'grid', placeItems: 'center', borderRadius: 9, font: `600 12px ${FONT}`, color: T.tx2 }}>{t.week}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 10, alignItems: 'center' }}>
          <span style={{ font: `600 11px ${FONT}`, color: T.tx3 }}>{t.group}</span>
          <span style={{ minHeight: 28, display: 'inline-flex', alignItems: 'center', padding: '0 11px', borderRadius: 99, background: T.infot, border: `1px solid ${T.info}`, font: `600 11px ${FONT}`, color: T.infok }}>{t.byShift}</span>
          <span style={{ minHeight: 28, display: 'inline-flex', alignItems: 'center', padding: '0 11px', borderRadius: 99, background: T.surf, border: `1px solid ${T.bd}`, font: `600 11px ${FONT}`, color: T.tx2 }}>{t.byPerson}</span>
          <span style={{ minHeight: 28, display: 'inline-flex', alignItems: 'center', padding: '0 11px', borderRadius: 99, background: T.surf, border: `1px solid ${T.bd}`, font: `600 11px ${FONT}`, color: T.tx2 }}>{t.byRole}</span>
        </div>
      </div>

      {/* open shifts */}
      <div style={{ margin: '18px 2px 9px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.openShiftsActNow}</span>
        <span style={{ font: `700 11px ${FONT}`, color: T.warnk, background: T.warnt, borderRadius: 99, padding: '3px 9px' }}>2</span>
      </div>
      <div style={{ display: 'flex', background: T.surf, border: `1px dashed ${T.warn}`, borderRadius: 15, overflow: 'hidden' }}>
        <span style={{ width: 4, background: T.warn, flex: 'none', opacity: 0.6 }} />
        <div style={{ flex: 1, padding: '12px 12px', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ font: `700 13px ${FONT}`, color: T.tx, whiteSpace: 'normal' }}>5:30 - 11:00 PM</span>
            <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.warnt, color: T.warnk, borderRadius: 6, padding: '3px 7px' }}>{t.open}</span>
          </div>
          <div style={{ font: `500 11px ${FONT}`, color: T.tx2, marginTop: 4 }}>{t.roleServer} · Section 3 · Marcus {t.calledOut}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 11px' }}>
          <span style={{ minHeight: 30, display: 'inline-flex', alignItems: 'center', borderRadius: 9, background: T.acc, color: T.acck, font: `700 11px ${FONT}`, padding: '0 12px' }}>{t.fill}</span>
        </div>
      </div>
    </div>
  );
}
