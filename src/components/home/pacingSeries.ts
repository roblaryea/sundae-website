/** An illustrative running sales total. Each row is [minutes after 18:00,
 * actual sales, sales expected by this point]. No customer data or forecast
 * of the financial impact of moving tables enters this example. */
const series: [number, number, number][] = [
  [0, 10180, 10200], [5, 10440, 10380], [10, 10540, 10590],
  [15, 10830, 10800], [20, 11180, 11040], [25, 11250, 11290],
  [30, 11660, 11560], [35, 11940, 11840], [40, 12040, 12090],
  [45, 12330, 12340], [50, 12590, 12580], [55, 12680, 12820],
  [60, 12710, 13040], [65, 12870, 13270], [70, 12900, 13480],
  [75, 12960, 13680], [79, 13160, 13840], [82, 13330, 13980],
  [86, 13780, 14200], [89, 13940, 14360], [92, 14300, 14530],
  [95, 14550, 14700],
]

export const stops = [75, 79, 95] as const
export type PacingStage = 0 | 1 | 2

// Use one unit scale across the whole example. Round the two plotted series
// before subtraction so the visible amounts reconcile in every currency.
export function pacingSeries(stage: PacingStage, scale: number) {
  const units = (value: number) => Math.round(value * scale)
  const now = stops[stage]
  const floor = units(10000)
  const ceiling = units(15000)
  const y = (amount: number) => 100 * (ceiling - amount) / (ceiling - floor)
  const points = series.filter(([minute]) => minute <= now).map(([minute, a, e]) => {
    const actual = units(a)
    const expected = units(e)
    return { minute, actual, expected, x: 100 * minute / now, actualY: y(actual), expectedY: y(expected) }
  })
  const end = points[points.length - 1]
  return {
    points, end, now, goal: units(18200), delta: end.actual - end.expected,
    ticks: [ceiling, units(12500), floor],
    actualPath: points.map(p => p.x + ',' + p.actualY).join(' '),
    expectedPath: points.map(p => p.x + ',' + p.expectedY).join(' '),
  }
}

// Serialize the fixed demo's text together with its scale. Browsers and Node
// can use different ICU data for the same locale (digits, day periods, spacing
// and currency grouping). Keep the first render and all later steps identical.
export function formatPacingSeries(intl: string, currency: string, scale: number, recovery?: number) {
  const money = new Intl.NumberFormat(intl, {
    currency, style: 'currency', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  })
  const short = new Intl.NumberFormat(intl, { notation: 'compact', maximumFractionDigits: 1 })
  const clock = new Intl.DateTimeFormat(intl, { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' })
  const times: Record<number, string> = {}
  const amounts: Record<number, string> = {}
  const ticks: Record<number, string> = {}
  const full = pacingSeries(2, scale)
  for (const point of full.points) {
    times[point.minute] = clock.format(Date.UTC(2026, 0, 1, 18, point.minute))
    amounts[point.actual] = money.format(point.actual)
    amounts[point.expected] = money.format(point.expected)
    const delta = point.actual - point.expected
    amounts[delta] = money.format(delta)
  }
  amounts[full.goal] = money.format(full.goal)
  for (const tick of full.ticks) ticks[tick] = short.format(tick)
  return { intl, currency, scale, times, amounts, ticks, recovery: recovery === undefined ? null : money.format(recovery) }
}
