// Run at the project root with jsdom 29 and esbuild available locally or via NODE_PATH.
// npm install --no-save --package-lock=false --legacy-peer-deps jsdom@29 esbuild
// node --test scripts/marketing-interactions.mjs
//
// Exercise the client components in isolation. The adapter below supplies Next's URL
// state and plain anchors/images. Layout, real navigation, video decoding and SSR
// require separate browser tests. No requests are made or forms sent externally.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
const require = createRequire(import.meta.url)
const { JSDOM, VirtualConsole } = require('jsdom')
const { build } = require('esbuild')

const adapters = {
  'next/link': 'export default function Link({ prefetch, ...props }) { return <a {...props} /> }',
  'next/image': 'export default function Image({ fill, preload, priority, ...props }) { return <img {...props} /> }',
  'next/navigation': `
    import { useSyncExternalStore } from 'react'
    const original = history.replaceState.bind(history)
    history.replaceState = (...args) => {
      original(...args)
      window.dispatchEvent(new Event('urlchange'))
    }
    function subscribe(fn) {
      window.addEventListener('urlchange', fn)
      return () => window.removeEventListener('urlchange', fn)
    }
    export const useSearchParams = () => new URLSearchParams(useSyncExternalStore(subscribe, () => location.search))
    export const usePathname = () => location.pathname
    export const useRouter = () => ({ push(url) { history.replaceState(null, '', url) }, refresh() {} })
  `,
}

const tools = ['labor-cost', 'menu-margin', 'breakeven-covers', 'multi-location-uplift',
  'labor-analyzer', 'benchmark-readiness', 'daypart-margin-leak', 'upsell-opportunity-index']
const { outputFiles } = await build({
  bundle: true, write: false, format: 'iife', target: 'es2022', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"', 'process.env': '{}' },
  plugins: [{
    name: 'client-component-harness',
    setup(plugin) {
      plugin.onResolve({ filter: /^next\/(link|image|navigation)$/ }, ({ path }) => ({ path, namespace: 'adapter' }))
      plugin.onLoad({ filter: /.*/, namespace: 'adapter' }, ({ path }) => ({
        contents: adapters[path], loader: 'jsx', resolveDir: process.cwd(),
      }))
      plugin.onLoad({ filter: /\.css$/ }, () => ({ contents: 'export default new Proxy({}, {get: (_, key) => key})' }))
    },
  }],
  stdin: {
    resolveDir: process.cwd(), loader: 'jsx', contents: `
      import { createRoot } from 'react-dom/client'
      import { LocaleProvider } from '@/components/i18n/LocaleProvider'
      import { ThemeProvider } from '@/components/ui/ThemeProvider'
      import Navbar from '@/components/Navbar'
      import Footer from '@/components/Footer'
      import { CookieConsent } from '@/components/CookieConsent'
      import { CrewShiftStory } from '@/components/crew/CrewShiftStory'
      import { OperatingExample } from '@/components/product/OperatingExample'
      import { productExamples } from '@/components/product/productExamples'
      import { SectionCinematicIntro } from '@/components/home/SectionCinematicIntro'
      import { BlogIndex } from '@/app/blog/BlogIndex'
      import { BlogContent } from '@/app/blog/[slug]/BlogContent'
      import { getLocalizedBlogPosts } from '@/lib/blogTranslations'
      import FAQ from '@/app/faq/page'
      import Resources from '@/app/resources/page'
      import { WalkthroughPlayer } from '@/components/resources/WalkthroughPlayer'
      import { productWalkthroughs } from '@/lib/productWalkthroughs'
      import labels from '@/content/product-walkthroughs.json'
      ${tools.map((name, i) => "import Tool" + i + " from '@/app/tools/" + name + "/page'").join('\n')}
      const posts = getLocalizedBlogPosts('en')
      const pages = {
        '/': () => <><Navbar/><SectionCinematicIntro recoveryFigure={window.recoveryFigure}/><Footer/><CookieConsent/></>,
        '/crew/scheduling': () => <CrewShiftStory slug="scheduling"/>,
        '/core': () => <OperatingExample example={productExamples.core} onSelection={index => {window.manualChoice = index}} />,
        '/blog': () => <BlogIndex localizedPosts={posts}/>,
        '/blog/restaurant-demand-forecasting-guide': () => <BlogContent locale="en" content={posts.find(p => p.slug === 'restaurant-demand-forecasting-guide').content}/>,
        '/resources': Resources,
        '/resources/product-walkthroughs': () => productWalkthroughs.map(film =>
          <WalkthroughPlayer key={film.id} film={film} title={labels.en[film.id + 'Title']}
            watchLabel={labels.en.watch} retryLabel={labels.en.retry} errorLabel={labels.en.error}/>),
        '/faq': FAQ,
        ${tools.map((name,i) => "'/tools/" + name + "': Tool" + i).join(',\n')}
      }
      const root = createRoot(document.getElementById('root'))
      window.mount = path => {
        history.replaceState(null, '', path)
        const Page = pages[location.pathname]
        root.render(<LocaleProvider initialLocale="en"><ThemeProvider><Page/></ThemeProvider></LocaleProvider>)
      }
      window.unmount = () => root.unmount()
    `,
  },
})

async function visit(t, { mobile, theme, reduced = false, recoveryFigure, manualClock = false }, path) {
  const errors = []
  const virtualConsole = new VirtualConsole()
    .on('jsdomError', e => errors.push(e.cause?.stack || e.stack))
    .on('error', (...args) => errors.push(args.join(' ')))
  const { window: w } = new JSDOM('<!doctype html><html><body><main id="root"></main></body></html>', {
    url: 'https://sundae.io' + path, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole,
  })
  t.after(() => {
    w.unmount?.()
    w.close()
    assert.deepEqual(errors, [])
  })
  const doc = w.document
  const motion = Object.assign(new w.EventTarget(), {
    matches: reduced, addListener(fn) { this.addEventListener('change', fn) },
    removeListener(fn) { this.removeEventListener('change', fn) },
  })
  const video = { play: 0, pause: 0 }
  Object.assign(w, {
    TextEncoder, TextDecoder, Request, Response, Headers, structuredClone, recoveryFigure,
    innerWidth: mobile ? 390 : 1280, innerHeight: mobile ? 844 : 720,
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    IntersectionObserver: class {
      constructor(callback) { this.callback = callback }
      observe(target) { this.callback([{ target, isIntersecting: true, intersectionRatio: 1 }], this) }
      unobserve() {}
      disconnect() {}
    },
    scrollTo() {},
    async fetch() { errors.push('Unexpected network request'); return new Response(null, { status: 503 }) },
    matchMedia(query) {
      if (query.includes('prefers-reduced-motion')) return motion
      const width = query.match(/(min|max)-width:\s*(\d+)px/)
      const matches = width ? (width[1] === 'min' ? w.innerWidth >= +width[2] : w.innerWidth <= +width[2])
        : query.includes('prefers-color-scheme: ' + theme)
      return Object.assign(new w.EventTarget(), { media: query, matches, addListener() {}, removeListener() {} })
    },
  })
  // Drive the demonstration intervals one tick at a time without replacing timers
  // that React, focus handling or the test harness use for asynchronous work.
  const intervals = new Map()
  if (manualClock) {
    let id = 0
    w.setInterval = (callback, ms, ...args) => {
      intervals.set(++id, () => callback(...args))
      return id
    }
    w.clearInterval = id => intervals.delete(id)
  }
  async function tick() {
    for (const callback of Array.from(intervals.values())) callback()
    await delay(0)
  }
  w.HTMLElement.prototype.scrollIntoView = () => {}
  // Model the open/close events missing in jsdom. Focus is deliberately left
  // to the component, so tests can catch broken trigger and dismiss handling.
  w.HTMLDialogElement.prototype.showModal ??= function () { this.open = true }
  w.HTMLDialogElement.prototype.close ??= function () {
    if (!this.open) return
    this.open = false
    this.dispatchEvent(new w.Event('close'))
  }
  // Track playback per element so the walkthrough cannot mask a background
  // video that kept running. jsdom has no media decoder or playback state.
  const playing = new WeakSet()
  Object.defineProperty(w.HTMLMediaElement.prototype, 'paused', {
    configurable: true, get() { return !playing.has(this) },
  })
  w.HTMLMediaElement.prototype.play = async function () {
    video.play++
    playing.add(this)
    this.dispatchEvent(new w.Event('play'))
  }
  w.HTMLMediaElement.prototype.pause = function () {
    video.pause++
    if (playing.delete(this)) this.dispatchEvent(new w.Event('pause'))
  }
  w.localStorage.setItem('sundae-theme', theme)
  w.eval(outputFiles[0].text)
  w.mount(path)

  const find = selector => doc.querySelector(selector)
  const all = selector => Array.from(doc.querySelectorAll(selector))
  const get = selector => {
    const el = typeof selector === 'string' ? find(selector) : selector
    assert.ok(el, 'Missing ' + selector)
    return el
  }
  async function wait(selector) {
    const end = Date.now() + 4000
    const check = typeof selector === 'function' ? selector : () => find(selector)
    while (!check()) {
      if (errors.length || Date.now() > end) {
        assert.fail(`Waiting for ${selector}: ${errors.join('\n') || doc.body.textContent.slice(0, 400)}`)
      }
      await delay(10)
    }
    return check()
  }
  async function click(selector) {
    const el = get(selector)
    assert.ok(!el.disabled)
    el.click()
    await delay(0)
  }
  async function key(name) {
    doc.activeElement.dispatchEvent(new w.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
    await delay(0)
  }
  async function enter(selector, value) {
    const input = get(selector)
    input.focus()
    const { set } = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value')
    set.call(input, String(value))
    input.dispatchEvent(new w.Event('input', { bubbles: true }))
    await delay(0)
  }
  const text = selector => get(selector).textContent.trim()
  await wait(() => doc.cookie.includes('sundae_theme=' + theme))
  assert.equal(doc.documentElement.classList.contains('light'), theme === 'light')
  return { w, doc, video, motion, find, all, get, wait, click, key, enter, text, tick, intervals }
}

for (const path of ['/crew/scheduling', '/core']) {
  test(path + ' cycles while visible, respects manual choices and reduced motion', async t => {
    const { w, doc, motion, wait, find, get, click, tick, intervals } = await visit(t, {
      mobile: true, theme: 'dark', manualClock: true,
    }, path)
    const active = () => get('button[aria-pressed=true]').textContent.trim()
    const names = Array.from(doc.querySelectorAll('button[aria-pressed]'), button => button.textContent.trim())
    assert.equal(names.length, 3)
    const start = () => wait(() => find('[data-example-playing=true]') && intervals.size === 1)
    const hold = () => wait(() => find('[data-example-playing=false]') && intervals.size === 0)
    await start()
    assert.equal(get('[aria-atomic=true]').getAttribute('aria-live'), 'off')
    for (const i of [1, 2, 0, 1]) {
      await tick()
      await wait(() => active() === names[i])
    }
    assert.equal(w.manualChoice, undefined)
    await click('[data-cycle-toggle][aria-label=Pause]')
    await hold()
    await tick()
    assert.equal(active(), names[1])
    await click('[data-cycle-toggle][aria-label=Play]')
    await start()
    await tick()
    await wait(() => active() === names[2])
    await click('button[aria-pressed=false]')
    await hold()
    assert.equal(get('[aria-atomic=true]').getAttribute('aria-live'), 'polite')
    await tick()
    assert.equal(active(), names[0])
    if (path === '/core') assert.equal(w.manualChoice, 0)
    await click('[data-cycle-toggle]')
    await start()
    Object.defineProperty(doc, 'hidden', { configurable: true, value: true })
    doc.dispatchEvent(new w.Event('visibilitychange'))
    await hold()
    await tick()
    assert.equal(active(), names[0])
    Object.defineProperty(doc, 'hidden', { configurable: true, value: false })
    doc.dispatchEvent(new w.Event('visibilitychange'))
    await start()
    motion.matches = true
    motion.dispatchEvent(new w.Event('change'))
    await hold()
    assert.equal(find('[data-cycle-toggle]'), null)
    await tick()
    assert.equal(active(), names[0])
    await click('button[aria-pressed=false]')
    assert.equal(active(), names[1])
  })
}

for (const mobile of [true, false]) for (const theme of ['light', 'dark']) {
  const name = (mobile ? '390x844' : '1280x720') + ' ' + theme
  const variant = { mobile, theme }

  test(name + ' • hero video, manual recovery stages and motion changes', async t => {
    const { w, doc, motion, video, get, find, all, click, wait, text, tick } = await visit(t, { ...variant, manualClock: true }, '/')
    const hero = get('.service-intro[data-recovery-stage="0"]')
    const backdrop = get('.service-scene video')
    const controls = '[data-recovery-stops] button'
    const toggle = '[data-recovery-play]'
    const stages = [
      ['Detect', /losing money/],
      ['Decide', /strongest evidence/],
      ['Execute', /ownership/],
      ['Measure', /original baseline/],
      ['Learn', /next shift/],
    ]
    const caption = get('.service-intro figcaption [id]')
    assert.equal(all('#brand-signature [data-brand-clause]').length, 3)
    assert.equal(get('.service-links a[href*="demo"]').pathname, '/demo')
    assert.equal(backdrop.getAttribute('aria-hidden'), 'true')
    assert.ok(backdrop.muted && backdrop.loop && backdrop.playsInline && backdrop.poster)
    assert.equal(all(controls).length, stages.length)
    assert.match(text('.service-intro figcaption small'), /Illustrative example.*Not a customer result/)
    assert.match(text('.service-intro figure bdi'), /5,120/)
    assert.equal(get(controls).getAttribute('aria-pressed'), 'true')
    await wait(() => !backdrop.paused)
    assert.ok(video.play > 0)
    assert.equal(caption.getAttribute('aria-live'), 'off')
    assert.equal(caption.getAttribute('aria-atomic'), 'true')
    for (const stage of ['1', '2', '3', '4', '0']) {
      await tick()
      await wait(() => hero.dataset.recoveryStage === stage)
      assert.equal(all(controls)[stage].getAttribute('aria-pressed'), 'true')
    }
    await click(toggle + '[aria-label="Pause"]')
    await wait(() => backdrop.paused)
    assert.ok(video.pause > 0)
    assert.ok(find(toggle + '[aria-label="Play"]'))

    for (const [i, [label, message]] of stages.entries()) {
      const stop = all(controls)[i]
      assert.match(text(stop), new RegExp(label))
      await click(toggle + '[aria-label="Play"]')
      await wait(() => !backdrop.paused)
      const pauses = video.pause
      await click(stop)
      await wait(() => backdrop.paused)
      assert.ok(video.pause > pauses, label)
      await tick()
      assert.equal(hero.dataset.recoveryStage, String(i))
      assert.equal(all(controls + '[aria-pressed=true]').length, 1)
      assert.equal(stop.getAttribute('aria-pressed'), 'true')
      assert.equal(caption.getAttribute('aria-live'), 'polite')
      assert.equal(doc.getElementById(stop.getAttribute('aria-describedby')), caption)
      assert.equal(all(controls + '[aria-describedby]').length, 1)
      assert.equal(caption.querySelectorAll('[aria-hidden=false]').length, 1)
      assert.match(text(caption.querySelector('[aria-hidden=false]')), message)
      assert.ok(find(toggle + '[aria-label="Play"]'))
    }

    await click(toggle + '[aria-label="Play"]')
    await wait(() => !backdrop.paused)
    motion.matches = true
    motion.dispatchEvent(new w.Event('change'))
    await wait(() => !find(toggle) && backdrop.paused)
    const plays = video.play
    await click(get(controls))
    assert.equal(hero.dataset.recoveryStage, '0')
    assert.equal(video.play, plays)
    assert.equal(caption.getAttribute('aria-live'), 'polite')
    assert.ok(backdrop.paused)
  })

  test(name + ' • reduced motion on first paint keeps recovery controls usable', async t => {
    const recoveryFigure = { amount: 12345, currency: 'GBP', intlLocale: 'en-GB' }
    const { get, find, all, video, click, tick } = await visit(t, {
      ...variant, reduced: true, manualClock: true, recoveryFigure,
    }, '/')
    assert.equal(find('[data-recovery-play]'), null)
    assert.equal(get('.service-intro figure bdi').textContent, '£12,345')
    await click(all('[data-recovery-stops] button')[4])
    await tick()
    assert.equal(get('.service-intro').dataset.recoveryStage, '4')
    assert.equal(get('.service-intro video').paused, true)
    assert.equal(video.play, 0)
  })

  test(name + ' • sales walkthrough opens on request, retries and restores focus', async t => {
    const { w, doc, get, find, click, wait, text, tick } = await visit(t, { ...variant, manualClock: true }, '/')
    const backdrop = get('.service-scene video')
    const trigger = get('button[data-sales-film]')
    const dialog = get('dialog[data-sales-dialog]')
    const close = get('[data-sales-close][aria-label="Close"]')
    const player = '[data-sales-dialog] [data-native-video=sales]'
    assert.equal(trigger.getAttribute('aria-haspopup'), 'dialog')
    assert.equal(doc.getElementById(trigger.getAttribute('aria-controls')), dialog)
    assert.match(text(trigger), /Watch.*0:43/)
    assert.match(text(doc.getElementById(dialog.getAttribute('aria-labelledby'))), /sales gap/)
    assert.match(text(doc.getElementById(dialog.getAttribute('aria-describedby'))), /captions/)
    const fallback = get('[data-sales-dialog] a[href*="product-walkthroughs"]')
    assert.equal(fallback.pathname, '/resources/product-walkthroughs')
    assert.equal(fallback.hash, '#sales')
    assert.equal(dialog.open, false)
    assert.equal(find(player), null)

    await wait(() => !backdrop.paused)
    trigger.focus()
    await click(trigger)
    await wait(() => backdrop.paused)
    await tick()
    assert.equal(get('.service-intro').dataset.recoveryStage, '0')
    assert.equal(dialog.open, true)
    assert.equal(doc.activeElement, close)
    const film = get(player)
    assert.ok(film.controls && film.playsInline && !film.paused)
    assert.match(film.src, /sales-.*\.mp4$/)
    assert.ok(film.querySelector('track[kind=captions][srclang=en][src]'))
    film.dispatchEvent(new w.Event('error'))
    await wait('[data-sales-dialog] [role=status]')
    assert.ok(film.paused)
    await click('[data-sales-dialog] summary')
    assert.match(text('[data-sales-dialog] details[open] p'), /sales review/i)
    const retry = get('[data-sales-dialog] button:not([data-sales-close])')
    assert.match(text(retry), /Try again/)
    await click(retry)
    const replay = get(player)
    assert.notEqual(replay, film)
    assert.ok(!replay.paused)
    await click(close)
    await wait(() => replay.paused && !find(player) && !backdrop.paused)
    assert.equal(dialog.open, false)
    assert.equal(doc.activeElement, trigger)
    // Closing a second time must respect a prior manual pause.
    await click('[data-recovery-play][aria-label="Pause"]')
    await wait(() => backdrop.paused)
    await click(trigger)
    assert.ok(!get(player).paused)
    await click(dialog)
    await wait(() => !find(player))
    assert.equal(doc.activeElement, trigger)
    assert.ok(backdrop.paused)
  })

  test(name + ' • consent, navigation, focus, language and theme', async t => {
    const { w, doc, get, find, click, key, wait } = await visit(t, variant, '/')
    await click('[data-cookie-banner] button')
    assert.equal(find('[data-cookie-banner]'), null)
    assert.equal(w.localStorage.getItem('sundae_cookie_consent'), 'declined')
    const opener = get('button[aria-controls=mobile-menu]')
    const scope = mobile ? '#mobile-menu' : 'nav'
    assert.equal(get('[data-pricing-link=' + (mobile ? 'mobile' : 'desktop') + ']').hostname, 'pricing.sundae.io')
    if (mobile) {
      opener.focus()
      await click(opener)
      await wait(() => doc.activeElement === get('#mobile-menu button'))
      assert.equal(opener.getAttribute('aria-expanded'), 'true')
      assert.equal(doc.body.style.overflow, 'hidden')
      for (const section of ['product', 'core', 'crew', 'solutions', 'resources']) {
        const button = get('#accordion-header-' + section)
        assert.equal(button.getAttribute('aria-expanded'), 'false')
        await click(button)
        const region = get('#' + button.getAttribute('aria-controls'))
        assert.equal(button.getAttribute('aria-expanded'), 'true')
        assert.equal(region.hasAttribute('inert'), false)
        assert.ok(region.querySelector('a[href]'))
      }
    } else {
      for (const section of ['product', 'solutions', 'resources']) {
        const button = get('button[aria-controls=nav-' + section + ']')
        const panel = get('#nav-' + section)
        button.focus()
        await key('ArrowDown')
        await wait(() => doc.activeElement === panel.querySelector('a'))
        assert.equal(button.getAttribute('aria-expanded'), 'true')
        assert.equal(doc.activeElement, panel.querySelector('a'))
        await key('ArrowUp')
        await wait(() => doc.activeElement === Array.from(panel.querySelectorAll('a')).at(-1))
        await key('Escape')
        assert.equal(button.getAttribute('aria-expanded'), 'false')
        assert.ok(panel.hidden)
        assert.equal(doc.activeElement, button)
      }
    }
    for (const choice of [theme === 'light' ? 'dark' : 'light', theme]) {
      await click(scope + ' button[aria-label="Switch to ' + choice + ' mode"]')
      assert.equal(doc.documentElement.classList.contains('light'), choice === 'light')
      assert.equal(w.localStorage.getItem('sundae-theme'), choice)
      assert.ok(doc.cookie.includes('sundae_theme=' + choice))
    }
    const picker = get(scope + ' select')
    for (const locale of ['ar', 'en']) {
      picker.value = locale
      picker.dispatchEvent(new w.Event('change', { bubbles: true }))
      await wait('html[lang=' + locale + ']')
      assert.equal(doc.documentElement.dir, locale === 'ar' ? 'rtl' : 'ltr')
      assert.ok(doc.cookie.includes('sundae_locale=' + locale))
    }
    if (mobile) {
      await key('Escape')
      await wait(() => doc.activeElement === opener)
      assert.equal(doc.body.style.overflow, '')
      assert.equal(opener.getAttribute('aria-expanded'), 'false')
      const footer = 'button[aria-controls=footer-core]'
      for (const expanded of ['true', 'false']) {
        await click(footer)
        assert.equal(get(footer).getAttribute('aria-expanded'), expanded)
        assert.equal(get('#footer-core').dataset.expanded, expanded)
        assert.ok(find('#footer-core a[href]'))
      }
    }
  })

  test(name + ' • resource links, user-initiated walkthrough playback, captions and retry', async t => {
    const { w, video, find, all, get, click, wait } = await visit(t, variant, '/resources')
    for (const path of ['/resources/product-walkthroughs', '#stories', '/blog', '/tools', '/docs']) {
      assert.ok(find('[role=navigation] a[href="' + path + '"]'), path)
    }
    assert.ok(all('#stories a[href^="/results#"]').length > 1)
    w.mount(get('[data-walkthrough-teaser] a').pathname)
    await wait('[data-watch-button]')
    assert.equal(find('video'), null)
    assert.equal(video.play, 0)
    const films = all('[data-watch-button]').map(button => button.dataset.watchButton)
    assert.ok(films.length >= 3)
    for (const film of films) {
      await click('[data-watch-button=' + film + ']')
      const player = await wait('[data-native-video=' + film + ']')
      await wait(() => w.document.activeElement === player)
      assert.ok(player.controls)
      assert.ok(player.querySelector('track[kind=captions][src]'))
    }
    assert.equal(video.play, films.length)
    assert.ok(video.pause >= films.length - 1)
    const last = '[data-walkthrough-player=' + films.at(-1) + ']'
    get(last + ' video').dispatchEvent(new w.Event('error'))
    await wait(last + ' [role=status]')
    await click(last + ' button')
    await wait(() => w.document.activeElement === find(last + ' video'))
    assert.equal(video.play, films.length + 1)
  })

  test(name + ' • article search, category, reset and table of contents', async t => {
    const { w, doc, find, all, get, text, click, enter, wait } = await visit(t, variant, '/blog')
    const count = all('ol li').length
    const input = '[role=search] input'
    const category = all('button[aria-pressed]').find(el => text(el).startsWith('Playbooks'))
    await click(category)
    await wait(() => category.getAttribute('aria-pressed') === 'true')
    assert.ok(all('ol li').length < count)
    await enter(input, ' FORECASTING    demand')
    const guide = '/blog/restaurant-demand-forecasting-guide'
    assert.ok(find('a[href="' + guide + '"]'))
    assert.equal(new URL(w.location.href).searchParams.get('category'), 'Playbooks')
    assert.match(new URL(w.location.href).searchParams.get('q'), /FORECASTING/)
    await enter(input, 'zzzzz-unmatched')
    assert.equal(find('ol li'), null)
    assert.match(text('section h2'), /No matches/)
    await click('[role=search] button')
    assert.equal(doc.activeElement, get(input))
    await click(all('button[aria-pressed]')[0])
    assert.equal(w.location.search, '')
    assert.equal(all('ol li').length, count)
    w.mount(guide)
    await wait('details summary')
    await click('details summary')
    const entries = all('details a[href^="#section-"]')
    assert.equal(entries.length, all('h2[id^=section-]').length)
    assert.ok(entries.length > 1)
    for (const entry of entries) assert.equal(text(entry.hash), text(entry))
  })

  test(name + ' • FAQ filtering, expandable answers and direct links', async t => {
    const { w, doc, find, all, get, text, click, enter, wait } = await visit(t, variant, '/faq')
    const input = '[role=search] input'
    const selector = '#faq-topics button[aria-controls]'
    const count = all(selector).length
    await enter(input, 'watchtower')
    assert.ok(all(selector).length > 0 && all(selector).length < count)
    const first = get(selector)
    await click(first)
    assert.equal(first.getAttribute('aria-expanded'), 'true')
    assert.equal(doc.getElementById(first.getAttribute('aria-controls')).getAttribute('aria-hidden'), 'false')
    await click(first)
    assert.equal(first.getAttribute('aria-expanded'), 'false')
    const hash = get('#faq-topics a[aria-label^="Link"]').hash
    await enter(input, 'zzzzz-unmatched')
    assert.equal(find(selector), null)
    assert.match(text('[role=status]'), /No matches/)
    await click('[role=search] button')
    assert.equal(doc.activeElement, get(input))
    assert.equal(all(selector).length, count)
    w.location.hash = hash
    await wait(hash + ' button[aria-expanded=true]')
  })

  test(name + ' • all eight tools, invalid entries, focus and recalculation', async t => {
    const { w, all, find, get, text, click, enter, wait } = await visit(t, variant, '/tools/labor-cost')
    const cases = [
      ['labor-cost', { laborCost: 30000, totalSales: 100000 }, /30\.0%/],
      ['menu-margin', { sellingPrice: 20, ingredientCost: 7 }, /65\.0%/],
      ['breakeven-covers', { fixedCosts: 40001, variableCost: 10, avgPrice: 30 }, /2,001/],
      ['multi-location-uplift', { locations: 4, avgRevenue: 50000, targetImprovement: 5 }, /120,000/],
      ['labor-analyzer', { actualLabor: 32000, revenue: 100000, targetLabor: 30 }, /32\.0%/],
      ['benchmark-readiness', {}, /100%/],
    ]
    for (const [tool, fields, expected] of cases) {
      w.mount('/tools/' + tool)
      await wait(Object.keys(fields).length ? '#' + Object.keys(fields)[0] : 'progress')
      await click('form button[type=submit]')
      await wait(() => w.document.activeElement === get('#calculator-output'))
      assert.ok(find('#calculator-output [role=alert]'), tool)
      for (const [field, value] of Object.entries(fields)) await enter('#' + field, value)
      if (tool === 'benchmark-readiness') {
        for (const answer of all('input[type=radio][value="4"]')) await click(answer)
        assert.equal(get('progress').value, get('progress').max)
      }
      await click('form button[type=submit]')
      await wait(() => w.document.activeElement === get('#calculator-output'))
      assert.match(text('#calculator-output'), expected, tool)
      assert.equal(find('#calculator-output [role=alert]'), null)
      if (tool === 'labor-cost') {
        await enter('#totalSales', 0)
        assert.ok(find('#calculator-output [role=alert]'))
        await enter('#totalSales', 120000)
        assert.match(text('#calculator-output'), /25\.0%/)
      }
    }
    w.mount('/tools/daypart-margin-leak')
    const revenue = await wait('input[id^=daypart-][id$=-revenue]:not(#daypart-daily-revenue)')
    const prior = Number(revenue.value)
    assert.match(text('[role=status]'), /100% \/ 100%/)
    await enter(revenue, prior + 1)
    assert.match(text('[role=status]'), /101% \/ 100%/)
    await enter(revenue, prior)
    assert.match(text('[role=status]'), /100% \/ 100%/)
    w.mount('/tools/upsell-opportunity-index')
    await wait('#dailyCovers')
    const live = '[aria-live=polite]'
    const initial = text(live)
    await enter('#outletCount', 2)
    assert.notEqual(text(live), initial)
    await enter('#outletCount', 0)
    assert.ok(find(live + ' [role=status]'))
    await enter('#outletCount', 1)
    assert.equal(text(live), initial)
  })
}

test('nav-regression focused desktop disclosure survives pointer leave', async t => {
 const { w, doc, get, click } = await visit(t, { mobile: false, theme: 'dark' }, '/');
 const button = get('button[aria-controls=nav-resources]');
 button.focus();
 await click(button);
 assert.equal(button.getAttribute('aria-expanded'), 'true');
 const event = new w.Event('pointerout', { bubbles: true });
 Object.defineProperties(event, { pointerType: { value: 'mouse' }, relatedTarget: { value: doc.body } });
 get('[data-menu=resources]').dispatchEvent(event);
 await delay(0);
 assert.equal(button.getAttribute('aria-expanded'), 'true');
 assert.equal(doc.activeElement, button);
});

test('nav-regression resizing an open drawer returns focus to visible desktop navigation', async t => {
 const { w, doc, get, click, wait } = await visit(t, { mobile: true, theme: 'dark' }, '/');
 const desktop = Object.assign(new w.EventTarget(), { matches: false });
 const original = w.matchMedia.bind(w);
 w.matchMedia = query => query === '(min-width: 80rem)' ? desktop : original(query);
 const opener = get('button[aria-controls=mobile-menu]');
 opener.focus();
 await click(opener);
 await wait(() => doc.activeElement === get('#mobile-menu button'));
 desktop.matches = true;
 desktop.dispatchEvent(new w.Event('change'));
 await wait(() => opener.getAttribute('aria-expanded') === 'false');
 // Wait for the drawer effect's focus restoration after the DOM commit.
 await wait(() => doc.activeElement === get('[data-site-navigation=desktop] button'));
});
