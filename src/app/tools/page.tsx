"use client";

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { GuideSearch, guideLabels, matchTerms } from "../resources/GuideSearch";
import { SundaeIcon, type SundaeIconName } from "@/components/icons";
import { PageCTA } from "@/components/ui/PageAnimations";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { getLocalizedPathname, type RequiredEnglishLocalizedRecord } from '@/lib/i18n';
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_tools_page'

type ToolCard = {
  title: string;
  description: string;
  icon: SundaeIconName;
  href: string;
  features: string[];
  button: string;
};

type ToolsPageCopy = {
  hero: {
    badge: string;
    title: string;
    description: string;
  };
  tools: ToolCard[];
  cta: {
    title: string;
    description: string;
    primary: string;
    secondary: string;
  };
};

const localizedCopy: RequiredEnglishLocalizedRecord<ToolsPageCopy> = {
  en: {
    hero: {
      badge: "Free Tools",
      title: "Run the numbers on your next shift.",
      description: "Check labor costs, menu margins and break-even covers using your own figures. No sign-up required.",
    },
    tools: [
      {
        title: "Daypart Margin Leak Estimator",
        description: "Compare staffing costs with sales across five service periods and find where to review coverage first.",
        icon: "labor",
        href: "/tools/daypart-margin-leak",
        features: ["Multi-daypart correlation", "Worst-window detection", "Annualized leak in your currency"],
        button: "Open Insight Tool",
      },
      {
        title: "Upsell Opportunity Index",
        description: "Estimate the revenue effect of selling more appetizers, sides, drinks and desserts.",
        icon: "performance",
        href: "/tools/upsell-opportunity-index",
        features: ["0-100 attach health score", "Per-category gap analysis", "Top-3 ranked priorities"],
        button: "Open Insight Tool",
      },
      {
        title: "Labor Cost % Calculator",
        description: "Calculate your labor cost percentage and see if you're on target compared to industry standards.",
        icon: "labor",
        href: "/tools/labor-cost",
        features: ["Labor cost %", "Target benchmarks", "Instant analysis"],
        button: "Open Tool",
      },
      {
        title: "Labor Variance Analyzer",
        description: "Compare actual labor costs against targets and get actionable insights on variance.",
        icon: "labor",
        href: "/tools/labor-analyzer",
        features: ["Variance analysis", "Target comparison", "Recommendations"],
        button: "Open Tool",
      },
      {
        title: "Menu Item Margin Calculator",
        description: "Analyze menu item profitability with margin calculations and pricing recommendations.",
        icon: "menu",
        href: "/tools/menu-margin",
        features: ["Gross profit", "Margin %", "Price optimization"],
        button: "Open Tool",
      },
      {
        title: "Break-Even Covers Calculator",
        description: "Calculate how many covers you need to break even based on fixed and variable costs.",
        icon: "balance",
        href: "/tools/breakeven-covers",
        features: ["Break-even point", "Contribution margin", "Profitability insights"],
        button: "Open Tool",
      },
      {
        title: "Benchmark Readiness Assessment",
        description: "Evaluate your organization's readiness for benchmarking and performance tracking.",
        icon: "document",
        href: "/tools/benchmark-readiness",
        features: ["Readiness score", "Gap analysis", "Action plan"],
        button: "Open Tool",
      },
      {
        title: "Multi-Location Uplift Estimator",
        description: "Calculate potential revenue impact of operational improvements across multiple locations.",
        icon: "performance",
        href: "/tools/multi-location-uplift",
        features: ["Revenue projection", "Per-location impact", "Timeline estimate"],
        button: "Open Tool",
      },
    ],
    cta: {
      title: "Ready for Deeper Insights?",
      description: "These calculators are just the start. See what Sundae can do with your full data.",
      primary: "Book a Demo",
      secondary: "Explore Products",
    },
  },
  ar: {
    hero: {
      badge: "أدوات مجانية",
      title: "حاسبات وتقييمات المطاعم",
      description: "أدوات سريعة ومجانية لتحليل أداء مطعمك. لا حاجة للتسجيل.",
    },
    tools: [
      { title: "مقدّر تسرّب الهامش حسب فترة اليوم", description: "اعرف الفترة التي يتسرب منها الهامش بسبب زيادة العمالة. ارتباط عبر نوافذ متعددة مع إسقاط سنوي للتسرب وإجراء تصحيحي محدد - لا مجرد حساب نسبة واحدة.", icon: "performance", href: "/tools/daypart-margin-leak", features: ["ارتباط عبر فترات متعددة", "كشف أسوأ نافذة زمنية", "التسرب السنوي بعملتك"], button: "افتح الأداة" },
      { title: "مؤشر فرص البيع الإضافي", description: "قيّم صحة الإضافات في قائمتك من 0 إلى 100 وحدّد الفجوة السنوية في الإيراد مقابل معدلات إضافة صحية عبر المقبلات والأطباق الجانبية والمشروبات والحلويات والإضافات.", icon: "performance", href: "/tools/upsell-opportunity-index", features: ["مؤشر إضافات 0-100", "تحليل الفجوة لكل فئة", "أهم ثلاث أولويات"], button: "افتح الأداة" },
      { title: "حاسبة % تكلفة العمالة", description: "احسب نسبة تكلفة العمالة وتحقق مما إذا كنت ضمن الهدف مقارنة بالمعايير.", icon: "labor", href: "/tools/labor-cost", features: ["نسبة تكلفة العمالة", "معايير مستهدفة", "تحليل فوري"], button: "فتح الأداة" },
      { title: "محلل تباين العمالة", description: "قارن تكاليف العمالة الفعلية بالأهداف واحصل على رؤى عملية حول التباين.", icon: "labor", href: "/tools/labor-analyzer", features: ["تحليل التباين", "مقارنة الهدف", "توصيات"], button: "فتح الأداة" },
      { title: "حاسبة هامش صنف القائمة", description: "حلّل ربحية أصناف القائمة عبر حسابات الهامش وتوصيات التسعير.", icon: "menu", href: "/tools/menu-margin", features: ["الربح الإجمالي", "نسبة الهامش", "تحسين السعر"], button: "فتح الأداة" },
      { title: "حاسبة نقطة التعادل", description: "احسب عدد الوجبات/الضيوف اللازمة للوصول إلى نقطة التعادل.", icon: "balance", href: "/tools/breakeven-covers", features: ["نقطة التعادل", "هامش المساهمة", "رؤى الربحية"], button: "فتح الأداة" },
      { title: "تقييم جاهزية المعيارية", description: "قيّم جاهزية مؤسستك للمعيارية وتتبع الأداء.", icon: "document", href: "/tools/benchmark-readiness", features: ["درجة الجاهزية", "تحليل الفجوات", "خطة عمل"], button: "فتح الأداة" },
      { title: "مقدر الارتفاع متعدد المواقع", description: "احسب الأثر المحتمل لتحسينات التشغيل عبر عدة مواقع.", icon: "performance", href: "/tools/multi-location-uplift", features: ["توقع الإيرادات", "الأثر لكل موقع", "تقدير الجدول الزمني"], button: "فتح الأداة" },
    ],
    cta: {
      title: "هل تريد رؤى أعمق؟",
      description: "هذه الحاسبات مجرد بداية. شاهد ما يمكن أن تفعله Sundae ببياناتك الكاملة.",
      primary: "احجز عرضاً",
      secondary: "استكشف المنتجات",
    },
  },
  fr: {
    hero: {
      badge: "Outils gratuits",
      title: "Calculatrices et évaluations pour restaurants",
      description: "Des outils rapides et gratuits pour analyser les performances de votre restaurant. Aucune inscription requise.",
    },
    tools: [
      { title: "Estimateur de fuite de marge par plage horaire", description: "Trouvez la plage horaire qui perd de la marge par sureffectif. Corrélation multi-fenêtres avec projection annualisée de la fuite et une action corrective précise - pas un simple calcul de pourcentage.", icon: "performance", href: "/tools/daypart-margin-leak", features: ["Corrélation multi-plages", "Détection de la pire fenêtre", "Fuite annualisée dans votre devise"], button: "Ouvrir l'outil" },
      { title: "Indice d'opportunité d'upsell", description: "Notez la santé d'attachement de votre carte de 0 à 100 et chiffrez l'écart de revenu annuel par rapport à des taux d'attachement sains sur entrées, accompagnements, boissons, desserts et suppléments.", icon: "performance", href: "/tools/upsell-opportunity-index", features: ["Score d'attachement 0-100", "Analyse d'écart par catégorie", "Top 3 des priorités"], button: "Ouvrir l'outil" },
      { title: "Calculateur du % de coût de main-d'œuvre", description: "Calculez votre pourcentage de coût de main-d'œuvre et comparez-le aux standards du secteur.", icon: "labor", href: "/tools/labor-cost", features: ["% coût main-d'œuvre", "Benchmarks cibles", "Analyse instantanée"], button: "Ouvrir l'outil" },
      { title: "Analyseur d'écart de main-d'œuvre", description: "Comparez les coûts de main-d'œuvre réels aux objectifs et obtenez des insights exploitables.", icon: "labor", href: "/tools/labor-analyzer", features: ["Analyse d'écart", "Comparaison aux objectifs", "Recommandations"], button: "Ouvrir l'outil" },
      { title: "Calculateur de marge par plat", description: "Analysez la rentabilité des plats avec les calculs de marge et des recommandations de prix.", icon: "menu", href: "/tools/menu-margin", features: ["Marge brute", "% de marge", "Optimisation prix"], button: "Ouvrir l'outil" },
      { title: "Calculateur du seuil de rentabilité", description: "Calculez combien de couverts sont nécessaires pour atteindre le point mort.", icon: "balance", href: "/tools/breakeven-covers", features: ["Point mort", "Marge de contribution", "Insights rentabilité"], button: "Ouvrir l'outil" },
      { title: "Évaluation de préparation au benchmark", description: "Évaluez la préparation de votre organisation au benchmarking et au suivi de performance.", icon: "document", href: "/tools/benchmark-readiness", features: ["Score de préparation", "Analyse des écarts", "Plan d'action"], button: "Ouvrir l'outil" },
      { title: "Estimateur de gain multi-sites", description: "Calculez l'impact potentiel des améliorations opérationnelles sur plusieurs sites.", icon: "performance", href: "/tools/multi-location-uplift", features: ["Projection de revenus", "Impact par site", "Estimation du délai"], button: "Ouvrir l'outil" },
    ],
    cta: {
      title: "Prêt pour des insights plus profonds ?",
      description: "Ces calculatrices ne sont qu'un début. Voyez ce que Sundae peut faire avec l'ensemble de vos données.",
      primary: "Réserver une démo",
      secondary: "Explorer les produits",
    },
  },
  es: {
    hero: {
      badge: "Herramientas gratuitas",
      title: "Calculadoras y evaluaciones para restaurantes",
      description: "Herramientas rápidas y gratuitas para analizar el rendimiento de tu restaurante. No necesitas registrarte.",
    },
    tools: [
      { title: "Estimador de fuga de margen por franja", description: "Encuentra la franja horaria que pierde margen por exceso de personal. Correlación multiventana con proyección anualizada de la fuga y una acción correctiva concreta, no un solo cálculo de porcentaje.", icon: "performance", href: "/tools/daypart-margin-leak", features: ["Correlación multifranja", "Detección de la peor franja", "Fuga anualizada en tu moneda"], button: "Abrir herramienta" },
      { title: "Índice de oportunidad de upselling", description: "Puntúa la salud de attach de tu carta de 0 a 100 y cuantifica la brecha anual de ingresos frente a tasas de attach sanas en entrantes, guarniciones, bebidas, postres y extras.", icon: "performance", href: "/tools/upsell-opportunity-index", features: ["Puntuación de attach 0-100", "Análisis de brecha por categoría", "Top 3 de prioridades"], button: "Abrir herramienta" },
      { title: "Calculadora de % de costo laboral", description: "Calcula tu porcentaje de costo laboral y compáralo con los estándares del sector.", icon: "labor", href: "/tools/labor-cost", features: ["% costo laboral", "Benchmarks objetivo", "Análisis instantáneo"], button: "Abrir herramienta" },
      { title: "Analizador de variación laboral", description: "Compara los costos laborales reales contra los objetivos y obtén insights accionables.", icon: "labor", href: "/tools/labor-analyzer", features: ["Análisis de variación", "Comparación con objetivo", "Recomendaciones"], button: "Abrir herramienta" },
      { title: "Calculadora de margen por plato", description: "Analiza la rentabilidad de los platos con cálculos de margen y recomendaciones de precio.", icon: "menu", href: "/tools/menu-margin", features: ["Beneficio bruto", "% de margen", "Optimización de precio"], button: "Abrir herramienta" },
      { title: "Calculadora de punto de equilibrio", description: "Calcula cuántos cubiertos necesitas para llegar al punto de equilibrio.", icon: "balance", href: "/tools/breakeven-covers", features: ["Punto de equilibrio", "Margen de contribución", "Insights de rentabilidad"], button: "Abrir herramienta" },
      { title: "Evaluación de preparación para benchmarking", description: "Evalúa la preparación de tu organización para benchmarking y seguimiento de desempeño.", icon: "document", href: "/tools/benchmark-readiness", features: ["Puntaje de preparación", "Análisis de brechas", "Plan de acción"], button: "Abrir herramienta" },
      { title: "Estimador de uplift multiubicación", description: "Calcula el impacto potencial de mejoras operativas en varias ubicaciones.", icon: "performance", href: "/tools/multi-location-uplift", features: ["Proyección de ingresos", "Impacto por ubicación", "Estimación de plazo"], button: "Abrir herramienta" },
    ],
    cta: {
      title: "¿Listo para insights más profundos?",
      description: "Estas calculadoras son solo el comienzo. Mira lo que Sundae puede hacer con tus datos completos.",
      primary: "Reservar demo",
      secondary: "Explorar productos",
    },
  },
};

export default function ToolsPage() {
  const { locale } = useWebsiteI18n();
  const copy = localizedCopy[locale as keyof typeof localizedCopy] ?? getGeneratedLocalCopy(localizedCopy, generatedLocalCopy.localizedCopy, locale) ?? localizedCopy.en;

  const [query, setQuery] = useState('');
  const matches = matchTerms(query, locale);
  const tools = copy.tools.filter(tool => matches(tool.title, tool.description, ...tool.features));
  const local = (path: string) => getLocalizedPathname(path, locale);

  return (
    <div className="min-h-screen bg-[var(--navy-deep)]">
      <section className="brand-editorial-wash px-5 py-12 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-5">{copy.hero.badge}</p>
          <h1 className="max-w-4xl font-display text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[1.07] tracking-tight text-[var(--text-display)]">{copy.hero.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-supporting)]">{copy.hero.description}</p>
          <div className="mt-8 max-w-lg">
            <GuideSearch locale={locale} value={query} onChange={setQuery} scope={copy.hero.badge} />
          </div>
        </div>
      </section>
      <section className="px-5 pb-20 sm:px-8" aria-label={copy.hero.badge}>
        <div className="mx-auto max-w-6xl">
          <p role="status" className="py-6 text-sm font-semibold text-[var(--text-supporting)]">
            {tools.length ? copy.hero.badge + ' · ' + new Intl.NumberFormat(locale).format(tools.length) : guideLabels(locale).noResults}
          </p>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {tools.map(tool => (
              <li key={tool.href} className="min-w-0 border-t border-[var(--border-emphasis)]">
                <Link href={local(tool.href)} className="group flex h-full items-start gap-4 py-8 sm:gap-6">
                  <SundaeIcon name={tool.icon} size="xl" className="mt-1 shrink-0 text-[var(--text-warm)]" />
                  <div className="flex h-full min-w-0 flex-1 flex-col">
                    <h2 className="font-display text-2xl leading-tight text-[var(--text-display)] transition-colors group-hover:text-[var(--text-warm)] sm:text-3xl">{tool.title.replace(/\s*✦$/, '')}</h2>
                    <p className="mt-3 mb-5 leading-relaxed text-[var(--text-supporting)]">{tool.description}</p>
                    <span className="mt-auto flex items-center gap-3 text-sm font-semibold text-[var(--text-primary)]">{tool.button}<span aria-hidden className="text-[var(--text-warm)] transition-transform motion-safe:group-hover:translate-x-1 rtl:rotate-180">→</span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCTA title={copy.cta.title} description={copy.cta.description}>
        <BookDemoButton
          variant="cta"
          size="lg"
          href={local("/demo")}
          trackingLabel="book_demo_tools_hub"
          trackingMetadata={{ location: "tools_footer" }}
        />
        <Button variant="outline-ink" size="lg" href={local("/product")}>
          {copy.cta.secondary}
        </Button>
      </PageCTA>
    </div>
  );
}
