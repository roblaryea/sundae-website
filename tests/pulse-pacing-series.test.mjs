import assert from 'node:assert/strict'
import test from 'node:test'
import { formatPacingSeries, pacingSeries, stops } from '../src/components/home/pacingSeries.ts'
import { pacingLabels } from '../src/components/home/pacingLabels.ts'
import { shiftCopy } from '../src/components/home/shiftCopy.ts'
import { currencyByLocale } from '../src/components/home/heroDashboardCopy.ts'

test('each Pulse stop shows cumulative sales to that minute and a separate daily goal', () => {
  assert.deepEqual(stops, [75, 79, 95])
  const views = stops.map((_, i) => pacingSeries(i, 1))
  assert.deepEqual(views.map(v => [v.end.actual, v.end.expected, v.delta, v.goal]), [
    [12960, 13680, -720, 18200], [13160, 13840, -680, 18200], [14550, 14700, -150, 18200],
  ])
  for (const view of views) {
    assert.equal(view.end.minute, view.now)
    assert.equal(view.end.x, 100)
    assert.equal(view.points.length, views[2].points.filter(p => p.minute <= view.now).length)
    for (const [i, p] of view.points.entries()) {
      assert.equal(p.actual, views[2].points[i].actual)
      assert.equal(p.expected, views[2].points[i].expected)
      assert.ok(p.actualY >= 0 && p.actualY <= 100 && p.expectedY >= 0 && p.expectedY <= 100)
      if (i) assert.ok(p.actual >= view.points[i - 1].actual && p.minute > view.points[i - 1].minute)
    }
  }
})

test('all localized examples reconcile displayed sales and deltas after rounding', () => {
  assert.deepEqual(Object.keys(pacingLabels).sort(), Object.keys(shiftCopy).sort())
  for (const [locale, currency] of Object.entries(currencyByLocale)) {
    assert.ok(pacingLabels[locale].every(text => text.length))
    for (const scale of [currency.scale, 18800 / 5120, 1560 / 5120]) {
      for (const index of stops.keys()) {
        const view = pacingSeries(index, scale)
        assert.equal(view.delta, view.end.actual - view.end.expected)
        assert.ok(view.end.actual < view.end.expected && view.end.expected < view.goal)
      }
    }
  }
})

test('the server supplies every localized Pulse label, including all slider points and recovery', () => {
  for (const [locale, { code, scale }] of Object.entries(currencyByLocale)) {
    const sample = Math.round(5120 * scale)
    const display = JSON.parse(JSON.stringify(formatPacingSeries(locale, code, scale, sample)))
    const money = new Intl.NumberFormat(locale, {
      style: 'currency', currency: code, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
    })
    assert.equal(display.recovery, money.format(sample))
    for (let stage = 0; stage < stops.length; stage++) {
      const data = pacingSeries(stage, scale)
      for (const tick of data.ticks) assert.ok(display.ticks[tick])
      for (const minute of [0, 30, 60, ...stops]) assert.ok(display.times[minute])
      for (const point of data.points) {
        assert.ok(display.times[point.minute])
        for (const value of [point.actual, point.expected, data.delta, data.goal]) {
          assert.equal(display.amounts[value], money.format(value))
        }
      }
    }
  }
  const ar = formatPacingSeries('ar-AE', 'AED', 18800 / 5120, 18800)
  assert.ok(ar.times[75].includes('م'))
  assert.equal(formatPacingSeries('en-US', 'USD', 1).recovery, null)
})
