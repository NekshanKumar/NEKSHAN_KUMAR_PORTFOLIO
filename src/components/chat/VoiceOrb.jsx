import React, { useEffect, useRef } from 'react'

/**
 * The 3D face of NIKS AI: a wireframe globe — latitude rings plus a point
 * cloud — rotated in 3D and perspective-projected onto a 2D canvas.
 *
 * Hand-rolled rather than pulled from three.js on purpose: it's ~160 lines and
 * zero bytes of dependency, which matters because nothing here should add to
 * what a visitor downloads.
 *
 * Two things earlier versions got wrong, fixed here:
 *  - The canvas could measure 0x0 at mount (flex sizing not yet resolved) and
 *    the loop then drew into nothing forever. `fit()` now refuses a zero
 *    measurement and `draw()` retries until a real one lands.
 *  - Idle brightness topped out around 0.4 alpha on 2px dots, which read as
 *    "nothing there" on most screens. Alphas now have a floor and the rings,
 *    rim and core give it mass at every state.
 */

const POINTS = 320
const RINGS = 7 // latitude rings
const RING_STEPS = 46 // points per ring
const BASE_RADIUS = 0.8
const FALLBACK_SIZE = 240

// Per-state personality: rotation speed, surface turbulence, pulse rate, glow.
const MOODS = {
  idle: { spin: 0.0022, wobble: 0.04, pulse: 0.6, glow: 0.62 },
  listening: { spin: 0.0052, wobble: 0.16, pulse: 2.0, glow: 0.9 },
  thinking: { spin: 0.014, wobble: 0.1, pulse: 3.2, glow: 0.78 },
  speaking: { spin: 0.0036, wobble: 0.3, pulse: 4.6, glow: 1 },
}

/** Fibonacci sphere — evenly spreads points without clustering at the poles. */
const buildSphere = (count) => {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    pts.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      seed: Math.random() * Math.PI * 2,
    })
  }
  return pts
}

/** Horizontal rings of latitude — what makes it read as a globe, not a cloud. */
const buildRings = () => {
  const rings = []
  for (let i = 1; i <= RINGS; i += 1) {
    const lat = -Math.PI / 2 + (i / (RINGS + 1)) * Math.PI
    const y = Math.sin(lat)
    const r = Math.cos(lat)
    const ring = []
    for (let s = 0; s < RING_STEPS; s += 1) {
      const theta = (s / RING_STEPS) * Math.PI * 2
      ring.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r })
    }
    rings.push(ring)
  }
  return rings
}

// Smoke grey, matching --color-accent. Kept as an rgb triple because the halo and
// core are gradients and need per-stop alpha, which a hex can't carry.
const ACCENT_RGB = '196, 199, 204'

const VoiceOrb = ({ state = 'idle', accent = '#c4c7cc' }) => {
  const canvasRef = useRef(null)
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    const points = buildSphere(POINTS)
    const rings = buildRings()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let frame
    let angle = 0
    let t = 0
    let size = 0

    // Refuses a zero measurement rather than baking it in — a 0x0 rect means
    // layout hasn't settled, not that the orb should be invisible.
    const fit = () => {
      const rect = canvas.getBoundingClientRect()
      let next = Math.floor(Math.min(rect.width, rect.height))

      if (next <= 0 && canvas.parentElement) {
        const parent = canvas.parentElement.getBoundingClientRect()
        next = Math.floor(Math.min(parent.width, parent.height))
      }
      if (next <= 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = next
      canvas.width = size * dpr
      canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(canvas)
    if (canvas.parentElement) observer.observe(canvas.parentElement)

    // Project a unit-sphere point through the current rotation.
    const project = (p, cx, cy, scale, sin, cos, r) => {
      const x = (p.x * cos - p.z * sin) * r
      const z = (p.x * sin + p.z * cos) * r
      const y = p.y * r * 0.98 + z * 0.08
      const depth = 1 / (2.6 - z) // perspective divide; gentle at depth 2.6
      return {
        sx: cx + x * scale * depth * 2.4,
        sy: cy + y * scale * depth * 2.4,
        z,
      }
    }

    const draw = () => {
      // Self-heal if the first measurement happened before layout settled.
      if (!size) {
        fit()
        if (!size) {
          frame = requestAnimationFrame(draw)
          return
        }
      }

      const mood = MOODS[stateRef.current] || MOODS.idle
      const cx = size / 2
      const cy = size / 2
      const scale = size * 0.42

      angle += reduced ? 0.0012 : mood.spin
      t += reduced ? 0.01 : 0.045

      ctx.clearRect(0, 0, size, size)

      const breathe = 1 + Math.sin(t * mood.pulse * 0.35) * 0.04
      const radius = BASE_RADIUS * breathe
      const sin = Math.sin(angle)
      const cos = Math.cos(angle)

      // 1. Halo behind everything, brightest while speaking.
      const halo = ctx.createRadialGradient(cx, cy, scale * 0.15, cx, cy, scale * 1.55)
      halo.addColorStop(0, `rgba(${ACCENT_RGB}, ${0.22 * mood.glow})`)
      halo.addColorStop(0.55, `rgba(${ACCENT_RGB}, ${0.07 * mood.glow})`)
      halo.addColorStop(1, `rgba(${ACCENT_RGB}, 0)`)
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, size, size)

      // 2. Glowing core, so the centre reads as solid mass.
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.55)
      core.addColorStop(0, `rgba(${ACCENT_RGB}, ${0.5 * mood.glow})`)
      core.addColorStop(0.5, `rgba(${ACCENT_RGB}, ${0.12 * mood.glow})`)
      core.addColorStop(1, `rgba(${ACCENT_RGB}, 0)`)
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx, cy, scale * 0.55, 0, Math.PI * 2)
      ctx.fill()

      // 3. Latitude rings — drawn per-segment so depth fades along each ring.
      ctx.lineWidth = 1.1
      rings.forEach((ring) => {
        const pts = ring.map((p) => project(p, cx, cy, scale, sin, cos, radius))
        for (let i = 0; i < pts.length; i += 1) {
          const a = pts[i]
          const b = pts[(i + 1) % pts.length]
          const near = (a.z + 1) / 2 // 0 = far side, 1 = facing us
          ctx.globalAlpha = (0.08 + near * 0.42) * mood.glow
          ctx.strokeStyle = accent
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }
      })

      // 4. Point cloud on top, sorted back-to-front (painter's algorithm).
      const projected = points.map((p) => {
        const noise = reduced ? 0 : Math.sin(t * mood.pulse + p.seed) * mood.wobble
        return project(p, cx, cy, scale, sin, cos, radius + noise * 0.16)
      })
      projected.sort((a, b) => a.z - b.z)

      ctx.fillStyle = accent
      projected.forEach((p) => {
        const near = (p.z + 1) / 2
        ctx.globalAlpha = Math.min(0.3 + near * 0.7 * mood.glow, 1)
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, 0.9 + near * 2.1, 0, Math.PI * 2)
        ctx.fill()
      })

      // 5. Rim, pulsing with the state — the orb's silhouette.
      ctx.globalAlpha = Math.min(0.35 + 0.45 * mood.glow, 1)
      ctx.strokeStyle = accent
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.arc(cx, cy, scale * radius * 1.22, 0, Math.PI * 2)
      ctx.stroke()

      ctx.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [accent])

  return (
    <canvas
      ref={canvasRef}
      className='voice_orb'
      width={FALLBACK_SIZE}
      height={FALLBACK_SIZE}
      aria-hidden='true'
    />
  )
}

export default VoiceOrb
