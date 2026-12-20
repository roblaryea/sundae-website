import styles from "@/styles/company.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { ArrowUpRight } from "lucide-react";
import { LeadCaptureSurface } from "@/components/marketing/LeadCaptureSurface";
import { PRICING_URL } from "@/lib/links";
import { getLocalizedPathname, getWebsiteMessages, resolveWebsiteLocale, type WebsiteLocale } from "@/lib/i18n";
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_contact_page'

const contactCopy = {
  en: {
    metadataTitle: "Contact Us",
    metadataDescription: "Get in touch with the Sundae team. Whether you're a multi-unit operator, franchise owner, or hospitality group, we'd love to hear about your data challenges.",
    badge: "Get in Touch",
    title: "Talk to our team",
    description: "Tell us what you’d like Sundae to help with at your restaurants. We’ll connect you with the right person.",
    formTitle: "Send us a message",
    ctaLabel: "Send Message",
    defaultMessage: "I'd like to get in touch about...",
    infoTitle: "Get in touch",
    infoDescription: "Multi-unit operators, franchise owners, hospitality groups - we work with teams who want to see what their data is actually telling them.",
    emailLabel: "Email",
    officesLabel: "Offices",
    responseLabel: "Response Time",
    responseNote: "Within 2 hours during business hours",
    hours: "Monday - Friday, 9 AM - 6 PM EST",
    quickLinksTitle: "Quick Links",
    links: ["Book a Demo", "View Pricing", "Explore Products", "About Sundae"],
    ctaTitle: "Ready to See What You're Missing?",
    ctaDescription: "Book a 30-minute demo with your own data. No slides, no sales pressure.",
    ctaPrimary: "Book a Demo",
    ctaSecondary: "Explore Products",
  },
  ar: {
    metadataTitle: "اتصل بنا",
    metadataDescription: "تواصل مع فريق Sundae. سواء كنت مشغلًا متعدد الفروع أو مالك امتياز أو مجموعة ضيافة، يسعدنا سماع تحديات البيانات لديك.",
    badge: "تواصل معنا",
    title: "لنتحدث",
    description: "سواء كنت تستكشف Sundae لأول مرة أو مستعدًا للتوسع، يسعدنا سماعك.",
    formTitle: "أرسل لنا رسالة",
    ctaLabel: "إرسال الرسالة",
    defaultMessage: "أرغب في التواصل بخصوص...",
    infoTitle: "تواصل معنا",
    infoDescription: "المشغلون متعددو الفروع وأصحاب الامتياز ومجموعات الضيافة - نحن نعمل مع فرق تريد أن ترى ما تقوله بياناتها فعلًا.",
    emailLabel: "البريد الإلكتروني",
    officesLabel: "المكاتب",
    responseLabel: "زمن الاستجابة",
    responseNote: "خلال ساعتين في ساعات العمل",
    hours: "من الاثنين إلى الجمعة، 9 صباحًا - 6 مساءً بتوقيت EST",
    quickLinksTitle: "روابط سريعة",
    links: ["احجز عرضًا", "عرض الأسعار", "استعرض المنتجات", "حول Sundae"],
    ctaTitle: "هل أنت مستعد لرؤية ما فاتك؟",
    ctaDescription: "احجز عرضًا لمدة 30 دقيقة باستخدام بياناتك. بلا شرائح ولا ضغط مبيعات.",
    ctaPrimary: "احجز عرضًا",
    ctaSecondary: "استعرض المنتجات",
  },
  fr: {
    metadataTitle: "Nous contacter",
    metadataDescription: "Contactez l'équipe Sundae. Que vous soyez opérateur multi-sites, franchisé ou groupe hospitality, nous serions ravis d'entendre vos défis data.",
    badge: "Entrer en contact",
    title: "Parlons-en",
    description: "Que vous découvriez Sundae ou que vous soyez prêt à passer à l'échelle, nous serions ravis d'échanger.",
    formTitle: "Envoyez-nous un message",
    ctaLabel: "Envoyer le message",
    defaultMessage: "Je souhaite vous contacter à propos de...",
    infoTitle: "Contactez-nous",
    infoDescription: "Opérateurs multi-sites, franchisés, groupes hospitality - nous travaillons avec des équipes qui veulent comprendre ce que leurs données disent vraiment.",
    emailLabel: "E-mail",
    officesLabel: "Bureaux",
    responseLabel: "Délai de réponse",
    responseNote: "Sous 2 heures pendant les heures ouvrées",
    hours: "Du lundi au vendredi, 9h - 18h EST",
    quickLinksTitle: "Liens rapides",
    links: ["Réserver une demo", "Voir les tarifs", "Explorer les produits", "À propos de Sundae"],
    ctaTitle: "Prêt à voir ce qui vous échappe ?",
    ctaDescription: "Réservez une demo de 30 minutes pour parcourir vos données avec notre équipe et voir si Sundae vous serait utile.",
    ctaPrimary: "Réserver une demo",
    ctaSecondary: "Explorer les produits",
  },
  es: {
    metadataTitle: "Contáctanos",
    metadataDescription: "Ponte en contacto con el equipo de Sundae. Tanto si eres operador multi-local, franquiciado o grupo de hospitalidad, nos encantaría escuchar tus retos de datos.",
    badge: "Ponte en contacto",
    title: "Hablemos",
    description: "Tanto si estás descubriendo Sundae por primera vez como si ya estás listo para escalar, nos encantaría saber de ti.",
    formTitle: "Envíanos un mensaje",
    ctaLabel: "Enviar mensaje",
    defaultMessage: "Me gustaría ponerme en contacto sobre...",
    infoTitle: "Ponte en contacto",
    infoDescription: "Operadores multi-local, franquiciados y grupos de hospitalidad - trabajamos con equipos que quieren ver lo que sus datos realmente dicen.",
    emailLabel: "Correo electrónico",
    officesLabel: "Oficinas",
    responseLabel: "Tiempo de respuesta",
    responseNote: "Dentro de 2 horas en horario laboral",
    hours: "Lunes - viernes, 9 AM - 6 PM EST",
    quickLinksTitle: "Enlaces rápidos",
    links: ["Reservar una demo", "Ver precios", "Explorar productos", "Acerca de Sundae"],
    ctaTitle: "¿Listo para ver lo que te estás perdiendo?",
    ctaDescription: "Reserva una demo de 30 minutos para revisar tus datos con nuestro equipo y ver si Sundae puede ayudarte de verdad.",
    ctaPrimary: "Reservar una demo",
    ctaSecondary: "Explorar productos",
  },
} as const;

function getContactCopy(locale: WebsiteLocale) {
  return contactCopy[locale as keyof typeof contactCopy] ?? getGeneratedLocalCopy(contactCopy, generatedLocalCopy.contactCopy, locale) ?? contactCopy.en;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = resolveWebsiteLocale(await cookies());
  const copy = getContactCopy(locale);
  return { title: copy.metadataTitle, description: copy.metadataDescription };
}

export default async function ContactPage() {
  const locale = resolveWebsiteLocale(await cookies());
  const copy = getContactCopy(locale);
  // Guided booking suggests the visitor's country; Vercel sets this per request.
  const ipCountry = (await headers()).get("x-vercel-ip-country");

  const messages = getWebsiteMessages(locale);
  const local = (path: string) => getLocalizedPathname(path, locale);

  return (
    <div className={styles.page}>
      <div className={styles.access}>
        <div>
          <header>
            <p className="eyebrow">{copy.badge}</p>
            <h1 className="font-display">{copy.title}</h1>
            <p>{copy.description}</p>
          </header>
          <nav className={styles.links} aria-label={copy.quickLinksTitle}>
            <a href="#message">{copy.formTitle}<span aria-hidden>↓</span></a>
            <Link href={local("/demo")}>{messages.navbar.bookDemo}<ArrowUpRight aria-hidden size={17} className="rtl:-scale-x-100" /></Link>
            <a href={PRICING_URL}>{copy.links[1]}<ArrowUpRight aria-hidden size={17} className="rtl:-scale-x-100" /></a>
          </nav>
          <dl className={`${styles.ruleList} mt-6`}>
            <div>
              <dt>{messages.pages.signIn.footerSupport}</dt>
              <dd><a dir="ltr" href="mailto:support@sundaetechnologies.com">support@sundaetechnologies.com</a></dd>
            </div>
            <div>
              <dt>{copy.emailLabel}</dt>
              <dd><a dir="ltr" href="mailto:info@sundaetechnologies.com">info@sundaetechnologies.com</a></dd>
              <dd className="text-sm text-[var(--text-supporting)]">{copy.responseNote}<br />{copy.hours}</dd>
            </div>
            <div>
              <dt>{copy.officesLabel}</dt>
              <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                <bdi>Dubai Internet City, UAE</bdi><bdi>Amsterdam, Netherlands</bdi>
              </dd>
            </div>
          </dl>
        </div>
        <section id="message" className="min-w-0" aria-labelledby="form-title">
          <h2 id="form-title" className="section-h3 mb-5">{copy.formTitle}</h2>
          <LeadCaptureSurface
            surface="contact"
            mode="contact"
            ctaLabel={copy.ctaLabel}
            defaultMessage={copy.defaultMessage}
            suggestedCountryIso={ipCountry}
          />
        </section>
      </div>
    </div>
  );
}
