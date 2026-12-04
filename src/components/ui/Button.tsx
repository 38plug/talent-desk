import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { playSfx } from '@/lib/sfx'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-lime text-canvas hover:bg-lime-glow rounded-full border-transparent shadow-[0_0_24px_rgb(163_230_53/0.4),0_8px_20px_rgb(0_0_0/0.35)]',
  secondary:
    'bg-[rgb(12_12_16/0.55)] text-ink border-[rgb(163_230_53/0.22)] backdrop-blur-xl hover:border-lime/40 hover:bg-[rgb(12_12_16/0.7)]',
  /** Frosted glass chrome — CSS only (matches Pedro Overview rebuild). */
  glass:
    'glass-card !rounded-full border-[rgb(163_230_53/0.28)] text-ink hover:border-lime/45',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-white/5 border-transparent',
  danger: 'bg-rose/15 text-rose border-rose/30 hover:bg-rose/25',
  cyan: 'bg-cyan text-canvas hover:bg-cyan-glow border-transparent glow-cyan',
  magenta: 'bg-magenta text-white hover:bg-magenta-glow border-transparent glow-magenta',
  lime: 'bg-lime text-canvas hover:bg-lime-glow border-transparent glow-lime rounded-full',
} as const

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-full',
  md: 'h-10 px-4 text-sm rounded-full',
  lg: 'h-11 px-5 text-sm rounded-full',
  icon: 'h-10 w-10 rounded-full p-0',
} as const

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  sfx?: boolean
}

/** Primary = solid lime + soft glow; glass = CSS frost (no WebGL). */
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
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
