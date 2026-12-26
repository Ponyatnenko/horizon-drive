import * as T from 'three'
import { clamp } from './road.js'

// Cabin coordinates in metres. Each pillar and its edge of the pane share
// both endpoints, including the narrower top edge under the roof.
export function pillar(x) {
  return [
    [x, 0.863, -0.91],
    [x * 0.86, 1.63, -0.32],
  ]
}

export function paneGeometry(left, right) {
  const [bl, tl] = pillar(left)
  const [br, tr] = pillar(right)
  const pane = new T.BufferGeometry()
  pane.setAttribute('position', new T.Float32BufferAttribute([...bl, ...br, ...tl, ...tr], 3))
  // UVs are linear distances on the sloped plane. Keep the wiper arc
  // continuous across the shared diagonal instead of stretching the top.
  const u = (point) => (point[0] - left) / (right - left)
  pane.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, u(tl), 1, u(tr), 1], 2))
  pane.setIndex([0, 1, 2, 2, 1, 3])
  return pane
}

// Pixel coordinates on the glass texture, origin at the upper left.
export const paneWidth = 960,
  paneHeight = 540
export const pivotX = 487,
  pivotY = 486,
  innerRadius = 74,
  outerRadius = 384,
  restAngle = 0.1
export function swept(x, y, from, to) {
  const radius = Math.hypot(pivotX - x, pivotY - y)
  const angle = Math.atan2(pivotY - y, pivotX - x)
  return (
    radius >= innerRadius &&
    radius <= outerRadius &&
    angle >= restAngle - 0.01 + Math.min(from, to) &&
    angle <= restAngle + 0.01 + Math.max(from, to)
  )
}

export function impact(e, random = Math.random) {
  if (e.type !== 'hit' && (e.wheel >= 2 || e.depth < 0.045 || e.speed < 3)) return
  const side = e.wheel == null ? Math.sign(-e.nx) : e.wheel % 2 ? 1 : -1
  const amount = clamp(e.speed * (e.type === 'hit' ? 0.061 : e.depth * 0.35))
  if (amount < 0.09) return
  return {
    x: paneWidth / 2 + side * (173 + random() * 163),
    y: pivotY - 20 - amount * (53 + random() * 178),
    count: Math.ceil(3 + amount * 13),
    radius: 1.15 + amount * 4.4,
  }
}
