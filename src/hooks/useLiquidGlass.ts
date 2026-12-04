import { useEffect, useRef, useState, type RefObject } from 'react'
import { LiquidGlass, type GlassConfig } from '@ybouane/liquidglass'
import {
  destroyLiquidGlass,
  initLiquidGlass,
  supportsWebGLGlass,
} from '@/lib/liquid-glass-runtime'

/**
 * Talent Desk WebGL glass — Apple LiquidGlass skill (@ybouane/liquidglass).
 * Neon charcoal palette; no cool-cyan tintStrength (keeps lime brand).
 * Diffused frost over chrome: high blur, soft refraction, low specular/rim.
 */
export const DESK_GLASS: Partial<GlassConfig> = {
  blurAmount: 0.5,
  refraction: 0.3,
  chromAberration: 0.022,
  edgeHighlight: 0.05,
  specular: 0.03,
  fresnel: 0.42,
  distortion: 0.003,
  cornerRadius: 20,
  zRadius: 12,
  opacity: 1,
  saturation: 0.05,
  tintStrength: 0,
  brightness: -0.02,
  shadowOpacity: 0.22,
  shadowSpread: 14,
  shadowOffsetY: 3,
  floating: false,
  button: false,
  bevelMode: 0,
}

/** Compact / mobile — heavier frost, gentler bend (no left-edge ripples). */
export const DESK_GLASS_COMPACT: Partial<GlassConfig> = {
  ...DESK_GLASS,
  blurAmount: 0.58,
  refraction: 0.24,
  chromAberration: 0.015,
  edgeHighlight: 0.04,
  specular: 0.02,
  fresnel: 0.35,
  zRadius: 10,
  distortion: 0,
}

/** Glass chrome buttons — frosted capsule (CSS frost path; optics kept for docs). */
export const DESK_GLASS_BUTTON: Partial<GlassConfig> = {
  blurAmount: 0.4,
  refraction: 0.28,
  chromAberration: 0.02,
  edgeHighlight: 0.06,
  specular: 0.03,
  fresnel: 0.4,
  cornerRadius: 12,
  zRadius: 8,
  shadowOpacity: 0.18,
  shadowSpread: 8,
  shadowOffsetY: 2,
  floating: false,
  button: true,
  bevelMode: 0,
  tintStrength: 0,
  saturation: 0.04,
}

/** Offer-preview / glass modal. */
export const DESK_GLASS_MODAL: Partial<GlassConfig> = {
  ...DESK_GLASS,
  blurAmount: 0.54,
  refraction: 0.28,
  chromAberration: 0.02,
  edgeHighlight: 0.045,
  specular: 0.025,
  fresnel: 0.38,
  cornerRadius: 20,
  zRadius: 12,
  shadowOpacity: 0.32,
  shadowSpread: 20,
  shadowOffsetY: 6,
}

export function prefersReducedTransparency(): boolean {
  if (typeof matchMedia !== 'function') return false
  return matchMedia('(prefers-reduced-transparency: reduce)').matches
}

/**
 * Phones / narrow touch viewports — softer optics; still WebGL when allowed.
 */
export function isCompactGlassViewport(): boolean {
  if (typeof matchMedia !== 'function') return false
  return (
    matchMedia('(max-width: 767px)').matches ||
    matchMedia('(max-width: 900px) and (pointer: coarse)').matches
  )
}

export function useCompactGlassViewport(): boolean {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mqNarrow = matchMedia('(max-width: 767px)')
    const mqTouch = matchMedia('(max-width: 900px) and (pointer: coarse)')
    const sync = () => setCompact(mqNarrow.matches || mqTouch.matches)
    sync()
    mqNarrow.addEventListener('change', sync)
    mqTouch.addEventListener('change', sync)
    return () => {
      mqNarrow.removeEventListener('change', sync)
      mqTouch.removeEventListener('change', sync)
    }
  }, [])

  return compact
}

function configKey(config: Partial<GlassConfig>): string {
  return JSON.stringify(config)
}

/**
 * Mount @ybouane/liquidglass on a micro-root (atmosphere sibling + glass child).
 * Returns whether WebGL glass is live (else CSS frost fallback).
 */
export function useYbouaneGlass(options: {
  rootRef: RefObject<HTMLElement | null>
  glassRef: RefObject<HTMLElement | null>
  enabled: boolean
  config: Partial<GlassConfig>
  /** When true, init even if off-screen (modals). */
  force?: boolean
}): boolean {
  const { rootRef, glassRef, enabled, config, force = false } = options
  const [live, setLive] = useState(false)
  const key = configKey(config)
  const configRef = useRef(config)
  configRef.current = config

  useEffect(() => {
    if (!enabled || !supportsWebGLGlass()) {
      setLive(false)
      return
    }

    const root = rootRef.current
    const glass = glassRef.current
    if (!root || !glass) return

    let cancelled = false
    let instance: LiquidGlass | null = null

    const start = async () => {
      if (cancelled || instance) return
      const defaults = configRef.current
      glass.dataset.config = JSON.stringify(defaults)
      instance = await initLiquidGlass({
        root,
        glassElements: [glass],
        defaults,
      })
      if (cancelled) {
        destroyLiquidGlass(instance)
        instance = null
        return
      }
      setLive(Boolean(instance))
    }

    const stop = () => {
      if (instance) {
        destroyLiquidGlass(instance)
        instance = null
      }
      setLive(false)
    }

    if (force) {
      void start()
      return () => {
        cancelled = true
        stop()
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting)
        if (visible) void start()
        else stop()
      },
      { rootMargin: '64px', threshold: 0.02 },
    )
    io.observe(root)

    return () => {
      cancelled = true
      io.disconnect()
      stop()
    }
  }, [enabled, key, force, rootRef, glassRef])

  return live
}
