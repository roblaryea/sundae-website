"use client";

import { OperatingExample } from "@/components/product/OperatingExample";
import { examples, type SolutionId } from "@/components/product/operatingExamples";
import { MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SundaeIcon, type SundaeIconName } from "@/components/icons";
import { FadeUp } from "@/components/ui/PageAnimations";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { generatedUiLabels } from "@/lib/generatedUiLabels";
import sharedBuyerCopy from '@/content/buyer-clarity/shared.json';
import { localizeWebsiteHref } from '@/lib/i18n';

export type SolutionCopy = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  problemsEyebrow?: string;
  problemsTitle: string;
  problemsDescription: string;
  challenges: { title: string; description: string; icon: SundaeIconName }[];
  howTitle: string;
  howDescription: string;
  howSundaeHelps: { title: string; description: string; product: string; icon: SundaeIconName }[];
  outcomesTitle: string;
  outcomesDescription: string;
  outcomes: { title: string; description: string; icon: SundaeIconName }[];
  /**
   * Optional Crew callout - renders a small strip between Outcomes and Closing CTA.
   * Use to cross-reference /crew from persona pages where Crew is naturally relevant
   * (e.g. HR & People, Operations Leaders). Omit on personas where Crew is incidental.
   */
  crewCallout?: {
    eyebrow: string;
    title: string;
    description: string;
    ctaText: string;
  };
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
};

interface Props {
  copy: SolutionCopy;
  audience: SolutionId;
  primaryCtaHref?: string;
  secondaryCtaHref?: string;
  ctaButtonHref?: string;
}

/**
 * Shared visual layout for /solutions/* persona pages.
 *
 * The copy lives per-page so each page remains a discrete file (Option B
 * discipline). Only the visual frame - editorial hero, operating example,
 * three content sections, closing CTA - is shared, so the
 * persona pages stay visually consistent without per-page JSX drift.
 */
export function SolutionPageLayout({
  copy,
  audience,
  primaryCtaHref = "/demo",
  secondaryCtaHref,
  ctaButtonHref = "/demo",

}: Props) {
  const { locale, messages } = useWebsiteI18n();
  const secondaryHref = localizeWebsiteHref(secondaryCtaHref ?? '/results', locale);
  const secondaryLabel = secondaryCtaHref ? copy.secondaryCta : sharedBuyerCopy[locale as keyof typeof sharedBuyerCopy].proofLink;
  const labels = generatedUiLabels[locale as keyof typeof generatedUiLabels] ?? generatedUiLabels.en;
  const crewDestination = audience === "hr-teams" ? "/crew/scheduling" : "/crew";
  const sections = [
    { label: copy.problemsEyebrow || copy.badge, title: copy.problemsTitle, description: copy.problemsDescription, rows: copy.challenges },
    { label: labels.howSundaeHelps, title: copy.howTitle, description: copy.howDescription, rows: copy.howSundaeHelps },
    { label: labels.whatChanges, title: copy.outcomesTitle, description: copy.outcomesDescription, rows: copy.outcomes },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--navy-deep)] overflow-x-hidden">
        {/* ════════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════════ */}
        <section className="brand-editorial-wash relative pt-16 pb-16 px-5 sm:px-8 lg:py-24">
          <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] gap-10 lg:gap-12 items-center">
            <div>
              <div className="mb-6">
                <span className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[var(--text-secondary)]">{copy.badge}</span>
              </div>
              <h1 className="font-display font-medium text-[clamp(2.5rem,4.5vw,4.4rem)] leading-[1.04] tracking-tight mb-6 text-balance [overflow-wrap:anywhere] hyphens-auto" aria-label={`${copy.titleLine1} ${copy.titleLine2}`}>
                <span className="text-[var(--text-primary)]">{copy.titleLine1}</span>{" "}
                <br />
                <span className="italic text-[var(--text-warm)]">{copy.titleLine2}</span>
              </h1>
              <p className="body-xl max-w-xl mb-8">
                {copy.description}
              </p>
              <div className="flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    size="lg"
                    href={localizeWebsiteHref(primaryCtaHref, locale)}
                    trackingLabel="solution_hero_primary"
                    trackingMetadata={{ section: "hero", destination: primaryCtaHref }}
                  >
                    {primaryCtaHref === "/demo" ? messages.navbar.bookDemo : copy.primaryCta}
                  </Button>
                  <Button
                    variant="outline-light"
                    size="lg"
                    href={secondaryHref}
                    trackingLabel="solution_hero_secondary"
                    trackingMetadata={{ section: "hero", destination: secondaryHref }}
                  >
                    {secondaryLabel}
                  </Button>
              </div>
            </div>
            <OperatingExample
              example={examples[audience]}
              first={audience === "regional-managers" || audience === "multi-location-groups" ? 2 : 0}
              film={audience === "finance-teams" ? "sales" : audience === "hr-teams" ? "attendance" : "action"}
            />
          </div>
        </section>

        {sections.map(({ label, title, description, rows }, index) => (
          <section key={index} className="border-t border-[var(--border-default)] px-5 py-12 sm:px-8 lg:py-20">
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] lg:gap-20">
              <div>
                <p className="eyebrow mb-4">{label}</p>
                <h2 className="section-h2 text-balance">{title}</h2>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-[var(--text-supporting)]">{description}</p>
              </div>
              <ul className="divide-y divide-[var(--border-default)]">
                {rows.map(item => (
                  <li key={item.title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                    <span aria-hidden className="mt-1 shrink-0 text-[var(--text-warm)]">
                      <SundaeIcon name={item.icon} size="md" />
                    </span>
                    <div>
                      {"product" in item && typeof item.product === "string" && (
                        <p className="mb-2 text-sm font-semibold text-[var(--text-warm)]">{item.product}</p>
                      )}
                      <h3 className="text-xl font-semibold leading-tight text-[var(--text-primary)]">{item.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-[var(--text-supporting)]">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        {copy.crewCallout && (
          <section className="relative py-16 px-4 sm:px-6 lg:px-8">
            <div className="absolute inset-0 bg-mesh" />
            <div className="relative z-10 max-w-5xl mx-auto">
              <FadeUp>
                <div className="rounded-2xl p-7 sm:p-9 border border-[var(--warm-coral)]/30 bg-gradient-to-br from-[var(--warm-coral)]/[0.08] to-[var(--warm-coral)]/[0.02] shadow-[0_0_40px_rgba(255,92,77,0.10)]">
                  <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-6 items-center">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-warm)] font-bold mb-3">
                        {copy.crewCallout.eyebrow}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2 leading-tight">
                        {copy.crewCallout.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--text-supporting)] leading-relaxed max-w-2xl">
                        {copy.crewCallout.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                        <Button
                          variant="outline-light"
                          size="lg"
                          href={localizeWebsiteHref(crewDestination, locale)}
                          trackingLabel="solution_crew_crosslink"
                          trackingMetadata={{ section: "crew_callout", destination: crewDestination }}
                        >
                          {copy.crewCallout.ctaText} →
                        </Button>
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>
          </section>
        )}


        {/* ════════════════════════════════════════════════
            CLOSING CTA
        ════════════════════════════════════════════════ */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
          <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 55% 55% at 50% 18%, rgba(233,162,74,0.16) 0%, transparent 65%)' }} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <FadeUp>
              <h2 className="section-h2 mb-4" style={{ color: 'var(--ink)' }}>{copy.ctaTitle}</h2>
              <p className="body-lg mb-10 max-w-xl mx-auto" style={{ color: 'rgba(26,20,15,0.66)' }}>{copy.ctaDescription}</p>
                <Button
                  variant="cta"
                  size="lg"
                  href={localizeWebsiteHref(ctaButtonHref, locale)}
                  trackingLabel="solution_closing_primary"
                  trackingMetadata={{ section: "closing", destination: ctaButtonHref }}
                >
                  {ctaButtonHref === "/demo" ? messages.navbar.bookDemo : copy.ctaButton}
                </Button>
            </FadeUp>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
