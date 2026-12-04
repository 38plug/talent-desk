import { motion, useReducedMotion } from 'framer-motion'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'
import {
  TD_LOCKUP_VIEWBOX,
  TD_MARK_HEIGHT,
  TD_MARK_VIEWBOX,
  TD_MARK_WIDTH,
  TD_PATH_D,
  TD_PATH_T,
} from '@/components/brand/tdMarkPaths'

const LOCKUP_SIZES = {
  sm: { className: 'h-9 w-auto', height: 36 },
  md: { className: 'h-14 w-auto', height: 56 },
  lg: { className: 'h-20 w-auto', height: 80 },
} as const

const MARK_SIZES = {
  sm: { className: 'h-11 w-11', dim: 44 },
  md: { className: 'h-16 w-16', dim: 64 },
  lg: { className: 'h-20 w-20', dim: 80 },
} as const

type BrandLogoProps = {
  size?: 'sm' | 'md' | 'lg'
  /** Full neon TD + “Talent Desk” lockup, or TD monogram only. */
  variant?: 'lockup' | 'mark'
  className?: string
  /** Soft idle pulse when not hovering (auth hero). */
  pulse?: boolean
  decorative?: boolean
}

function TdMonogram({ className }: { className?: string }) {
  return (
    <g fill="currentColor" className={className}>
      <path d={TD_PATH_T} />
      <path d={TD_PATH_D} />
    </g>
  )
}

/**
 * Crisp neon TD + Talent Desk mark — SVG vectors (no soft PNG upscale).
 * Lime glow via `.brand-logo` CSS drop-shadow.
 */
export function BrandLogo({
  size = 'sm',
  variant = 'lockup',
  className,
  pulse = false,
  decorative = false,
}: BrandLogoProps) {
  const reduce = useReducedMotion()
  const isLockup = variant === 'lockup'
  const lockup = LOCKUP_SIZES[size]
  const mark = MARK_SIZES[size]
  const label = decorative ? undefined : `${APP_NAME} logo`

  return (
    <motion.div
      className={cn(
        'brand-logo relative shrink-0 text-bright-lime',
        isLockup ? lockup.className : mark.className,
        isLockup && 'brand-logo--lockup',
        className,
      )}
      whileHover={
        reduce
          ? undefined
          : {
              scale: 1.06,
              rotate: isLockup ? 0 : -2,
              transition: { type: 'spring', stiffness: 420, damping: 22, mass: 0.55 },
            }
      }
      animate={
        reduce || !pulse
          ? undefined
          : {
              scale: [1, 1.03, 1],
              filter: [
                'drop-shadow(0 8px 16px rgba(0,0,0,0.55)) drop-shadow(0 0 14px rgba(163,230,53,0.45))',
                'drop-shadow(0 8px 16px rgba(0,0,0,0.55)) drop-shadow(0 0 22px rgba(163,230,53,0.7))',
                'drop-shadow(0 8px 16px rgba(0,0,0,0.55)) drop-shadow(0 0 14px rgba(163,230,53,0.45))',
              ],
            }
      }
      transition={
        pulse && !reduce
          ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
          : undefined
      }
    >
      {isLockup ? (
        <svg
          viewBox={TD_LOCKUP_VIEWBOX}
          height={lockup.height}
          className="brand-logo-img h-full w-auto max-w-none select-none"
          role={decorative ? 'presentation' : 'img'}
          aria-hidden={decorative || undefined}
          aria-label={label}
        >
          <TdMonogram />
          <rect
            x={TD_MARK_WIDTH + 5}
            y={TD_MARK_HEIGHT - 15}
            width={11}
            height={5}
            rx={1}
            fill="currentColor"
          />
          <text
            x={TD_MARK_WIDTH + 26}
            y={TD_MARK_HEIGHT * 0.655}
            fill="currentColor"
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            Talent Desk
          </text>
        </svg>
      ) : (
        <svg
          viewBox={TD_MARK_VIEWBOX}
          width={mark.dim}
          height={mark.dim}
          className="brand-logo-img h-full w-full select-none"
          role={decorative ? 'presentation' : 'img'}
          aria-hidden={decorative || undefined}
          aria-label={label}
          preserveAspectRatio="xMidYMid meet"
        >
          <TdMonogram />
        </svg>
      )}
      {!reduce ? <span className="brand-logo-shine" aria-hidden /> : null}
    </motion.div>
  )
}
