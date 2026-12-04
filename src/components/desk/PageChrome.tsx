import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Shared Overview spacing rhythm for every desk page. */
export function PageStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('overview-stage', className)}>{children}</div>
}

/** Dotted-map command hero used on Overview and mirrored on list pages. */
export function CommandHero({
  kicker = 'Command Center',
  title,
  description,
  action,
  children,
  className,
}: {
  kicker?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <section className={cn('command-hero p-5 sm:p-6 lg:p-7', className)}>
      <div className="command-hero__map" aria-hidden />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
        <div className="min-w-0 max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.22em] text-bright-lime uppercase">
            {kicker}
          </p>
          <h2 className="mt-2 text-[1.45rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[1.75rem]">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">{description}</p>
          ) : null}
          {action ? <div className="mt-5 flex flex-wrap items-center gap-2">{action}</div> : null}
        </div>
        {children ? <div className="min-w-0">{children}</div> : null}
      </div>
    </section>
  )
}

/** Overview-matching panel (`.cc-card`). */
export function CcCard({
  children,
  className,
  as: Comp = 'div',
  ...props
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'ul' | 'li'
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Comp className={cn('cc-card', className)} {...props}>
      {children}
    </Comp>
  )
}

/** Filter / CTA row sitting on glass like Overview tool chrome. */
export function DeskToolbar({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('cc-card flex flex-wrap items-center gap-3 p-3 sm:p-3.5', className)}>
      {children}
    </div>
  )
}

/** Compact KPI tile for page heroes / strips. */
export function MetricTile({
  label,
  value,
  hint,
  className,
}: {
  label: string
  value: ReactNode
  hint?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-lime/20 bg-white/[0.03] px-3.5 py-3',
        className,
      )}
    >
      <p className="text-[10px] font-semibold tracking-[0.16em] text-lime/80 uppercase">{label}</p>
      <p className="mt-1.5 text-2xl font-extrabold tabular tracking-tight text-ink">{value}</p>
      {hint ? <p className="mt-1 text-[11px] text-ink-muted">{hint}</p> : null}
    </div>
  )
}
