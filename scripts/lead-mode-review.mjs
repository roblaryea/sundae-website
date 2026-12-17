// Run against the marketing preview, e.g.
// node scripts/lead-mode-review.mjs --base http://127.0.0.1:4173 --out review
// --device mobile|desktop and --reduced align with the visual-review jobs.
// Only the first local chat prompt is advanced. Never confirm or send a lead.
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium, expect } from '@playwright/test'

const { values: opts } = parseArgs({ options: {
  base: { type: 'string' }, out: { type: 'string' }, device: { type: 'string' },
  reduced: { type: 'boolean' }, 'dry-run': { type: 'boolean' },
} })
const base = new URL(opts.base)
assert(['http:', 'https:'].includes(base.protocol) && base.href === base.origin + '/', 'Expected an HTTP(S) origin')
const profiles = { mobile: { width: 390, height: 844 }, desktop: { width: 1280, height: 720 } }
assert(!opts.device || Object.hasOwn(profiles, opts.device), 'Expected --device mobile or desktop')
const motion = opts.reduced ? 'reduced' : 'standard'
const out = resolve(opts.out || 'test-results', 'lead-modes', motion, opts.device || 'all')
const cases = []
for (const device of opts.device ? [opts.device] : Object.keys(profiles)) {
  for (const theme of ['light', 'dark']) {
    for (const surface of ['demo', 'contact', 'get-started']) {
      cases.push({ surface, device, theme, motion, viewport: profiles[device] })
    }
  }
}
console.log(cases.length, 'lead-mode flows on', base.origin, 'in', out)
if (opts['dry-run']) {
  for (const row of cases) console.log(row.surface, row.device, row.theme, row.motion)
  process.exit(0)
}

const browser = await chromium.launch()
const rows = []
const assertUI = expect.configure({ timeout: 12_000 })

async function review(job) {
  const { surface, device, theme, viewport } = job
  const row = { ...job, errors: [], images: [] }
  const context = await browser.newContext({
    viewport, isMobile: device === 'mobile', hasTouch: device === 'mobile', locale: 'en-US',
    colorScheme: theme, reducedMotion: opts.reduced ? 'reduce' : 'no-preference', serviceWorkers: 'block',
  })
  try {
    // No backend, analytics or third-party traffic. Do this before the first page
    // is opened and apply the guard to any additional tabs and subframes as well.
    await context.route('**/*', async route => {
      const request = route.request()
      const url = new URL(request.url())
      const api = /^\/api(?:\/|$)/.test(url.pathname)
      if (api || !['GET', 'HEAD'].includes(request.method()) || url.origin !== base.origin) {
        if (api && /\/(cta|leads?|bookings?)(\/|$)/i.test(url.pathname)) {
          row.errors.push('Blocked unexpected lead or booking request')
        }
        return route.abort('blockedbyclient')
      }
      // Local Next builds do not host the Vercel edge analytics library.
      if (['localhost', '127.0.0.1'].includes(base.hostname) && url.pathname === '/_vercel/insights/script.js') {
        return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
      }
      return route.continue()
    })
    await context.addCookies([
      { name: 'sundae_locale', value: 'en', url: base.href },
      { name: 'sundae_theme', value: theme, url: base.href },
      { name: 'sundae_cookie_consent', value: 'declined', url: base.href },
    ])
    await context.addInitScript(choice => {
      localStorage.setItem('sundae-theme', choice)
      localStorage.setItem('sundae_cookie_consent', 'declined')
    }, theme)

    const page = await context.newPage()
    page.setDefaultTimeout(12_000)
    page.on('pageerror', e => row.errors.push(e.message.slice(0, 300)))
    page.on('console', message => {
      if (message.type() === 'error' && !message.text().includes('ERR_BLOCKED_BY_CLIENT')) {
        row.errors.push(message.text().slice(0, 300))
      }
    })
    const mode = choice => page.locator('button[data-lead-mode="' + choice + '"]')
    const panel = page.locator('[data-guided-booking="' + surface + '"]')
    const classic = page.locator('form:has(input#name)')
    const shot = async label => {
      const file = [surface, viewport.width, theme, label].join('-') + '.jpg'
      await page.screenshot({ path: join(out, file), type: 'jpeg', quality: 85, animations: 'disabled' })
      row.images.push(file)
    }

    async function checkMode(active, label) {
      const guided = active === 'guided'
      await assertUI(guided ? panel : classic).toBeVisible()
      await assertUI(guided ? classic : panel).toBeHidden()
      const alternative = mode(guided ? 'classic' : 'guided')
      await assertUI(alternative).toBeVisible()
      await assertUI(alternative).toBeEnabled()
      await assertUI(alternative).toHaveAccessibleName(/\S/)
      await assertUI(mode(active)).toBeHidden()
      await page.evaluate(() => document.fonts.ready.then(() => true))
      await alternative.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().top - 110, behavior: 'instant' }))
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
      const layout = await page.evaluate(() => {
        const root = document.documentElement
        return {
          themed: root.classList.contains('light') ? 'light' : 'dark',
          width: innerWidth,
          overflow: root.scrollWidth - innerWidth,
          clipped: Array.from(document.querySelectorAll('[data-lead-mode]')).some(button => {
            const box = button.getBoundingClientRect()
            return box.left < -1 || box.right > innerWidth + 1 || button.scrollWidth > button.clientWidth + 1
          }),
        }
      })
      assert.equal(layout.themed, theme)
      assert.equal(layout.width, viewport.width)
      assert.ok(layout.overflow <= 1, label + ' page overflows by ' + layout.overflow + 'px')
      assert.ok(!layout.clipped, label + ' has a clipped mode control')
      await shot(label)
    }

    try {
      // A clean visit without a query override must offer chat first.
      const response = await page.goto(new URL('/' + surface, base).href, { waitUntil: 'domcontentloaded', timeout: 45_000 })
      assert.ok(response?.ok(), 'Navigation failed: ' + response?.status())
      assert.equal(new URL(page.url()).pathname, '/' + surface)
      const firstPrompt = panel.locator('input[autocomplete="name"]')
      await assertUI(firstPrompt).toBeEditable()
      await checkMode('guided', 'start')
      await firstPrompt.fill('Casey Jordan')
      await firstPrompt.press('Enter')
      const emailPrompt = panel.locator('input[autocomplete="email"]')
      await assertUI(emailPrompt).toBeEditable()
      await emailPrompt.fill('casey@')
      await mode('classic').click()
      await checkMode('classic', 'form')
      await assertUI(mode('guided')).toBeFocused()
      await assertUI(classic.locator('#name')).toHaveValue('Casey Jordan')
      await assertUI(classic.locator('#email')).toHaveValue('casey@')
      await mode('guided').click()
      await assertUI(emailPrompt).toHaveValue('casey@')
      await mode('classic').click()
      await assertUI(classic.locator('#email')).toHaveValue('casey@')
      const edited = { name: 'Casey Lane', email: 'casey@example.com', company: 'Example Kitchen' }
      for (const [field, value] of Object.entries(edited)) await classic.locator('#' + field).fill(value)
      await mode('guided').focus()
      await page.keyboard.press('Enter')
      await checkMode('guided', 'return')
      for (const value of Object.values(edited)) await assertUI(panel.getByRole('log')).toContainText(value)
      await mode('classic').click()
      await checkMode('classic', 'restored')
      for (const [field, value] of Object.entries(edited)) {
        await assertUI(classic.locator('#' + field)).toHaveValue(value)
      }
      assert.equal(new URL(page.url()).pathname, '/' + surface)
    } catch (error) {
      row.errors.push(error.message.slice(0, 900))
      await shot('failure').catch(() => {})
    }
  } finally {
    await context.close()
  }
  return row
}

try {
  await mkdir(out, { recursive: true })
  for (const job of cases) {
    const row = await review(job).catch(e => ({ ...job, errors: [e.message.slice(0, 900)] }))
    rows.push(row)
    console.log(row.errors.length ? 'FAIL' : 'PASS', job.surface, job.device, job.theme, ...row.errors)
  }
} finally {
  await browser.close()
}
const failed = rows.filter(row => row.errors.length).length
await writeFile(join(out, 'report.json'), JSON.stringify({ origin: base.origin, cases: rows.length, failed, rows }, null, 2) + '\n')
if (failed || rows.length !== cases.length) process.exitCode = 1
