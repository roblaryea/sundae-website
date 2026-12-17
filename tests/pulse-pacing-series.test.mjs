import assert from 'node:assert/strict'
import test from 'node:test'
import { pacingSeries, stops } from '../src/components/home/pacingSeries.ts'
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
