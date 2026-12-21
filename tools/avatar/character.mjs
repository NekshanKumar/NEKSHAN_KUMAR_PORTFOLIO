/**
 * Nekshan, sculpted. Every part is a distance function in metres-ish units:
 * feet at y = 0, about 2.7 tall, facing +z. "L" is his left, at +x.
 *
 * Change a number, run `node tools/avatar/build.mjs`, and look.
 */
import {
  abs, ball, both, clamp, cos, curve, cut, egg, hypot, join, limb, max, min, mix, PI, sin, slab,
  smooth, sqrt,
} from './sculpt.mjs'

/* ================= Skeleton ================= */

const side = (s, [x, y, z]) => [x * s, y, z]
const SHOULDER = [0.285, 1.475, 0]
const ELBOW = [0.47, 1.225, -0.015]
const WRIST = [0.625, 0.985, 0.03]
const THIGH = [0.125, 0.96, 0]
const KNEE = [0.14, 0.54, 0.015]
const ANKLE = [0.15, 0.12, -0.01]
export const HEAD = [0, 2.1, 0.03] // centre of the head; its joint sits lower, at the neck

export const JOINTS = {
  hips: [null, [0, 0.98, 0]],
  spine: ['hips', [0, 1.1, 0]],
  chest: ['spine', [0, 1.28, 0]],
  neck: ['chest', [0, 1.6, 0]],
  head: ['neck', [0, 1.72, 0]],
}

const sub = (a, b) => a.map((v, i) => v - b[i])
const unit = (a) => a.map((v) => v / hypot(...a))
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/* Hands are sculpted flat: `s` runs towards the thumb, `d` down the fingers,
 * `n` out of the palm. */
const HAND = 1.22
const FINGERS = [
  ['index', 0.042, 0.128, 0.1],
  ['middle', 0.014, 0.134, 0.112],
  ['ring', -0.014, 0.13, 0.102],
  ['little', -0.041, 0.12, 0.08],
]
const THUMB = [[0.044, 0.035, 0.006], [0.083, 0.08, 0.02], [0.094, 0.125, 0.026]]
const frame = (s) => {
  const d = unit(sub(side(s, WRIST), side(s, ELBOW)))
  const inward = [-s, 0, 0]
  const n = unit(inward.map((v, i) => v - d[i] * dot(inward, d)))
  let t = cross(n, d)
  if (t[2] < 0) t = t.map((v) => -v)
  return { o: side(s, WRIST), t, d, n }
}
const FRAMES = { L: frame(1), R: frame(-1) }
const handPoint = ({ o, t, d, n }, [a, b, c]) =>
  o.map((v, i) => v + (t[i] * a + d[i] * b + n[i] * c) * HAND)

for (const [k, s] of [['L', 1], ['R', -1]]) {
  JOINTS[`upperArm${k}`] = ['chest', side(s, SHOULDER)]
  JOINTS[`foreArm${k}`] = [`upperArm${k}`, side(s, ELBOW)]
  JOINTS[`hand${k}`] = [`foreArm${k}`, side(s, WRIST)]
  for (const [name, a, b, len] of FINGERS) {
    JOINTS[`${name}1${k}`] = [`hand${k}`, handPoint(FRAMES[k], [a, b, 0])]
    JOINTS[`${name}2${k}`] = [`${name}1${k}`, handPoint(FRAMES[k], [a, b + len * 0.48, 0])]
  }
  JOINTS[`thumb1${k}`] = [`hand${k}`, handPoint(FRAMES[k], THUMB[0])]
  JOINTS[`thumb2${k}`] = [`thumb1${k}`, handPoint(FRAMES[k], THUMB[1])]
  JOINTS[`thigh${k}`] = ['hips', side(s, THIGH)]
  JOINTS[`shin${k}`] = [`thigh${k}`, side(s, KNEE)]
  JOINTS[`foot${k}`] = [`shin${k}`, side(s, ANKLE)]
}
/** Axis each hand's fingers curl around, for the animation code. */
export const CURL = { L: cross(FRAMES.L.d, FRAMES.L.n), R: cross(FRAMES.R.d, FRAMES.R.n) }

/* ================= Head (centred on HEAD) ================= */

export const EYE = [0.148, 0.035, 0.298]
const LIP = -0.218
const MOUTH_W = 0.106
const GAPE = 0.105 // how far the mouth opens

/* The head is sculpted with the mouth open. This lifts any point of that
 * sculpt to where it sits with the mouth shut. */
const gapAt = (x) => GAPE * max(0, 1 - (x / MOUTH_W) ** 2) ** 1.2
const lift = (x, y, z) => {
  const u = LIP - y
  if (u <= 0) return 0
  const gap = gapAt(x)
  const front = smooth(0.02, 0.2, z)
  if (u < gap) return u * front
  return gap * (1 - smooth(0, 0.36, u - gap)) * front
}

const face = (x, y, z) => {
  const X = abs(x)
  let d = egg(x, y, z, 0, 0.09, -0.035, 0.388, 0.41, 0.425)
  d = join(d, egg(x, y, z, 0, -0.165, 0.04, 0.322, 0.285, 0.32), 0.17)
  d = join(d, ball(X, y, z, 0.066, -0.37, 0.21, 0.09), 0.14)
  d = join(d, ball(X, y, z, 0.205, -0.085, 0.235, 0.115), 0.12)
  d = join(d, limb(X, y, z, [0.07, 0.125, 0.365], [0.22, 0.12, 0.3], 0.04), 0.09)
  d = cut(ball(X, y, z, EYE[0], EYE[1], 0.415, 0.08), d, 0.07)
  // Nose
  d = join(d, limb(x, y, z, [0, 0.085, 0.36], [0, -0.06, 0.438], 0.03, 0.036), 0.06)
  d = join(d, egg(x, y, z, 0, -0.082, 0.446, 0.052, 0.046, 0.05), 0.035)
  d = join(d, egg(X, y, z, 0.045, -0.097, 0.405, 0.03, 0.028, 0.038), 0.025)
  d = cut(egg(X, y, z, 0.022, -0.13, 0.428, 0.014, 0.012, 0.02), d, 0.014)
  // Lips
  d = join(d, egg(X, y, z, 0.026, LIP + 0.02, 0.372, 0.062, 0.02, 0.046), 0.022)
  d = join(d, egg(x, y, z, 0, LIP - 0.026, 0.366, 0.066, 0.025, 0.046), 0.022)
  d = cut(limb(X, y, z, [0, LIP, 0.43], [0.09, LIP + 0.004, 0.375], 0.007), d, 0.014)
  return d
}
const ear = (x, y, z) => {
  const X = abs(x)
  let d = egg(X, y, z + (y + 0.02) * 0.2, 0.405, -0.015, -0.03, 0.045, 0.108, 0.072)
  d = cut(egg(X, y, z, 0.452, -0.005, -0.012, 0.03, 0.07, 0.042), d, 0.025)
  return d
}
const cavity = (x, y, z) =>
  // Exactly as tall as the lips can cover, or a gap would show when shut
  max(abs(y - LIP + gapAt(x) * 0.5) - gapAt(x) * 0.47, egg(x, y, z, 0, LIP - GAPE * 0.5, 0.33, MOUTH_W, 0.12, 0.17)) * 0.8

const neck = (x, y, z) => limb(x, y, z, [0, -0.62, -0.06], [0, -0.25, -0.04], 0.155, 0.16)

const skinHead = (x, y, z) => {
  let d = join(face(x, y + lift(x, y, z), z), ear(x, y, z), 0.03)
  d = join(d, neck(x, y, z), 0.07)
  return cut(cavity(x, y, z), d, 0.014)
}

/* ---- Hair: locks swept back from a parting, over a close-fitting cap ---- */
const SKULL = [0, 0.09, -0.04, 0.405, 0.415, 0.43]
const onSkull = (az, el, out) => [
  SKULL[0] + SKULL[3] * out * cos(el) * sin(az),
  SKULL[1] + SKULL[4] * out * sin(el),
  SKULL[2] + SKULL[5] * out * cos(el) * cos(az),
]
const rad = PI / 180
/* How low the hair comes, by direction: 0 is the front, 180 the back. */
const hairline = curve([
  [0, 40 * rad], [34 * rad, 34 * rad], [56 * rad, 14 * rad], [74 * rad, -8 * rad],
  [92 * rad, 0], [112 * rad, -24 * rad], [140 * rad, -40 * rad], [180 * rad, -44 * rad],
])
let seed = 7
const rand = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const LOCKS = []
const lock = (az0, el0, az1, el1, out, bulge, r0, r1, wave) => {
  const phase = rand() * 6
  const pts = []
  const N = 9
  for (let i = 0; i <= N; i += 1) {
    const t = i / N
    const w = sin(t * 7.5 + phase) * wave * t
    pts.push([
      ...onSkull(mix(az0, az1, t ** 0.85) + w, mix(el0, el1, t), out + bulge * sin(PI * min(1, t * 1.08)) + w * 0.16),
      mix(r0, r1, t ** 2.2) * (0.75 + 0.25 * sin(PI * min(1, t * 1.6 + 0.2))),
    ])
  }
  const c = [0, 1, 2].map((a) => (min(...pts.map((p) => p[a])) + max(...pts.map((p) => p[a]))) / 2)
  LOCKS.push({ pts, c, r: max(...pts.map((p) => hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]))) + r0 })
}
// Sides and back: from the crown, falling in waves and turning out at the ends.
for (let i = 0; i < 26; i += 1) {
  const az = mix(50, 310, (i + 0.5) / 26) * rad
  const from = Math.atan2(sin(az), cos(az))
  const low = hairline(abs(from))
  lock(from * 0.8, mix(58, 66, rand()) * rad, from + (rand() - 0.5) * 0.12, low - mix(0, 9, rand()) * rad,
    1.025, 0.03 + 0.04 * rand(), 0.066, 0.03, 0.3)
}
// A shorter layer over it, so the outline is broken rather than a helmet.
for (let i = 0; i < 17; i += 1) {
  const az = mix(40, 320, (i + 0.5) / 22) * rad
  const from = Math.atan2(sin(az), cos(az))
  lock(from * 0.7, 80 * rad, from + (rand() - 0.5) * 0.3, mix(8, 30, rand()) * rad,
    1.07, 0.03 + 0.06 * rand(), 0.064, 0.028, 0.42)
}
// The front grows up from the forehead and back over the top, parted on his right.
const PART = -20
for (let i = 0; i < 11; i += 1) {
  const a = mix(-52, 50, i / 10)
  const lean = a < PART ? -34 : 46
  const up = (0.2 - 0.12 * smooth(18, 58, abs(a - 8))) * (0.7 + 0.6 * rand())
  lock(a * rad, (hairline(abs(a) * rad) / rad + 1) * rad, (a + lean) * 1.2 * rad, mix(48, 78, rand()) * rad,
    0.99, up, 0.06, 0.03, 0.4)
}
// Two strands that didn't get the message.
lock(12 * rad, 52 * rad, 30 * rad, 27 * rad, 1.1, 0.1, 0.034, 0.012, 0.25)
lock(-26 * rad, 50 * rad, -46 * rad, 22 * rad, 1.08, 0.08, 0.032, 0.012, 0.25)

const hair = (x, y, z) => {
  const nx = (x - SKULL[0]) / SKULL[3]
  const ny = (y - SKULL[1]) / SKULL[4]
  const nz = (z - SKULL[2]) / SKULL[5]
  const az = abs(Math.atan2(nx, nz))
  const el = Math.atan2(ny, hypot(nx, nz))
  let d = both(
    egg(x, y, z, SKULL[0], SKULL[1], SKULL[2], 0.427, 0.44, 0.452),
    (hairline(az) - el) * 0.36 + 0.004, 0.03
  )
  for (const l of LOCKS) {
    if (hypot(x - l.c[0], y - l.c[1], z - l.c[2]) - l.r > min(d, 0.12) + 0.05) continue
    let e = 9
    for (let i = 1; i < l.pts.length; i += 1) {
      const a = l.pts[i - 1]
      const b = l.pts[i]
      e = min(e, limb(x, y, z, a, b, a[3], b[3]))
    }
    d = join(d, e, 0.014)
  }
  // Fine combing along the flow
  return d + 0.0022 * sin(az * 58 + el * 12 + sin(el * 7) * 2.6)
}

/* ---- Moustache and goatee: hair grown off the face ---- */
const beardArea = (x, y, z) => {
  const X = abs(x)
  let d = egg(x, y, z, 0, -0.362, 0.33, 0.118 - 0.02 * smooth(-0.3, -0.42, y), 0.074, 0.17)
  d = join(d, egg(x, y, z, 0, -0.284, 0.4, 0.03, 0.03, 0.06), 0.03)
  d = join(d, limb(X, y, z, [0.122, -0.212, 0.35], [0.108, -0.335, 0.32], 0.009, 0.022), 0.03)
  const tash = limb(X, y, z, [0.012, LIP + 0.048, 0.425], [0.118, LIP + 0.014, 0.345], 0.02, 0.013)
  return min(d, tash)
}
const beard = (x, y, z) => {
  const Y = y + lift(x, y, z)
  const strands = 0.0028 * sin(x * 190 + sin(Y * 40) * 1.5)
  return both(both(face(x, Y, z) - 0.013 + strands, beardArea(x, Y, z), 0.022), -cavity(x, y, z), 0.01)
}

const brow = (x, y, z) => {
  const X = abs(x)
  const a = limb(X, y, z, [0.062, 0.158, 0.412], [0.152, 0.186, 0.388], 0.02, 0.02)
  const b = limb(X, y, z, [0.152, 0.186, 0.388], [0.24, 0.156, 0.325], 0.02, 0.008)
  return join(a, b, 0.01) + 0.002 * sin(X * 210 + y * 90)
}
const teeth = (x, y, z) =>
  both(both(egg(x, y, z, 0, LIP, 0.235, 0.07, 0.07, 0.112), -egg(x, y, z, 0, LIP, 0.22, 0.056, 0.09, 0.098), 0.005),
    slab(x, y, z, 0, LIP + 0.004, 0.3, 0.09, 0.02, 0.2, 0.006), 0.006)
const tongue = (x, y, z) => egg(x, y, z, 0, LIP - 0.088, 0.27, 0.06, 0.024, 0.09)

/* ================= Body ================= */

const wide = curve([[0.78, 0.268], [0.95, 0.262], [1.12, 0.236], [1.3, 0.268], [1.43, 0.285], [1.53, 0.215], [1.62, 0.13]])
const deep = curve([[0.78, 0.182], [0.95, 0.178], [1.12, 0.165], [1.32, 0.196], [1.46, 0.172], [1.62, 0.115]])
const barrel = (x, y, z, grow) => {
  const a = wide(y) + grow
  const b = deep(y) + grow
  const q = ((abs(x) / a) ** 2.35 + (abs(z) / b) ** 2.35) ** (1 / 2.35)
  return (q - 1) * mix(b, a, clamp(abs(x) / (abs(x) + abs(z) + 1e-6)) * 0.6)
}
const arm = (x, y, z, r = 0) => {
  const X = abs(x)
  return join(
    limb(X, y, z, SHOULDER, ELBOW, 0.103 + r, 0.083 + r),
    limb(X, y, z, ELBOW, WRIST, 0.083 + r, 0.07 + r), 0.03
  )
}
const past = (x, y, z, end, from, extra) => {
  const d = unit(sub(end, from))
  return dot([abs(x) - end[0], y - end[1], z - end[2]], d) - extra
}
/* Half the width of the blazer's opening at each height. */
const opening = curve([[0.78, 0.085], [0.9, 0.05], [1.06, 0.004], [1.12, 0.004], [1.34, 0.088], [1.52, 0.125], [1.64, 0.13]])

const blazer = (x, y, z) => {
  const X = abs(x)
  let d = barrel(x, y, z, 0)
  const folds =
    0.0045 * sin((y - X * 0.8) * 62) * smooth(0.13, 0.02, hypot(X - ELBOW[0], y - ELBOW[1])) +
    0.004 * sin((y + X * 0.5) * 48) * smooth(0.12, 0.03, abs(y - 1.09)) * smooth(0.06, 0.16, X)
  d = join(d, both(arm(x, y, z), past(x, y, z, WRIST, ELBOW, 0.004), 0.012), 0.075) + folds
  // The skirt hangs clear of the legs, so a stride never pushes through it
  d -= 0.034 * smooth(1.0, 0.82, y) * smooth(0.46, 0.38, X)
  d = both(d, both(0.79 + 0.05 * smooth(0.1, 0, X) - y, y - 1.605, 0.02), 0.02)

  if (z > 0) {
    const e = X - opening(y)
    // Lapels: a raised flap along the opening, with its notch
    const w = 0.012 + 0.088 * smooth(1.1, 1.36, y)
    let flap = smooth(-0.004, 0.004, e) * (1 - smooth(w - 0.007, w, e)) * smooth(1.09, 1.12, y)
    flap *= 1 - smooth(0.02, 0.028, e) * (1 - smooth(0.004, 0.009, abs(y - 1.385 + (e - 0.05) * 0.5)))
    d -= 0.013 * flap * smooth(0.01, 0.06, z)
    // Pockets
    const welt = (cx, cy, hx, hy) => 1 - smooth(0, 0.005, max(abs(x - cx) - hx, abs(y - cy) - hy))
    d -= 0.008 * max(welt(0.155, 0.965, 0.062, 0.021), welt(-0.155, 0.965, 0.062, 0.021), welt(0.17, 1.31, 0.045, 0.012))
    d = cut(max(X - opening(y), 0.02 - z), d, 0.012)
  }
  return d
}
const shirt = (x, y, z) => {
  let d = both(barrel(x, y, z, -0.022), both(0.9 - y, y - 1.58, 0.03), 0.03)
  d = join(d, limb(x, y, z, [0, 1.5, -0.025], [0, 1.68, -0.02], 0.168, 0.158), 0.05)
  const roll = egg(x, y, z, 0, 1.665, -0.012, 0.192, 0.052, 0.185)
  d = join(d, roll, 0.018)
  return both(d + 0.0014 * sin(Math.atan2(x, z) * 74) * smooth(1.55, 1.6, y), y - 1.71, 0.02)
}
const trousers = (x, y, z) => {
  const X = abs(x)
  let d = both(barrel(x, y, z, -0.028), both(0.84 - y, y - 1.02, 0.03), 0.05)
  let leg = join(limb(X, y, z, [0.118, 0.92, 0], KNEE, 0.132, 0.106), limb(X, y, z, KNEE, [0.15, 0.1, -0.005], 0.106, 0.1), 0.03)
  leg = both(leg, 0.085 - y, 0.01)
  leg += 0.004 * sin(y * 70 + z * 20) * smooth(0.26, 0.1, y)
  leg += 0.003 * sin(y * 58 - z * 16) * smooth(0.1, 0.02, abs(y - 0.55))
  leg -= 0.004 * smooth(0.012, 0, abs(X - 0.142)) * smooth(0, 0.05, z)
  return join(d, leg, 0.05)
}
const shoe = (x, y, z) => {
  const X = abs(x) - 0.155
  let d = egg(X, y, z, 0, 0.062, 0.095, 0.085, 0.07, 0.165)
  d = join(d, egg(X, y, z, 0, 0.09, -0.015, 0.078, 0.09, 0.095), 0.06)
  d = both(d, 0.036 - y, 0.012)
  d += 0.003 * smooth(0.004, 0, abs(abs(z - 0.09) - 0.045)) * smooth(0.075, 0.1, y)
  return d
}
const sole = (x, y, z) => {
  const X = abs(x) - 0.155
  const w = 0.088 - 0.012 * smooth(0.02, -0.06, z)
  return both(egg(X, 0, z, 0, 0, 0.066, w, 1, 0.198) , abs(y - 0.026) - 0.024, 0.012)
}
const buttons = (x, y, z) => {
  const one = (cy) => egg(x, y, z, 0.03, cy, deep(cy) + 0.004, 0.017, 0.017, 0.01)
  return min(one(1.09), one(0.985))
}
const hand = (k) => (x, y, z) => {
  const { o, t, d: down, n } = FRAMES[k]
  const v = [x - o[0], y - o[1], z - o[2]]
  const a = dot(v, t) / HAND
  const b = dot(v, down) / HAND
  const c = dot(v, n) / HAND
  let d = slab(a, b, c, 0, 0.075, 0, 0.057, 0.062, 0.027, 0.026)
  d = join(d, limb(a, b, c, [0, -0.05, 0], [0, 0.05, 0], 0.037, 0.042), 0.03)
  d = join(d, egg(a, b, c, 0.036, 0.058, 0.014, 0.027, 0.042, 0.024), 0.02)
  let f = 9
  for (const [, s, from, len] of FINGERS) f = min(f, limb(a, b, c, [s, from - 0.02, 0], [s * 1.07, from + len, 0.004], 0.0178, 0.0148))
  d = join(d, f, 0.016)
  const thumb = join(limb(a, b, c, THUMB[0], THUMB[1], 0.022, 0.019), limb(a, b, c, THUMB[1], THUMB[2], 0.019, 0.0155), 0.01)
  return join(d, thumb, 0.022) * HAND
}

/* ================= Paint ================= */

const paint = (hex) => [16, 8, 0].map((s) => {
  const c = ((parseInt(hex.slice(1), 16) >> s) & 255) / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
})
const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t))
const SKIN = paint('#c08762')
const FLUSH = paint('#b35c45')
const LIPS = paint('#9d5a4c')
const STUBBLE = paint('#54402f')
const INSIDE = paint('#3a0d12')
const HAIR = paint('#1a1514')

const skinColour = (x, y, z) => {
  const Y = y + lift(x, y, z)
  const X = abs(x)
  let c = SKIN
  const warm = 0.3 * smooth(0.13, 0.02, hypot(X - 0.21, Y + 0.07)) + 0.32 * smooth(0.07, 0.02, hypot(x, Y + 0.085)) * (z > 0.35) + 0.35 * smooth(0.4, 0.43, X)
  c = blend(c, FLUSH, clamp(warm))
  // Shadow of a beard, from the sideburns round the jaw
  const jaw = smooth(-0.08, -0.24, Y + (X - 0.3) * -0.55) * smooth(-0.6, -0.42, Y) * smooth(-0.2, 0.02, z)
  c = blend(c, STUBBLE, 0.62 * jaw)
  const lips = smooth(1.15, 0.85, hypot(x / 0.092, (Y - LIP + 0.004) / 0.042)) * smooth(0.3, 0.33, z)
  c = blend(c, LIPS, 0.8 * lips)
  const inside = smooth(0.006, -0.002, cavity(x, y, z) - 0.008) * smooth(0.4, 0.365, z + abs(x) * 0.3)
  return blend(c, INSIDE, inside)
}

/* ================= Skinning ================= */

const spineWeights = (y) => {
  const a = smooth(0.98, 1.14, y)
  const b = smooth(1.12, 1.34, y)
  return [['hips', 1 - a], ['spine', a * (1 - b)], ['chest', a * b]]
}
const armWeights = (x, y, z) => {
  const k = x > 0 ? 'L' : 'R'
  const near = barrel(x, y, z, 0) - arm(x, y, z)
  const isArm = smooth(-0.045, 0.05, near) * smooth(0.17, 0.27, abs(x))
  const elbow = smooth(-0.055, 0.055, past(x, y, z, ELBOW, SHOULDER, 0))
  // and swings a little with the nearer one
  const swing = 0.32 * smooth(0.96, 0.8, y) * smooth(0.02, 0.12, abs(x)) * (1 - isArm)
  return [
    [`thigh${k}`, swing],
    ...spineWeights(y).map(([j, w]) => [j, w * (1 - isArm - swing)]),
    [`upperArm${k}`, isArm * (1 - elbow)], [`foreArm${k}`, isArm * elbow],
  ]
}
const legWeights = (x, y) => {
  const k = x > 0 ? 'L' : 'R'
  const hip = smooth(0.83, 0.98, y)
  const knee = smooth(0.6, 0.48, y)
  // Between the legs, both thighs share the cloth
  const other = 0.5 * smooth(0.05, 0, abs(x)) * smooth(0.7, 0.85, y)
  const leg = 1 - hip
  return [['hips', hip], [`thigh${k}`, leg * (1 - knee) * (1 - other)], [`thigh${k === 'L' ? 'R' : 'L'}`, leg * (1 - knee) * other], [`shin${k}`, leg * knee]]
}
const handWeights = (k) => (x, y, z) => {
  const { o, t, d, n } = FRAMES[k]
  const v = [x - o[0], y - o[1], z - o[2]]
  const a = dot(v, t) / HAND
  const b = dot(v, d) / HAND
  const c = dot(v, n) / HAND
  const toThumb = min(limb(a, b, c, THUMB[0], THUMB[1], 0.022, 0.019), limb(a, b, c, THUMB[1], THUMB[2], 0.019, 0.016))
  const [name, s, from, len] = FINGERS.reduce((p, q) => (abs(a - q[1]) < abs(a - p[1]) ? q : p))
  const toFinger = limb(a, b, c, [s, from, 0], [s, from + len, 0], 0.017)
  const thumb = smooth(-0.006, 0.01, toFinger - toThumb) * smooth(0.018, 0.0, toThumb) * smooth(0.03, 0.06, a)
  const one = smooth(-0.012, 0.014, b - from) * (1 - thumb)
  const two = smooth(-0.012, 0.012, b - from - len * 0.48)
  const tip = smooth(-0.012, 0.012, b - THUMB[1][1] + (a - THUMB[1][0]) * 0.4)
  return [[`hand${k}`, 1 - thumb - one], [`thumb1${k}`, thumb * (1 - tip)], [`thumb2${k}`, thumb * tip], [`${name}1${k}`, one * (1 - two)], [`${name}2${k}`, one * two]]
}

/* ================= Expressions ================= */

const bell = (d) => Math.exp(-d * d)
/* Each returns how a point of the resting face moves when fully on. */
export const MORPHS = {
  smile: (x, y, z) => {
    const s = Math.sign(x)
    const m = bell(hypot(abs(x) - 0.098, y - LIP, z - 0.35) / 0.075)
    const c = bell(hypot(abs(x) - 0.2, y + 0.09, z - 0.32) / 0.1)
    return [s * (0.026 * m + 0.006 * c), 0.03 * m + 0.018 * c, -0.012 * m + 0.012 * c]
  },
  round: (x, y, z) => {
    const m = bell(hypot(x / 0.13, (y - LIP) / 0.1, (z - 0.38) / 0.12))
    return [-x * 0.42 * m, 0, 0.026 * m]
  },
}

/* ================= The parts ================= */

const HB = [-0.52, -0.66, -0.55, 0.52, 0.7, 0.56]
export const PARTS = {
  skin: { f: skinHead, box: HB, cell: 0.0085, keep: 0.2, error: 0.0016, colour: skinColour, head: true, lift, face: true },
  hair: { f: hair, box: [-0.62, -0.42, -0.66, 0.62, 0.78, 0.62], cell: 0.009, keep: 0.26, error: 0.0018, colour: () => HAIR, head: true },
  beard: { f: beard, box: [-0.2, -0.62, 0.1, 0.2, -0.12, 0.52], cell: 0.005, keep: 0.35, error: 0.0008, colour: () => HAIR, head: true, lift, face: true },
  browL: { f: (x, y, z) => max(brow(x, y, z), -x), box: [0, 0.08, 0.22, 0.3, 0.24, 0.46], cell: 0.005, keep: 0.4, error: 0.0007, colour: () => HAIR, head: true },
  browR: { f: (x, y, z) => max(brow(x, y, z), x), box: [-0.3, 0.08, 0.22, 0, 0.24, 0.46], cell: 0.005, keep: 0.4, error: 0.0007, colour: () => HAIR, head: true },
  teeth: { f: teeth, box: [-0.13, -0.28, 0.08, 0.13, -0.15, 0.42], cell: 0.006, keep: 0.3, error: 0.001, colour: () => paint('#f4efe8'), head: true },
  tongue: { f: tongue, box: [-0.1, -0.36, 0.14, 0.1, -0.26, 0.4], cell: 0.009, keep: 0.4, error: 0.001, colour: () => paint('#b5505a'), head: true, lift },
  blazer: { f: blazer, box: [-0.78, 0.74, -0.27, 0.78, 1.66, 0.29], cell: 0.0088, keep: 0.3, error: 0.0011, colour: () => paint('#6f727a'), weights: armWeights },
  shirt: { f: shirt, box: [-0.32, 0.86, -0.25, 0.32, 1.76, 0.25], cell: 0.0095, keep: 0.3, error: 0.0012, colour: () => paint('#17171a'), weights: (x, y) => { const n = smooth(1.52, 1.66, y); return [...spineWeights(y).map(([j, w]) => [j, w * (1 - n)]), ['neck', n]] } },
  trousers: { f: trousers, box: [-0.36, 0.05, -0.26, 0.36, 1.06, 0.26], cell: 0.0105, keep: 0.3, error: 0.0014, colour: () => paint('#26282e'), weights: legWeights },
  shoeL: { f: (x, y, z) => max(shoe(x, y, z), -x), box: [0.03, 0, -0.16, 0.28, 0.22, 0.3], cell: 0.0085, keep: 0.35, error: 0.001, colour: () => paint('#e9e7e3'), joint: 'footL' },
  shoeR: { f: (x, y, z) => max(shoe(x, y, z), x), box: [-0.28, 0, -0.16, -0.03, 0.22, 0.3], cell: 0.0085, keep: 0.35, error: 0.001, colour: () => paint('#e9e7e3'), joint: 'footR' },
  soleL: { f: (x, y, z) => max(sole(x, y, z), -x), box: [0.03, -0.02, -0.17, 0.28, 0.08, 0.3], cell: 0.008, keep: 0.3, error: 0.001, colour: () => paint('#c9152f'), joint: 'footL' },
  soleR: { f: (x, y, z) => max(sole(x, y, z), x), box: [-0.28, -0.02, -0.17, -0.03, 0.08, 0.3], cell: 0.008, keep: 0.3, error: 0.001, colour: () => paint('#c9152f'), joint: 'footR' },
  buttons: { f: buttons, box: [-0.01, 0.95, 0.14, 0.07, 1.13, 0.22], cell: 0.0035, keep: 0.4, error: 0.0006, colour: () => paint('#2b2c31'), joint: 'spine' },
  handL: { f: hand('L'), box: [0.5, 0.6, -0.14, 0.98, 1.09, 0.26], cell: 0.0062, keep: 0.34, error: 0.0008, colour: () => SKIN, weights: handWeights('L') },
  handR: { f: hand('R'), box: [-0.98, 0.6, -0.14, -0.5, 1.09, 0.26], cell: 0.0062, keep: 0.34, error: 0.0008, colour: () => SKIN, weights: handWeights('R') },
}

/** Everything at once, for working out where light can't get in. */
export const everything = (x, y, z) => {
  const hx = x - HEAD[0]
  const hy = y - HEAD[1]
  const hz = z - HEAD[2]
  let d = min(blazer(x, y, z), shirt(x, y, z), trousers(x, y, z), shoe(x, y, z))
  if (y > 1.4) d = min(d, skinHead(hx, hy, hz), hair(hx, hy, hz))
  return d
}
