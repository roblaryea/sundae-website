import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Geist_Mono } from "next/font/google";
import { cookies, headers } from "next/headers";
import { PrivacyAwareAnalytics } from "@/components/PrivacyAwareAnalytics";
import { BotIdClient } from "botid/client";
import "./globals.css";
import "../styles/restaurant.css";
import { WebsiteChrome } from "@/components/WebsiteChrome";
import { PostHogProvider } from "@/components/PostHogProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { ThemeProvider, ThemeScript } from "@/components/ui/ThemeProvider";
import {
  WEBSITE_PUBLIC_PATH_HEADER,
  WEBSITE_LOCALE_HEADER,
  buildWebsiteAlternateUrls,
  getWebsiteMessages,
  getLocalizedPathname,
  normalizeWebsitePathname,
  parseWebsiteLocaleFromPathname,
  resolveWebsiteLocale,
  normalizeWebsiteLocale,
  type WebsiteMessages,
  websiteLocaleDirection,
} from "@/lib/i18n";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { resolvePageDescription, resolvePageTitle } from "@/lib/pageTitles";
import { isBookingUrl } from '@/lib/booking/privacy';
import { getBookingLocaleProfile, normalizeBookingLocale } from '@/lib/booking/locales';
import { isProfileCardPath } from '@/lib/profileHandles';
import { cardLocaleDirection, normalizeCardLocale } from '@/lib/profileCardLocale';

// Display - warm, optical serif for headlines & key numbers (the human, premium voice).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  // Expose Fraunces' character axes so the logotype can force the warm display
  // cut (high opsz) + soft, wonky letterforms even at small navbar sizes -
  // otherwise automatic optical sizing falls back to the plain "text" cut and
  // the wordmark reads bland / generic-serif.
  axes: ["opsz", "SOFT", "WONK"],
});

// Body / UI - friendly, legible grotesk; the default sans (replaces Geist).
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// Mono - retained for tabular / data labels.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const locale = resolveWebsiteLocale(cookieStore);
  const messages = getWebsiteMessages(locale) as WebsiteMessages;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sundae.io';
  const publicPath = headerStore.get(WEBSITE_PUBLIC_PATH_HEADER) || '/';
  const { pathname: canonicalPath } = parseWebsiteLocaleFromPathname(publicPath);
  const normalizedPath = normalizeWebsitePathname(canonicalPath);
  const localizedCanonicalPath = getLocalizedPathname(normalizedPath, locale);
  const alternates = buildWebsiteAlternateUrls(canonicalPath, baseUrl);
  // Route-specific default title for pages that don't ship their own metadata
  // title (fixes ~36 routes that otherwise share the generic root title). A page
  // that DOES export its own title still overrides this via Next.js metadata
  // merging; the template applies only to those child titles, not to this default.
  const routeTitle = resolvePageTitle(normalizedPath, locale);
  const routeDescription = resolvePageDescription(normalizedPath, locale);
  const metadataDescription = routeDescription ?? messages.metadata.description;
  const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: routeTitle ?? messages.metadata.title,
      template: "%s | Sundae",
    },
    description: metadataDescription,
    alternates: {
      canonical: localizedCanonicalPath,
      languages: alternates.languages,
    },
    keywords: [
      "restaurant profit recovery",
      "food-service decision intelligence",
      "multi-location restaurant software",
      "restaurant margin management",
      "restaurant AI",
      "controllable profit loss",
      "restaurant operations intelligence",
    ],
    authors: [{ name: "Sundae Team" }],
    creator: "Sundae",
    publisher: "Sundae",
    verification: bingSiteVerification
      ? { other: { 'msvalidate.01': bingSiteVerification } }
      : undefined,
    icons: {
      icon: [
        { url: "/brand/icons/mark-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/brand/icons/mark-180.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Sundae",
    },
    openGraph: {
      type: "website",
      siteName: "Sundae",
      title: routeTitle ?? messages.metadata.title,
      description: metadataDescription,
      url: new URL(localizedCanonicalPath, baseUrl).toString(),
      images: [
        {
          url: "/logos/og-operations.png",
          width: 1200,
          height: 630,
          alt: messages.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: routeTitle ?? messages.metadata.title,
      description: metadataDescription,
      images: ["/logos/og-operations.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateViewport() {
  return {
    themeColor: "#15110D",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const bookingRoute = isBookingUrl(headerStore.get(WEBSITE_PUBLIC_PATH_HEADER) || '/');
  const bookingLocale = bookingRoute ? normalizeBookingLocale(headerStore.get(WEBSITE_LOCALE_HEADER)) : null;
  // Profile cards are served in 25 languages. The proxy decides which one and passes it in the
  // locale header; the page language and direction follow it, while the website's own language
  // cookie is left alone.
  const cardRoute = isProfileCardPath(headerStore.get(WEBSITE_PUBLIC_PATH_HEADER) || '/');
  const cardLocale = cardRoute ? normalizeCardLocale(headerStore.get(WEBSITE_LOCALE_HEADER)) : null;
  const locale = cardLocale ? normalizeWebsiteLocale(cardLocale) : resolveWebsiteLocale(cookieStore);
  const messages = getWebsiteMessages(locale) as WebsiteMessages;
  const dir = websiteLocaleDirection[locale];
  // Read the consent decision server-side so the banner is suppressed in the
  // SSR HTML for returning visitors - no post-hydration flash of a banner they
  // already dismissed. (localStorage is client-only; a mirrored cookie is the
  // only consent signal the server can see.)
  const consentCookie = cookieStore.get("sundae_cookie_consent")?.value;
  const initialConsent =
    consentCookie === "accepted" || consentCookie === "declined" ? consentCookie : null;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sundae.io";
  const organizationId = new URL("/#organization", baseUrl).toString();
  const websiteId = new URL("/#website", baseUrl).toString();
  const softwareId = new URL("/product#software", baseUrl).toString();
  const coreSoftwareId = new URL("/core#software", baseUrl).toString();
  const coreCapabilityPaths = ['/product/pulse', '/product/foresight', '/product/benchmarking', '/product/watchtower', '/product/insights', '/product/cross-intelligence', '/product/recovery', '/product/intelligence'];
  const productEntities = [
    {
      id: "/core#software",
      name: "Sundae Core",
      subcategory: "Hospitality performance and decision intelligence",
      path: "/core",
      description:
        "Connected operating performance, evidence, decisions, accountable actions and measured outcomes across hospitality and food-service locations. Capabilities depend on the selected package and eligible extensions.",
    },
    {
      id: "/product/pulse#software",
      name: "Sundae Pulse",
      subcategory: "Real-time restaurant operations intelligence",
      path: "/product/pulse",
      description:
        "Real-time restaurant operations intelligence for shift exceptions, prioritized action, operational coaching, and action tracking.",
    },
    {
      id: "/product/foresight#software",
      name: "Sundae Foresight",
      subcategory: "Restaurant demand forecasting and scenario planning",
      path: "/product/foresight",
      description:
        "Predictive restaurant forecasting and scenario planning across demand, sales, labor, cost, and operating decisions.",
    },
    {
      id: "/product/benchmarking#software",
      name: "Sundae Benchmarking",
      subcategory: "Restaurant benchmarking",
      path: "/product/benchmarking",
      description:
        "Anonymized peer context and location comparison across restaurant revenue, labor, food cost, occupancy, average check, and RevPASH metrics.",
    },
    {
      id: "/product/watchtower#software",
      name: "Sundae Watchtower",
      subcategory: "Restaurant competitor and market intelligence",
      path: "/product/watchtower",
      description:
        "External restaurant intelligence covering named competitors, local events, weather, and market trends.",
    },
    {
      id: "/product/insights#software",
      name: "Sundae Insights",
      subcategory: "Restaurant analytics",
      path: "/product/insights",
      description:
        "Cross-domain restaurant analytics across revenue, labor, inventory, purchasing, marketing, reservations, delivery, guests, and profit.",
    },
    {
      id: "/product/cross-intelligence#software",
      name: "Sundae Cross-Intelligence",
      subcategory: "Cross-domain restaurant intelligence",
      path: "/product/cross-intelligence",
      description:
        "Connected analysis of relationships between restaurant operating signals that are normally reviewed in isolation.",
    },
    {
      id: "/product/recovery#software",
      name: "Sundae Profit Recovery",
      subcategory: "Closed-loop restaurant profit recovery",
      path: "/product/recovery",
      description:
        "A governed detect, decide, execute, measure, and learn workflow for preventable profit loss.",
    },
    {
      id: "/product/intelligence#software",
      name: "Ask Sundae",
      subcategory: "Conversational restaurant intelligence",
      path: "/product/intelligence",
      description:
        "Natural-language questions and evidence-based answers across connected restaurant operating data.",
    },
    {
      id: "/crew#software",
      name: "Sundae Crew",
      subcategory: "Hospitality workforce operations",
      path: "/crew",
      description:
        "Workforce and daily operations for restaurant and hospitality scheduling, attendance, tasks, handovers, HR records, payroll calculation and review, tip workflows, self-service and workforce intelligence.",
    },
  ].map((product) => ({
    "@type": "SoftwareApplication",
    "@id": new URL(product.id, baseUrl).toString(),
    name: product.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: product.subcategory,
    operatingSystem: "Web",
    url: new URL(product.path, baseUrl).toString(),
    description: product.description,
    provider: { "@id": organizationId },
    isPartOf: { "@id": product.path === '/core' || product.path === '/crew' ? softwareId : coreSoftwareId },
    ...(product.path === '/core' ? { hasPart: coreCapabilityPaths.map(path => ({ '@id': new URL(`${path}#software`, baseUrl).toString() })) } : {}),
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Food-service and hospitality operators",
    },
  }));
  const globalJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Sundae",
        url: new URL("/", baseUrl).toString(),
        logo: new URL("/brand/icons/mark-512.png", baseUrl).toString(),
        description:
          "Sundae provides operations management and decision intelligence for multi-location hospitality and food-service groups.",
        sameAs: [
          "https://www.linkedin.com/company/sundae-io",
          "https://x.com/sundae_io",
          "https://www.youtube.com/@Sundae_io",
          "https://www.exploretech.io/en/vendor/sundae",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Sundae",
        url: new URL("/", baseUrl).toString(),
        publisher: { "@id": organizationId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: "Sundae",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Hospitality and food-service operations management and decision intelligence",
        operatingSystem: "Web",
        url: new URL("/product", baseUrl).toString(),
        description:
          "Sundae connects workforce, daily operating workflows and operating data to accountable action, decision support and measured outcomes across hospitality and food-service locations.",
        provider: { "@id": organizationId },
        hasPart: productEntities.filter(product => product.name === 'Sundae Core' || product.name === 'Sundae Crew').map((product) => ({ "@id": product["@id"] })),
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Multi-location food-service operators",
        },
      },
      ...productEntities,
    ],
  };

  return (
    <html lang={bookingLocale || cardLocale || locale} dir={bookingLocale ? getBookingLocaleProfile(bookingLocale).dir : cardLocale ? cardLocaleDirection(cardLocale) : dir} className={`${fraunces.variable} ${hankenGrotesk.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        {/* Vercel BotID - instruments the expensive AI diagnostic endpoint so
            bots/crawlers are classified client-side and rejected server-side
            (see src/app/api/diagnostic/route.ts) before any paid model call. */}
        <BotIdClient protect={[{ path: "/api/diagnostic", method: "POST" }]} />
      </head>

      <body className="relative antialiased overflow-x-hidden bg-[var(--navy-deep)] text-[var(--text-primary)] transition-colors duration-300">
        <script
          id="sundae-global-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {!bookingRoute && !cardRoute && <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#FF5C4D] focus:text-white focus:rounded-lg focus:outline-none"
        >
          {messages.layout.skipToContent}
        </a>}
        <PostHogProvider>
          <LocaleProvider initialLocale={locale}>
            <ThemeProvider>
              <CookieConsent initialConsent={initialConsent} cardLocale={cardLocale} />
              <WebsiteChrome>{children}</WebsiteChrome>
              <PrivacyAwareAnalytics />
            </ThemeProvider>
          </LocaleProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
