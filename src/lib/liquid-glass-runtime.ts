/**
 * Shared helpers for @ybouane/liquidglass.
 * Cap concurrent WebGL roots — browsers limit contexts (~8–16 system-wide).
 */
import { LiquidGlass, type GlassConfig } from '@ybouane/liquidglass'

/** Browsers typically allow ~8–16 WebGL contexts total — keep desk under the wire. */
const MAX_CONCURRENT = 8
let active = 0

export function acquireGlassSlot(): boolean {
  if (active >= MAX_CONCURRENT) return false
  active += 1
  return true
}

export function releaseGlassSlot(): void {
  active = Math.max(0, active - 1)
}

export function supportsWebGLGlass(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

export async function initLiquidGlass(options: {
  root: HTMLElement
  glassElements: HTMLElement[]
  defaults: Partial<GlassConfig>
}): Promise<LiquidGlass | null> {
  if (!acquireGlassSlot()) return null
  try {
    for (const el of options.glassElements) {
      if (!el.dataset.config) {
        el.dataset.config = JSON.stringify(options.defaults)
      }
    }
    const instance = await LiquidGlass.init({
      root: options.root,
      glassElements: options.glassElements,
      defaults: options.defaults,
    })
    return instance
  } catch (err) {
    releaseGlassSlot()
    console.warn('LiquidGlass init failed; using CSS frost fallback.', err)
    return null
  }
}

export function destroyLiquidGlass(instance: LiquidGlass | null | undefined): void {
  if (!instance) return
  try {
    instance.destroy()
  } catch {
    /* ignore */
  }
  releaseGlassSlot()
}
