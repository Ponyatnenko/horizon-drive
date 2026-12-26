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
    this.params = new T.BufferAttribute(new Float32Array(this.count * 36), 3)
    geo.setAttribute('params', this.params)
    this.time = { value: 0 }
    this.mesh = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: { seconds: this.time },
        vertexShader: `attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,
        transparent: true,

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
  update(car, t) {
    this.time.value = t
    if (car.distance - this.distance < 0.42) return
    this.distance = car.distance
    const { x, s, yaw, road } = car,
      cs = Math.cos(yaw),
      sn = Math.sin(yaw)
    const dirt = road.id === 0 || road.id === 2 || road.id === 4 || car.off > 0.15
    const slipping = clamp(car.slide + Math.abs(car.v) * 0.25 + car.wheelspin * 0.65)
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
          this.params.setXYZ(j, k, row ? car.distance : this.previousDistance, t)
          this.points.setXYZ(j++, ...pt)
        }
      }
      this.params.needsUpdate = true
      this.points.needsUpdate = true
      this.index = (this.index + 1) % this.count
      this.length = Math.min(this.count, this.length + 1)
      this.mesh.geometry.setDrawRange(0, this.length * 12)
    }
    this.previousDistance = car.distance
    this.previous = current
  }
}
