'use client';

import { useId } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { getLocalizedPathname, parseWebsiteLocaleFromPathname } from '@/lib/i18n';
import { buildPricingSimulatorUrl } from '@/lib/pricingNavigation';
import guidanceCopy from '@/content/support-guidance.json';
import productCopy from '@/content/buyer-clarity/product.json';
import sharedCopy from '@/content/buyer-clarity/shared.json';
import commercialCopy from '@/content/commercial-copy.json';
import { storyNextStepHeading } from './storyNextStepCopy';
import styles from './StoryNextStep.module.css';

type NextStep = { href: string; label: string; external?: boolean };

/** Optional next destinations for the short platform story, with either family as a valid starting point. */
export function StoryNextStep() {
  const pathname = usePathname();
  const { locale } = useWebsiteI18n();
  const titleId = useId();
  const path = parseWebsiteLocaleFromPathname(pathname).pathname;
  const guidance = guidanceCopy[locale as keyof typeof guidanceCopy];
  const nextSteps: Partial<Record<string, NextStep[]>> = {
    '/': [{ href: '/product', label: guidance.platformCta }],
    '/product': [
      { href: '/core', label: guidance.coreCta },
      { href: '/crew', label: guidance.crewCta },
    ],
    '/core': [
      { href: '/product/recovery', label: productCopy[locale as keyof typeof productCopy].loopCta },
      { href: '/crew', label: guidance.crewCta },
    ],
    '/crew': [
      { href: '/core', label: guidance.coreCta },
      { href: buildPricingSimulatorUrl(locale), label: commercialCopy[locale as keyof typeof commercialCopy].comparePackages, external: true },
    ],
    '/product/recovery': [{ href: '/results', label: sharedCopy[locale as keyof typeof sharedCopy].proofLink }],
    '/why-sundae': [{ href: '/product', label: guidance.platformCta }],
  };
  const steps = nextSteps[path];
  if (!pathname || !steps) return null;

  return (
    <nav className={styles.band} aria-labelledby={titleId} data-story-next-step data-story-next-from={path}>
      <div className={styles.inner}>
        <h2 id={titleId} className={styles.heading}>{storyNextStepHeading[locale as keyof typeof storyNextStepHeading]}</h2>
        <ul className={styles.links}>
          {steps.map(step => (
            <li key={step.href}>
              {step.external ? (
                <a href={step.href} data-story-next-href={step.href}>
                  <span>{step.label}</span><ArrowUpRight size={20} aria-hidden />
                </a>
              ) : (
                <Link href={getLocalizedPathname(step.href, locale)} data-story-next-href={step.href}>
                  <span>{step.label}</span><ArrowRight size={20} aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
