import assert from 'node:assert/strict'
import test from 'node:test'
import { crewFmt, crewMoney } from '../src/components/crew/crewCurrency.ts'
import { pulseNumberLocale, salesSnapshot } from '../src/app/product/pulse/pulsePacing.ts'

test('mobile demo figures keep stable grouping and currency spacing on localized pages', () => {
  assert.equal(crewMoney('ur', 8280), 'Rs\u00a02,939,400')
  assert.equal(crewMoney('id', 8280), 'Rp\u00a0169.740.000')
  assert.equal(crewMoney('ms', 9000), 'RM\u00a053,100')
  assert.equal(crewFmt('ja', 1234567), '￥1,234,567')
  assert.equal(crewFmt('id', -1234.5, 2), '-Rp\u00a01.234,50')
  assert.equal(crewFmt('en', 1200.5, 2), '£1,200.50')
})

test('Bengali digits are consistent across the chart, goal, guest and phone displays', () => {
  const example = salesSnapshot('bn')
  const hour = (17).toLocaleString(pulseNumberLocale('bn'))
  assert.equal(hour, '১৭')
  assert.equal(example.guests, '২৮৭')
  for (const value of [example.goalValue, example.revenue, example.goalShare, crewMoney('bn', 420)]) {
    assert.match(value, /[০-৯]/u)
    assert.doesNotMatch(value, /[0-9]/)
  }
})
