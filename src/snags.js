import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { random } from './road.js'

// A tapered trunk and branching limbs shared by the nearest fire-damaged trees.
export function snagGeometry(seed) {
  const rand = random(seed)
  const parts = []
  const up = new T.Vector3(0, 1, 0)
  function limb(a, b, r1, r2, sides = 4) {
    const axis = b.clone().sub(a)
    const center = a.clone().lerp(b, 0.5)
    const g = new T.CylinderGeometry(r2, r1, axis.length(), sides, 1, true)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, axis.normalize()))
    g.translate(center.x, center.y, center.z)
    parts.push(g)
  }
  let root = new T.Vector3()
  let radius = 0.023
  for (let i = 0; i < 10; i++) {
    const tip = root.clone().add(new T.Vector3((rand() - 0.5) * 0.009, 0.1, (rand() - 0.5) * 0.01))
    const next = 0.014 - 0.00125 * i
    limb(root, tip, radius, next, 10)
    radius = next
    for (let j = 0; j < (i < 2 ? 1 : 4); j++) {
      const start = root.clone().lerp(tip, rand())
      const phi = rand() * Math.PI * 2
      const len = (0.025 + rand() * 0.097) * (i < 3 ? 0.38 : 1)
      const vec = new T.Vector3(Math.cos(phi), rand() * 0.77 - 0.38, Math.sin(phi)).multiplyScalar(len)
      const end = start.clone().add(vec)
      limb(start, end, 0.0036, 0.00085)
      if (len > 0.065) {
        const fork = start.clone().lerp(end, 0.58)
        vec.applyAxisAngle(up, 0.68).multiplyScalar(0.48)
        vec.y += 0.011
        limb(fork, fork.clone().add(vec), 0.0015, 0.0003)
      }
    }
    root = tip
  }
  const geo = mergeGeometries(parts)
  parts.forEach((g) => g.dispose())
  return geo
}
