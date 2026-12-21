/**
 * Sculpting tools: signed distance functions, and turning one into a mesh.
 * A distance function returns how far a point is from a surface, negative
 * inside. Blending those numbers is what gives soft, clay-like joins.
 */
import { MeshoptSimplifier } from 'meshoptimizer'

export const { abs, min, max, sqrt, sin, cos, PI, hypot } = Math
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
export const mix = (a, b, t) => a + (b - a) * t
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/* ---- combining ---- */
export const join = (a, b, k) => {
  const h = max(k - abs(a - b), 0) / k
  return min(a, b) - h * h * k * 0.25
}
/** Takes the first shape out of the second. */
export const cut = (a, b, k) => -join(a, -b, k)
export const both = (a, b, k) => -join(-a, -b, k)

/* ---- shapes ---- */
export const ball = (x, y, z, cx, cy, cz, r) => hypot(x - cx, y - cy, z - cz) - r
export const egg = (x, y, z, cx, cy, cz, rx, ry, rz) => {
  const px = (x - cx) / rx
  const py = (y - cy) / ry
  const pz = (z - cz) / rz
  const k0 = hypot(px, py, pz)
  const k1 = hypot(px / rx, py / ry, pz / rz)
  return k1 < 1e-9 ? -min(rx, ry, rz) : (k0 * (k0 - 1)) / k1
}
/** A limb from a to b whose thickness goes from r1 to r2. */
export const limb = (x, y, z, a, b, r1, r2 = r1) => {
  const bx = b[0] - a[0]
  const by = b[1] - a[1]
  const bz = b[2] - a[2]
  const px = x - a[0]
  const py = y - a[1]
  const pz = z - a[2]
  const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))
  return hypot(px - bx * t, py - by * t, pz - bz * t) - mix(r1, r2, t)
}
export const slab = (x, y, z, cx, cy, cz, hx, hy, hz, r) => {
  const qx = abs(x - cx) - hx + r
  const qy = abs(y - cy) - hy + r
  const qz = abs(z - cz) - hz + r
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r
}
/** Smooth curve through [position, value] pairs. */
export const curve = (keys) => (v) => {
  if (v <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i += 1) {
    if (v <= keys[i][0]) {
      const [a, va] = keys[i - 1]
      const [b, vb] = keys[i]
      return mix(va, vb, smooth(a, b, v))
    }
  }
  return keys[keys.length - 1][1]
}

export const gradient = (f, x, y, z, e = 0.0015) => {
  const gx = f(x + e, y, z) - f(x - e, y, z)
  const gy = f(x, y + e, z) - f(x, y - e, z)
  const gz = f(x, y, z + e) - f(x, y, z - e)
  const l = hypot(gx, gy, gz) || 1
  return [gx / l, gy / l, gz / l]
}

/**
 * Surface nets: one vertex per cell the surface passes through, joined into
 * quads, then pulled exactly onto the surface.
 */
export const mesh = (f, [x0, y0, z0, x1, y1, z1], cell, keep = 0.3, error = 0.002) => {
  const nx = Math.ceil((x1 - x0) / cell) + 1
  const ny = Math.ceil((y1 - y0) / cell) + 1
  const nz = Math.ceil((z1 - z0) / cell) + 1
  const grid = new Float32Array(nx * ny * nz).fill(1)
  const at = (i, j, k) => i + nx * (j + ny * k)

  // Whole blocks far from the surface are skipped after one sample.
  const B = 6
  const reach = B * cell * 0.87 * 1.7
  for (let k = 0; k < nz; k += B)
    for (let j = 0; j < ny; j += B)
      for (let i = 0; i < nx; i += B) {
        const c = f(x0 + (i + B / 2) * cell, y0 + (j + B / 2) * cell, z0 + (k + B / 2) * cell)
        const far = abs(c) > reach
        for (let c2 = k; c2 < min(k + B, nz); c2 += 1)
          for (let b = j; b < min(j + B, ny); b += 1)
            for (let a = i; a < min(i + B, nx); a += 1)
              grid[at(a, b, c2)] = far ? c : f(x0 + a * cell, y0 + b * cell, z0 + c2 * cell)
      }

  const id = new Int32Array(nx * ny * nz).fill(-1)
  const pos = []
  const tri = []
  for (let k = 0; k < nz - 1; k += 1)
    for (let j = 0; j < ny - 1; j += 1)
      for (let i = 0; i < nx - 1; i += 1) {
        const v = []
        let inside = 0
        for (let n = 0; n < 8; n += 1) {
          const d = grid[at(i + (n & 1), j + ((n >> 1) & 1), k + (n >> 2))]
          v.push(d)
          if (d < 0) inside += 1
        }
        if (!inside || inside === 8) continue
        let sx = 0
        let sy = 0
        let sz = 0
        let hits = 0
        for (let a = 0; a < 8; a += 1)
          for (const bit of [1, 2, 4]) {
            const b = a | bit
            if (b === a || v[a] < 0 === v[b] < 0) continue
            const t = v[a] / (v[a] - v[b])
            sx += (a & 1) + (bit === 1 ? t : 0)
            sy += ((a >> 1) & 1) + (bit === 2 ? t : 0)
            sz += (a >> 2) + (bit === 4 ? t : 0)
            hits += 1
          }
        id[at(i, j, k)] = pos.length / 3
        pos.push(x0 + (i + sx / hits) * cell, y0 + (j + sy / hits) * cell, z0 + (k + sz / hits) * cell)
      }
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return
    if (flip) tri.push(a, c, b, a, d, c)
    else tri.push(a, b, c, a, c, d)
  }
  for (let k = 1; k < nz - 1; k += 1)
    for (let j = 1; j < ny - 1; j += 1)
      for (let i = 1; i < nx - 1; i += 1) {
        const s = grid[at(i, j, k)] < 0
        if (s !== grid[at(i + 1, j, k)] < 0)
          quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s)
        if (s !== grid[at(i, j + 1, k)] < 0)
          quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s)
        if (s !== grid[at(i, j, k + 1)] < 0)
          quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s)
      }

  for (let n = 0; n < pos.length; n += 3) {
    for (let step = 0; step < 3; step += 1) {
      const d = clamp(f(pos[n], pos[n + 1], pos[n + 2]), -cell * 0.5, cell * 0.5)
      const g = gradient(f, pos[n], pos[n + 1], pos[n + 2])
      for (let a = 0; a < 3; a += 1) pos[n + a] -= g[a] * d * 0.7
    }
  }

  // Spend triangles where the shape needs them.
  const P = new Float32Array(pos)
  const [kept] = MeshoptSimplifier.simplify(
    new Uint32Array(tri), P, 3, Math.floor((tri.length * keep) / 3) * 3, error, ['ErrorAbsolute']
  )
  const remap = new Map()
  const outP = []
  const outI = Array.from(kept, (v) => {
    if (!remap.has(v)) {
      remap.set(v, remap.size)
      outP.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2])
    }
    return remap.get(v)
  })
  const normal = []
  for (let n = 0; n < outP.length; n += 3) normal.push(...gradient(f, outP[n], outP[n + 1], outP[n + 2], cell * 0.6))
  return { position: outP, normal, index: outI }
}

export const ready = MeshoptSimplifier.ready
