import { updateFire } from './wildfire.js'
import { understory } from './forest.js'
import { RoadReflection, reflectionLayer } from './reflections.js'
import { SunDepth } from './sun-depth.js'
import { RoadMaps } from './materials.js'
import { artwork } from './art.js'
import { roadside, scenery, burned, coastal, village } from './places.js'
import * as T from 'three'
import { random } from './road.js'
import { sky } from './light.js'
import { terrain, groundMaterial } from './surface.js'
import { Batch, objects, winter } from './objects.js'

const span = 48
export class World {
  constructor(u) {
    this.u = u
    this.scene = new T.Scene()
    const backdrop = sky(u, artwork('routes'))
    backdrop.layers.enable(reflectionLayer)
    this.scene.add(backdrop)
    this.reflections = new RoadReflection(u)
    this.silhouettes = new Map()
    this.maps = new RoadMaps(u)
    this.types = { ...objects(u), ...scenery(u) }
    this.sunDepth = new SunDepth(u, this.types)
    this.surface = groundMaterial(u)
    this.parts = new Map()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 768
    this.ctx = canvas.getContext('2d', { willReadFrequently: true })
    u.shadowTex.value = new T.CanvasTexture(canvas)
    this.shadowFrom = Infinity
  }
  clear() {
    this.sunDepth.valid = false
    for (const i of this.parts.keys()) this.remove(i)
    this.shadowFrom = Infinity
  }
  remove(i) {
    const g = this.parts.get(i)
    this.scene.remove(g)
    for (const m of g.children) {
      if (m.isInstancedMesh) m.dispose()
      else m.geometry.dispose()
    }
    g.road.obstacles.delete(i)
    this.parts.delete(i)
  }
  generate(i, r) {
    const start = i * span,
      rand = random(i * 37548271 + 13656 + 332 * r.id)
    const group = new T.Group()
    group.add(new T.Mesh(terrain(r, start, span), this.surface))
    group.road = r
    const obstacles = []
    r.obstacles.set(i, obstacles)
    const solid = (x, s, radius, material) => obstacles.push({ x, s, radius, material })
    const lamps = (group.lamps = [])
    if (r.id === 0) {
      // Two lit stretches and a dark break in each 384 m sector.
      for (let z = Math.ceil((start - 21) / 32); z * 32 + 21 < start + span; z++) {
        const phase = ((z % 12) + 12) % 12
        if (phase !== 4 && phase !== 9 && phase !== 10) lamps.push(21 + z * 32)
      }
    } else if (r.id !== 2 && i % 4 === 0) lamps.push(start + 21)
    group.sources = []
    group.fires = []
    for (const s of lamps) {
      const x = r.x(s) + 5.4
      solid(x, s, 0.11, 'metal')
      group.sources.push(new T.Vector3(x - 1.39, r.y(s, x) + 6.44, -s))
    }
    const b = {}
    for (const [name, args] of Object.entries(this.types)) b[name] = new Batch(...args)
    const shadows = (group.shadows = [])
    for (const station of lamps) winter(station - 21, r, b)
    if (r.id !== 2 && i % 7 === 2) roadside(start, r, b, solid, shadows)

    if (r.id === 3)
      for (let s = start; s < start + 48; s += 0.42) solid(r.x(s) - r.width - 0.31, s, 0.065, 'rail')
    if (r.id === 3) coastal(start, r, b)
    for (const side of [-1, 1]) {
      const variation = random(start * 71 + side * 233 + 415)
      understory(start, r, b, side)
      if (r.id === 1) burned(start, r, b, rand, side, group.fires)
      if (r.id === 2) village(start, r, b, rand, side, shadows, solid)
      const total = r.profile.count
      for (let j = 0; j < total; j++) {
        const s = start + rand() * span
        let d = 1.86 + rand() ** 1.32 * 32
        if (r.id === 3 && side === -1) {
          if (j > 1) continue
          d = 1.25
        }
        if (r.id === 2 && d < 15 && Math.abs(i + (side === 1 ? 0 : 3)) % 6 < 3) d += 15
        if (r.id === 0) d += 1.38 + (side < 0 && i % 11 === 5 ? 18 : 0)
        if (side > 0 && i % 7 === 2 && r.id !== 2 && Math.abs(s - start - 24) < 10 && d < 12) d += 12
        if (r.id === 4 && i % 6 === 3) d += 8
        const x = r.x(s) + side * (r.width + d)
        const h = r.profile.height + rand() * r.profile.range
        const pine = r.id === 1 && j % 3 === 1
        const cypress = r.id === 3 && side > 0 && j % 3 === 1
        const w = h * (cypress ? 0.135 : pine ? 0.34 : r.profile.crown) * (0.74 + rand() * 0.45)
        const y = r.y(s, x) - 0.22
        solid(x, s, h * 0.013, 'wood')
        const shade = 0.64 + rand() * 0.36
        if (r.id === 1 && d < 10 && !pine) {
          const tree = j % 2 ? b.snag : b.broken
          const tall = j % 5 === 0 ? h * 0.46 : h
          tree.add(x, y, -s, h, tall, h, 0x221b36, rand() * 6.28, 0, (shade - 0.81) * 0.44)
          shadows.push([x, s, tall, 0.8])
          continue
        }
        if (r.id === 0 && d < 13 && j % 6 === 2) {
          b.broken.add(x, y, -s, h * 1.08, h * 0.76, h * 1.08, 0xd6d3ca, rand() * 6, 0, (shade - 0.78) * 0.38)
          shadows.push([x, s, h * 0.76, 0.51])
          continue
        }
        if (d < 12 && r.id !== 3) {
          b.branches.add(
            x,
            y,
            -s,
            h * 0.61,
            h * (r.id === 4 ? 0.77 : 0.69),
            h * 0.61,
            0x432921,
            variation() * 6,
          )
          b.trunk.add(x, y + h * 0.157, -s, h * 0.027, h * 0.36, h * 0.027, 0x38291e)
        }
        if (d < 17 && (r.id !== 1 || pine) && (r.id !== 3 || cypress)) {
          const tropical = r.id === 4 && j % 7 !== 0
          const color = tropical
            ? new T.Color(shade, 1, j % 2 ? 0.01 : 0.12)
            : new T.Color(
                shade,
                shade * (r.id === 2 ? 0.55 + 0.45 * variation() : 1),
                pine || cypress ? 0.05 : shade,
              )
          const shell = tropical ? b.broadleaf : b.crown
          shell.add(x, y + h * 0.5, -s, w * (0.96 + 0.22 * variation()), h, w, color, variation() * Math.PI)
        }
        if (r.id === 4 && j % 7 !== 0) {
          b.canopy.add(
            x,
            y + h * 0.48,
            -s,
            w,
            h,
            1,
            new T.Color(shade, 1, j % 2 ? 0.01 : 0.12),
            rand() < 0.5 ? 0 : Math.PI,
          )
          shadows.push([x, s, h, w])
          continue
        }
        b.tree.add(
          x,
          y + h / 2,
          -s,
          w,
          h,
          1,
          new T.Color(shade, shade * (r.id === 2 ? 0.55 + rand() * 0.45 : 1), pine || cypress ? 0.05 : shade),
          rand() > 0.5 ? 0 : Math.PI,
        )
        shadows.push([x, s, h, w])
      }
      for (let j = 0; j < (r.id === 2 ? 0 : r.id === 3 ? 15 : 36); j++) {
        const s = start + rand() * span
        const x = r.x(s) + side * (r.width + 1.23 + rand() ** 2 * 9)
        const k = 0.3 + rand() ** 2 * (r.id === 3 ? 1.6 : r.id === 1 ? 1.35 : 2.6)
        if (k > 1 && r.id !== 0) solid(x, s, 0.41 * k, 'rock')
        // Snowbanks use the continuous terrain profile instead of faceted boulders.
        if (r.id === 0) {
          rand()
          continue
        }
        b.rock.add(
          x,
          r.y(s, x) - 0.21,
          -s,
          k,
          k * (r.id === 4 ? 0.68 : 0.91),
          k * 1.06,
          [0xdce9f7, 0x231e21, 0x69612d, 0x796142, 0x405230][r.id],
          rand() * 3,
        )
      }
      if (r.id === 4 || r.id === 0) {
        const seed = random(8371 * i + side * 5363)
        for (let j = 0; j < (r.id === 4 ? 81 : 17); j++) {
          const s = start + 48 * seed(),
            x = r.x(s) + side * (r.width + 1.13 + seed() ** 2 * 7)
          const h = r.id === 4 ? 0.63 + seed() ** 2 * 3.8 : 1.05 + seed() ** 2 * 3.42
          const y = r.y(s, x) + h * (r.id === 4 ? 0.36 : 0.41)
          if (r.id === 4)
            b.canopy.add(
              x,
              y,
              -s,
              h * (0.54 + seed() * 0.33),
              h,
              1,
              new T.Color(0.26 + seed() * 0.54, 1, j % 4 ? 0.8 : 0.31),
              seed() < 0.5 ? 0 : Math.PI,
            )
          else b.tree.add(x, y, -s, h * 0.58, h, 1, 0xcbdaee, seed() < 0.5 ? 0 : Math.PI)
        }
      }
      if (r.id >= 1 && r.id !== 4) {
        const rng = random((i * 33 + side) * 735859),
          autumn = r.id === 2
        for (let j = 0; j < (autumn ? 114 : r.id === 1 ? 62 : side > 0 ? 34 : 5); j++) {
          const s = start + rng() * span
          const d = autumn
            ? rng() ** 2 * 5 + 0.42
            : r.id === 1
              ? 0.91 + rng() * 6
              : side > 0
                ? rng() ** 2 * 16 + 1.4
                : 1.55
          const x = r.x(s) + side * (r.width + d)
          const h = autumn ? 0.29 + rng() * 0.49 : r.id === 1 ? 0.4 + rng() * 0.98 : 0.84 + rng() * 1.85
          // Sink the root skirt into the downhill side of the coastal bank.
          const ground = r.y(s, x)
          const skirt = r.id === 3 ? Math.min(h * 0.43, Math.abs(ground - r.y(s, x - side * h * 0.65))) : 0
          const y = ground + h * (autumn ? 0.27 : 0.115) - skirt * 0.5
          b.foliage.add(
            x,
            y,
            -s,
            h * (autumn ? 1.52 : 1.32),
            h + skirt,
            1,
            rng() > 0.5 ? 0xffeed9 : 0xcebc9a,
            rng() > 0.5 ? 0 : Math.PI,
          )
        }
      }
      if (r.id !== 2 && r.id !== 4 && !(r.id === 3 && side === -1))
        for (let m = 0; m < span; m += 12) {
          const s = start + m,
            x = r.x(s) + side * (r.width + 0.37),
            y = r.y(s, x)
          solid(x, s, 0.056, 'post')
          b.post.add(
            x,
            y + 0.25,
            -s,
            0.133,
            1.32,
            0.133,
            side === 1 ? 0xff5420 : 0xffe385,
            -Math.atan(r.slope(s)),
          )
        }
    }
    for (const [kind, batch] of Object.entries(b)) {
      const m = batch.mesh()
      if (m) {
        m.userData.near = ['crown', 'broadleaf', 'branches'].includes(kind)
        m.layers.enable(reflectionLayer)
        if (!m.material.transparent && kind !== 'foliage') m.layers.enable(1)
        group.add(m)
      }
    }
    this.scene.add(group)
    this.parts.set(i, group)
  }
  silhouette(id) {
    if (this.silhouettes.has(id)) return this.silhouettes.get(id)
    const material = this.types[id === 4 ? 'canopy' : 'tree'][1]
    const atlas = material.uniforms[id === 4 ? 'plants' : 'atlas'].value.image
    if (!atlas?.width) return
    const [x, w] = [
      [5, 402],
      [421, 294],
      [722, 454],
      [1178, 354],
      [1, 440],
    ][id]
    const mask = document.createElement('canvas')
    mask.width = 94
    mask.height = 188
    const ctx = mask.getContext('2d')
    ctx.drawImage(atlas, x, 0, w, atlas.height, 0, 0, 94, 188)
    ctx.globalCompositeOperation = 'source-in'
    ctx.fillStyle = '#121a28b4'
    ctx.fillRect(0, 0, 94, 188)
    this.silhouettes.set(id, mask)
    return mask
  }
  shadows(car) {
    const { ctx: c, u } = this,
      sun = u.sun.value
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.fillStyle = 'white'
    c.fillRect(0, 0, 768, 768)
    const silhouette = u.quality.value > 1 ? this.silhouette(car.road.id) : null
    this.shadowFrom = silhouette || u.quality.value < 2 ? car.s : Infinity
    u.shadowAt.value.set(car.x, car.s + 25)
    c.scale(4.8, 4.8)
    c.translate(80 - car.x, 55 - car.s)
    const sx = -sun.x / (sun.y + 0.24),
      sy = sun.z / (sun.y + 0.24)
    for (const g of this.parts.values())
      for (const [x, s, h, w] of g.shadows) {
        if (Math.abs(s - car.s - 35) > 135) continue
        c.fillStyle = '#252535ad'
        c.beginPath()
        c.ellipse(x, s, w * 0.32, w * 0.43, 0, 0, Math.PI * 2)
        c.fill()
        c.save()
        c.translate(x, s)
        c.rotate(Math.atan2(sy, sx))
        const len = h * Math.hypot(sx, sy)
        if (silhouette && w > 1.5 && h > 6) {
          c.rotate(Math.PI * 0.5)
          c.drawImage(silhouette, -w * 0.54, -len, w * 1.08, len)
          c.restore()
          continue
        }
        c.fillStyle = '#10172782'
        c.beginPath()
        c.ellipse(len * 0.59, 0, len * 0.41, w * 0.34, 0, 0, Math.PI * 2)
        c.fill()
        c.fillRect(0, -0.17, len * 0.8, 0.34)
        c.restore()
      }
    // Keep a CPU copy only when the shadow atlas changes, never read back the GPU.
    this.shadowPixels = c.getImageData(0, 0, 768, 768).data
    u.shadowTex.value.needsUpdate = true
  }
  update(car, quality) {
    this.maps.use(car.road.id)
    const n = Math.floor(car.s / span)
    const range = [4, 6, 8, 9][quality]
    this.u.rangeLimit.value = [174, 257, 342, 390][quality]
    const ahead = Math.cos(car.yaw) < -0.3 ? 4 : range
    const behind = Math.cos(car.yaw) < 0.3 ? range : 4
    for (const i of this.parts.keys()) if (i < n - behind || i > n + ahead) this.remove(i)
    for (let i = n - behind; i <= n + ahead; i++) if (!this.parts.has(i)) this.generate(i, car.road)
    for (const [i, part] of this.parts)
      for (const item of part.children) {
        if (item.userData.near)
          item.visible = quality >= 2 && Math.abs((i + 0.5) * span - car.s) < (quality === 3 ? 102 : 83)
      }
    const lamps = this.u.street.value
    let count = 0,
      warmth = 0
    for (let k = n - 2; k <= n + 2; k++)
      for (const lamp of this.parts.get(k).sources) {
        const delta = lamp.z + car.s
        if (Math.abs(delta) > 66 || count >= lamps.length) continue
        lamps[count++].copy(lamp)
        warmth += Math.exp(-0.019 * (delta * delta + (lamp.x - car.x) ** 2))
      }
    while (count < lamps.length) lamps[count++].set(0, -1000, 0)
    this.u.lampWarmth.value = warmth
    if (car.road.id === 1) updateFire(this.u, this.parts, car.s)
    else this.u.fireWarmth.value = 0
    if (Math.abs(car.s - this.shadowFrom) > 28 || Math.abs(car.x - this.u.shadowAt.value.x) > 54)
      this.shadows(car)
    const x = Math.floor(384 + 4.8 * (car.x - this.u.shadowAt.value.x))
    const y = Math.floor(384 + 4.8 * (car.s - this.u.shadowAt.value.y))
    this.u.shade.value = 1 - this.shadowPixels[(y * 768 + x) * 4] / 255
  }
}
