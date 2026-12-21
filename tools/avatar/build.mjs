/**
 * Builds src/assets/avatar/nekshan.glb from character.mjs.
 *
 *   node tools/avatar/build.mjs            all parts
 *   node tools/avatar/build.mjs hair skin  only these; the rest come from cache
 *
 * The .glb is a standard file: it opens in Blender or any 3D viewer.
 */
import fs from 'fs'
import os from 'os'
import path from 'path'
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads'
import { clamp, hypot, mesh, PI, ready, sin, cos, abs, smooth } from './sculpt.mjs'
import { CURL, everything, EYE, HEAD, JOINTS, MORPHS, PARTS } from './character.mjs'

const HERE = import.meta.dirname
const OUT = path.resolve(HERE, '../../src/assets/avatar/nekshan.glb')
const CACHE = path.join(os.tmpdir(), 'nekshan-avatar-parts')

const names = Object.keys(JOINTS)

const makePart = (name) => {
  const p = PARTS[name]
  const m = mesh(p.f, p.box, p.cell, p.keep, p.error)
  const n = m.position.length / 3
  const out = { ...m, colour: [], joints: [], weights: [], morphs: {} }
  if (p.lift) out.morphs.open = []
  if (p.face) Object.keys(MORPHS).forEach((k) => { out.morphs[k] = [] })
  const head = p.head ? HEAD : [0, 0, 0]

  for (let i = 0; i < n; i += 1) {
    const [x, y, z] = m.position.slice(i * 3, i * 3 + 3)
    const [a, b, c] = m.normal.slice(i * 3, i * 3 + 3)
    // Baked shading: darker where nearby surfaces crowd in
    let shade = 0
    for (const [h, w] of [[0.02, 0.32], [0.05, 0.34], [0.11, 0.34]]) {
      const d = everything(x + head[0] + a * h, y + head[1] + b * h, z + head[2] + c * h)
      shade += w * clamp(1 - d / h)
    }
    const light = 1 - 0.72 * smooth(0, 1, shade)
    const col = p.colour(x, y, z)
    // Skin shadows stay warm rather than turning grey
    const warm = /skin|hand/.test(name) ? [0.55, 1.05, 1.2] : [1, 1, 1]
    out.colour.push(...col.map((v, k) => clamp(v * light ** warm[k])))

    if (p.weights) {
      const w = p.weights(x, y, z).filter(([, v]) => v > 0.004).sort((q, r) => r[1] - q[1]).slice(0, 4)
      const sum = w.reduce((s, [, v]) => s + v, 0)
      for (let k = 0; k < 4; k += 1) {
        out.joints.push(w[k] ? names.indexOf(w[k][0]) : 0)
        out.weights.push(w[k] ? w[k][1] / sum : 0)
      }
    }
    if (p.lift) {
      const up = p.lift(x, y, z)
      out.position[i * 3 + 1] = y + up
      out.morphs.open.push(0, -up, 0)
      if (p.face) for (const k of Object.keys(MORPHS)) out.morphs[k].push(...MORPHS[k](x, y + up, z))
    }
  }
  return out
}

/* ---- Parts that are simpler to describe directly ---- */

const lin = (h) => { const c = h / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const rgb = (hex) => [16, 8, 0].map((s) => lin((parseInt(hex.slice(1), 16) >> s) & 255))
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)

const sphere = (r, colourAt, { from = 0, to = PI, rows = 40, cols = 56 } = {}) => {
  // Poles on z, so the pupil is a pole and stays perfectly round
  const o = { position: [], normal: [], colour: [], index: [] }
  for (let i = 0; i <= rows; i += 1) {
    const t = from + ((to - from) * i) / rows
    for (let j = 0; j <= cols; j += 1) {
      const a = (j / cols) * 2 * PI
      const n = [sin(t) * cos(a), sin(t) * sin(a), cos(t)]
      o.position.push(...n.map((v) => v * r))
      o.normal.push(...n)
      o.colour.push(...colourAt(t, a))
      if (i < rows && j < cols) {
        const k = i * (cols + 1) + j
        o.index.push(k, k + cols + 1, k + 1, k + 1, k + cols + 1, k + cols + 2)
      }
    }
  }
  return o
}
const eyeball = () => {
  const white = rgb('#f1ece6')
  const iris = [rgb('#6b4127'), rgb('#2c170d')]
  return sphere(0.08, (t, a) => {
    const d = t / 0.5 // 1 at the edge of the iris
    if (d < 0.46) return rgb('#070505')
    if (d < 1) return mixc(mixc(iris[0], iris[1], smooth(0.75, 1, d)), rgb('#a26a3c'), 0.35 * (0.5 + 0.5 * sin(a * 23)) * smooth(0.95, 0.6, d))
    return mixc(rgb('#54392c'), white, smooth(1, 1.12, d))
  }, { rows: 64 })
}
/** Half a shell, hinged at the centre of the eye. */
const lid = () => {
  const o = { position: [], normal: [], colour: [], index: [] }
  const R = 0.0855
  const rows = 14
  const cols = 28
  const skin = rgb('#ad7450')
  const lash = rgb('#1a1110')
  for (let i = 0; i <= rows; i += 1) {
    const e = (i / rows) * PI * 0.62 // from the rim, up and over
    for (let j = 0; j <= cols; j += 1) {
      const a = ((j / cols) - 0.5) * PI
      const n = [sin(a), cos(a) * sin(e), cos(a) * cos(e)]
      const r = R + (i === 0 ? 0.0035 : 0.001 * (i === 1))
      o.position.push(n[0] * r, n[1] * r, n[2] * r)
      o.normal.push(...n)
      o.colour.push(...(i < 2 ? lash : skin))
      if (i < rows && j < cols) {
        const k = i * (cols + 1) + j
        o.index.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1)
      }
    }
  }
  return o
}
const tube = (pts, r, closed, colour, sides = 12) => {
  const o = { position: [], normal: [], colour: [], index: [] }
  const n = pts.length
  const sub = (a, b) => a.map((v, i) => v - b[i])
  const unit = (a) => { const l = hypot(...a) || 1; return a.map((v) => v / l) }
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  pts.forEach((p, i) => {
    const t = unit(sub(pts[closed ? (i + 1) % n : Math.min(i + 1, n - 1)], pts[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)]))
    const u = unit(cross(t, abs(t[1]) > 0.9 ? [0, 0, 1] : closed ? [0, 0, 1] : [0, 1, 0]))
    const v = cross(t, u)
    for (let s = 0; s < sides; s += 1) {
      const a = (s / sides) * 2 * PI
      const d = u.map((q, k) => q * cos(a) + v[k] * sin(a))
      o.position.push(...p.map((q, k) => q + d[k] * r))
      o.normal.push(...d)
      o.colour.push(...colour)
      if (closed || i < n - 1) {
        const A = i * sides + s
        const B = i * sides + ((s + 1) % sides)
        const C = ((i + 1) % n) * sides + s
        const D = ((i + 1) % n) * sides + ((s + 1) % sides)
        o.index.push(A, B, C, B, D, C)
      }
    }
  })
  return o
}
const add = (list) => list.reduce((o, m) => {
  const base = o.position.length / 3
  o.position.push(...m.position); o.normal.push(...m.normal); o.colour.push(...m.colour)
  o.index.push(...m.index.map((i) => i + base))
  return o
}, { position: [], normal: [], colour: [], index: [] })

const GLASS_Z = 0.436
const RIM = 0.114
const bend = (x) => GLASS_Z - x * x * 0.55 // the frame wraps the face a little
const frames = () => {
  const c = rgb('#3a3b40')
  const ring = (s) => Array.from({ length: 56 }, (_, i) => {
    const a = (i / 56) * 2 * PI
    const x = s * EYE[0] + cos(a) * RIM * s
    return [x, EYE[1] - 0.004 + sin(a) * RIM * 0.97, bend(x)]
  })
  const bridge = Array.from({ length: 11 }, (_, i) => {
    const x = (i / 10 - 0.5) * 0.078
    return [x, EYE[1] + 0.026 + 0.016 * cos((x / 0.039) * PI * 0.5), bend(x) + 0.008]
  })
  const arm = (s) => [[0.268, 0.05, 0], [0.3, 0.054, -0.01], [0.375, 0.054, 0], [0.418, 0.05, 0], [0.428, 0.045, 0]]
    .map(([x, y], i) => [s * x, y, [bend(0.268), 0.37, 0.27, 0.12, -0.06][i]])
  return add([tube(ring(1), 0.0075, true, c), tube(ring(-1), 0.0075, true, c), tube(bridge, 0.0068, false, c), tube(arm(1), 0.0075, false, c), tube(arm(-1), 0.0075, false, c)])
}
const lenses = () => add([1, -1].map((s) => {
  const o = { position: [], normal: [], colour: [], index: [] }
  for (let i = 0; i <= 8; i += 1) for (let j = 0; j <= 40; j += 1) {
    const r = (i / 8) * RIM
    const a = (j / 40) * 2 * PI
    const x = s * EYE[0] + cos(a) * r
    const dx = x - s * EYE[0]
    const dy = sin(a) * r * 0.97
    o.position.push(x, EYE[1] - 0.004 + dy, bend(x) + 0.012 * (1 - (r / RIM) ** 2))
    const n = [dx * 1.6 + x, dy * 1.6, 1]; const l = hypot(...n)
    o.normal.push(...n.map((v) => v / l)); o.colour.push(1, 1, 1)
    if (i < 8 && j < 40) { const k = i * 41 + j; o.index.push(k, k + 41, k + 1, k + 1, k + 41, k + 42) }
  }
  return o
}))

/* ---- glTF ---- */

const writeGlb = (parts) => {
  const g = {
    asset: { version: '2.0', generator: 'tools/avatar', copyright: 'Nekshan Kumar' },
    extensionsUsed: ['KHR_mesh_quantization'], extensionsRequired: ['KHR_mesh_quantization'],
    scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], accessors: [], bufferViews: [], skins: [],
    materials: [], buffers: [],
    extras: { curl: CURL },
  }
  const chunks = []
  let size = 0
  const store = (arr, type, componentType, extra = {}, target, stride) => {
    const buf = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength)
    const pad = (4 - (buf.length % 4)) % 4
    g.bufferViews.push({ buffer: 0, byteOffset: size, byteLength: buf.length, ...(target && { target }), ...(stride && { byteStride: stride }) })
    chunks.push(buf, Buffer.alloc(pad))
    size += buf.length + pad
    g.accessors.push({ bufferView: g.bufferViews.length - 1, componentType, type, ...extra })
    return g.accessors.length - 1
  }
  const Q = 9000 // positions are stored as whole numbers of 1/9000
  const vec = (src) => {
    const n = src.length / 3
    const a = new Int16Array(n * 4)
    const lo = [Infinity, Infinity, Infinity]
    const hi = [-Infinity, -Infinity, -Infinity]
    for (let i = 0; i < n; i += 1) for (let k = 0; k < 3; k += 1) {
      const v = Math.round(src[i * 3 + k] * Q)
      a[i * 4 + k] = v; lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v)
    }
    return store(a, 'VEC3', 5122, { count: n, min: lo, max: hi }, 34962, 8)
  }

  // Joints. Rest rotations are all zero, which keeps posing simple.
  names.forEach((n) => {
    const [parent, p] = JOINTS[n]
    const o = parent ? JOINTS[parent][1] : [0, 0, 0]
    g.nodes.push({ name: n, translation: p.map((v, k) => v - o[k]), children: [] })
    if (parent) g.nodes[names.indexOf(parent)].children.push(names.indexOf(n))
    else g.scenes[0].nodes.push(names.indexOf(n))
  })
  const inv = new Float32Array(names.length * 16)
  names.forEach((n, i) => {
    const p = JOINTS[n][1]
    // Undoes the joint, and turns stored whole numbers back into units
    inv.set([1 / Q, 0, 0, 0, 0, 1 / Q, 0, 0, 0, 0, 1 / Q, 0, -p[0], -p[1], -p[2], 1], i * 16)
  })
  g.skins.push({ joints: names.map((_, i) => i), inverseBindMatrices: store(inv, 'MAT4', 5126, { count: names.length }) })

  const child = (joint, node) => { g.nodes.push(node); g.nodes[names.indexOf(joint)].children.push(g.nodes.length - 1) }

  for (const { name, m, joint, at, material } of parts) {
    const n = m.position.length / 3
    const attributes = { POSITION: vec(m.position) }
    const nor = new Int8Array(n * 4)
    const col = new Uint16Array(n * 4)
    for (let i = 0; i < n; i += 1) for (let k = 0; k < 3; k += 1) {
      nor[i * 4 + k] = Math.round(m.normal[i * 3 + k] * 127)
      col[i * 4 + k] = Math.round(clamp(m.colour[i * 3 + k]) * 65535)
    }
    for (let i = 0; i < n; i += 1) col[i * 4 + 3] = 65535
    attributes.NORMAL = store(nor, 'VEC3', 5120, { count: n, normalized: true }, 34962, 4)
    attributes.COLOR_0 = store(col, 'VEC4', 5123, { count: n, normalized: true }, 34962)
    const skinned = m.joints && m.joints.length
    if (skinned) {
      attributes.JOINTS_0 = store(Uint8Array.from(m.joints), 'VEC4', 5121, { count: n }, 34962)
      const w = new Uint8Array(n * 4)
      for (let i = 0; i < n; i += 1) {
        let left = 255
        for (let k = 1; k < 4; k += 1) { w[i * 4 + k] = Math.round(m.weights[i * 4 + k] * 255); left -= w[i * 4 + k] }
        w[i * 4] = left
      }
      attributes.WEIGHTS_0 = store(w, 'VEC4', 5121, { count: n, normalized: true }, 34962)
    }
    const morphs = Object.keys(m.morphs || {})
    const Index = n > 65535 ? Uint32Array : Uint16Array
    const prim = {
      attributes, material: 0,
      indices: store(Index.from(m.index), 'SCALAR', n > 65535 ? 5125 : 5123, { count: m.index.length }, 34963),
    }
    let mat = g.materials.findIndex((q) => q.name === material)
    if (mat < 0) mat = g.materials.push({ name: material, pbrMetallicRoughness: { metallicFactor: 0, roughnessFactor: 0.7 } }) - 1
    prim.material = mat
    if (morphs.length) prim.targets = morphs.map((k) => ({ POSITION: vec(m.morphs[k]) }))
    g.meshes.push({ name, primitives: [prim], ...(morphs.length && { extras: { targetNames: morphs }, weights: morphs.map(() => 0) }) })
    const node = { name, mesh: g.meshes.length - 1 }
    if (skinned) { node.skin = 0; g.nodes.push(node); g.scenes[0].nodes.push(g.nodes.length - 1) } else {
      const o = JOINTS[joint][1]
      child(joint, { ...node, translation: at.map((v, k) => v - o[k]), scale: [1 / Q, 1 / Q, 1 / Q] })
    }
  }
  g.nodes.forEach((n) => { if (n.children && !n.children.length) delete n.children })
  g.buffers.push({ byteLength: size })
  let json = Buffer.from(JSON.stringify(g))
  json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 32)])
  const bin = Buffer.concat(chunks)
  const head = Buffer.alloc(20)
  head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + json.length + bin.length, 8)
  head.writeUInt32LE(json.length, 12); head.write('JSON', 16)
  const bh = Buffer.alloc(8)
  bh.writeUInt32LE(bin.length, 0); bh.write('BIN\0', 4)
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, Buffer.concat([head, json, bh, bin]))
  return 28 + json.length + bin.length
}

if (!isMainThread) {
  await ready
  parentPort.postMessage(makePart(workerData))
} else {
  fs.mkdirSync(CACHE, { recursive: true })
  const file = (n) => path.join(CACHE, `${n}.json`)
  const wanted = process.argv.slice(2)
  const todo = Object.keys(PARTS).filter((n) => !wanted.length || wanted.includes(n) || !fs.existsSync(file(n)))
  const lanes = Math.max(2, Math.min(6, os.cpus().length - 1))
  await Promise.all(Array.from({ length: lanes }, async () => {
    while (todo.length) {
      const n = todo.shift()
      const t = Date.now()
      const m = await new Promise((ok, no) => new Worker(import.meta.filename, { workerData: n }).on('message', ok).on('error', no))
      fs.writeFileSync(file(n), JSON.stringify(m))
      console.log(n.padEnd(9), `${m.position.length / 3} points, ${m.index.length / 3} triangles, ${((Date.now() - t) / 1000).toFixed(1)}s`)
    }
  }))
  const kind = { skin: 'skin', handL: 'skin', handR: 'skin', hair: 'hair', beard: 'hair', browL: 'hair', browR: 'hair', blazer: 'blazer', shirt: 'knit', trousers: 'cloth', shoeL: 'shoe', shoeR: 'shoe', soleL: 'rubber', soleR: 'rubber', buttons: 'button', teeth: 'teeth', tongue: 'wet' }
  const parts = Object.keys(PARTS).map((name) => {
    const p = PARTS[name]
    return { name, m: JSON.parse(fs.readFileSync(file(name))), joint: p.head ? 'head' : p.joint, at: p.head ? HEAD : [0, 0, 0], material: kind[name] }
  })
  const inHead = (v) => v.map((q, i) => q + HEAD[i])
  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const at = inHead([EYE[0] * s, EYE[1], EYE[2]])
    parts.push({ name: `eye${k}`, m: eyeball(), joint: 'head', at, material: 'eye' })
    parts.push({ name: `lidTop${k}`, m: lid(), joint: 'head', at, material: 'skin' })
    parts.push({ name: `lidLow${k}`, m: lid(), joint: 'head', at, material: 'skin' })
  }
  parts.push({ name: 'frames', m: frames(), joint: 'head', at: HEAD, material: 'metal' })
  parts.push({ name: 'lenses', m: lenses(), joint: 'head', at: HEAD, material: 'lens' })
  console.log(`nekshan.glb  ${(writeGlb(parts) / 1024).toFixed(0)} KB`)
}
