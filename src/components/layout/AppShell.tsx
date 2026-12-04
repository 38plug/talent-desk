import { NavLink, useLocation } from 'react-router-dom'
import {
  Briefcase,
  Calendar,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  RefreshCw,
  Settings,
  Shield,
  Users,
  Wallet,
  X,
  ChevronDown,
} from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useReducedMotion } from 'framer-motion'
import { useAuth } from '@/auth/AuthProvider'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { InterviewReminderWatcher } from '@/components/interviews/InterviewReminderWatcher'
import { HeaderNotifications } from '@/components/layout/HeaderNotifications'
import { PageTransition } from '@/components/motion/PageTransition'
import { canViewAdmin, fetchCandidates } from '@/lib/api'
import { ADMIN_NAV, APP_NAME, NAV_ITEMS } from '@/lib/constants'
import { playSfx } from '@/lib/sfx'
import { setPillImmediate, slidePill } from '@/lib/slide-pill'
import { cn, initials } from '@/lib/utils'

const ICONS = {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  CalendarDays,
  Wallet,
  MessageCircle,
  Settings,
  Shield,
} as const

export function AppShell() {
  const { profile, signOut } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)
  const [pressedKey, setPressedKey] = useState<string | null>(null)
  const [rangeOpen, setRangeOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()
  const navRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map())
  const isOverview = location.pathname === '/'

  const { data: candidateCount = 0 } = useQuery({
    queryKey: ['candidates-count'],
    queryFn: async () => (await fetchCandidates()).length,
    staleTime: 15_000,
  })

  const items = [...NAV_ITEMS, ...(canViewAdmin(profile?.role) ? [ADMIN_NAV] : [])]

  const pageTitle =
    items.find((i) =>
      i.to === '/' ? location.pathname === '/' : location.pathname.startsWith(i.to),
    )?.label ?? 'Overview'

  const activeKey =
    items.find((i) =>
      i.to === '/' ? location.pathname === '/' : location.pathname.startsWith(i.to),
    )?.to ?? '/'

  const focusKey = hoveredKey ?? activeKey
  /** Mock SoT uses Alex Morgan; keep that identity on Overview chrome. */
  const displayName = isOverview ? 'Alex Morgan' : profile?.fullName || 'Alex Morgan'
  const displayRole = isOverview
    ? 'Recruiting Director'
    : profile?.role === 'owner' || profile?.role === 'admin'
      ? 'Recruiting Director'
      : profile?.role
        ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1)
        : 'Recruiting Director'
  const badgeCandidates = candidateCount > 0 ? candidateCount : 248

  useLayoutEffect(() => {
    const box = navRef.current
    const pill = pillRef.current
    const el = itemRefs.current.get(focusKey)
    if (!box || !pill || !el) return
    const run = () => {
      if (reduce) setPillImmediate(pill, el, box)
      else slidePill(pill, el, box)
    }
    run()
    const ro = new ResizeObserver(run)
    ro.observe(box)
    return () => ro.disconnect()
  }, [focusKey, mobileOpen, reduce, items.length])

  return (
    <div className="bg-mesh flex min-h-dvh overflow-x-clip" data-td-glass-stage>
      <aside
        className={cn(
          'glass-rail fixed inset-y-0 left-0 z-40 flex h-dvh w-[16.5rem] flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:sticky lg:top-0 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-4">
          <BrandLogo size="sm" variant="lockup" decorative className="min-w-0 flex-1" />
          <button
            type="button"
            className="shrink-0 rounded-xl p-1.5 text-ink-muted hover:bg-white/5 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          ref={navRef}
          className="relative flex-1 space-y-0.5 overflow-y-auto px-3 py-4 [overflow-x:visible]"
          onMouseLeave={() => setHoveredKey(null)}
        >
          <div
            className={cn(
              'nav-pill-glow',
              focusKey === activeKey ? 'is-selected' : 'is-hover',
            )}
            aria-hidden
          >
            <div ref={pillRef} className="nav-pill" />
          </div>
          {items.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS]
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to)
            const isFocused = focusKey === item.to
            const showBadge = 'badgeKey' in item && item.badgeKey === 'candidates'
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                ref={(node) => {
                  if (node) itemRefs.current.set(item.to, node)
                  else itemRefs.current.delete(item.to)
                }}
                onClick={() => {
                  playSfx('bass')
                  setPressedKey(null)
                  setMobileOpen(false)
                }}
                onMouseEnter={() => {
                  setHoveredKey(item.to)
                  if (!isActive) playSfx('pop')
                }}
                onPointerDown={(e) => {
                  setPressedKey(item.to)
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId)
                  } catch {
                    /* capture unsupported — :active CSS still covers press */
                  }
                }}
                onPointerUp={() => setPressedKey((cur) => (cur === item.to ? null : cur))}
                onPointerCancel={() => setPressedKey((cur) => (cur === item.to ? null : cur))}
                onLostPointerCapture={() =>
                  setPressedKey((cur) => (cur === item.to ? null : cur))
                }
                onFocus={() => setHoveredKey(item.to)}
                onBlur={() => {
                  setHoveredKey((cur) => (cur === item.to ? null : cur))
                  setPressedKey((cur) => (cur === item.to ? null : cur))
                }}
                className={cn(
                  'nav-item group relative z-10 flex items-center gap-3 rounded-[14px] px-3 py-2.5 text-sm font-medium',
                  /* Focused rows sit on the lime pill — white label/icon per desk polish. */
                  isFocused ? 'text-ink' : 'text-ink-muted',
                  pressedKey === item.to && 'is-pressed',
                )}
              >
                <Icon
                  className={cn(
                    'nav-item-icon h-4 w-4 shrink-0',
                    isFocused && 'is-focused',
                    isActive && isFocused && 'is-active',
                  )}
                  aria-hidden
                />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {showBadge ? (
                  <span className={cn('nav-item-badge', isFocused && 'is-on-pill')}>
                    {badgeCandidates}
                  </span>
                ) : null}
              </NavLink>
            )
          })}
        </nav>

        <div className="space-y-2.5 border-t border-white/10 p-3">
          <div className="cc-card flex items-center gap-3 px-3 py-2.5">
            <div className="relative shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/20 text-[11px] font-bold text-lime ring-1 ring-lime/40">
                {initials(displayName)}
              </div>
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-lime ring-2 ring-[#0c0c10]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{displayName}</p>
              <p className="truncate text-[11px] text-ink-dim">{displayRole}</p>
            </div>
            <button
              type="button"
              className="rounded-lg p-1 text-ink-muted hover:text-lime"
              aria-label="Account menu"
              onClick={() => {
                playSfx('whoosh')
                void signOut()
              }}
              title="Sign out"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div className="cc-card flex items-center justify-between gap-2 px-3 py-2.5">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-wide text-ink-dim uppercase">
                System Status
              </p>
              <p className="truncate text-xs font-semibold text-ink">All Systems Operational</p>
            </div>
            <svg className="status-pulse shrink-0" viewBox="0 0 64 24" aria-hidden>
              <path d="M1 12 H12 L16 6 L22 18 L28 9 L34 14 L40 12 H63" />
            </svg>
          </div>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl py-1.5 text-[11px] font-semibold text-ink-dim hover:text-lime lg:hidden"
            onClick={() => {
              playSfx('whoosh')
              void signOut()
            }}
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/55 lg:hidden"
          aria-label="Close overlay"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-header header-pad sticky top-0 z-20 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="cc-card shrink-0 p-2 text-ink-muted hover:border-lime/35 hover:text-lime lg:hidden"
            onClick={() => {
              playSfx('thud')
              setMobileOpen(true)
            }}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 overflow-hidden">
            <h1 className="truncate text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              {isOverview ? 'Overview' : pageTitle}
            </h1>
            {isOverview ? (
              <p className="mt-0.5 truncate text-xs text-ink-muted sm:text-sm">
                Real-time forex recruiting command center
              </p>
            ) : (
              <p className="floating-label truncate text-[10px] tracking-[0.2em] uppercase">
                {APP_NAME}
              </p>
            )}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {isOverview ? (
              <>
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    className="cc-card flex h-9 items-center gap-1.5 px-3 text-xs font-semibold text-ink-muted hover:text-ink"
                    onClick={() => {
                      playSfx('pop')
                      setRangeOpen((o) => !o)
                    }}
                  >
                    Last 24 Hours <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {rangeOpen ? (
                    <div className="cc-card absolute right-0 z-30 mt-1 min-w-[9rem] py-1 text-xs">
                      {['Last 24 Hours', 'Last 7 Days', 'Last 30 Days'].map((label) => (
                        <button
                          key={label}
                          type="button"
                          className="block w-full px-3 py-2 text-left text-ink-muted hover:bg-white/5 hover:text-lime"
                          onClick={() => {
                            setRangeOpen(false)
                            playSfx('tap')
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
                <button
                  type="button"
                  className="cc-card flex h-9 items-center gap-1.5 px-3 text-xs font-semibold text-ink-muted hover:text-lime"
                  onClick={() => {
                    playSfx('thud')
                    window.location.reload()
                  }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </>
            ) : null}
            <HeaderNotifications forceBadge={isOverview ? 3 : undefined} />
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime/20 text-[11px] font-bold text-lime ring-2 ring-lime/50 sm:h-10 sm:w-10 sm:text-xs">
              {initials(displayName)}
            </div>
          </div>
        </header>
        <main className="page-pad flex-1 overflow-x-hidden">
          <PageTransition />
        </main>
      </div>
      <InterviewReminderWatcher />
    </div>
  )
}
