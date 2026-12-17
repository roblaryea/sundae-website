'use client';

import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewNoShowRiskMobile.locales';

const EN = {
  // header
  orgName: 'Sundae - DIFC',
  // title
  title: 'No-show risk',
  tonight: 'Tonight',
  allOutlets: 'all outlets',
  // verdict
  riskEyebrow: 'Risk',
  tonightLower: 'tonight',
  shifts: 'shifts',
  verdictBody: 'Two shifts likely to go uncovered tonight - line up cover early.',
  // section
  atRiskShifts: 'At-risk shifts',
  // risk badge suffix ("68% risk")
  riskSuffix: 'risk',
  // roles
  roleBar: 'Bar',
  roleServer: 'Server',
  // drivers
  driverNoClockIn: 'No clock-in last {n}',
  driverLateThisMonth: 'Late {n}× this month',
  driverSwappedTwice: 'Swapped twice',
  driverOpenRequest: 'Open request pending',
  // CTAs
  lineUpCover: 'Line up cover',
  lineUpCoverTonight: 'Line up cover for tonight',
} as const;

function RiskShift({
  initials,
  avatar,
  name,
  role,
  risk,
  time,
  drivers,
  ctaLabel,
}: {
  initials: string;
  avatar: string;
  name: string;
  role: string;
  risk: string;
  time: string;
  drivers: string[];
  ctaLabel: string;
}) {
  return (
    <div style={{ marginTop: 12, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: avatar,
            color: '#fff',
            font: `700 13.9px ${FONT}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
            border: `2px solid ${T.surf}`,
          }}
        >
          {initials}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: `600 14px ${FONT}`, color: T.tx }}>{name}</div>
          <div style={{ font: `500 12px ${FONT}`, color: T.tx3, marginTop: 1 }}>{role}</div>
        </div>
        <span
          style={{
            font: `700 11px ${FONT}`,
            letterSpacing: '.04em',
            textTransform: 'uppercase',
            background: T.warnt,
            color: T.warnk,
            borderRadius: 7,
            padding: '5px 9px',
            flex: 'none',
            whiteSpace: 'normal',
          }}
        >
          {risk}
        </span>
      </div>
      <div style={{ font: `600 12px ${FONT}`, color: T.tx2, marginTop: 11 }}>{time}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 10 }}>
        {drivers.map((d) => (
          <span
            key={d}
            style={{
              font: `600 11px ${FONT}`,
              background: T.surf2,
              color: T.tx2,
              border: `1px solid ${T.bd}`,
              borderRadius: 7,
              padding: '5px 9px',
              flex: 'none',
              whiteSpace: 'normal',
            }}
          >
            {d}
          </span>
        ))}
      </div>
      <div
        style={{
          width: '100%',
          minHeight: 42,
          marginTop: 13,
          border: 'none',
          borderRadius: 12,
          background: T.acc,
          color: T.acck,
          font: `700 13px ${FONT}`,
        }}
      >
        {ctaLabel}
      </div>
    </div>
  );
}

export function CrewNoShowRiskMobile() {
  const { t } = useCrewScreen(EN, LOC);

  return (
    <div className={styles.screen} data-crew-screen="NoShowRisk">
      <CrewAppBar venue={t.orgName} initials="AR" />

      {/* title */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', margin: '16px 2px 4px' }}>
        <div>
          <h2 style={{ font: `700 23px ${FONT}`, letterSpacing: '-.02em', color: T.tx, margin: 0 }}>{t.title}</h2>
          <div style={{ font: `500 12px ${FONT}`, color: T.tx3, marginTop: 3 }}>
            {t.tonight} · {t.allOutlets}
          </div>
        </div>
      </div>

      {/* verdict */}
      <div
        style={{
          marginTop: 12,
          background: T.flagged,
          border: `1px solid ${T.bd}`,
          borderRadius: 20,
          padding: 17,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: T.warn }} />
        <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>
          {t.riskEyebrow} · {t.tonightLower}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 9 }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: T.warn, boxShadow: '0 0 0 4px rgba(245,158,11,.18)' }} />
          <span style={{ font: `700 28px ${FONT}`, letterSpacing: '-.02em', color: T.warnk }}>2 {t.shifts}</span>
        </div>
        <div style={{ font: `500 13px/1.5 ${FONT}`, color: T.tx2, marginTop: 9 }}>{t.verdictBody}</div>
      </div>

      {/* at-risk shifts */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '18px 2px 8px' }}>
        {t.atRiskShifts}
      </div>

      <RiskShift
        initials="JD"
        avatar={T.negk}
        name="Jonas Dietrich"
        role={`${t.roleBar} · JBR`}
        risk={`68% ${t.riskSuffix}`}
        time="8:00 PM - 2:00 AM · JBR"
        drivers={[t.driverNoClockIn.replace('{n}', '2'), t.driverLateThisMonth.replace('{n}', '3')]}
        ctaLabel={t.lineUpCover}
      />

      <RiskShift
        initials="MA"
        avatar={T.warn}
        name="Mona Aziz"
        role={`${t.roleServer} · DIFC`}
        risk={`54% ${t.riskSuffix}`}
        time="6:00 PM - 12:00 AM · DIFC"
        drivers={[t.driverSwappedTwice, t.driverOpenRequest]}
        ctaLabel={t.lineUpCover}
      />

      {/* bottom CTA */}
      <div
        style={{
          width: '100%',
          minHeight: 48,
          marginTop: 18,
          border: 'none',
          borderRadius: 14,
          background: T.acc,
          color: T.acck,
          font: `700 14px ${FONT}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {t.lineUpCoverTonight}
      </div>
    </div>
  );
}
