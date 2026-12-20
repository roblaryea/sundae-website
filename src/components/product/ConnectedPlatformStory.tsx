'use client';

import { useId } from 'react';
import { useExampleLoop } from './ExampleCycle';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { DinnerPlan } from '@/app/product/DinnerPlan';
import platformStyles from '@/app/product/platform.module.css';
import { dinnerStory } from './dinnerStory';
import { dinnerExample } from './dinnerExample';
import styles from './ConnectedPlatformStory.module.css';

/** A dinner shift connecting the two product families.
 * The surrounding story is localized; the sample product interface is English. */
export function ConnectedPlatformStory({ id }: { id?: string }) {
  const { locale } = useWebsiteI18n();
  const [title, ...explanations] = dinnerStory[locale as keyof typeof dinnerStory];
  const heading = useId();
  const cycle = useExampleLoop(dinnerExample.steps.length);

  return (
    <section id={id} className={`${platformStyles.platform} ${styles.section}`} aria-labelledby={heading} data-connected-platform-story>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Sundae Core + Sundae Crew</p>
          <h2 id={heading} className="section-h2">{title}</h2>
          <ol className={styles.stages}>
            {dinnerExample.steps.map(([label], index) => (
              <li key={label} data-active={cycle.step === index}>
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
          <DinnerPlan example={dinnerExample} cycle={cycle} />
        </div>
      </div>
    </section>
  );
}
