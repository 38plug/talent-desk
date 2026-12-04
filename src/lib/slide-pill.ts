import gsap from 'gsap'

/** Absolute edges relative to the nav box (not CSS insets). */
type Edges = { l: number; r: number; t: number; b: number }

type PillEl = HTMLElement & {
  __pillEdges?: Edges
  __pillAnim?: Edges
}

function measure(el: HTMLElement, box: HTMLElement): Edges {
  const boxRect = box.getBoundingClientRect()
  const elRect = el.getBoundingClientRect()
  return {
    l: elRect.left - boxRect.left,
    t: elRect.top - boxRect.top,
    r: elRect.right - boxRect.left,
    b: elRect.bottom - boxRect.top,
  }
}

function paint(pill: HTMLElement, st: Edges) {
  gsap.set(pill, {
    left: st.l,
    top: st.t,
    width: Math.max(0, st.r - st.l),
    height: Math.max(0, st.b - st.t),
    right: 'auto',
    bottom: 'auto',
  })
}

/**
 * Stretchy sliding pill — lead edge snaps ahead, trail catches up.
 * Animates left/top/width/height from absolute edges (not clip-path) so
 * neon box-shadow bloom is not clipped. Kills in-flight tweens so rapid
 * hover never stacks.
 */
export function slidePill(
  pill: HTMLElement,
  el: HTMLElement,
  box: HTMLElement,
  opts?: { reduced?: boolean },
) {
  const node = pill as PillEl
  const to = measure(el, box)

  if (opts?.reduced) {
    if (node.__pillAnim) gsap.killTweensOf(node.__pillAnim)
    gsap.killTweensOf(pill)
    node.__pillEdges = to
    paint(pill, to)
    return
  }

  if (node.__pillAnim) gsap.killTweensOf(node.__pillAnim)
  gsap.killTweensOf(pill)

  const from: Edges = node.__pillEdges ?? { ...to }
  const st: Edges = { ...from }
  node.__pillEdges = to
  node.__pillAnim = st

  const dy = Math.abs(to.t - from.t)
  const dx = Math.abs(to.l - from.l)
  let leadKey: keyof Edges
  let trailKey: keyof Edges
  if (dx > dy) {
    const hFwd = to.l >= from.l
    leadKey = hFwd ? 'r' : 'l'
    trailKey = hFwd ? 'l' : 'r'
  } else {
    const fwd = to.t >= from.t
    leadKey = fwd ? 'b' : 't'
    trailKey = fwd ? 't' : 'b'
  }

  const redraw = () => paint(pill, st)
  paint(pill, st)

  // Lead edge races ahead; trail follows with a softer catch-up (stretch).
  gsap.to(st, {
    [leadKey]: to[leadKey],
    duration: 0.28,
    ease: 'power2.out',
    onUpdate: redraw,
  })
  gsap.to(st, {
    [trailKey]: to[trailKey],
    duration: 0.42,
    ease: 'power2.inOut',
    onUpdate: redraw,
  })

  const others = (['l', 'r', 't', 'b'] as const).filter((k) => k !== leadKey && k !== trailKey)
  for (const k of others) {
    gsap.to(st, {
      [k]: to[k],
      duration: 0.34,
      ease: 'power2.out',
      onUpdate: redraw,
    })
  }
}

export function setPillImmediate(pill: HTMLElement, el: HTMLElement, box: HTMLElement) {
  const node = pill as PillEl
  if (node.__pillAnim) gsap.killTweensOf(node.__pillAnim)
  gsap.killTweensOf(pill)
  const to = measure(el, box)
  node.__pillEdges = to
  paint(pill, to)
}
