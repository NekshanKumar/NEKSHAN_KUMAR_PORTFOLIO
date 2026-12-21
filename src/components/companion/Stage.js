import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { dress } from './materials'
import { mouthAt } from './mouth'
import modelUrl from '../../assets/avatar/nekshan.glb'

/**
 * Nekshan, standing on the page.
 *
 * A clear canvas covers the window and never takes a click. He is posed from
 * scratch every frame: hands and feet are given somewhere to be, springs carry
 * them there, and the elbows and knees are worked out from that. Nothing is a
 * recorded clip, so he can point at anything, from anywhere, mid-sentence.
 *
 * Positions on the page are in CSS pixels; inside the scene he is 2.72 tall.
 */
const TALL = 2.72
const FOV = 16
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const { clamp, lerp } = THREE.MathUtils
const ease = (t) => t * t * (3 - 2 * t)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

/** A value on a spring: `hz` is how quick, `give` below 1 lets it overshoot. */
class Spring {
  constructor(v = 0, hz = 2, give = 0.8) {
    this.v = v
    this.to = v
    this.speed = 0
    this.hz = hz
    this.give = give
  }

  step(dt) {
    // The quickest springs blow up on a whole frame, so take it in pieces
    const n = Math.ceil(dt / 0.0045)
    const h = dt / n
    const w = this.hz * Math.PI * 2
    for (let i = 0; i < n; i += 1) {
      this.speed += (w * w * (this.to - this.v) - 2 * this.give * w * this.speed) * h
      this.v += this.speed * h
    }
    return this.v
  }
}
class Spring3 {
  constructor(v, hz, give) {
    this.s = [v.x, v.y, v.z].map((n) => new Spring(n, hz, give))
    this.v = v.clone()
  }

  aim(x, y, z) {
    this.s[0].to = x
    this.s[1].to = y
    this.s[2].to = z
  }

  step(dt) {
    return this.v.set(this.s[0].step(dt), this.s[1].step(dt), this.s[2].step(dt))
  }
}

/*
 * Where a hand can be, measured from its shoulder: out from the body, up,
 * forward. `palm` is the way it faces, in the same terms; `curl` runs from an
 * open hand (0) to a fist (1), index finger first.
 */
const HANDS = {
  rest: { at: [0.1, -0.545, 0.075], palm: [-1, 0, 0.15], curl: [0.22, 0.34] },
  pocket: { at: [0.075, -0.47, 0.13], palm: [-1, 0, 0.1], curl: [0.4, 0.45] },
  open: { at: [0.13, -0.27, 0.36], palm: [-0.25, 0.8, 0.55], curl: [0.06, 0.16] },
  offer: { at: [0.27, -0.2, 0.36], palm: [0, 0.75, 0.65], curl: [0.02, 0.1] },
  wide: { at: [0.33, -0.24, 0.24], palm: [-0.1, 0.55, 0.8], curl: [0.02, 0.08] },
  chest: { at: [-0.14, -0.2, 0.25], palm: [-0.3, 0, -1], curl: [0.18, 0.26] },
  pinch: { at: [0.06, -0.12, 0.38], palm: [-0.75, 0.1, 0.5], curl: [0.5, 0.42] },
  one: { at: [0.16, 0.02, 0.32], palm: [-0.35, 0, 1], curl: [0, 0.92] },
  chin: { at: [-0.2, 0.015, 0.29], palm: [-0.5, 0.1, -0.9], curl: [0.32, 0.72] },
  ear: { at: [0.13, 0.33, 0.06], palm: [-0.35, 0, 1], curl: [0.12, 0.18] },
  wave: { at: [0.3, 0.27, 0.2], palm: [0, 0, 1], curl: [0, 0.05] },
  fly: { at: [0.5, 0.12, 0.1], palm: [0, -0.4, 1], curl: [0, 0.05] },
}
/* Pairs to talk with: his right hand, his left. */
const TALK = [
  ['open', 'rest'], ['rest', 'open'], ['open', 'open'], ['offer', 'rest'], ['chest', 'rest'],
  ['pinch', 'rest'], ['rest', 'offer'], ['wide', 'wide'], ['pinch', 'open'], ['one', 'rest'],
]

const q1 = new THREE.Quaternion()
const q2 = new THREE.Quaternion()
const m1 = new THREE.Matrix4()
const a1 = V()
const a2 = V()
const a3 = V()

export class Stage {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.08
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200)
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    this.mood = 'idle' // idle | talking | listening | thinking
    this.words = null // what the narrator is saying, for his mouth
    this.focus = null // element he is presenting
    this.cursor = null
    this.time = 0
    this.x = window.innerWidth * 0.8
    this.goal = this.x
    this.pace = 0
    this.stride = 0
    this.entrance = null
    this.exit = null
    this.hello = 0
    this.nextBeat = 0
    this.nextBlink = 1.5
    this.blink = 0
    this.nextShift = 3
    this.pair = ['rest', 'rest']

    this.yaw = new Spring(0, 1.5, 0.85)
    this.lean = new Spring(0, 1.3, 0.7)
    this.tilt = new Spring(0, 1.4, 0.65)
    this.nod = new Spring(0, 3.2, 0.5)
    this.headYaw = new Spring(0, 2, 0.8)
    this.headPitch = new Spring(0, 2, 0.8)
    this.sway = new Spring(0, 0.55, 0.9)
    this.brows = new Spring(0, 3, 0.6)
    this.smile = new Spring(0.4, 2, 0.9)
    this.squash = new Spring(0, 3.4, 0.32)
    this.open = new Spring(0, 11, 0.9)
    this.round = new Spring(0, 9, 0.9)
    this.look = [new Spring(0, 7, 0.9), new Spring(0, 7, 0.9)]
    this.frame = this.frame.bind(this)
    this.resize = this.resize.bind(this)
    this.track = (e) => { this.cursor = { x: e.clientX, y: e.clientY, at: this.time } }
  }

  async load() {
    if (process.env.NODE_ENV === 'development') window.nekshan = this
    const { scene: model, parser } = await new GLTFLoader().loadAsync(modelUrl)
    if (this.gone) return
    this.undress = dress(model, this.renderer, this.scene)
    this.body = new THREE.Group()
    this.body.add(model)
    this.scene.add(this.body)

    this.j = {}
    this.faces = []
    model.traverse((o) => {
      this.j[o.name] = o
      if (o.morphTargetDictionary) this.faces.push(o)
    })
    this.home = {}
    Object.entries(this.j).forEach(([k, o]) => { this.home[k] = o.position.clone() })
    this.j.head.scale.setScalar(0.88)

    // Resting directions, which every pose is a turn away from
    const { curl } = parser.json.extras
    this.arms = { L: this.limb('upperArmL', 'foreArmL', 'handL'), R: this.limb('upperArmR', 'foreArmR', 'handR') }
    this.legs = { L: this.limb('thighL', 'shinL', 'footL'), R: this.limb('thighR', 'shinR', 'footR') }
    for (const k of ['L', 'R']) {
      const s = k === 'L' ? 1 : -1
      const arm = this.arms[k]
      arm.curlAxis = V(...curl[k]).normalize()
      const n = V().crossVectors(arm.curlAxis, arm.dir2).normalize()
      arm.frame = new THREE.Matrix4().makeBasis(V().crossVectors(arm.dir2, n), arm.dir2, n).invert()
      const r = HANDS.rest
      arm.hand = new Spring3(V(r.at[0] * s, r.at[1], r.at[2]), 1.9, 0.72)
      arm.palm = new Spring3(V(r.palm[0] * s, r.palm[1], r.palm[2]), 2, 0.9)
      arm.fingers = [new Spring(r.curl[0], 3, 0.8), new Spring(r.curl[1], 2.7, 0.8)]
      arm.thumb = new Spring(0.2, 2.6, 0.8)
      arm.drift = Math.random() * 9
    }

    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.42), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { k: { value: 1 } },
      vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 u; uniform float k; void main(){ float d = 1. - smoothstep(0., 1., length(u)); gl_FragColor = vec4(vec3(0.), d * d * .75 * k); }',
    }))
    this.shadow.renderOrder = -1
    this.scene.add(this.shadow)

    window.addEventListener('resize', this.resize)
    window.addEventListener('pointermove', this.track, { passive: true })
    this.resize()
    await this.renderer.compileAsync(this.scene, this.camera)
  }

  limb(a, b, c) {
    const u = this.home[b].clone()
    const f = this.home[c].clone()
    return { a: this.j[a], b: this.j[b], c: this.j[c], len1: u.length(), len2: f.length(), dir1: u.normalize(), dir2: f.normalize() }
  }

  resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.w = w
    this.h = h
    this.small = w <= 860
    this.tall = this.small ? Math.min(h * 0.36, 300) : Math.min(h * 0.58, 520)
    this.floor = this.small ? 128 : 74 // px kept clear for the words and controls
    this.unit = this.tall / TALL
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.small ? 1.75 : 2))
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.far = h / this.unit / 2 / Math.tan((FOV * Math.PI) / 360)
    this.camera.position.set(0, h / this.unit / 2, this.far)
    this.camera.updateProjectionMatrix()
    this.goal = clamp(this.goal, this.tall * 0.3, w - this.tall * 0.3)
  }

  /** A point on the page, in the scene. */
  place(px, py, z = 0) {
    const spread = (this.far - z) / this.far
    return V(((px - this.w / 2) / this.unit) * spread, this.h / this.unit / 2 + ((this.h / 2 - py) / this.unit) * spread, z)
  }

  /* ---------- What he can be asked to do ---------- */

  /** Jumps out of the page at (x, y), towards you, and lands. */
  enter(x, y) {
    this.entrance = { t: 0, from: this.place(x, y, -this.far * 1.2) }
    this.x = clamp(x, this.tall * 0.4, this.w - this.tall * 0.45)
    this.goal = this.x
    this.last = performance.now()
    if (!this.running) {
      this.running = true
      requestAnimationFrame(this.frame)
    }
    return new Promise((ok) => { this.landed = ok })
  }

  /** Waves, then drops back into the page. */
  leave() {
    this.exit = { t: 0 }
    return new Promise((ok) => { this.left = ok })
  }

  /** Presents an element: walks to a clear spot beside it and points. */
  present(el) {
    this.focus = el
    this.stood = false
    this.pointed = this.time
  }

  frame(now) {
    if (this.gone) return
    // Small fixed steps keep the springs steady when a frame is late.
    let left = Math.min(0.08, (now - this.last) / 1000)
    this.last = now
    if (!document.hidden) {
      while (left > 0.0005) {
        const dt = Math.min(1 / 60, left)
        this.step(dt)
        left -= dt
      }
      this.pose()
      this.renderer.render(this.scene, this.camera)
    }
    requestAnimationFrame(this.frame)
  }

  /* ---------- Deciding ---------- */

  step(dt) {
    this.time += dt
    const t = this.time
    const talking = this.mood === 'talking'

    // Where to stand: beside what he's showing, on whichever side has room
    let point = null
    if (this.focus && this.focus.isConnected) {
      const b = this.focus.getBoundingClientRect()
      const top = Math.max(b.top, 40)
      const bottom = Math.min(b.bottom, this.h - this.floor)
      if (bottom > top) {
        const half = this.tall * 0.3
        if (!this.stood || t - this.stood > 0.4) {
          const right = this.w - b.right
          const spots = [b.right + half * 1.15, b.left - half * 1.15]
          let goal
          if (this.small || Math.max(right, b.left) < half * 1.6) {
            // No room beside it: take the emptier corner
            goal = b.left + b.right > this.w * 1.02 ? half * 1.2 : this.w - half * 1.2
          } else goal = right >= b.left ? spots[0] : spots[1]
          this.goal = clamp(goal, half * 1.1, this.w - half * 1.1)
          this.stood = t
        }
        const px = this.x < b.left ? b.left + 18 : this.x > b.right ? b.right - 18 : lerp(b.left, b.right, 0.5)
        point = { x: px, y: clamp((top + bottom) / 2, top + 20, bottom), wide: b }
      }
    }

    // Walking
    const gap = this.goal - this.x
    const top = this.tall * (this.calm ? 3 : 1.05)
    const want = Math.sign(gap) * Math.min(top, Math.abs(gap) * 3.2)
    this.pace += (want - this.pace) * Math.min(1, dt * 7)
    if (Math.abs(gap) < 3 && Math.abs(this.pace) < 14) this.pace = 0
    this.x += this.pace * dt
    const going = clamp(Math.abs(this.pace) / (this.tall * 0.5), 0, 1)
    this.going = going
    this.stride += (Math.abs(this.pace) * dt * Math.PI) / (this.tall * 0.29)

    // Which way to face, and what to look at
    let look = { x: this.x, y: this.h - this.floor - this.tall * 0.86, ahead: 1 } // you
    const side = point ? Math.sign(point.x - this.x) || 1 : 0
    const pointing = point && going < 0.35 && t - this.pointed < 7 && this.mood !== 'listening' && this.mood !== 'thinking' && !this.entrance
    const glance = pointing && (t - this.pointed) % 3.6 < 1.7
    if (glance) look = { ...point, ahead: 0.45 }
    else if (!talking && this.cursor && t - this.cursor.at < 3) look = { ...this.cursor, ahead: 0.8 }

    this.yaw.to = going > 0.12 ? Math.sign(this.pace) * lerp(0.2, 1.15, going) : pointing ? side * 0.3 : this.mood === 'listening' ? 0 : Math.sin(t * 0.23) * 0.1
    const headY = this.h - this.floor - this.tall * 0.84
    const turn = Math.atan2(look.x - this.x, this.tall * 1.5 * look.ahead)
    const lift = Math.atan2(headY - look.y, this.tall * 1.9 * look.ahead)
    this.headYaw.to = clamp(turn - this.yaw.v * 0.85, -0.85, 0.85)
    this.headPitch.to = clamp(-lift, -0.38, 0.32)
    this.look[0].to = clamp(turn * 0.45 + (this.headYaw.to - this.headYaw.v) * 0.7, -0.42, 0.42)
    this.look[1].to = clamp(-lift * 0.4, -0.25, 0.22)

    // Hands
    let hands = ['rest', 'rest']
    if (this.entrance && this.entrance.t < 0.95) hands = ['fly', 'fly']
    else if (this.hello > 0) {
      this.hello -= dt
      hands = ['wave', 'rest']
    } else if (this.mood === 'listening') hands = t - this.moodAt < 1.5 ? ['rest', 'ear'] : ['rest', 'pocket']
    else if (this.mood === 'thinking') hands = ['chin', 'rest']
    else if (talking && going < 0.4) {
      if (t > this.nextBeat) {
        this.nextBeat = t + 1.1 + Math.random() * 1.5
        this.pair = Math.random() < 0.2 ? ['rest', 'rest'] : pick(TALK)
        this.nod.speed += 1.6
        this.brows.to = Math.random() < 0.45 ? 1 : 0
        this.tilt.to = (Math.random() - 0.5) * 0.16
      }
      hands = this.pair
    } else if (going < 0.2 && !talking) hands = ['rest', 'pocket']

    this.aim('R', hands[0], going)
    this.aim('L', hands[1], going)
    if (pointing) this.pointAt(side > 0 ? 'L' : 'R', point)

    // Posture
    const listening = this.mood === 'listening'
    this.lean.to = listening ? 0.13 : going * 0.1 + (talking ? 0.03 : 0)
    if (listening) this.tilt.to = 0.14
    else if (this.mood === 'thinking') this.tilt.to = -0.12
    else if (!talking) this.tilt.to = 0
    if (listening && Math.random() < dt * 0.55) this.nod.speed += 2.6
    if (!talking) this.brows.to = listening ? 0.7 : this.mood === 'thinking' ? 0.9 : 0
    if (this.mood === 'thinking') { this.look[0].to = 0.3; this.look[1].to = -0.24 }
    this.smile.to = this.hello > 0 ? 1 : this.mood === 'thinking' ? 0.1 : talking ? 0.45 : listening ? 0.55 : 0.5
    if (t > this.nextShift) {
      this.nextShift = t + 2.5 + Math.random() * 4
      this.sway.to = (this.sway.to > 0 ? -1 : 1) * (0.4 + Math.random() * 0.6)
    }
    if (going > 0.2) this.sway.to = 0

    // Mouth
    const said = this.words && this.words.current
    const m = talking && said ? mouthAt(said, performance.now()) : { open: 0, round: 0 }
    this.open.to = m.open
    this.round.to = m.round
    if (m.open > 0.75) this.nod.speed += dt * 3

    // Blinking, more often while he talks, sometimes twice
    if (t > this.nextBlink) {
      this.blink = 1e-3
      this.nextBlink = t + (Math.random() < 0.15 ? 0.32 : (talking ? 1.4 : 2.2) + Math.random() * 3)
    }
    if (this.blink) { this.blink += dt / 0.19; if (this.blink >= 1) this.blink = 0 }

    for (const s of [this.yaw, this.lean, this.tilt, this.nod, this.headYaw, this.headPitch, this.sway, this.brows, this.smile, this.squash, this.open, this.round, ...this.look]) s.step(dt)
    for (const arm of [this.arms.L, this.arms.R]) {
      arm.hand.step(dt)
      arm.palm.step(dt)
      arm.fingers.forEach((f) => f.step(dt))
      arm.thumb.step(dt)
    }

    if (this.entrance) {
      this.entrance.t += dt / (this.calm ? 0.35 : 1.15)
      if (this.entrance.t >= 1) {
        this.entrance = null
        this.squash.speed -= 5
        this.hello = 1.9
        if (this.landed) this.landed()
      }
    }
    if (this.exit) {
      this.exit.t += dt / (this.calm ? 0.3 : 0.7)
      if (this.exit.t >= 1 && this.left) { this.left(); this.left = null }
    }
  }

  aim(k, name, going) {
    const arm = this.arms[k]
    const s = k === 'L' ? 1 : -1
    const p = HANDS[name]
    let [x, y, z] = p.at
    if (name === 'rest' && going > 0.05) {
      // Arms swing against the legs
      const swing = Math.sin(this.stride + (k === 'L' ? Math.PI : 0)) * going
      x -= 0.03 * going
      y += (0.05 + Math.abs(swing) * 0.05) * going
      z += swing * 0.24
    } else {
      const d = this.time + arm.drift
      const live = name === 'rest' || name === 'pocket' ? 0.006 : 0.017
      x += Math.sin(d * 1.7) * live
      y += Math.sin(d * 2.3) * live + (name === 'rest' ? 0 : this.open.v * 0.022)
      if (name === 'wave') x += Math.sin(this.time * 13) * 0.1
    }
    arm.hand.aim(x * s, y, z)
    arm.palm.aim(p.palm[0] * s, p.palm[1], p.palm[2])
    arm.fingers[0].to = p.curl[0]
    arm.fingers[1].to = p.curl[1]
    arm.thumb.to = p.curl[1] * 0.7
  }

  /** Reaches an arm out along the line from his shoulder to a spot on the page. */
  pointAt(k, { x, y }) {
    const arm = this.arms[k]
    const s = k === 'L' ? 1 : -1
    const shoulder = arm.a.getWorldPosition(a1)
    const to = this.place(x, y).sub(shoulder)
    to.z = Math.max(0.12, Math.hypot(to.x, to.y) * 0.22)
    to.normalize()
    // From the page's directions into his chest's
    to.applyQuaternion(this.j.chest.getWorldQuaternion(q1).invert())
    // Out to the side, never across his own face
    if (to.x * s < 0.5) to.setX(0.5 * s).normalize()
    const tap = Math.max(0, Math.sin((this.time - this.pointed) * 5.2)) * 0.03 * (this.time - this.pointed < 1.9)
    const reach = (arm.len1 + arm.len2) * 0.95 + tap - 0.02
    arm.hand.aim(to.x * reach, to.y * reach, to.z * reach)
    arm.palm.aim(-0.3 * s, -0.5, 0.85)
    arm.fingers[0].to = 0
    arm.fingers[1].to = 0.95
    arm.thumb.to = 0.7
  }

  /* ---------- Posing ---------- */

  /** Bends a two-part limb so its end reaches `to`, given from its root. */
  bend(limb, to, pole) {
    const { a, b, len1, len2, dir1, dir2 } = limb
    const d = clamp(to.length(), 0.08, (len1 + len2) * 0.998)
    const dir = a1.copy(to).normalize()
    const along = (len1 * len1 - len2 * len2 + d * d) / (2 * d)
    const off = Math.sqrt(Math.max(0, len1 * len1 - along * along))
    const out = a2.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize()
    const mid = a3.copy(dir).multiplyScalar(along).addScaledVector(out, off)
    const end = dir.multiplyScalar(d).sub(mid).normalize()
    a.quaternion.setFromUnitVectors(dir1, mid.normalize())
    end.applyQuaternion(q1.copy(a.quaternion).invert())
    b.quaternion.setFromUnitVectors(dir2, end)
  }

  pose() {
    const { j, home, body } = this
    const t = this.time
    const g = this.going || 0
    const breath = Math.sin(t * 1.9)
    const sway = this.sway.v * (1 - g)
    const bob = Math.abs(Math.sin(this.stride)) * 0.035 * g

    // The whole of him: place, size, and the jump in or out
    const floor = this.place(this.x, this.h - this.floor)
    body.position.copy(floor)
    let grow = 1
    let air = 0
    let spin = 0
    if (this.entrance) {
      const k = clamp(this.entrance.t, 0, 1)
      const out = ease(Math.min(1, k * 1.25))
      const near = this.far * 0.34 * Math.sin(Math.PI * clamp((k - 0.18) / 0.82, 0, 1)) // looms past the glass
      const from = this.entrance.from
      body.position.set(lerp(from.x, floor.x, out), lerp(from.y - 1.2, floor.y, out) + Math.sin(Math.PI * k) * 0.55, lerp(from.z, 0, out) + near)
      grow = lerp(0.35, 1, ease(Math.min(1, k * 1.6)))
      air = Math.sin(Math.PI * k)
      spin = this.calm ? 0 : (1 - ease(Math.min(1, k * 1.15))) * -Math.PI * 2
    }
    if (this.exit) {
      const k = clamp(this.exit.t, 0, 1)
      const hop = Math.sin(Math.PI * Math.min(1, k * 1.7)) * 0.4
      body.position.y += hop - ease(clamp((k - 0.3) / 0.7, 0, 1)) * 1.4
      body.position.z -= ease(clamp((k - 0.25) / 0.75, 0, 1)) * this.far * 0.8
      grow = 1 - ease(clamp((k - 0.3) / 0.7, 0, 1)) * 0.96
      spin = ease(k) * Math.PI * 1.5
      air = k
    }
    const sq = clamp(this.squash.v, -0.2, 0.2)
    body.scale.set(grow * (1 - sq * 0.5), grow * (1 + sq), grow * (1 - sq * 0.5))
    body.rotation.y = this.yaw.v + spin
    this.shadow.position.set(body.position.x, floor.y + 0.012, body.position.z - 0.05)
    this.shadow.rotation.x = -0.35
    this.shadow.material.uniforms.k.value = 1 - air

    // Trunk
    j.hips.position.set(sway * 0.035, home.hips.y - 0.022 - bob + breath * 0.002 - air * 0.02, 0)
    j.hips.rotation.set(0, Math.sin(this.stride) * 0.12 * g, -sway * 0.045)
    j.spine.rotation.set(this.lean.v * 0.5 + breath * 0.006, -Math.sin(this.stride) * 0.1 * g, sway * 0.05)
    j.chest.rotation.set(this.lean.v * 0.5 - breath * 0.012, -Math.sin(this.stride) * 0.1 * g + this.headYaw.v * 0.12, sway * 0.03 + this.tilt.v * 0.15)
    const s = 1 + breath * 0.004
    j.chest.scale.set(s, 1, s)

    // Head
    const nod = this.nod.v * 0.1
    j.neck.rotation.set((this.headPitch.v + nod) * 0.35 - this.lean.v * 0.4, this.headYaw.v * 0.35, this.tilt.v * 0.35)
    j.head.rotation.set((this.headPitch.v + nod) * 0.65 - this.lean.v * 0.3 + Math.sin(t * 0.9) * 0.012, this.headYaw.v * 0.65 + Math.sin(t * 0.61) * 0.02, this.tilt.v * 0.65)
    const jaw = this.open.v
    for (const m of this.faces) {
      const d = m.morphTargetDictionary
      const w = m.morphTargetInfluences
      w[d.open] = clamp(jaw, 0, 1.05)
      if ('smile' in d) w[d.smile] = this.smile.v * (1 - this.round.v * 0.7)
      if ('round' in d) w[d.round] = clamp(this.round.v, 0, 1.1)
    }

    // Eyes and lids: the lid follows the eye, and squeezes with a smile
    const b = this.blink ? Math.sin(Math.PI * this.blink) ** 0.7 : 0
    for (const k of ['L', 'R']) {
      j[`eye${k}`].rotation.set(this.look[1].v, this.look[0].v, 0)
      j[`lidTop${k}`].rotation.x = lerp(-0.36 + this.look[1].v * 0.55 - this.brows.v * 0.1, 0.3, b)
      j[`lidLow${k}`].rotation.set(lerp(0.66 - this.smile.v * 0.16, 0.42, b), 0, Math.PI)
      j[`brow${k}`].position.y = home[`brow${k}`].y + this.brows.v * 0.024 + b * -0.004
    }

    // Arms: hand targets are given from the shoulder, in the chest's directions
    for (const k of ['L', 'R']) {
      const side = k === 'L' ? 1 : -1
      const arm = this.arms[k]
      this.bend(arm, arm.hand.v, V(side * 0.55, -0.55, -0.62))
      // Turn the hand so the palm faces where the pose says
      const d = a1.copy(arm.dir2).applyQuaternion(q1.copy(arm.a.quaternion).multiply(arm.b.quaternion))
      const n = a2.copy(arm.palm.v).addScaledVector(d, -arm.palm.v.dot(d)).normalize()
      m1.makeBasis(a3.crossVectors(d, n), d, n).multiply(arm.frame)
      arm.c.quaternion.copy(q1.invert()).multiply(q2.setFromRotationMatrix(m1))
      const [index, others] = arm.fingers
      ;['index', 'middle', 'ring', 'little'].forEach((name, i) => {
        const c = i ? others.v * (1 + i * 0.06) : index.v
        j[`${name}1${k}`].quaternion.setFromAxisAngle(arm.curlAxis, -c * 1.35)
        j[`${name}2${k}`].quaternion.setFromAxisAngle(arm.curlAxis, -c * 1.75)
      })
      j[`thumb1${k}`].quaternion.setFromAxisAngle(arm.dir2, side * arm.thumb.v * 0.9)
      j[`thumb2${k}`].quaternion.setFromAxisAngle(arm.curlAxis, -arm.thumb.v * 0.8)
    }

    // Legs: feet stay planted while the hips move, or step out a stride
    q2.setFromEuler(j.hips.rotation).invert()
    for (const k of ['L', 'R']) {
      const side = k === 'L' ? 1 : -1
      const leg = this.legs[k]
      const phase = this.stride + (k === 'L' ? 0 : Math.PI)
      const lift = Math.max(0, Math.cos(phase)) * g
      const foot = V(side * lerp(0.165, 0.11, g), 0.12 + lift * 0.13 + air * 0.16 * (k === 'L' ? 1 : 0.35), Math.sin(phase) * 0.23 * g - air * 0.12 * (k === 'L' ? 1 : -0.6) + side * 0.015)
      foot.sub(j.hips.position)
      foot.applyQuaternion(q2).sub(leg.a.position)
      this.bend(leg, foot, V(side * 0.12, 0, 1))
      // Keep the sole level, bar the push off and the heel strike
      const pitch = (Math.sin(phase) * -0.28 + lift * 0.35) * g + air * 0.5
      leg.c.quaternion.copy(q1.setFromEuler(j.hips.rotation)).multiply(leg.a.quaternion).multiply(leg.b.quaternion).invert()
        .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, side * 0.17 * (1 - g), 0)))
    }
    body.updateMatrixWorld(true)
  }

  setMood(mood) {
    if (mood === this.mood) return
    this.mood = mood
    this.moodAt = this.time
    if (mood === 'listening') { this.hello = 0; this.nod.speed += 1.5 }
    if (mood === 'talking') this.nextBeat = 0
  }

  dispose() {
    this.gone = true
    if (this.left) this.left()
    window.removeEventListener('resize', this.resize)
    window.removeEventListener('pointermove', this.track)
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose() })
    if (this.undress) this.undress()
    this.renderer.dispose()
  }
}
