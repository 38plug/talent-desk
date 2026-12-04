import { useSyncExternalStore } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  MapPin,
  Radio,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AnimatedNumber } from '@/components/motion/AnimatedNumber'
import { MotionItem, MotionStagger } from '@/components/motion/Motion'
import { EmptyState, PageLoader, Sparkline } from '@/components/ui'
import { getDashboardData } from '@/lib/api'
import { SPARK_SERIES } from '@/lib/demo-data'
import { springSoft } from '@/lib/motion'
import { playSfx } from '@/lib/sfx'
import {
  getAccentHex,
  getBrightAccentHex,
  subscribeVisualAccent,
} from '@/lib/visual-theme'
import { cn, formatMoney, initials } from '@/lib/utils'

function relativeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime()
  const m = Math.max(0, Math.floor(ms / 60_000))
  if (m < 60) return `${m || 1}m ago`
  const h = Math.floor(m / 60)
  if (h < 48) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export function DashboardPage() {
  const reduce = useReducedMotion()
  const accent = useSyncExternalStore(subscribeVisualAccent, getAccentHex, () => '#A3E635')
  const bright = useSyncExternalStore(
    subscribeVisualAccent,
    getBrightAccentHex,
    () => '#A3FF12',
  )
  const pipelineColors = [bright, '#4ADE80', '#EAB308', '#64748B']
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardData,
  })

  if (isLoading) return <PageLoader />
  if (isError || !data) {
    return (
      <EmptyState
        title="Dashboard unavailable"
        description={error instanceof Error ? error.message : 'Could not load metrics.'}
      />
    )
  }

  const empty = data.candidates === 0 && data.liveOffers === 0
  const activeCandidates = data.candidates
  const inPipelines = data.liveOffers
  const interviewsToday = data.interviewsUpcoming
  const offersExtended = data.liveOffers
  const newCandidates = data.candidates
  const interviewsScheduled = data.interviewsUpcoming
  const offersAccepted = (data.stageCounts.Accepted ?? 0) + (data.stageCounts.Hired ?? 0)

  const stageData =
    Object.keys(data.stageCounts).length > 0
      ? Object.entries(data.stageCounts).map(([name, value]) => ({ name, value }))
      : []

  const stageTotal = stageData.reduce((s, d) => s + d.value, 0)
  const stageLegend = stageData.map((d) => ({
    ...d,
    pct: stageTotal ? Math.round((d.value / stageTotal) * 100) : 0,
  }))

  const topTalent = data.recentCandidates.slice(0, 3).map((c, i) => ({
    name: c.name,
    role: c.stage,
    match: Math.max(70, 98 - i * 3),
    sparkData: [SPARK_SERIES.income, SPARK_SERIES.offers, SPARK_SERIES.candidates][i]!,
  }))

  const activityFeed = data.activity.slice(0, 4).map((a) => ({
    id: a.id,
    name: a.message.split(' ')[0] || 'Desk',
    message: a.message,
    pipeline: a.entityType,
    ago: relativeAgo(a.createdAt),
  }))

  const hiringSnapshot = Object.entries(
    data.recentCandidates.reduce<Record<string, number>>((acc, c) => {
      const key = c.currentLocation || c.country || 'Unassigned'
      acc[key] = (acc[key] ?? 0) + 1
      return acc
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([desk, open]) => ({ desk, open, focus: 'Live candidates' }))

  const healthSeries = data.incomeSeries.map((row) => ({
    label: row.label,
    value: Math.min(100, Math.round((row.income + row.estimated) / 50) || 0),
  }))
  const healthScore =
    stageTotal === 0
      ? 0
      : Math.min(
          100,
          Math.round(
            (((data.stageCounts.Interview ?? 0) +
              (data.stageCounts.Offer ?? 0) +
              (data.stageCounts.Accepted ?? 0) +
              (data.stageCounts.Hired ?? 0)) /
              stageTotal) *
              100,
          ),
        )

  const heroKpis = [
    { label: 'Active Candidates', value: activeCandidates, icon: Users },
    { label: 'In Pipelines', value: inPipelines, icon: Radio },
    { label: 'Interviews Upcoming', value: interviewsToday, icon: CheckCircle2 },
    { label: 'Live Offers', value: offersExtended, icon: FileCheck2 },
  ]

  return (
    <MotionStagger className="overview-stage">
      {empty ? (
        <MotionItem className="cc-card border-dashed px-4 py-3 text-sm text-ink-muted">
          Talent Desk has no pipeline rows yet for this account. KPIs stay at zero until you add
          records or import JSON from Settings.
        </MotionItem>
      ) : null}

      <MotionItem className="command-hero p-5 sm:p-6 lg:p-7">
        <div className="command-hero__map" aria-hidden />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-end">
          <div className="min-w-0 max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-bright-lime uppercase">
              Command Center
            </p>
            <h2 className="mt-2 text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
              Talent fuels performance.
              <br />
              We connect the <span className="text-bright-lime text-glow-lime">right traders</span>.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              Monitor active desks, pipeline velocity, and interview load across every forex
              recruiting theater — in one glass command surface.
            </p>
            <Link
              to="/offers"
              onMouseEnter={() => playSfx('pop')}
              onClick={() => playSfx('bass')}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-bright-lime px-4 py-2.5 text-sm font-bold text-canvas shadow-[0_0_28px_rgb(var(--bright-rgb)/0.45)] transition hover:brightness-110"
            >
              View Active Pipelines <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-0 border-t border-lime/20 sm:grid-cols-4 sm:border-t-0 sm:border-l sm:border-lime/20 lg:pl-2">
            {heroKpis.map((k, i) => (
              <div
                key={k.label}
                className={cn(
                  'px-3 py-3 sm:px-3.5 sm:py-1',
                  i > 0 && 'sm:border-l sm:border-lime/15',
                  i % 2 === 1 && 'border-l border-lime/15 sm:border-l-0',
                  i >= 2 && 'border-t border-lime/15 sm:border-t-0',
                )}
              >
                <k.icon className="h-3.5 w-3.5 text-bright-lime" aria-hidden />
                <p className="mt-2 text-2xl font-extrabold tabular text-ink sm:text-[1.75rem]">
                  <AnimatedNumber value={k.value} />
                </p>
                <p className="mt-1 text-[10px] font-medium leading-snug text-ink-muted">{k.label}</p>
                <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[10px] font-semibold text-ink-dim">
                  <ArrowUpRight className="h-3 w-3 text-lime" />
                  Live desk
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionItem>

      <div className="grid gap-3 sm:gap-4 xl:grid-cols-4">
        <MotionItem className="cc-card flex flex-col p-4 sm:p-5 xl:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-ink">Pipeline Overview</p>
            <Link to="/candidates" className="text-[11px] font-semibold text-lime hover:underline">
              View all
            </Link>
          </div>
          {stageTotal === 0 ? (
            <p className="mt-8 text-center text-sm text-ink-dim">No stage rows yet</p>
          ) : (
            <>
              <div className="relative mx-auto mt-3 h-36 w-36">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stageData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="62%"
                      outerRadius="88%"
                      paddingAngle={3}
                      stroke="none"
                    >
                      {stageData.map((_, i) => (
                        <Cell key={i} fill={pipelineColors[i % pipelineColors.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-xl font-extrabold tabular text-ink">{stageTotal}</p>
                  <p className="text-[10px] font-semibold tracking-wide text-ink-dim uppercase">
                    Total
                  </p>
                </div>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs">
                {stageLegend.slice(0, 4).map((d) => (
                  <li key={d.name} className="flex items-center justify-between text-ink-muted">
                    <span>{d.name}</span>
                    <span className="tabular font-semibold text-ink">{d.pct}%</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <p className="text-sm font-bold text-ink">Top Talent This Week</p>
          <p className="mt-0.5 text-xs text-ink-dim">Recent candidates on the desk</p>
          {topTalent.length === 0 ? (
            <p className="mt-8 text-center text-sm text-ink-dim">No candidates yet</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topTalent.map((t, i) => (
                <motion.li
                  key={t.name}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springSoft, delay: 0.04 * i }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime/15 text-[10px] font-bold text-lime ring-1 ring-lime/30">
                    {initials(t.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
                    <p className="truncate text-[11px] text-ink-dim">{t.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold text-lime">{t.match}% match</p>
                    <Sparkline data={t.sparkData} color={accent} />
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-ink">Pipeline Health</p>
              <p className="mt-0.5 text-xs text-ink-dim">Active stages vs total</p>
            </div>
            <ShieldCheck className="h-5 w-5 text-lime" aria-hidden />
          </div>
          <p className="mt-4 text-3xl font-extrabold text-lime">
            {healthScore}%{' '}
            <span className="text-lg font-semibold text-ink">
              {stageTotal === 0 ? 'Idle' : healthScore >= 60 ? 'Healthy' : 'Building'}
            </span>
          </p>
          <p className="mt-1 text-xs text-ink-dim">
            Paid {formatMoney(data.paidEarnings)} · Est {formatMoney(data.estimated)}
          </p>
          <div className="mt-3 h-28 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthSeries} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="label" hide />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} width={28} />
                <Tooltip
                  contentStyle={{
                    background: '#12141a',
                    border: `1px solid color-mix(in srgb, ${accent} 45%, transparent)`,
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={accent}
                  fill="url(#healthFill)"
                  strokeWidth={2.5}
                  style={{ filter: `drop-shadow(0 0 6px ${accent}a6)` }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <p className="text-sm font-bold text-ink">Recruitment Activity</p>
          <p className="mt-0.5 text-xs text-ink-dim">Live desk totals</p>
          <p className="mt-5 text-3xl font-extrabold tabular text-ink sm:text-4xl">
            <AnimatedNumber value={newCandidates} />
          </p>
          <p className="mt-1 text-sm text-ink-muted">Candidates</p>
          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-lime/20 bg-white/[0.03] px-3 py-2.5">
              <Radio className="h-4 w-4 text-lime" />
              <div>
                <p className="text-sm font-bold tabular text-ink">{interviewsScheduled}</p>
                <p className="text-[11px] text-ink-dim">Interviews Scheduled</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-lime/20 bg-white/[0.03] px-3 py-2.5">
              <FileCheck2 className="h-4 w-4 text-lime" />
              <div>
                <p className="text-sm font-bold tabular text-ink">{offersAccepted}</p>
                <p className="text-[11px] text-ink-dim">Accepted / Hired</p>
              </div>
            </div>
          </div>
        </MotionItem>
      </div>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-5">
        <MotionItem className="cc-card p-4 sm:p-5 lg:col-span-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-ink">Live Hiring Snapshot</p>
              <p className="mt-0.5 text-xs text-ink-dim">Candidates by location</p>
            </div>
            <MapPin className="h-4 w-4 text-lime" />
          </div>
          {hiringSnapshot.length === 0 ? (
            <p className="mt-8 text-center text-sm text-ink-dim">
              Locations appear when candidates have country or current location set.
            </p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {hiringSnapshot.map((h) => (
                <div
                  key={h.desk}
                  className="rounded-xl border border-lime/20 bg-white/[0.03] px-3.5 py-3.5"
                >
                  <p className="mt-0.5 text-sm font-bold text-ink">{h.desk}</p>
                  <p className="mt-0.5 text-[11px] text-ink-dim">{h.focus}</p>
                  <p className="mt-3 text-xl font-extrabold tabular text-lime">
                    {h.open}{' '}
                    <span className="text-xs font-semibold text-ink-muted">on desk</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5 lg:col-span-2">
          <p className="text-sm font-bold text-ink">Recent Activity</p>
          <p className="mt-0.5 text-xs text-ink-dim">Live desk feed</p>
          {activityFeed.length === 0 ? (
            <p className="mt-8 text-center text-sm text-ink-dim">
              Activity appears when you add candidates, offers, or interviews.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {activityFeed.map((a, i) => (
                <motion.li
                  key={a.id}
                  initial={reduce ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...springSoft, delay: 0.04 * i }}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-[10px] font-bold text-lime ring-1 ring-lime/25">
                    {initials(a.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-ink">
                      <span className="font-semibold">{a.name}</span>{' '}
                      <span className="text-ink-muted">{a.message}</span>
                    </p>
                    <p className="truncate text-[11px] text-ink-dim">{a.pipeline}</p>
                  </div>
                  <span className="shrink-0 text-[11px] tabular text-ink-dim">{a.ago}</span>
                </motion.li>
              ))}
            </ul>
          )}
        </MotionItem>
      </div>
    </MotionStagger>
  )
}
