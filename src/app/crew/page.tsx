"use client";

import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ShiftTimeline } from './ShiftTimeline';
import { WorkflowGallery } from './WorkflowGallery';
import { buildPricingEntryUrl } from '@/lib/pricingNavigation';
import s from './CrewHub.module.css';
import { BookDemoButton } from '@/components/ui/BookDemoButton';

import bodyCopy from '@/content/buyer-clarity/crew.json';
import audienceCopy from '@/content/operator-audiences.json';


import depthCopy from '@/content/operator-depth.json'
import openingCopy from '@/content/operator-openings.json'
import { operatorNavigationCopy } from '@/content/operator-workflows/navigation';
import { OperatorWorkflowLinks } from '@/components/seo/OperatorWorkflowLinks';
import { MessagingFeature } from '@/components/seo/MessagingFeature';

import { Button } from "@/components/ui/Button";
import sharedBuyerCopy from '@/content/buyer-clarity/shared.json';
import { getLocalizedPathname } from '@/lib/i18n';
import { getCommercialCopy } from '@/lib/pricing/commercialCopy';
import { crewNavLocales } from '@/lib/crewNavLocales';
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { CrewWorkflowCoverage } from '@/components/seo/CrewWorkflowCoverage';
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_crew_page'
import { balanceSentences } from '@/lib/balanceSentences';
import { getPositioningCopy } from '@/lib/positioningCopy';

/* ─── i18n copy ─── */

type PayrollCluster = {
  flags: string[];
  region: string;
  depth: string;
  hooks: string[];
};

type LocalizedCrew = {
  badge: string;
  heroLine1: string;
  heroLine2: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  heroProof: { value: string; label: string }[];

  loopEyebrow: string;
  loopTitle: string;
  loopDescription: string;
  loopLeftLabel: string;
  loopLeftBody: string;
  loopRightLabel: string;
  loopRightBody: string;
  loopClosing: string;

  pillarsEyebrow: string;
  pillarsTitle: string;
  pillarsDescription: string;
  pillars: { title: string; body: string; chips: string[] }[];

  coverageLabel: string;
  coverageItems: { title: string; body: string }[];

  retiresEyebrow: string;
  retiresTitle: string;
  retiresDescription: string;
  retiresItems: { label: string; title: string; body: string }[];
  retiresClosing: string;

  payrollEyebrow: string;
  payrollTitle: string;
  payrollDescription: string;
  payrollClusters: PayrollCluster[];
  payrollExportsLabel: string;
  payrollExportsItems: string[];
  payrollFormsLabel: string;
  payrollFormsItems: string[];
  payrollGuaranteesLabel: string;
  payrollGuaranteesItems: string[];
  payrollRoadmapLabel: string;
  payrollRoadmapItems: string[];
  payrollClosing: string;

  modulesEyebrow: string;
  modulesTitle: string;
  modulesDescription: string;
  modules: { name: string; tagline: string; included: string[] }[];
  bundleLabel: string;
  bundleDescription: string;
  freeTierLabel: string;
  freeTierDescription: string;

  personasEyebrow: string;
  personasTitle: string;
  personasDescription: string;
  personas: { title: string; outcome: string; metric: string }[];

  byohrEyebrow: string;
  byohrTitle: string;
  byohrDescription: string;
  byohrItems: string[];

  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

const localizedCopy: Record<"en" | "ar" | "fr" | "es", LocalizedCrew> = {
  en: {
    badge: "CREW · WORKFORCE OPERATIONS",
    heroLine1: "Every shift",
    heroLine2: "becomes signal.",
    description: "Crew runs your people, schedules, time, HR operations, payroll readiness, and employee support. Every action becomes operating data that feeds Sundae's decision intelligence - a loop that standalone HR or payroll vendors cannot close.",
    primaryCta: "Book a Crew Walkthrough",
    secondaryCta: "See Crew in Action",
    heroProof: [
      { value: "5", label: "Payroll regions in production" },
      { value: "36+", label: "Countries covered for payroll" },
      { value: "5", label: "Statutory filing formats" },
      { value: "9+", label: "Year-end form types" },
    ],

    loopEyebrow: "WHY CREW SITS IN SUNDAE",
    loopTitle: "The operational layer that powers the intelligence layer.",
    loopDescription: "Standalone HR vendors see schedules. Standalone analytics tools see POS. Sundae closes the loop - and the moat is the loop.",
    loopLeftLabel: "Standalone HR / payroll",
    loopLeftBody: "Owns schedules, hours, payroll. Reports stop at workforce. Margin, demand context, decision quality - not their job.",
    loopRightLabel: "Crew inside Sundae",
    loopRightBody: "Every shift, hour, swap, attestation, and payroll cycle is signal. Labor Intelligence reads it. Pulse pages it. Foresight forecasts on it. The whole platform gets sharper.",
    loopClosing: "Same workforce data. Compounding intelligence.",

    pillarsEyebrow: "WORKFORCE OPERATIONS",
    pillarsTitle: "Six surfaces. One operational layer.",
    pillarsDescription: "Production-grade surfaces with audit-ready workflows - built for daily operator use, not for demos.",
    pillars: [
      { title: "Scheduling", body: "AI Builder composes the schedule from demand forecast, role mix, and eligibility - then the manager edits the four view modes that matter (overview, by-person, by-shift, by-role). Recurrence, eligibility checks, conflict warnings, public-holiday overlays.", chips: ["AI Builder", "4 view modes", "Demand-matched", "Recurrence"] },
      { title: "Time & Attendance", body: "Mobile PWA clock-in with geo-fence and WebAuthn biometric. Break tracking, missed-punch flow, manager approval. Live trust scores feeding Workforce Health.", chips: ["Mobile PWA", "Geo-fence", "Biometric", "Trust scores"] },
      { title: "Payroll Readiness & Exports", body: "Provider-neutral payroll readiness, statutory export, and partner handoff workflows. Multi-region packs cover United States, Canada, United Kingdom, European Union, and GCC patterns with NACHA, EFT, HMRC RTI, SEPA, WPS and year-end form surfaces where configured. Pack-driven, not hardcoded.", chips: ["Multi-region", "Statutory exports", "Partner handoff", "AI assist"] },
      { title: "People & HR", body: "Every stage of the workforce lifecycle in one place. Recruiting, background checks, onboarding, performance reviews, compensation, talent 9-box, internal mobility, referrals, training, skills, attestations, helpdesk with SLAs, disciplinary, anonymous whistleblower, expenses, loans, tip pools, offboarding, gratuity, final settlement.", chips: ["Onboarding", "Performance", "Talent 9-box", "Offboarding"] },
      { title: "Crew Coach + Decision Replay", body: "Crew Coach is your AI partner across the workforce domain - natural-language requests, source-cited answers, recommendations a manager can defend. Decision Replay logs every action: who decided, what changed, what the model said. Audit-ready by default.", chips: ["AI assistant", "Source-cited", "Replay log", "Audit-ready"] },
      { title: "Workflow + Approvals Builders", body: "No-code builders for approval chains and multi-step workflows. Span-of-control awareness from the org tree. Photo-card org view with reassign + cascade preview.", chips: ["No-code", "Org-aware", "Cascade preview", "Audit trail"] },
    ],

    coverageLabel: "Also included in every Crew deployment",
    coverageItems: [
      { title: "Employee mobile portal", body: "Every employee gets a free Sundae account - view shifts, request time-off, swap, payslips, attestations, biometric clock-in." },
      { title: "Communications", body: "Briefings you can target by brand, region or site, team feed, kudos, surveys, channel list." },
      { title: "Documents & e-sign", body: "Document storage, e-signature flow, evidence packs, credential tracking." },
      { title: "Support + Ask-HR", body: "SundaeAI Support handles product questions. Ask-HR handles employee HR requests, private HR queues, and personnel casework." },
      { title: "Integrations & adapters", body: "BYO-HR adapters (Bayzat, Personio, Pento, Gusto, BambooHR), POS labor sync, public-holiday packs, partner-SDK." },
      { title: "Org tree & permissions", body: "Photo-card org view, reassign with cascade preview, Owner / HR-Admin / Manager / Employee permission tiers." },
      { title: "Admin & governance", body: "SSO, audit feed, RBAC, billing console, imports & bulk edit, multi-outlet management." },
    ],

    retiresEyebrow: "WHAT CREW RETIRES",
    retiresTitle: "Stop running workforce ops in parallel systems.",
    retiresDescription: "Most operators run scheduling, T&A, payroll readiness, HR casework, employee comms, and workforce analytics in separate tools that don't talk to each other. Crew consolidates the operational layer so the same workforce data flows through to decision intelligence.",
    retiresItems: [
      { label: "Scheduling", title: "Stand-alone scheduler", body: "Recurring shifts, AI builder, eligibility checks, swap marketplace, public-holiday overlays. One source of truth for the schedule." },
      { label: "Time & Attendance", title: "Punch clock + spreadsheet variance", body: "Mobile PWA clock-in with geo-fence + WebAuthn biometric. Trust scores feed Workforce Health automatically." },
      { label: "Payroll readiness", title: "Spreadsheet exports per region", body: "Multi-region engine produces NACHA / EFT / HMRC RTI / SEPA / WPS files + year-end forms. Cycle proof packs replace QA mail threads." },
      { label: "HR casework", title: "Tickets in a generic helpdesk", body: "Ask-HR queue with private channels, attestations, disciplinary workflow, evidence packs - separate from product support." },
      { label: "Comms", title: "Shift announcements over text", body: "Briefings you can target by brand, region or site, team feed, kudos, surveys - run by you, not employees screenshotting WhatsApp." },
      { label: "Workforce analytics", title: "BI dashboards that can't see HR", body: "Labor Intelligence reads payroll cycle status, no-show risk, schedule pipeline, trust scores, open punches - without a separate ETL." },
    ],
    retiresClosing: "Crew is optional - bring your own HR (Bayzat, Personio, Pento, Gusto) and Sundae still consolidates the signal. Optional, not parallel.",

    payrollEyebrow: "MULTI-REGION PAYROLL",
    payrollTitle: "Payroll readiness across regions.",
    payrollDescription: "Provider-neutral, pack-driven readiness and export workflows. Country and region packs structure the evidence, files, and partner handoffs your payroll team reviews before submission.",
    payrollClusters: [
      { flags: ["🇺🇸"], region: "United States", depth: "Federal + every state + DC + PR + major cities", hooks: ["FICA", "FUTA", "SUTA", "SDI", "NACHA", "W-2", "1099"] },
      { flags: ["🇨🇦"], region: "Canada", depth: "Federal + every province and territory", hooks: ["CPP", "CPP2", "EI", "QPP", "QPIP", "EFT", "T4", "RL-1", "ROE"] },
      { flags: ["🇬🇧"], region: "United Kingdom", depth: "England, Wales, Northern Ireland + Scotland", hooks: ["PAYE", "NI", "Auto-enrolment", "HMRC RTI", "P60", "P11D"] },
      { flags: ["🇪🇺"], region: "European Union", depth: "All 27 member states", hooks: ["Lohnsteuer", "IRPF", "URSSAF", "Loonheffing", "USC", "SEPA", "DSN", "Modelo 190"] },
      { flags: ["🇦🇪", "🇸🇦", "🇶🇦", "🇧🇭", "🇴🇲", "🇰🇼"], region: "GCC", depth: "UAE · KSA · Qatar · Bahrain · Oman · Kuwait", hooks: ["WPS", "GOSI", "GPSSA", "PIFSS", "SIO", "Gratuity", "Leave encashment"] },
    ],
    payrollExportsLabel: "Statutory exports",
    payrollExportsItems: ["NACHA", "EFT 005", "HMRC RTI", "SEPA", "WPS SIF"],
    payrollFormsLabel: "Year-end forms",
    payrollFormsItems: ["W-2", "T4", "P60", "P11D", "Lohnsteuerbescheinigung", "jaaropgaaf", "DSN", "Modelo 190", "GOSI annual"],
    payrollGuaranteesLabel: "Workflow guarantees",
    payrollGuaranteesItems: ["Pack-driven", "Rule-versioned", "Evidence-led", "AI-explained preview"],
    payrollRoadmapLabel: "On the roadmap",
    payrollRoadmapItems: ["Latin America", "APAC", "Expanded regional coverage"],
    payrollClosing: "BYO-payroll? Crew exports clean files and drives partner APIs (Bayzat MEA, Personio EU, Pento UK, Gusto US).",

    modulesEyebrow: "MODULES",
    modulesTitle: "Six Crew SKUs. Three bundles. Free portal for every employee.",
    modulesDescription: "Start with Crew Starter, add focused workforce SKUs, or bundle the operating layer when you are ready to close the loop.",
    modules: [
      { name: "Crew Starter", tagline: "Employee records and self-service.", included: ["People basics", "Time-off", "Basic scheduling", "Employee self-service"] },
      { name: "Crew Schedule", tagline: "Plan shifts around demand.", included: ["AI Builder", "Availability + swaps", "Shift offers", "Templates", "Manager approvals"] },
      { name: "Crew Manage", tagline: "HR operations and casework.", included: ["Credentials + assets", "Attestations + e-sign", "Ask-HR helpdesk", "Onboarding → offboarding", "Workflow builders"] },
      { name: "Crew Time", tagline: "Clock-in, attendance, variance.", included: ["Mobile PWA clock-in", "Geo-fence + biometric", "Break tracking", "Variance + trust scores", "Payroll readiness"] },
      { name: "Crew Pay", tagline: "Readiness, exports, partner handoff.", included: ["Multi-region packs", "NACHA · EFT · HMRC RTI · SEPA · WPS", "Payslips + employee portal", "Year-end surfaces", "Final pay workflows"] },
      { name: "Crew People", tagline: "Reviews, benefits and staff development.", included: ["Performance", "Benefits + compensation", "Talent review", "Surveys + recruiting", "Training + recognition"] },
    ],
    bundleLabel: "Schedule & Time · Crew Operating · Crew Complete",
    bundleDescription: "Schedule & Time pairs Schedule with Time. Crew Operating combines Manage, Time and Pay. Crew Complete adds People for the full workforce intelligence loop. Each bundle carries its own net price - it is not a discount applied to the SKUs inside it.",
    freeTierLabel: "Free for every employee",
    freeTierDescription: "Staff can use their free Sundae account to view shifts, request time off, check payslips and clock in.",

    personasEyebrow: "WHO RUNS CREW",
    personasTitle: "Built for the people who actually run the floor.",
    personasDescription: "Five roles. Five scoped views. One source of truth.",
    personas: [
      { title: "HR & People Lead", outcome: "Keep hiring, onboarding, reviews and departures in one employee record. Follow up on missing documents before they delay a shift.", metric: "60+ HR surfaces" },
      { title: "Operations Manager", outcome: "Check demand and availability before publishing the schedule. Review shift swaps and resolve gaps in coverage.", metric: "AI-built schedules" },
      { title: "Payroll Admin", outcome: "Check approved hours, payslips and supporting records together. Review the files your local payroll provider needs.", metric: "US · CA · UK · EU · GCC" },
      { title: "Finance Lead / CFO", outcome: "Close the month across every jurisdiction on the same readiness check. AI-explained cycle preview, proof packs per close, statutory exports + year-end forms standardized - month-end without the per-region scramble.", metric: "Multi-region close control" },
      { title: "Employees", outcome: "Check the next shift, request time off or a swap, clock in and find payslips from a phone.", metric: "Free · always" },
    ],

    byohrEyebrow: "ALREADY ON BAYZAT, PERSONIO, OR GUSTO?",
    byohrTitle: "Crew is optional. The intelligence loop isn't.",
    byohrDescription: "Keep the HR system you already run. Sundae reads from it through one shared people record - and labor intelligence gets materially richer when scheduling, attendance, payroll and POS sit in the same picture.",
    byohrItems: ["Bayzat (MEA hospitality)", "Personio (EU)", "Pento / Onfolk (UK)", "Gusto / Rippling (US)", "BambooHR", "POS-native HR exports"],

    ctaEyebrow: "RUN YOUR PEOPLE. POWER YOUR INTELLIGENCE.",
    ctaTitle: "See what changes when the loop closes.",
    ctaDescription: "30 minutes. Your operation. We'll walk Crew + how every workforce event reshapes Labor Intelligence in your live dashboards.",
    ctaPrimary: "Book a Crew Walkthrough",
    ctaSecondary: "See Sundae Platform",
  },
  ar: {
    badge: "CREW · عمليات الموارد البشرية",
    heroLine1: "كل وردية",
    heroLine2: "تصبح إشارة.",
    description: "Crew يدير موظفيك وجداولك وحضورك ورواتبك. كل فعل يصبح بيانات تشغيلية تغذي ذكاء قرارات Sundae - حلقة لا يستطيع موردو HR أو الرواتب القائمون بذاتهم إغلاقها.",
    primaryCta: "احجز جولة Crew",
    secondaryCta: "شاهد Crew في العمل",
    heroProof: [
      { value: "5", label: "مناطق رواتب في الإنتاج" },
      { value: "36", label: "دولة مغطاة للرواتب" },
      { value: "5", label: "صيغ إيداع قانونية" },
      { value: "9+", label: "أنواع نماذج نهاية السنة" },
    ],

    loopEyebrow: "لماذا Crew داخل Sundae",
    loopTitle: "الطبقة التشغيلية التي تشغل طبقة الذكاء.",
    loopDescription: "موردو HR القائمون بذاتهم يرون الجداول. أدوات التحليل القائمة بذاتها ترى POS. Sundae يغلق الحلقة - والحلقة هي الحصن.",
    loopLeftLabel: "HR / رواتب قائمة بذاتها",
    loopLeftBody: "تملك الجداول والساعات والرواتب. التقارير تتوقف عند القوى العاملة. الهامش وسياق الطلب وجودة القرار - ليست عملها.",
    loopRightLabel: "Crew داخل Sundae",
    loopRightBody: "كل وردية وساعة وتبديل وإقرار ودورة رواتب هي إشارة. Labor Intelligence يقرؤها. Pulse يبلّغها. Foresight يتنبأ بها. المنصة كلها تصبح أحدّ.",
    loopClosing: "نفس بيانات القوى العاملة. ذكاء مركّب.",

    pillarsEyebrow: "ما يُشحن اليوم",
    pillarsTitle: "ست واجهات. طبقة تشغيلية واحدة.",
    pillarsDescription: "واجهات بمستوى الإنتاج وسير عمل جاهز للتدقيق - مبنية للاستخدام التشغيلي اليومي، لا للعروض.",
    pillars: [
      { title: "الجدولة", body: "AI Builder يؤلف الجدول من توقع الطلب ومزيج الأدوار والأهلية - ثم يحرر المدير الأنماط الأربعة (نظرة عامة، حسب الشخص، حسب الوردية، حسب الدور). تكرار، فحص أهلية، تحذيرات تعارض، تداخل عطل رسمية.", chips: ["AI Builder", "4 أنماط عرض", "متطابق مع الطلب", "تكرار"] },
      { title: "الوقت والحضور", body: "PWA جوال للتسجيل مع geo-fence وWebAuthn بيومتري. تتبع استراحات، تدفق ضربة فائتة، موافقة المدير. درجات ثقة حية تغذي Workforce Health.", chips: ["PWA جوال", "Geo-fence", "بيومتري", "درجات الثقة"] },
      { title: "جاهزية الرواتب والتصدير", body: "جاهزية رواتب محايدة للمزود، وتصديرات قانونية، وتسليم منظم للشركاء. تغطي الحزم متعددة المناطق الولايات المتحدة وكندا والمملكة المتحدة والاتحاد الأوروبي ودول الخليج، مع أسطح NACHA وEFT وHMRC RTI وSEPA وWPS ونماذج نهاية السنة حيث تكون مهيأة. مدفوعة بالحزم، لا بالكود الصلب.", chips: ["متعدد المناطق", "تصديرات قانونية", "تسليم للشركاء", "مساعد AI"] },
      { title: "من التعيين إلى التقاعد", body: "كل مرحلة من دورة حياة القوى العاملة في مكان واحد. توظيف، فحوصات خلفية، تعيين، مراجعات أداء، تعويضات، 9-box للمواهب، تنقل داخلي، إحالات، تدريب، مهارات، إقرارات، helpdesk بـ SLA، تأديب، إبلاغ مجهول، نفقات، قروض، تجمعات بقشيش، إنهاء، مكافأة، تسوية نهائية.", chips: ["تعيين", "أداء", "9-box المواهب", "إنهاء"] },
      { title: "Crew Coach + Decision Replay", body: "Crew Coach شريكك الذكي عبر مجال القوى العاملة - طلبات بلغة طبيعية، إجابات بمصادر، توصيات يمكن للمدير الدفاع عنها. Decision Replay يسجل كل فعل: من قرر، ما تغير، ما قاله النموذج. جاهز للتدقيق تلقائياً.", chips: ["مساعد ذكي", "بمصادر", "سجل إعادة", "جاهز للتدقيق"] },
      { title: "منشئو الموافقات وسير العمل", body: "منشئون بلا كود لسلاسل الموافقات وسير العمل متعدد الخطوات. وعي بنطاق السيطرة من شجرة المنظمة. عرض بطاقة صور مع إعادة تعيين + معاينة سلسلة.", chips: ["بلا كود", "واعٍ بالمنظمة", "معاينة سلسلة", "أثر تدقيق"] },
    ],

    coverageLabel: "مشمول أيضاً في كل نشر Crew",
    coverageItems: [
      { title: "بوابة الجوال للموظفين", body: "كل موظف يحصل على حساب Sundae مجاني - مشاهدة الورديات، طلب الإجازات، التبديل، كشوف الرواتب، الإقرارات، تسجيل بيومتري." },
      { title: "الاتصالات", body: "إحاطات بمنتقي جمهور طوبولوجي، تغذية فريق، تقدير، استبيانات، سجل قنوات." },
      { title: "المستندات والتوقيع الإلكتروني", body: "تخزين مستندات، تدفق توقيع إلكتروني، حزم أدلة، تتبع شهادات." },
      { title: "الدعم وAsk-HR", body: "SundaeAI Support يجيب عن أسئلة المنتج. Ask-HR يدير طلبات الموظفين، طوابير HR الخاصة، وحالات شؤون العاملين." },
      { title: "التكاملات والمحولات", body: "محولات BYO-HR (Bayzat، Personio، Pento، Gusto، BambooHR)، مزامنة POS، حزم العطل الرسمية، Partner-SDK." },
      { title: "شجرة المنظمة والصلاحيات", body: "عرض بطاقة صور، إعادة تعيين بمعاينة سلسلة، طبقات صلاحيات: مالك / مدير HR / مدير / موظف." },
      { title: "الإدارة والحوكمة", body: "SSO، تغذية تدقيق، RBAC، وحدة فوترة، استيراد وتعديل دفعي، إدارة متعددة المواقع." },
    ],

    retiresEyebrow: "ما يستغني عنه Crew",
    retiresTitle: "أوقف تشغيل عمليات القوى العاملة في أنظمة متوازية.",
    retiresDescription: "يدير معظم المشغّلين جدولة المناوبات وT&A والتحضير لكشوف الرواتب وملفات الموارد البشرية والتواصل مع الموظفين وتحليلات القوى العاملة عبر أدوات منفصلة لا يتحدث بعضها إلى بعض. يوحّد Crew الطبقة التشغيلية بحيث تتدفق بيانات القوى العاملة نفسها إلى ذكاء القرار.",
    retiresItems: [
      { label: "الجدولة", title: "مجدول مستقل", body: "ورديات متكررة، AI Builder، فحوص أهلية، سوق تبديل، عُطل رسمية. مصدر واحد للجدول." },
      { label: "الوقت والحضور", title: "ساعة دق + تباين Excel", body: "PWA جوال للتسجيل مع geo-fence وبيومتري WebAuthn. درجات الثقة تغذي Workforce Health تلقائياً." },
      { label: "جاهزية الرواتب", title: "تصديرات Excel لكل منطقة", body: "محرك متعدد المناطق ينتج ملفات NACHA / EFT / HMRC RTI / SEPA / WPS ونماذج نهاية السنة. حزم إثبات الدورة تستبدل سلاسل بريد الجودة." },
      { label: "حالات HR", title: "تذاكر في helpdesk عام", body: "طابور Ask-HR بقنوات خاصة، إقرارات، سير عمل تأديبي، حزم أدلة - منفصل عن دعم المنتج." },
      { label: "الاتصالات", title: "إعلانات الورديات عبر النص", body: "إحاطات بمنتقي جمهور طوبولوجي، تغذية فريق، تقدير، استبيانات - يتحكم بها المشغل، لا لقطات شاشة WhatsApp." },
      { label: "تحليلات القوى العاملة", title: "لوحات BI لا ترى HR", body: "Labor Intelligence يقرأ حالة دورة الرواتب، مخاطر الغياب، أنبوب الجدولة، درجات الثقة، الضربات المفتوحة - بدون ETL منفصل." },
    ],
    retiresClosing: "Crew اختياري - أحضر HR الخاص بك (Bayzat، Personio، Pento، Gusto) ويبقى Sundae يدمج الإشارة. اختياري لا موازٍ.",

    payrollEyebrow: "رواتب متعددة المناطق",
    payrollTitle: "جاهزية الرواتب عبر المناطق.",
    payrollDescription: "سير عمل محايد للمزود ومدفوع بالحزم للجاهزية والتصدير. تنظم حزم الدول والمناطق الأدلة والملفات وتسليم الشركاء الذي يراجعه فريق الرواتب قبل الإرسال.",
    payrollClusters: [
      { flags: ["🇺🇸"], region: "الولايات المتحدة", depth: "فيدرالي + كل ولاية + DC + PR + المدن الكبرى", hooks: ["FICA", "FUTA", "SUTA", "SDI", "NACHA", "W-2", "1099"] },
      { flags: ["🇨🇦"], region: "كندا", depth: "فيدرالي + كل مقاطعة وإقليم", hooks: ["CPP", "CPP2", "EI", "QPP", "QPIP", "EFT", "T4", "RL-1", "ROE"] },
      { flags: ["🇬🇧"], region: "المملكة المتحدة", depth: "إنجلترا، ويلز، إيرلندا الشمالية + اسكتلندا", hooks: ["PAYE", "NI", "Auto-enrolment", "HMRC RTI", "P60", "P11D"] },
      { flags: ["🇪🇺"], region: "الاتحاد الأوروبي", depth: "كل الدول الـ27 الأعضاء", hooks: ["Lohnsteuer", "IRPF", "URSSAF", "Loonheffing", "USC", "SEPA", "DSN", "Modelo 190"] },
      { flags: ["🇦🇪", "🇸🇦", "🇶🇦", "🇧🇭", "🇴🇲", "🇰🇼"], region: "دول الخليج", depth: "الإمارات · السعودية · قطر · البحرين · عُمان · الكويت", hooks: ["WPS", "GOSI", "GPSSA", "PIFSS", "SIO", "مكافأة", "استبدال إجازات"] },
    ],
    payrollExportsLabel: "تصديرات قانونية",
    payrollExportsItems: ["NACHA", "EFT 005", "HMRC RTI", "SEPA", "WPS SIF"],
    payrollFormsLabel: "نماذج نهاية السنة",
    payrollFormsItems: ["W-2", "T4", "P60", "P11D", "Lohnsteuerbescheinigung", "jaaropgaaf", "DSN", "Modelo 190", "GOSI سنوي"],
    payrollGuaranteesLabel: "ضمانات سير العمل",
    payrollGuaranteesItems: ["مدفوع بحزم", "قواعد بإصدارات", "مبني على الأدلة", "معاينة بشرح ذكي"],
    payrollRoadmapLabel: "على خارطة الطريق",
    payrollRoadmapItems: ["أمريكا اللاتينية", "آسيا والمحيط الهادئ", "توسيع التغطية الإقليمية"],
    payrollClosing: "تجلب رواتبك؟ Crew يصدّر ملفات نظيفة ويشغّل APIs الشركاء (Bayzat، Personio، Pento، Gusto).",

    modulesEyebrow: "الوحدات",
    modulesTitle: "ستة Crew SKUs. ثلاث حزم. بوابة مجانية لكل موظف.",
    modulesDescription: "ابدأ بـ Crew Starter، ثم أضف SKUs القوى العاملة المركزة، أو اجمع طبقة التشغيل عندما تكون جاهزاً لإغلاق الحلقة.",
    modules: [
      { name: "Crew Starter", tagline: "خدمة ذاتية أولية للقوى العاملة.", included: ["أساسيات الأشخاص", "إجازات", "جدولة أساسية", "خدمة ذاتية للموظف"] },
      { name: "Crew Schedule", tagline: "تخطيط عمالة مطابق للطلب.", included: ["AI Builder", "توفر + تبديلات", "عروض ورديات", "قوالب", "موافقات المدير"] },
      { name: "Crew Manage", tagline: "عمليات HR وحالات الموظفين.", included: ["شهادات + أصول", "إقرارات + توقيع إلكتروني", "Ask-HR helpdesk", "تعيين → إنهاء", "منشئو سير العمل"] },
      { name: "Crew Time", tagline: "تسجيل، حضور، تباين.", included: ["PWA جوال للتسجيل", "Geo-fence + بيومتري", "تتبع الاستراحات", "تباين + درجات ثقة", "جاهزية الرواتب"] },
      { name: "Crew Pay", tagline: "جاهزية وتصدير وتسليم للشركاء.", included: ["حزم متعددة المناطق", "NACHA · EFT · HMRC RTI · SEPA · WPS", "كشوف رواتب + بوابة موظف", "أسطح نهاية السنة", "سير عمل الراتب النهائي"] },
      { name: "Crew People", tagline: "طبقة HR استراتيجية ومواهب.", included: ["الأداء", "المزايا + التعويضات", "مراجعة المواهب", "استبيانات + توظيف", "تدريب + تقدير"] },
    ],
    bundleLabel: "Schedule & Time · Crew Operating · Crew Complete",
    bundleDescription: "Schedule & Time تجمع Schedule مع Time. وCrew Operating تجمع Manage وTime وPay. وCrew Complete تضيف People للحلقة الكاملة لذكاء القوى العاملة. لكل حزمة سعرها الصافي الخاص - وليست خصمًا يُطبَّق على مكوناتها.",
    freeTierLabel: "مجاناً لكل موظف",
    freeTierDescription: "كل موظف Crew يحصل على حساب Sundae خدمة ذاتية مجاني - مشاهدة الورديات، طلب الإجازات، مشاهدة كشوف الرواتب، تسجيل. هوية قوى عاملة من الأسفل، مشمولة.",

    personasEyebrow: "من يدير Crew",
    personasTitle: "مصمم للأشخاص الذين يديرون الأرضية فعلاً.",
    personasDescription: "خمسة أدوار. خمس نظرات محددة. مصدر حقيقة واحد.",
    personas: [
      { title: "قائد HR", outcome: "من التعيين إلى التقاعد في منصة واحدة - تعيين، أداء، مواهب، جاهزية رواتب، إنهاء - يغذي Labor Intelligence في نفس النفس.", metric: "+60 واجهة HR" },
      { title: "مدير العمليات", outcome: "جدول للطلب لا للأسبوع الماضي. AI Builder، تعيين بفحص أهلية، سوق تبديل، طابور إجراءات المدير.", metric: "جداول AI" },
      { title: "مسؤول الرواتب", outcome: "أقفل جاهزية الرواتب بلا فوضى الجداول. حزم متعددة المناطق - الولايات المتحدة، كندا، المملكة المتحدة، الاتحاد الأوروبي، دول الخليج - تنظم التصديرات القانونية، أسطح نهاية السنة، الأدلة، وتسليم الشركاء.", metric: "US · CA · UK · EU · GCC" },
      { title: "قائد المالية / CFO", outcome: "أغلق الشهر عبر كل ولاية قضائية بنفس فحص الجاهزية. معاينة دورة بشرح ذكي، حزم إثبات لكل إغلاق، تصديرات قانونية ونماذج نهاية السنة موحدة - نهاية الشهر بدون التسرع الإقليمي.", metric: "تحكم إغلاق متعدد المناطق" },
      { title: "الموظفون", outcome: "بوابة Sundae خدمة ذاتية مجانية. مشاهدة وردية، طلب إجازة، تبديل، رؤية كشف راتب، إقرار سياسات، تسجيل عبر PWA جوال ببيومتري.", metric: "مجاناً · دائماً" },
    ],

    byohrEyebrow: "تستخدم بالفعل Bayzat أو Personio أو Gusto؟",
    byohrTitle: "Crew اختياري. حلقة الذكاء ليست.",
    byohrDescription: "أحضر HR الخاص بك. عقد مجال HR الموحد من Sundae يقرأ من أي محول متوافق - ويصبح ذكاء العمالة أغنى بوضوح حين تشترك الجدولة والحضور والرواتب وPOS في سياق تشغيلي واحد.",
    byohrItems: ["Bayzat (ضيافة الشرق الأوسط)", "Personio (أوروبا)", "Pento / Onfolk (المملكة المتحدة)", "Gusto / Rippling (الولايات المتحدة)", "BambooHR (محول موحد)", "تصديرات HR من POS"],

    ctaEyebrow: "أدر موظفيك. شغّل ذكاءك.",
    ctaTitle: "شاهد ما يتغير حين تُغلق الحلقة.",
    ctaDescription: "30 دقيقة. عمليتك. سنستعرض Crew + كيف يعيد كل حدث قوى عاملة تشكيل Labor Intelligence في لوحاتك الحية.",
    ctaPrimary: "احجز جولة Crew",
    ctaSecondary: "شاهد منصة Sundae",
  },
  fr: {
    badge: "CREW · OPÉRATIONS RH",
    heroLine1: "Chaque service",
    heroLine2: "devient signal.",
    description: "Crew fait tourner vos équipes, plannings, temps et paie. Chaque action devient donnée opérationnelle qui nourrit l'intelligence décisionnelle de Sundae - une boucle qu'aucun fournisseur RH ou paie autonome ne peut fermer.",
    primaryCta: "Réserver une visite Crew",
    secondaryCta: "Voir Crew en action",
    heroProof: [
      { value: "5", label: "Régions de paie en production" },
      { value: "36", label: "Pays couverts pour la paie" },
      { value: "5", label: "Formats de déclaration légale" },
      { value: "9+", label: "Types de formulaires de fin d'année" },
    ],

    loopEyebrow: "POURQUOI CREW EST DANS SUNDAE",
    loopTitle: "La couche opérationnelle qui alimente la couche d'intelligence.",
    loopDescription: "Les fournisseurs RH autonomes voient les plannings. Les outils analytiques autonomes voient le POS. Sundae ferme la boucle - et la boucle est le moat.",
    loopLeftLabel: "RH / paie autonome",
    loopLeftBody: "Possède plannings, heures, paie. Les rapports s'arrêtent à la main-d'œuvre. Marge, contexte demande, qualité décisionnelle - pas leur travail.",
    loopRightLabel: "Crew dans Sundae",
    loopRightBody: "Chaque service, heure, swap, attestation et cycle de paie est signal. Labor Intelligence le lit. Pulse l'alerte. Foresight le projette. Toute la plateforme devient plus nette.",
    loopClosing: "Mêmes données main-d'œuvre. Intelligence composée.",

    pillarsEyebrow: "CE QUI EXPÉDIE AUJOURD'HUI",
    pillarsTitle: "Six surfaces. Une seule couche opérationnelle.",
    pillarsDescription: "Surfaces production-grade et workflows audit-ready - conçues pour l'usage opérateur quotidien, pas pour les démos.",
    pillars: [
      { title: "Planification", body: "AI Builder compose le planning depuis prévision demande, mix de rôles et éligibilité - puis le manager édite les quatre modes (vue d'ensemble, par personne, par service, par rôle). Récurrence, contrôles d'éligibilité, alertes conflits, jours fériés.", chips: ["AI Builder", "4 modes", "Demande-adapté", "Récurrence"] },
      { title: "Temps & Présence", body: "PWA mobile pour pointage avec géo-fence et biométrie WebAuthn. Pauses, flux pointage manqué, approbation manager. Scores de confiance live alimentant Workforce Health.", chips: ["PWA mobile", "Géo-fence", "Biométrie", "Scores"] },
      { title: "Préparation paie & exports", body: "Préparation paie neutre fournisseur, exports statutaires et handoff partenaire. Les packs multi-régions couvrent les patterns États-Unis, Canada, Royaume-Uni, Union européenne et GCC avec surfaces NACHA, EFT, HMRC RTI, SEPA, WPS et fin d'année quand configurées. Pack-driven, pas hardcodé.", chips: ["Multi-régions", "Exports statutaires", "Handoff partenaire", "Assist IA"] },
      { title: "People & HR", body: "Chaque étape du cycle de vie main-d'œuvre au même endroit. Recrutement, background checks, onboarding, performance, compensation, 9-box talents, mobilité interne, recommandations, formation, compétences, attestations, helpdesk SLA, disciplinaire, alertes anonymes, dépenses, prêts, pools pourboires, offboarding, gratuity, règlement final.", chips: ["Onboarding", "Performance", "9-box", "Offboarding"] },
      { title: "Crew Coach + Decision Replay", body: "Crew Coach est votre partenaire IA sur le domaine main-d'œuvre - requêtes en langage naturel, réponses sourcées, recommandations qu'un manager peut défendre. Decision Replay journalise chaque action : qui décide, quoi change, ce que dit le modèle. Prêt audit par défaut.", chips: ["Assistant IA", "Sourcé", "Replay log", "Prêt audit"] },
      { title: "Builders Workflow + Approvals", body: "No-code pour chaînes d'approbation et workflows multi-étapes. Conscient du span-of-control depuis l'org tree. Vue carte-photo avec réassignation + aperçu cascade.", chips: ["No-code", "Org-aware", "Cascade", "Audit trail"] },
    ],

    coverageLabel: "Inclus dans chaque déploiement Crew",
    coverageItems: [
      { title: "Portail mobile employé", body: "Chaque employé obtient un compte Sundae gratuit - voir shifts, demander congés, swap, bulletins, attestations, pointage biométrique." },
      { title: "Communications", body: "Briefings ciblables par marque, region ou site, fil d'equipe, kudos, sondages, liste de canaux." },
      { title: "Documents & e-sign", body: "Stockage de documents, flux de signature électronique, evidence packs, suivi de credentials." },
      { title: "Support + Ask-HR", body: "SundaeAI Support répond aux questions produit. Ask-HR gère les demandes employés, files RH privées et casework personnel." },
      { title: "Intégrations & adapters", body: "Adapters BYO-HR (Bayzat, Personio, Pento, Gusto, BambooHR), sync POS, packs jours fériés, Partner-SDK." },
      { title: "Org tree & permissions", body: "Vue carte-photo, réassignation avec cascade, tiers : Propriétaire / Admin RH / Manager / Employé." },
      { title: "Admin & gouvernance", body: "SSO, feed d'audit, RBAC, console de facturation, imports & édition en masse, multi-site." },
    ],

    retiresEyebrow: "CE QUE CREW RETIRE",
    retiresTitle: "Arrêtez de faire tourner les ops main-d'œuvre en systèmes parallèles.",
    retiresDescription: "La plupart des exploitants gèrent le planning, le T&A, la préparation de la paie, les dossiers RH, la communication interne et l'analyse des effectifs dans des outils distincts qui ne communiquent pas entre eux. Crew réunit la couche opérationnelle pour que les mêmes données sur les effectifs alimentent directement la décision intelligente.",
    retiresItems: [
      { label: "Planning", title: "Planificateur autonome", body: "Récurrences, AI Builder, vérifs éligibilité, marketplace swap, jours fériés. Une seule source de vérité." },
      { label: "Temps & Présence", title: "Pointage + variance tableur", body: "Pointage PWA mobile avec géo-fence + biométrie WebAuthn. Scores de confiance alimentent Workforce Health." },
      { label: "Préparation paie", title: "Exports tableur par région", body: "Moteur multi-régions produit fichiers NACHA / EFT / HMRC RTI / SEPA / WPS + formulaires fin d'année. Proof packs remplacent les threads mail QA." },
      { label: "Casework RH", title: "Tickets dans un helpdesk générique", body: "Queue Ask-HR avec canaux privés, attestations, workflow disciplinaire, evidence packs - séparé du support produit." },
      { label: "Comms", title: "Annonces par SMS", body: "Briefings ciblables par marque, region ou site, fil d'equipe, kudos, sondages - pilotes par vous, pas des employes qui screenshotent WhatsApp." },
      { label: "Analytics main-d'œuvre", title: "BI qui ne voit pas la RH", body: "Labor Intelligence lit cycle paie, no-show risk, pipeline planning, scores de confiance, punches ouverts - sans ETL séparé." },
    ],
    retiresClosing: "Crew est optionnel - BYO-HR (Bayzat, Personio, Pento, Gusto) et Sundae consolide quand même le signal. Optionnel, pas parallèle.",

    payrollEyebrow: "PAIE MULTI-RÉGIONS",
    payrollTitle: "Préparation paie à travers les régions.",
    payrollDescription: "Workflows de préparation et d'export neutres fournisseur, pilotés par packs. Les packs pays et région organisent les preuves, fichiers et handoffs partenaires que votre équipe paie révise avant soumission.",
    payrollClusters: [
      { flags: ["🇺🇸"], region: "États-Unis", depth: "Fédéral + chaque état + DC + PR + grandes villes", hooks: ["FICA", "FUTA", "SUTA", "SDI", "NACHA", "W-2", "1099"] },
      { flags: ["🇨🇦"], region: "Canada", depth: "Fédéral + chaque province et territoire", hooks: ["CPP", "CPP2", "EI", "QPP", "QPIP", "EFT", "T4", "RL-1", "ROE"] },
      { flags: ["🇬🇧"], region: "Royaume-Uni", depth: "Angleterre, Pays de Galles, Irlande du Nord + Écosse", hooks: ["PAYE", "NI", "Auto-enrolment", "HMRC RTI", "P60", "P11D"] },
      { flags: ["🇪🇺"], region: "Union européenne", depth: "Les 27 états membres", hooks: ["Lohnsteuer", "IRPF", "URSSAF", "Loonheffing", "USC", "SEPA", "DSN", "Modelo 190"] },
      { flags: ["🇦🇪", "🇸🇦", "🇶🇦", "🇧🇭", "🇴🇲", "🇰🇼"], region: "GCC", depth: "UAE · KSA · Qatar · Bahreïn · Oman · Koweït", hooks: ["WPS", "GOSI", "GPSSA", "PIFSS", "SIO", "Gratuity", "Encaissement congés"] },
    ],
    payrollExportsLabel: "Exports statutaires",
    payrollExportsItems: ["NACHA", "EFT 005", "HMRC RTI", "SEPA", "WPS SIF"],
    payrollFormsLabel: "Formulaires fin d'année",
    payrollFormsItems: ["W-2", "T4", "P60", "P11D", "Lohnsteuerbescheinigung", "jaaropgaaf", "DSN", "Modelo 190", "GOSI annuel"],
    payrollGuaranteesLabel: "Garanties workflow",
    payrollGuaranteesItems: ["Pack-driven", "Règles versionnées", "Evidence-led", "Aperçu expliqué par IA"],
    payrollRoadmapLabel: "Sur la roadmap",
    payrollRoadmapItems: ["Amérique latine", "APAC", "Couverture régionale étendue"],
    payrollClosing: "BYO-paie ? Crew exporte fichiers propres et pilote APIs partenaires (Bayzat MEA, Personio EU, Pento UK, Gusto US).",

    modulesEyebrow: "MODULES",
    modulesTitle: "Six Crew SKUs. Trois bundles. Portail gratuit pour chaque employé.",
    modulesDescription: "Commencez avec Crew Starter, ajoutez les SKUs workforce ciblés, ou bundlez la couche opérationnelle quand vous êtes prêts à fermer la boucle.",
    modules: [
      { name: "Crew Starter", tagline: "Self-service workforce d'entrée.", included: ["Bases personnes", "Congés", "Planning basique", "Self-service employé"] },
      { name: "Crew Schedule", tagline: "Planification main-d'œuvre alignée demande.", included: ["AI Builder", "Disponibilités + swaps", "Offres de shifts", "Templates", "Approbations manager"] },
      { name: "Crew Manage", tagline: "Opérations RH et casework.", included: ["Credentials + assets", "Attestations + e-sign", "Helpdesk Ask-HR", "Onboarding → offboarding", "Builders workflow"] },
      { name: "Crew Time", tagline: "Pointage, présence, variance.", included: ["Pointage PWA mobile", "Géo-fence + biométrie", "Pauses", "Variance + scores", "Préparation paie"] },
      { name: "Crew Pay", tagline: "Préparation, exports, handoff partenaire.", included: ["Packs multi-régions", "NACHA · EFT · HMRC RTI · SEPA · WPS", "Bulletins + portail employé", "Surfaces fin d'année", "Workflows solde final"] },
      { name: "Crew People", tagline: "Couche RH stratégique et talents.", included: ["Performance", "Benefits + compensation", "Talent review", "Sondages + recrutement", "Formation + reconnaissance"] },
    ],
    bundleLabel: "Schedule & Time · Crew Operating · Crew Complete",
    bundleDescription: "Schedule & Time associe Schedule et Time. Crew Operating combine Manage, Time et Pay. Crew Complete ajoute People pour la boucle complète d'intelligence workforce. Chaque bundle porte son propre prix net - ce n'est pas une remise appliquée aux SKUs qu'il contient.",
    freeTierLabel: "Gratuit pour chaque employé",
    freeTierDescription: "Chaque employé Crew obtient un compte Sundae self-service gratuit - voir shifts, demander congés, voir bulletins, pointer. Identité main-d'œuvre bottom-up, incluse.",

    personasEyebrow: "QUI PILOTE CREW",
    personasTitle: "Conçu pour les gens qui font tourner le sol.",
    personasDescription: "Cinq rôles. Cinq vues scopées. Une seule source de vérité.",
    personas: [
      { title: "Responsable RH", outcome: "Hire-to-retire dans une plateforme - onboarding, performance, talents, paie-ready, offboarding - alimentant Labor Intelligence dans le même souffle.", metric: "60+ surfaces RH" },
      { title: "Manager opérations", outcome: "Planifier pour la demande, pas pour la semaine passée. AI Builder, assignation éligibilité, marketplace de swap, queue d'actions manager.", metric: "Plannings IA" },
      { title: "Admin paie", outcome: "Clore la préparation paie sans chaos de tableurs. Les packs multi-régions - États-Unis, Canada, Royaume-Uni, Union européenne, GCC - organisent exports statutaires, surfaces fin d'année, preuves et handoffs partenaires.", metric: "US · CA · UK · EU · GCC" },
      { title: "Responsable Finance / CFO", outcome: "Cloturer le mois sur chaque juridiction avec le même check de readiness. Aperçu cycle expliqué par IA, proof packs par close, exports statutaires + formulaires fin d'année standardisés - fin de mois sans bousculade régionale.", metric: "Contrôle multi-régions" },
      { title: "Employés", outcome: "Portail Sundae self-service gratuit. Voir shifts, demander congés, swap, voir bulletin, attester policies, pointer via PWA mobile biométrique.", metric: "Gratuit · toujours" },
    ],

    byohrEyebrow: "DÉJÀ SUR BAYZAT, PERSONIO OU GUSTO ?",
    byohrTitle: "Crew est optionnel. La boucle d'intelligence non.",
    byohrDescription: "BYO-HR. Le contrat de domaine RH canonique de Sundae lit depuis tout adapter conforme - et l'intelligence main-d'oeuvre devient nettement plus riche quand planning, pointage, paie et POS partagent un meme contexte d'exploitation.",
    byohrItems: ["Bayzat (hospitality MEA)", "Personio (EU)", "Pento / Onfolk (UK)", "Gusto / Rippling (US)", "BambooHR (adapter canonique)", "Exports RH POS-natifs"],

    ctaEyebrow: "GÉREZ VOS GENS. ALIMENTEZ VOTRE INTELLIGENCE.",
    ctaTitle: "Voyez ce qui change quand la boucle se ferme.",
    ctaDescription: "30 minutes. Votre opération. On parcourt Crew + comment chaque événement main-d'œuvre re-façonne Labor Intelligence dans vos dashboards live.",
    ctaPrimary: "Réserver une visite Crew",
    ctaSecondary: "Voir la plateforme Sundae",
  },
  es: {
    badge: "CREW · OPERACIONES DE PERSONAL",
    heroLine1: "Cada turno",
    heroLine2: "se vuelve señal.",
    description: "Crew opera tu personal, horarios, tiempo y nómina. Cada acción se vuelve dato operativo que alimenta la inteligencia de decisión de Sundae - un bucle que ningún proveedor de RR.HH. o nómina por sí solo puede cerrar.",
    primaryCta: "Reservar recorrido Crew",
    secondaryCta: "Ver Crew en acción",
    heroProof: [
      { value: "5", label: "Regiones de nómina en producción" },
      { value: "36", label: "Países cubiertos para nóminas" },
      { value: "5", label: "Formatos de declaración legal" },
      { value: "9+", label: "Tipos de formularios de fin de año" },
    ],

    loopEyebrow: "POR QUÉ CREW VIVE EN SUNDAE",
    loopTitle: "La capa operativa que alimenta la capa de inteligencia.",
    loopDescription: "Los proveedores de RR.HH. por sí solos ven horarios. Las analíticas por sí solas ven POS. Sundae cierra el bucle - y el bucle es el foso.",
    loopLeftLabel: "RR.HH. / nómina por separado",
    loopLeftBody: "Posee horarios, horas, nómina. Los reportes se detienen en la fuerza laboral. Margen, contexto de demanda, calidad de decisión - no es su trabajo.",
    loopRightLabel: "Crew dentro de Sundae",
    loopRightBody: "Cada turno, hora, swap, attestation y ciclo de nómina es señal. Labor Intelligence lo lee. Pulse lo alerta. Foresight lo proyecta. La plataforma entera se vuelve más afilada.",
    loopClosing: "Los mismos datos. Inteligencia compuesta.",

    pillarsEyebrow: "LO QUE SE ENVÍA HOY",
    pillarsTitle: "Seis superficies. Una sola capa operativa.",
    pillarsDescription: "Superficies de producción con flujos auditables - construidas para el uso operativo diario, no para demos.",
    pillars: [
      { title: "Horarios", body: "AI Builder compone el horario desde pronóstico de demanda, mix de roles y elegibilidad - luego el manager edita los cuatro modos (vista general, por persona, por turno, por rol). Recurrencia, verificación elegibilidad, alertas conflicto, festivos.", chips: ["AI Builder", "4 modos", "Demanda-ajustado", "Recurrencia"] },
      { title: "Tiempo y Asistencia", body: "PWA móvil para fichar con geo-cerca y biometría WebAuthn. Descansos, flujo de fichaje perdido, aprobación manager. Scores de confianza en vivo alimentando Workforce Health.", chips: ["PWA móvil", "Geo-cerca", "Biometría", "Scores"] },
      { title: "Preparación de nómina y exportes", body: "Preparación de nómina neutral al proveedor, exportes estatutarios y handoff a partners. Los paquetes multi-región cubren patrones de Estados Unidos, Canadá, Reino Unido, Unión Europea y GCC con superficies NACHA, EFT, HMRC RTI, SEPA, WPS y fin de año cuando están configuradas. Driven por paquetes, no hardcodeado.", chips: ["Multi-región", "Exportes estatutarios", "Handoff partner", "Asist IA"] },
      { title: "People & HR", body: "Cada etapa del ciclo de vida de la fuerza laboral en un solo lugar. Reclutamiento, background checks, onboarding, performance, compensación, talento 9-box, movilidad interna, referidos, formación, habilidades, attestations, helpdesk con SLA, disciplinarios, denuncias anónimas, gastos, préstamos, pools de propinas, offboarding, gratuity, liquidación final.", chips: ["Onboarding", "Performance", "9-box", "Offboarding"] },
      { title: "Crew Coach + Decision Replay", body: "Crew Coach es tu socio IA en el dominio de fuerza laboral - solicitudes en lenguaje natural, respuestas con fuente, recomendaciones que un manager puede defender. Decision Replay registra cada acción: quién decide, qué cambia, qué dijo el modelo. Listo para auditoría por defecto.", chips: ["Asistente IA", "Con fuente", "Registro replay", "Auditable"] },
      { title: "Builders Workflow + Aprobaciones", body: "Builders no-code para cadenas de aprobación y workflows multi-paso. Conciencia de span-of-control desde el org tree. Vista tarjeta-foto con reasignación + preview cascada.", chips: ["No-code", "Org-aware", "Cascada", "Audit trail"] },
    ],

    coverageLabel: "Incluido en cada despliegue de Crew",
    coverageItems: [
      { title: "Portal móvil para empleados", body: "Cada empleado recibe una cuenta Sundae gratis - ver turnos, pedir vacaciones, swap, nóminas, attestations, fichaje biométrico." },
      { title: "Comunicaciones", body: "Briefings con selector de audiencia topológico, feed de equipo, kudos, encuestas, registro de canales." },
      { title: "Documentos y e-sign", body: "Almacenamiento de documentos, flujo de firma electrónica, evidence packs, seguimiento de credenciales." },
      { title: "Soporte + Ask-HR", body: "SundaeAI Support responde preguntas del producto. Ask-HR gestiona solicitudes de empleados, colas privadas de RR.HH. y casos de personal." },
      { title: "Integraciones y adapters", body: "Adapters BYO-HR (Bayzat, Personio, Pento, Gusto, BambooHR), sync POS, paquetes de festivos, Partner-SDK." },
      { title: "Org tree y permisos", body: "Vista tarjeta-foto, reasignación con cascada, niveles: Propietario / Admin RR.HH. / Manager / Empleado." },
      { title: "Admin y gobierno", body: "SSO, feed de auditoría, RBAC, consola de facturación, importes y edición masiva, multi-local." },
    ],

    retiresEyebrow: "QUÉ RETIRA CREW",
    retiresTitle: "Deja de operar la fuerza laboral en sistemas paralelos.",
    retiresDescription: "La mayoría de los operadores gestionan la planificación de turnos, el T&A, la preparación de nóminas, los casos de RR. HH., la comunicación interna y la analítica de plantilla en herramientas separadas que no se hablan entre sí. Crew unifica la capa operativa para que los mismos datos de la plantilla fluyan hacia la inteligencia de decisión.",
    retiresItems: [
      { label: "Horarios", title: "Programador independiente", body: "Recurrencias, AI Builder, verificación de elegibilidad, marketplace de swap, festivos. Una fuente de verdad." },
      { label: "Tiempo & Asistencia", title: "Reloj + varianza Excel", body: "Fichaje PWA móvil con geo-cerca + biometría WebAuthn. Scores de confianza alimentan Workforce Health." },
      { label: "Readiness de nómina", title: "Exportes Excel por región", body: "Motor multi-región produce archivos NACHA / EFT / HMRC RTI / SEPA / WPS + formularios fin de año. Proof packs reemplazan hilos QA." },
      { label: "Casework RR.HH.", title: "Tickets en helpdesk genérico", body: "Cola Ask-HR con canales privados, attestations, workflow disciplinario, evidence packs - separado del soporte producto." },
      { label: "Comms", title: "Anuncios por SMS", body: "Briefings con picker de audiencia topológico, feed de equipo, kudos, encuestas - operador-controlado, no screenshots de WhatsApp." },
      { label: "Analítica laboral", title: "BI que no ve RR.HH.", body: "Labor Intelligence lee ciclo de nómina, riesgo no-show, pipeline de horarios, scores de confianza, punches abiertos - sin ETL separado." },
    ],
    retiresClosing: "Crew es opcional - BYO-HR (Bayzat, Personio, Pento, Gusto) y Sundae sigue consolidando la señal. Opcional, no paralelo.",

    payrollEyebrow: "NÓMINA MULTI-REGIÓN",
    payrollTitle: "Preparación de nómina entre regiones.",
    payrollDescription: "Workflows de preparación y exporte neutrales al proveedor, dirigidos por paquetes. Los paquetes de país y región organizan evidencia, archivos y handoffs a partners que tu equipo de nómina revisa antes del envío.",
    payrollClusters: [
      { flags: ["🇺🇸"], region: "Estados Unidos", depth: "Federal + cada estado + DC + PR + ciudades principales", hooks: ["FICA", "FUTA", "SUTA", "SDI", "NACHA", "W-2", "1099"] },
      { flags: ["🇨🇦"], region: "Canadá", depth: "Federal + cada provincia y territorio", hooks: ["CPP", "CPP2", "EI", "QPP", "QPIP", "EFT", "T4", "RL-1", "ROE"] },
      { flags: ["🇬🇧"], region: "Reino Unido", depth: "Inglaterra, Gales, Irlanda del Norte + Escocia", hooks: ["PAYE", "NI", "Auto-enrolment", "HMRC RTI", "P60", "P11D"] },
      { flags: ["🇪🇺"], region: "Unión Europea", depth: "Los 27 estados miembros", hooks: ["Lohnsteuer", "IRPF", "URSSAF", "Loonheffing", "USC", "SEPA", "DSN", "Modelo 190"] },
      { flags: ["🇦🇪", "🇸🇦", "🇶🇦", "🇧🇭", "🇴🇲", "🇰🇼"], region: "GCC", depth: "UAE · KSA · Qatar · Baréin · Omán · Kuwait", hooks: ["WPS", "GOSI", "GPSSA", "PIFSS", "SIO", "Gratuity", "Encaje vacaciones"] },
    ],
    payrollExportsLabel: "Exportes estatutarios",
    payrollExportsItems: ["NACHA", "EFT 005", "HMRC RTI", "SEPA", "WPS SIF"],
    payrollFormsLabel: "Formularios fin de año",
    payrollFormsItems: ["W-2", "T4", "P60", "P11D", "Lohnsteuerbescheinigung", "jaaropgaaf", "DSN", "Modelo 190", "GOSI anual"],
    payrollGuaranteesLabel: "Garantías de workflow",
    payrollGuaranteesItems: ["Driven por paquetes", "Reglas versionadas", "Evidence-led", "Vista previa explicada por IA"],
    payrollRoadmapLabel: "En la roadmap",
    payrollRoadmapItems: ["América Latina", "APAC", "Cobertura regional ampliada"],
    payrollClosing: "¿BYO-nómina? Crew exporta archivos limpios y maneja APIs partners (Bayzat MEA, Personio EU, Pento UK, Gusto US).",

    modulesEyebrow: "MÓDULOS",
    modulesTitle: "Seis Crew SKUs. Tres bundles. Portal gratis para cada empleado.",
    modulesDescription: "Empieza con Crew Starter, agrega SKUs enfocados de workforce, o bundlea la capa operativa cuando estés listo para cerrar el loop.",
    modules: [
      { name: "Crew Starter", tagline: "Self-service inicial de workforce.", included: ["Personas básico", "Ausencias", "Horarios básicos", "Self-service empleado"] },
      { name: "Crew Schedule", tagline: "Planificación laboral alineada a demanda.", included: ["AI Builder", "Disponibilidad + swaps", "Ofertas de turnos", "Templates", "Aprobaciones manager"] },
      { name: "Crew Manage", tagline: "Operaciones RR.HH. y casos.", included: ["Credenciales + activos", "Attestations + e-sign", "Helpdesk Ask-HR", "Onboarding → offboarding", "Builders workflow"] },
      { name: "Crew Time", tagline: "Fichar, asistencia, varianza.", included: ["Fichar PWA móvil", "Geo-cerca + biometría", "Descansos", "Varianza + scores", "Preparación de nómina"] },
      { name: "Crew Pay", tagline: "Preparación, exportes, handoff partner.", included: ["Paquetes multi-región", "NACHA · EFT · HMRC RTI · SEPA · WPS", "Nóminas + portal empleado", "Superficies fin de año", "Workflows de pago final"] },
      { name: "Crew People", tagline: "Capa estratégica RR.HH. y talento.", included: ["Performance", "Beneficios + compensación", "Talent review", "Encuestas + reclutamiento", "Formación + reconocimiento"] },
    ],
    bundleLabel: "Schedule & Time · Crew Operating · Crew Complete",
    bundleDescription: "Schedule & Time combina Schedule con Time. Crew Operating combina Manage, Time y Pay. Crew Complete añade People para el loop completo de inteligencia workforce. Cada bundle tiene su propio precio neto: no es un descuento aplicado a los SKUs que contiene.",
    freeTierLabel: "Gratis para cada empleado",
    freeTierDescription: "Cada empleado Crew obtiene cuenta Sundae self-service gratis - ver turnos, pedir vacaciones, ver nómina, fichar. Identidad de fuerza laboral bottom-up, incluida.",

    personasEyebrow: "QUIÉN OPERA CREW",
    personasTitle: "Construido para quienes realmente operan el piso.",
    personasDescription: "Cinco roles. Cinco vistas scopeadas. Una fuente de verdad.",
    personas: [
      { title: "Líder RR.HH.", outcome: "Hire-to-retire en una plataforma - onboarding, performance, talento, ready de nómina, offboarding - alimentando Labor Intelligence en el mismo aliento.", metric: "60+ superficies RR.HH." },
      { title: "Manager operaciones", outcome: "Programar para la demanda, no para la semana pasada. AI Builder, asignación con elegibilidad, marketplace de swap, cola de acciones manager.", metric: "Horarios IA" },
      { title: "Admin nómina", outcome: "Cerrar la preparación de nómina sin caos de hojas de cálculo. Los paquetes multi-región - Estados Unidos, Canadá, Reino Unido, Unión Europea, GCC - organizan exportes estatutarios, superficies fin de año, evidencia y handoffs a partners.", metric: "US · CA · UK · EU · GCC" },
      { title: "Líder Finanzas / CFO", outcome: "Cierra el mes en cada jurisdicción con el mismo check de readiness. Preview de ciclo explicado por IA, proof packs por close, exportes estatutarios + formularios fin de año estandarizados - cierre sin la carrera regional.", metric: "Control multi-región" },
      { title: "Empleados", outcome: "Portal Sundae self-service gratis. Ver turno, pedir vacaciones, swap, ver nómina, attest policies, fichar vía PWA móvil biométrico.", metric: "Gratis · siempre" },
    ],

    byohrEyebrow: "¿YA EN BAYZAT, PERSONIO O GUSTO?",
    byohrTitle: "Crew es opcional. El bucle de inteligencia no.",
    byohrDescription: "BYO-HR. El contrato de dominio RR.HH. canónico de Sundae lee desde cualquier adapter compatible - y la inteligencia de personal se vuelve notablemente más rica cuando turnos, fichajes, nómina y POS comparten un mismo contexto operativo.",
    byohrItems: ["Bayzat (hospitality MEA)", "Personio (EU)", "Pento / Onfolk (UK)", "Gusto / Rippling (US)", "BambooHR (adapter canónico)", "Exportes RR.HH. POS-nativos"],

    ctaEyebrow: "OPERA TU GENTE. ENERGIZA TU INTELIGENCIA.",
    ctaTitle: "Ve qué cambia cuando se cierra el bucle.",
    ctaDescription: "30 minutos. Tu operación. Recorremos Crew + cómo cada evento de fuerza laboral reconfigura Labor Intelligence en tus dashboards en vivo.",
    ctaPrimary: "Reservar recorrido Crew",
    ctaSecondary: "Ver plataforma Sundae",
  },
};

export default function CrewPage() {
  const { locale } = useWebsiteI18n();
  const sourceCopy = localizedCopy[locale as keyof typeof localizedCopy] ?? getGeneratedLocalCopy(localizedCopy, generatedLocalCopy.localizedCopy, locale) ?? localizedCopy.en;
  const positioning = getPositioningCopy(locale).critical;
  const commercial = getCommercialCopy(locale);
  const payrollTitle = crewNavLocales[locale as keyof typeof crewNavLocales].crewList.find(item => item.href === '/crew/payroll')?.name ?? 'Crew Pay';
  const operatorText = (value: string) => value.replace(/\b(?:WebAuthn|PWA)\b\s*/g, '').replace(/\bSKUs?\b/g, 'Crew').trim();
  const deeper = bodyCopy[locale as keyof typeof bodyCopy];
  const audience = audienceCopy[locale as keyof typeof audienceCopy];
  const copy = {
    ...sourceCopy,
    ...deeper,
    pillarsTitle: deeper.pillarsTitle,
    pillars: sourceCopy.pillars.map((item, index) => ({ ...item,
      title: index === 2 ? payrollTitle : index === 4 ? deeper.coachTitle : index === 5 ? deeper.workflowTitle : item.title,
      body: [audience.scheduling, audience.attendance, commercial.payroll, audience.people, deeper.coachBody, deeper.workflowBody][index],
      chips: item.chips.map(operatorText) })),
    payrollTitle,
    payrollDescription: commercial.payroll,
    modulesTitle: 'Sundae Crew',
    bundleDescription: commercial.extraLocations,
    personas: sourceCopy.personas.map((item, index) => ({ ...item, outcome: index === 3 ? deeper.financeOutcome : operatorText(item.outcome) })),
    modules: sourceCopy.modules.map(item => ({ ...item, included: item.included.map(operatorText) })),
    heroLine1: operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.crewHeadline,
    heroLine2: operatorNavigationCopy[locale as keyof typeof operatorNavigationCopy].brand.crewTagline,
    description: openingCopy[locale as keyof typeof openingCopy].crewDescription,
    loopEyebrow: positioning.crewExecutionEyebrow,
    loopTitle: openingCopy[locale as keyof typeof openingCopy].sharedTitle,
  };
  const depth = depthCopy[locale as keyof typeof depthCopy];
  const nav = crewNavLocales[locale as keyof typeof crewNavLocales];
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  const actions = (
    <div className={s.actions}>
      <BookDemoButton href={getLocalizedPathname("/demo", locale)} variant="primary" size="lg" trackingLabel="crew_hub_hero_primary" trackingMetadata={{ destination: "/demo" }} />
      <Button href={getLocalizedPathname("/results", locale) + "#crew-workflows"} variant="outline-light" size="lg" trackingLabel="crew_hub_hero_secondary" trackingMetadata={{ destination: "/results#crew-workflows" }}>
        {sharedBuyerCopy[locale as keyof typeof sharedBuyerCopy].proofLink}
      </Button>
    </div>
  );

  return (
    <div className={s.hub}>
      <section className={s.opening}>
        <div className={s.wrap}>
          <div className={s.hero}>
            <div className={s.story}>
              <p className={s.kicker}>{copy.badge}</p>
              <h1>{copy.heroLine1} <em>{copy.heroLine2}</em></h1>
              <p className={s.lede}>{copy.description}</p>
              {actions}
            </div>
            <ShiftTimeline />
          </div>
          <nav aria-label={copy.modulesTitle} className={s.nav} data-crew-nav>
            {nav.crewList.map(item => <Link key={item.href} href={getLocalizedPathname(item.href, locale)}>
              {item.name}<ArrowUpRight aria-hidden size={18} className="rtl:-scale-x-100" />
            </Link>)}
          </nav>
        </div>
      </section>

      <WorkflowGallery />

      <section className={s.section} id="crew-work">
        <div className={s.split}>
          <div>
            <p className={s.kicker}>{copy.pillarsEyebrow}</p>
            <h2 className="section-h2">{copy.pillarsTitle}</h2>
            <p className={s.lede}>{copy.personasDescription}</p>
          </div>
          <div className={s.index}>
            {copy.pillars.map(({ title, body, chips }, index) => (
              <details key={title} open={index === 0}>
                <summary>
                  <span aria-hidden>{number.format(index + 1)}</span>
                  <strong>{title}</strong>
                  <Plus size={19} aria-hidden />
                </summary>
                <div>
                  <p>{body}</p>
                  <p className={s.meta}>{chips.join(' · ')}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MessagingFeature locale={locale} />

      <section className={s.section} id="crew-roles">
        <div className={s.split}>
          <div>
            <p className={s.kicker}>{copy.personasEyebrow}</p>
            <h2 className="section-h2">{copy.personasTitle}</h2>
            <p className={s.lede}>{audience.peopleIntelligence}</p>
            <Link href={getLocalizedPathname('/crew/people-intelligence', locale)} className={s.action}>
              {nav.crewList.find(link => link.href === '/crew/people-intelligence')?.name}<ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" />
            </Link>
          </div>
          <dl className={s.rows}>
            {copy.personas.map(item => <div key={item.title}>
              <dt>{item.title}</dt><dd>{item.outcome}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <section className={s.payroll} id="crew-payroll">
        <div className={s.wrap}>
          <div className={s.galleryIntro}>
            <div>
              <p className={s.kicker}>{copy.payrollEyebrow}</p>
              <h2 className="section-h2">{copy.payrollTitle}</h2>
            </div>
            <div>
              <p className={s.lede}>{copy.payrollDescription}</p>
              <Link className={s.action} href={getLocalizedPathname('/crew/payroll', locale)}>
                Crew Pay<ArrowUpRight aria-hidden size={18} className="rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
          <dl className={s.stats}>
            {copy.heroProof.map(p => <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>)}
          </dl>
          <div className={s.payrollGrid}>
            <dl className={s.regions}>
              {copy.payrollClusters.map(cluster => <div key={cluster.region}>
                <dt>{cluster.region}</dt>
                <dd>{cluster.depth}</dd>
                <dd>{cluster.hooks.join(' · ')}</dd>
              </div>)}
            </dl>
            <div className={s.index}>
              {([
                [copy.payrollExportsLabel, copy.payrollExportsItems],
                [copy.payrollFormsLabel, copy.payrollFormsItems],
                [copy.payrollGuaranteesLabel, copy.payrollGuaranteesItems],
                [copy.payrollRoadmapLabel, copy.payrollRoadmapItems],
              ] as const).map(([label, items]) => (
                <details key={label}>
                  <summary><strong>{label}</strong><Plus aria-hidden size={18} /></summary>
                  <p>{items.join(' · ')}</p>
                </details>
              ))}
              <p className={s.meta}>{copy.payrollClosing}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="crew-packages" className={s.section}>
        <div className={s.split}>
          <div>
            <p className={s.kicker}>{copy.modulesEyebrow}</p>
            <h2 className="section-h2">{copy.coverageLabel}</h2>
            <p className={s.lede}>{copy.bundleLabel}</p>
            <p className={s.meta}>{copy.bundleDescription}</p>
            <a className={s.action} href={buildPricingEntryUrl('crew')}>{nav.viewPricing}</a>
          </div>
          <div className={s.index} data-crew-packages>
            {copy.modules.map((item, i) => (
              <details key={item.name}>
                <summary>
                  <span aria-hidden>{number.format(i+1)}</span>
                  <strong>{item.name}<small>{item.tagline}</small></strong>
                  <Plus aria-hidden size={19} />
                </summary>
                <div>
                  <ul>{item.included.map(line => <li key={line}>{line}</li>)}</ul>
                </div>
              </details>
            ))}
          </div>
        </div>
        <div className={s.packageInfo}>
          <div><h3>{copy.freeTierLabel}</h3><p>{copy.freeTierDescription}</p></div>
          {copy.coverageItems.map(item => <details key={item.title}>
            <summary><strong>{item.title}</strong><Plus size={17} aria-hidden /></summary>
            <p>{item.body}</p>
          </details>)}
        </div>
      </section>
      <CrewWorkflowCoverage locale={locale} />

      <section className={s.section}>
        <div className={s.split}>
          <div>
            <p className={s.kicker}>{copy.byohrEyebrow}</p>
            <h2 className="section-h2">{balanceSentences(depth.crewConnectTitle)}</h2>
            <p className={s.lede}>{depth.crewConnectBody}</p>
          </div>
          <ul className={s.tools}>{copy.byohrItems.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className={s.context} data-crew-operating-context>
        <div className={s.wrap}>
          <p className={s.kicker}>{copy.loopEyebrow}</p>
          <h2 className="section-h2">{copy.loopTitle}</h2>
          <div>
            {[
              { id: 'work', title: depth.crewWorkTitle, body: depth.crewWorkBody, href: '#crew-work' },
              { id: 'context', title: depth.crewInsightTitle, body: depth.crewInsightBody, href: getLocalizedPathname('/core', locale) },
            ].map(item => <div key={item.id} data-crew-context={item.id}>
              <h3><Link href={item.href}>{item.title}<ArrowUpRight aria-hidden size={18} className="rtl:-scale-x-100" /></Link></h3>
              <p>{item.body}</p>
            </div>)}
          </div>
        </div>
      </section>

      <OperatorWorkflowLinks />
      <section className={s.close}>
        <div className={s.wrap}>
          <div>
            <p className={s.kicker}>{copy.modulesTitle}</p>
            <h2 className="section-h2">{depth.crewCtaTitle}</h2>
            <p className={s.lede}>{copy.ctaDescription}</p>
          </div>
          <div className={s.actions}>
            <BookDemoButton href={getLocalizedPathname("/demo", locale)} variant="cta" size="lg" trackingLabel="crew_hub_closing_primary" trackingMetadata={{ destination: "/demo" }} />
            <Button href={getLocalizedPathname("/", locale)} variant="outline-light" size="lg" trackingLabel="crew_hub_closing_secondary" trackingMetadata={{ destination: "/" }}>
              {copy.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
