import {
  swept,
  impact,
  paneWidth,
  paneHeight,
  pivotX,
  pivotY,
  innerRadius,
  outerRadius,
  restAngle,
} from './windshield.js'
import * as T from 'three'
import { Lens } from './lens.js'
import { clamp } from './road.js'

export class Optics {
  constructor(renderer, light) {
    const c = document.createElement('canvas')
    c.width = paneWidth
    c.height = paneHeight
    this.ctx = c.getContext('2d')
    const film = new T.CanvasTexture(c)
    film.generateMipmaps = false
    film.minFilter = T.LinearFilter
    this.u = {
      outside: { value: 0 },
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
    this.ctx.clearRect(0, 0, paneWidth, paneHeight)
    this.drops = []
    this.repeat = false
    this.wash = 0
    this.decay = 0
    this.phase = 0
    this.wiping = false
    this.angle = 0
    this.u.blade.value = restAngle
    this.u.film.value.needsUpdate = true
    this.lens.valid = false
  }
  wipe(wash = false) {
    if (wash) {
      this.wash = 0.43
      this.repeat = true
    }
    this.wiping = true
  }
  update(dt, opt, car, u, events) {
    if (dt === 0) return
    const c = this.ctx,
      id = car.road.id
    const amount = opt.glass / 100
    const rate = [14, 8, 2, 0.75, 73][id] * (1 + Math.min(car.speed / 50, 0.72))
    let changed = false
    const next = this.wiping ? Math.sin(Math.PI * Math.min(1, this.phase + dt * 1.14)) * 2.91 : this.angle
    // Thin older deposits gradually, even on long drives without wiping.
    this.decay += dt
    if (this.decay > 1) {
      c.save()
      c.globalCompositeOperation = 'destination-out'
      c.fillStyle = id === 4 ? '#ffffff12' : '#ffffff04'
      c.fillRect(0, 0, paneWidth, paneHeight)
      c.restore()
      this.decay = 0
      changed = true
    }
    if (amount)
      for (const e of events) {
        const spot = impact(e)
        if (!spot) continue
        c.fillStyle =
          id === 0 ? '#d7e8faa6' : e.material === 'water' ? '#a5c7e452' : id === 1 ? '#41322a80' : '#62412989'
        for (let i = 0; i < spot.count; i++) {
          const r = 0.5 + Math.random() ** 2 * spot.radius
          const dx = (Math.random() - 0.5) * 123
          c.beginPath()
          c.ellipse(
            spot.x + dx,
            spot.y + 78 * Math.random() - 0.5 * Math.abs(dx),
            r,
            r * (1.1 + Math.random()),
            dx * 0.007,
            0,
            7,
          )
          c.fill()
        }
        changed = true
      }
    if (this.wash > 0) {
      this.wash = Math.max(0, this.wash - dt)
      if (amount)
        for (let j = Math.random(); j < dt * 470; j++) {
          const x = pivotX + (Math.random() - 0.5) * 578
          const y = pivotY - 238 + Math.random() * 170
          c.fillStyle = '#d3edff66'
          c.beginPath()
          c.ellipse(x, y, 1 + Math.random() * 3, 3 + Math.random() * 7, (x - pivotX) * 0.0016, 0, 7)
          c.fill()
          if (this.drops.length < 62) this.drops.push({ x, y, r: 2 + Math.random() * 3 })
          changed = true
        }
    }
    // Moving drops exchange volume on contact and leave a thin wet trail.
    if (this.drops.length && amount) {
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
        changed = true
        if (
          d.y > pivotY + 17 ||
          d.y < 0 ||
          d.x < 0 ||
          d.x > paneWidth ||
          (this.wiping && swept(d.x, d.y, this.angle, next))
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
        const x = Math.random() * paneWidth,
          y = 60 + Math.random() * (pivotY - 58)
        const r = 0.65 + Math.random() ** 3 * 2.4
        if (id === 4 && r > 1.8 && this.drops.length < 62) {
          this.drops.push({ x, y, r })
          continue
        }
        c.fillStyle = ['#deedff95', '#43332899', '#86603680', '#fff7cd4a', '#a4d5ef52'][id]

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

      c.save()
      c.translate(pivotX, pivotY)
      c.globalCompositeOperation = 'destination-out'
      c.lineWidth = outerRadius - innerRadius
      c.strokeStyle = '#fffffffa'
      c.beginPath()
      c.arc(
        0,
        0,
        (outerRadius + innerRadius) / 2,
        Math.PI + restAngle - 0.01 + Math.min(next, this.angle),
        Math.PI + restAngle + 0.01 + Math.max(next, this.angle),
      )
      c.stroke()
      c.restore()
      this.angle = next
      if (this.phase >= 1) {
        this.wiping = this.repeat
        this.repeat = false
        this.phase = 0
      }
      changed = true
    }
    if (changed) this.u.film.value.needsUpdate = true
    this.u.blade.value = restAngle + this.angle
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
