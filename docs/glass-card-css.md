# Talent Desk — premium glass card CSS

Complete Overview visual rebuild (PR #41). Dark frosted glass only — matches Pedro refs. Implemented in `src/index.css`.

**Tokens**
- Canvas: `#08080a`
- Accent / CTA / borders: `#A3E635` (`rgb(163 230 53)`)
- Frost fill: `rgba(12, 12, 16, 0.6–0.75)`
- Blur: `28–40px` + `saturate(180%)`

## Plain CSS (canonical)

```css
.glass-card {
  position: relative;
  isolation: isolate;
  background: rgba(12, 12, 16, 0.62); /* range 0.6–0.75 */
  backdrop-filter: blur(36px) saturate(180%);
  -webkit-backdrop-filter: blur(36px) saturate(180%);
  border: 1px solid rgba(163, 230, 53, 0.3);
  border-radius: 1.5rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16), /* top-edge inner highlight */
    inset 0 -1px 0 rgba(0, 0, 0, 0.2),
    0 24px 56px rgba(0, 0, 0, 0.55), /* floating drop */
    0 0 32px rgba(163, 230, 53, 0.14); /* soft lime outer glow */
  color: #f8fafc;
}

.glass-card::before {
  content: '';
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.14) 0%,
    rgba(255, 255, 255, 0.03) 28%,
    transparent 52%
  );
}

.glass-card--soft {
  background: rgba(12, 12, 16, 0.6);
}
.glass-card--dense {
  background: rgba(12, 12, 16, 0.75);
}

.glass-inset {
  background: rgba(8, 8, 12, 0.5);
  border: 1px solid rgba(163, 230, 53, 0.15);
  border-radius: 1rem;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px) saturate(160%);
}

.glass-rail {
  background: rgba(12, 12, 16, 0.72);
  backdrop-filter: blur(40px) saturate(180%);
  border-right: 1px solid rgba(163, 230, 53, 0.25);
  box-shadow:
    inset -1px 0 0 rgba(255, 255, 255, 0.04),
    8px 0 40px rgba(0, 0, 0, 0.35);
}

.glass-header {
  background: rgba(12, 12, 16, 0.6);
  backdrop-filter: blur(32px) saturate(180%);
  border-bottom: 1px solid rgba(163, 230, 53, 0.18);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
}

.hero-glass {
  background:
    linear-gradient(
      135deg,
      rgba(88, 28, 135, 0.35) 0%,
      rgba(12, 12, 16, 0.2) 45%,
      rgba(12, 12, 16, 0.65) 100%
    ),
    rgba(12, 12, 16, 0.62);
  backdrop-filter: blur(36px) saturate(180%);
  border: 1px solid rgba(163, 230, 53, 0.32);
  border-radius: 1.5rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    0 24px 56px rgba(0, 0, 0, 0.55),
    0 0 36px rgba(163, 230, 53, 0.16);
}

/* Page atmosphere */
.bg-mesh {
  background-color: #08080a;
  background-image:
    radial-gradient(ellipse 80% 50% at 15% 10%, rgba(124, 58, 237, 0.28), transparent 55%),
    radial-gradient(ellipse 70% 45% at 90% 20%, rgba(163, 230, 53, 0.14), transparent 50%),
    radial-gradient(ellipse 60% 50% at 70% 85%, rgba(124, 58, 237, 0.18), transparent 55%),
    radial-gradient(ellipse 50% 40% at 10% 80%, rgba(163, 230, 53, 0.08), transparent 50%);
}
```

## How to apply in Talent Desk

| Surface | Class | Where |
| --- | --- | --- |
| Generic cards | `.glass-card` / `.card-surface` | `Card`, `GlassPanel` |
| Nested cells | `.glass-inset` | Live Desk, list rows, chrome controls |
| Overview hero | `.hero-glass` | `DashboardPage` |
| Sidebar | `.glass-rail` | `AppShell` |
| Sticky header | `.glass-header` | `AppShell` |
| Primary CTA | solid `#A3E635` + `glow-lime` | `Button variant="primary"` |

### Examples

```tsx
<GlassPanel className="p-5 sm:p-6">…</GlassPanel>
<div className="hero-glass relative overflow-hidden p-6 sm:p-8">…</div>
<div className="glass-inset px-3.5 py-3">…</div>
```

## Accent rules

- **Buttons / active nav / highlights:** `#A3E635`
- **Glass borders / edge glow:** `#A3E635` at ~30% opacity + soft outer bloom
- **Text:** `text-ink` / white on heroes; muted labels `text-ink-muted`
- Ambient purple + lime glows live on `.bg-mesh` behind floating panels

## Do / Don’t

- **Do** use translucent `rgba(12,12,16,…)` so ambient glows show through
- **Do** keep `backdrop-filter` + inset highlight + floating shadow together
- **Don’t** paint opaque charcoal slabs or flat `bg-surface` cards on Overview
- **Don’t** leave old `#C6F432` flat borders/shadows as the primary glass edge treatment
