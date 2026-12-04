import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { SoundToggle } from '@/components/motion/SoundToggle'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'
import { fadeScale, fadeUp, staggerContainer } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function AuthShell({
  children,
  accent = 'lime',
}: {
  children: ReactNode
  accent?: 'lime' | 'violet' | 'magenta'
}) {
  const reduce = useReducedMotion()

  return (
    <div
      className="bg-mesh relative flex min-h-dvh items-center justify-center overflow-hidden p-4"
      data-td-glass-stage
    >
      <motion.div
        className={cn(
          'auth-orb -top-24 -left-16 h-80 w-80',
          accent === 'magenta' ? 'bg-magenta' : accent === 'violet' ? 'bg-violet' : 'bg-lime',
        )}
        animate={reduce ? undefined : { x: [0, 24, 0], y: [0, 16, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="auth-orb -right-20 bottom-0 h-96 w-96 bg-violet"
        animate={reduce ? undefined : { x: [0, -18, 0], y: [0, -22, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="auth-orb top-1/3 right-1/4 h-44 w-44 bg-cyan"
        animate={reduce ? undefined : { opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="auth-orb bottom-1/4 left-1/3 h-36 w-36 bg-peach"
        animate={reduce ? undefined : { opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(0_0_0/0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay [background-image:repeating-linear-gradient(0deg,transparent,transparent_2px,rgb(255_255_255/0.4)_3px)]" />

      <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
        <SoundToggle />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md"
        variants={reduce ? undefined : staggerContainer}
        initial={reduce ? false : 'hidden'}
        animate="show"
      >
        <motion.div className="mb-8 text-center" variants={reduce ? undefined : fadeUp}>
          <div className="mx-auto mb-3 flex justify-center">
            <BrandLogo size="lg" variant="lockup" pulse />
          </div>
          <h1 className="sr-only">{APP_NAME}</h1>
          <p className="text-[11px] font-bold tracking-[0.22em] text-bright-lime uppercase">
            Command Center
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">{APP_TAGLINE}</p>
        </motion.div>

        <motion.div variants={reduce ? undefined : fadeScale}>
          <div className="cc-card relative overflow-hidden p-6 sm:p-7">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              aria-hidden
              style={{
                backgroundImage:
                  'radial-gradient(rgb(var(--bright-rgb) / 0.55) 1px, transparent 1.2px)',
                backgroundSize: '18px 18px',
                maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 10%, transparent 70%)',
              }}
            />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-lime/15 blur-3xl" />
            <div className="relative z-10">{children}</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
