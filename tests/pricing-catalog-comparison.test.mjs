import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import { normalizeCatalogComparison } from '../scripts/lib/catalog-comparison.mjs'
const saved = JSON.parse(fs.readFileSync('src/lib/pricing/catalogSnapshot.json', 'utf8'))
const changed = mutate => { const copy = structuredClone(saved); mutate(copy); return normalizeCatalogComparison(copy) }
const expected = normalizeCatalogComparison(saved)
test('catalogue parity accepts reordered keyed module rows without rewriting display source', () => {
  const order = saved.modules.map(m => m.id)
  assert.deepEqual(changed(c => c.modules.reverse()), expected)
  assert.deepEqual(saved.modules.map(m => m.id), order)
})
for (const [name, mutate] of [
  ['location-band price', c => c.modules[0].locationBands[0][1]++],
  ['package inclusion', c => c.tiers[0].includedModuleIds.push('not-in-this-package')],
  ['Watchtower eligibility', c => c.tiers[0].allowsWatchtower = !c.tiers[0].allowsWatchtower],
  ['ordered location bands', c => c.modules.find(m => m.locationBands.length > 1).locationBands.reverse()],
]) test(`catalogue parity still rejects changed ${name}`, () => {
  assert.throws(() => assert.deepEqual(changed(mutate), expected))
})

import { publicEstimates } from '../src/lib/pricing/publicEstimates.mjs'
const release = JSON.parse(fs.readFileSync('src/lib/pricing/newAgreementRates.json', 'utf8'))
test('new estimates use the approved release once and yield to the next Admin publication', () => {
  const source = {version:{id:release.sourceId,versionName:release.sourceVersion,isAuthoritative:true,commercialPolicy:{watchtowerBundle:{}}}}
  for (const [path, patch] of Object.entries(release.catalogChanges)) {
    const [group,id] = path.split('/')
    source[group] ??= []
    source[group].push({id,rules:[{ruleKey:"pricing_by_tier",ruleValue:patch.oldCoreRates}],basePrice:patch.old,orgLicense:patch.old,pricingByTier:{...patch.oldCoreRates,core_lite:999},prices:[{basePrice:patch.old,stripePriceId:"old"}]})
  }
  const original = structuredClone(source)
  const offer = publicEstimates(source,release)
  assert.deepEqual(source, original)
  for (const path of Object.keys(release.catalogChanges)) {
    const [group,id] = path.split('/')
    const row = offer[group].find(item => item.id === id)
    assert.equal(row.prices, undefined, path)
    if (group === 'modules') assert.equal(row.pricingByTier, undefined, path)
  }
  assert.equal(offer.addons.length,12)
  for (const row of offer.addons) {
    const expected = release.catalogChanges['addons/' + row.id].pricing_by_tier
    assert.deepEqual(row.pricingByTier,expected)
    assert.deepEqual(row.rules[0].ruleValue,expected)
  }
  const limited = offer.addons.find(a=>a.id === 'multi_market_analysis')
  assert.deepEqual(limited.pricingByTier,{growth:199,performance:199})
  assert.deepEqual(offer.tiers.map(t => t.basePrice), [595,850,985,1500])
  assert.equal(offer.version.commercialPolicy.launchOffer.coreSetup.foundation,495)
  assert.equal(offer.version.commercialPolicy.watchtowerBundle.basePrice,649)
  assert.equal(offer.addons[0].pricingByTier.foundation,129)
  assert.equal(source.tiers[0].basePrice,1195)
  assert.equal(publicEstimates(offer,release),offer)
  source.tiers[0].basePrice=777
  assert.throws(()=>publicEstimates(source,release), /Changed catalogue/)
  source.version.id='next'
  assert.equal(publicEstimates(source,release),source)
})
