import * as T from 'three'
import { clamp } from './road.js'

// Reuse a circular buffer of short ribbons. The rear camera sees them while driving.
export class Tracks {
  constructor(scene) {
    this.count = 260
    const geo = new T.BufferGeometry()
    this.points = new T.BufferAttribute(new Float32Array(this.count * 36), 3)
    this.points.setUsage(T.DynamicDrawUsage)
    geo.setAttribute('position', this.points)
    this.mesh = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({
        color: 0x10121d,
        transparent: true,
        opacity: 0.28,
        side: T.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    )
    this.mesh.frustumCulled = false
    scene.add(this.mesh)
    this.reset()
  }
  reset() {
    this.mesh.geometry.setDrawRange(0, 0)
    this.index = this.length = 0
    this.previous = null
    this.distance = -1
  }
  update(car) {
    if (car.distance - this.distance < 0.42) return
    this.distance = car.distance
    const { x, s, yaw, road } = car,
      cs = Math.cos(yaw),
      sn = Math.sin(yaw)
    const dirt = road.id === 0 || road.id === 2 || road.id === 4 || car.off > 0.15
    const slipping = clamp(car.slide + Math.abs(car.v) * 0.25)
    if (!dirt && slipping < 0.38) {
      this.previous = null
      return
    }
    const current = []
    for (const offset of [-0.89, -0.67, 0.67, 0.89]) {
      const px = x + cs * offset - sn * 1.38,
        station = s - sn * offset - cs * 1.38
      current.push([px, road.y(station, px) + 0.012, -station])
    }
    if (this.previous) {
      let j = this.index * 12
      for (const side of [0, 2]) {
        for (const [row, k] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [1, 1],
          [0, 1],
          [0, 0],
        ]) {
          const pt = (row ? current : this.previous)[k + side]
          this.points.setXYZ(j++, ...pt)
        }
      }
      this.points.needsUpdate = true
      this.index = (this.index + 1) % this.count
      this.length = Math.min(this.count, this.length + 1)
      this.mesh.geometry.setDrawRange(0, this.length * 12)
    }
    this.previous = current
  }
}
