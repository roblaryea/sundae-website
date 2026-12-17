import { cookies } from 'next/headers';
import { resolveWebsiteLocale } from '@/lib/i18n';
import { getLocalizedBlogPosts } from '@/lib/blogTranslations';
import { BlogIndex } from './BlogIndex';

export default async function BlogPage() {
  const locale = resolveWebsiteLocale(await cookies());
  // Only the selected locale's index travels to the browser. Article bodies stay on the server.
  const posts = getLocalizedBlogPosts(locale).map(({ slug, title, summary, date, category, tags, readTime }) =>
    ({ slug, title, summary, date, category, tags, readTime })
  );
  return <BlogIndex localizedPosts={posts} />;
}
