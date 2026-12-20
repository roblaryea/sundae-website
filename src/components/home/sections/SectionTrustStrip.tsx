"use client";

import { FadeUp } from "@/components/ui/PageAnimations";
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import supportCopy from '@/content/support-system.json';
import { getLocalizedPathname } from '@/lib/i18n';
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/components_home_sections_SectionTrustStrip'

type LocalizedCopy = {
  eyebrow: string;
  headline: string;
  items: { title: string; supporting: string }[];
};

const localizedCopy: Record<"en" | "ar" | "fr" | "es", LocalizedCopy> = {
  en: {
    eyebrow: "BUILT ENTERPRISE-GRADE",
    headline: "Audit-ready. API-first. From day one.",
    items: [
      { title: "RBAC", supporting: "Granular role permissions" },
      { title: "Audit Trails", supporting: "Every metric to source row" },
      { title: "Public API", supporting: "REST + webhooks" },
      { title: "99.4% Sync SLO", supporting: "On Sundae Core" },
      { title: "Encrypted", supporting: "In transit & at rest" },
      { title: "Governed Schema", supporting: "500+ food-service data models" },
    ],
  },
  ar: {
    eyebrow: "مبني بمعايير المؤسسات",
    headline: "جاهز للتدقيق. API أولاً. من اليوم الأول.",
    items: [
      { title: "RBAC", supporting: "صلاحيات أدوار دقيقة" },
      { title: "سجلات تدقيق", supporting: "كل مقياس إلى صف المصدر" },
      { title: "API عامة", supporting: "REST + webhooks" },
      { title: "SLO مزامنة 99.4%", supporting: "على Sundae Core" },
      { title: "مشفّر", supporting: "أثناء النقل والتخزين" },
      { title: "مخطط محكوم", supporting: "أكثر من 500 نموذج بيانات خدمات الطعام" },
    ],
  },
  fr: {
    eyebrow: "GRADE ENTREPRISE",
    headline: "Audit-ready. API-first. Dès le premier jour.",
    items: [
      { title: "RBAC", supporting: "Permissions de rôle granulaires" },
      { title: "Pistes d'audit", supporting: "Chaque métrique à la source" },
      { title: "API publique", supporting: "REST + webhooks" },
      { title: "SLO sync 99,4%", supporting: "Sur Sundae Core" },
      { title: "Chiffré", supporting: "En transit & au repos" },
      { title: "Schéma gouverné", supporting: "500+ modèles de données de restauration" },
    ],
  },
  es: {
    eyebrow: "GRADO EMPRESARIAL",
    headline: "Listo para auditoría. API-first. Desde el día uno.",
    items: [
      { title: "RBAC", supporting: "Permisos de rol granulares" },
      { title: "Pistas de auditoría", supporting: "Cada métrica a la fuente" },
      { title: "API pública", supporting: "REST + webhooks" },
      { title: "SLO sync 99,4%", supporting: "En Sundae Core" },
      { title: "Cifrado", supporting: "En tránsito y en reposo" },
      { title: "Esquema gobernado", supporting: "500+ modelos de datos de hostelería" },
    ],
  },
};

export function SectionTrustStrip() {
  const { locale } = useWebsiteI18n();
  const copy = localizedCopy[locale as keyof typeof localizedCopy] ?? getGeneratedLocalCopy(localizedCopy, generatedLocalCopy.localizedCopy, locale) ?? localizedCopy.en;
  const support = supportCopy[locale as keyof typeof supportCopy];

  return (
    <section aria-labelledby="trust-headline" className="relative -mt-6 sm:-mt-10 pt-0 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(169,184,107,0.04),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <FadeUp className="text-center mb-10">
          {/* Trust/enterprise section: its eyebrow opts into the warm-olive trust
              tone rather than the default muted label. */}
          <p className="eyebrow mb-3 !text-[var(--trust)]">{copy.eyebrow}</p>
          <h2 id="trust-headline" className="section-h2 text-[var(--text-primary)] text-balance">
            {copy.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-supporting)]">{support.aSharedBody}</p>
        </FadeUp>

        <ul className="mx-auto grid max-w-2xl grid-cols-3 border-y border-[var(--border-default)]">
          {[copy.items[0], copy.items[1], copy.items[4]].map(item => (
            <li key={item.title} className="px-3 py-5 text-center text-sm font-semibold leading-relaxed text-[var(--text-primary)]">{item.title}</li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <Link href={getLocalizedPathname('/security', locale)} className="inline-flex min-h-11 items-center gap-2 border-b border-[var(--text-muted)] font-semibold text-[var(--text-primary)] hover:text-[var(--service-accent)]">
            {support.securityCta}<ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
