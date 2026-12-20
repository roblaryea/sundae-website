// This release applies to new sales estimates only. Never write it back to
// billing, or infer prices from customer input. A new Admin publication wins.
export function publicEstimates(source, release) {
  const version = source.version
  if (!version?.isAuthoritative) throw Error('Active catalogue required')
  if (version.id !== release.sourceId || version.versionName !== release.sourceVersion ||
      version.commercialPolicy?.launchOffer !== undefined) return source

  const result = structuredClone(source)
  for (const [path, change] of Object.entries(release.catalogChanges)) {
    const [section, id] = path.split('/')
    const row = result[section]?.find(item => item.id === id)
    if (!row) throw Error('Missing catalogue entry ' + path)
    // A new estimate has no published Stripe price yet. Never attach the
    // existing contract's price records or retired tier overrides to it.
    delete row.prices
    if (change.pricing_by_tier) {
      for (const [tier, old] of Object.entries(change.oldCoreRates)) {
        if ((row.pricingByTier?.[tier] ?? null) !== old) throw Error('Changed catalogue entry ' + path)
      }
      row.pricingByTier = structuredClone(change.pricing_by_tier)
      for (const rule of row.rules ?? []) {
        if (rule.ruleKey === 'pricing_by_tier') {
          const rates = structuredClone(row.pricingByTier)
          if (rule.ruleValue?.value) rule.ruleValue.value = rates
          else rule.ruleValue = rates
        }
      }
      continue
    }
    if (section === 'modules') delete row.pricingByTier
    const anchor = section === 'modules' ? 'orgLicense' : 'basePrice'
    if (row[anchor] !== change.old) throw Error('Changed catalogue entry ' + path)
    row[anchor] = change.basePrice
    row.perLocationPrice = change.perLocationPrice
    if (change.locationBands) {
      row.locationBands = structuredClone(change.locationBands)
      row.firstUnitPrice = change.basePrice
    }
    if (path === 'watchtower/bundle') {
      result.version.commercialPolicy.watchtowerBundle.basePrice = row.basePrice
      result.version.commercialPolicy.watchtowerBundle.perLocationPrice = row.perLocationPrice
    }
  }
  result.version.commercialPolicy.launchOffer = structuredClone(release.policyExtensionRequired)
  result.version.estimateScope = 'new_agreements'
  result.version.sourceVersion = version.versionName
  result.version.versionName = version.versionName + '-launch-20261220'
  return result
}
