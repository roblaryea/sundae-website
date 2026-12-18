'use client';

import { useId } from 'react';
import { Check, CheckCircle2, CheckCheck, CircleDashed, Clock3, FileCheck2, FileText, LockKeyhole, Minus } from 'lucide-react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { CycleFrames, ExampleCycleControl, useExampleLoop } from '@/components/product/ExampleCycle';
import { sample } from '@/components/product/OperatingExample';
import { productExamples } from '@/components/product/productExamples';
import type { CrewModuleSlug } from './crewModules';
import styles from './crewShiftStory.module.css';

// Each view illustrates the same reviewed operating example as its text readout.
// Sample operations are shown in English, with a localized disclosure outside it.
function Roster({ step }: { step: number }) {
  const assigned = step > 0;
  const Status = [CircleDashed, Clock3, CheckCheck][step];
  const roster = [
    ['Mina', '01111'], ['Jess', '11011'], ['Luca', '10111'], ['Ari', '11101'],
    [assigned ? 'Alex' : 'Open', assigned ? '00001' : '00000'],
  ];
  return (
    <div className={styles.roster} data-shift={['open', 'pending', 'confirmed'][step]}>
      <div className={styles.rosterRow}>
        {['Dinner', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => <span key={day}>{day}</span>)}
      </div>
      {roster.map(([name, days], i) => (
        <div key={i} className={styles.rosterRow} data-cover={i === 4}>
          <span>{name}</span>
          {Array.from(days, (on, j) => (
            <span key={j} data-assigned={on === '1'} data-open={i === 4 && j === 4 && !assigned}>
              {i === 4 && j === 4 ? <Status size={16} strokeWidth={2.3} /> :
                on === '1' ? <Check size={15} /> : <Minus size={12} />}
            </span>
          ))}
        </div>
      ))}
      <CycleFrames active={step}>
        <p>Friday · One server needed</p>
        <p>Friday · Awaiting Alex’s reply</p>
        <p>Friday · Alex confirmed</p>
      </CycleFrames>
    </div>
  );
}

function Clock({ step }: { step: number }) {
  return (
    <div className={styles.clock} data-open={step === 0}>
      <div><strong>Alex</strong><span>{step === 2 && <CheckCircle2 size={15} />}{['Open shift', 'Corrected shift', 'Approved shift'][step]}</span></div>
      <div className={styles.interval}>
        <b>5 pm</b>
        <span>{step === 0 ? 'Clock-out needed' : '5 hours'}</span>
        <b>{step === 0 ? '?' : '10 pm'}</b>
      </div>
      <div className={styles.timeScale}>
        {['5', '6', '7', '8', '9', '10 pm'].map(time => <span key={time}>{time}</span>)}
      </div>
      <div><span>Week total</span><strong>{step === 0 ? '30 h + open shift' : '30 h + 5 h = 35 h'}</strong></div>
    </div>
  );
}

function PayRun({ step }: { step: number }) {
  const count = step === 2 ? 24 : 23;
  return (
    <div className={styles.payRun}>
      <div className={styles.dial}>
        <svg viewBox="0 0 116 116" fill="none" strokeWidth="10">
          <circle cx="58" cy="58" r="50" stroke="var(--border-default)" />
          <circle cx="58" cy="58" r="50" pathLength="24" stroke="var(--mint)"
            strokeDasharray={count + ' 24'} transform="rotate(-90 58 58)" />
          {count < 24 && <circle cx="58" cy="58" r="50" pathLength="24" stroke="var(--gold)"
            strokeDasharray="0.8 24" transform="rotate(-103.5 58 58)" />}
        </svg>
        <strong>{count}<small> / 24</small></strong>
        <span>Ready</span>
      </div>
      <div>
        <CycleFrames active={step}>
          <div><strong>Missing hours</strong><p>One record held</p></div>
          <div><strong>Recalculating</strong><p>Correction approved</p></div>
          <div><strong>Review complete</strong><p>No records on hold</p></div>
        </CycleFrames>
        <div className={styles.payslips}>
          {Array.from({ length: 24 }, (_, i) => <i key={i} data-held={i >= count} />)}
        </div>
      </div>
    </div>
  );
}

function DocumentAccess({ step }: { step: number }) {
  const File = step === 2 ? FileCheck2 : FileText;
  return (
    <div className={styles.access}>
      <div><File size={21} /><strong>Alex · Onboarding</strong><span>{['Sent', 'Pending', 'Verified'][step]}</span></div>
      {['Employee', 'Manager', 'HR'].map((role, i) => (
        <div key={role} data-focus={step === i}>
          {i === 1 ? <LockKeyhole size={15} /> : <CheckCircle2 size={15} />}
          <strong>{role}</strong>
          <span>{['Own file', 'Status only', 'Verify file'][i]}</span>
        </div>
      ))}
    </div>
  );
}

function Coverage({ step }: { step: number }) {
  // Four Friday closes and two other gaps over 28 days.
  const gaps = [4, 8, 11, 18, 23, 25];
  return (
    <div className={styles.coverage}>
      <div className={styles.week}>
        {['June', 'M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => <span key={i}>{day}</span>)}
      </div>
      {[0, 1, 2, 3].map(week => (
        <div className={styles.week} key={week}>
          <span>{week * 7 + 1}–{week * 7 + 7}</span>
          {Array.from({ length: 7 }, (_, day) => {
            const gap = gaps.includes(week * 7 + day);
            return <span key={day} data-gap={gap} data-focus={step !== 1 && day === 4}>{gap && '1'}</span>;
          })}
        </div>
      ))}
      <CycleFrames active={step}>
        <p>Gaps by day · Four Friday closes</p>
        <p>6 gaps across 120 planned shifts</p>
        <p>Trial extra cover on two Fridays</p>
      </CycleFrames>
    </div>
  );
}

const charts = {
  scheduling: Roster,
  'time-attendance': Clock,
  payroll: PayRun,
  people: DocumentAccess,
  'people-intelligence': Coverage,
};

export function CrewShiftStory({ slug }: { slug: CrewModuleSlug }) {
  const { locale } = useWebsiteI18n();
  const panel = useId();
  const example = productExamples[slug];
  const cycle = useExampleLoop(example.steps.length);
  const { ref, step, playing, choose } = cycle;
  const Chart = charts[slug];
  return (
    <figure ref={ref} id="shift-example" className={styles.story} data-operating-example data-example-playing={playing}>
      <div dir="ltr" lang="en" className={styles.surface} data-stage={step}>
        <header>
          <p>{slug === 'scheduling'
            ? <span>Market · Friday · <span className={styles.hours}>5–10 pm</span></span>
            : example.context}</p>
          <div className={styles.controls}>
            <span aria-hidden>0{step + 1} / 03</span>
            <ExampleCycleControl cycle={cycle} />
          </div>
          <h2>{example.title}</h2>
        </header>
        <div className={styles.choices} role="group" aria-label={example.title}>
          {example.steps.map(([name], index) => (
            <button type="button" key={name} aria-controls={panel} aria-pressed={step === index} onClick={() => choose(index)}>
              {name}
            </button>
          ))}
        </div>
        <div id={panel} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div className={styles.chart} data-crew-chart={slug} aria-hidden="true">
            <Chart step={step} />
          </div>
          <CycleFrames active={step}>
            {example.steps.map(([label, result, facts]) => (
              <dl key={label} className={styles.readout}>
                <div><dt>{label}</dt><dd>{result}</dd></div>
                {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
              </dl>
            ))}
          </CycleFrames>
          <CycleFrames active={step}>
            {example.steps.map(([label, , , note], index) => (
              <p className={styles.note} key={label}>
                {note}
                {slug === 'scheduling' && index === 1 && <span className="sr-only"> Awaiting Alex’s reply.</span>}
              </p>
            ))}
          </CycleFrames>
        </div>
      </div>
      <figcaption>{sample[locale as keyof typeof sample]}</figcaption>
    </figure>
  );
}
