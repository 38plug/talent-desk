import type { HTMLAttributes, ReactNode } from 'react'
import type { GlassConfig } from '@ybouane/liquidglass'
import { cn } from '@/lib/utils'

export type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode
  /** @deprecated Kept for call-site compat — Overview uses CSS frosted glass only. */
  optics?: Partial<GlassConfig>
  /** When false, still renders the same frosted glass card (no opaque fallback). */
  liquid?: boolean
}

/**
 * Premium frosted glass panel (CSS glassmorphism).
 * Matches Pedro refs: dark frost + lime edge glow + floating shadow.
 * WebGL micro-roots removed from the Overview path so ambient page glows
 * show through real backdrop-filter — not painted atmosphere slabs.
 */
export function GlassPanel({
  className,
  children,
  optics: _optics,
  liquid: _liquid = true,
  ...props
}: GlassPanelProps) {
  return (
    <div className={cn('glass-card', className)} {...props}>
      {children}
    </div>
  )
}
