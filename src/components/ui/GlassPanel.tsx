import { useRef, type HTMLAttributes, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { GlassConfig } from '@ybouane/liquidglass'
import {
  DESK_GLASS,
  DESK_GLASS_COMPACT,
  prefersReducedTransparency,
  useCompactGlassViewport,
  useYbouaneGlass,
} from '@/hooks/useLiquidGlass'
import { cn } from '@/lib/utils'

export type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode
  /** Override desk WebGL glass optics (@ybouane/liquidglass GlassConfig). */
  optics?: Partial<GlassConfig>
  /** Skip liquid / WebGL treatment. */
  liquid?: boolean
}

/**
 * Liquid glass panel via Apple LiquidGlass skill (`@ybouane/liquidglass`).
 * Each panel is a micro-root: atmospheric Talent Desk mesh sibling + glass child
 * (library requires glass as a direct child of its root). Desktop and mobile.
 * Keep off `PageTransition`.
 */
export function GlassPanel({
  className,
  children,
  optics,
  liquid = true,
  ...props
}: GlassPanelProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const glassRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const compact = useCompactGlassViewport()
  const useWebGL = Boolean(
    liquid && !reduceMotion && !prefersReducedTransparency(),
  )

  const config: Partial<GlassConfig> = {
    ...(compact ? DESK_GLASS_COMPACT : DESK_GLASS),
    ...optics,
  }

  const live = useYbouaneGlass({
    rootRef,
    glassRef,
    enabled: useWebGL,
    config,
  })

  const fillHeight = Boolean(className && /\bh-full\b/.test(className))

  return (
    <div
      ref={rootRef}
      className={cn(
        'liquid-glass-root relative isolate rounded-[20px]',
        fillHeight && 'h-full',
      )}
    >
      {liquid ? (
        <div
          className="td-liquid-atmosphere pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          aria-hidden
        >
          <div className="td-liquid-atmosphere__mesh" />
          <div className="td-liquid-atmosphere__orb td-liquid-atmosphere__orb--lime" />
          <div className="td-liquid-atmosphere__orb td-liquid-atmosphere__orb--violet" />
          <div className="td-liquid-atmosphere__orb td-liquid-atmosphere__orb--peach" />
        </div>
      ) : null}
      <div
        ref={glassRef}
        data-glass="true"
        className={cn(
          'liquid-glass-host relative isolate w-full',
          liquid && !live && 'liquid-glass-host--frost',
          live && 'liquid-glass-host--webgl',
          className,
        )}
        {...props}
      >
        {liquid ? (
          <div
            className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[inherit]"
            aria-hidden
          >
            <div className="td-glass-tint absolute inset-0 rounded-[inherit]" />
            <div className="td-glass-rim absolute inset-0 rounded-[inherit]" />
          </div>
        ) : null}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
