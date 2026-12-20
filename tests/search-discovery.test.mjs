import assert from 'node:assert/strict'
import { execFile, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import test from 'node:test'
import { getLegacyMarketingDestination } from '../src/lib/legacyMarketingRedirects.ts'

const root = process.cwd()
const indexNowKey = '408c48955561055aa412e31d996a7526'

async function runHealthFixture(drift = false) {
  const excluded = new Set([
    '/get-started', '/sign-in', '/diagnostic/report', '/book', '/book/manage', '/book/request',
    '/tiktok-review', '/preview/light', '/preview/elevated', '/preview/redesign', '/preview/v2/home',
  ])
  const server = createServer((request, response) => {
    const pathname = new URL(request.url, 'http://fixture.local').pathname
    let noindex = excluded.has(pathname)
    if (drift && ['/core', '/tiktok-review'].includes(pathname)) noindex = !noindex
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    response.end(`<html><head><title>${pathname} fixture</title><meta name="description" content="An operator page fixture"><meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}"><link rel="canonical" href="https://www.sundae.io${pathname}"><script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script></head><body><h1>${pathname} fixture</h1></body></html>`)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const { port } = server.address()
    return await new Promise(resolve => execFile(process.execPath, ['scripts/check-search-entry-pages.mjs'], {
      cwd: root,
      env: { ...process.env, SEARCH_HEALTH_SITE_URL: `http://127.0.0.1:${port}` },
      timeout: 20_000,
    }, (error, stdout, stderr) => resolve({ code: error?.code ?? 0, report: JSON.parse(stdout), stderr })))
  } finally {
    await new Promise(resolve => server.close(resolve))
  }
}

test('live health checks preserve discoverable buyer pages and available excluded utility pages', async () => {
  const result = await runHealthFixture()
  assert.equal(result.code, 0)
  assert.deepEqual(result.report.failures, [])
  for (const pathname of ['/product', '/core', '/crew', '/results', '/getting-started', '/resources/product-walkthroughs']) {
    assert.ok(result.report.pages.some(page => page.path === pathname), pathname)
  }
  for (const pathname of ['/get-started', '/tiktok-review', '/book/manage', '/preview/light']) {
    assert.ok(result.report.excludedPages.some(page => page.path === pathname && page.status === 200), pathname)
  }
})

test('live health checks fail when a buyer page is hidden or a review screen becomes indexable', async () => {
  const result = await runHealthFixture(true)
  assert.equal(result.code, 1)
  assert.equal(result.report.failures.length, 2)
  assert.ok(result.report.failures.some(failure => failure.startsWith('/core:') && failure.includes('restricts indexing')))
  assert.ok(result.report.failures.some(failure => failure.startsWith('/tiktok-review:') && failure.includes('noindex')))
})

test('retired marketing aliases resolve to explicit successors without swallowing unknown URLs', () => {
  assert.equal(getLegacyMarketingDestination('/report'), '/product/benchmarking')
  assert.equal(getLegacyMarketingDestination('/report/'), '/product/benchmarking')
  assert.equal(getLegacyMarketingDestination('/insights'), '/product/insights')
  assert.equal(getLegacyMarketingDestination('/intelligence'), '/product/intelligence')
  assert.equal(getLegacyMarketingDestination('/benchmarking'), '/product/benchmarking')
  assert.equal(getLegacyMarketingDestination('/report-vs-core'), '/product')
  assert.equal(getLegacyMarketingDestination('/product/sundae-report'), '/product/benchmarking')
  for (const path of ['/platform', '/report/missing', '/product/insights', '/$', '/&', '/book/manage']) {
    assert.equal(getLegacyMarketingDestination(path), null, path)
  }
})

test('IndexNow key is publicly verifiable and priority submission stays on the canonical host', () => {
  const keyFile = fs.readFileSync(path.join(root, `public/${indexNowKey}.txt`), 'utf8').trim()
  assert.equal(keyFile, indexNowKey)

  const output = execFileSync(
    process.execPath,
    ['scripts/submit-indexnow.mjs', '--dry-run'],
    { cwd: root, encoding: 'utf8' },
  )
  const report = JSON.parse(output)
  const submittedUrls = new Set(report.urls)

  assert.equal(report.host, 'www.sundae.io')
  assert.equal(report.keyLocation, `https://www.sundae.io/${indexNowKey}.txt`)
  assert.equal(submittedUrls.has('https://www.sundae.io/product/recovery'), true)
  assert.equal(submittedUrls.has('https://www.sundae.io/blog/restaurant-benchmarking-methodology'), true)
  assert.equal(submittedUrls.has('https://www.sundae.io/blog/restaurant-demand-forecasting-guide'), true)
  assert.equal(submittedUrls.has('https://www.sundae.io/blog/real-time-restaurant-operations-guide'), true)
  assert.equal(submittedUrls.has('https://www.sundae.io/blog/restaurant-competitor-intelligence-guide'), true)
  assert.ok(report.urls.every((value) => new URL(value).host === 'www.sundae.io'))
})

test('authority guides support distinct product intents and bidirectional internal links', () => {
  const source = fs.readFileSync(path.join(root, 'src/content/blog/en.ts'), 'utf8')
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8')
  const routes = [
    ['restaurant-demand-forecasting-guide', 'foresight'],
    ['real-time-restaurant-operations-guide', 'pulse'],
    ['restaurant-competitor-intelligence-guide', 'watchtower'],
  ]

  for (const [slug, product] of routes) {
    assert.match(source, new RegExp(`slug: "${slug}"`))
    assert.match(source, new RegExp(`\\]\\(\\/product\\/${product}\\)`))
    assert.match(llms, new RegExp(`https:\\/\\/www\\.sundae\\.io\\/blog\\/${slug}`))

    const productPage = fs.readFileSync(
      path.join(root, `src/app/product/${product}/page.tsx`),
      'utf8',
    )
    assert.match(productPage, new RegExp(`href="\\/blog\\/${slug}"`))
    assert.match(productPage, /locale === 'en'/)
  }
})

test('blog copy QA scans the source catalogue rather than its re-export shim', () => {
  const qa = fs.readFileSync(path.join(root, 'scripts/qa-blog-copy.mjs'), 'utf8')
  assert.match(qa, /src\/content\/blog\/en\.ts/)
  assert.doesNotMatch(qa, /src\/lib\/blogData\.ts/)
})

test('search discovery workflow monitors production and notifies IndexNow', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/search-discovery.yml'), 'utf8')
  assert.match(workflow, /schedule:/)
  assert.match(workflow, /report-sitemap-inventory\.mjs/)
  assert.match(workflow, /submit-indexnow\.mjs --wait-for-key/)
})

test('benchmark methodology article links evidence to the relevant product and readiness tool', () => {
  const source = fs.readFileSync(path.join(root, 'src/content/blog/en.ts'), 'utf8')
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8')
  assert.match(source, /slug: "restaurant-benchmarking-methodology"/)
  assert.match(source, /\[free Benchmark Readiness Score\]\(\/tools\/benchmark-readiness\)/)
  assert.match(source, /\[Sundae restaurant benchmarking software\]\(\/product\/benchmarking\)/)
  assert.match(llms, /https:\/\/www\.sundae\.io\/blog\/restaurant-benchmarking-methodology/)
})

test('unsupported legacy research is withdrawn from discovery and redirected to methodology', () => {
  const evidencePolicy = fs.readFileSync(path.join(root, 'src/lib/blogEvidence.ts'), 'utf8')
  const translations = fs.readFileSync(path.join(root, 'src/lib/blogTranslations.ts'), 'utf8')
  const articlePage = fs.readFileSync(path.join(root, 'src/app/blog/[slug]/page.tsx'), 'utf8')
  const proxy = fs.readFileSync(path.join(root, 'src/proxy.ts'), 'utf8')

  for (const slug of [
    '2026-state-of-restaurant-intelligence',
    'gcc-restaurant-benchmarks-2026',
    'inside-sundae-canvas',
    'labor-benchmarks-gcc',
    'why-nexus-replaces-dashboard-suite',
  ]) {
    assert.match(evidencePolicy, new RegExp(`['"]${slug}['"]`))
  }

  assert.match(evidencePolicy, /BLOG_EVIDENCE_REVIEW_REDIRECT = '\/blog\/restaurant-benchmarking-methodology'/)
  assert.match(evidencePolicy, /\['inside-sundae-canvas', '\/core'\]/)
  assert.match(evidencePolicy, /\['why-nexus-replaces-dashboard-suite', '\/product\/intelligence'\]/)
  assert.match(translations, /filter\(\(post\) => !requiresBlogEvidenceReview\(post\.slug\)\)/)
  assert.match(articlePage, /permanentRedirect\(getLocalizedPathname\(evidenceRedirect, locale\)\)/)
  assert.match(proxy, /getBlogEvidenceReviewRedirect\(blogSlug\)/)
  assert.match(proxy, /NextResponse\.redirect\(redirectUrl, 308\)/)
})

test('localized solution routes derive metadata from their translated page copy', () => {
  const routes = [
    '',
    'cloud-kitchens',
    'finance-teams',
    'franchises',
    'hospitality-operators',
    'hr-teams',
    'marketing-teams',
    'regional-managers',
    'technology-teams',
  ]

  for (const route of routes) {
    const layoutPath = path.join(root, 'src/app/solutions', route, 'layout.tsx')
    const source = fs.readFileSync(layoutPath, 'utf8')

    assert.doesNotMatch(source, /export const metadata/)
    assert.match(source, /export async function generateMetadata/)
    assert.match(source, /resolveWebsiteLocale\(await cookies\(\)\)/)
    if (route === '') {
      // The overview uses the same reviewed audience dictionary as its visible opening.
      assert.match(source, /buildResolvedPageMetadata/)
      assert.match(source, /title: getWebsiteMessages\(locale\)\.navbar\.solutions/)
      assert.match(source, /description: getOperatorAudienceCopy\(locale\)\.solutions/)
      const audiences = JSON.parse(fs.readFileSync(path.join(root, 'src/content/operator-audiences.json'), 'utf8'))
      assert.equal(Object.keys(audiences).length, 22)
      for (const [locale, copy] of Object.entries(audiences)) {
        assert.ok(copy.solutions?.trim(), locale)
        if (locale !== 'en') assert.notEqual(copy.solutions, audiences.en.solutions, locale)
      }
    } else {
      assert.match(source, /buildSolutionPageMetadata/)
      assert.match(source, /generatedLocalCopy: generatedLocalCopy\.localizedCopy/)
    }
  }
})

test('every localized solution layout emits page-specific social metadata', () => {
  for (const route of ['c-suite-executives', 'multi-location-groups']) {
    const source = fs.readFileSync(
      path.join(root, 'src/app/solutions', route, 'layout.tsx'),
      'utf8',
    )

    assert.match(source, /buildResolvedPageMetadata/)
    assert.match(source, new RegExp(`pathname: ["']\\/solutions\\/${route}["']`))
  }
})

test('Crew workforce pages expose localized metadata and AI discovery links', () => {
  const routes = ['', 'scheduling', 'time-attendance', 'payroll', 'people', 'people-intelligence']
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8')

  for (const route of routes) {
    const layoutPath = path.join(root, 'src/app/crew', route, 'layout.tsx')
    const source = fs.readFileSync(layoutPath, 'utf8')
    const pathname = route ? `/crew/${route}` : '/crew'

    assert.match(source, route ? /buildCrewPageMetadata/ : /buildResolvedPageMetadata/)
    assert.match(source, /resolveWebsiteLocale\(await cookies\(\)\)/)
    assert.match(source, route ? /generatedLocalCopy:/ : /operatorNavigationCopy\[locale as keyof typeof operatorNavigationCopy\]\.brand/)
    assert.match(llms, new RegExp(`https:\\/\\/www\\.sundae\\.io${pathname.replaceAll('/', '\\/')}(?:\\)|:)`))
  }
})

test('AI discovery maps every decision-intelligence product and trust surface', () => {
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8')
  const routes = [
    '/core',
    '/product/pulse',
    '/product/benchmarking',
    '/product/foresight',
    '/product/watchtower',
    '/product/insights',
    '/product/cross-intelligence',
    '/product/recovery',
    '/product/intelligence',
    '/integrations',
    '/architecture',
    '/security',
    '/4d-intelligence',
  ]

  for (const route of routes) {
    assert.match(llms, new RegExp(`https:\\/\\/www\\.sundae\\.io${route.replaceAll('/', '\\/')}(?:\\)|:)`))
  }
})

test('Watchtower metadata owns restaurant competitive-intelligence intent', () => {
  const layout = fs.readFileSync(path.join(root, 'src/app/product/watchtower/layout.tsx'), 'utf8')
  assert.match(layout, /title: "Restaurant Competitive Intelligence Software \| Sundae Watchtower"/)
  assert.match(layout, /Restaurant competitive intelligence software with named competitor tracking/)
  assert.match(layout, /Track competitors, local events, and market signals/)
})

test('central metadata gives discovery routes specific descriptions and social titles', () => {
  const titles = fs.readFileSync(path.join(root, 'src/lib/pageTitles.ts'), 'utf8')
  const layout = fs.readFileSync(path.join(root, 'src/app/layout.tsx'), 'utf8')

  for (const route of [
    '/product',
    '/product/foresight',
    '/product/insights',
    '/product/benchmarking',
    '/core',
    '/4d-intelligence',
    '/architecture',
    '/modules',
    '/security',
    '/resources',
    '/docs',
  ]) {
    assert.match(titles, new RegExp(`['"]${route.replaceAll('/', '\\/')}['"]:\\s*`))
  }

  assert.match(layout, /openGraph:[\s\S]*?title: routeTitle \?\? messages\.metadata\.title/)
  assert.match(layout, /twitter:[\s\S]*?title: routeTitle \?\? messages\.metadata\.title/)
  assert.match(titles, /resolveLocalizedPageDescription\(path, locale\) \?\? englishDescription/)
})

test('Core layout preserves localized route metadata and canonical social fields', () => {
  const coreLayout = fs.readFileSync(path.join(root, 'src/app/core/layout.tsx'), 'utf8')

  assert.match(coreLayout, /resolvePageTitle\('\/core', locale\)/)
  assert.match(coreLayout, /resolvePageDescription\('\/core', locale\)/)
  assert.match(coreLayout, /buildResolvedPageMetadata\(\{/)
  assert.match(coreLayout, /pathname: '\/core'/)
})

test('structured data keeps Core and Crew as the two platform offerings', () => {
  const layout = fs.readFileSync(path.join(root, 'src/app/layout.tsx'), 'utf8')
  const start = layout.lastIndexOf('  const baseUrl =', layout.indexOf('  const softwareId ='))
  const end = layout.indexOf('\n  return (', start)
  assert.ok(start > 0 && end > start)
  // Evaluate only the deterministic JSON-LD construction, without rendering the app.
  const { globalJsonLd } = new Function('URL', 'process', `${layout.slice(start, end)}; return { globalJsonLd }`)(URL, { env: { NEXT_PUBLIC_SITE_URL: 'https://www.sundae.io' } })
  const graph = globalJsonLd['@graph']
  const platform = graph.find(item => item.name === 'Sundae' && item['@type'] === 'SoftwareApplication')
  const core = graph.find(item => item.name === 'Sundae Core')
  const crew = graph.find(item => item.name === 'Sundae Crew')
  assert.deepEqual(platform.hasPart.map(item => item['@id']).sort(), [core['@id'], crew['@id']].sort())
  assert.equal(core.isPartOf['@id'], platform['@id'])
  assert.equal(crew.isPartOf['@id'], platform['@id'])
  assert.match(crew.description, /payroll calculation and review/)
  for (const name of ['Sundae Pulse', 'Sundae Benchmarking', 'Sundae Foresight', 'Sundae Watchtower', 'Sundae Insights', 'Sundae Cross-Intelligence', 'Sundae Profit Recovery', 'Ask Sundae']) {
    const capability = graph.find(item => item.name === name)
    assert.ok(capability, name)
    assert.equal(capability.isPartOf['@id'], core['@id'], name)
    assert.ok(core.hasPart.some(item => item['@id'] === capability['@id']), name)
  }
})

test('documentation renders its localized client hook on the client boundary', () => {
  const docs = fs.readFileSync(path.join(root, 'src/app/docs/page.tsx'), 'utf8')

  assert.match(docs, /^['"]use client['"];/)
  assert.match(docs, /useWebsiteI18n\(\)/)
})

test('Crew conversion paths expose stable PostHog labels', () => {
  const hub = fs.readFileSync(path.join(root, 'src/app/crew/page.tsx'), 'utf8')
  const modulePage = fs.readFileSync(path.join(root, 'src/components/crew/CrewModulePage.tsx'), 'utf8')

  for (const label of ['crew_hub_hero_primary', 'crew_hub_closing_primary']) {
    assert.match(hub, new RegExp(`trackingLabel="${label}"`))
  }
  for (const label of ['crew_module_hero_primary', 'crew_module_closing_primary']) {
    assert.match(modulePage, new RegExp(`trackingLabel="${label}"`))
  }
})

test('shared solution CTAs expose stable conversion labels and context', () => {
  const source = fs.readFileSync(
    path.join(root, 'src/components/solutions/SolutionPageLayout.tsx'),
    'utf8',
  )

  for (const label of [
    'solution_hero_primary',
    'solution_hero_secondary',
    'solution_crew_crosslink',
    'solution_closing_primary',
  ]) {
    assert.match(source, new RegExp(`trackingLabel="${label}"`))
  }

  assert.match(source, /trackingMetadata=\{\{ section: "hero", destination: primaryCtaHref \}\}/)
  assert.match(source, /trackingMetadata=\{\{ section: "closing", destination: ctaButtonHref \}\}/)
})

test('the public catalogue cited in llms.txt is the only API crawl exception', async () => {
  const { default: robots } = await import('../src/app/robots.ts')
  const { rules, sitemap } = robots()
  assert.equal(rules.userAgent, '*')
  assert.deepEqual(rules.allow, ['/', '/api/pricing/catalog$'])
  assert.ok(rules.disallow.includes('/api/'))
  assert.ok(sitemap.endsWith('/sitemap.xml'))
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8')
  const urls = [...llms.matchAll(/https:\/\/www\.sundae\.io(\/api\/[^)\s]+)/g)]
  assert.deepEqual([...new Set(urls.map(match => match[1]))], ['/api/pricing/catalog'])
})
