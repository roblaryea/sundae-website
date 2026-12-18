// Node 22. Run from the repository root against a preview or an already-running build.
// node scripts/visual-matrix.mjs --site website --base http://localhost:3000 --all
// node scripts/visual-matrix.mjs --site website --base http://localhost:3000 --spot
// --spot checks home, Product, Pulse and the Crew pages at 320/768/1440. --device mobile includes tablet.
// node scripts/visual-matrix.mjs --site pricing --base http://localhost:5181 --all --fixture __tests__/fixtures/published-policy-20261010.json
// Omit --all for a template sample. --reduced repeats with reduced motion instead of standard motion.
// --route /crew can be repeated for targeted runs. --dry-run lists the matrix without launching Chromium.
import { parseArgs } from 'node:util';
import { createRequire } from 'node:module';
import { resolve, join } from 'node:path';
import { mkdir, readFile, writeFile, appendFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const { values: opts } = parseArgs({ options: {
  site: {type: 'string'}, device: {type:'string'}, base: {type: 'string'}, route: {type: 'string', multiple: true},
  all: {type: 'boolean'}, spot: {type: 'boolean'}, fixture: {type: 'string'}, out: {type: 'string'},
  reduced: {type: 'boolean'}, workers: {type: 'string'}, 'dry-run': {type: 'boolean'},
} });
const pricing = opts.site === 'pricing';
assert(pricing || opts.site === 'website', 'Specify --site pricing or --site website');
assert(!opts.fixture || pricing, 'Only pricing can use a catalog fixture');
assert(!(opts.all && opts.route), 'Choose --all or use --route for a subset');
assert(!opts.spot || !(pricing || opts.all || opts.route), 'Use --spot alone on the website');
const base = new URL(opts.base);
assert(['https:', 'http:'].includes(base.protocol) && !base.username && !base.password && base.pathname === '/' && !base.search && !base.hash, '--base must be an HTTP(S) origin');
const workers = Number(opts.workers || 3);
assert(Number.isInteger(workers) && workers >= 1 && workers <= 8, 'Expected 1–8 workers');
const moneyFixture = opts.fixture && JSON.parse(await readFile(opts.fixture, 'utf8'));
const marketingSample = ['/', '/product', '/core', '/product/pulse', '/product/insights', '/crew', '/crew/scheduling',
  '/solutions/cloud-kitchens', '/resources/product-walkthroughs', '/blog', '/blog/restaurant-demand-forecasting-guide',
  '/tools/labor-cost', '/demo', '/faq', '/privacy'];
const crewModules = ['/crew/scheduling', '/crew/time-attendance', '/crew/payroll', '/crew/people', '/crew/people-intelligence'];
const spotRoutes = ['/', '/product/pulse', '/product', '/crew', ...crewModules];
const routes = opts.route || (pricing ? ['/', '/simulator'] : opts.spot ? spotRoutes : opts.all
  ? JSON.parse(await readFile(new URL('./website-routes.json', import.meta.url), 'utf8')) : marketingSample);
assert(routes.length && new Set(routes).size === routes.length && routes.every(path => new URL(path, base).pathname === path && path.startsWith('/')), 'Check route list');
assert(!opts.device || ['mobile','desktop'].includes(opts.device), 'Unknown device');
const jobs = [];
const viewports = opts.spot ? [[320,720], [768,1024], [1440,900]] : [[390,844], [1280,720]];
for (const [width, height] of viewports) {
  if (opts.device && (width < 1280 ? 'mobile' : 'desktop') !== opts.device) continue;
  for (const theme of ['light', 'dark']) {
    for (const path of routes) jobs.push({width, height, theme, path});
  }
}
const expected = jobs.length;
const output = resolve(opts.out || 'test-results/visual-matrix', opts.site, opts.reduced ? 'reduced' : 'standard');
const out = opts.spot ? join(output, 'spot', opts.device || 'all') : output;
console.log(opts.site, base.origin, jobs.length, 'cases in', out);
if (opts['dry-run']) {
  console.log('Routes:', routes.join(' '));
  console.log('Viewports:', [...new Set(jobs.map(job => job.width + 'x' + job.height))].join(' '));
  process.exit(0);
}

const { chromium, expect } = createRequire(resolve('package.json'))('@playwright/test');
const browser = await chromium.launch();
const rows = [];
const log = join(out, 'progress.ndjson');
await mkdir(out, {recursive:true});
await writeFile(log, '');
const dialog = page => page.getByRole('dialog', {name:/cookie consent/i});
const themeSwitch = (page, theme) => page.locator('button[aria-label="Switch to ' + theme + ' mode"]:visible').first();
const hasTheme = async (page, target) => {
  await expect.poll(() => page.evaluate(() => {
    const root = document.documentElement;
    return root.classList.contains('light') ? 'light' : 'dark';
  })).toBe(target);
};

// Collect dimensions after loading and after interactions. Check visible content independently
// from the root width, since overflow:hidden can conceal a clipped heading.
async function geometry(page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const root = document.documentElement;
    const heading = [...document.querySelectorAll('h1')].find(h => h.getClientRects().length);
    const rect = heading?.getBoundingClientRect();
    return {
      width: innerWidth, scrollWidth: root.scrollWidth, height: root.scrollHeight,
      heading: heading?.innerText.trim(), left: rect?.left, right: rect?.right,
      bg: getComputedStyle(document.body).backgroundColor,
      broken: [...document.images].filter(img => img.complete && img.currentSrc && img.getClientRects().length && !img.naturalWidth)
        .map(i => new URL(i.currentSrc).pathname).slice(0,8),
    };
  });
}

async function menu(page, row, shot) {
  const mobile = row.width < 1280;
  const opener = page.locator(pricing ? 'button[aria-controls="pricing-site-menu"]' : 'button[aria-controls="mobile-menu"]');
  if (mobile) {
    await opener.focus();
    await page.keyboard.press('Enter');
    await expect(opener).toHaveAttribute('aria-expanded', 'true');
    const drawer = page.getByRole('dialog');
    await expect(drawer.getByRole('link', {name:'Pricing',exact:true})).toBeVisible();
    if (!pricing) {
      for (const name of ['Products','Solutions','Resources']) {
        const trigger = drawer.getByRole('button', {name,exact:true});
        await trigger.click();
        await expect(trigger).toHaveAttribute('aria-expanded','true');
        await shot('drawer-' + name);
        await trigger.click();
        await expect(trigger).toHaveAttribute('aria-expanded','false');
      }
    }
    await shot('drawer');
  } else if (!pricing) {
    const desktop = page.locator('[data-site-navigation="desktop"]');
    for (const label of ['Products', 'Solutions', 'Resources']) {
      const button = desktop.getByRole('button', {name:label,exact:true});
      await button.focus();
      if ((await button.getAttribute('aria-expanded')) !== 'true') await page.keyboard.press('Enter');
      await expect(button).toHaveAttribute('aria-expanded','true');
      const pane = button.locator('..');
      await expect(pane.getByRole('link').first()).toBeVisible();
      await shot(label);
      await page.keyboard.press('Escape');
      await expect(button).toHaveAttribute('aria-expanded','false');
    }
  } else {
    await expect(page.locator('[data-site-navigation="desktop"]').getByRole('link',{name:'Pricing',exact:true})).toBeVisible();
  }
  const other = row.theme === 'light' ? 'dark' : 'light';
  await themeSwitch(page,other).click();
  await hasTheme(page,other);
  await themeSwitch(page,row.theme).click();
  await hasTheme(page,row.theme);
  if (mobile) {
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
    await expect(opener).toHaveAttribute('aria-expanded','false');
  }
}

async function pricingFlow(page, row, shot) {
  const id = name => page.getByTestId(name);
  const count = id('location-count');
  await count.fill('5');
  await count.press('Tab');
  await expect(count).toHaveValue('5');
  const choice = id('mobile-core-plan');
  if (await choice.isVisible()) await choice.selectOption('core_margin');
  else await id('select-core_margin').click();
  await expect(id('select-core_margin')).toHaveAttribute('aria-pressed','true');
  const compare = id('plan-comparison-details');
  const summary = compare.locator('summary');
  if (await summary.isVisible() && !(await compare.evaluate(el => el.open))) await summary.click();
  if (await id('comparison-plan').isVisible()) await id('comparison-plan').selectOption('core_growth');
  await expect(id('select-core_margin')).toHaveAttribute('aria-pressed','true');
  await shot('comparison');
  await page.getByRole('button', {name:/^Review( .*)?$/i}).last().click();
  await expect(page).toHaveURL(/\/simulator(?:[?#].*)?$/);
  await expect(id('step-region')).toContainText(/Margin/);
  await expect(id('basket-total')).toContainText(/\d/);
  row.quote = await id('basket-total').innerText();
  if (moneyFixture?.version?.versionName === 'v1.8.2-policy-20261009') await expect(id('basket-total')).toContainText('$2,630');
  await shot('review');
}

// Let the layout and IntersectionObserver settle before capturing a section.
// Every playback transition below waits on media or control state, never a fixed sleep.
async function center(section) {
  await section.evaluate(async element => {
    element.scrollIntoView({block:'center', behavior:'instant'});
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    // Let short entrance transitions finish before photographing the selected state.
    const transitions = element.getAnimations({subtree:true}).filter(animation =>
      animation.playState === 'running' && animation.effect?.getComputedTiming().endTime <= 1000);
    await Promise.allSettled(transitions.map(animation => animation.finished));
  });
}

async function walkthrough(page, row, shot, backdrop) {
  const trigger = page.locator('button[data-sales-film]');
  const modal = page.locator('dialog[data-sales-dialog]');
  const movie = modal.locator('video[data-native-video="sales"]');
  await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
  await expect(movie).toHaveCount(0);
  await trigger.click();
  await expect(modal).toBeVisible();
  await expect(backdrop).toHaveJSProperty('paused',true);
  await expect(modal).toHaveAccessibleName(/\S/);
  await expect(modal.locator('[data-sales-close]')).toBeFocused();
  await expect(modal.getByRole('link').filter({visible:true}).last()).toHaveAttribute('href','/resources/product-walkthroughs#sales');
  const supportsSales = await page.evaluate(() =>
    !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"'));
  if (supportsSales) {
    await expect(movie).toBeVisible();
    await expect(movie).toHaveJSProperty('controls',true);
    await expect(movie.locator('track[kind=captions][src]')).toHaveCount(1);
    await expect.poll(() => movie.evaluate(el => el.readyState >= 2 && el.videoWidth > 0 && !el.paused && el.currentTime > 0),
      {timeout:15000, message:'Sales video did not start after the explicit request'}).toBe(true);
    row.sales = 'playing';
  } else {
    // Some Chromium builds do not include H.264/AAC decoders.
    await expect(modal.getByRole('status')).toBeVisible();
    await expect(modal.locator('button:not([data-sales-close])')).toBeEnabled();
    await modal.locator('summary').click();
    await expect(modal.locator('details p').first()).toBeVisible();
    row.sales = 'transcript (no H.264/AAC decoder)';
  }
  await expect(backdrop).toHaveJSProperty('paused',true);
  await shot('sales');
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(movie).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.mouse.move(1, 1);
  await expect(backdrop).toHaveJSProperty('paused',!!opts.reduced);
}

async function stageSequence(page, row, shot, kind) {
  const recovery = kind === 'recovery';
  const attribute = 'data-' + kind + '-stage';
  const root = page.locator((recovery ? '.service-intro' : '#pulse-live ') + '[' + attribute + ']');
  const buttons = root.locator('[data-' + kind + '-stops] button');
  const playback = root.locator('[data-' + kind + '-play]');
  const film = root.locator('.service-scene video');
  const stages = recovery ? [1,2,3,4,0] : [1,2,0];
  const records = [];
  row[kind] = records;
  await expect(root).toBeVisible();
  await expect(buttons).toHaveCount(stages.length);
  await center(root);
  // A pointer left over from a menu interaction may now sit over the example.
  // Test automatic play only after the visitor has moved away from its controls.
  await page.mouse.move(1, 1);
  if (opts.reduced) {
    await expect(playback).toBeHidden();
    await expect(root).toHaveAttribute(attribute,'0');
  } else {
    await expect(playback).toBeVisible();
  }
  if (recovery) {
    await expect(film).toBeVisible();
    await expect(film).toHaveCSS('object-fit','cover');
    await expect(film).toHaveJSProperty('muted',true);
    await expect(film).toHaveAttribute('poster',/\S/);
    const box = await film.boundingBox();
    const figure = await root.locator('figure').boundingBox();
    assert(box && figure && box.x <= figure.x && box.x + box.width >= figure.x + figure.width - 1,
      'Dining room does not cover the recovery loop');
    assert(box.width >= row.width * (row.width <= 768 ? .99 : .66) && box.x + box.width >= row.width - 1,
      'Dining room is inset from the viewport edge');
    if (opts.reduced) await expect(film).toHaveJSProperty('paused',true);
    else {
      await expect.poll(() => film.evaluate(el => !el.paused && el.readyState >= 2),
        {timeout:15000, message:'Hero film did not start in view'}).toBe(true);
      if (row.width >= 1280) {
        await root.locator('.service-visual').hover();
        await expect(film).toHaveJSProperty('paused',true);
        await page.mouse.move(1,1);
        await expect(film).toHaveJSProperty('paused',false);
      }
    }
    await walkthrough(page,row,shot,film);
    if (!opts.reduced) {
      await buttons.first().focus();
      await expect(film).toHaveJSProperty('paused',true);
      await playback.click();
      await page.mouse.move(1,1);
      await expect(film).toHaveJSProperty('paused',false);
    }
  }
  for (const stage of stages) {
    const choice = buttons.nth(stage);
    await expect(choice).toHaveAccessibleName(/\S/);
    await choice.click();
    await expect(root).toHaveAttribute(attribute,String(stage));
    await expect(choice).toHaveAttribute('aria-pressed','true');
    await expect(root.locator('[data-' + kind + '-stops] button[aria-pressed=true]')).toHaveCount(1);
    if (recovery) {
      await expect(film).toHaveJSProperty('paused',true);
      const note = root.locator('figcaption span[aria-hidden=false]');
      await expect(note).toBeVisible();
      await expect(choice).toHaveAccessibleDescription(/\S/);
      const caption = await note.innerText();
      assert(caption.trim() && !records.some(item => item.caption === caption), 'Recovery caption did not change');
      records.push({stage,caption});
    } else {
      const record = {stage};
      for (const field of ['actual','expected','goal','delta']) {
        const attr = 'data-pacing-' + field;
        const value = await root.locator('[' + attr + ']').getAttribute(attr);
        assert(/^-?\d+$/.test(value), 'Missing numeric Pulse ' + field);
        record[field] = Number(value);
      }
      assert.equal(record.actual - record.expected, record.delta, 'Pulse pace and sales disagree');
      assert(record.actual > 0 && record.actual < record.expected && record.expected < record.goal, 'Unexpected Pulse values');
      await expect(root.locator('[data-pacing-chart]')).toBeVisible();
      await expect(root.locator('[data-pacing-chart]')).toHaveAccessibleName(/\S/);
      await expect(root.locator('[data-pacing-coach]')).toHaveAttribute('aria-live','polite');
      records.push(record);
    }
    await center(recovery && row.width <= 768 ? root.locator('figure') : root);
    const clipped = await buttons.evaluateAll(items => items.some(item => {
      const box = item.getBoundingClientRect();
      return !box.width || box.left < -1 || box.right > innerWidth + 1;
    }));
    assert(!clipped, kind + ' stage control clipped or hidden');
    await shot(kind + '-' + stage);
    await expect(root).toHaveAttribute(attribute,String(stage));
  }
  if (!recovery) {
    const plot = root.locator('[data-pacing-chart]');
    const cursor = plot.getByRole('slider');
    const value = plot.locator('[data-pacing-readout]');
    await cursor.click();
    await expect(value).toContainText(/6:(35|40)\s*PM/);
    await expect(cursor).toHaveAccessibleName(/\S/);
    await cursor.focus();
    await cursor.press('Home');
    await expect(value).toContainText('6:00 PM');
    await cursor.press('ArrowRight');
    await expect(value).toContainText('6:05 PM');
    await cursor.press('End');
    await expect(value).toContainText('7:15 PM');
    await cursor.press('Escape');
    await expect(value).toHaveCount(0);
    const [first, middle, last] = [...records].sort((a,b) => a.stage - b.stage);
    assert(first.goal === middle.goal && middle.goal === last.goal, 'Pulse goal changed');
    assert(first.actual < middle.actual && middle.actual < last.actual, 'Pulse cumulative sales did not advance');
    assert(first.delta < middle.delta && middle.delta < last.delta, 'Pulse shortfall did not narrow');
  }
  if (!opts.reduced) {
    // The last manual selection is the first stop, leaving both stories paused.
    await expect(playback).toHaveAccessibleName(/play|resume/i);
    await playback.click();
    await expect(playback).toHaveAccessibleName(/pause/i);
    if (recovery) await expect(film).toHaveJSProperty('paused',false);
    await playback.click();
    await expect(playback).toHaveAccessibleName(/play|resume/i);
    if (recovery) await expect(film).toHaveJSProperty('paused',true);
  }
}

async function shiftComparison(page, shot) {
  const details = page.locator('details#shift-comparison');
  const nested = await details.count() > 0;
  if (nested && !(await details.evaluate(el => el.open))) {
    await details.locator(':scope > summary').click();
    await expect(details).toHaveJSProperty('open',true);
  }
  const sandbox = nested ? details : page.locator('main');
  const stops = sandbox.locator('[data-shift-stops] button');
  const range = sandbox.getByRole('slider');
  const modes = sandbox.locator('[role=group]:not([data-shift-stops]) > button[aria-pressed]');
  await expect(stops).toHaveCount(3);
  await expect(range).toBeVisible();
  await expect(modes).toHaveCount(2);
  for (const mode of [1,0]) {
    await modes.nth(mode).click();
    await expect(modes.nth(mode)).toHaveAttribute('aria-pressed','true');
  }
  const values = new Set();
  for (const stage of [1,2,0]) {
    await stops.nth(stage).click();
    await expect(stops.nth(stage)).toHaveAttribute('aria-pressed','true');
    values.add(await range.inputValue());
    await center(nested ? details : range);
    await shot('timeline-' + stage);
  }
  assert.equal(values.size,3,'Shift presets did not move the slider');
  const before = Number(await range.inputValue());
  await range.press('ArrowRight');
  await expect.poll(async () => Number(await range.inputValue())).toBeGreaterThan(before);
  if (opts.reduced) await expect(sandbox.getByRole('button',{name:'Play',exact:true})).toBeHidden();
  else {
    await sandbox.getByRole('button',{name:'Play',exact:true}).click();
    await sandbox.getByRole('button',{name:'Pause',exact:true}).click();
    await expect(sandbox.getByRole('button',{name:'Play',exact:true})).toBeVisible();
  }
}

// Test the bounds of the visible control or illustration, since containers may
// suppress horizontal page overflow while cutting off the content inside them.
async function fitsViewport(element) {
  await expect(element).toBeVisible();
  await expect.poll(() => element.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return rect.left >= -1 && rect.right <= innerWidth + 1;
  }), {message: 'Content extends beyond the viewport: ' + element}).toBe(true);
}

async function disclosure(item, shot, label) {
  const summary = item.locator(':scope > summary');
  await center(summary);
  if (await item.evaluate(el => el.open)) await summary.click();
  await summary.press('Enter');
  await expect(item).toHaveJSProperty('open',true);
  await center(item);
  await fitsViewport(item);
  const contents = await item.innerText();
  assert(contents.trim().length > (await summary.innerText()).trim().length, 'Empty disclosure in ' + label);
  await shot(label);
  await summary.click();
  await expect(item).toHaveJSProperty('open',false);
}

async function crewDisclosures(section, shot, label) {
  const items = section.locator('details');
  await expect(items).toHaveCount(6);
  for (const index of [1,5]) await disclosure(items.nth(index),shot,label + '-' + (index + 1));
}

async function scenario(group, readout, shot, label) {
  const choices = group.locator('button[aria-pressed]');
  const count = await choices.count();
  assert(count >= 2, 'Missing options in ' + label);
  const results = new Set();
  for (let step = 1; step <= count; step++) {
    const choice = choices.nth(step % count);
    await center(choice);
    await fitsViewport(choice);
    await expect(choice).toHaveAccessibleName(/\S/);
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed','true');
    await expect(group.locator('button[aria-pressed=true]')).toHaveCount(1);
    await center(readout);
    await fitsViewport(readout);
    const result = (await readout.innerText()).trim();
    assert(result && !results.has(result), 'Unchanged readout in ' + label);
    results.add(result);
    await shot(label + '-' + (step % count));
  }
  return results.size;
}

async function productExplorer(page, row, shot) {
  const explorer = page.locator('[data-core-explorer]');
  const products = ['pulse','benchmarking','watchtower','insights','intelligence','foresight'];
  await expect(explorer.locator('button[data-product]')).toHaveCount(products.length);
  row.scenarios = {};
  for (const slug of products) {
    const product = explorer.locator('button[data-product="' + slug + '"]');
    await center(product);
    await product.click();
    await expect(product).toHaveAttribute('aria-pressed','true');
    await expect(page).toHaveURL(url => url.hash === '#' + slug);
    await expect(explorer.locator('button[data-product][aria-pressed=true]')).toHaveCount(1);
    const destination = explorer.locator('a[data-module-link]:visible');
    await expect(destination).toHaveAttribute('href','/product/' + slug);
    await expect(destination).toHaveAccessibleName(/\S/);
    const scene = explorer.locator('[data-scenario]:visible');
    await expect(scene).toHaveAttribute('data-scenario',slug);
    row.scenarios[slug] = await scenario(scene,scene.locator('[data-readout]'),shot,slug);
    await disclosure(explorer.locator('details:visible'),shot,slug + '-features');
  }
}

async function crewHub(page, shot) {
  const nav = page.locator('[data-crew-nav]');
  for (const path of crewModules) await expect(nav.locator('a[href="' + path + '"]')).toBeVisible();
  const gallery = page.locator('[data-crew-gallery]');
  const buttons = gallery.locator('button[aria-pressed]');
  await expect(buttons).toHaveCount(3);
  for (const i of [1,2,0]) {
    const kind = ['tasks','logbook','tips'][i];
    const button = buttons.nth(i);
    await center(button);
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    await expect(gallery.locator('button[aria-pressed=true]')).toHaveCount(1);
    const figure = gallery.locator('[data-native-proof="' + kind + '"]');
    await center(figure);
    await fitsViewport(figure);
    const image = figure.locator('img:visible').first();
    await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0),
      {timeout:15000, message:'Crew proof did not load for ' + kind}).toBe(true);
    await expect(gallery.locator('a[href="/images/product/native-2026-11-16/' + kind + '.png"]')).toBeVisible();
    await shot('crew-' + kind);
  }
  await crewDisclosures(page.locator('[data-crew-packages]'),shot,'crew-package');
}

async function crewModule(page, row, shot) {
  const chart = page.locator('[data-crew-chart]');
  await expect(chart).toHaveAttribute('data-crew-chart',row.path.split('/').pop());
  await fitsViewport(chart);
  await crewDisclosures(page.locator('[data-crew-features]'),shot,'crew-feature');

  const phone = page.locator('[data-phone-carousel]');
  const screens = page.locator('[data-phone-screen]');
  const count = ['/crew/time-attendance','/crew/scheduling'].includes(row.path) ? 2 : 3;
  await expect(screens).toHaveCount(count);
  await center(phone);
  await fitsViewport(phone);
  const selected = async index => {
    await expect(page.locator('[data-phone-screen][aria-current=true]')).toHaveAttribute('data-phone-screen',String(index + 1));
    // Announcing the new screen is not enough. Check the actual snap position
    // after either a keyboard command or the smooth scroll from a button.
    await expect.poll(() => phone.evaluate((el,i) => Math.abs(Math.abs(el.scrollLeft) - i * el.clientWidth),index)).toBeLessThan(2);
  };
  await selected(0);
  if (row.path === '/crew/time-attendance') {
    const clock = phone.locator('[data-phone-clock]');
    const before = await clock.getAttribute('aria-pressed');
    assert(['false','true'].includes(before), 'Clock requires a check-in state');
    await clock.click();
    await expect(clock).toHaveAttribute('aria-pressed',String(before === 'false'));
    await shot('clock-change');
    await clock.click();
    await expect(clock).toHaveAttribute('aria-pressed',before);
  }
  for (let i = 0; i < count; i++) {
    if (i) await page.locator('[data-phone-next]').click();
    await selected(i);
    await center(phone);
    await shot('phone-' + (i + 1));
    // All of these actions use isolated sample data. Confirm both the visible
    // change and the return path, including controls below the phone fold.
    const active = phone.locator('[role="group"]:not([inert]) > [data-crew-screen]');
    await expect(active).toHaveCount(1);
    const name = await active.getAttribute('data-crew-screen');
    const toggles = {Scheduling: 1, SchedulingManager: 2, Timesheet: 1, TimeOff: 1};
    if (Object.hasOwn(toggles,name)) {
      const actions = active.locator('button[aria-pressed]');
      await expect(actions).toHaveCount(toggles[name]);
      const initial = await active.innerText();
      for (const button of await actions.all()) {
        await button.click();
        await expect(button).toHaveAttribute('aria-pressed','true');
      }
      assert.notEqual(await active.innerText(),initial,'No visible change after ' + name);
      await shot('action-' + name);
      for (const button of await actions.all()) await button.click();
      await expect.poll(() => active.innerText()).toBe(initial);
    }
  }
  await page.locator('[data-phone-previous]').click();
  await selected(count - 2);
  for (const [key,index] of [['Home',0],['ArrowRight',1],['ArrowLeft',0],['End',count-1]]) {
    await phone.press(key);
    await selected(index);
  }
  row.phoneScreens = count;
}

async function check(job) {
  const {width,height,theme,path} = job;
  const row = {...job, errors:[], console:[], images:[]};
  const context = await browser.newContext({
    viewport:{width,height}, isMobile:width<=768, hasTouch:width<=768, locale:'en-US',
    colorScheme:theme, reducedMotion:opts.reduced ? 'reduce' : 'no-preference', serviceWorkers:'block',
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror', error => row.errors.push(error.message.slice(0,300)));
    page.on('console', msg => {
      if (msg.type() !== 'error') return;
      const message = msg.text().slice(0,300);
      row.console.push(message);
      if (!message.startsWith('Failed to load resource:')) row.errors.push(message);
    });
    page.on('response', res => {
      const url = new URL(res.url());
      if (url.origin === base.origin && res.status() >= 400 && ['document','stylesheet','script','font','image','media'].includes(res.request().resourceType()))
        row.errors.push(res.status() + ' ' + url.pathname);
    });
    // Vercel serves this analytics library at the edge. A local Next server has
    // no such asset. Keep the real script and network checks on hosted builds.
    if (!pricing && ['localhost','127.0.0.1'].includes(base.hostname)) {
      await page.route(base.origin + '/_vercel/insights/script.js*', route =>
        route.fulfill({ status:200, contentType:'application/javascript', body:'/* local review */' }));
    }
    if (moneyFixture) await page.route('**/api/pricing/catalog/active*', route => route.fulfill({json:moneyFixture}));
    // Seed only once in this disposable context, leaving in-app preference changes observable.
    await context.addCookies([{name:'sundae_theme', value:theme, url:base.href}, ...(path === '/' ? [] : [{name:'sundae_cookie_consent',value:'declined',url:base.href}])]);
    await page.addInitScript(({path,theme,reduced}) => {
      if (window.top !== window) return;
      // Record every start, including script-driven playback that never sets autoplay.
      if (reduced) {
        window.unrequestedVideoStarts = 0;
        document.addEventListener('play', event => {
          const video = event.target;
          if (video instanceof HTMLVideoElement && !video.closest('[data-sales-dialog]')) window.unrequestedVideoStarts++;
        }, true);
      }
      if (!localStorage.getItem('sundae-theme')) localStorage.setItem('sundae-theme',theme);
      if (path !== '/') localStorage.setItem('sundae_cookie_consent','declined');
    }, {path,theme,reduced:!!opts.reduced});
    const file = [width,theme,path === '/' ? 'home' : path.slice(1).replaceAll('/','_')].join('-');
    const shot = async label => {
      const name = file + '-' + label + '.jpg';
      await page.screenshot({path:join(out,name),type:'jpeg',quality:82,timeout:12000});
      row.images.push(name);
    };
    try {
      const response = await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded',timeout:45000});
      assert(response?.ok(), 'Navigation status ' + response?.status());
      assert.equal(new URL(page.url()).pathname.replace(/\/$/,''), path.replace(/\/$/,''), 'Unexpected redirect');
      if (!pricing && path === '/') {
        // Read the initial render before the first automatic step or any menu interaction.
        await expect(page.locator('.service-intro[data-recovery-stage]')).toHaveAttribute('data-recovery-stage','0');
        await expect(page.locator('[data-recovery-stops] button').first()).toHaveAttribute('aria-pressed','true');
        await expect(page.locator('.service-intro h1#brand-signature')).toBeVisible();
      }
      await expect(page.locator('h1:visible').first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await hasTheme(page,theme);
      if (pricing && path === '/') await expect(page.getByTestId('location-count')).toBeEnabled({timeout:20000});
      if (path === '/') {
        const banner = dialog(page);
        await expect(banner).toBeVisible();
        await geometry(page);
        await shot('first-visit');
        const overlap = await banner.evaluate(el => {
          const b = el.getBoundingClientRect();
          return [...document.querySelectorAll('main a,main button,[data-testid="location-count"]')].filter(a => {
            const r = a.getBoundingClientRect();
            return /book (?:a )?demo|review/i.test(a.innerText || '') || a.id === 'buyer-locations'
              ? r.width > 0 && r.top >= 0 && r.bottom <= innerHeight && r.top < b.bottom && r.bottom > b.top && r.right > b.left && r.left < b.right : false;
          }).map(a => a.innerText || a.id);
        });
        if (overlap.length) row.errors.push('Consent overlaps ' + overlap.join(', '));
        await banner.getByRole('button',{name:'Decline',exact:true}).click();
        await expect(banner).toBeHidden();
      }
      await page.waitForLoadState('load',{timeout:20000});
      if (['/demo', '/contact', '/get-started'].includes(path)) {
        await expect(page.locator('[data-guided-booking] input[autocomplete="name"]')).toBeEditable();
      }
      if (path === '/diagnostic') await expect(page.locator('[data-guided-diagnostic]')).toBeVisible();
      row.layout = await geometry(page);
      await shot('top');
      assert(row.layout.heading && !/^(404|500)\b/.test(row.layout.heading), 'Empty or error heading');
      assert(row.layout.left >= -1 && row.layout.right <= width + 1, 'Heading outside viewport');
      assert.equal(row.layout.width,width,'Incorrect mobile viewport');
      if (row.layout.broken.length) row.errors.push('Visible broken images: ' + row.layout.broken.join(', '));
      if (row.layout.scrollWidth > width+1) row.errors.push('Page overflow');
      if (path === '/') {
        await menu(page,row,shot);
        if (pricing) await pricingFlow(page,row,shot);
        else await stageSequence(page,row,shot,'recovery');
      }
      if (!pricing && (path === '/' || path === '/product/pulse')) {
        await stageSequence(page,row,shot,'pacing');
        if (path === '/product/pulse') await shiftComparison(page,shot);
      }
      if (path === '/diagnostic') {
        const chat = page.locator('[data-guided-diagnostic]');
        await expect(chat).toBeVisible();
        await chat.locator('[data-lead-mode="classic"]').click();
        const backToChat = page.locator('[data-lead-mode="guided"]');
        await expect(backToChat).toBeVisible();
        await shot('classic');
        await backToChat.click();
        await expect(chat).toBeVisible();
        await shot('guided');
      }
      const examples = page.locator('[data-operating-example]');
      const crew = !pricing && (path === '/crew' || crewModules.includes(path));
      const pairedStory = !pricing && (path === '/' || path === '/product');
      const shift = crew || pairedStory;
      if (shift) await expect(examples).toHaveCount(pairedStory ? 2 : 1);
      row.exampleSteps = 0;
      for (const [exampleIndex, example] of (await examples.all()).entries()) {
        const controlsPricing = !pricing && path === '/product'
          && await example.evaluate(element => Boolean(element.closest('.restaurant-opening')));
        const display = example.locator('[aria-live="polite"][aria-atomic="true"]');
        const source = example.locator('details');
        const sources = new Set();
        if (await source.count()) await source.locator('summary').click();
        const controls = example.locator('button[aria-pressed]');
        if (shift) await expect(controls).toHaveCount(3);
        const seen = new Set();
        for (const choice of await controls.all()) {
          await choice.click();
          await expect(choice).toHaveAttribute('aria-pressed','true');
          await expect(example.locator('button[aria-pressed="true"]')).toHaveCount(1);
          const content = await display.innerText();
          assert(content.trim() && !seen.has(content), 'No change in the example');
          seen.add(content);
          if (controlsPricing) {
            const pricingLink = page.locator('.restaurant-opening a[href*="/simulator?"]');
            await expect(pricingLink).toContainText((await choice.innerText()).trim());
            const target = new URL(await pricingLink.getAttribute('href'),base);
            const intent = JSON.parse(Buffer.from(target.searchParams.get('cfg'),'base64url').toString());
            assert.equal(intent.layer,['core','crew','both'][seen.size - 1], 'Pricing link has the wrong product selection');
          }
          if (shift) {
            await center(display);
            await fitsViewport(display);
            await fitsViewport(choice);
            await shot('shift-' + (exampleIndex + 1) + '-' + seen.size);
          }
          if (await source.count()) {
            const detail = source.locator('p');
            await expect(detail).toBeVisible();
            const cited = await detail.innerText();
            assert(cited.trim() && !sources.has(cited), 'Source does not follow the active example');
            sources.add(cited);
          }
          row.exampleSteps++;
        }
        if (!shift) await shot('example-' + row.exampleSteps);
      }
      if (crew && path === '/crew') await crewHub(page,shot);
      else if (crew) await crewModule(page,row,shot);
      if (!pricing && path === '/product') await productExplorer(page,row,shot);
      if (!pricing && path === '/product/watchtower') {
        row.signals = await scenario(page.locator('[data-market-signals]'),page.locator('[data-market-detail]'),shot,'market');
      }
      if (opts.all || opts.spot || path === '/') {
        for (const fraction of [0.5,1]) {
          await page.evaluate(n => window.scrollTo({top:n*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'}),fraction);
          const sample = await geometry(page);
          if (sample.scrollWidth > width+1) row.errors.push('Overflow at scroll ' + fraction);
          if (sample.broken.length) row.errors.push('Broken image at scroll ' + fraction + ': ' + sample.broken.join(', '));
        }
      }
      if (opts.reduced) {
        row.moving = await page.evaluate(() => window.unrequestedVideoStarts);
        if (row.moving) row.errors.push('Video autoplays despite reduced-motion preference');
      }
      await hasTheme(page,theme);
    } catch (error) {
      row.errors.push(error.message.slice(0,750));
    }
    if (row.errors.length) await shot('failure').catch(()=>{});
  } finally {
    await context.close();
  }
  return row;
}

async function run() {
  const job = jobs.shift();
  if (!job) return;
  const row = await check(job).catch(e => ({...job, errors:[e.message.slice(0,750)]}));
  rows.push(row);
  await appendFile(log, JSON.stringify(row)+'\n');
  if (row.errors.length) console.error('FAIL', row.path, row.theme, row.width, row.errors);
  if (rows.length % 20 === 0) console.log('Checked', rows.length);
  return run();
}
try {
  await Promise.all(Array.from({length:workers},run));
} finally {
  await browser.close();
}
const report = {
  site:opts.site, origin:base.origin, motion:opts.reduced ? 'reduced':'standard', fixture:opts.fixture ?? null,
  cases:rows.length, failed:rows.filter(r=>r.errors.length).length, rows,
};
await writeFile(join(out,'report.json'), JSON.stringify(report,null,2)+'\n');
console.log(report.cases, 'checked,', report.failed, 'failed. Inspect screenshots and report.json in',out);
if (report.failed || report.cases !== expected) process.exitCode=1;
