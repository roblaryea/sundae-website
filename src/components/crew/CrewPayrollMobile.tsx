'use client';

import { ChevronRight } from 'lucide-react';
import { usePhoneScreen } from '../ui/PhoneCarousel';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { crewConv, crewFmt, crewMoney, crewCurrencyCode } from './crewCurrency';
import { LOC } from './locales/CrewPayrollMobile.locales';

const EN = {
  myPay: 'My Pay',
  paidMonthly: 'Paid monthly',
  netPay: 'Net pay',
  march: 'March',
  paid: 'Paid',
  breakdown: 'Breakdown',
  grossPay: 'Gross pay',
  tax: 'Tax',
  pension: 'Pension',
  ytdGross: 'YTD gross',
  ytdTax: 'YTD tax',
  ytdNet: 'YTD net',
  downloadPayslip: 'Download payslip',
} as const;

function Row({ k, v, tone, bold }: { k: string; v: string; tone?: string; bold?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ font: `${bold ? 600 : 500} 12px ${FONT}`, color: bold ? T.tx : T.tx2 }}>{k}</span>
      <span style={{ font: `700 12px ${FONT}`, color: bold ? T.pos : tone || T.tx }}>{v}</span>
    </div>
  );
}

export function CrewPayrollMobile() {
  const showScreen = usePhoneScreen();
  const { t, locale } = useCrewScreen(EN, LOC);
  const currencyCode = crewCurrencyCode(locale);
  const isGbp = currencyCode === 'GBP';
  const dec = isGbp ? 2 : 0;

  // Sum integrity (gross − tax − pension = net): derive net from converted parts.
  const grossC = crewConv(locale, 2800) + crewConv(locale, 280) + crewConv(locale, 160);
  const taxC = crewConv(locale, 612);
  const pensionC = crewConv(locale, 130);
  const netC = grossC - taxC - pensionC;

  // Year-to-date (gross − tax = net): derive net from converted parts.
  const ytdGrossC = crewConv(locale, 8720);
  const ytdTaxC = crewConv(locale, 1634);
  const ytdNetC = ytdGrossC - ytdTaxC;

  return (
    <div className={styles.screen} data-crew-screen="Payroll">
      <CrewAppBar venue="Sundae · UK" />

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '14px 2px 0' }}>
        <span style={{ font: `700 20px ${FONT}`, letterSpacing: '-.02em' }}>{t.myPay}</span>
        <span style={{ font: `500 11px ${FONT}`, color: T.tx3 }}>{t.paidMonthly} · {currencyCode}</span>
      </div>

      {/* net pay hero */}
      <div style={{ marginTop: 12, background: T.hero, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 15, position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: T.acc }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3 }}>{t.netPay} · {t.march}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '3px 7px', font: `600 11px ${FONT}`, color: T.tx2 }}>{currencyCode}</span>
        </div>
        <button type="button" className={styles.amount} onClick={() => showScreen(1)}>
          {crewFmt(locale, netC, dec)} <ChevronRight size={19} aria-hidden />
        </button>
        <div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: T.post, borderRadius: 8, padding: '4px 9px', font: `600 11px ${FONT}`, color: T.pos }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: T.acc }} /> {t.paid} · 28 Mar
          </span>
        </div>
      </div>

      {/* deductions breakdown */}
      <div style={{ marginTop: 13, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 16, padding: 14 }}>
        <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, marginBottom: 11 }}>{t.breakdown}</div>
        <div className={styles.segments} aria-hidden="true">
          <span style={{ flex: netC, background: T.acc }} />
          <span style={{ flex: taxC, background: T.neg }} />
          <span style={{ flex: pensionC, background: T.warn }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <Row k={t.grossPay} v={crewFmt(locale, grossC, dec)} />
          <Row k={t.tax} v={`−${crewFmt(locale, taxC, dec)}`} tone={T.neg} />
          <Row k={t.pension} v={`−${crewFmt(locale, pensionC, dec)}`} tone={T.warn} />
          <div style={{ height: 1, background: T.bd, margin: '3px 0' }} />
          <Row k={t.netPay} v={crewFmt(locale, netC, dec)} bold />
        </div>
      </div>

      {/* year to date */}
      <div style={{ marginTop: 13, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(72px,1fr))', gap: 6 }}>
        {[
          { k: t.ytdGross, v: crewMoney(locale, 8720, 0) },
          { k: t.ytdTax, v: crewMoney(locale, 1634, 0) },
          { k: t.ytdNet, v: crewFmt(locale, ytdNetC, 0) },
        ].map((s) => (
          <div key={s.k} style={{ flex: 1, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 13, padding: '11px 4px', textAlign: 'center' }}>
            <div style={{ font: `600 11px ${FONT}`, letterSpacing: '.06em', textTransform: 'uppercase', color: T.tx3 }}>{s.k}</div>
            <div style={{ font: `700 14px ${FONT}`, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* thumb-zone action */}
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 38, borderRadius: 12, background: T.acc, color: T.acck, font: `700 12px ${FONT}` }}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 2v8m0 0l3-3m-3 3L5 7M3 13h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {t.downloadPayslip}
      </div>
    </div>
  );
}
