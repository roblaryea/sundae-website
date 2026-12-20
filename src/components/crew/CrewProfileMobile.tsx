'use client';

import { usePhoneScreen } from '../ui/PhoneCarousel';
import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewProfileMobile.locales';

// User-visible English copy. Proper nouns (Lena Moretti, Sundae — DIFC, DIFC,
// EMP-0241) and pure dates stay inline and are NOT translated.
const EN = {
  orgName: 'Sundae - DIFC',
  role: 'Server',
  statusActive: 'Active',
  tenureYears: 'yrs',
  tenureMonths: 'mo',
  quickActions: 'Quick actions',
  timeOff: 'Time off',
  payslips: 'Payslips',
  documents: 'Documents',
  tasks: 'Tasks',
  myDocuments: 'My documents',
  docContract: 'Employment contract',
  docVisa: 'Visa & work permit',
  docPayslip: 'Latest payslip',
  signedOn: 'Signed',
  validTo: 'Valid to',
  editProfile: 'Edit profile',
};

const AVATAR = T.acc;

function FileIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path d="M4 2.5h6l3 3v9H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 2.5v3h3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function QuickAction({ label, children, slide }: { label: string; children: React.ReactNode; slide: number }) {
  const showScreen = usePhoneScreen();
  return (
    <button type="button" onClick={() => showScreen(slide)}
      style={{ background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 13, padding: 12, display: 'flex', alignItems: 'center', gap: 8 }}
    >
      <span style={{ flex: 'none', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.tx2 }}>
        {children}
      </span>
      <span style={{ font: `600 13px ${FONT}`, color: T.tx }}>{label}</span>
    </button>
  );
}

function DocRow({ title, meta, first }: { title: string; meta: string; first?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', borderTop: first ? undefined : `1px solid ${T.bd}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0, padding: '13px 15px' }}>
        <span style={{ width: 32, height: 32, borderRadius: 9, background: T.surf2, color: T.tx2, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <FileIcon />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: `600 14px ${FONT}`, color: T.tx }}>{title}</div>
          <div style={{ font: `500 12px ${FONT}`, color: T.tx3, marginTop: 2 }}>{meta}</div>
        </div>
      </div>
    </div>
  );
}

export function CrewProfileMobile() {
  const { t } = useCrewScreen(EN, LOC);
  return (
    <div className={styles.screen} data-crew-screen="Profile">
      <CrewAppBar />

      {/* identity hero */}
      <div style={{ marginTop: 16, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 20, padding: 17 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ width: 44, height: 44, borderRadius: '50%', background: AVATAR, color: T.acck, font: `700 17px ${FONT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', border: `2px solid ${T.surf}` }}>LM</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: `700 19px ${FONT}`, color: T.tx }}>Lena Moretti</div>
            <div style={{ font: `500 12px ${FONT}`, color: T.tx2, marginTop: 2 }}>{t.role} · {EN.orgName}</div>
          </div>
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.post, color: T.posk, borderRadius: 7, padding: '5px 9px', flex: 'none', whiteSpace: 'normal' }}>{t.statusActive}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '3px 8px', font: `600 11px ${FONT}`, color: T.tx2, flex: 'none' }}>2 {t.tenureYears} 4 {t.tenureMonths}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '3px 8px', font: `600 11px ${FONT}`, color: T.tx2, flex: 'none' }}>EMP-0241</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '3px 8px', font: `600 11px ${FONT}`, color: T.tx2, flex: 'none' }}>DIFC</span>
        </div>
      </div>

      {/* quick actions */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '18px 2px 8px' }}>{t.quickActions}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 6 }}>
        <QuickAction label={t.timeOff} slide={0}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="3" y="4" width="12" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 7.5h12M6 2.5v3M12 2.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </QuickAction>
        <QuickAction label={t.documents} slide={2}>
          <FileIcon />
        </QuickAction>
        <QuickAction label={t.tasks} slide={2}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 9l3 3 7-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </QuickAction>
      </div>

      {/* my documents */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '18px 2px 8px' }}>{t.myDocuments}</div>
      <div style={{ background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18, padding: 0 }}>
        <DocRow first title={t.docContract} meta={`${t.signedOn} 12 Jan 2024`} />
        <DocRow title={t.docVisa} meta={`${t.validTo} Aug 2027`} />
        <DocRow title={t.docPayslip} meta="March 2026" />
      </div>
    </div>
  );
}
