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
import { cn, initials } from '@/lib/utils'

const MOCK_TOP_TALENT = [
  { name: 'Elena Voss', role: 'Senior FX Trader', match: 98, spark: SPARK_SERIES.income },
  { name: 'Marcus Chen', role: 'Prop Desk Lead', match: 94, spark: SPARK_SERIES.offers },
  { name: 'Sofia Almeida', role: 'Quant Strategist', match: 91, spark: SPARK_SERIES.candidates },
]

const MOCK_HIRING = [
  { city: 'London', desk: 'London Prop Desk', focus: 'FX Spot · Scalping', open: 6, flag: '🇬🇧' },
  { city: 'Singapore', desk: 'Singapore Desk', focus: 'Asia Session · Swaps', open: 4, flag: '🇸🇬' },
  { city: 'Manila', desk: 'Philippines Desk', focus: 'APAC Support · Night', open: 5, flag: '🇵🇭' },
]

const MOCK_ACTIVITY = [
  {
    id: 'm1',
    name: 'Yuki Tanaka',
    message: 'moved to Interview stage',
    pipeline: 'London Prop Desk',
    ago: '10m ago',
  },
  {
    id: 'm2',
    name: 'Noah Okeke',
    message: 'accepted offer package',
    pipeline: 'Singapore Desk',
    ago: '28m ago',
  },
  {
    id: 'm3',
    name: 'Priya Shah',
    message: 'added to Screening',
    pipeline: 'Remote Global',
    ago: '1h ago',
  },
  {
    id: 'm4',
    name: 'Jonas Berg',
    message: 'interview confirmed',
    pipeline: 'London Prop Desk',
    ago: '2h ago',
  },
]

const HEALTH_SERIES = [
  { label: 'Mon', value: 62 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 71 },
  { label: 'Thu', value: 78 },
  { label: 'Fri', value: 82 },
  { label: 'Sat', value: 85 },
  { label: 'Sun', value: 87 },
]

const PIPELINE_COLORS = ['#A3FF12', '#4ADE80', '#EAB308', '#64748B']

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
  const activeCandidates = empty ? 248 : data.candidates
  const inPipelines = empty ? 16 : Math.max(1, data.liveOffers)
  const interviewsToday = empty ? 23 : data.interviewsUpcoming
  const offersExtended = empty ? 7 : Math.min(data.liveOffers || 7, 99)
  const newCandidates = empty ? 142 : Math.max(data.candidates, 1)
  const interviewsScheduled = empty ? 32 : data.interviewsUpcoming
  const offersAccepted = empty
    ? 7
    : (data.stageCounts.Accepted ?? 0) + (data.stageCounts.Hired ?? 0)

  const stageData = empty
    ? [
        { name: 'Sourcing', value: 92 },
        { name: 'Screening', value: 67 },
        { name: 'Interview', value: 55 },
        { name: 'Offer', value: 34 },
      ]
    : Object.entries(data.stageCounts).map(([name, value]) => ({ name, value }))

  const stageTotal = stageData.reduce((s, d) => s + d.value, 0) || activeCandidates
  const stageLegend = stageData.map((d) => ({
    ...d,
    pct: stageTotal ? Math.round((d.value / stageTotal) * 100) : 0,
  }))

  const topTalent =
    data.recentCandidates.length >= 3
      ? data.recentCandidates.slice(0, 3).map((c, i) => ({
          name: c.name,
          role: c.stage,
          match: 98 - i * 3,
          sparkData: MOCK_TOP_TALENT[i]!.spark,
        }))
      : MOCK_TOP_TALENT.map((t) => ({
          name: t.name,
          role: t.role,
          match: t.match,
          sparkData: t.spark,
        }))

  const activityFeed =
    data.activity.length > 0
      ? data.activity.slice(0, 4).map((a) => ({
          id: a.id,
          name: a.message.split(' ')[0] || 'Desk',
          message: a.message,
          pipeline: a.entityType,
          ago: relativeAgo(a.createdAt),
        }))
      : MOCK_ACTIVITY

  const heroKpis = [
    {
      label: 'Active Candidates',
      value: activeCandidates,
      delta: empty ? '18%' : '12%',
      icon: Users,
    },
    {
      label: 'In Pipelines',
      value: inPipelines,
      delta: empty ? '2' : '1',
      icon: Radio,
      deltaIsCount: true,
    },
    {
      label: 'Interviews Today',
      value: interviewsToday,
      delta: empty ? '15%' : '8%',
      icon: CheckCircle2,
    },
    {
      label: 'Offers Extended',
      value: offersExtended,
      delta: empty ? '40%' : '10%',
      icon: FileCheck2,
    },
  ]

  return (
    <MotionStagger className="overview-stage">
      {/* COMMAND CENTER hero */}
      <MotionItem className="command-hero p-5 sm:p-6 lg:p-7">
        <div className="command-hero__map" aria-hidden />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-end">
          <div className="min-w-0 max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#A3FF12] uppercase">
              Command Center
            </p>
            <h2 className="mt-2 text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
              Talent fuels performance.
              <br />
              We connect the <span className="text-[#A3FF12] text-glow-lime">right traders</span>.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              Monitor active desks, pipeline velocity, and interview load across every forex
              recruiting theater — in one glass command surface.
            </p>
            <Link
              to="/offers"
              onMouseEnter={() => playSfx('pop')}
              onClick={() => playSfx('bass')}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#A3FF12] px-4 py-2.5 text-sm font-bold text-canvas shadow-[0_0_28px_rgb(163_255_18/0.45)] transition hover:brightness-110"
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
                <k.icon className="h-3.5 w-3.5 text-[#A3FF12]" aria-hidden />
                <p className="mt-2 text-2xl font-extrabold tabular text-ink sm:text-[1.75rem]">
                  <AnimatedNumber value={k.value} />
                </p>
                <p className="mt-1 text-[10px] font-medium leading-snug text-ink-muted">{k.label}</p>
                <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[10px] font-semibold text-[#A3FF12]">
                  <ArrowUpRight className="h-3 w-3" />
                  ↑ {k.delta}
                  <span className="font-normal text-ink-dim">vs yesterday</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionItem>

      {/* Mid row */}
      <div className="grid gap-3 sm:gap-4 xl:grid-cols-4">
        <MotionItem className="cc-card flex flex-col p-4 sm:p-5 xl:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-ink">Pipeline Overview</p>
            <Link to="/candidates" className="text-[11px] font-semibold text-lime hover:underline">
              View all
            </Link>
          </div>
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
                    <Cell key={i} fill={PIPELINE_COLORS[i % PIPELINE_COLORS.length]} />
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
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <p className="text-sm font-bold text-ink">Top Talent This Week</p>
          <p className="mt-0.5 text-xs text-ink-dim">Highest match scores</p>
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
                  <Sparkline data={t.sparkData} color="#A3E635" />
                </div>
              </motion.li>
            ))}
          </ul>
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-ink">Pipeline Health</p>
              <p className="mt-0.5 text-xs text-ink-dim">Velocity & conversion</p>
            </div>
            <ShieldCheck className="h-5 w-5 text-lime" aria-hidden />
          </div>
          <p className="mt-4 text-3xl font-extrabold text-lime">
            87% <span className="text-lg font-semibold text-ink">Healthy</span>
          </p>
          <p className="mt-1 text-xs font-semibold text-lime">
            ↑ 6% <span className="font-normal text-ink-dim">vs last week</span>
          </p>
          <div className="mt-3 h-28 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HEALTH_SERIES} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A3E635" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#A3E635" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="label" hide />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} width={28} />
                <Tooltip
                  contentStyle={{
                    background: '#12141a',
                    border: '1px solid rgba(163,230,53,0.3)',
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#A3E635"
                  fill="url(#healthFill)"
                  strokeWidth={2.5}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(163,230,53,0.65))' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5">
          <p className="text-sm font-bold text-ink">Recruitment Activity</p>
          <p className="mt-0.5 text-xs text-ink-dim">This week</p>
          <p className="mt-5 text-3xl font-extrabold tabular text-ink sm:text-4xl">
            <AnimatedNumber value={newCandidates} />
          </p>
          <p className="mt-1 text-sm text-ink-muted">New Candidates</p>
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
                <p className="text-[11px] text-ink-dim">Offers Accepted</p>
              </div>
            </div>
          </div>
        </MotionItem>
      </div>

      {/* Bottom row */}
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-5">
        <MotionItem className="cc-card p-4 sm:p-5 lg:col-span-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-ink">Live Hiring Snapshot</p>
              <p className="mt-0.5 text-xs text-ink-dim">Open roles by theater</p>
            </div>
            <MapPin className="h-4 w-4 text-lime" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {MOCK_HIRING.map((h) => (
              <div
                key={h.city}
                className="rounded-xl border border-lime/20 bg-white/[0.03] px-3.5 py-3.5"
              >
                <p className="text-lg" aria-hidden>
                  {h.flag}
                </p>
                <p className="mt-2 text-sm font-bold text-ink">{h.desk}</p>
                <p className="mt-0.5 text-[11px] text-ink-dim">{h.focus}</p>
                <p className="mt-3 text-xl font-extrabold tabular text-lime">
                  {h.open}{' '}
                  <span className="text-xs font-semibold text-ink-muted">open roles</span>
                </p>
              </div>
            ))}
          </div>
        </MotionItem>

        <MotionItem className="cc-card p-4 sm:p-5 lg:col-span-2">
          <p className="text-sm font-bold text-ink">Recent Activity</p>
          <p className="mt-0.5 text-xs text-ink-dim">Live desk feed</p>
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
        </MotionItem>
      </div>
    </MotionStagger>
  )
}
