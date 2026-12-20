import type { WebsiteLocale } from '@/lib/i18n'

// Snapshot at 7:42 PM. The plan up to this time and the full-day goal are
// separate benchmarks. Keep all display figures tied to the same sample.
const byHour = [1200, 2800, 3100, 1400, 2100, 2400, 1280] as const
const actual = byHour.reduce((sum, item) => sum + item, 0)
const expected = 12740
const dayGoal = 18200
const covers = 287
export const snapshot = {
  actual, expected, dayGoal, covers, byHour, coversGoal: 340,
  variance: actual - expected,
  relativeVariance: (actual - expected) / expected,
  progress: actual / dayGoal,
  perCover: actual / covers,
}

type Labels = readonly [expectedNow: string, dayGoal: string, perCover: string, keepTeam: string]
const labels: Record<WebsiteLocale, Labels> = {
  en: ['Expected by now', 'Day goal', 'Per cover', 'Keep the current team on the floor.'],
  ar: ['المتوقع حتى الآن', 'هدف اليوم', 'لكل ضيف', 'أبقِ الفريق الحالي في الصالة.'],
  fr: ['Prévu à cette heure', 'Objectif du jour', 'Par couvert', 'Gardez l’équipe actuelle en salle.'],
  es: ['Previsto hasta ahora', 'Meta del día', 'Por comensal', 'Mantén al equipo actual en sala.'],
  de: ['Plan bis jetzt', 'Tagesziel', 'Pro Gast', 'Lassen Sie das Team im Service.'],
  nl: ['Verwacht tot nu toe', 'Dagdoel', 'Per gast', 'Houd het huidige team op de vloer.'],
  pt: ['Previsto até agora', 'Meta diária', 'Por cliente', 'Mantenha a equipa atual na sala.'],
  it: ['Previsto finora', 'Obiettivo giornaliero', 'Per coperto', 'Mantieni la squadra attuale in sala.'],
  pl: ['Plan do tej pory', 'Cel dzienny', 'Na gościa', 'Zostaw obecny zespół na sali.'],
  ro: ['Estimat până acum', 'Ținta zilei', 'Per client', 'Păstrați echipa actuală în sală.'],
  sv: ['Förväntat hittills', 'Dagsmål', 'Per gäst', 'Behåll teamet i serveringen.'],
  tr: ['Şu ana kadarki hedef', 'Günlük hedef', 'Kişi başı', 'Mevcut ekibi salonda tutun.'],
  'zh-Hans': ['截至目前的预期', '日目标', '人均消费', '保持当前的前厅人员配置。'],
  ja: ['現時点の予定', '本日の目標', '客単価', '現在のホール人員を維持してください。'],
  ko: ['현재까지 예상', '일일 목표', '객단가', '현재 홀 인원을 유지하세요.'],
  id: ['Target hingga kini', 'Target harian', 'Per tamu', 'Pertahankan tim saat ini di ruang makan.'],
  vi: ['Dự kiến đến nay', 'Mục tiêu ngày', 'Mỗi khách', 'Giữ nguyên đội ngũ phục vụ hiện tại.'],
  ms: ['Jangkaan setakat ini', 'Sasaran harian', 'Setiap tetamu', 'Kekalkan pasukan semasa di ruang makan.'],
  th: ['คาดการณ์ถึงตอนนี้', 'เป้าหมายรายวัน', 'ต่อคน', 'คงทีมบริการชุดปัจจุบันไว้'],
  hi: ['अब तक अपेक्षित', 'दिन का लक्ष्य', 'प्रति अतिथि', 'मौजूदा टीम को हॉल में बनाए रखें।'],
  ur: ['اب تک متوقع', 'دن کا ہدف', 'فی مہمان', 'موجودہ ٹیم کو ہال میں برقرار رکھیں۔'],
  bn: ['এখন পর্যন্ত প্রত্যাশিত', 'দিনের লক্ষ্য', 'প্রতি অতিথি', 'বর্তমান দলকে হলেই রাখুন।'],
}

// WebKit may default to Latin digits for Bengali even when the server uses
// Bengali digits. Specify the numbering system for every part of the chart.
export function pulseNumberLocale(locale: WebsiteLocale) {
  return locale === 'bn' ? 'bn-u-nu-beng' : locale
}

export function salesSnapshot(locale: WebsiteLocale) {
  const numberLocale = pulseNumberLocale(locale)
  const [expectedNow, goal, perCover, keepTeam] = labels[locale as keyof typeof labels]
  const usd = (amount: number, decimals = 0) => new Intl.NumberFormat(numberLocale, {
    style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(amount)
  const percent = (value: number, signed = false) => new Intl.NumberFormat(numberLocale, {
    style: 'percent', maximumFractionDigits: 1, signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(value)
  return {
    expectedNow, goal, perCover, keepTeam, formatMoney: usd,
    revenue: usd(actual), planned: usd(expected), goalValue: usd(dayGoal),
    spend: usd(snapshot.perCover, 2), guests: covers.toLocaleString(numberLocale),
    paceChange: percent(snapshot.relativeVariance, true), goalShare: percent(snapshot.progress),
    gap: usd(snapshot.variance),
  }
}
