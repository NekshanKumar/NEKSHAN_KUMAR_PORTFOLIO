import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

/* A small repeating bump, so cloth and hair aren't as smooth as plastic. */
const weave = (draw, repeat) => {
  const size = 64
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      const v = Math.max(0, Math.min(255, draw(x, y, size) * 255))
      data.set([v, v, v, 255], (y * size + x) * 4)
    }
  const t = new THREE.DataTexture(data, size, size)
  t.wrapS = THREE.RepeatWrapping
  t.wrapT = THREE.RepeatWrapping
  t.magFilter = THREE.LinearFilter
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.repeat.set(repeat, repeat)
  t.needsUpdate = true
  return t
}
const twill = (x, y) => 0.5 + 0.5 * Math.sin(((x + y) / 8) * Math.PI * 2) * (0.7 + 0.3 * Math.sin((y / 4) * Math.PI * 2))
const rib = (x) => 0.5 + 0.5 * Math.sin((x / 8) * Math.PI * 2)

/* The sculpt has no texture coordinates; projecting from the front or the side
 * is plenty for a fine weave. */
const project = (mesh) => {
  const g = mesh.geometry
  if (g.attributes.uv) return
  const { position: p, normal: n } = g.attributes
  const k = 1 / 9000
  const uv = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i += 1) {
    const fromSide = Math.abs(n.getX(i)) > Math.abs(n.getZ(i))
    uv[i * 2] = (fromSide ? p.getZ(i) : p.getX(i)) * k
    uv[i * 2 + 1] = p.getY(i) * k
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
}

/** Light glancing off the edge of skin comes through red, not grey. */
const softSkin = (material) => {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float edge = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 2.6);
       outgoingLight += diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * edge * 0.35;
       // No light reaches the inside of the mouth
       outgoingLight *= mix(0.3, 1.0, smoothstep(0.03, 0.16, diffuseColor.g));
       #include <opaque_fragment>`
    )
  }
  return material
}

const make = {
  skin: () => softSkin(new THREE.MeshPhysicalMaterial({ roughness: 0.56, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ff9d7a') })),
  hair: () => new THREE.MeshPhysicalMaterial({ roughness: 0.78, specularIntensity: 0.55, sheen: 0.45, sheenRoughness: 0.4, sheenColor: new THREE.Color('#5d4336') }),
  blazer: () => new THREE.MeshPhysicalMaterial({ roughness: 0.86, bumpMap: weave(twill, 16), bumpScale: 0.45, sheen: 0.22, sheenRoughness: 0.55, sheenColor: new THREE.Color('#aab0bd') }),
  knit: () => new THREE.MeshPhysicalMaterial({ roughness: 0.92, bumpMap: weave(rib, 10), bumpScale: 0.8, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color('#4a4b55') }),
  cloth: () => new THREE.MeshPhysicalMaterial({ roughness: 0.9, bumpMap: weave(twill, 20), bumpScale: 0.35, sheen: 0.5, sheenRoughness: 0.5, sheenColor: new THREE.Color('#5c606c') }),
  shoe: () => new THREE.MeshPhysicalMaterial({ roughness: 0.48, clearcoat: 0.15 }),
  rubber: () => new THREE.MeshPhysicalMaterial({ roughness: 0.6 }),
  button: () => new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.6 }),
  teeth: () => new THREE.MeshPhysicalMaterial({ roughness: 0.22 }),
  wet: () => new THREE.MeshPhysicalMaterial({ roughness: 0.35 }),
  eye: () => new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.03 }),
  metal: () => new THREE.MeshPhysicalMaterial({ roughness: 0.28, metalness: 0.85 }),
  lens: () => new THREE.MeshPhysicalMaterial({ roughness: 0.03, transparent: true, opacity: 0.1, depthWrite: false, specularIntensity: 1 }),
}

/** Gives the sculpt its materials, and the scene its lights. */
export const dress = (model, renderer, scene) => {
  const made = {}
  model.traverse((o) => {
    if (!o.isMesh) return
    const name = o.material.name
    if (!made[name]) {
      made[name] = (make[name] || make.cloth)()
      made[name].name = name
      made[name].vertexColors = name !== 'lens'
    }
    if (made[name].bumpMap) project(o)
    if (name.startsWith('lid')) made[name].side = THREE.DoubleSide
    o.material = made[name]
    o.frustumCulled = false // animated well outside its resting bounds
  })

  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = pmrem.fromScene(new RoomEnvironment(), 0.04)
  pmrem.dispose()
  scene.environment = room.texture
  scene.environmentIntensity = 0.38

  const key = new THREE.DirectionalLight('#fff1e4', 2.1)
  key.position.set(-2.2, 3.4, 4)
  const fill = new THREE.DirectionalLight('#b9c8ff', 0.55)
  fill.position.set(4, 0.5, 3)
  // Two rims lift him off a black page; the red one is the site's own cherry.
  const rim = new THREE.DirectionalLight('#dfe6ff', 3.2)
  rim.position.set(-3, 3, -5)
  const cherry = new THREE.DirectionalLight('#ff2a48', 2.3)
  cherry.position.set(3, 1.2, -5)
  scene.add(key, fill, rim, cherry)

  return () => {
    room.dispose()
    Object.values(made).forEach((m) => { if (m.bumpMap) m.bumpMap.dispose(); m.dispose() })
  }
}
