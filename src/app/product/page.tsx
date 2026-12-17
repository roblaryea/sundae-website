'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import { DinnerPlan } from './DinnerPlan';
import { capabilities, CoreScenario } from './CoreScenarios';
import styles from './platform.module.css';
import { encodePricingIntent, type PricingIntent } from '@/lib/pricingIntent';
import { buildPricingEntryUrl } from '@/lib/pricingNavigation';
import type { Example } from '@/components/product/operatingExamples';
import { BookDemoButton } from '@/components/ui/BookDemoButton';
import bodyCopy from '@/content/buyer-clarity/product.json';
import depthCopy from '@/content/operator-depth.json';
import audienceCopy from '@/content/operator-audiences.json';
import openingCopy from '@/content/operator-openings.json'
import { OperatorOpeningTitle } from '@/components/ui/OperatorOpeningTitle';
import { getLocalizedPathname } from '@/lib/i18n';
import { PRICING_URL } from '@/lib/links';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';

import { Button } from "@/components/ui/Button";
import { PlatformOfferings } from "@/components/product/PlatformOfferings";
import type { SundaeIconName } from "@/components/icons";
import { PageCTA, FadeUp } from "@/components/ui/PageAnimations";
import { MessagingFeature } from '@/components/seo/MessagingFeature';
import { useCta } from "@/lib/cta";
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { getGeneratedLocalCopy, mergeGeneratedCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_product_page'

type Pillar = {
  name: string;
  tagline: string;
  description: string;
  icon: SundaeIconName;
  features: string[];
  stat: string;
  statLabel: string;
};

type Copy = {
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  heroPrimary: string;
  heroSecondary: string;
  freeLabel: string;
  freeTitle: string;
  freeSubtitle: string;
  freeDescription: string;
  freeIncludes: string;
  freeCta: string;
  coreLabel: string;
  coreTitle: string;
  coreSubtitle: string;
  coreDescription: string;
  coreIncludes: string;
  coreCta: string;
  compareCta: string;
  layersEyebrow: string;
  layersTitle: string;
  layersDescription: string;
  loopEyebrow: string;
  loopTitle: string;
  loopDescription: string;
  loopCta: string;
  ctaTitle: string;
  ctaDescription: string;
};

const copyMap: Record<'en' | 'ar' | 'fr' | 'es', Copy> = {
  en: {
    heroBadge: "The Sundae Platform",
    heroTitle: "One Auditable Recovery Loop.",
    heroDescription: "Six intelligence layers find where margin leaks, route each fix to an accountable owner, and measure the recovery back against a baseline - one closed loop, from profit signal to proven result.",
    heroPrimary: "See Plans",
    heroSecondary: "Book a Working Session",
    freeLabel: "DECISION SUBSTRATE",
    freeTitle: "Sundae Core",
    freeSubtitle: "Four packages, eleven domain modules",
    freeDescription: "One governed operating picture across POS, labor, cost and guest data, built to turn evidence into owned action and measured recovery.",
    freeIncludes: "Includes:",
    freeCta: "Explore Sundae Core →",
    coreLabel: "WORKFORCE SUBSTRATE",
    coreTitle: "Sundae Crew",
    coreSubtitle: "People, schedules, time and pay",
    coreDescription: "The operational layer under the intelligence: demand-aware scheduling, clock-in and timesheets, payroll readiness and multi-region statutory exports.",
    coreIncludes: "Includes:",
    coreCta: "Explore Sundae Crew →",
    compareCta: "See pricing →",
    layersEyebrow: "SIX INTELLIGENCE LAYERS",
    layersTitle: "From Shift Floor to Boardroom",
    layersDescription: "Each layer covers a distinct dimension of the operation. They are not six separate products - they read one model, and what one layer finds becomes work another layer measures.",
    loopEyebrow: "THE LOOP ACROSS ALL SIX",
    loopTitle: "A layer that only reports is a layer you still have to act on yourself.",
    loopDescription: "The recovery loop sits under all six. Whatever a layer finds, one person owns it. The before number is locked before the work starts, so what comes back can be measured rather than claimed - and it is not called verified until someone else has checked it.",
    loopCta: "See how the loop works",
    ctaTitle: "Two substrates. One operating picture.",
    ctaDescription: "Core reads the business. Crew runs the people. Every shift Crew plans becomes signal Core reasons over.",
  },
  ar: {
    heroBadge: "منصة Sundae",
    heroTitle: "حلقة استرداد واحدة قابلة للتدقيق.",
    heroDescription: "ست طبقات ذكاء ترصد أين يتسرّب الهامش، وتوجّه كل حل إلى مسؤول محاسَب، وتقيس الاستعادة مقارنةً بخط أساس - حلقة مغلقة واحدة، من إشارة الربح إلى نتيجة مثبتة.",
    heroPrimary: "اطّلع على الباقات",
    heroSecondary: "احجز عرضاً",
    freeLabel: "ركيزة القرار",
    freeTitle: "Sundae Core",
    freeSubtitle: "أربع باقات، وإحدى عشرة وحدة",
    freeDescription: "صورة تشغيلية محكومة تجمع بيانات نقاط البيع والعمالة والتكلفة والضيف، وتحول الأدلة إلى تنفيذ بمسؤول واضح واسترداد قابل للقياس.",
    freeIncludes: "يشمل:",
    freeCta: "استكشاف Sundae Core →",
    coreLabel: "ركيزة القوى العاملة",
    coreTitle: "Sundae Crew",
    coreSubtitle: "الأفراد والجداول والوقت والرواتب",
    coreDescription: "الطبقة التشغيلية تحت الذكاء: جدولة واعية بالطلب، وتسجيل حضور وكشوف ساعات، وجاهزية رواتب وتصدير نظامي متعدد المناطق.",
    coreIncludes: "يشمل:",
    coreCta: "استكشاف Sundae Crew →",
    compareCta: "عرض الأسعار →",
    layersEyebrow: "ست طبقات ذكاء",
    layersTitle: "من أرضية الوردية إلى غرفة الإدارة",
    layersDescription: "كل طبقة تعالج بُعداً مختلفاً من أداء المطعم. معاً، يشكلون نظام ذكاء مغلق الحلقة.",
    loopEyebrow: "الحلقة التي تمر عبر الطبقات الست",
    loopTitle: "الطبقة التي تكتفي بالتقرير تترك التنفيذ عليك.",
    loopDescription: "تعمل حلقة استرجاع الأرباح في Sundae أسفل الطبقات الست جميعاً. تأخذ ما تكتشفه أي طبقة، وتسنده إلى مسؤول واحد، وتثبّت الرقم الذي سيُحاكم عليه العمل قبل أن يبدأ. وما يعود يُقاس - ويُوسم استرشادياً حتى يؤكده من نفّذ العمل، ولا يُعتمد إلا بعد أن يراجعه شخص ثانٍ مقابل الأدلة.",
    loopCta: "اطّلع على آلية الحلقة",
    ctaTitle: "ركيزتان. وصورة تشغيلية واحدة.",
    ctaDescription: "Core يقرأ العمل، وCrew يدير الناس. وكل وردية يخطط لها Crew تصبح إشارة يستدل بها Core.",
  },
  fr: {
    heroBadge: "La plateforme Sundae",
    heroTitle: "Une seule boucle de récupération auditable.",
    heroDescription: "Six couches d'intelligence repèrent où fuit la marge, confient chaque correction à un responsable et mesurent la récupération par rapport à une référence - une boucle fermée, du signal de profit au résultat prouvé.",
    heroPrimary: "Voir les offres",
    heroSecondary: "Réserver une démo",
    freeLabel: "BASE DE DÉCISION",
    freeTitle: "Sundae Core",
    freeSubtitle: "Quatre offres, onze modules métier",
    freeDescription: "Une image d'exploitation gouvernée sur le POS, la main-d'œuvre, les coûts et le client, conçue pour transformer les preuves en actions attribuées et en récupération mesurée.",
    freeIncludes: "Comprend :",
    freeCta: "Découvrir Sundae Core →",
    coreLabel: "SOCLE RH",
    coreTitle: "Sundae Crew",
    coreSubtitle: "Personnes, plannings, temps et paie",
    coreDescription: "La couche opérationnelle sous l'intelligence : plannings pilotés par la demande, pointage et feuilles de temps, préparation de la paie et exports statutaires multi-régions.",
    coreIncludes: "Comprend :",
    coreCta: "Découvrir Sundae Crew →",
    compareCta: "Voir les tarifs →",
    layersEyebrow: "SIX COUCHES D'INTELLIGENCE",
    layersTitle: "Du service jusqu'au board",
    layersDescription: "Chaque couche couvre une dimension spécifique de la performance. Ensemble, elles forment un système d'intelligence en boucle fermée.",
    loopEyebrow: "La boucle qui traverse les six couches",
    loopTitle: "Une couche qui se contente de rapporter vous laisse le travail.",
    loopDescription: "La boucle de récupération de marge de Sundae passe sous les six couches. Elle reprend ce qu'une couche détecte, l'attribue à un seul responsable et fige le chiffre sur lequel le travail sera jugé avant qu'il ne commence. Ce qui revient est mesuré - qualifié de directionnel jusqu'à ce que la personne qui a fait le travail le confirme, et validé seulement lorsqu'un second relecteur le vérifie contre des preuves.",
    loopCta: "Voir le fonctionnement de la boucle",
    ctaTitle: "Deux socles. Une seule image d'exploitation.",
    ctaDescription: "Core lit l'activité, Crew fait tourner les équipes. Chaque service planifié par Crew devient un signal que Core exploite.",
  },
  es: {
    heroBadge: "La plataforma Sundae",
    heroTitle: "Un solo ciclo de recuperación auditable.",
    heroDescription: "Seis capas de inteligencia detectan por dónde se escapa el margen, asignan cada solución a un responsable y miden la recuperación frente a una línea base - un ciclo cerrado, de la señal de beneficio al resultado demostrado.",
    heroPrimary: "Ver paquetes",
    heroSecondary: "Reservar una demo",
    freeLabel: "SUSTRATO DE DECISIÓN",
    freeTitle: "Sundae Core",
    freeSubtitle: "Cuatro paquetes, once módulos de dominio",
    freeDescription: "Una imagen operativa gobernada sobre POS, personal, coste y cliente, diseñada para convertir evidencia en acción con responsable y recuperación medida.",
    freeIncludes: "Incluye:",
    freeCta: "Explorar Sundae Core →",
    coreLabel: "SUSTRATO DE PERSONAL",
    coreTitle: "Sundae Crew",
    coreSubtitle: "Personas, horarios, tiempo y nómina",
    coreDescription: "La capa operativa bajo la inteligencia: horarios guiados por demanda, fichaje y hojas de horas, preparación de nóminas y exportes estatutarios multirregión.",
    coreIncludes: "Incluye:",
    coreCta: "Explorar Sundae Crew →",
    compareCta: "Ver precios →",
    layersEyebrow: "SEIS CAPAS DE INTELIGENCIA",
    layersTitle: "Del turno a la sala directiva",
    layersDescription: "Cada capa cubre una dimensión distinta del rendimiento del restaurante. Juntas forman un sistema de inteligencia en bucle cerrado.",
    loopEyebrow: "El bucle que atraviesa las seis capas",
    loopTitle: "Una capa que solo informa te deja el trabajo a ti.",
    loopDescription: "El bucle de recuperación de margen de Sundae corre por debajo de las seis capas. Toma lo que cualquier capa detecta, le asigna un único responsable y congela la cifra contra la que se juzgará el trabajo antes de empezarlo. Lo que vuelve se mide - marcado como direccional hasta que lo confirma quien hizo el trabajo, y validado solo cuando un segundo revisor lo contrasta con evidencias.",
    loopCta: "Ver cómo funciona el bucle",
    ctaTitle: "Dos sustratos. Una sola imagen operativa.",
    ctaDescription: "Benchmarking histórico sin coste. Operaciones en tiempo real cuando necesites ventaja.",
  },
};

const localizedPillars: Record<'en' | 'ar' | 'fr' | 'es', Pillar[]> = {
  en: [
    { name: "Pulse", tagline: "Intraday Operations", description: "Revenue pacing, labor cost, server performance, and leakage detection - updating every 5 minutes, each flagged to the manager on duty and measured back before the shift closes. A shift is a perishable asset. Once it's gone, the margin is gone.", icon: "pulse", features: ["Live sales pacing vs targets", "Server-level upsell tracking", "Leakage & void detection", "Sundae Coach shift signals", "Portfolio leaderboard", "Wallboard mode for the floor"], stat: "", statLabel: "" },
    { name: "Benchmarks", tagline: "Competitive Intelligence", description: "RevPASH Index, seat occupancy, average check, and revenue indexes - compared against anonymized peers in your segment and market, so every gap below the pack becomes a margin target you can recover and measure.", icon: "benchmarking", features: ["RevPASH & revenue indexes", "Compset peer comparisons", "Performance trend analysis", "Revenue forecasting", "Market positioning", "Priority insights by Sundae Coach"], stat: "112", statLabel: "RevPASH Index - 12% above peers" },
    { name: "Watchtower", tagline: "Market Intelligence", description: "Competitor monitoring, weather revenue impact, event intelligence, and daily briefings - so you act before the impact hits your numbers, and measure the margin you protected.", icon: "watchtower", features: ["Competitor price & menu tracking", "Weather revenue impact models", "Local event intelligence", "Daily Sundae Coach briefings", "Signal feed & alerts", "Market trend detection"], stat: "72h", statLabel: "early warning before impact" },
    { name: "Insights", tagline: "12 Intelligence Modules", description: "Revenue, labor, inventory, purchasing, marketing, reservations, delivery, guest experience, and more - each recommendation from Sundae Coach routed to an accountable owner and measured back against baseline.", icon: "insights", features: ["Revenue & profit intelligence", "Labor cost optimization", "Inventory waste & variance", "Purchasing & supplier scoring", "Marketing ROI attribution", "Cross-Intelligence correlation engine"], stat: "", statLabel: "" },
    { name: "Ask Sundae", tagline: "Conversational Decisions", description: "Ask questions in plain language, then turn each cited answer into a tracked decision you can measure - backed by your real data, with sources, not guesses. Available on web, Telegram, Slack, and Microsoft Teams.", icon: "conversation", features: ["Natural language queries", "Monitor mode (real-time alerts)", "Briefing mode (daily summaries)", "Web + Telegram + Slack + Teams", "Conversation history", "Source-cited responses"], stat: "30s", statLabel: "from question to cited answer" },
    { name: "Foresight", tagline: "Predictive Intelligence", description: "Forward-looking forecasts for revenue, labor, food cost, and profit - with confidence bands, what-if scenarios, and weekly executive briefings. Stop reacting. Start anticipating.", icon: "forecasting", features: ["14-365 day multi-metric forecasts", "What-if scenario simulator with Monte Carlo", "Forecast-driven labor scheduling & purchasing", "Cross-module cascade forecasting", "Accuracy self-correction with bias detection", "AI executive briefings with PDF export"], stat: "91%", statLabel: "forecast accuracy with self-correction" },
  ],
  ar: [
    { name: "Pulse", tagline: "العمليات داخل اليوم", description: "وتيرة الإيرادات، تكلفة العمالة، أداء الخادم، وكشف التسرب - تتحدث كل 5 دقائق، ويُحال كل بند إلى المدير المناوب ويُقاس أثره قبل انتهاء الوردية. الوردية أصل قابل للتلف.", icon: "pulse", features: ["مقارنة مباشرة للمبيعات مقابل الأهداف", "تتبع الارتقاء لكل خادم", "كشف التسرب والإلغاءات", "إشارات Sundae Coach للوردية", "لوحة ترتيب للمواقع", "وضع شاشة للقسم"], stat: "", statLabel: "" },
    { name: "Benchmarks", tagline: "الذكاء التنافسي", description: "مؤشر RevPASH، إشغال المقاعد، متوسط الفاتورة، ومؤشرات الإيرادات - مقارنةً بأقران مجهولين في قطاعك وسوقك، فيتحول كل فارق دون مستوى الأقران إلى هدف هامش يمكنك استرداده وقياسه.", icon: "benchmarking", features: ["مؤشرات RevPASH والإيرادات", "مقارنات مع مجموعة الأقران", "تحليل اتجاهات الأداء", "توقع الإيرادات", "تموضع السوق", "رؤى ذات أولوية من Sundae Coach"], stat: "112", statLabel: "مؤشر RevPASH - أعلى 12% من الأقران" },
    { name: "Watchtower", tagline: "ذكاء السوق", description: "مراقبة المنافسين، أثر الطقس على الإيرادات، ذكاء الفعاليات، والتقارير اليومية - لتتحرك قبل أن يصل الأثر إلى أرقامك، وتقيس الهامش الذي حميته.", icon: "watchtower", features: ["تتبع أسعار وقوائم المنافسين", "نماذج أثر الطقس على الإيرادات", "ذكاء الفعاليات المحلية", "تقارير يومية من Sundae Coach", "تغذية إشارات وتنبيهات", "كشف اتجاهات السوق"], stat: "72h", statLabel: "تحذير مبكر قبل الأثر" },
    { name: "Insights", tagline: "12 وحدة ذكاء", description: "الإيرادات، العمالة، المخزون، المشتريات، التسويق، الحجوزات، التوصيل، تجربة الضيف، وأكثر - كل توصية من Sundae Coach تُوجَّه إلى مسؤول محاسَب وتُقاس مقارنةً بخط الأساس.", icon: "insights", features: ["ذكاء الإيرادات والربح", "تحسين تكلفة العمالة", "هدر المخزون والانحراف", "تقييم المشتريات والموردين", "إسناد ROI للتسويق", "محرك الارتباط Cross-Intelligence"], stat: "", statLabel: "" },
    { name: "Ask Sundae", tagline: "قرارات محادثية", description: "اسأل بلغة بسيطة، ثم حوّل كل إجابة موثّقة إلى قرار متتبَّع يمكنك قياسه - مدعوماً ببياناتك الحقيقية، مع المصادر لا التخمين. متاح على الويب وتليغرام وسلاك وMicrosoft Teams.", icon: "conversation", features: ["استعلامات بلغة طبيعية", "وضع المراقبة (تنبيهات لحظية)", "وضع الملخص (ملخصات يومية)", "الويب + تليغرام + سلاك + Teams", "سجل المحادثات", "ردود معززة بالمصادر"], stat: "30s", statLabel: "من السؤال إلى الإجابة الموثقة" },
    { name: "Foresight", tagline: "ذكاء تنبؤي", description: "توقعات مستقبلية للإيرادات والعمالة وتكلفة الطعام والربح - مع نطاقات ثقة وسيناريوهات ماذا لو وتقارير تنفيذية أسبوعية.", icon: "forecasting", features: ["توقعات متعددة المقاييس لمدد 14-365 يوماً", "محاكي سيناريوهات مع Monte Carlo", "جدولة ومشتريات مبنية على التوقع", "توقعات متسلسلة عبر الوحدات", "تصحيح ذاتي للدقة مع كشف الانحياز", "ملخصات تنفيذية بالذكاء الاصطناعي مع PDF"], stat: "91%", statLabel: "دقة التوقع مع التصحيح الذاتي" },
  ],
  fr: [
    { name: "Pulse", tagline: "Opérations intraday", description: "Rythme du revenu, coût de main-d'œuvre, performance serveur et détection des fuites - mise à jour toutes les 5 minutes, chaque signal confié au manager en poste et mesuré avant la fin du service. Un service est un actif périssable.", icon: "pulse", features: ["Pacing ventes vs objectifs", "Suivi de l'upsell serveur", "Détection des fuites et annulations", "Signaux de shift Sundae Coach", "Classement portefeuille", "Mode wallboard pour la salle"], stat: "", statLabel: "" },
    { name: "Benchmarks", tagline: "Intelligence concurrentielle", description: "Index RevPASH, occupation des sièges, ticket moyen et indices de revenu - comparés à des pairs anonymisés de votre segment et marché, si bien que chaque écart sous vos pairs devient une marge à récupérer et à mesurer.", icon: "benchmarking", features: ["Indices RevPASH et revenu", "Comparaisons avec les pairs", "Analyse des tendances", "Prévision du revenu", "Positionnement marché", "Insights prioritaires de Sundae Coach"], stat: "112", statLabel: "Index RevPASH - 12 % au-dessus des pairs" },
    { name: "Watchtower", tagline: "Intelligence marché", description: "Suivi des concurrents, impact météo sur le revenu, intelligence des événements et briefings quotidiens - pour agir avant que l'impact n'apparaisse dans vos chiffres, et mesurer la marge que vous avez protégée.", icon: "watchtower", features: ["Suivi des prix et menus concurrents", "Modèles d'impact météo", "Intelligence des événements locaux", "Briefings quotidiens Sundae Coach", "Flux de signaux et alertes", "Détection des tendances marché"], stat: "72h", statLabel: "alerte précoce avant impact" },
    { name: "Insights", tagline: "12 modules d'intelligence", description: "Revenu, main-d'œuvre, stock, achats, marketing, réservations, livraison, expérience client et plus - chaque recommandation Sundae Coach confiée à un responsable et mesurée par rapport à une référence.", icon: "insights", features: ["Intelligence revenu et profit", "Optimisation du coût main-d'œuvre", "Gaspillage et écarts de stock", "Notation achats et fournisseurs", "Attribution du ROI marketing", "Moteur de corrélation Cross-Intelligence"], stat: "", statLabel: "" },
    { name: "Ask Sundae", tagline: "Décisions conversationnelles", description: "Posez une question en langage simple, puis transformez chaque réponse sourcée en une décision suivie et mesurable - appuyée sur vos vraies données, avec sources, pas des suppositions. Disponible sur web, Telegram, Slack et Microsoft Teams.", icon: "conversation", features: ["Requêtes en langage naturel", "Mode monitoring (alertes temps réel)", "Mode briefing (résumés quotidiens)", "Web + Telegram + Slack + Teams", "Historique de conversation", "Réponses citées"], stat: "30s", statLabel: "de la question à la réponse citée" },
    { name: "Foresight", tagline: "Intelligence prédictive", description: "Prévisions prospectives pour le revenu, la main-d'œuvre, le coût alimentaire et le profit - avec intervalles de confiance, scénarios et briefings exécutifs hebdomadaires.", icon: "forecasting", features: ["Prévisions multi-metrics sur 14-365 jours", "Simulateur de scénarios avec Monte Carlo", "Planification et achats pilotés par la prévision", "Prévisions en cascade multi-modules", "Auto-correction de la précision", "Briefings exécutifs IA avec export PDF"], stat: "91%", statLabel: "précision des prévisions avec auto-correction" },
  ],
  es: [
    { name: "Pulse", tagline: "Operaciones intradía", description: "Ritmo de ingresos, coste laboral, rendimiento de servidores y detección de fugas - actualizado cada 5 minutos, con cada señal asignada al encargado de turno y medida antes de que cierre el turno. Un turno es un activo perecedero.", icon: "pulse", features: ["Ritmo de ventas vs objetivos", "Seguimiento de upsell por servidor", "Detección de fugas y anulaciones", "Señales de turno de Sundae Coach", "Clasificación del portafolio", "Modo wallboard para sala"], stat: "", statLabel: "" },
    { name: "Benchmarks", tagline: "Inteligencia competitiva", description: "Índice RevPASH, ocupación de asientos, ticket medio e índices de ingresos - comparados con pares anonimizados de tu segmento y mercado, de modo que cada brecha por debajo de tus pares se vuelve un margen que puedes recuperar y medir.", icon: "benchmarking", features: ["Índices RevPASH e ingresos", "Comparaciones con pares", "Análisis de tendencias", "Previsión de ingresos", "Posicionamiento de mercado", "Insights prioritarios de Sundae Coach"], stat: "112", statLabel: "índice RevPASH - 12% por encima de los pares" },
    { name: "Watchtower", tagline: "Inteligencia de mercado", description: "Seguimiento de competidores, impacto del clima en ingresos, inteligencia de eventos y briefings diarios - para actuar antes de que el impacto llegue a tus cifras y medir el margen que protegiste.", icon: "watchtower", features: ["Seguimiento de precios y menús de competidores", "Modelos de impacto del clima", "Inteligencia de eventos locales", "Briefings diarios de Sundae Coach", "Feed de señales y alertas", "Detección de tendencias de mercado"], stat: "72h", statLabel: "aviso temprano antes del impacto" },
    { name: "Insights", tagline: "12 módulos de inteligencia", description: "Ingresos, mano de obra, inventario, compras, marketing, reservas, entrega, experiencia del cliente y más - cada recomendación de Sundae Coach asignada a un responsable y medida frente a una línea base.", icon: "insights", features: ["Inteligencia de ingresos y beneficio", "Optimización del coste laboral", "Desperdicio y variación de inventario", "Valoración de compras y proveedores", "Atribución del ROI de marketing", "Motor de correlación Cross-Intelligence"], stat: "", statLabel: "" },
    { name: "Ask Sundae", tagline: "Decisiones conversacionales", description: "Haz preguntas en lenguaje simple y convierte cada respuesta citada en una decisión con seguimiento que puedes medir - respaldada por tus datos reales, con fuentes, no suposiciones. Disponible en web, Telegram, Slack y Microsoft Teams.", icon: "conversation", features: ["Consultas en lenguaje natural", "Modo monitor (alertas en tiempo real)", "Modo briefing (resúmenes diarios)", "Web + Telegram + Slack + Teams", "Historial de conversaciones", "Respuestas con fuentes"], stat: "30s", statLabel: "de la pregunta a la respuesta citada" },
    { name: "Foresight", tagline: "Inteligencia predictiva", description: "Previsiones para ingresos, mano de obra, coste de comida y beneficio - con bandas de confianza, escenarios y briefings ejecutivos semanales.", icon: "forecasting", features: ["Previsiones multimétricas de 14-365 días", "Simulador de escenarios con Monte Carlo", "Planificación de mano de obra y compras guiada por previsiones", "Previsiones en cascada entre módulos", "Autocorrección de la precisión", "Briefings ejecutivos IA con exportación PDF"], stat: "91%", statLabel: "precisión de previsiones con autocorrección" },
  ],
};

const productLayers = ['core', 'crew', 'both'] as const;
const dinnerExample: Example = {
  title: 'How would you handle a busy dinner shift?',
  context: 'Market · Friday dinner · One server short',
  steps: [
    ['Core', '−12%', [['Planned covers', '100'], ['Seated', '88']], 'Core flags the gap during dinner. Noor checks the floor and sees a wait at the door despite empty tables.'],
    ['Crew', '1 gap', [['Planned servers', '5'], ['On the floor', '4']], 'Noor checks staff availability in Crew and agrees a change with a colleague who can cover the last seating.'],
    ['Core + Crew', '8 pm', [['Server added', '1'], ['Cover gap', '12']], 'Noor records the staffing change in Crew, then checks the next hour of covers in Core to see whether the gap narrowed.'],
  ],
};

function selectedPricing(layer: PricingIntent['layer'], locale: string) {
  const target = new URL(layer === 'both' ? '/simulator' : buildPricingEntryUrl(layer), PRICING_URL);
  if (layer === 'both') {
    target.searchParams.set('cfg', encodePricingIntent({
      v: 2, layer, corePackage: 'core_foundation', locations: 1, addOns: [], watchtowerModules: [],
      crewSkus: ['crew_operations', 'crew_scheduling', 'crew_tna', 'crew_payroll'],
      crossIntelligence: 'none', billingCycle: 'monthly', operatingModels: [], employees: null, payrollCountry: '',
    }));
  }
  target.searchParams.set('lang', locale);
  return target.toString();
}

const featureLabel = {
  en: 'Features', ar: 'الميزات', fr: 'Fonctionnalités', es: 'Funciones', de: 'Funktionen', nl: 'Functies',
  pt: 'Recursos', hi: 'सुविधाएँ', ur: 'خصوصیات', it: 'Funzionalità', pl: 'Funkcje', tr: 'Özellikler',
  'zh-Hans': '功能', ja: '機能', ko: '기능', id: 'Fitur', vi: 'Tính năng', ro: 'Funcții', sv: 'Funktioner',
  bn: 'বৈশিষ্ট্য', th: 'ฟีเจอร์', ms: 'Ciri-ciri',
};

export default function ProductPage() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    function restoreView() {
      const index = capabilities.findIndex(item => '#' + item.id === window.location.hash);
      if (index < 0) return;
      setActive(index);
      document.getElementById('core-explorer')?.scrollIntoView({block:'start'});
    }
    restoreView();
    window.addEventListener('hashchange', restoreView);
    return () => window.removeEventListener('hashchange', restoreView);
  }, []);

  function explore(index: number) {
    setActive(index);
    window.history.replaceState(window.history.state, '', '#' + capabilities[index].id);
  }
  const [selection, setSelection] = useState(0);
  const cta = useCta();
  const { locale, messages } = useWebsiteI18n();
  const pricingHref = selectedPricing(productLayers[selection], locale);
  const sourceUi = copyMap[locale as keyof typeof copyMap] ?? getGeneratedLocalCopy(copyMap, generatedLocalCopy.copyMap, locale) ?? copyMap.en;
  const ui = mergeGeneratedCopy(sourceUi, bodyCopy[locale as keyof typeof bodyCopy]);
  const sourcePillars = localizedPillars[locale as keyof typeof localizedPillars] ?? getGeneratedLocalCopy(localizedPillars, generatedLocalCopy.localizedPillars, locale) ?? localizedPillars.en;
  const depth = depthCopy[locale as keyof typeof depthCopy];
  const descriptions = [depth.pulse, audienceCopy[locale as keyof typeof audienceCopy].benchmarking, depth.watchtower, depth.insights, depth.intelligence, depth.foresight];
  const current = sourcePillars[active];
  const opening = openingCopy[locale as keyof typeof openingCopy];
  const commercial = getCommercialCopy(locale);

  return (
    <div className={`search-brand-page ${styles.platform}`}>
      <section className="restaurant-opening">
        <div className={styles.opening}>
          <div>
            <p className={styles.kicker}>{ui.heroBadge}</p>
            <h1 className="hero-h1"><OperatorOpeningTitle text={opening.productTitle} accent={opening.productAccent} /></h1>
            <p className={styles.body}>{opening.productDescription}</p>
            <div className={styles.actions}>
              <Button variant="cta" size="lg" href={pricingHref} trackingLabel="see_pricing_product_hero" trackingMetadata={{ page: "/product", destination: pricingHref, section: productLayers[selection] }}>
                {messages.navbar.pricing} · {dinnerExample.steps[selection][0]}
              </Button>
              <BookDemoButton variant="outline-light" size="lg" onClick={() => cta("/demo", "book_demo_product_hero", { page: "/product" })} />
            </div>
            <div className={styles.jumps}>
              <a href="#core-explorer">Sundae Core <ArrowDown size={16} aria-hidden /></a>
              <Link href={getLocalizedPathname('/crew', locale)}>Sundae Crew <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </div>
          <DinnerPlan example={dinnerExample} step={selection} choose={setSelection} />
        </div>
      </section>

      <section className={styles.explorer} aria-labelledby="capabilities-title">
        <div className={styles.inner}>
          <div className={styles.intro}>
            <div>
              <p className={styles.kicker}>{ui.layersEyebrow}</p>
              <h2 id="capabilities-title" className="section-h2">{ui.layersTitle}</h2>
            </div>
            <p>{ui.layersDescription}</p>
          </div>
          <div data-core-explorer id="core-explorer" className={styles.anchor}>
            <div role="group" aria-label={ui.layersEyebrow} className={styles.tabs}>
              {sourcePillars.map((pillar, i) => (
                <button key={capabilities[i].id} data-product={capabilities[i].id} type="button"
                  aria-pressed={active === i} aria-controls="capability" onClick={() => explore(i)}>
                  {pillar.name}
                </button>
              ))}
            </div>
            <div className={styles.feature} id="capability">
              <div className={styles.heading}>
                <span className={styles.index} dir="ltr">Sundae Core <i/> 0{active + 1} / 06</span>
                <h3>{current.name}</h3>
              </div>
              <CoreScenario key={active} index={active} />
              <div className={styles.copy}>
                <p className={styles.body}>{descriptions[active]}</p>
                {capabilities[active].id === 'watchtower' && <p className={styles.scope}>{commercial.watchtowerEligibility}</p>}
                <details key={active}>
                  <summary>{featureLabel[locale as keyof typeof featureLabel]}<Plus aria-hidden size={17}/></summary>
                  <ul>{current.features.map(f => <li key={f}>{f}</li>)}</ul>
                </details>
                <Link data-module-link href={getLocalizedPathname('/product/' + capabilities[active].id,locale)}>{locale === 'en' ? 'Explore ' + current.name : current.name} <ArrowRight size={18} aria-hidden /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlatformOfferings showIntro={false} />
      <MessagingFeature locale={locale} compact />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--navy-deep)] border-y border-[var(--border-default)]">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="eyebrow mb-4">{ui.loopEyebrow}</p>
            <h2 className="section-h2 text-[var(--text-display)] mb-5 text-balance">{ui.loopTitle}</h2>
            <p className="body-lg text-[var(--text-supporting)] mb-8">{ui.loopDescription}</p>
            <Button href={getLocalizedPathname('/product/recovery', locale)} variant="outline-light" size="lg">{ui.loopCta}</Button>
          </FadeUp>
        </div>
      </section>

      <PageCTA title={openingCopy[locale as keyof typeof openingCopy].sharedTitle} description={getCommercialCopy(locale).sampleWalkthrough}>
        <BookDemoButton href={getLocalizedPathname('/demo', locale)} variant="cta" size="lg" trackingLabel="product_closing_walkthrough" trackingMetadata={{ destination: getLocalizedPathname('/demo', locale) }} />
        <Button variant="outline-ink" size="lg" href={pricingHref} trackingLabel="see_pricing_product_closing" trackingMetadata={{ page: "/product", destination: pricingHref }}>{messages.navbar.pricing}</Button>
      </PageCTA>
    </div>
  );
}
