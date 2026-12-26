import * as T from 'three'
import { clamp } from './road.js'

// Retain one prominent flame per bank every 16 m. The four active spans
// overlap the 24 m fade so switching spans never drops a visible light.
export const fireSlots = 8

export function registerFlame(sources, start, side, station, x, ground, height) {
  const slot = Math.floor((station - start) / 16) * 2 + Number(side > 0)
  const power = 0.45 + height * 0.106
  if (!sources[slot] || sources[slot].w < power)
    sources[slot] = new T.Vector4(x, ground + height * 0.28, -station, power)
}

export function updateFire(u, parts, s) {
  const lights = u.fires.value
  const first = Math.floor((s - 8) / 16) - 1
  const time = u.clockT.value
  let heat = 0
  for (let i = 0; i < lights.length; i++) {
    const cell = first + (i >> 1)
    const chunk = Math.floor(cell / 3)
    const src = parts.get(chunk)?.fires[(cell - 3 * chunk) * 2 + (i % 2)]
    const out = lights[i]
    if (!src) {
      out.set(0, -1000, 0, 0)
      continue
    }
    const phase = src.x * 0.73 + src.z * 0.41
    const flicker = 0.92 + 0.17 * Math.sin(4.7 * time + phase) + 0.09 * Math.sin(11 * time - phase)
    const fade = clamp((24 - Math.abs(src.z + s)) / 7)
    out.copy(src)
    out.w *= flicker * fade * fade * (3 - 2 * fade)
    const eye = u.eye.value
    const d2 = (eye.x - src.x) ** 2 + (eye.z - src.z) ** 2
    heat += out.w * Math.exp(-0.007 * d2)
  }
  u.fireWarmth.value = 1 - Math.exp(-0.95 * heat)
}
