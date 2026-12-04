import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Bell, TrendingUp, Users, Briefcase, Calendar } from 'lucide-react'
import { AnimatedNumber } from '@/components/motion/AnimatedNumber'
import { MotionItem, MotionStagger } from '@/components/motion/Motion'
import {
  Badge,
  Button,
  CardEmpty,
  CardHeader,
  CardSubtitle,
  CardTitle,
  EmptyState,
  GlassPanel,
  NeonAreaChart,
  NeonBarChart,
  NeonDonut,
  PageLoader,
  Sparkline,
  genderTone,
  marketTone,
  stageTone,
} from '@/components/ui'
import { confirmEarning, getDashboardData } from '@/lib/api'
import { SPARK_SERIES } from '@/lib/demo-data'
import { genderLabel, marketLabel } from '@/lib/constants'
import { springSoft } from '@/lib/motion'
import { playSfx } from '@/lib/sfx'
import { formatMoney } from '@/lib/utils'

function GaugeRing({
  value,
  max,
  label,
}: {
  value: number
  max: number
  label: string
}) {
  const reduce = useReducedMotion()
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  const r = 54
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c

  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center sm:h-36 sm:w-36">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={reduce ? { strokeDashoffset: offset } : { strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: reduce ? 0 : 1.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: 'drop-shadow(0 0 12px rgba(163,230,53,0.85))' }}
        />
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4B183" />
            <stop offset="55%" stopColor="#A3E635" />
            <stop offset="100%" stopColor="#BEF264" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <AnimatedNumber value={pct} className="text-xl font-extrabold tabular text-ink sm:text-2xl" />
        <span className="text-[10px] font-semibold tracking-wide text-ink-dim uppercase">{label}</span>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const qc = useQueryClient()
  const reduce = useReducedMotion()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardData,
  })

  const confirm = useMutation({
    mutationFn: confirmEarning,
    onSuccess: () => {
      playSfx('success')
      void qc.invalidateQueries({ queryKey: ['dashboard'] })
    },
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

  const stageData = Object.entries(data.stageCounts).map(([name, value]) => ({ name, value }))
  const barData = data.incomeSeries.map((d) => ({ label: d.label, value: d.income }))
  const incomeCap = Math.max(data.totalIncome + data.estimated, 1)
  const isEmpty =
    data.candidates === 0 && data.liveOffers === 0 && data.totalIncome === 0 && data.estimated === 0

  const kpis = [
    {
      label: 'Total income',
      value: data.totalIncome,
      money: true,
      delta: 'Paid + Pending + Overdue',
      spark: SPARK_SERIES.income,
      color: '#22D3EE',
      icon: TrendingUp,
    },
    {
      label: 'Estimated awaiting',
      value: data.estimated,
      money: true,
      delta: 'Confirm → income',
      spark: SPARK_SERIES.candidates,
      color: '#A78BFA',
      icon: Bell,
    },
    {
      label: 'Candidates',
      value: data.candidates,
      money: false,
      delta: `${data.liveOffers} live offers`,
      spark: SPARK_SERIES.offers,
      color: '#EC4899',
      icon: Users,
    },
    {
      label: 'Interviews (7d)',
      value: data.interviewsUpcoming,
      money: false,
      delta: 'Upcoming window',
      spark: SPARK_SERIES.interviews,
      color: '#F59E0B',
      icon: Calendar,
    },
  ]

  return (
    <MotionStagger className="overview-stage">
      {/* Action row — AppShell already owns the page title */}
      <MotionItem className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm text-ink-muted sm:text-[15px]">
          {isEmpty
            ? 'Empty desk — KPIs stay at zero until you add records or import JSON from Settings.'
            : 'Scan income, confirm estimates, and clear what needs attention today.'}
        </p>
        <Link
          to="/candidates"
          onMouseEnter={() => playSfx('pop')}
          onClick={() => playSfx('bass')}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-canvas shadow-[0_0_28px_rgb(163_230_53/0.45)] transition hover:bg-lime-glow"
        >
          Open candidates <ArrowUpRight className="h-4 w-4" />
        </Link>
      </MotionItem>

      {/* 4 KPI strip — matches ref2 products row */}
      <MotionStagger fast className="grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
        {kpis.map((k) => (
          <MotionItem key={k.label} hoverSfx>
            <GlassPanel className="!rounded-[1.75rem] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-2xl"
                  style={{ background: `${k.color}28`, boxShadow: `0 0 22px ${k.color}44` }}
                >
                  <k.icon className="h-[18px] w-[18px]" style={{ color: k.color }} />
                </div>
                <Sparkline data={k.spark} color={k.color} />
              </div>
              <p className="mt-4 text-sm text-ink-muted">{k.label}</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight tabular text-ink sm:text-3xl">
                <AnimatedNumber value={k.value} money={k.money} />
              </p>
              <p className="mt-2 text-xs text-ink-dim">{k.delta}</p>
            </GlassPanel>
          </MotionItem>
        ))}
      </MotionStagger>

      {/* Hero Pipeline + Live Desk */}
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-5">
        <MotionItem className="hero-glass relative min-h-[220px] p-7 text-white sm:min-h-[260px] sm:p-9 lg:col-span-3">
          <span
            className="hero-orb -right-6 -top-8 h-44 w-44"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, #c4b5fd, #7c3aed 55%, transparent 70%)',
            }}
            aria-hidden
          />
          <span
            className="hero-orb bottom-6 right-20 h-28 w-28"
            style={{
              background:
                'radial-gradient(circle at 40% 30%, #bef264, #a3e635 50%, transparent 72%)',
            }}
            aria-hidden
          />
          <span
            className="hero-orb right-36 top-20 h-16 w-16 opacity-75"
            style={{
              borderRadius: '1.25rem',
              filter: 'none',
              background: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
              boxShadow: '0 0 32px rgba(124,58,237,0.55)',
            }}
            aria-hidden
          />
          <p className="text-[11px] font-bold tracking-[0.22em] text-peach uppercase">
            Pipeline command
          </p>
          <h3 className="mt-3 max-w-md text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your desk into the forex pipeline
          </h3>
          <p className="mt-3 max-w-sm text-sm text-white/80 sm:text-base">
            Candidates, offers, and interviews in one floating glass command surface.
          </p>
          <Link
            to="/offers"
            onMouseEnter={() => playSfx('pop')}
            onClick={() => playSfx('bass')}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-lime/50 bg-white/10 px-4 py-2.5 text-sm font-semibold text-ink backdrop-blur-md transition hover:border-lime hover:bg-lime/15"
          >
            Browse offers <ArrowUpRight className="h-4 w-4" />
          </Link>
        </MotionItem>

        <MotionItem className="lg:col-span-2">
          <GlassPanel className="relative h-full !rounded-[1.75rem] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.16em] text-lime uppercase">
                  Live desk
                </p>
                <p className="mt-1 text-sm text-ink-muted">Paid provision</p>
                <p className="mt-1 text-3xl font-extrabold tabular text-ink">
                  <AnimatedNumber value={data.paidEarnings} money />
                </p>
              </div>
              <Briefcase className="h-7 w-7 shrink-0 text-lime/80" />
            </div>
            <GaugeRing value={data.totalIncome} max={incomeCap} label="booked" />
            <div className="mt-4 grid grid-cols-3 gap-2.5 text-sm">
              {[
                { label: 'Pending', value: data.pendingEarnings, money: true },
                { label: 'Overdue', value: data.overdueEarnings, money: true },
                { label: 'Live', value: data.liveOffers, money: false },
              ].map((cell) => (
                <div key={cell.label} className="glass-inset min-w-0 px-2.5 py-3">
                  <p className="text-[10px] font-semibold tracking-wide text-ink-dim uppercase">
                    {cell.label}
                  </p>
                  <p className="tabular mt-1 truncate text-sm font-bold text-ink sm:text-base">
                    {cell.money ? (
                      <AnimatedNumber value={cell.value} money />
                    ) : (
                      <AnimatedNumber value={cell.value} />
                    )}
                  </p>
                </div>
              ))}
            </div>
          </GlassPanel>
        </MotionItem>
      </div>

      {/* Income + Needs attention — ref2 middle row */}
      <div className="grid gap-5 sm:gap-6 xl:grid-cols-3">
        <MotionItem className="xl:col-span-2">
          <GlassPanel className="min-w-0 !rounded-[1.75rem] p-6 sm:p-8">
            <CardHeader className="mb-4 sm:mb-6">
              <div className="min-w-0">
                <CardTitle className="text-xl sm:text-2xl">Income vs estimated</CardTitle>
                <CardSubtitle>Neon series · last 7 days</CardSubtitle>
              </div>
              <Badge tone="lime">7 days</Badge>
            </CardHeader>
            <NeonAreaChart data={data.incomeSeries} />
          </GlassPanel>
        </MotionItem>
        <MotionItem>
          <GlassPanel className="flex h-full flex-col !rounded-[1.75rem] p-6 sm:p-8">
            <CardHeader className="mb-4 sm:mb-6">
              <div className="min-w-0">
                <CardTitle className="text-xl sm:text-2xl">Needs attention</CardTitle>
                <CardSubtitle>Flags that need a decision today</CardSubtitle>
              </div>
            </CardHeader>
            {data.attention.length === 0 ? (
              <CardEmpty className="flex-1">Nothing urgent — desk is clear.</CardEmpty>
            ) : (
              <ul className="space-y-3">
                {data.attention.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...springSoft, delay: 0.05 * i }}
                    className="glass-inset flex items-start justify-between gap-3 px-4 py-3.5"
                    onMouseEnter={() => playSfx('hover')}
                  >
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-ink">{item.title}</p>
                      <p className="truncate text-sm text-ink-muted">{item.subtitle}</p>
                    </div>
                    <Link
                      to={item.href}
                      className="shrink-0 text-sm font-semibold text-lime hover:underline"
                      onClick={() => playSfx('pop')}
                    >
                      Review
                    </Link>
                  </motion.li>
                ))}
              </ul>
            )}
          </GlassPanel>
        </MotionItem>
      </div>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
        <MotionItem>
          <GlassPanel className="flex h-full min-w-0 flex-col !rounded-[1.75rem] p-6 sm:p-8">
            <CardHeader className="mb-4 sm:mb-6">
              <div className="min-w-0">
                <CardTitle className="text-xl">Pipeline mix</CardTitle>
                <CardSubtitle>Candidates by stage</CardSubtitle>
              </div>
            </CardHeader>
            {stageData.length ? (
              <NeonDonut data={stageData} />
            ) : (
              <CardEmpty className="flex-1">No stage data yet.</CardEmpty>
            )}
          </GlassPanel>
        </MotionItem>
        <MotionItem>
          <GlassPanel className="min-w-0 !rounded-[1.75rem] p-6 sm:p-8">
            <CardHeader className="mb-4 sm:mb-6">
              <div className="min-w-0">
                <CardTitle className="text-xl">Daily income</CardTitle>
                <CardSubtitle>Booked provision by day</CardSubtitle>
              </div>
            </CardHeader>
            <NeonBarChart data={barData} />
          </GlassPanel>
        </MotionItem>
        <MotionItem>
          <GlassPanel className="flex h-full min-w-0 flex-col !rounded-[1.75rem] p-6 sm:p-8">
            <CardHeader className="mb-4 sm:mb-6">
              <div className="min-w-0">
                <CardTitle className="text-xl">Awaiting confirmation</CardTitle>
                <CardSubtitle>Estimated → Pending</CardSubtitle>
              </div>
            </CardHeader>
            {data.estimatedList.length === 0 ? (
              <CardEmpty className="flex-1">No estimated rows waiting.</CardEmpty>
            ) : (
              <ul className="space-y-2.5">
                {data.estimatedList.slice(0, 6).map((e, i) => (
                  <motion.li
                    key={e.id}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...springSoft, delay: 0.04 * i }}
                    className="glass-inset flex items-center justify-between gap-2 px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-medium">
                        {e.candidateName ?? 'Candidate'}
                      </p>
                      <p className="tabular text-sm text-ink-muted">{formatMoney(e.amount)}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="lime"
                      disabled={confirm.isPending}
                      onClick={() => confirm.mutate(e.id)}
                    >
                      Confirmed
                    </Button>
                  </motion.li>
                ))}
              </ul>
            )}
          </GlassPanel>
        </MotionItem>
      </div>

      <MotionItem>
        <GlassPanel className="overflow-hidden !rounded-[1.75rem] !p-0">
          <div className="flex items-center justify-between border-b border-lime/15 px-6 py-6 sm:px-8">
            <div className="min-w-0">
              <CardTitle className="text-xl sm:text-2xl">Recent candidates</CardTitle>
              <CardSubtitle>Dense register · Telegram under name</CardSubtitle>
            </div>
            <Link
              to="/candidates"
              className="text-sm font-semibold text-lime hover:underline"
              onMouseEnter={() => playSfx('pop')}
            >
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table min-w-[720px]">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Market</th>
                  <th>Gender</th>
                  <th>Stage</th>
                  <th>Source</th>
                  <th>Telegram</th>
                </tr>
              </thead>
              <tbody>
                {data.recentCandidates.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="!py-12 text-center text-base text-ink-muted">
                      No candidates yet for this account.
                    </td>
                  </tr>
                ) : (
                  data.recentCandidates.map((c, i) => (
                    <motion.tr
                      key={c.id}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...springSoft, delay: 0.035 * i }}
                      onMouseEnter={() => playSfx('hover')}
                    >
                      <td className="font-semibold">{c.name}</td>
                      <td>
                        {c.market ? (
                          <Badge tone={marketTone(c.market)}>{marketLabel(c.market)}</Badge>
                        ) : (
                          <span className="text-ink-dim">—</span>
                        )}
                      </td>
                      <td>
                        {c.gender ? (
                          <Badge tone={genderTone(c.gender)}>{genderLabel(c.gender)}</Badge>
                        ) : (
                          <span className="text-ink-dim">—</span>
                        )}
                      </td>
                      <td>
                        <Badge tone={stageTone(c.stage)}>{c.stage}</Badge>
                      </td>
                      <td className="text-ink-muted">{c.source ?? '—'}</td>
                      <td className="text-ink-muted">
                        {c.telegram ? `@${c.telegram.replace(/^@/, '')}` : '—'}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </GlassPanel>
      </MotionItem>
    </MotionStagger>
  )
}
