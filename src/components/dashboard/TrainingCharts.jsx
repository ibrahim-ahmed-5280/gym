import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Table2 } from 'lucide-react'

/**
 * Training charts (Recharts). Design rules applied here:
 *  - SOLID colours only (no gradient fills) — lime marks on the dark surface
 *  - one series per chart, so no legend box: the title names the series
 *  - recessive grid and axes, a hover tooltip on every chart
 *  - a "View as table" toggle so values never depend on hover or colour alone
 */
const AXIS = { stroke: '#57574f', fontSize: 11, fontFamily: 'Inter Variable, Inter, sans-serif' }
const LIME = '#D7FA00'

function ChartTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null
  return (
    <div className="border border-line bg-ink px-3 py-2 shadow-none">
      <p className="font-display text-xl font-bold leading-none text-white">
        {payload[0].value}
        <span className="ml-1 text-xs font-semibold text-muted">{unit}</span>
      </p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{label}</p>
    </div>
  )
}

function ChartCard({ title, subtitle, data, valueKey, unit, children }) {
  const [asTable, setAsTable] = useState(false)
  return (
    <section className="border border-line bg-coal p-5 sm:p-6" aria-label={title}>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-white">{title}</h2>
          <p className="mt-1.5 text-xs text-muted">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          aria-pressed={asTable}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-line px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-white/40 hover:text-white"
        >
          <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
          {asTable ? 'Chart' : 'Table'}
        </button>
      </div>
      {asTable ? (
        <div className="thin-scrollbar max-h-[240px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{title}</caption>
            <thead className="text-[11px] uppercase tracking-[0.14em] text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="py-2 font-semibold">Week of</th>
                <th scope="col" className="py-2 text-right font-semibold">{unit}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.label} className="border-b border-line/60">
                  <td className="py-2 text-muted">{row.label}</td>
                  <td className="py-2 text-right font-semibold tabular-nums text-white">{row[valueKey]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-[240px]" role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${d[valueKey]} ${unit}`).join(', ')}`}>
          {children}
        </div>
      )}
    </section>
  )
}

/** Weekly training minutes — bar chart (magnitude per week) */
export function MinutesChart({ data }) {
  return (
    <ChartCard title="Training minutes" subtitle="Per week · last 9 weeks · this week updates live" data={data} valueKey="minutes" unit="min">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: -16, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="#2B2B2B" />
          <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: '#2B2B2B' }} tick={AXIS} interval="preserveStartEnd" />
          <YAxis tickLine={false} axisLine={false} tick={AXIS} width={44} />
          <Tooltip content={<ChartTooltip unit="min" />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="minutes" fill={LIME} radius={[3, 3, 0, 0]} activeBar={{ fill: '#BBDD00' }} isAnimationActive />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

/** Sessions per week — line chart (change over time) */
export function SessionsChart({ data }) {
  return (
    <ChartCard title="Workouts per week" subtitle="Completed sessions · last 9 weeks" data={data} valueKey="sessions" unit="sessions">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#2B2B2B" />
          <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: '#2B2B2B' }} tick={AXIS} interval="preserveStartEnd" />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={AXIS} width={40} domain={[0, 7]} />
          <Tooltip content={<ChartTooltip unit="sessions" />} cursor={{ stroke: '#57574f', strokeWidth: 1 }} />
          <Line type="monotone" dataKey="sessions" stroke={LIME} strokeWidth={2} dot={{ r: 4, fill: LIME, stroke: '#141414', strokeWidth: 2 }} activeDot={{ r: 6, fill: LIME, stroke: '#141414', strokeWidth: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
