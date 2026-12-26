import * as T from 'three'
import { Lens } from './lens.js'
import { clamp } from './road.js'

export class Optics {
  constructor(renderer, light) {
    const c = document.createElement('canvas')
    c.width = 960
    c.height = 540
    this.ctx = c.getContext('2d')
    const film = new T.CanvasTexture(c)
    film.generateMipmaps = false
    film.minFilter = T.LinearFilter
    this.u = {
      outside: { value: 0 },
      pan: { value: 0 },
      blade: { value: 0 },
      speed: { value: 0 },
      film: { value: film },
      px: { value: new T.Vector2() },
      mode: { value: 0 },
      gain: { value: 1 },
      t: { value: 0 },
    }
    this.lens = new Lens(renderer, light, this.u)
    this.reset()
  }
  reset() {
    this.ctx.clearRect(0, 0, 960, 540)
    this.drops = []
    this.phase = 0
    this.wiping = false
    this.angle = 0
    this.u.film.value.needsUpdate = true
    this.lens.valid = false
  }
  wipe() {
    this.wiping = true
  }
  update(dt, opt, car, u, events) {
    if (dt === 0) return
    const c = this.ctx,
      id = car.road.id
    const amount = opt.glass / 100
    const dirty = events.some((e) => e.type === 'hit' || (e.depth > 0.09 && e.wheel < 2))
    const rate = [14, 8, 2, 0.75, 73][id] + (dirty ? 170 : 0)
    let changed = false
    // Moving drops exchange volume on contact and leave a thin wet trail.
    if (id === 4 && amount) {
      for (let i = this.drops.length - 1; i >= 0; i--) {
        const d = this.drops[i]
        c.save()
        c.globalCompositeOperation = 'destination-out'
        c.fillStyle = '#ffffffda'
        c.beginPath()
        c.arc(d.x, d.y, d.r + 1.5, 0, 7)
        c.fill()
        c.restore()
        d.y += dt * (d.r * 8 - car.speed * 0.44)
        d.x += dt * (Math.sin(d.y * 0.08) * 4 - car.v)
        const a = Math.atan2(338 - d.y, 487 - d.x)
        const radius = Math.hypot(338 - d.y, 487 - d.x)
        if (
          d.y > 355 ||
          d.y < 0 ||
          d.x < 0 ||
          d.x > 960 ||
          (this.wiping && Math.abs(a - this.angle - 0.1) < dt * 11 && radius > 74 && radius < 384)
        ) {
          this.drops.splice(i, 1)
          continue
        }
        for (let j = 0; j < i; j++) {
          const other = this.drops[j]
          if ((d.x - other.x) ** 2 + (d.y - other.y) ** 2 < (d.r + other.r) ** 2) {
            d.r = Math.min(7, Math.hypot(d.r, other.r))
            this.drops.splice(j, 1)
            i--
            break
          }
        }
        c.fillStyle = '#cceeff59'
        c.strokeStyle = '#edfaff85'
        c.lineWidth = 0.8
        c.beginPath()
        c.ellipse(d.x, d.y, d.r, d.r * 1.2, 0, 0, 7)
        c.fill()
        c.stroke()
        changed = true
      }
    }
    if (amount)
      for (let k = Math.random(); k < dt * rate; k++) {
        const x = Math.random() * 960,
          y = Math.random() * 340
        const r = 0.65 + Math.random() ** 3 * (dirty ? 7 : 2.4)
        if (id === 4 && !dirty && r > 1.8 && this.drops.length < 62) {
          this.drops.push({ x, y, r })
          continue
        }
        c.fillStyle = ['#deedff95', '#43332899', '#86603680', '#fff7cd4a', '#a4d5ef52'][id]
        if (dirty && id === 4) c.fillStyle = '#522d1980'
        c.beginPath()
        c.ellipse(x, y, r, r * (id === 4 ? 1.6 : 0.83), 0, 0, Math.PI * 2)
        c.fill()
        if (id === 4) {
          c.strokeStyle = '#edfaff9a'
          c.lineWidth = 0.85
          c.beginPath()
          c.arc(x, y, r, 0.3, 2.1)
          c.stroke()
        }
        changed = true
      }
    if (this.wiping) {
      this.phase = Math.min(1, this.phase + dt * 1.14)
      const next = Math.sin(Math.PI * this.phase) * 2.91
      c.save()
      c.translate(487, 338)
      c.globalCompositeOperation = 'destination-out'
      c.lineWidth = 309
      c.strokeStyle = '#fffffffa'
      c.beginPath()
      c.arc(
        0,
        0,
        229,
        Math.PI + 0.09 + Math.min(next, this.angle),
        Math.PI + 0.11 + Math.max(next, this.angle),
      )
      c.stroke()
      c.restore()
      this.angle = next
      if (this.phase >= 1) {
        this.wiping = false
        this.phase = 0
      }
      changed = true
    }
    if (changed) this.u.film.value.needsUpdate = true
    this.u.blade.value = 0.1 + this.angle
    this.u.speed.value = clamp(car.speed / 38)
    this.u.gain.value = amount
    this.u.mode.value = opt.lens
    this.u.t.value = u.clockT.value
  }
  draw(renderer, world, camera, dt) {
    this.lens.prepare(renderer, camera, dt)
    renderer.setRenderTarget(this.lens.world)
    renderer.render(world.scene, camera)
    renderer.setRenderTarget(null)
  }
}
