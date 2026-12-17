"use client";

import { BookDemoButton } from '@/components/ui/BookDemoButton';

/**
 * Upsell Opportunity Index - depth-grade replacement for the shallow
 * menu-margin calculator. Quantifies the revenue Sundae's Guest Experience
 * + Revenue Intelligence modules would surface by analyzing attach-rate
 * gaps across menu categories.
 *
 * Why this is depth-grade:
 *   • Multi-category attach rate gap analysis (Sundae's actual signal)
 *   • Compares your numbers against industry attach-rate ranges
 *   • Computes a $/$ year opportunity from closing each gap
 *   • Outputs a ranked priority list with specific category names
 *
 * The in-product version computes this against your actual menu item
 * combinations, not just category aggregates. This estimator gives the
 * directional read.
 */

import { useState, useMemo, type ReactNode } from "react";
import Link from "next/link";
import { SundaeIcon } from "@/components/icons";
import { CURRENCIES, CURRENCY_REGIONS, getCurrencySymbol } from "@/lib/currencies";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { getLocalizedPathname, type RequiredEnglishLocalizedRecord } from "@/lib/i18n";
import { getGeneratedLocalCopy } from "@/lib/generatedLocalCopy";
import { generatedLocalCopy } from "@/generated-locales/app_tools_upsell_opportunity_index_page";

type CategoryId = "appetizers" | "sides" | "drinks" | "desserts" | "addons";

type UpsellCopy = {
  back: string;
  hero: { badge: string; title: string; description: string };
  baseline: { title: string; subtitle: string };
  fields: { dailyCovers: string; outletCount: string; currency: string };
  attach: { title: string; subtitle: string; healthy: string }; // healthy: "Healthy: {min}-{max}%"
  categories: Record<CategoryId, string>;
  index: { title: string; strong: string; several: string; significant: string };
  recoverable: {
    title: string;
    to: string;
    multiOutlet: string; // "across {outlets} outlets"
    singleOutlet: string; // "per outlet"
    daysSuffix: string; // "{days} operating days/yr"
    assumes: string; // "Assumes {low}-{high}% ..."
  };
  priorities: { label: string; item: string }; // item: "Lift attach from {current} → {healthy} · recover {range}"
  cta: string;
  footnoteLabel: string;
  footnote: string; // "... {low}-{high}% ... {days} ..."
};

const localizedCopy: RequiredEnglishLocalizedRecord<UpsellCopy> = {
  en: {
    back: "Back to Tools",
    hero: {
      badge: "GUEST + REVENUE INTELLIGENCE",
      title: "Upsell Opportunity Index",
      description:
        "Enter the share of orders that include each item type. Compare your mix with the reference ranges and review the estimated opportunity for each category.",
    },
    baseline: { title: "Operation baseline", subtitle: "Per outlet, current operating average." },
    fields: { dailyCovers: "Daily covers / outlet", outletCount: "Outlet count", currency: "Currency" },
    attach: {
      title: "Current attach rates",
      subtitle: "% of orders that include the category. The shaded band shows the reference range.",
      healthy: "Healthy: {min}-{max}%",
    },
    categories: {
      appetizers: "Appetizers / Starters",
      sides: "Sides",
      drinks: "Beverages (non-alc)",
      desserts: "Desserts",
      addons: "Add-ons / Upgrades",
    },
    index: {
      title: "Upsell Opportunity Index",
      strong: "Strong attach health across the menu",
      several: "Several categories underperforming",
      significant: "Significant attach-rate gaps across the menu",
    },
    recoverable: {
      title: "Recoverable annual revenue · range",
      to: "to",
      multiOutlet: "across {outlets} outlets",
      singleOutlet: "per outlet",
      daysSuffix: "{days} operating days/yr",
      assumes:
        "Assumes {low}-{high}% of the identified attach-gap closes in the first 6 months with training + nudges.",
    },
    priorities: {
      label: "What Sundae would do - top 3 priorities",
      item: "Lift attach from {current} → {healthy} · recover {range}",
    },
    cta: "See this on your menu mix",
    footnoteLabel: "Methodology (conservative defaults):",
    footnote:
      "Index = average of each category’s (current / healthy-floor) ratio, capped at 1. Gap-close revenue = covers × (healthy-floor − current) ÷ 100 × avg ticket impact × close-rate range ({low}-{high}% - what training + nudges actually move) × {days} operating days/yr. Output is a range, not a single optimistic figure. Healthy attach ranges are full-service / fast-casual industry medians; Sundae Guest CRM + Revenue Intelligence calibrate against your specific menu mix, daypart, and tenure cohort in production.",
  },
};

/** Plain string interpolation: replaces {token} with the matching value. */
function tpl(s: string, v: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? String(v[k]) : `{${k}}`));
}

/** Token interpolation that keeps dynamic values bold while leaving word order to the translation. */
function interpolateNodes(s: string, v: Record<string, ReactNode>): ReactNode[] {
  return s.split(/(\{\w+\})/g).map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/);
    return m && m[1] in v ? <span key={i}>{v[m[1]]}</span> : <span key={i}>{part}</span>;
  });
}

type CategoryInput = {
  id: CategoryId;
  label: string;
  /** Industry healthy attach-rate range (% of orders that include this category) */
  healthyMin: number;
  healthyMax: number;
  /** Average ticket impact when attached (in input currency) */
  avgTicketImpact: number;
  /** Current attach rate the user provides */
  currentAttach: string;
};

const DEFAULT_CATEGORIES: CategoryInput[] = [
  { id: "appetizers", label: "Appetizers / Starters", healthyMin: 35, healthyMax: 55, avgTicketImpact: 8,  currentAttach: "22" },
  { id: "sides",      label: "Sides",                 healthyMin: 60, healthyMax: 80, avgTicketImpact: 4,  currentAttach: "48" },
  { id: "drinks",     label: "Beverages (non-alc)",   healthyMin: 70, healthyMax: 90, avgTicketImpact: 5,  currentAttach: "55" },
  { id: "desserts",   label: "Desserts",              healthyMin: 18, healthyMax: 30, avgTicketImpact: 7,  currentAttach: "9" },
  { id: "addons",     label: "Add-ons / Upgrades",    healthyMin: 25, healthyMax: 45, avgTicketImpact: 3,  currentAttach: "12" },
];

// Realistic close-rate on the gap to healthy attach (you don't close the
// full gap with training + nudges - research and operator data put the
// achievable lift at 25-45% of the identified gap in the first 6 months).
const CLOSE_RATE_LOW = 0.25;
const CLOSE_RATE_HIGH = 0.45;
const OPERATING_DAYS = 350;

export default function UpsellOpportunityIndexPage() {
  const { locale } = useWebsiteI18n();
  const copy =
    localizedCopy[locale as keyof typeof localizedCopy] ??
    getGeneratedLocalCopy(localizedCopy, generatedLocalCopy.localizedCopy, locale) ??
    localizedCopy.en;
  const [dailyCovers, setDailyCovers] = useState("280");
  const [outletCount, setOutletCount] = useState("1");
  const [currency, setCurrency] = useState("USD");
  const [categories, setCategories] = useState<CategoryInput[]>(DEFAULT_CATEGORIES);
  const symbol = getCurrencySymbol(currency);

  const analysis = useMemo(() => {
    const covers = parseFloat(dailyCovers) || 0;
    const outlets = Number(outletCount);
    if (!Number.isSafeInteger(outlets) || outlets < 1) return null;
    if (covers <= 0 || categories.some(cat => !cat.currentAttach ||
      Number(cat.currentAttach) < 0 || Number(cat.currentAttach) > 100)) return null;

    const rows = categories.map((cat) => {
      const current = parseFloat(cat.currentAttach) || 0;
      const gapToHealthy = Math.max(0, cat.healthyMin - current);
      const incrementalAttaches = covers * (gapToHealthy / 100);
      const dailyFullClose = incrementalAttaches * cat.avgTicketImpact;
      // Realistic recovery range - only 25-45% of the gap closes typically
      const annualLow = dailyFullClose * CLOSE_RATE_LOW * OPERATING_DAYS * outlets;
      const annualHigh = dailyFullClose * CLOSE_RATE_HIGH * OPERATING_DAYS * outlets;
      const annualMid = (annualLow + annualHigh) / 2;
      const status: "healthy" | "low" | "very_low" =
        current >= cat.healthyMin ? "healthy" :
        current >= cat.healthyMin - 10 ? "low" : "very_low";

      return { ...cat, current, gapToHealthy, incrementalAttaches, annualLow, annualHigh, annualMid, status };
    });

    const totalAnnualLow = rows.reduce((sum, r) => sum + r.annualLow, 0);
    const totalAnnualHigh = rows.reduce((sum, r) => sum + r.annualHigh, 0);
    const ranked = [...rows].sort((a, b) => b.annualMid - a.annualMid);
    const topThree = ranked.slice(0, 3).filter((r) => r.annualMid > 0);

    const indexScore = Math.round(
      (rows.reduce((sum, r) => {
        const healthyRatio = Math.min(1, r.current / r.healthyMin);
        return sum + healthyRatio;
      }, 0) / rows.length) * 100,
    );

    return { rows, ranked, topThree, totalAnnualLow, totalAnnualHigh, indexScore, outlets };
  }, [categories, dailyCovers, outletCount]);

  const fmt = (n: number) => `${symbol}${Math.round(n).toLocaleString(locale)}`;

  return (
    <div className="min-h-screen bg-[var(--navy-deep)]">
      <section className="pt-10 lg:pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-default)]">
        <div className="max-w-4xl mx-auto">
          <Link href={getLocalizedPathname("/tools", locale)} className="inline-flex items-center gap-2 text-sm text-[var(--text-supporting)] hover:text-[var(--text-primary)] mb-6 transition-colors">
            <SundaeIcon name="balance" size="sm" />
            {copy.back}
          </Link>
          <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[var(--text-warm)] mb-3">
            {copy.hero.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-3 text-balance">
            {copy.hero.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-supporting)] max-w-2xl">
            {copy.hero.description}
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="min-w-0 lg:col-span-3 space-y-6">
            <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-raised)] p-4 sm:p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">{copy.baseline.title}</h2>
              <p className="text-sm text-[var(--text-supporting)] mb-4">{copy.baseline.subtitle}</p>
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="dailyCovers" className="block text-xs font-semibold text-[var(--text-supporting)] uppercase tracking-wider mb-1.5">{copy.fields.dailyCovers}</label>
                  <input id="dailyCovers" type="number" inputMode="decimal" value={dailyCovers} onChange={(e) => setDailyCovers(e.target.value)} className="w-full bg-[var(--surface-emphasis)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--warm-coral)]" />
                </div>
                <div>
                  <label htmlFor="outletCount" className="block text-xs font-semibold text-[var(--text-supporting)] uppercase tracking-wider mb-1.5">{copy.fields.outletCount}</label>
                  <input id="outletCount" type="number" inputMode="decimal" min="1" value={outletCount} onChange={(e) => setOutletCount(e.target.value)} className="w-full bg-[var(--surface-emphasis)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--warm-coral)]" />
                </div>
                <div>
                  <label htmlFor="currency" className="block text-xs font-semibold text-[var(--text-supporting)] uppercase tracking-wider mb-1.5">{copy.fields.currency}</label>
                  <select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full bg-[var(--surface-emphasis)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--warm-coral)]">
                    {CURRENCY_REGIONS.map((region) => (
                      <optgroup key={region} label={region}>
                        {CURRENCIES.filter((c) => c.region === region).map((c) => <option key={c.code} value={c.code}>{c.code} - {c.symbol}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-raised)] p-4 sm:p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">{copy.attach.title}</h2>
              <p className="text-sm text-[var(--text-supporting)] mb-4">{copy.attach.subtitle}</p>
              <div className="space-y-3">
                {categories.map((cat, i) => (
                  <div key={cat.id} className="grid gap-3 border-b border-[var(--border-default)] py-2 sm:grid-cols-3 sm:items-center">
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{copy.categories[cat.id]}</div>
                      <div className="text-xs text-[var(--text-supporting)]">{tpl(copy.attach.healthy, { min: cat.healthyMin, max: cat.healthyMax })}</div>
                    </div>
                    <div className="sm:col-span-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="number" inputMode="decimal" aria-label={copy.categories[cat.id]} min="0" max="100" step="any"
                          value={cat.currentAttach}
                          onChange={(e) => {
                            const next = [...categories];
                            next[i] = { ...cat, currentAttach: e.target.value };
                            setCategories(next);
                          }}
                          className="w-20 bg-[var(--surface-emphasis)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--warm-coral)]"
                       />
                        <span className="text-xs text-[var(--text-supporting)]">%</span>
                        {/* Mini gauge */}
                        <div className="relative flex-1 h-2 bg-[var(--surface-emphasis)] rounded-full overflow-hidden">
                          <div
                            className="absolute h-full bg-emerald-500/30 rounded-full"
                            style={{ left: `${cat.healthyMin}%`, width: `${cat.healthyMax - cat.healthyMin}%` }}
                         />
                          <div
                            className="absolute top-0 w-1 h-full bg-[var(--warm-coral)]"
                            style={{ left: `${Math.max(0, Math.min(98, parseFloat(cat.currentAttach) || 0))}%` }}
                         />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-2" aria-live="polite">
            {!analysis && <p role="status" className="text-[var(--text-supporting)]">{copy.baseline.subtitle} {copy.attach.subtitle} (0–100%)</p>}
            {analysis && (
              <div className="lg:sticky lg:top-32 space-y-4">
                {/* Index score */}
                <div className="rounded-2xl border-2 border-[var(--warm-coral)]/40 bg-gradient-to-br from-[var(--warm-coral)]/8 to-transparent p-6 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-warm)] mb-2">
                    {copy.index.title}
                  </p>
                  <div className="text-5xl font-bold text-[var(--text-primary)] tabular-nums mb-1">
                    {analysis.indexScore}
                    <span className="text-2xl text-[var(--text-supporting)]">/100</span>
                  </div>
                  <div className="text-xs text-[var(--text-supporting)]">
                    {analysis.indexScore >= 85 ? copy.index.strong :
                     analysis.indexScore >= 65 ? copy.index.several :
                     copy.index.significant}
                  </div>
                </div>

                {/* Annual recoverable revenue · range */}
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 [html.light_&]:text-emerald-900 mb-2">
                    {copy.recoverable.title}
                  </p>
                  <div className="text-xl font-bold text-[var(--text-primary)] tabular-nums mb-1">
                    {fmt(analysis.totalAnnualLow)} <span className="text-base text-[var(--text-supporting)] font-medium">{copy.recoverable.to}</span> {fmt(analysis.totalAnnualHigh)}
                  </div>
                  <div className="text-xs text-[var(--text-supporting)]">
                    {analysis.outlets > 1 ? tpl(copy.recoverable.multiOutlet, { outlets: analysis.outlets }) : copy.recoverable.singleOutlet} · {tpl(copy.recoverable.daysSuffix, { days: OPERATING_DAYS })}
                  </div>
                  <p className="text-xs text-[var(--text-supporting)] italic mt-2 leading-snug">
                    {tpl(copy.recoverable.assumes, { low: Math.round(CLOSE_RATE_LOW * 100), high: Math.round(CLOSE_RATE_HIGH * 100) })}
                  </p>
                </div>

                {/* Top 3 priorities */}
                {analysis.topThree.length > 0 && (
                  <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-raised)] p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <SundaeIcon name="performance" size="sm" className="text-[var(--text-warm)]" />
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-supporting)]">
                        {copy.priorities.label}
                      </p>
                    </div>
                    <ol className="space-y-3">
                      {analysis.topThree.map((r, i) => (
                        <li key={r.id} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--warm-coral)]/15 border border-[var(--warm-coral)]/30 text-[var(--text-warm)] text-xs font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-[var(--text-primary)]">{copy.categories[r.id]}</div>
                            <div className="text-xs text-[var(--text-supporting)] leading-snug">
                              {interpolateNodes(copy.priorities.item, {
                                current: <span className="text-[var(--text-secondary)] font-semibold">{r.current.toFixed(0)}%</span>,
                                healthy: <span className="text-emerald-300 [html.light_&]:text-emerald-900 font-semibold">{r.healthyMin}%</span>,
                                range: <span className="text-emerald-300 [html.light_&]:text-emerald-900 font-semibold">{fmt(r.annualLow)}-{fmt(r.annualHigh)}/yr</span>,
                              })}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <BookDemoButton
                  href={getLocalizedPathname("/demo", locale)}
                  variant="primary"
                  className="w-full"
                  trackingLabel="book_demo_upsell_opportunity_tool"
                  trackingMetadata={{ location: "tool_results" }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto rounded-xl border border-[var(--border-default)] bg-white/[0.015] p-4">
          <p className="text-xs text-[var(--text-supporting)] leading-relaxed">
            <strong className="text-[var(--text-secondary)]">{copy.footnoteLabel}</strong>{" "}
            {tpl(copy.footnote, {
              low: Math.round(CLOSE_RATE_LOW * 100),
              high: Math.round(CLOSE_RATE_HIGH * 100),
              days: OPERATING_DAYS,
            })}
          </p>
        </div>
      </section>
    </div>
  );
}
