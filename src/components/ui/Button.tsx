import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { playSfx } from '@/lib/sfx'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-lime text-canvas hover:bg-lime-glow shadow-[0_0_20px_rgb(198_244_50/0.35)] border-transparent',
  secondary:
    'bg-surface-raised text-ink border-border hover:border-border-strong hover:bg-surface-hover',
  /** Liquid glass chrome — WebGL (@ybouane/liquidglass) + frost fallback. */
  glass:
    'liquid-glass-host relative isolate overflow-hidden border-white/12 text-ink shadow-[0_8px_24px_rgb(0_0_0/0.35)] hover:border-lime/35',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-white/5 border-transparent',
  danger: 'bg-rose/15 text-rose border-rose/30 hover:bg-rose/25',
  cyan: 'bg-cyan text-canvas hover:bg-cyan-glow border-transparent glow-cyan',
  magenta: 'bg-magenta text-white hover:bg-magenta-glow border-transparent glow-magenta',
  lime: 'bg-lime text-canvas hover:bg-lime-glow border-transparent glow-lime',
} as const

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-[10px]',
  md: 'h-10 px-4 text-sm rounded-[12px]',
  lg: 'h-11 px-5 text-sm rounded-[12px]',
  icon: 'h-10 w-10 rounded-[12px] p-0',
} as const

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  sfx?: boolean
}

/**
 * Glass chrome uses skill-inspired frost (tint/rim/atmosphere) without a
 * per-button WebGL root — small controls would exhaust the browser context cap.
 * Panels / modals own the @ybouane/liquidglass WebGL slots.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      type = 'button',
      disabled,
      sfx = true,
      onClick,
      onMouseEnter,
      children,
      ...props
    },
    ref,
  ) => {
    const liquid = variant === 'glass'

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center gap-2 border font-semibold transition-all duration-200',
          'disabled:pointer-events-none disabled:opacity-45',
          variants[variant],
          sizes[size],
          liquid && 'liquid-glass-host--frost',
          className,
        )}
        onMouseEnter={(e) => {
          if (sfx && !disabled) playSfx('hover')
          onMouseEnter?.(e)
        }}
        onClick={(e) => {
          if (sfx && !disabled) playSfx('tap')
          onClick?.(e)
        }}
        {...props}
      >
        {liquid ? (
          <>
            <span
              className="td-liquid-atmosphere pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
              aria-hidden
            >
              <span className="td-liquid-atmosphere__mesh" />
              <span className="td-liquid-atmosphere__orb td-liquid-atmosphere__orb--lime" />
            </span>
            <span className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[inherit]" aria-hidden>
              <span className="td-glass-tint absolute inset-0 rounded-[inherit]" />
              <span className="td-glass-rim absolute inset-0 rounded-[inherit]" />
            </span>
            <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
          </>
        ) : (
          children
        )}
      </button>
    )
  },
)

Button.displayName = 'Button'
