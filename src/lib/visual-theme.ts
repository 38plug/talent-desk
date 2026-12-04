/**
 * Settings → Visual system accent swatches.
 * Remaps lime conversion + bright accent CSS tokens on :root.
 * Device-local via localStorage (same pattern as SFX / interview reminders).
 */

export const VISUAL_ACCENT_KEY = 'talent-desk.visual-accent.v1'

export type VisualAccentId =
  | 'lime'
  | 'bright-lime'
  | 'peach'
  | 'canvas'
  | 'cyan'
  | 'magenta'
  | 'violet'

export type VisualAccentSwatch = {
  id: VisualAccentId
  /** Swatch chip fill (DESIGN.md token hex) */
  hex: string
  label: string
}

/** Ordered swatches shown in Settings — DESIGN.md Lime Glass Desk tokens. */
export const VISUAL_ACCENT_SWATCHES: readonly VisualAccentSwatch[] = [
  { id: 'lime', hex: '#A3E635', label: 'Signal Lime' },
  { id: 'bright-lime', hex: '#A3FF12', label: 'Bright Lime' },
  { id: 'peach', hex: '#F4B183', label: 'Peach' },
  { id: 'canvas', hex: '#08080a', label: 'Graphite' },
  { id: 'cyan', hex: '#22D3EE', label: 'Signal Cyan' },
  { id: 'magenta', hex: '#EC4899', label: 'Signal Magenta' },
  { id: 'violet', hex: '#7C3AED', label: 'Signal Violet' },
] as const

export const DEFAULT_VISUAL_ACCENT: VisualAccentId = 'lime'

type AccentTokens = {
  /** Conversion fill — maps to --color-lime */
  lime: string
  /** Hover / glow fill — maps to --color-lime-glow */
  limeGlow: string
  /** Mock-match accent — maps to --color-bright-lime (nav pill, BrandLogo, kickers) */
  bright: string
  /** Pill gradient mid/end companions */
  pillHi: string
  pillLo: string
}

const ACCENT_TOKENS: Record<VisualAccentId, AccentTokens> = {
  lime: {
    lime: '#A3E635',
    limeGlow: '#BEF264',
    bright: '#A3FF12',
    pillHi: '#B8FF3D',
    pillLo: '#8FE01A',
  },
  'bright-lime': {
    lime: '#A3FF12',
    limeGlow: '#C8FF66',
    bright: '#D4FF6A',
    pillHi: '#E0FF8A',
    pillLo: '#8FE01A',
  },
  peach: {
    lime: '#F4B183',
    limeGlow: '#FFC9A8',
    bright: '#FFD4B8',
    pillHi: '#FFE0CC',
    pillLo: '#E09A6A',
  },
  /** Near-black swatch → readable graphite accent (canvas stays #08080a). */
  canvas: {
    lime: '#94A3B8',
    limeGlow: '#CBD5E1',
    bright: '#F8FAFC',
    pillHi: '#E2E8F0',
    pillLo: '#64748B',
  },
  cyan: {
    lime: '#22D3EE',
    limeGlow: '#67E8F9',
    bright: '#A5F3FC',
    pillHi: '#CFFAFE',
    pillLo: '#06B6D4',
  },
  magenta: {
    lime: '#EC4899',
    limeGlow: '#F472B6',
    bright: '#F9A8D4',
    pillHi: '#FBCFE8',
    pillLo: '#DB2777',
  },
  violet: {
    lime: '#7C3AED',
    limeGlow: '#A78BFA',
    bright: '#C4B5FD',
    pillHi: '#DDD6FE',
    pillLo: '#6D28D9',
  },
}

function hexToRgbChannels(hex: string): string {
  const raw = hex.replace('#', '')
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw
  const n = Number.parseInt(full, 16)
  if (!Number.isFinite(n) || full.length !== 6) return '163 230 53'
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `${r} ${g} ${b}`
}

function isAccentId(v: string | null | undefined): v is VisualAccentId {
  return VISUAL_ACCENT_SWATCHES.some((s) => s.id === v)
}

export function getVisualAccent(): VisualAccentId {
  if (typeof localStorage === 'undefined') return DEFAULT_VISUAL_ACCENT
  try {
    const raw = localStorage.getItem(VISUAL_ACCENT_KEY)
    if (isAccentId(raw)) return raw
  } catch {
    /* ignore */
  }
  return DEFAULT_VISUAL_ACCENT
}

export function getAccentTokens(id: VisualAccentId = getVisualAccent()): AccentTokens {
  return ACCENT_TOKENS[id]
}

/** Hex for SVG / Recharts strokes that cannot read CSS vars. */
export function getAccentHex(id: VisualAccentId = getVisualAccent()): string {
  return ACCENT_TOKENS[id].lime
}

export function getBrightAccentHex(id: VisualAccentId = getVisualAccent()): string {
  return ACCENT_TOKENS[id].bright
}

export function applyVisualAccent(id: VisualAccentId = getVisualAccent()): void {
  if (typeof document === 'undefined') return
  const tokens = ACCENT_TOKENS[id]
  const root = document.documentElement
  const accentRgb = hexToRgbChannels(tokens.lime)
  const brightRgb = hexToRgbChannels(tokens.bright)
  const glowRgb = hexToRgbChannels(tokens.limeGlow)

  root.dataset.visualAccent = id
  root.style.setProperty('--color-lime', tokens.lime)
  root.style.setProperty('--color-lime-glow', tokens.limeGlow)
  root.style.setProperty('--color-bright-lime', tokens.bright)
  root.style.setProperty('--accent-rgb', accentRgb)
  root.style.setProperty('--bright-rgb', brightRgb)
  root.style.setProperty('--glow-rgb', glowRgb)
  root.style.setProperty('--pill-hi', tokens.pillHi)
  root.style.setProperty('--pill-mid', tokens.bright)
  root.style.setProperty('--pill-lo', tokens.pillLo)
  root.style.setProperty(
    '--shadow-glow-lime',
    `0 0 28px rgb(${accentRgb} / 0.4), 0 0 10px rgb(${accentRgb} / 0.22)`,
  )
}

export function setVisualAccent(id: VisualAccentId): VisualAccentId {
  try {
    localStorage.setItem(VISUAL_ACCENT_KEY, id)
  } catch {
    /* ignore */
  }
  applyVisualAccent(id)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('talent-desk:visual-accent', { detail: id }))
  }
  return id
}

/** Boot: restore persisted accent before first paint consumers mount. */
export function initVisualAccent(): VisualAccentId {
  const id = getVisualAccent()
  applyVisualAccent(id)
  return id
}

/** Subscribe for React charts / SVG that need live hex strokes. */
export function subscribeVisualAccent(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const handler = () => onChange()
  window.addEventListener('talent-desk:visual-accent', handler)
  return () => window.removeEventListener('talent-desk:visual-accent', handler)
}
