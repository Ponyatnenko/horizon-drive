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
    this.scene.add(sky(u, artwork('routes')))
    this.types = { ...objects(u), ...scenery(u) }
    this.surface = groundMaterial(u)
    this.parts = new Map()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 768
    this.ctx = canvas.getContext('2d', { willReadFrequently: true })
    u.shadowTex.value = new T.CanvasTexture(canvas)
    this.shadowFrom = Infinity
  }
  clear() {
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
    const lit = r.id === 0 || (r.id !== 2 && i % 4 === 0)
    if (lit) {
      for (const station of r.id === 0 ? [start + 21, start + 45] : [start + 21]) {
        solid(r.x(station) + 5.4, station, 0.11, 'metal')
      }
    }
    const b = {}
    for (const [name, args] of Object.entries(this.types)) b[name] = new Batch(...args)
    const shadows = (group.shadows = [])
    if (lit) winter(start, r, b)
    if (r.id !== 2 && i % 7 === 2) roadside(start, r, b, solid, shadows)
    if (r.id === 0) winter(start + 24, r, b)
    if (r.id === 3)
      for (let s = start; s < start + 48; s += 0.42) solid(r.x(s) - r.width - 0.31, s, 0.065, 'rail')
    if (r.id === 3) coastal(start, r, b)
    for (const side of [-1, 1]) {
      if (r.id === 1) burned(start, r, b, rand, side)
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
        const w = h * (pine ? 0.34 : r.profile.crown) * (0.74 + rand() * 0.45)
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
        if (d < 12 && r.id !== 3) {
          b.trunk.add(x, y + h * 0.157, -s, h * 0.027, h * 0.36, h * 0.027, r.id === 2 ? 0xc3b8a5 : 0x38291e)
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
          new T.Color(shade, shade * (r.id === 2 ? 0.55 + rand() * 0.45 : 1), pine ? 0.05 : shade),
          rand() > 0.5 ? 0 : Math.PI,
        )
        shadows.push([x, s, h, w])
      }
      for (let j = 0; j < (r.id === 2 ? 0 : r.id === 3 ? 15 : 36); j++) {
        const s = start + rand() * span
        const x = r.x(s) + side * (r.width + 1.23 + rand() ** 2 * 9)
        const k = 0.3 + rand() ** 2 * (r.id === 3 ? 1.6 : r.id === 1 ? 1.35 : 2.6)
        if (k > 1 && r.id !== 0) solid(x, s, 0.41 * k, 'rock')
        b.rock.add(
          x,
          r.y(s, x) - (r.id === 0 ? 0.33 : 0.21),
          -s,
          k,
          k * (r.id === 0 ? 0.37 : 0.91),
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
          const h = (r.id === 4 ? 0.6 : 1.05) + seed() ** 2 * 3.42
          const y = r.y(s, x) + h * 0.41
          if (r.id === 4)
            b.canopy.add(
              x,
              y,
              -s,
              h * (0.68 + seed() * 0.46),
              h,
              1,
              new T.Color(0.47 + seed() * 0.48, 1, j % 4 ? 0.8 : 0.31),
              seed() < 0.5 ? 0 : Math.PI,
            )
          else b.tree.add(x, y, -s, h * 0.58, h, 1, 0xcbdaee, seed() < 0.5 ? 0 : Math.PI)
        }
      }
      if (r.id >= 1) {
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
          const y = r.y(s, x) + h * (autumn ? 0.27 : 0.115)
          b.foliage.add(
            x,
            y,
            -s,
            h * (autumn ? 1.52 : 1.32),
            h,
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
    for (const batch of Object.values(b)) {
      const m = batch.mesh()
      if (m) group.add(m)
    }
    this.scene.add(group)
    this.parts.set(i, group)
  }
  shadows(car) {
    const { ctx: c, u } = this,
      sun = u.sun.value
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.fillStyle = 'white'
    c.fillRect(0, 0, 768, 768)
    this.shadowFrom = car.s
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
    const n = Math.floor(car.s / span)
    const range = [4, 6, 8, 9][quality]
    const ahead = Math.cos(car.yaw) < -0.3 ? 4 : range
    const behind = Math.cos(car.yaw) < 0.3 ? range : 4
    for (const i of this.parts.keys()) if (i < n - behind || i > n + ahead) this.remove(i)
    for (let i = n - behind; i <= n + ahead; i++) if (!this.parts.has(i)) this.generate(i, car.road)
    if (Math.abs(car.s - this.shadowFrom) > 28 || Math.abs(car.x - this.u.shadowAt.value.x) > 54)
      this.shadows(car)
    const x = Math.floor(384 + 4.8 * (car.x - this.u.shadowAt.value.x))
    const y = Math.floor(384 + 4.8 * (car.s - this.u.shadowAt.value.y))
    this.u.shade.value = 1 - this.shadowPixels[(y * 768 + x) * 4] / 255
  }
}
