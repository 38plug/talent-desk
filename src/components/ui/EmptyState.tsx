import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'cc-card flex flex-col items-center justify-center border-dashed px-6 py-14 text-center sm:py-16',
        className,
      )}
    >
      <p className="mb-1 text-[11px] font-bold tracking-[0.22em] text-bright-lime uppercase">
        {APP_NAME}
      </p>
      <h3 className="text-lg font-extrabold tracking-tight text-ink">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'h-8 w-8 animate-spin rounded-full border-2 border-lime/25 border-t-lime',
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner />
    </div>
  )
}
