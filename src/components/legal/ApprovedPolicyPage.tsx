import Link from "next/link";
import { getLocalizedPathname, type WebsiteLocale } from "@/lib/i18n";
import { PrintPolicy } from "./PrintPolicy";
import styles from "./policy.module.css";

const labels: Record<WebsiteLocale, [contents: string, print: string]> = {
  en: ["Contents", "Print"], ar: ["المحتويات", "طباعة"], es: ["Contenido", "Imprimir"],
  fr: ["Sommaire", "Imprimer"], de: ["Inhalt", "Drucken"], it: ["Indice", "Stampa"],
  nl: ["Inhoud", "Afdrukken"], pt: ["Índice", "Imprimir"], pl: ["Spis treści", "Drukuj"],
  ro: ["Cuprins", "Tipăriți"], sv: ["Innehåll", "Skriv ut"], tr: ["İçindekiler", "Yazdır"],
  "zh-Hans": ["目录", "打印"], ko: ["목차", "인쇄"], ja: ["目次", "印刷"],
  hi: ["विषय सूची", "प्रिंट करें"], ur: ["فہرست", "پرنٹ کریں"], bn: ["সূচিপত্র", "প্রিন্ট করুন"],
  id: ["Daftar isi", "Cetak"], ms: ["Kandungan", "Cetak"], th: ["สารบัญ", "พิมพ์"],
  vi: ["Mục lục", "In"],
};
import type { ApprovedPolicySection } from "@/lib/legal/approved-policies";

type ApprovedPolicyPageProps = {
  locale: WebsiteLocale;
  badge: string;
  title: string;
  description: string;
  notice?: string;
  effectiveDate: string;
  version: string;
  sections: readonly ApprovedPolicySection[];
  alternateHref: "/privacy" | "/terms";
  alternateLabel: string;
  contactEmail: string;
  effectiveDateLabel: string;
  versionLabel: string;
  questionsLabel: string;
};

export function ApprovedPolicyPage({
  locale,
  badge,
  title,
  description,
  notice,
  effectiveDate,
  version,
  sections,
  alternateHref,
  alternateLabel,
  contactEmail,
  effectiveDateLabel,
  versionLabel,
  questionsLabel,
}: ApprovedPolicyPageProps) {
  const [contentsLabel, printLabel] = labels[locale as keyof typeof labels];
  // Index-based anchors preserve existing numbered links across translations.
  const contents = (
    <nav aria-label={contentsLabel} className={styles.index}>
      {sections.map((section, index) => (
        <a key={section.title} href={`#section-${index + 1}`}>{section.title}</a>
      ))}
    </nav>
  );

  return (
    <div className={styles.policy}>
      <header className="border-b border-[var(--border-default)] pb-8">
        <p className="eyebrow">{badge}</p>
        <h1 className="hero-h1 mt-4">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-supporting)]">{description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <span>{effectiveDateLabel} <time dateTime={version}>{effectiveDate}</time></span>
          <span>{versionLabel} <bdi>{version}</bdi></span>
          <PrintPolicy label={printLabel} />
        </div>
        {notice && <p className="mt-5 border-s-2 border-[var(--accent-warm)] ps-4 text-sm leading-relaxed">{notice}</p>}
      </header>

      <div className="grid items-start gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pt-12 print:block">
        <aside className="lg:sticky lg:top-28 print:hidden">
          <details className="border-b border-[var(--border-default)] pb-3 lg:hidden">
            <summary className="cursor-pointer py-3 font-semibold">{contentsLabel}</summary>
            {contents}
          </details>
          <div className="hidden lg:block">
            <p className="eyebrow mb-3">{contentsLabel}</p>
            {contents}
          </div>
          <a href={`mailto:${contactEmail}`} dir="ltr" className="mt-3 inline-flex min-h-11 max-w-full items-center text-sm underline underline-offset-4">{contactEmail}</a>
        </aside>

        <article aria-label={title}>
          {sections.map((section, index) => (
            <section className={styles.clause} key={section.title} aria-labelledby={`section-${index + 1}`}>
              <h2 id={`section-${index + 1}`} className="mb-4 scroll-mt-28 font-display text-2xl leading-tight sm:text-3xl">
                <a href={`#section-${index + 1}`}>{section.title}</a>
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[1.0625rem] leading-8 text-[var(--text-supporting)]">{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <footer className="mt-12 border-t border-[var(--border-default)] pt-8">
            <p>{questionsLabel} <a className="font-medium underline underline-offset-4" href={`mailto:${contactEmail}`}><bdi>{contactEmail}</bdi></a>.</p>
            <Link href={getLocalizedPathname(alternateHref, locale)}
              className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-[var(--border-emphasis)] px-5 py-2 font-medium hover:bg-[var(--surface-faint)] print:hidden">
              {alternateLabel}
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
