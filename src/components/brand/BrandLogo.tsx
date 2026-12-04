import { motion, useReducedMotion } from 'framer-motion'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

/** Height-driven sizes — lockup is wide; mark stays square. */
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

/**
 * Neon TD + Talent Desk mark — lime glow + depth shadow, hover lift/shine.
 * Lockup: `/brand/td-lockup-*.png` · Mark: `/brand/td-mark-*.png`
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

  return (
    <motion.div
      className={cn(
        'brand-logo relative shrink-0',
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
        <img
          src="/brand/td-lockup-md.png"
          srcSet="/brand/td-lockup-sm.png 141w, /brand/td-lockup-md.png 197w, /brand/td-lockup-lg.png 282w"
          sizes={`${lockup.height * 3.5}px`}
          height={lockup.height}
          alt={decorative ? '' : `${APP_NAME} logo`}
          aria-hidden={decorative || undefined}
          draggable={false}
          className="brand-logo-img h-full w-auto max-w-none select-none object-contain object-left"
        />
      ) : (
        <img
          src="/brand/td-mark-256.png"
          srcSet="/brand/td-mark-128.png 128w, /brand/td-mark-256.png 256w, /brand/td-mark-512.png 512w"
          sizes={`${mark.dim}px`}
          width={mark.dim}
          height={mark.dim}
          alt={decorative ? '' : `${APP_NAME} logo`}
          aria-hidden={decorative || undefined}
          draggable={false}
          className="brand-logo-img h-full w-full select-none object-contain"
        />
      )}
      {!reduce ? <span className="brand-logo-shine" aria-hidden /> : null}
    </motion.div>
  )
}
