import { clamp } from './road.js'

// Sweep in the same 960 x 540 glass coordinates used by the lens shader.
export function swept(x, y, from, to) {
  const radius = Math.hypot(487 - x, 338 - y)
  const angle = Math.atan2(338 - y, 487 - x)
  return (
    radius >= 74 && radius <= 384 && angle >= 0.09 + Math.min(from, to) && angle <= 0.11 + Math.max(from, to)
  )
}

export function impact(e, random = Math.random) {
  if (e.type !== 'hit' && (e.wheel >= 2 || e.depth < 0.045 || e.speed < 3)) return
  const side = e.wheel == null ? Math.sign(-e.nx) : e.wheel % 2 ? 1 : -1
  const amount = clamp(e.speed * (e.type === 'hit' ? 0.061 : e.depth * 0.35))
  if (amount < 0.09) return
  return {
    x: 480 + side * (173 + random() * 163),
    y: 318 - amount * (53 + random() * 178),
    count: Math.ceil(3 + amount * 13),
    radius: 1.15 + amount * 4.4,
  }
}
