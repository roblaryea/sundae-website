'use client';

import { useState } from 'react';
import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { crewMoney } from './crewCurrency';
import { LOC } from './locales/CrewClockInMobile.locales';

// English base strings. Proper nouns (Priya, Leo, Ana), times, dates and pure
// numbers stay inline in the JSX; currency is handled by crewMoney.
const EN = {
  tuesday: 'Tuesday',
  greeting: 'Hi,',
  nextShift: 'Next shift',
  tonight: 'Tonight',
  roleServer: 'Server',
  section: 'Section',
  with: 'with',
  clockIn: 'Clock in',
  shiftStartsIn: 'Shift starts in',
  minShort: 'min',
  lastPayslip: 'Last payslip',
  paid: 'Paid',
  friday: 'Friday',
  dAgo: 'd ago',
  view: 'View',
  thisWeek: 'This week',
  hShort: 'h',
  breakLabel: 'Break',
  logged: 'Logged',
};

export function CrewClockInMobile() {
  const [logged, setLogged] = useState(false);
  const { t, locale } = useCrewScreen(EN, LOC);

  return (
    <div className={styles.screen} data-crew-screen="ClockIn">
      <CrewAppBar initials="PS" />
      <div style={{ marginTop: 10, font: `600 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>
        {t.tuesday} · 5:18 PM
      </div>
      <div style={{ font: `600 21px ${FONT}`, color: T.tx, marginTop: 6 }}>{t.greeting} Priya</div>

      {/* next shift */}
      <div style={{ marginTop: 12, background: T.hero, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15 }}>
        <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.nextShift}</div>
        <div style={{ font: `600 17px ${FONT}`, color: T.tx, marginTop: 6 }}>{t.tonight} · 5:30 - 11:00 PM</div>
        <div style={{ font: `500 12px ${FONT}`, color: T.tx2, marginTop: 3 }}>{t.roleServer} · {t.section} 3 · {t.with} Leo &amp; Ana</div>
      </div>

      <button
        type="button"
        data-phone-clock
        className={styles.clock}
        aria-label={t.clockIn}
        aria-pressed={logged}
        onClick={() => setLogged(value => !value)}
      >
        {logged ? <Check aria-hidden size={31} /> : <Clock3 aria-hidden size={31} strokeWidth={1.5} />}
        <span aria-live="polite">
          {logged ? t.logged : t.clockIn}
          <small>{logged ? '5:18 PM' : `${t.shiftStartsIn} 12 ${t.minShort}`}</small>
        </span>
        {!logged && <ArrowRight size={18} aria-hidden />}
      </button>

      {/* last payslip */}
      <div style={{ marginTop: 16, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 16, padding: 15, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div>
          <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.lastPayslip}</div>
          <div style={{ font: `700 19px ${FONT}`, color: T.tx, marginTop: 4 }}>{crewMoney(locale, 842, 2)}</div>
          <div style={{ font: `500 11px ${FONT}`, color: T.tx2, marginTop: 2 }}>{t.paid} {t.friday} · 4{t.dAgo}</div>
        </div>
        <span style={{ marginInlineStart: 'auto', minHeight: 32, display: 'flex', alignItems: 'center', border: `1px solid ${T.bd}`, borderRadius: 11, background: 'transparent', color: T.tx2, font: `600 12px ${FONT}`, padding: '0 14px' }}>
          {t.view}
        </span>
      </div>

      {/* hours this week */}
      <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
        <div style={{ flex: 1, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: 13 }}>
          <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.08em', textTransform: 'uppercase', color: T.tx3 }}>{t.thisWeek}</div>
          <div style={{ font: `700 17px ${FONT}`, color: T.tx, marginTop: 4 }}>28.5{t.hShort}</div>
        </div>
        <div style={{ flex: 1, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 14, padding: 13 }}>
          <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.08em', textTransform: 'uppercase', color: T.tx3 }}>{t.breakLabel}</div>
          <div style={{ font: `700 17px ${FONT}`, color: T.acc, marginTop: 4 }}>{t.logged}</div>
        </div>
      </div>
    </div>
  );
}
