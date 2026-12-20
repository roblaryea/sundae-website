'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { getLocalizedPathname } from '@/lib/i18n';
import supportCopy from '@/content/support-system.json';

// Illustrative catalogue examples. Availability is scoped on /integrations.
const systems = ['Oracle MICROS Simphony', 'Square', '7shifts', 'Deputy', 'MarketMan', 'Deliverect', 'SevenRooms', 'OpenTable', 'Google Ads', 'QuickBooks', 'Xero', 'Sage'];

export function SectionEcosystemStrip() {
  const { locale } = useWebsiteI18n();
  const copy = supportCopy[locale as keyof typeof supportCopy];
  return (
    <section aria-labelledby="ecosystem-heading" className="home-ecosystem-strip border-t border-[var(--border-default)] py-16 sm:py-20">
      <div className="site-container grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">{copy.iLabel}</p>
          <h2 id="ecosystem-heading" className="section-h2">{copy.iLead} {copy.iEm}</h2>
          <Link className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[var(--text-muted)] font-semibold text-[var(--text-primary)] hover:text-[var(--service-accent)]" href={getLocalizedPathname('/integrations', locale)}>
            {copy.iLabel}<ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" />
          </Link>
        </div>
        <div>
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3" aria-label={copy.iLabel}>
            {systems.map(name => <li key={name} className="border-t border-[var(--border-default)] py-4 text-sm font-medium leading-relaxed text-[var(--text-primary)]">{name}</li>)}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-[var(--text-supporting)]">{copy.iNote}</p>
        </div>
      </div>
    </section>
  );
}
