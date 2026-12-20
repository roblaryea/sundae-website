'use client';

import { useId } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CrewShiftStory } from '@/components/crew/CrewShiftStory';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { getLocalizedPathname } from '@/lib/i18n';
import { crewNavLocales } from '@/lib/crewNavLocales';
import openingCopy from '@/content/operator-openings.json';
import storyCopy from '@/content/platform-story.json';
import styles from './CrewWorkflowOverview.module.css';

/** A compact counterpart to the Core overview, with a manager-led Crew example. */
export function CrewWorkflowOverview({ id }: { id?: string }) {
  const { locale } = useWebsiteI18n();
  const opening = openingCopy[locale as keyof typeof openingCopy];
  const story = storyCopy[locale as keyof typeof storyCopy];
  const crew = crewNavLocales[locale as keyof typeof crewNavLocales];
  const heading = useId();

  return (
    <section id={id} className={styles.section} aria-labelledby={heading} data-crew-workflow-overview>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Sundae Crew</p>
          <h2 id={heading} className="section-h2">{story.crewRole}</h2>
          <p className={styles.description}>{opening.crewDescription}</p>
          <ul className={styles.links}>
            {crew.crewList.slice(0, 3).map(link => (
              <li key={link.href}>
                <Link href={getLocalizedPathname(link.href, locale)}>{link.name}<ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" /></Link>
              </li>
            ))}
          </ul>
          <Link className={styles.next} href={getLocalizedPathname('/crew', locale)}>Sundae Crew<ArrowUpRight size={18} aria-hidden="true" className="rtl:-scale-x-100" /></Link>
        </div>
        <div className={styles.example}>
          <CrewShiftStory slug="scheduling" />
        </div>
      </div>
    </section>
  );
}
