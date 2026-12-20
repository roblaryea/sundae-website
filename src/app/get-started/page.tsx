import styles from '@/styles/company.module.css';
import Image from 'next/image';
import { cookies, headers } from 'next/headers';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadCaptureSurface } from '@/components/marketing/LeadCaptureSurface';
import { getAccessRequestCopy } from '@/lib/accessRequestCopy';
import { getWebsiteMessages, resolveWebsiteLocale } from '@/lib/i18n';
import { decodePricingIntent } from '@/lib/pricingIntent';
import { SIGNIN_URL } from '@/lib/urls';
import { buildResolvedPageMetadata } from '@/lib/solutionPageMetadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = resolveWebsiteLocale(await cookies());
  const copy = getAccessRequestCopy(locale);
  return {
    ...buildResolvedPageMetadata({ locale, pathname: '/get-started', title: copy.title, description: copy.description }),
    robots: { index: false, follow: false },
  };
}

export default async function GetStartedPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const locale = resolveWebsiteLocale(await cookies());
  const copy = getAccessRequestCopy(locale);
  const signIn = getWebsiteMessages(locale).pages.signIn;
  const pricingIntent = typeof params.cfg === 'string' ? decodePricingIntent(params.cfg) : null;
  // Guided booking suggests the visitor's country; Vercel sets this per request.
  const ipCountry = (await headers()).get('x-vercel-ip-country');
  return (
    <section className={styles.page}>
      <div className={styles.access}>
        <header className="max-w-2xl">
          <h1 className="font-display">{copy.title}</h1>
          <p className="body-lg text-[var(--text-supporting)]">{copy.description}</p>
          <Link href={SIGNIN_URL} className="mt-5 inline-flex min-h-11 items-center font-semibold text-[var(--text-primary)] underline underline-offset-4">{signIn.headingTitle}</Link>
          <div className={`${styles.photo} mt-7 hidden lg:block`}>
            <Image src="/images/editorial/service-plates.jpg" fill alt="" sizes="(min-width: 1024px) 450px, 1px" />
          </div>
        </header>
        <LeadCaptureSurface
          surface="get-started"
          mode="get-started"
          ctaLabel={copy.title}
          defaultMessage={copy.title}
          pricingIntent={pricingIntent}
          suggestedCountryIso={ipCountry}
        />
      </div>
    </section>
  );
}
