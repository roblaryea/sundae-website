'use client';

import { useId, useState } from 'react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { DinnerPlan } from '@/app/product/DinnerPlan';
import platformStyles from '@/app/product/platform.module.css';
import { dinnerStory } from './dinnerStory';
import { dinnerExample } from './dinnerExample';
import styles from './ConnectedPlatformStory.module.css';

/** A manually explored example connecting the two product families.
 * The surrounding story is localized; the sample product interface is English. */
export function ConnectedPlatformStory({ id }: { id?: string }) {
  const { locale } = useWebsiteI18n();
  const [title, ...explanations] = dinnerStory[locale as keyof typeof dinnerStory];
  const heading = useId();
  const [step, setStep] = useState(0);

  return (
    <section id={id} className={`${platformStyles.platform} ${styles.section}`} aria-labelledby={heading} data-connected-platform-story>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Sundae Core + Sundae Crew</p>
          <h2 id={heading} className="section-h2">{title}</h2>
          <ol className={styles.stages}>
            {dinnerExample.steps.map(([label], index) => (
              <li key={label} data-active={step === index}>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{label}</h3>
                  <p>{explanations[index]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.diagram}>
          <DinnerPlan example={dinnerExample} step={step} choose={setStep} />
        </div>
      </div>
    </section>
  );
}
