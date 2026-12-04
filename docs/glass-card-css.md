# Talent Desk — premium glass card CSS

Complete Overview rebuild (PR #41) plus sticky header frost (PR #42) and live accent remount (PR #45). Translucent frosted glass — not opaque dark slabs.

**Tokens**
- Canvas: `#08080a` + large purple/lime ambient blobs (`.bg-mesh`)
- Accent: `#A3E635` default (`--accent-rgb`); Settings Visual system remounts the RGB channels
- Frost fill: `rgba(255,255,255,0.045)` over ambient (reads glassy)
- Blur: `40px` + `saturate(180%)` on floating cards; sticky `.glass-header` is `64px`
- Border: `1px solid rgb(var(--accent-rgb) / 0.42)` + multi-layer outer lime glow
- Radius: `1.75rem`–`2rem`

## Plain CSS (canonical)

```css
.glass-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.045);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  border: 1px solid rgba(163, 230, 53, 0.42);
  border-radius: 1.75rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 0 0 1px rgba(163, 230, 53, 0.12),
    0 0 48px rgba(163, 230, 53, 0.28),
    0 0 96px rgba(163, 230, 53, 0.1),
    0 32px 64px rgba(0, 0, 0, 0.55);
}

.hero-glass {
  background:
    linear-gradient(
      125deg,
      rgba(124, 58, 237, 0.28),
      rgba(255, 255, 255, 0.05) 42%,
      rgba(163, 230, 53, 0.08)
    ),
    rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(163, 230, 53, 0.5);
  border-radius: 2rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.24),
    0 0 56px rgba(163, 230, 53, 0.32),
    0 0 120px rgba(124, 58, 237, 0.18),
    0 36px 72px rgba(0, 0, 0, 0.55);
}
```

## Sticky header (`.glass-header`)

Sticky AppShell chrome needs denser frost than floating cards so scrolled
page content (lime CTAs, body copy) cannot be read through the bar:

```css
.glass-header {
  background: rgb(8 8 12 / 0.9);
  backdrop-filter: blur(64px) saturate(180%);
  -webkit-backdrop-filter: blur(64px) saturate(180%);
}
```

`prefers-reduced-transparency: reduce` falls back to near-opaque
`rgb(8 8 12 / 0.98)` with blur off. Bright lime CTAs need ~0.9 fill —
lower opacities still left readable shapes under the sticky bar.

## Do / Don’t

- **Do** keep fills translucent so ambient purple/lime shows through
- **Do** use strong lime edge glow (not hairline-only borders)
- **Do** keep sticky `.glass-header` denser (~0.9 fill + 64px blur) than floating cards
- **Don’t** paint opaque `rgba(12,12,16,0.6+)` slabs on Overview cards
- **Don’t** restore `hero-gradient-*` / `card-glow` dual paths
- **Don’t** drop sticky header opacity back to ~0.45 — scrolled content bleeds through
