"use client";

import { useId } from 'react';
import { CycleFrames, ExampleCycleControl, useExampleLoop } from '@/components/product/ExampleCycle';
import { CircleAlert, CloudRain, Compass, Flag, Info, Store, TriangleAlert } from 'lucide-react';
import { ApprovedMark } from './ApprovedMark';
import styles from './MockupFrame.module.css';
import { heroDashboardCopy } from '@/components/home/heroDashboardCopy';
import { pulseNumberLocale, salesSnapshot, snapshot } from '@/app/product/pulse/pulsePacing';
import exampleCopy from '@/content/buyer-proof-labels/examples.json';
import { useWebsiteI18n } from "@/components/i18n/LocaleProvider";

/* ─── Mockup Frame Shell ─── */

interface MockupFrameProps {
  label?: string;
  children: React.ReactNode;
  glow?: boolean;
  className?: string;
}

export function MockupFrame({ label, children, glow = true, className = "" }: MockupFrameProps) {
  const { locale } = useWebsiteI18n();
  const disclosure = exampleCopy[locale as keyof typeof exampleCopy].disclosure;
  const [product, ...context] = label?.split(" - ") ?? [];
  return (
    <figure className={`${styles.sheet} ${glow ? styles.raised : ""} ${className}`}>
      {label && (
        <figcaption className={styles.heading}>
          <ApprovedMark className="h-8 w-8" />
          <div>
            {context.length > 0 && <span>{product}</span>}
            <strong>{context.length ? context.join(" - ") : product}</strong>
          </div>
        </figcaption>
      )}
      <div className={styles.body}>{children}</div>
      <p data-illustrative-proof className={styles.disclosure}>{disclosure}</p>
    </figure>
  );
}

interface MockupKPIProps {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  color?: string;
}

// Older panels pass a mixture of CSS colors and utility names. Keep their
// data semantics while letting each palette control contrast.
function tone(color?: string) {
  if (color?.includes("#22C55E")) return "var(--example-positive)";
  if (color?.includes("#FF5450")) return "var(--example-negative)";
  if (color?.includes("#FBBF24") || color?.includes("#F59E0B")) return "var(--example-warning)";
  return "var(--service-accent)";
}

export function MockupKPI({ label, value, trend, trendUp, color }: MockupKPIProps) {
  return (
    <div className={styles.metric}>
      <span>{label}</span>
      <strong><bdi>{value}</bdi></strong>
      {trend && (
        <small style={{ color: trendUp === undefined ? "var(--text-supporting)" :
          trendUp ? "var(--example-positive)" : tone(color) }}>
          {trend}
        </small>
      )}
    </div>
  );
}

interface MockupPaceBarProps {
  label: string;
  current: number;
  target: number;
  unit?: string;
  format?: (value: number) => string;
}

export function MockupPaceBar({ label, current, target, unit = "", format }: MockupPaceBarProps) {
  const { locale } = useWebsiteI18n();
  const display = format ?? ((value: number) => unit + value.toLocaleString(pulseNumberLocale(locale)));
  const pct = target > 0 ? Math.max(0, Math.min((current / target) * 100, 100)) : 0;
  return (
    <div className={styles.pace}>
      <span>{label}</span>
      <span><bdi>{display(current)}</bdi> / <bdi>{display(target)}</bdi></span>
      <div aria-hidden="true">
        <i style={{ width: `${pct}%`, background: current >= target ? "var(--example-positive)" : "var(--example-warning)" }} />
      </div>
    </div>
  );
}

interface MockupBarChartProps {
  data: { label: string; value: number; color?: string }[];
  maxHeight?: number;
}

export function MockupBarChart({ data, maxHeight = 80 }: MockupBarChartProps) {
  const { locale } = useWebsiteI18n();
  const max = Math.max(1, ...data.map(d => d.value));
  const compact = new Intl.NumberFormat(pulseNumberLocale(locale), { notation: "compact", maximumFractionDigits: 1 });
  return (
    <ol className={styles.chart} style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0,1fr))` }}>
      {data.map(({ label, value, color }, index) => (
        <li key={index} title={`${label} · ${value.toLocaleString(pulseNumberLocale(locale))}`}>
          <span>{label}</span>
          <div style={{ height: `${maxHeight + 26}px` }}>
            <bdi aria-hidden="true">{compact.format(value)}</bdi>
            <span className="sr-only">{value.toLocaleString(pulseNumberLocale(locale))}</span>
            <i style={{
              height: Math.max(0, value / max) * maxHeight,
              color: color ? tone(color) : value === max ? "var(--example-positive)" : "var(--example-warning)",
              animationDelay: `${index * 45}ms`,
            }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

interface MockupTableProps {
  headers: string[];
  rows: string[][];
}

export function MockupTable({ headers, rows }: MockupTableProps) {
  // On narrow screens each record retains its labels and all of its values.
  return (
    <table className={styles.table} data-wide={headers.length >= 5}>
      <thead>
        <tr>{headers.map((label, i) => <th key={i} scope="col">{label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest], ri) => (
          <tr key={ri}>
            <th scope="row">{first}</th>
            {rest.map((cell, ci) => (
              <td key={ci}>
                <span aria-hidden="true">{headers[ci + 1]}</span>
                <bdi>{cell}</bdi>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface MockupAlertProps {
  type?: "info" | "warning" | "critical" | "coach";
  children: React.ReactNode;
}

const alertIcons = { info: Info, warning: TriangleAlert, critical: CircleAlert, coach: Compass };

export function MockupAlert({ type = "info", children }: MockupAlertProps) {
  const Icon = alertIcons[type];
  return (
    <div className={styles.insight} data-type={type}>
      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function MockupLiveDot({ className = "" }: { className?: string }) {
  const { locale } = useWebsiteI18n();
  return (
    <span className={`${styles.live} ${className}`}>
      {heroDashboardCopy[locale as keyof typeof heroDashboardCopy].live}
    </span>
  );
}

// Cumulative revenue for the same seven service hours as the Pulse detail
// chart. The gap at 15:00–17:00 is between services, with no extra sales.
const runningSales = snapshot.byHour.reduce<number[]>((acc, value) => {
  acc.push((acc[acc.length - 1] ?? 0) + value);
  return acc;
}, []);
const plotY = (value: number) => 100 - value * 100 / snapshot.dayGoal;
const minutes = [60, 120, 180, 240, 420, 480, 522];
const actualLine = runningSales.map((value, i) =>
  `${i === 4 ? 'L360,' + plotY(runningSales[i - 1]) : ''} L${minutes[i]},${plotY(value)}`
).join(" ");

export function PulseSnapshot({ detail = false }: { detail?: boolean }) {
  const { locale } = useWebsiteI18n();
  const fill = useId();
  const copy = heroDashboardCopy[locale as keyof typeof heroDashboardCopy];
  const sample = salesSnapshot(locale);
  const stats = [
    [sample.expectedNow, sample.planned],
    [copy.kpis[1].label, sample.guests],
    [sample.perCover, sample.spend],
  ];
  return (
    <div data-sales-snapshot className={styles.snapshot}>
      <div className={styles.summary}>
        <div className={styles.metric}>
          <span>{copy.kpis[0].label}</span>
          <strong><bdi>{sample.revenue}</bdi></strong>
        </div>
        <p>
          <bdi>{sample.paceChange}</bdi> {copy.vsPace}
          <span> · <bdi>{sample.gap}</bdi></span>
        </p>
      </div>
      <div className={styles.curve} dir="ltr" aria-hidden="true">
        <svg viewBox="0 0 522 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".32" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path d={`M0,100 ${actualLine} V100 Z`} fill={`url(#${fill})`} />
          <path d={`M0,100 ${actualLine}`} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength="1" fill="none" />
        </svg>
        <i style={{ top: `${plotY(snapshot.actual)}%` }} />
      </div>
      <div className={styles.hours} dir="ltr" aria-hidden="true">
        <span>11:00</span><span>14:00</span><span>17:00</span><span>19:42</span>
      </div>
      <dl>
        {stats.map(([label, value]) => (
          <div key={label} className={styles.metric}>
            <dt>{label}</dt>
            <dd><bdi>{value}</bdi></dd>
          </div>
        ))}
      </dl>
      <MockupPaceBar label={`${sample.goal} · ${sample.goalShare}`}
        current={snapshot.actual} target={snapshot.dayGoal} format={sample.formatMoney} />
      {detail && <MockupPaceBar label={`${copy.kpis[1].label} · ${sample.goal}`}
        current={snapshot.covers} target={snapshot.coversGoal} />}
    </div>
  );
}

export function PulseDashboardMockup() {
  const { locale } = useWebsiteI18n();
  const { frameLabel: label, updatedAt } = heroDashboardCopy[locale as keyof typeof heroDashboardCopy];
  const headers = locale === "ar" ? ["الموظف", "المبيعات", "نسبة البيع الاضافي", "متوسط الفاتورة"] : locale === "fr" ? ["Serveur", "Ventes", "Ventes additionnelles %", "Ticket moyen"] : locale === "es" ? ["Mesero", "Ventas", "Venta adicional %", "Ticket medio"] : ["Server", "Sales", "Upsell %", "Avg Check"];
  const coachAlert = locale === "ar"
    ? "معدل البيع الاضافي لدى James K. اقل بـ 14 نقطة عن معدل سارة. فكر في إقرانه مع Sarah للطلبتين القادمتين."
    : locale === "fr"
      ? "Le taux de vente additionnelle de James K. est 14 points sous le taux de Sarah. Pensez à le faire travailler avec Sarah pour les 2 prochaines tables."
      : locale === "es"
        ? "La tasa de venta adicional de James K. esta 14 puntos por debajo de la tasa de Sarah. Considera emparejarlo con Sarah para las proximas 2 mesas."
        : "James’s upsell rate is 14 percentage points below Sarah’s. Pair them for the next two tables.";

  return (
    <MockupFrame label={label} glow>
      <div className="space-y-4">
        {/* Live indicator */}
        <div className="flex items-center justify-between">
          <MockupLiveDot />
          <span className="text-xs text-[var(--text-supporting)]">{updatedAt}</span>
        </div>

        <PulseSnapshot />

        {/* Server table */}
        <MockupTable
          headers={headers}
          rows={[
            ["Sarah M.", "$2,840", "32%", "$52.10"],
            ["Marcus J.", "$2,410", "28%", "$48.20"],
            ["James K.", "$1,960", "18%", "$44.50"],
          ]}
        />

        {/* Coach signal */}
        <MockupAlert type="coach">
          {coachAlert}
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

// Benchmark Dashboard
export function BenchmarkDashboardMockup() {
  return (
    <MockupFrame label="Benchmarks - Competitive Position">
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="RevPASH Index" value="112" trend="12% above peers" trendUp color="#22C55E" />
          <MockupKPI label="Seat Occupancy" value="74%" trend="vs 68% market" trendUp color="#FF5C4D" />
          <MockupKPI label="Avg Check Index" value="98" trend="2% below peers" trendUp={false} color="#FBBF24" />
        </div>
        <MockupBarChart
          data={[
            { label: "Mon", value: 65, color: "#FF5C4D" },
            { label: "Tue", value: 78, color: "#FF5C4D" },
            { label: "Wed", value: 82, color: "#22C55E" },
            { label: "Thu", value: 91, color: "#22C55E" },
            { label: "Fri", value: 110, color: "#22C55E" },
            { label: "Sat", value: 105, color: "#22C55E" },
            { label: "Sun", value: 72, color: "#FF5C4D" },
          ]}
        />
      </div>
    </MockupFrame>
  );
}

// All markers, impacts and actions refer to the same illustrative district.
const nearby = [
  {
    label: "Sunday marathon", impact: "+$5,100 est.", icon: Flag, x: 73, y: 43,
    detail: "Foot traffic could rise 18%. Order extra ingredients by Thursday and add three people to Sunday brunch.",
  },
  {
    label: "Friday rain", impact: "−$2,400 est.", icon: CloudRain, x: 24, y: 31,
    detail: "Rain could reduce sales by 12%. Check delivery capacity before promoting Friday takeaway.",
  },
  {
    label: "Lunch prices", impact: "−15%", icon: Store, x: 42, y: 72,
    detail: "A competitor 0.3 miles away has cut lunch prices. Track lunchtime visits for a week before changing your menu.",
  },
];

export function WatchtowerMockup() {
  const cycle = useExampleLoop(nearby.length, { interval: 5600 });
  const { ref, step: selected, choose, playing } = cycle;
  const blocks = useId();
  const region = useId();
  return (
    <MockupFrame label="Watchtower - Market intelligence">
      <section ref={ref} className={styles.district} data-example-playing={playing} lang="en" dir="ltr">
        <div className={styles.signalHeader}>
          <div className={styles.counts}>
            <strong>14 active signals</strong>
            <span>7 competitor changes · 3 local events</span>
          </div>
          <ExampleCycleControl cycle={cycle} />
        </div>
        <div className={styles.map}>
          <svg viewBox="0 0 480 184" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id={blocks} width="88" height="68" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
                <g fill="currentColor" opacity=".1">
                  <rect x="2" y="2" width="29" height="30" rx="3" />
                  <rect x="35" y="2" width="51" height="30" rx="3" />
                  <rect x="2" y="36" width="54" height="30" rx="3" />
                  <rect x="60" y="36" width="26" height="30" rx="3" />
                </g>
                <path d="M0 0H88M0 0V68M0 34H88" stroke="currentColor" opacity=".12" />
              </pattern>
            </defs>
            <rect width="480" height="184" fill={`url(#${blocks})`} />
            <path d="M-12 126L78 90Q86 87 89 95L130 192M220 -20L304 196M224 0L160 84L-10 153M260 184L444 -10"
              fill="none" stroke="var(--navy-deep)" strokeWidth="7" />
            <path d="M-30 156C106 198 98 101 241 93S348 164 512 74" fill="none" stroke="var(--navy)" strokeWidth="34" />
            <path d="M-30 156C106 198 98 101 241 93S348 164 512 74" fill="none" stroke="var(--example-positive)" opacity=".21" strokeWidth="28" />
            <path d="M171 84L196 154M274 63L309 130" stroke="var(--navy-deep)" strokeWidth="11" />
            <path d="M171 84L196 154M274 63L309 130" stroke="currentColor" opacity=".3" strokeWidth="6" />
            <path d="M26 202L143 156L190 168L161 96L234 63L252 73L309 51L352 79L463 35L436 -26"
              stroke="var(--example-warning)" fill="none" strokeLinecap="round" strokeLinejoin="round"
              strokeWidth="2.5" opacity={selected === 0 ? 1 : .33} />
          </svg>
          {nearby.map(({ label, x, y, icon: Icon }, i) => (
            <button type="button" key={label} style={{ left: `${x}%`, top: `${y}%` }}
              aria-label={label} aria-pressed={selected === i} onClick={() => choose(i)}
              aria-controls={region}>
              <Icon size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className={styles.signals} data-market-signals>
          {nearby.map(({ label, impact, icon: Icon }, index) => (
            <button type="button" key={label} aria-pressed={index === selected}
              aria-controls={region} onClick={() => choose(index)}>
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
              <strong>{impact}</strong>
            </button>
          ))}
        </div>
        <div id={region} aria-live={playing ? 'off' : 'polite'} aria-atomic="true" data-market-detail>
          <CycleFrames active={selected}>
            {nearby.map(signal => <MockupAlert key={signal.label} type="coach">{signal.detail}</MockupAlert>)}
          </CycleFrames>
        </div>
      </section>
    </MockupFrame>
  );
}

// Insights Module Grid
export function InsightsModuleMockup() {
  const modules = [
    { name: "Revenue", value: "$847K", trend: "+8.2%", up: true },
    { name: "Labor", value: "28.1%", trend: "−0.4pp", up: true },
    { name: "Inventory", value: "2.1%", trend: "Waste ↓", up: true },
    { name: "Marketing", value: "4.2x", trend: "ROAS", up: true },
    { name: "Guest CRM", value: "68%", trend: "Retention", up: true },
    { name: "Purchasing", value: "$12K", trend: "Saved", up: true },
  ];

  return (
    <MockupFrame label="Insights - Deep Operational Analytics">
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {modules.map((m) => (
            <MockupKPI key={m.name} label={m.name} value={m.value} trend={m.trend} trendUp={m.up} />
          ))}
        </div>

        <MockupAlert type="coach">
          Cross-Intelligence: Labor cost spike on Tuesdays correlates with 23% lower covers. Consider restructuring Tuesday shifts.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

// Intelligence Chat Interface
export function IntelligenceChatMockup() {
  return (
    <MockupFrame label="Ask Sundae - Chat">
      <div className="space-y-3">
        {/* User message */}
        <div className="flex justify-end">
          <div className="bg-[#FF5C4D]/20 border border-[#FF5C4D]/30 rounded-xl rounded-br-sm px-3 py-2 max-w-[75%]">
            <p className="text-[13px] text-[var(--text-secondary)]">
              What was my best performing outlet last week and why?
            </p>
          </div>
        </div>

        {/* AI response */}
        <div className="flex justify-start">
          <div className="bg-white/[0.04] border border-[var(--border-default)] rounded-xl rounded-bl-sm px-3 py-2.5 max-w-[85%]">
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
              <span className="text-[var(--service-accent)] font-semibold">Downtown</span> led with <span className="font-mono text-[var(--example-positive)]">$127K</span> revenue (+14% WoW). Key drivers:
            </p>
            <ul className="text-xs text-[var(--text-muted)] mt-1.5 space-y-0.5 pl-3">
              <li>• Avg check up $4.20 from new prix fixe</li>
              <li>• Saturday covers hit 340 (capacity: 92%)</li>
              <li>• Server upsell rate 31% vs 24% portfolio avg</li>
            </ul>
          </div>
        </div>

        {/* Follow-up */}
        <div className="flex justify-end">
          <div className="bg-[#FF5C4D]/20 border border-[#FF5C4D]/30 rounded-xl rounded-br-sm px-3 py-2 max-w-[75%]">
            <p className="text-[13px] text-[var(--text-secondary)]">
              Replicate that prix fixe across all outlets?
            </p>
          </div>
        </div>

        <MockupAlert type="coach">
          Try the menu at one other location first. Compare spend per guest and covers with a similar Saturday before rolling it out.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

// Revenue Assurance Dashboard
export function RevenueAssuranceMockup() {
  return (
    <MockupFrame label="Revenue Assurance - Leakage Detection">
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Total Leakage" value="$2,630" color="#FF5450" />
          <MockupKPI label="Void Rate" value="3.2%" trend="+0.8% vs avg" trendUp={false} color="#FBBF24" />
          <MockupKPI label="Exceptions" value="14" color="#FF5450" />
        </div>
        <MockupTable
          headers={["Type", "Count", "Amount", "Server"]}
          rows={[
            ["Void after print", "6", "$840", "Multiple"],
            ["Unauthorized disc.", "4", "$620", "James K."],
            ["Price override", "3", "$480", "Marcus J."],
            ["Comp no approval", "1", "$690", "James K."],
          ]}
        />
        <MockupAlert type="critical">
          James K. has 5 exceptions this shift - 3x the team average. Review recommended.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

/* ─── Foresight Intelligence Mockup ─── */

export function ForesightDashboardMockup() {
  return (
    <MockupFrame label="Foresight - 14-Day Revenue Forecast">
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Forecast Revenue" value="$248K" trend="+6.2% vs last period" trendUp />
          <MockupKPI label="Confidence" value="91%" color="#22C55E" />
          <MockupKPI label="MAPE" value="3.8%" trend="↓ from 5.1%" trendUp color="#22C55E" />
        </div>
        {/* Forecast timeline with confidence band */}
        <div className="space-y-1.5">
          <div className="text-xs text-[var(--text-muted)] font-medium">14-DAY FORECAST · CONFIDENCE BAND</div>
          <div className="relative h-20 bg-[var(--surface-faint)] rounded-lg overflow-hidden">
            {/* Confidence band */}
            <div className="absolute inset-0 flex items-end">
              <svg viewBox="0 0 200 60" className="w-full h-full" preserveAspectRatio="none">
                {/* Confidence fill */}
                <path d="M0,40 L15,38 L30,35 L45,32 L60,30 L75,28 L90,25 L105,22 L120,20 L135,18 L150,22 L165,25 L180,20 L200,18 L200,50 L180,42 L165,45 L150,44 L135,38 L120,40 L105,42 L90,45 L75,48 L60,50 L45,50 L30,52 L15,52 L0,54 Z" fill="rgba(255,92,77,0.12)" />
                {/* Forecast line */}
                <path d="M0,47 L15,45 L30,43 L45,41 L60,40 L75,38 L90,35 L105,32 L120,30 L135,28 L150,33 L165,35 L180,31 L200,28" fill="none" stroke="#FF5C4D" strokeWidth="1.5" />
                {/* Actual line (past) */}
                <path d="M0,47 L15,45 L30,43 L45,41 L60,40 L75,38 L90,35" fill="none" stroke="var(--example-positive)" strokeWidth="1.5" strokeDasharray="3,2" />
                {/* Today marker */}
                <line x1="90" y1="0" x2="90" y2="60" stroke="var(--border-emphasis)" strokeWidth="0.5" strokeDasharray="2,2" />
                <text x="90" y="8" fill="var(--text-supporting)" fontSize="4" textAnchor="middle">Today</text>
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded-full bg-[var(--example-positive)]" /> Actual</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded-full bg-[#FF5C4D]" /> Forecast</span>
            <span className="flex items-center gap-1"><span className="w-3 h-1.5 rounded-sm bg-[rgba(255,92,77,0.12)]" /> Confidence</span>
          </div>
        </div>
        {/* AI Briefing snippet */}
        <div className="p-2.5 rounded-lg bg-[rgba(255,92,77,0.06)] border border-[rgba(255,92,77,0.15)]">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Compass size={16} aria-hidden="true" />
            <span className="text-xs font-semibold text-[var(--text-secondary)]">Sundae Coach Briefing</span>
          </div>
          <p className="text-xs text-[var(--text-supporting)] leading-relaxed">
            Weekend revenue projected +8% above baseline. Thursday shows 12% downside risk - 2 staff vacations overlap with a local sports event. Consider calling in backup.
          </p>
        </div>
        <MockupAlert type="info">3 scenarios simulated · Baseline confidence: 91% · Next briefing: Tomorrow 6:00 AM</MockupAlert>
      </div>
    </MockupFrame>
  );
}

export function MarketingPerformanceMockup() {
  return (
    <MockupFrame label="Marketing Performance - Campaign ROI">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <MockupLiveDot />
          <span className="text-xs text-[var(--text-muted)] font-mono">Last 7 days</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Blended ROAS" value="4.2x" trend="+0.6 vs LW" trendUp color="#22C55E" />
          <MockupKPI label="Attributed covers" value="1,840" trend="38% of total" trendUp color="#FF5C4D" />
          <MockupKPI label="Cost per cover" value="$2.10" trend="−$0.40 vs LW" trendUp color="#22C55E" />
        </div>

        <MockupTable
          headers={["Channel", "Spend", "Covers", "ROAS"]}
          rows={[
            ["Loyalty push", "$1,400", "612", "5.8x"],
            ["Paid social", "$2,200", "548", "3.9x"],
            ["Search", "$1,100", "412", "4.4x"],
            ["Email", "$320", "268", "6.1x"],
          ]}
        />

        <MockupAlert type="coach">
          Cross-Intelligence: Loyalty-push covers convert at 2.3× search rate when paired with the lunch combo. Reallocate $400 from search → loyalty next week.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

/* ─── Revenue Intelligence Mockup (CFO persona - Insights:Revenue) ─── */

export function RevenueIntelligenceMockup() {
  return (
    <MockupFrame label="Revenue Intelligence - Portfolio Today">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <MockupLiveDot />
          <span className="text-xs text-[var(--text-muted)] font-mono">Today · vs forecast</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Net revenue today" value="$184K" trend="+3.2% vs forecast" trendUp color="#22C55E" />
          <MockupKPI label="Gross margin" value="62.4%" trend="−0.8pp WoW" trendUp={false} color="#FBBF24" />
          <MockupKPI label="Variance MTD" value="+$5.8K" trend="vs plan" trendUp color="#22C55E" />
        </div>

        <MockupTable
          headers={["Channel", "Today", "Mix %", "vs LW"]}
          rows={[
            ["Dine-in", "$112K", "61%", "+4.1%"],
            ["Delivery", "$48K", "26%", "+1.8%"],
            ["Catering", "$18K", "10%", "−2.4%"],
            ["Retail", "$6K", "3%", "+0.6%"],
          ]}
        />

        <MockupAlert type="coach">
          Catering down WoW driven by 2 cancelled corporate orders. Net revenue still pacing +3.2% on dine-in strength.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

/* ─── Labor Operations Mockup (HR / People persona) ─── */

export function LaborOpsMockup() {
  return (
    <MockupFrame label="Labor - Live Variance">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <MockupLiveDot />
          <span className="text-xs text-[var(--text-muted)] font-mono">Saturday · 1:24 PM</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Labor % portfolio" value="29.6%" trend="+1.2pp vs target" trendUp={false} color="#FBBF24" />
          <MockupKPI label="OT exposure" value="$840" trend="3 locations" trendUp={false} color="#FF5450" />
          <MockupKPI label="Productivity" value="6.8" trend="covers per FOH hr" trendUp color="#22C55E" />
        </div>

        <MockupTable
          headers={["Location", "Labor %", "OT risk", "Cover/hr"]}
          rows={[
            ["Downtown", "32.1%", "High", "5.4"],
            ["Marina", "28.4%", "Low", "7.2"],
            ["Airport", "30.8%", "Med", "6.1"],
            ["Suburbs", "27.2%", "Low", "7.8"],
          ]}
        />

        <MockupAlert type="warning">
          Downtown schedule is 11% above plan for Sat 7-11pm. Reassign 2 covers to Marina staff or trim one shift.
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}

/* ─── Integrations Hub Mockup (Tech / Data persona) ─── */

const INTEGRATIONS_STATUS: Array<[string, "OK" | "Lag 8m" | "OK"]> = [
  ["POS · Toast", "OK"],
  ["POS · Square", "OK"],
  ["Labor · 7shifts", "OK"],
  ["Inventory · Crunchtime", "OK"],
  ["Delivery · DoorDash", "OK"],
  ["Delivery · UberEats", "Lag 8m"],
  ["Accounting · QuickBooks", "OK"],
  ["Reservations · OpenTable", "OK"],
];

export function IntegrationsHubMockup() {
  return (
    <MockupFrame label="Integrations - Data Health">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <MockupLiveDot />
          <span className="text-xs text-[var(--text-muted)] font-mono">Last sync: 14m ago</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          <MockupKPI label="Active sources" value="14" trend="12 domains" trendUp color="#FF5C4D" />
          <MockupKPI label="Sync rate (7d)" value="99.4%" trend="SLO: 99%" trendUp color="#22C55E" />
          <MockupKPI label="p95 lag" value="4.2m" color="#FF5C4D" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {INTEGRATIONS_STATUS.map(([name, status]) => {
            const isOk = status === "OK";
            return (
              <div
                key={name}
                className="flex flex-wrap gap-1.5 items-center justify-between bg-white/[0.03] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs"
              >
                <span className="text-[var(--text-secondary)]">{name}</span>
                <span className={isOk ? "text-[var(--example-positive)]" : "text-[var(--example-warning)]"}>
                  <span className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle" style={{ backgroundColor: isOk ? "#22C55E" : "#FBBF24" }} />
                  {status}
                </span>
              </div>
            );
          })}
        </div>

        <MockupAlert type="info">
          500 governed data models · public API · webhooks · RBAC · audit trails
        </MockupAlert>
      </div>
    </MockupFrame>
  );
}


/* ─── Executive Briefing Mockup (C-Suite persona) ─── */
/**
 * Premium executive briefing - portfolio rollup + AI daily brief + market signal + forecast.
 * Designed for the C-Suite Executives solution page hero. Not a chat; a synthesized briefing.
 */
export function ExecutiveBriefingMockup() {
  return (
    <MockupFrame label="Executive Briefing - Tuesday · 6:42 AM" glow>
      <div className="space-y-4">
        {/* Live indicator + briefing date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MockupLiveDot />
            <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
              Portfolio · 4 brands · 38 locations
            </span>
          </div>
          <span className="text-xs text-[var(--text-muted)] font-mono">Auto-generated</span>
        </div>

        {/* Portfolio rollup - 4 brand KPI tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { brand: "Brand A", value: "$1.84M", delta: "+4.2%", up: true, color: "#22C55E" },
            { brand: "Brand B", value: "$972K", delta: "+1.8%", up: true, color: "#22C55E" },
            { brand: "Brand C", value: "$614K", delta: "-2.6%", up: false, color: "#FF5450" },
            { brand: "Brand D", value: "$408K", delta: "+0.9%", up: true, color: "#FF5C4D" },
          ].map((b) => (
            <MockupKPI key={b.brand} label={b.brand} value={b.value} trend={b.delta} trendUp={b.up} color={b.color} />
          ))}
        </div>

        {/* AI Daily Brief - synthesized executive insight with source pills */}
        <div className="rounded-lg p-4 border" style={{ background: "linear-gradient(135deg, rgba(255,92,77,0.10), rgba(255,92,77,0.02))", borderColor: "rgba(255,92,77,0.25)" }}>
          <div className="flex items-center gap-2 mb-2">
            <Compass size={17} aria-hidden="true" />
            <span className="text-xs uppercase tracking-wider text-[var(--service-accent)] font-bold">Ask Sundae · Daily Brief</span>
          </div>
          <p className="text-[13px] text-[var(--text-primary)] leading-relaxed">
            Portfolio net revenue is pacing <span className="font-bold text-[var(--example-positive)]">+2.4% vs forecast</span>, driven by Brand A dine-in strength. <span className="font-bold text-[var(--example-negative)]">Brand C margin compressed 2.6pp</span> on labor over-coverage Mon-Tue; a 2-shift trim recovers ~$8.4K this week.
          </p>
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Sources:</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/[0.04] border border-[var(--border-default)] text-[var(--text-secondary)]">Pulse · live</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/[0.04] border border-[var(--border-default)] text-[var(--text-secondary)]">Insights · Labor</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/[0.04] border border-[var(--border-default)] text-[var(--text-secondary)]">Foresight · 14d</span>
          </div>
        </div>

        {/* Watchtower + Foresight strip */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg p-3 border-l-2" style={{ background: "rgba(245,158,11,0.08)", borderColor: "#F59E0B" }}>
            <div className="text-xs uppercase tracking-wider font-bold text-[var(--example-warning)] mb-1">Watchtower · Risk</div>
            <p className="text-xs text-[var(--text-secondary)] leading-snug">
              3 competitors dropped lunch combos in Brand C trade area.
            </p>
          </div>
          <div className="rounded-lg p-3 border-l-2" style={{ background: "rgba(34,197,94,0.06)", borderColor: "#22C55E" }}>
            <div className="text-xs uppercase tracking-wider font-bold text-[var(--example-positive)] mb-1">Foresight · 14d</div>
            <p className="text-xs text-[var(--text-secondary)] leading-snug">
              Portfolio EBITDA tracking <span className="font-bold text-[var(--text-primary)]">+1.6%</span> above plan if Brand C recovers.
            </p>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}

/* ─── Crew Operations Mockup (Crew page) ─── */
/**
 * Composite Crew dashboard showing the operational substrate: live
 * shift attendance, payroll cycle status, schedule grid, and a
 * recent-activity feed. Designed for the /crew page hero.
 */
export function CrewDashboardMockup() {
  return (
    <MockupFrame label="Crew - Today · Downtown" glow>
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MockupLiveDot />
            <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
              Wed · Lunch service · 28 on shift
            </span>
          </div>
          <span className="text-xs text-[var(--text-muted)] font-mono">Auto-synced</span>
        </div>

        {/* KPI strip: on-shift / on-time / OT exposure / payroll cycle */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          <MockupKPI label="On shift" value="28 / 30" trend="2 absences" trendUp={false} color="#FBBF24" />
          <MockupKPI label="On time" value="96.4%" trend="↑ 1.8 WoW" trendUp color="#22C55E" />
          <MockupKPI label="OT this week" value="$612" trend="3 locations" trendUp={false} color="#FF5450" />
          <MockupKPI label="Payroll cycle" value="Day 18 / 30" trend="On track" trendUp color="#FF5C4D" />
        </div>

        {/* Mini schedule strip - coverage by daypart */}
        <div className="rounded-lg p-3 bg-white/[0.03] border border-[var(--border-default)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Coverage · today</span>
            <span className="text-xs text-[var(--example-positive)] font-mono">Demand-matched · AI</span>
          </div>
          <div className="grid grid-cols-12 gap-px h-7 rounded overflow-hidden">
            {[60, 70, 85, 100, 100, 95, 80, 100, 100, 90, 65, 50].map((h, i) => {
              const isHovered = i === 4 || i === 8;
              return (
                <div
                  key={i}
                  className="relative"
                  style={{
                    background: isHovered
                      ? "linear-gradient(180deg, rgba(255,92,77,0.8), rgba(255,92,77,0.5))"
                      : "linear-gradient(180deg, rgba(34,197,94,0.5), rgba(34,197,94,0.25))",
                    transform: `scaleY(${h / 100})`,
                    transformOrigin: "bottom",
                  }}
                />
              );
            })}
          </div>
          <div className="flex justify-between text-xs text-[var(--text-muted)] font-mono mt-1">
            <span>6a</span><span>10a</span><span>2p</span><span>6p</span><span>10p</span>
          </div>
        </div>

        {/* Activity feed */}
        <div className="rounded-lg p-3 border-l-2 space-y-1.5" style={{ background: "rgba(255,92,77,0.06)", borderColor: "#FF5C4D" }}>
          <div className="text-xs uppercase tracking-wider text-[var(--service-accent)] font-bold mb-0.5">Sundae Coach · live</div>
          <p className="text-xs text-[var(--text-primary)] leading-snug">
            <span className="font-semibold">Marcus J.</span> swap requested 2pm shift → <span className="font-semibold">Sarah M.</span> · eligible · auto-approved.
          </p>
          <p className="text-xs text-[var(--text-secondary)] leading-snug">
            UAE WPS export ready · 142 employees · 0 readiness blockers.
          </p>
        </div>
      </div>
    </MockupFrame>
  );
}
