'use client';

import { BookDemoButton } from '@/components/ui/BookDemoButton';

import { useState } from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { GuideSearch, guideLabels, matchTerms } from '../resources/GuideSearch';
import type { BlogCategory, BlogPost } from '@/content/blog/types';
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";
import { getLocalizedPathname, persistWebsiteLocalePreference, type RequiredEnglishLocalizedRecord } from '@/lib/i18n';
import { PageCTA } from "@/components/ui/PageAnimations";
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_blog_page'
import supportPageOpenings from '@/content/support-page-openings.json';

type BlogPageCopy = {
  badge: string;
  title: string;
  description: string;
  all: string;
  categories: Record<BlogCategory, string>;
  readMore: string;
  noArticlesTitle: string;
  noArticlesDescription: string;
  browseEnglish: string;
  stayInTheLoop: string;
  ctaDescription: string;
  bookDemo: string;
  contactUs: string;
};

const localizedBlogPageCopy: RequiredEnglishLocalizedRecord<BlogPageCopy> = {
  en: {
    badge: 'Blog',
    title: 'Decision Intelligence Insights',
    description: 'Expert perspectives on restaurant analytics, AI-powered operations, and the future of hospitality technology.',
    all: 'All',
    categories: {
      Product: 'Product',
      'Industry Insights': 'Industry Insights',
      Playbooks: 'Playbooks',
      'Data & AI': 'Data & AI',
      Benchmarks: 'Benchmarks',
      Research: 'Research',
    },
    readMore: 'Read More →',
    noArticlesTitle: 'No translated articles yet',
    noArticlesDescription: 'We are still localizing the blog library for this language. You can browse the English blog in the meantime.',
    browseEnglish: 'Browse English Articles',
    stayInTheLoop: 'Bring a question from your operation.',
    ctaDescription: 'Explore it with our team using your own data or a sample operation.',
    bookDemo: 'Book a Demo',
    contactUs: 'Contact Us',
  },
  ar: {
    badge: 'المدونة',
    title: 'رؤى ذكاء القرار',
    description: 'وجهات نظر متخصصة حول تحليلات المطاعم والعمليات المدعومة بالذكاء الاصطناعي ومستقبل تكنولوجيا الضيافة.',
    all: 'الكل',
    categories: {
      Product: 'المنتج',
      'Industry Insights': 'رؤى القطاع',
      Playbooks: 'أدلة التشغيل',
      'Data & AI': 'البيانات والذكاء الاصطناعي',
      Benchmarks: 'المعايير',
      Research: 'البحث',
    },
    readMore: 'اقرأ المزيد ←',
    noArticlesTitle: 'لا توجد مقالات مترجمة بعد',
    noArticlesDescription: 'ما زلنا نترجم مكتبة المدونة لهذه اللغة. يمكنك تصفح المدونة الإنجليزية في الوقت الحالي.',
    browseEnglish: 'تصفح المقالات الإنجليزية',
    stayInTheLoop: 'ابق على اطلاع',
    ctaDescription: 'احصل على أحدث الرؤى حول تحليلات المطاعم وذكاء القرار.',
    bookDemo: 'احجز عرضًا',
    contactUs: 'تواصل معنا',
  },
  fr: {
    badge: 'Blog',
    title: 'Analyses en intelligence décisionnelle',
    description: 'Points de vue d’experts sur l’analyse des restaurants, les opérations pilotées par l’IA et l’avenir de la technologie hôtelière.',
    all: 'Tous',
    categories: {
      Product: 'Produit',
      'Industry Insights': 'Analyses sectorielles',
      Playbooks: 'Playbooks',
      'Data & AI': 'Données et IA',
      Benchmarks: 'Benchmarks',
      Research: 'Recherche',
    },
    readMore: 'Lire la suite →',
    noArticlesTitle: 'Aucun article traduit pour le moment',
    noArticlesDescription: "Nous continuons de localiser la bibliothèque du blog pour cette langue. Vous pouvez consulter le blog anglais en attendant.",
    browseEnglish: 'Voir les articles en anglais',
    stayInTheLoop: 'Restez informé',
    ctaDescription: 'Recevez les dernières analyses sur l’analytics des restaurants et l’intelligence décisionnelle.',
    bookDemo: 'Réserver une démo',
    contactUs: 'Nous contacter',
  },
  es: {
    badge: 'Blog',
    title: 'Perspectivas de inteligencia de decisión',
    description: 'Perspectivas expertas sobre analítica de restaurantes, operaciones impulsadas por IA y el futuro de la tecnología para hostelería.',
    all: 'Todos',
    categories: {
      Product: 'Producto',
      'Industry Insights': 'Perspectivas del sector',
      Playbooks: 'Playbooks',
      'Data & AI': 'Datos e IA',
      Benchmarks: 'Benchmarks',
      Research: 'Investigación',
    },
    readMore: 'Leer más →',
    noArticlesTitle: 'Todavía no hay artículos traducidos',
    noArticlesDescription: 'Seguimos localizando la biblioteca del blog para este idioma. Mientras tanto, puedes consultar el blog en inglés.',
    browseEnglish: 'Ver artículos en inglés',
    stayInTheLoop: 'Mantente al tanto',
    ctaDescription: 'Recibe las últimas ideas sobre analítica de restaurantes e inteligencia de decisión.',
    bookDemo: 'Reservar una demo',
    contactUs: 'Contáctanos',
  },
};

type Article = Pick<BlogPost, 'slug' | 'title' | 'category' | 'date' | 'summary' | 'tags' | 'readTime'>;

export function BlogIndex({ localizedPosts }: { localizedPosts: Article[] }) {
  const { locale } = useWebsiteI18n();
  const opening = supportPageOpenings[locale as keyof typeof supportPageOpenings].blog;
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const labels = guideLabels(locale);
  const copy = localizedBlogPageCopy[locale as keyof typeof localizedBlogPageCopy] ?? getGeneratedLocalCopy(localizedBlogPageCopy, generatedLocalCopy.localizedBlogPageCopy, locale) ?? localizedBlogPageCopy.en;
  const blogHref = (slug: string) => getLocalizedPathname(`/blog/${slug}`, locale);
  const englishBlogHref = getLocalizedPathname('/blog', 'en');
  const demoHref = getLocalizedPathname('/demo', locale);
  const contactHref = getLocalizedPathname('/contact', locale);

  const categories: Array<BlogCategory | 'All'> = [
    'All',
    'Product',
    'Industry Insights',
    'Playbooks',
    'Data & AI',
    'Benchmarks',
    'Research'
  ];

  const current = params.get('category');
  const selected = categories.find(category => category === current) ?? 'All';
  const select = (category: BlogCategory | 'All', term: string) => {
    setQuery(term);
    const url = new URL(window.location.href);
    if (category === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (!term.trim()) url.searchParams.delete('q');
    else url.searchParams.set('q', term);
    window.history.replaceState(null, '', url.href);
  };
  const matches = matchTerms(query, locale);
  const filteredPosts = localizedPosts.filter(post =>
    (selected === 'All' || selected === post.category) &&
    matches(post.title, post.summary, copy.categories[post.category], ...(post.tags ?? []))
  );
  const articleForms: Partial<Record<Intl.LDMLPluralRule, string>> = opening.articleCount;
  const articleCount = (count: number) => (articleForms[new Intl.PluralRules(locale).select(count)] ?? articleForms.other!)
    .replace('{count}', new Intl.NumberFormat(locale).format(count));
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <div className="search-brand-page min-h-screen bg-[var(--navy-deep)]">
      <header className="brand-editorial-wash px-5 pb-10 pt-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-5">{copy.badge}</p>
          <h1 className="max-w-5xl font-display text-[clamp(2.4rem,5.2vw,5.3rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text-display)]">{opening.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-supporting)]">{opening.description}</p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 xl:px-0" aria-label={copy.badge}>
        {localizedPosts.length > 0 && <>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-md">
              <GuideSearch value={query} onChange={term => select(selected, term)} scope={copy.badge} locale={locale} />
            </div>
            <p role="status" className="text-sm font-medium text-[var(--text-supporting)]">{articleCount(filteredPosts.length)}</p>
          </div>
          <div className="mt-5 mb-4 flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7">
            {categories.map(category => (
              <button key={category} type="button" aria-pressed={selected === category}
                onClick={() => select(category, query)}
                className="min-h-11 border-b-2 border-transparent text-start text-sm font-medium text-[var(--text-supporting)] hover:text-[var(--text-primary)] aria-pressed:border-[var(--accent-warm)] aria-pressed:text-[var(--text-primary)]">
                {category === 'All' ? copy.all : copy.categories[category]}
              </button>
            ))}
          </div>
        </>}
        {filteredPosts.length > 0 ? (
          <ol className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
            {filteredPosts.map(post => (
              <li key={post.slug}>
                <Link href={blogHref(post.slug)} prefetch={false}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 py-7 sm:py-9 lg:grid-cols-[12rem_minmax(0,1fr)_auto] lg:gap-x-10">
                  <div className="col-span-full flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-[var(--text-supporting)] lg:col-span-1 lg:flex-col lg:pt-1">
                    <span className="font-semibold text-[var(--text-warm)]">{copy.categories[post.category]}</span>
                    <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                    {locale === 'en' && <span>{post.readTime}</span>}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-[clamp(1.4rem,2.1vw,2rem)] leading-tight text-[var(--text-display)] transition-colors group-hover:text-[var(--text-warm)]">{post.title}</h2>
                    <p className="mt-3 line-clamp-3 max-w-[74ch] leading-relaxed text-[var(--text-supporting)]">{post.summary}</p>
                  </div>
                  <ArrowRight size={22} aria-hidden className="mt-1 text-[var(--text-warm)] transition-transform motion-safe:group-hover:translate-x-1 rtl:rotate-180 rtl:motion-safe:group-hover:-translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
        ) : localizedPosts.length ? (
          <div className="py-16 text-center">
            <h2 className="mb-5 text-2xl">{labels.noResults}</h2>
            <Button variant="outline-light" onClick={() => select('All', '')}>{labels.clear}</Button>
          </div>
        ) : (
          <div className="py-14 text-center">
            <h2 className="mb-3 text-2xl font-semibold">{copy.noArticlesTitle}</h2>
            <p className="mb-6 text-[var(--text-supporting)]">{copy.noArticlesDescription}</p>
            <a href={englishBlogHref} className="inline-flex items-center font-semibold underline underline-offset-4"
              onClick={() => persistWebsiteLocalePreference('en')}>
              {copy.browseEnglish}
            </a>
          </div>
        )}
      </section>
      <PageCTA title={copy.stayInTheLoop} description={copy.ctaDescription}>
        <BookDemoButton variant="cta" size="lg" href={demoHref} />
        <Button variant="outline-ink" size="lg" href={contactHref}>{copy.contactUs}</Button>
      </PageCTA>
    </div>
  );
}
