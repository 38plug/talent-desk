---
name: Talent Desk
description: Deep glass desk forex recruiting command center — #08080a canvas, #A3E635 conversion, peach kickers, Plus Jakarta Sans, stretchy nav pill.
colors:
  canvas: "#08080a"
  canvas-raised: "#0c0c10"
  surface: "#101014"
  surface-raised: "#14141a"
  surface-hover: "#1a1a22"
  border: "rgb(255 255 255 / 0.08)"
  border-strong: "rgb(255 255 255 / 0.14)"
  lime: "#A3E635"
  lime-glow: "#BEF264"
  lime-bright: "#A3FF12"
  peach: "#F4B183"
  violet: "#7C3AED"
  violet-glow: "#A78BFA"
  cyan: "#22D3EE"
  cyan-glow: "#67E8F9"
  magenta: "#EC4899"
  magenta-glow: "#F472B6"
  emerald: "#10B981"
  amber: "#F59E0B"
  rose: "#F43F5E"
  ink: "#F8FAFC"
  ink-muted: "#94A3B8"
  ink-dim: "#64748B"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  subtitle:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "normal"
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.18em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
rounded:
  sm: "10px"
  control: "12px"
  nav: "14px"
  mark: "18px"
  command: "16px"
  card: "28px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  section: "32px"
  gutter: "32px"
  rail: "16.5rem"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.canvas}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.lime-glow}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "rgb(12 12 16 / 0.55)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-cyan:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-magenta:
    backgroundColor: "{colors.magenta}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  button-danger:
    backgroundColor: "rgb(244 63 94 / 0.15)"
    textColor: "{colors.rose}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  input-field:
    backgroundColor: "rgb(12 12 16 / 0.90)"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "40px"
  panel-card:
    backgroundColor: "rgb(255 255 255 / 0.045)"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  glass-panel:
    backgroundColor: "rgb(255 255 255 / 0.045)"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  button-glass:
    backgroundColor: "rgb(255 255 255 / 0.045)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  chip-pill:
    backgroundColor: "rgb(163 230 53 / 0.15)"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.nav}"
    padding: "10px 12px"
  nav-link-active:
    backgroundColor: "{colors.lime-bright}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.nav}"
    padding: "10px 12px"
---

# Design System: Talent Desk

> Visual SoT for the Vite + React 19 SPA on Vercel. Companion: [`.impeccable/design.json`](./.impeccable/design.json). Product/architecture: [`HANDOFF.md`](./HANDOFF.md), [`PRODUCT.md`](./PRODUCT.md). Settings → Visual system swatches remount conversion/glass/pill via `src/lib/visual-theme.ts` (default Signal Lime). Extracted from `main` `7a9d915` (merge PR #45; includes #42 sticky header frost, #43 nav neon glow, #44 Overview glass pages + empty zeros).

## Overview

**Creative North Star: "The Lime Glass Desk"**

Talent Desk is a deep glass command floor: `#08080a` canvas, token lime `#A3E635` on edges/charts, bright lime `#A3FF12` on the nav pill / BrandLogo / Overview CTA, peach kickers, and Plus Jakarta Sans as the only working face. It is an operate-mode Vite SPA on Vercel — not a marketing site and not a Next.js app. Persistence is hosted Supabase when `VITE_SUPABASE_*` is set, otherwise device-local `localStorage`; the visual world does not change between those modes. Auth is a centered frosted glass card (`<GlassPanel>` → `.glass-card`) on a mesh of purple / lime ambient glows, with a film-grain overlay, a sound toggle, and a 12px muted helper line that says whether cloud sync is on. Once inside, a **fixed** `16.5rem` `.glass-rail` plus a sticky `.glass-header` (`rgb(8 8 12 / 0.9)` + `blur(64px)`) hold the desk. Header kicker is bright-lime `APP_NAME` on every page; Overview adds the command-center subtitle + **Last 24 Hours**; **Refresh** is on every page; honest bell badge. List pages share `PageChrome` (`PageStage` / `CommandHero` / `DeskToolbar` / `MetricTile`) so they speak the same Overview glass language. Working surfaces are CSS frost (not WebGL) except optional `Modal glass` (offer preview). Glass edges and conversion fills use `rgb(var(--accent-rgb) / …)` so Settings → Visual system can remount the accent on this device (`initVisualAccent()` before React mount). Candidates / Offers / Interviews still open with **DeskTotalsStrip**. Interview Calendar lives at `/calendar` (rail label **Client Briefs**). Personal Telegram lives at `/telegram` (rail label **Talent Pool**). Interview start alerts portal a lime toast to `document.body` (`z-[220]`) while the desk is open.

The room is signed by `BrandLogo` crisp SVG neon lockup (inline TD paths from `tdMarkPaths.ts` + “Talent Desk” wordmark at `currentColor` `#A3FF12`; mark SVG/PNG for favicon; rail `sm` / auth `lg`, lime drop-shadow + sheen). Token lime `#A3E635` is conversion fill, glass edge, selection wash, and scrollbar. Bright lime `#A3FF12` is the mock-match accent (pill, lockup, command-hero CTA). Peach is the floating-label voice. Violet, cyan, and magenta remain heritage signals on charts and chips — they do not replace lime on conversion. Emerald / amber / rose are pipeline status only.

Density is operational. Overview is a **command-center stage** (`.command-hero` dotted-map plane + four `.cc-card` mid-row tiles + Live Hiring Snapshot + Recent Activity) — not the old 5-col KPI glass heroes. `<GlassPanel>` and `.card-surface` share `.glass-card`: translucent `rgb(255 255 255 / 0.045)` fill, `blur(40px) saturate(180%)`, accent edge `rgb(var(--accent-rgb) / 0.42)` (Signal Lime `#A3E635` at default), radius `1.75rem`, floating shadow. Command tiles use a tighter `1rem` radius and `blur(28px)`. Snippets live in [`docs/glass-card-css.md`](./docs/glass-card-css.md). WebGL `@ybouane/liquidglass` remains vendored; `GlassPanel` / `Button variant="glass"` / rail / header / auth are CSS-only so `.bg-mesh` shows through real `backdrop-filter`. Atmosphere siblings (`.td-liquid-atmosphere`, `.td-glass-tint`, `.td-glass-rim`) are `display: none`. Motion: GSAP stretchy `#A3FF12` nav pill (hover + active), Framer spring page enter (opacity + y only — no CSS `filter` on the wrapper). Modals / drawers / header notifications portal to `document.body`. Primary buttons are solid lime, **rounded-full**, soft glow. SFX muted by default. Honor `prefers-reduced-motion`. Do not restore opaque charcoal slabs, SVG backdrop-lens on Overview, or a collapsible 17rem rail.

**Key Characteristics:**
- Deep canvas (`#08080a`) with large purple + lime ambient blobs (`.bg-mesh`) behind translucent glass
- Token lime (`#A3E635`) as conversion fill + glass edge; bright lime (`#A3FF12`) as nav pill / BrandLogo / command-hero CTA; peach (`#F4B183`) as kicker; heritage violet / cyan / magenta as chart sparks only
- Glass cards `1.75rem` (28px); command-hero / `.cc-card` `1rem` (16px); pills for buttons, badges, and toggle chips
- Plus Jakarta Sans for all UI; JetBrains Mono only for money and counts (`.tabular`)
- `BrandLogo` crisp SVG neon lockup (`tdMarkPaths.ts`) + mark variant, lime drop-shadow + sheen (not a CSS TD square, not a soft PNG upscale)
- GSAP stretchy `#A3FF12` nav pill on hover + active with selected neon glow + press scale; **fixed** `16.5rem` `.glass-rail` (not collapsible)
- CSS frosted panes (`.glass-card` / `.hero-glass` / `.glass-rail` / `.glass-header` / `.glass-inset` / `.cc-card` / `.command-hero`) — docs in [`docs/glass-card-css.md`](./docs/glass-card-css.md)
- `Button variant="glass"` is a CSS frost capsule; primary is solid lime + glow, rounded-full
- Auth frosted glass card on ambient mesh — no rail until session; no demo-preview bypass
- Overview command-center IA (hero KPIs, pipeline donut, top talent, health, activity, hiring snapshot). Empty pipeline stays at **zeros** with an empty-desk banner — no mock KPI fill
- Rail labels match the mock: Recruitment Pipelines (`/offers`), Client Briefs (`/calendar`), Talent Pool (`/telegram`), Analytics (`/earnings`), Reports (`/admin`) — routes unchanged
- Header kicker is bright-lime `APP_NAME` on every page; Overview adds Last 24 Hours + command-center subtitle; Refresh on every page. HeaderClock unused
- Header notification bell: 40px pill, lime unread badge (live unread only), body-portaled 16px glass dropdown
- Settings Visual system remounts `--color-lime` / `--accent-rgb` / pill vars (`visual-theme.ts`); default Signal Lime; Graphite swatch maps to slate `#94A3B8` so the desk stays readable
- List pages share `PageChrome` (`PageStage` / `CommandHero` / `CcCard` / `DeskToolbar` / `MetricTile`)
- Candidates / Offers / Interviews open with a lime **DeskTotalsStrip** (unfiltered shared counts, `AnimatedNumber`)
- Interview Calendar (`/calendar`, nav `05` **Client Briefs**) is month / week / day; today is a lime disc
- Interview start toast: body-portaled lime glass bar (`z-[220]`), auto-dismiss 14s
- Personal Telegram (`/telegram`, nav `06` **Talent Pool**): amber unofficial-client notice, then three-pane chat with lime **Chats / Groups** tab strip
- Settings Account card shows a Storage row; cloud mode adds a Cloud sync card — same desk chrome, not a second look

## Colors

A lime-primary charcoal palette. Neutrals are warm-black, not cool navy.

### Primary
- **Signal Lime** (`#A3E635`): Conversion fill. Primary CTA, “Join Talent Desk”, selection (`rgb(163 230 53 / 0.35)` on `#08080a`), scrollbar rest, in-page links, confirm buttons, glass edge. Keep large fills rare — the lime hero CTA and the stretchy pill are the exceptions.
- **Bright Lime** (`#A3FF12`): Mock-match accent. Nav pill fill, `BrandLogo` `currentColor`, Overview “Command Center” kicker and “View Active Pipelines” CTA. Do not replace `#A3E635` on charts or glass borders.
- **Lime Glow** (`#BEF264`): Primary hover.
- **Lime Bloom** (`0 0 28px rgb(163 230 53 / 0.4), 0 0 10px rgb(163 230 53 / 0.22)`): Primary button rest, BrandLogo, confirm lime. Pill bloom uses `#A3FF12`.

### Secondary
- **Peach** (`#F4B183`): `.floating-label` kickers (“Desk”, `APP_NAME`, auth tagline), estimated chart series (dashed), bar-chart end-stop, auth orb, gauge start-stop. Peach is voice, not conversion.
- **Signal Violet** (`#7C3AED`): Heritage. KPI spark, donut slice, leftover field `:focus` ring. Do not use as the primary CTA.
- **Violet Glow** (`#A78BFA`): Estimated KPI spark; leftover empty-state eyebrow.
- **Signal Cyan** (`#22D3EE`): Income spark, cyan button variant, sound-toggle hover, **Chinese** market chip, **Male** gender chip. Global `:focus-visible` is **lime**, not cyan.
- **Cyan Glow** (`#67E8F9`): Cyan button hover.
- **Signal Magenta** (`#EC4899`): Candidates KPI spark; **Female** gender chip. Magenta button variant still exists but register is lime, not magenta — do not promote magenta to conversion.
- **Magenta Glow** (`#F472B6`): Magenta hover.

### Tertiary
- **Emerald** (`#10B981`): Hired / Paid / Live / **Confirmed**. Status only.
- **Amber** (`#F59E0B`): Screening / Paused / interviews KPI. Status only.
- **Rose** (`#F43F5E`): Overdue / Rejected / Closed / **Declined by company** / form errors. Status and danger buttons only.

### Neutral
- **Canvas** (`#08080a`): Page ground, `body` fill, lime-on-canvas text.
- **Canvas Raised** (`#0c0c10`): Field wells, operator-chip ring.
- **Surface** (`#101014`): Modal / tooltip fill when not on frost.
- **Surface Raised** (`#14141a`): Secondary rest.
- **Surface Hover** (`#1a1a22`): Secondary hover.
- **Ink** (`#F8FAFC`): Primary text.
- **Ink Muted** (`#94A3B8`): Supporting copy, inactive nav, chart ticks.
- **Ink Dim** (`#64748B`): Placeholders, table headers, taglines.
- **Border** (`rgb(255 255 255 / 0.08)`): Default seam.
- **Border Strong** (`rgb(255 255 255 / 0.14)`): Field rest stroke.

### Named Rules
**The Lime Conversion Rule.** `#A3E635` is the irreversible action fill: Enter Talent Desk, Join Talent Desk, Confirm. `#A3FF12` is the mock-match accent on the stretchy nav pill, BrandLogo, and Overview hero CTA. Peach, violet, cyan, and magenta may light charts and kickers — they do not replace the primary CTA on a working pane.

**The Default-Lime Accent Rule.** Settings → Visual system may remount conversion, glass edge, and nav pill to another DESIGN.md token (`bright-lime` / peach / graphite / cyan / magenta / violet) on this device. Default and brand conversion stay Signal Lime. Do not treat a session accent as a new visual world. Graphite (`#08080a` swatch) maps to slate `#94A3B8` so chrome stays readable on `#08080a`.

**The Status-Not-Brand Rule.** Emerald, amber, and rose map pipeline / earning / offer states through `stageTone`. Do not promote them into a four-color brand.

**The Market-Chip Rule.** Candidate market uses the same values as offer categories (`forex` | `chinese`). Forex is lime (`marketTone`); Chinese is cyan. Unset is a dim em-dash, never a muted fake badge.

**The Mesh-Is-Atmosphere Rule.** `.bg-mesh` is `#08080a` plus large purple / lime blobs (top-left violet, top-right lime, bottom corners). It is ground lighting that shows **through** translucent `.glass-card` / `.cc-card`, not a fill token for cards and not a painted WebGL atmosphere. Overview / auth / rail / KPIs stay CSS frost; forms stay on `.card-surface` (= `.glass-card`).

## Typography

**Display Font:** Plus Jakarta Sans (with ui-sans-serif) via `--font-sans`
**Body Font:** Plus Jakarta Sans
**Label/Mono Font:** JetBrains Mono (with ui-monospace) via `--font-mono` and `.tabular`

**Character:** One geometric sans does the room — extra-bold tracking-tight titles, semibold controls, medium labels. Mono is reserved for money, KPI numerals, the header clock, DeskTotalsStrip counts, and nav indexes (`01`–`08` plus Admin `09`). There is no serif editorial voice. Dashboard card titles are `text-xl` (`CardTitle`); subtitles are `15px` / `text-base` (`CardSubtitle`); empty panes use `CardEmpty` at `16–18px` so glass does not look empty.

### Hierarchy
- **Display** (800, `text-3xl`–`text-4xl`, tracking tight, lime text-glow on auth): Login wordmark, dashboard “Pipeline command center”, live-desk paid figure.
- **Headline** (800, `text-lg`–`text-xl`): Sticky header page title (`Overview`, `Candidates`, …). Modal title is `text-lg` / `sm:text-xl` bold in the sticky bar.
- **Title** (600, `text-xl` / `CardTitle`): Card titles, operator name, table names. Sized up so glass panes read as occupied.
- **Subtitle** (400, `15px` / `sm:text-base` leading-snug muted / `CardSubtitle`): Supporting line under a card title.
- **Body** (400–500, `14px`): Forms, descriptions, table cells. `CardEmpty` is `text-base` / `sm:text-lg`. Chart axis ticks are `14px` medium `#cbd5e1`, not 11px gray dust.
- **Label** (700, `10–11px`, tracking `0.16–0.22em`, uppercase, peach via `.floating-label`): “Desk”, `APP_NAME` kicker, header clock date, table thead (`0.06em` on thead). DeskTotalsStrip labels are the same size/tracking but **lime**, not peach — live counts, not kickers.
- **Mono** (500, tabular-nums): `formatMoney`, spark KPI values, nav index digits, `AnimatedNumber`, header clock time (`text-sm`).

### Named Rules
**The One-Sans Rule.** Plus Jakarta Sans is the product face. Do not introduce Inter, Geist, Syne, or a serif masthead. JetBrains Mono does not set sentences.

**The Tracked Kicker Rule.** Eyebrows are 10px uppercase with `0.18–0.22em` tracking in **peach** (`.floating-label`). Do not restore a magenta kicker or a lime square badge as the system eyebrow.

**The Occupied Glass Rule.** Card titles are `text-xl`; subtitles `15–16px`; empty-state copy `16–18px`; chart ticks `14px` `#cbd5e1`. Inner padding on glass panes is `p-6` / `sm:p-7`. Do not drop supporting copy back to 11px gray on glass.

## Layout

The authenticated product is a **fixed** rail-plus-canvas command floor (not collapsible).

- **Rail:** Sticky `16.5rem` (`.glass-rail`: `rgb(8 8 12 / 0.55)` + `blur(40px) saturate(180%)` + lime right seam). No collapse control; `talent-desk.sidebar-collapsed` is leftover. Brand lockup (`BrandLogo` `sm` lockup, no duplicate wordmark, no peach “Desk” kicker). Indexed nav with a GSAP `#A3FF12` slide-pill that tracks **hover or active** (`focusKey = hoveredKey ?? activeKey`); selected route breathes a neon glow, hover preview is softer, press scales the row. Focused label/icon stay ink (white) on the pill. Icons scale `1.08` focused / `1.06` active. Candidates row may show a count pill when live length > 0. Footer: operator chip (signed-in profile) + **System Status / All Systems Operational** with `.status-pulse` SVG. Sign-out is the chip chevron (desktop) or a text button (mobile). Below `lg` the rail slides off-canvas (`-translate-x-full`) behind a `bg-black/55` scrim. Collapsed-rail tooltip CSS remains unused.
- **Header:** Sticky `.glass-header.header-pad` with denser frost than floating cards (`rgb(8 8 12 / 0.9)` + `blur(64px) saturate(180%)`) so scrolled page content (esp. bright lime CTAs) is not readable through the bar; `prefers-reduced-transparency` → `rgb(8 8 12 / 0.98)` with blur off. Title left — bright-lime uppercase `APP_NAME` kicker on **every** page. Overview adds subtitle “Real-time forex recruiting command center” + **Last 24 Hours** range (cosmetic); other pages use “Shared desk · live glass command surface”. **Refresh** on all pages. **HeaderNotifications** (40px pill + lime badge from live unread; dropdown portals to `document.body` at `z-[60]`). Lime-ring initials avatar. No HeaderClock, no header search, no desk SoundToggle (sound stays on auth). Mobile hamburger is a `.cc-card` square.
- **Main:** `.page-pad` (1.5rem top, safe-area sides, home-indicator bottom). Overview uses `.overview-stage` (`gap: 1.25rem` / `sm: 1.35rem`). Page content swaps through `PageTransition` (`springSoft` opacity + `y: 14` in; exit opacity + `y: -8` in 0.2s). **No CSS `filter` or scale on this wrapper**, so `position: fixed` overlays are not clipped. Shell is `overflow-x-clip` so the sticky rail stays put.
- **Auth:** Centered `BrandLogo size="lg" variant="lockup"` (pulse; wordmark is in the SVG), then `max-w-md` `<GlassPanel className="relative overflow-hidden p-7">` on `.bg-mesh` with `data-td-glass-stage` and three `.auth-orb` blobs (lime, peach, violet; `blur(48px)`). Film-grain overlay. Sound toggle top-right. No rail.
- **Dashboard:** Command-center, not KPI heroes. `.command-hero` (dotted map, “Command Center” kicker, “Talent fuels performance…” headline, “View Active Pipelines” `#A3FF12` CTA, 4 hero KPIs). Mid-row `xl:grid-cols-4`: Pipeline Overview donut, Top Talent This Week, Pipeline Health (live stage-derived score + area), Recruitment Activity. Bottom `lg:grid-cols-5`: Live Hiring Snapshot (from candidate locations) + Recent Activity. Empty pipeline (`candidates === 0 && liveOffers === 0`) stays at **zeros** with a dashed empty-desk banner — no mock KPI / talent / theater fill.
- **Working tables:** `.data-table` full width, 14px body, 11px uppercase thead, 13.6×16px cells, hover lime-5%. Candidates table is `min-w-[1040px]` with Languages, Market, Gender, Location, and **icon-only** actions (Schedule / Edit / Delete — `h-8 w-8`, aria-label + title). Overview recent-candidates table shows Name / Market / Gender / Stage / Source / Telegram.
- **Interview Calendar:** `/calendar` (nav index `05`). Toolbar is a `.pill-toggle` (month / week / day) + secondary prev/Today/next + extrabold heading + lime **Schedule**. Month grid is `.card-surface !p-0`, Monday-start, today a lime disc with glow; event chips are 8px lime/10 wells. Week/day is a 08–20 hour grid (`min-w-[640px]`). Empty hour cells schedule at that slot.
- **Dialogs:** Modal and Drawer **portal to `document.body`** at `z-[200]`. Overlay is `bg-black/75` (no backdrop-blur) fading 0.2s. Dialog shell is `max-h-[min(90vh,calc(100dvh-2rem))]` with a sticky title bar and a scrollable body; wide forms use `max-w-2xl`. Opaque modals open with `springSnappy` on the panel: scale `0.94` → `1`, `blur(8px)` → `0`, `y: 12` → `0`. `glass` variant is a LiquidGlass root whose dim sibling is refracted (`DESK_GLASS_MODAL`, lime/25 seam, **no** Framer `filter` on the panel — offer preview). Drawer is a right `max-w-md` panel at `100dvh` sliding `x: 28` with a 6px blur. Body scroll is locked while either is open. Escape and overlay click close.

Spacing rhythm is 8 / 12 / 16 / 20 / 24 / 32.

## Elevation & Depth

Depth is CSS frosted glass plus lime bloom, not Material elevation and not WebGL refraction on Overview. Working panes are `.glass-card` / `.card-surface` via `<GlassPanel>`: translucent `rgb(255 255 255 / 0.045)` fill so `.bg-mesh` shows through, `blur(40px) saturate(180%)`, `1px solid rgb(163 230 53 / 0.42)`, multi-layer lime outer glow, and a top-edge inner highlight. Do **not** paint opaque `rgba(12,12,16,0.6+)` slabs on Overview. Nested wells use `.glass-inset`. Command tiles (`.command-hero` / `.cc-card`) are denser: `1rem` radius, `blur(28px)`, lime inner edge. Vendored `@ybouane/liquidglass` remains in-tree for `Modal glass` only; Overview / auth / rail / header / KPIs / `Button variant="glass"` are CSS-only. `.td-liquid-atmosphere` / `.td-glass-tint` / `.td-glass-rim` are hidden.

### Shadow Vocabulary
- **Lime glow** (`0 0 28px rgb(163 230 53 / 0.4), 0 0 10px rgb(163 230 53 / 0.22)`): Primary CTA, BrandLogo, confirm lime.
- **Bright-pill glow** (`0 0 24px rgb(163 255 18 / 0.55), 0 0 8px rgb(163 230 53 / 0.4)`): Active/hover nav pill.
- **Violet glow** (`0 0 28px rgb(124 58 237 / 0.4)`): Heritage CTA variant only.
- **Cyan glow** (`0 0 28px rgb(34 211 238 / 0.35)`): Cyan CTA variant.
- **Magenta glow** (`0 0 28px rgb(236 72 153 / 0.35)`): Magenta CTA variant.
- **Glass card** (`inset 0 1px 0 rgb(255 255 255 / 0.22), 0 0 0 1px rgb(163 230 53 / 0.12), 0 0 48px rgb(163 230 53 / 0.28), 0 0 96px rgb(163 230 53 / 0.1), 0 32px 64px rgb(0 0 0 / 0.55)`): `<GlassPanel>` / `.glass-card` / `.card-surface`.
- **Command card** (`inset 0 1px 0 rgb(163 230 53 / 0.22), 0 16px 40px rgb(0 0 0 / 0.45)`): `.cc-card` / `.command-hero`.
- **Glass button**: CSS `.glass-card` capsule, `!rounded-full`; hover lime/45 border.
- **Focus (global)** (`outline: 2px solid #A3E635; outline-offset: 2px`).
- **Focus (fields, leftover):** `ring-2 ring-violet/30` + `border-violet/70`. New fields should follow lime.
- **Badge** (`0 0 12px rgb(0 0 0 / 0.15)`): Soft rest under pills.

### Named Rules
**The Glow-Is-Signal Rule.** Bloom belongs on conversion, brand mark, the stretchy pill, glass edges, and charts. Rest forms use `.card-surface` (same frost + lime edge as Overview). Command tiles use `.cc-card`, not a second elevation language.

**The Glass Desk Rule.** Overview, auth, totals, rail, header, and glass chrome are CSS frosted glass (`.glass-card` / `.glass-rail` / `.glass-header` / `.cc-card` / `.command-hero`) over `[data-td-glass-stage]` with `#08080a` + ambient purple/lime mesh. Do not flatten panes to opaque slabs. Do not restore SVG `mode:backdrop` on Overview. Never put CSS `filter` on `PageTransition` or the modal overlay. Glass chrome buttons use `Button variant="glass"` (CSS frost, rounded-full). Primary CTAs are solid `#A3E635` (Overview hero CTA is `#A3FF12`).

**The Overlay-On-Body Rule.** Modal and Drawer always `createPortal` to `document.body` at `z-[200]`. Page shells must not use CSS `filter` or a transform containing block. Overlay fill is `bg-black/75` without `backdrop-blur`. Framer `filter: blur` on the **dialog panel** during open/exit is the preview motion on opaque modals — keep it off glass modals, the overlay, and `PageTransition`.

## Shapes

The silhouette is softly rounded charcoal chrome — full pills for buttons, 12px fields, 28px glass slabs, 16px command tiles, a 14px-round clip on the nav pill.

- **Brand mark:** `BrandLogo` lockup height `sm` 36px (rail) / `lg` 80px (auth). Inline SVG vectors (`currentColor` `#A3FF12`) with lime drop-shadow + hover sheen; favicon uses `/favicon.svg` + `/brand/td-mark-*.png` — not a CSS lime square and not a soft raster upscale.
- **Nav rows / slide pill:** 14px radius. Pill fill `#A3FF12` via left/top/width/height (glow-safe).
- **Buttons:** full pill (`rounded-full`) at every size.
- **Fields:** 12px (`--radius-control`).
- **Command tiles / hero:** 16px (`.command-hero` / `.cc-card`).
- **Cards / modal / empty / glass:** 28px (`--radius-card` / `1.75rem`).
- **Operator chip / System Status:** `.cc-card` 16px.
- **Badges / pill toggles:** `9999px`. Active pill-toggle is solid lime on `#111`.
- **Table:** no radius on rows; the wrapping glass card carries the 28px.

Borders are 1px white at 8% rest, 14% on fields. Active filters and badges pick up a 30% tint of their tone.

## Components

### Buttons
- **Shape:** Full pill (`rounded-full`) at every size, height 40px (`h-8` sm / `h-11` lg), semibold, 8px icon gap, 200ms transition. Hover plays `hover`; click plays `tap` (when SFX unmuted).
- **Primary:** Lime `#A3E635` fill, canvas (`#08080a`) text, lime bloom. Hover `#BEF264`. “Enter Talent Desk”. Overview hero CTA uses `#A3FF12` (not this variant).
- **Lime (alias):** Same fill; used for “Join Talent Desk” and “Confirmed”.
- **Secondary:** `rgb(12 12 16 / 0.55)` frost, lime/22 border, hover lime/40.
- **Ghost:** Transparent, muted text; hover ink + `white/5`.
- **Glass:** CSS `.glass-card !rounded-full`, ink text, lime/28 border; hover lime/45. **No WebGL.** Used for quiet chrome — CSV export, calendar Today/prev/next, Scan offer, Edit offer in the preview. Not conversion (that stays lime fill).
- **Cyan / Magenta:** Heritage signal fills. Magenta is **not** the register CTA anymore.
- **Danger:** Rose veil 15% + rose text + rose/30 border. Used for **Delete** on the candidates table, detail drawer, and the named confirm modal, and for **Declined** on past interviews (`size="sm"`). Compact table actions are `h-8 px-2`.
- **Disabled:** 45% opacity, no pointer.

### Chips / Badges
- Full pill, 11px semibold, 1px tinted border, 15% fill of the tone. Tones: **lime**, violet, cyan, magenta, emerald, amber, rose, muted. Soft rest shadow `0 0 12px rgb(0 0 0 / 0.15)`.
- `stageTone()` maps Hired/Paid/Live/**Confirmed** → emerald; Accepted/Pending/Interview → cyan; Offer/Estimated → violet; Overdue/Rejected/Closed/**Declined by company** → rose; Paused/Screening → amber.
- `marketTone()` maps `forex` → lime (“Forex”); `chinese` → cyan (“Chinese”); null → no chip (dim `—`).
- `genderTone()` maps `male` → cyan (“Male”); `female` → magenta (“Female”); null → no chip. Magenta here is a chip mapping, not a CTA.
- Admin role badges (not `stageTone`): owner → magenta, admin → lime, moderator/user → violet. Same pill chrome as pipeline chips.
- Pill toggle (`.pill-toggle`): surface well; active item is solid lime + glow.

### Cards / Containers
- **`Card`:** `.glass-card.card-surface p-6` (settings, forms). Header is title left, actions right (`mb-5`).
- **Dashboard panes:** Overview uses `.command-hero` + `.cc-card` (not `<GlassPanel>` KPI heroes). Auth, DeskTotalsStrip, and working forms use `<GlassPanel>` → `.glass-card` only (`optics` ignored).
- **`.hero-glass` / `.hero-gradient-*`:** CSS still exists; live Overview does **not** use them. Do not restore those dual paths.
- **Empty:** dashed `.cc-card`, bright-lime `APP_NAME` kicker, extrabold title, muted 14px body, `py-14` / `sm:py-16`. Spinner is lime (`border-lime/25` / `border-t-lime`) — not violet/cyan.
- **`CardEmpty`:** `.glass-inset` well, `min-h-[11rem]` / `sm:min-h-[12.5rem]`, `text-base` / `sm:text-lg` medium muted, centered.
- **Empty Overview:** zeros + dashed empty-desk banner when `candidates === 0 && liveOffers === 0`. No mock talent, theaters, forced badges, or seeded KPIs.

### Inputs / Fields
- **Style:** 12px radius, `border-border-strong`, `bg-canvas-raised/90`, 14px ink, dim placeholder. Height 40px.
- **Focus (shipped):** Violet/70 border + 2px violet/30 ring on `Input` / `Textarea` / `Select`. Search (header) uses lime. Global `:focus-visible` is lime. New fields should follow search/global (lime), not grow the violet leftover.
- **Search (header):** Full pill, `bg-surface/80`, 240px, icon inset. Chrome only — no query handler.
- **Error:** Rose/30 panel, 14px radius, rose title.

### Navigation
Rail: **fixed** `16.5rem` `.glass-rail`, neon `BrandLogo` lockup (`sm`) — wordmark lives in the SVG, no duplicate text title, no peach “Desk” kicker. Rows are 14px radius; inactive muted. The GSAP `.nav-pill` (lime gradient around `#A3FF12`) follows the **focused** row (hovered, else active). Focused label/icon use ink (`#F8FAFC`) on the pill. Hover preview uses `.nav-pill.is-hover` (softer opacity/bloom); the active route uses `.nav-pill.is-selected` with a slow breathing neon glow. Press feedback: `.nav-item.is-pressed` / `:active` scale `0.965` + slight dim. Lead 0.28s `power2.out`, trail 0.42s `power2.inOut`. Hover state is scoped to the `<nav>` leave (not per-row leave) so the pill does not flash back to active between items. Rapid hover kills in-flight tweens. Icons (`.nav-item-icon`) opacity 0.72 rest → 1 focused, scale `1.08` focused / `1.06` active. Candidates count uses `.nav-item-badge` (dark wash on-pill). Collapsed-tooltip CSS is leftover — the rail does not collapse. Operator chip + System Status sit at the foot. Nav click plays `bass`; nav hover plays `pop` (skipped on the already-active row). Mobile: hamburger + scrim (same pill styles).

Header title is the current nav label. Bright-lime uppercase `APP_NAME` kicker on every page. Overview adds the command-center subtitle + Last 24 Hours; Refresh is on every page. Nav labels (routes unchanged): Overview `01`, Candidates `02` (optional count badge), Recruitment Pipelines `03` (`/offers`), Interviews `04`, Client Briefs `05` (`/calendar`), Talent Pool `06` (`/telegram`), Analytics `07` (`/earnings`), Settings `08`, Reports `09` (`/admin`). Avatar is a lime/20 disc with lime ring. Bell sits before the avatar. HeaderClock / header search / desk SoundToggle are not mounted.

### Signature: CSS frost (live) + Apple LiquidGlass (modal only)
Live Overview / auth / rail / header / DeskTotalsStrip / `Button variant="glass"` are **CSS** `.glass-card` (translucent fill + `blur(40px)` + lime edge). `<GlassPanel>` ignores `optics` / `liquid` and always renders `.glass-card`. `@ybouane/liquidglass` stays vendored (`vendor/ybouane-liquidglass`, skill under `.agents/skills/liquidglass`) and is mounted only by `Modal glass` via `useYbouaneGlass` (offer preview). Skip that WebGL when `prefers-reduced-motion` or `prefers-reduced-transparency`. Atmosphere siblings are `display: none`. **Never** put filters on `PageTransition` or the modal overlay. Do not restore SVG `mode:backdrop` on Overview.

### Signature: body-portaled dialog
`Modal` / `Drawer` in `src/components/ui/Modal.tsx`. Portal to `document.body`. Opaque overlay `fixed inset-0 z-[200]` with `overflow-y-auto`, `bg-black/75`, `p-4 sm:p-6`, opacity fade 0.2s (`AnimatePresence`). Dialog: `rounded-[20px]`, `bg-surface` (or `.liquid-glass-host` + lime/25 when `glass` — WebGL root with dim sibling + `DESK_GLASS_MODAL`; frost fallback), `max-h-[min(90vh,calc(100dvh-2rem))]`, sticky `px-5 py-4` title bar, scrollable `px-5 py-5` body. Opaque modals open/exit with `springSnappy` on the panel. **Glass** modals keep scale/y but drop Framer `filter` so it does not fight WebGL / frost. Wide candidate form and offer preview are `max-w-2xl`. Confirm-delete is `max-w-lg` and names the candidate. Drawer scrim `bg-black/60`; panel `x: 28` + `blur(6px)` (drawer is opaque surface, not liquid glass). Body scroll lock compensates for scrollbar width. Reduced motion is opacity-only at 0.01s. Do not reintroduce overlay `backdrop-blur` or nest these inside `PageTransition`.

### Signature: stretchy lime pill
`src/lib/slide-pill.ts`. The pill fill is a lime gradient under the nav; GSAP animates `left` / `top` / `width` / `height` (not clip-path) with a stretchy lead/trail so neon `box-shadow` bloom stays visible. Lead 0.28s `power2.out`, trail 0.42s `power2.inOut`. `gsap.killTweensOf` on both the anim state and the pill node before every move so rapid hover never stacks. Selected route adds `.nav-pill-glow.is-selected` breathing glow; hover-only uses `.is-hover`. Reduced motion snaps via `setPillImmediate` and disables the glow pulse / press scale. Do not restore a 3px magenta inset bar as the active treatment.

### Signature: admin seats console
`AdminPage` is the same lime-glass desk, not a second product look. Four `.card-surface !p-4` KPI tiles (seats used, accounts, pipeline totals, estimated aggregate), then a `!p-0` accounts table with 12px role `Select`, Password, and Delete. Owner row is **Protected** (no actions). Add account is a standard `Modal`. Role badges: owner magenta, admin lime, else violet. Do not introduce a distinct admin theme or a second conversion color. Cloud sync chrome lives on Settings, not Admin.

### Signature: Settings cloud storage
Account card adds a **Storage** definition (`sm:col-span-2`): “Hosted Supabase · shared team desk (realtime + refresh)” when `cloudSync`, else “This browser · localStorage (device-local fallback)”. When cloud is on, a second `.card-surface` titled **Cloud sync** with muted 14px copy and a `variant="secondary"` button “Upload this browser’s local desk to cloud”. Success/error are emerald/rose 14px lines. Login helper copy is `text-xs text-ink-muted` inside the auth card — the lime chip stays `APP_NAME`, not a “CLOUD” badge. Do not add a dashboard sync banner, a lime “Synced” pill in the rail, or a second conversion color for upload.

### Signature: PageChrome
`src/components/desk/PageChrome.tsx`. Shared Overview glass language for every desk page: `PageStage` (`.overview-stage` rhythm), `CommandHero` (dotted-map `.command-hero`, bright-lime “Command Center” kicker, extrabold title, optional CTA slot), `CcCard` (`.cc-card`), `DeskToolbar` (filter/CTA row on `.cc-card`), `MetricTile` (compact KPI well, lime tracked label). Candidates / Offers / Interviews / Calendar / Earnings / Telegram / Settings / Admin compose from these — do not invent a second page chrome.

### Signature: visual accent switcher
`src/lib/visual-theme.ts` + Settings **Visual system** card. Seven 32px round swatches (`role="radio"`): Signal Lime `#A3E635` (default), Bright Lime `#A3FF12`, Peach `#F4B183`, Graphite `#08080a` → slate `#94A3B8` accent, Signal Cyan `#22D3EE`, Signal Magenta `#EC4899`, Signal Violet `#7C3AED`. Selected ring: canvas + lime double stroke + bloom. `initVisualAccent()` runs in `main.tsx` before React mount. Persist `talent-desk.visual-accent.v1`. Remaps `--color-lime` / `--color-lime-glow` / `--color-bright-lime` / `--accent-rgb` / `--bright-rgb` / `--glow-rgb` / `--pill-*` / `--shadow-glow-lime`. Charts subscribe via `subscribeVisualAccent`. Canvas ground stays `#08080a`. Do not treat a session accent as a new world.

### Signature: candidate market + gender chips
`CandidatesPage` + Overview recent table. Market and gender are optional single-selects on the wide Add/Edit form (`CANDIDATE_MARKETS` / `CANDIDATE_GENDERS`, empty = Unset). Filters: All markets / Forex / Chinese / Unset; All genders / Male / Female / Unset. Table, detail drawer, and dashboard render lime Forex / cyan Chinese and cyan Male / magenta Female pills via `marketTone` / `genderTone`. Unset stays a dim em-dash (or “Unset” in the drawer). Do not invent a third market or a non-binary option the form does not ship.

### Signature: offer glass preview
`OffersPage` cards are `.card-surface !p-4` in a 2/3-col grid. Click / Enter / Space opens a wide `Modal glass` titled “Offer preview”: title `text-xl`, provision/salary tiles, package lime badges, description well, **Candidates** list (rows whose `offerId` matches — name, stage chip, market chip, Open → `/candidates?id=`), Edit offer / Delete. Empty copy: “No candidates linked to this offer.” Card Edit and Delete are icon-only (`h-8 w-8`) and `stopPropagation`. Hover: lime/25 border + 12% lime ring. Do not make the card itself a modal.

### Signature: DeskTotalsStrip
`src/components/desk/DeskTotalsStrip.tsx`. Tops Candidates, Offers, and Interviews. One `<GlassPanel className="!p-4">` (CSS `.glass-card`; `optics` ignored) with three cells (Total candidates / Total offers / Total interviews): 14px lime/15 icon well + `glow-lime`, 11px lime tracked label, `text-3xl` / `sm:text-4xl` lime `AnimatedNumber`, 12px dim “All desk rows · live shared total”. Counts are **unfiltered** shared-desk lengths (not the page’s search/filter). A slow lime orb pulses unless `prefers-reduced-motion`. Do not restyle this as Overview KPI cards or add a fourth money cell.

### Signature: header clock (unused)
`src/components/layout/HeaderClock.tsx` still exists but **AppShell does not mount it**. Overview header uses Last 24 Hours + Refresh instead. Do not document the clock as live chrome until it is wired back.

### Signature: header notification bell
`src/components/layout/HeaderNotifications.tsx`. 40px rounded-full pill (`border-border bg-surface/80`, `h-9 w-9` on phones), Bell icon, hover lime. Unread count is a lime disc (`h-4`, `9+` cap, lime bloom). Dropdown **portals to `document.body`** at `z-[60]` (`rounded-[16px]` `bg-canvas-raised/95` blur) so header `backdrop-blur` cannot clip it; width clamps to the viewport minus `.header-pad` / notch insets. Lime tracked “Notifications” kicker, 20-row list of Added candidate / Added offer activity (new rows `bg-lime/[0.06]`). Polls `activities` every 1s (cloud realtime also invalidates). Watermark is per-browser. `pop` SFX when unread rises. Do not fold interview reminders into this menu.

### Signature: interview start toast
`InterviewReminderWatcher` portals to `document.body` at `z-[220]`. Centered `max-w-md` bar: `rounded-[16px]`, `border-lime/35`, `bg-canvas/95`, lime bloom, 12px lime/15 Bell well, lime tracked “Interview starting”, candidate name, offer · time, cyan “Open interviews” (leftover — new work should be lime). Auto-dismiss 14s. Settings **Interview alerts** is a `.card-surface` with a lime-accent checkbox; Interviews shows a lime/10 permission banner (`Allow alerts` primary / `Not now` ghost) when permission is `default`. Do not add a second toast theme or a server push.

### Signature: interview confirm / decline
Past-interview cards on `/interviews` (tab **past**, outcome undecided) show lime `size="sm"` **Confirmed** (`variant="lime"`, Check icon) and rose **Declined** (`variant="danger"`, X icon) beside the outcome badge. Confirmed maps `stageTone` emerald; Declined by company maps rose. Preview line is dim 12px “Est. commission {money}”. Do not restyle Confirmed as a cyan free-text chip or use magenta for decline.

### Signature: personal Telegram chat
`TelegramPage` (`/telegram`, nav `06` **Talent Pool**). Login: amber unofficial-client notice, then `.card-surface !p-5` steps (api_id/hash, phone, code, 2FA). Ready: lime tracked “Telegram” kicker + secondary Disconnect; `lg` grid `300px / 1fr / 240px` of `.card-surface !p-0` panes. Dialog pane header is a 2-col **Chats / Groups** tab strip (`rounded-[12px]` well, selected `bg-lime/20 text-lime`, counts + `999+` unread pills). Active dialog is lime/10; unread is a lime/20 pill (`formatUnread`); outbound bubbles `bg-lime/20 rounded-[14px]`; inbound `bg-canvas-raised` + border. Candidate rail uses a lime kicker. Do not introduce Telegram-blue chrome or a bot-token login.

### Signature: icon-only row actions
Candidates table and offer cards: Schedule / Edit / Delete (and offer Edit / Delete) are `h-8 w-8 px-0` buttons with Lucide icons, `aria-label`, and `title`. Do not restore wordy “Edit” / “Delete” labels in the table. Schedule interview routes to `/calendar?candidate=` (query cleared after the modal opens).

### Signature: Interview Calendar
`InterviewCalendarPage` + `ScheduleInterviewModal`. Same lime-glass desk, not a second product look. Month cells `min-h-[7.5rem]` / `sm:min-h-[8.5rem]`; out-of-month days sit on `bg-canvas/40`. Plus affordance appears on hover. Event chip: `rounded-[8px] border-lime/25 bg-lime/10` 11px semibold, time in tabular lime/80. Deep-link `?candidate=` (optional `at`) opens the schedule modal then strips the params. Do not introduce a full-bleed calendar library chrome or a non-lime today marker.

### Signature: collapsed rail tooltip
`.nav-tooltip` in `src/index.css`. Fixed, `z-60`, 10px radius glass chip, 12px semibold, 70ms delay in / 180ms out, `translateX(-4px) scale(0.96)` → rest. 8px diamond caret on the left. Only when the rail is collapsed. Do not use a native `title` attribute as the collapsed label.

### Signature: neon charts
`Sparkline`, `NeonAreaChart`, `NeonBarChart`, `NeonDonut` in `src/components/ui/charts.tsx`. Lime + peach area (estimated series dashed), lime→peach bar gradient, donut palette lime/peach/violet/emerald/amber/rose. Axis ticks `12px` medium `#cbd5e1` (`14px` was overflowing compact panes). Tooltips: `#1A1A1A`, 12px radius, 14px type. Gauge ring on the live-desk pane is peach→lime with a lime drop-shadow (`h-28` / `sm:h-36`). Sparklines sit on KPI cards (`h-7 w-16` / `sm:h-12 sm:w-28`); they do not replace `BrandLogo`. Compact Overview densifies chart hosts to `h-48` (area/bar) and donut `h-40`.

### Signature: BrandLogo
`src/components/brand/BrandLogo.tsx` + `tdMarkPaths.ts`. Crisp SVG lockup (vector TD + Plus Jakarta “Talent Desk” at 36px / 600, `variant="lockup"`) and monogram (`variant="mark"`). `currentColor` is `#A3FF12`. Paths redrawn from Pedro’s neon lockup — not soft PNG upscales. Rail `sm` lockup; auth `lg` lockup with `pulse`. Lime CSS drop-shadow glow, hover lift + sheen. `index.html` uses `/favicon.svg` + `/favicon-32.png` + `/brand/td-mark-512.png` + apple-touch. Raster `public/brand/td-lockup-*.png` / `td-mark-*.png` exist as exports; the live UI is SVG. Do not restore a CSS lime “TD” square, blurry raster lockup, or a duplicate text wordmark beside the lockup.

### Auth card (signature)
Centered `BrandLogo size="lg" variant="lockup"` (pulse; neon TD + Talent Desk), then `max-w-md` `<GlassPanel className="relative overflow-hidden p-7">` (CSS `.glass-card` only) on `.bg-mesh` `data-td-glass-stage` with three `.auth-orb` blobs (lime, peach, violet; `blur(48px)`, drifting via Framer). Film grain overlay. Login CTA is primary lime (“Enter Talent Desk”); register is `variant="lime"` (“Join Talent Desk”). A `text-xs text-ink-muted` helper states whether cloud sync is on. Links between them are lime. No “Preview Talent Desk UI”. Sound toggle is top-right on the shell.

### Motion + SFX
- **Page:** `springSoft` (stiffness 260 / damping 26 / mass 0.85) opacity + `y: 14` → 0; exit opacity + `y: -8` in 0.2s `[0.4, 0, 1, 1]`. **No CSS `filter` on this wrapper.**
- **Nav pill:** hover + active; kill in-flight GSAP; lead 0.28s / trail 0.42s; selected neon glow + press scale.
- **Dialog panel:** `springSnappy` blur-scale. Overlay fades 0.2s with no blur.
- **Dashboard:** `staggerContainer` 0.07 / 0.08; items `fadeUp` (y 18, blur 6px) with hover lift −2px. Item-level blur is fine; page-level filter is not.
- **Numbers:** `AnimatedNumber` tabular (KPIs, live-desk money, **DeskTotalsStrip**).
- **Totals orb:** `scale`/`opacity` loop 4.5s `easeInOut` on the strip’s lime bloom; skipped when reduced motion.
- **SFX:** Web Audio `thud` / `bass` / `pop` / `hover` / `tap` / `success` / `whoosh`. Key `talent-desk.sfx-muted`. Default muted. Honors `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep canvas / canvas-raised / surface as the `#08080a` ground family, `#A3E635` as conversion fill, and `#A3FF12` as the mock-match pill / lockup / Overview CTA.
- **Do** set titles in extra-bold Plus Jakarta Sans; money and indexes in JetBrains Mono (`.tabular`).
- **Do** build Overview from `.command-hero` + `.cc-card`; build Settings/forms from `.card-surface` (= `.glass-card`).
- **Do** keep CSS frost on Overview / auth / rail / header / DeskTotalsStrip / `Button variant="glass"`. Keep `@ybouane/liquidglass` WebGL on `Modal glass` only. Never put CSS `filter` on `PageTransition` or the modal overlay.
- **Do** skip Modal WebGL when `prefers-reduced-motion` or `prefers-reduced-transparency` match — frost fallback.
- **Do** map pipeline and earning states through `stageTone` — emerald / cyan / violet / rose / amber.
- **Do** keep `BrandLogo` crisp SVG neon lockup (`#A3FF12`) + lime glow; keep the stretchy `#A3FF12` nav pill on a **fixed** `16.5rem` rail.
- **Do** honor `prefers-reduced-motion` (global 0.01ms, no SFX) and keep chrome transitions at 200ms unless a named motion token applies.
- **Do** keep auth as a centered glass card with orbs; do not put the rail on `/login` or `/register`.
- **Do** keep SFX muted by default; never auto-unmute.
- **Do** portal Modal/Drawer to `document.body`. Keep glass pane padding at `p-6` / `sm:p-7` and `CardTitle` at `text-xl`.
- **Do** confirm candidate delete in a modal that names the person; cascade interviews and earnings, leave offers.
- **Do** slide the `#A3FF12` nav pill on hover and active (selected neon glow + press scale) and kill in-flight GSAP tweens. Do not reintroduce a collapse control.
- **Do** open offer cards into a wide `glass` preview modal; keep Edit/Delete `stopPropagation`.
- **Do** tag candidates with lime Forex / cyan Chinese market chips and cyan Male / magenta Female gender chips; leave unset as a dim dash, not a muted badge.
- **Do** keep Admin on `.card-surface` KPI tiles + a `!p-0` accounts table; role badges are owner magenta / admin lime / else violet.
- **Do** keep cloud vs local as a Settings fact (Storage row + Cloud sync card + secondary upload). Same lime-glass chrome in both modes.
- **Do** put **DeskTotalsStrip** at the top of Candidates, Offers, and Interviews — unfiltered shared counts, lime on glass, `AnimatedNumber`.
- **Do** keep Interview Calendar as nav `05` (`/calendar`) with pill month/week/day, lime today disc, and lime event chips.
- **Do** keep the header kicker as bright-lime `APP_NAME` on every page; Last 24 Hours is Overview-only; Refresh is on every page. Do not remount unused `HeaderClock` as if it were live.
- **Do** keep Settings Visual system as live accent remount (`visual-theme.ts`); default Signal Lime. Graphite maps to slate `#94A3B8`.
- **Do** compose list pages from `PageChrome` (`PageStage` / `CommandHero` / `DeskToolbar` / `MetricTile`) so they match Overview glass.
- **Do** keep the header bell as a 40px lime-badge pill with a **body-portaled** 16px glass dropdown of add-activity only.
- **Do** portal the interview-start toast to `document.body` at `z-[220]` (lime glass, 14s dismiss). Keep alerts as a Settings card + Interviews permission banner.
- **Do** keep Telegram as lime-glass three-pane chat on `/telegram` (nav `06` **Talent Pool**) with a lime **Chats / Groups** tab strip; login stays `.card-surface`, not a second product look.
- **Do** keep past-interview **Confirmed** as lime `size="sm"` (emerald badge) and **Declined** as rose danger; map those outcomes through `stageTone`.
- **Do** keep candidate STAGE chips honest with interview lifecycle (schedule → Interview cyan; Confirmed → Accepted cyan; Declined → Rejected rose) — do not invent a second stage vocabulary on the table.
- **Do** keep table/card row actions icon-only (`h-8 w-8`) with aria-label + title; Schedule interview goes to `/calendar?candidate=`.
- **Do** list linked candidates inside the offer glass preview and deep-link with `/candidates?id=` (hold the param until the drawer closes).

### Don't:
- **Don't** restore the violet-conversion Neon Signal Desk (`#080A10` canvas, `#7C3AED` primary CTA, magenta inset nav bar, gradient TD mark).
- **Don't** introduce Inter, Roboto, a serif display, or a light/cream canvas. The build is Plus Jakarta Sans on `#08080a`.
- **Don't** sharpen chrome to 2px rectangles or fill working cards with solid lime, violet, cyan, or magenta.
- **Don't** treat emerald / amber / rose as brand fills. Don't treat peach as a primary button fill. Don't treat Female's magenta chip as a conversion color.
- **Don't** add a second product look for Admin or for cloud sync — both use the same cards, tables, and badges. Owner/admin/moderator role chips stay magenta/lime/violet heritage, not a new brand. Cloud is not a dashboard banner.
- **Don't** put project refs, anon keys, or service-role values into design files.
- **Don't** seed demo income, fake talent, forced badges, or mock KPIs on any page including Overview / login. Empty desks stay zeros + empty-desk banner.
- **Don't** flatten sticky `.glass-header` below ~0.9 fill / 64px blur — bright CTAs bleed through.
- **Don't** treat a Settings Visual system pick as a new brand world; default conversion stays Signal Lime.
- **Don't** put CSS `filter`, SVG `filter: url(...)`, or backdrop-blur on `PageTransition` or the modal overlay — that was the half-viewport black cut. Dialog-panel Framer blur during open is allowed on **opaque** modals only; `glass` modals skip it.
- **Don't** revive SVG `mode:backdrop` or WebGL micro-roots on Overview / auth / rail — live frost is CSS `.glass-card`. `.glass-panel` is aliased to the same frost; do not invent a second pane language.
- **Don't** restore hard repeating-stripe mesh, a left-edge hotspot, Pattern C stage-copy layers, or opaque `rgba(12,12,16,0.6+)` slabs on Overview.
- **Don't** replace `BrandLogo` with a CSS lime “TD” square or a gradient mark.
- **Don't** use `Button variant="glass"` as a conversion CTA. Conversion stays lime fill.
- **Don't** let GSAP pill tweens stack on rapid hover. Don't restore a collapsible rail or treat unused `.nav-tooltip` as live.
- **Don't** commit secrets, password hashes, or live account JSON into either design file.
- **Don't** restyle DeskTotalsStrip as Overview KPI tiles or add earnings into that strip.
- **Don't** drop Interview Calendar from the rail or merge it into the Interviews list.
- **Don't** promote the offer-preview “Open”, interview-toast, or Telegram candidate cyan links into a second in-page link color — in-page links stay lime.
- **Don't** put Telegram api_id / api_hash / session strings, project refs, or anon keys into design files.
- **Don't** restyle `/telegram` as Telegram-blue messenger chrome, drop the Chats/Groups split, or replace the user client with a bot token.
- **Don't** treat interview **Confirmed** as a cyan free-text badge or paint **Declined** in magenta.
- **Don't** mix interview start alerts into the header bell, or drop Telegram from the rail.
