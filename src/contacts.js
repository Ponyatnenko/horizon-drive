import { clamp } from './road.js'

// Three overlapping discs approximate the rounded body. Even at 55 m/s
// the displacement in a fixed step is less than a disc radius.
export function collide(c) {
  const co = Math.cos(c.yaw),
    si = Math.sin(c.yaw)
  const k = Math.floor(c.s / 48)
  for (let i = k - 1; i <= k + 1; i++) {
    const list = c.road.obstacles.get(i)
    if (!list) continue
    for (const obj of list) {
      if (Math.abs(obj.s - c.s) > 3 + obj.radius || Math.abs(obj.x - c.x) > 3 + obj.radius) continue
      for (const arm of [1.32, -1.32, 0]) {
        const dx = c.x + arm * si - obj.x,
          ds = c.s + arm * co - obj.s
        const d = Math.hypot(dx, ds) || 0.001
        const overlap = 0.94 + obj.radius - d
        if (overlap <= 0) continue
        const nx = dx / d,
          ns = ds / d,
          f = nx * si + ns * co,
          l = nx * co - ns * si
        c.x += nx * overlap
        c.s += ns * overlap
        const speed = -(c.u * f + (c.v + c.omega * arm) * l)
        if (speed <= 0) continue
        const impulse = (speed * (obj.material === 'post' ? 1.02 : 1.16)) / (1 + (arm * l) ** 2 / c.inertia)
        c.u += impulse * f
        c.v += impulse * l
        c.omega = clamp(c.omega + (impulse * arm * l) / c.inertia, -4, 4)
        if (speed > 1 && c.hitCooldown <= 0) {
          c.hitCooldown = 0.16
          c.bump = clamp(speed * 0.105)
          c.rollRate += l * c.bump
          c.pitchRate += f * c.bump
          c.emit({
            type: 'hit',
            x: obj.x,
            s: obj.s,
            y: c.road.y(obj.s, obj.x),
            material: obj.material,
            speed,
            nx,
            ns,
            wheel: null,
          })
        }
      }
    }
  }
}
