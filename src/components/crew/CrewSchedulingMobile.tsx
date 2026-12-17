'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewSchedulingMobile.locales';

// English base strings (proper nouns + pure dates/times/numbers stay inline).
const EN = {
  shiftsLabel: 'shifts',
  nextShift: 'Next shift',
  startsIn: 'Starts in',
  roleServer: 'Server',
  section: 'Section',
  withYou: 'with you',
  acknowledge: 'Acknowledge',
  thisWeek: 'This week',
  dayWedAbbr: 'Wed',
  today: 'Today',
  upcoming: 'Upcoming',
  dayMon: 'M',
  dayTue: 'T',
  dayWed: 'W',
  dayThu: 'T',
  dayFri: 'F',
  daySat: 'S',
  daySun: 'S',
};

// shift template colours
const C = { blue: '#306088', amber: '#905626', purple: '#30624d', slate: '#52605b' } as const;

function Avatar({ initials, bg }: { initials: string; bg: string }) {
  return (
    <span
      style={{
        width: 24,
        height: 24,
        borderRadius: '50%',
        background: bg,
        color: '#fff',
        font: `700 11px ${FONT}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
        border: `2px solid ${T.surf}`,
        marginInlineEnd: -4,
      }}
    >
      {initials}
    </span>
  );
}

function Day({ d, n, dot, active }: { d: string; n: string; dot?: string; active?: boolean }) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 5,
        padding: '6px 0',
        borderRadius: 11,
        background: active ? T.acc : 'transparent',
      }}
    >
      <span style={{ font: `600 11px ${FONT}`, letterSpacing: '.04em', color: active ? T.acck : T.tx3 }}>{d}</span>
      <span style={{ font: `700 13px ${FONT}`, color: active ? T.acck : T.tx }}>{n}</span>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: active ? T.acck : dot || 'transparent' }} />
    </div>
  );
}

const confirmed: Record<string, string> = {
  en: 'Confirmed', ar: 'تم التأكيد', fr: 'Confirmé', es: 'Confirmado', de: 'Bestätigt',
  nl: 'Bevestigd', pt: 'Confirmado', hi: 'पुष्टि हुई', ur: 'تصدیق ہو گئی', it: 'Confermato',
  pl: 'Potwierdzono', tr: 'Onaylandı', 'zh-Hans': '已确认', ja: '確認済み', ko: '확인됨',
  id: 'Dikonfirmasi', vi: 'Đã xác nhận', ro: 'Confirmat', sv: 'Bekräftat', bn: 'নিশ্চিত হয়েছে',
  th: 'ยืนยันแล้ว', ms: 'Disahkan',
};

export function CrewSchedulingMobile() {
  const [acknowledged, setAcknowledged] = useState(false);
  const { t, locale } = useCrewScreen(EN, LOC);
  return (
    <div className={styles.screen} data-crew-screen="Scheduling">
      <CrewAppBar initials="PS" />

      <div className={styles.row} style={{ marginTop: 15 }}>
        <strong style={{ fontSize: 17 }}>Jun 22 – 28</strong>
        <span style={{ color: T.tx3 }}>4 {t.shiftsLabel} · 30h</span>
      </div>

      {/* week strip */}
      <div style={{ display: 'flex', gap: 3, marginTop: 11 }}>
        <Day d={t.dayMon} n="22" dot={T.info} />
        <Day d={t.dayTue} n="23" />
        <Day d={t.dayWed} n="24" active />
        <Day d={t.dayThu} n="25" />
        <Day d={t.dayFri} n="26" dot={T.warn} />
        <Day d={t.daySat} n="27" dot={T.acc} />
        <Day d={t.daySun} n="28" />
      </div>

      {/* next shift hero */}
      <div
        style={{
          marginTop: 13,
          background: T.hero,
          border: `1px solid ${T.bd}`,
          borderRadius: 17,
          padding: 14,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: C.purple }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.nextShift}</span>
          <span style={{ font: `600 11px ${FONT}`, color: T.tx3 }}>{t.startsIn} 2h 30m</span>
        </div>
        <div style={{ font: `700 20px ${FONT}`, letterSpacing: '-.01em', color: T.tx, marginTop: 8 }}>5:30 - 11:00 PM</div>
        <div style={{ font: `500 12px ${FONT}`, color: T.tx2, marginTop: 4 }}>Sundae - DIFC · {t.roleServer} · {t.section} 3</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginTop: 13 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex' }}>
              <Avatar initials="LM" bg={C.purple} />
              <Avatar initials="AR" bg={C.blue} />
              <Avatar initials="KS" bg={C.amber} />
              <Avatar initials="+1" bg={C.slate} />
            </div>
            <span style={{ font: `600 11px ${FONT}`, color: T.tx2, whiteSpace: 'normal' }}>4 {t.withYou}</span>
          </div>
          <button
            type="button"
            aria-pressed={acknowledged}
            onClick={() => setAcknowledged(value => !value)}
            style={{
              minHeight: 40,
              display: 'flex', alignItems: 'center', gap: 5,
              border: 'none',
              borderRadius: 10,
              background: acknowledged ? T.post : T.acc,
              color: acknowledged ? T.pos : T.acck,
              font: `700 12px ${FONT}`,
              padding: '0 14px',
            }}
          >
            {acknowledged && <Check aria-hidden size={15} />} {acknowledged ? confirmed[locale as keyof typeof confirmed] : t.acknowledge}
          </button>
        </div>
      </div>

      {/* this week */}
      <div style={{ margin: '18px 2px 9px' }}>
        <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.thisWeek}</span>
      </div>
      <div style={{ font: `600 11px ${FONT}`, color: T.tx3, margin: '0 2px 6px' }}>{t.dayWedAbbr} 24 Jun · {t.today}</div>
      <div style={{ display: 'flex', background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 15, overflow: 'hidden' }}>
        <span style={{ width: 4, background: C.purple, flex: 'none' }} />
        <div style={{ flex: 1, padding: '12px 12px 12px 11px', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ font: `700 13px ${FONT}`, color: T.tx, whiteSpace: 'normal' }}>5:30 - 11:00 PM</span>
            <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.infot, color: T.infok, borderRadius: 6, padding: '3px 7px', whiteSpace: 'normal' }}>{t.upcoming}</span>
          </div>
          <div style={{ font: `500 11px ${FONT}`, color: T.tx2, marginTop: 4 }}>Sundae - DIFC · {t.roleServer}</div>
        </div>
        {acknowledged && <Check size={17} style={{ margin: 'auto 10px', color: T.acc }} aria-hidden />}
      </div>
    </div>
  );
}
