import openingCopy from '@/content/operator-openings.json'
import { OperatorOpeningTitle } from '@/components/ui/OperatorOpeningTitle'
import { operatorWorkflowCopy } from '@/lib/operatorWorkflowCopy';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';
import { decodePricingIntent } from "@/lib/pricingIntent";
import type { Metadata } from "next";
import React from 'react';
import { cookies, headers } from 'next/headers';
import { Button } from '@/components/ui/Button';
import { LeadCaptureSurface } from '@/components/marketing/LeadCaptureSurface';
import { DemoDiagnosticPromo } from '@/components/marketing/DemoDiagnosticPromo';
import { Check, Clock, Database, MessagesSquare } from 'lucide-react';
import { getGuidedBookingCopy } from '@/lib/leadConversation/copy';
import styles from './demo.module.css';
import { getWebsiteMessages, resolveWebsiteLocale } from '@/lib/i18n';
import { PRICING_URL } from '@/lib/links';


export async function generateMetadata(): Promise<Metadata> {
  const locale = resolveWebsiteLocale(await cookies());
  return {
    title: operatorWorkflowCopy[locale as keyof typeof operatorWorkflowCopy].shared.primaryCta,
    description: openingCopy[locale as keyof typeof openingCopy].demoDescription,
  };
}

export default async function DemoPage({ searchParams }: { searchParams: Promise<{ cfg?: string | string[]; workflow?: string | string[] }> }) {
  const params = await searchParams;
  const pricingIntent = typeof params.cfg === "string" ? decodePricingIntent(params.cfg) : null;
  const locale = resolveWebsiteLocale(await cookies());
  // Guided booking suggests the visitor's country; Vercel sets this per request.
  const ipCountry = (await headers()).get('x-vercel-ip-country');
  const copy = getWebsiteMessages(locale).pages.demo;
  const workflowCopy = operatorWorkflowCopy[locale as keyof typeof operatorWorkflowCopy];
  const commercial = getCommercialCopy(locale);
  const opening = openingCopy[locale as keyof typeof openingCopy];
  const workflowKey = typeof params.workflow === 'string' && Object.hasOwn(workflowCopy.pages, params.workflow) ? params.workflow as keyof typeof workflowCopy.pages : null;
  const requestMessage = workflowKey ? `${workflowCopy.pages[workflowKey].title} — ${workflowCopy.shared.primaryCta}` : workflowCopy.shared.primaryCta;
  const { reassurance } = getGuidedBookingCopy(locale);
  const benefits = [
    { title: 'Sundae Crew', description: opening.crewDescription, details: workflowCopy.shared.steps.slice(0, 2) },
    { title: 'Sundae Core', description: opening.coreDescription, details: workflowCopy.shared.steps.slice(2) },
    { title: workflowCopy.shared.connectedEyebrow, description: commercial.packageScope, details: [commercial.sampleWalkthrough] },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.opening}>
        <header className={styles.intro}>
          <p className="eyebrow">{workflowCopy.brand.eyebrow}</p>
          <h1>
            <OperatorOpeningTitle text={opening.demoTitle} accent="Sundae" />
          </h1>
        </header>
        <section id="demo-form" className={styles.booking} aria-label={copy.requestTitle}>
          <LeadCaptureSurface
            surface="demo"
            mode="demo"
            embedded
            heading={copy.requestTitle}
            ctaLabel={copy.ctaLabel}
            defaultMessage={requestMessage}
            pricingIntent={pricingIntent}
            workflowKey={workflowKey}
            suggestedCountryIso={ipCountry}
            reassurance={commercial.sampleWalkthrough}
          />
        </section>
        <div className={styles.details}>
          <p>{opening.demoDescription}</p>
          <ul>
            <li><Database aria-hidden />{reassurance.data}</li>
            <li><MessagesSquare aria-hidden />{reassurance.answers}</li>
            <li className={styles.guidedOnly}><Clock aria-hidden />{reassurance.time}</li>
          </ul>
        </div>
      </div>

      <section className={styles.agenda}>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="section-h2 mb-4">
            <OperatorOpeningTitle text={opening.sharedTitle} accent={opening.sharedAccent} />
          </h2>
          <p className="body-lg text-[var(--text-secondary)]">{opening.sharedDescription}</p>
        </div>
        <div className={styles.topics}>
          {benefits.map((benefit, index) => (
            <article key={benefit.title}>
              <span aria-hidden>{String(index + 1).padStart(2, '0')}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <ul>
                {benefit.details.map(detail => (
                  <li key={detail}><Check aria-hidden />{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* The self-guided diagnostic is optional, after the direct walkthrough request. */}
      <div className={styles.diagnostic}><DemoDiagnosticPromo /></div>

      {/* CTA Section */}
      <section className="border-t border-[var(--border-default)] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-h2 mb-6">
            {workflowCopy.shared.ctaTitle}
          </h2>
          <p className="body-xl mb-8 text-[var(--text-muted)]">
            {commercial.sampleWalkthrough}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#demo-form" variant="cta" size="lg" className="w-full sm:w-auto">
                {copy.bookDemo}
              </Button>
              <Button href={PRICING_URL} variant="outline-light" size="lg">
                {copy.viewPricing}
              </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
