'use client';

import { CrewAppBar, FONT, T } from './CrewPreviewMobile';
import styles from './CrewPreview.module.css';
import { useCrewScreen } from './crewI18n';
import { LOC } from './locales/CrewDocumentsMobile.locales';

const EN = {
  title: 'Documents & tasks',
  toSignOnboarding: 'to sign · onboarding',
  sectionToSign: 'To sign',
  signCta: 'Sign',
  due: 'Due',
  dueToday: 'Due today',
  docLeavePolicy: 'Updated leave policy',
  docHealthSafety: 'Health & safety brief',
  onboardingChecklist: 'Onboarding checklist',
  of: 'of',
  done: 'done',
  statusDone: 'Done',
  statusNow: 'Now',
  statusPending: 'Pending',
  taskContract: 'Contract signed',
  taskRtw: 'Right-to-work verified',
  taskBank: 'Bank details',
  addToGetPaid: 'Add to get paid',
  taskUniform: 'Uniform & locker',
  taskFirstShift: 'First shift booked',
  addBankDetails: 'Add bank details',
};

function FileIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path d="M4 2.5h6l3 3v9H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 2.5v3h3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
      <path d="M4 8l2.4 2.4L11 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SignRow({ title, due, dueTone, signLabel, first }: { title: string; due: string; dueTone: string; signLabel: string; first?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', borderTop: first ? undefined : `1px solid ${T.bd}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0, padding: '13px 15px' }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: T.infot, color: T.infok, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <FileIcon />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: `600 14px ${FONT}`, color: T.tx }}>{title}</div>
          <div style={{ font: `500 12px ${FONT}`, color: dueTone, marginTop: 2 }}>{due}</div>
        </div>
        <div style={{ background: T.infot, color: T.infok, border: 'none', borderRadius: 10, padding: '9px 15px', font: `700 12px ${FONT}`, flex: 'none' }}>{signLabel}</div>
      </div>
    </div>
  );
}

function ChecklistRow({
  title,
  meta,
  metaTone,
  state,
  doneLabel,
  nowLabel,
  first,
}: {
  title: string;
  meta: string;
  metaTone: string;
  state: 'done' | 'now' | 'pending';
  doneLabel: string;
  nowLabel: string;
  first?: boolean;
}) {
  let marker;
  if (state === 'done') {
    marker = (
      <span style={{ width: 28, height: 28, borderRadius: '50%', background: T.post, color: T.posk, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <CheckIcon />
      </span>
    );
  } else if (state === 'now') {
    marker = (
      <span style={{ width: 28, height: 28, borderRadius: '50%', background: T.warnt, border: `1.5px solid ${T.warn}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: T.warn }} />
      </span>
    );
  } else {
    marker = <span style={{ width: 28, height: 28, borderRadius: '50%', border: `1.5px solid ${T.bd}`, display: 'flex', flex: 'none' }} />;
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', borderTop: first ? undefined : `1px solid ${T.bd}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0, padding: '13px 15px' }}>
        {marker}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: `600 14px ${FONT}`, color: T.tx }}>{title}</div>
          <div style={{ font: `500 12px ${FONT}`, color: metaTone, marginTop: 2 }}>{meta}</div>
        </div>
        {state === 'done' && (
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.post, color: T.posk, borderRadius: 7, padding: '5px 9px', flex: 'none', whiteSpace: 'normal' }}>{doneLabel}</span>
        )}
        {state === 'now' && (
          <span style={{ font: `700 11px ${FONT}`, letterSpacing: '.04em', textTransform: 'uppercase', background: T.warnt, color: T.warnk, borderRadius: 7, padding: '5px 9px', flex: 'none', whiteSpace: 'normal' }}>{nowLabel}</span>
        )}
      </div>
    </div>
  );
}

export function CrewDocumentsMobile() {
  const { t } = useCrewScreen(EN, LOC);
  return (
    <div className={styles.screen} data-crew-screen="Documents">
      <CrewAppBar />

      {/* title */}
      <div style={{ margin: '14px 2px 0' }}>
        <div style={{ font: `700 20px ${FONT}`, letterSpacing: '-.02em' }}>{t.title}</div>
        <div style={{ font: `500 11px ${FONT}`, color: T.tx3, marginTop: 2 }}>2 {t.toSignOnboarding}</div>
      </div>

      {/* to sign */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '16px 2px 8px' }}>{t.sectionToSign} · 2</div>
      <div style={{ background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18 }}>
        <SignRow title={t.docLeavePolicy} due={t.dueToday} dueTone={T.warnk} signLabel={t.signCta} first />
        <SignRow title={t.docHealthSafety} due={`${t.due} 5 Apr`} dueTone={T.tx3} signLabel={t.signCta} />
      </div>

      {/* onboarding checklist */}
      <div style={{ font: `700 11px ${FONT}`, letterSpacing: '.065em', textTransform: 'uppercase', color: T.tx3, margin: '18px 2px 8px' }}>{t.onboardingChecklist}</div>
      <div style={{ background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18, padding: '15px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ font: `600 13px ${FONT}`, color: T.tx }}>3 {t.of} 5 {t.done}</span>
          <span style={{ font: `600 11px ${FONT}`, color: T.posk }}>60%</span>
        </div>
        <div style={{ height: 8, borderRadius: 99, background: T.trk, overflow: 'hidden' }}>
          <span style={{ display: 'block', height: '100%', width: '60%', background: T.acc, borderRadius: 99 }} />
        </div>
      </div>

      <div style={{ marginTop: 10, background: T.surf, border: `1px solid ${T.bd}`, borderRadius: 18 }}>
        <ChecklistRow title={t.taskContract} meta="12 Jan" metaTone={T.tx3} state="done" doneLabel={t.statusDone} nowLabel={t.statusNow} first />
        <ChecklistRow title={t.taskRtw} meta="12 Jan" metaTone={T.tx3} state="done" doneLabel={t.statusDone} nowLabel={t.statusNow} />
        <ChecklistRow title={t.taskBank} meta={t.addToGetPaid} metaTone={T.tx2} state="now" doneLabel={t.statusDone} nowLabel={t.statusNow} />
        <ChecklistRow title={t.taskUniform} meta={t.statusPending} metaTone={T.tx2} state="pending" doneLabel={t.statusDone} nowLabel={t.statusNow} />
        <ChecklistRow title={t.taskFirstShift} meta={t.statusPending} metaTone={T.tx2} state="pending" doneLabel={t.statusDone} nowLabel={t.statusNow} />
      </div>

      {/* thumb-zone action - single next step */}
      <div style={{ width: '100%', minHeight: 48, marginTop: 18, border: 'none', borderRadius: 14, background: T.acc, color: T.acck, font: `700 14px ${FONT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
        {t.addBankDetails}
      </div>
    </div>
  );
}
