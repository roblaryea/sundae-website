import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sundae.io').replace(/\/+$/, '')

  return {
    rules: {
      userAgent: '*',
      // Public catalogue cited in llms.txt. Keep all other API paths excluded.
      allow: ['/', '/api/pricing/catalog$'],
      disallow: ['/api/', '/sign-in/', '/signin/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
