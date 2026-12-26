import { common } from './light.js'
import * as T from 'three'

// Tint, lifetime, initial diameter in metres, gravity, horizontal drag.
const profiles = {
  powder: [0xd6e4fb, 1.08, 0.165, 5.3, 2.5],
  snow: [0xc9daed, 0.78, 0.102, 7, 1.9],
  ice: [0xc0ddea, 0.44, 0.036, 10, 0.4],
  water: [0xb6cfde, 0.54, 0.043, 10, 0.67],
  mud: [0x725038, 0.58, 0.067, 11, 0.97],
  dirt: [0xbf9162, 1.1, 0.154, 4.4, 3],
  grass: [0x998043, 0.68, 0.068, 7, 1.6],
  ash: [0x635954, 1.2, 0.126, 4, 2.8],
  gravel: [0xbba58a, 0.49, 0.052, 12, 0.83],
  asphalt: [0x9d9fa5, 0.83, 0.119, 4.1, 2.4],
  wood: [0x99623c, 0.53, 0.048, 9.81, 0.9],
}
for (const entry of Object.values(profiles)) entry[0] = new T.Color(entry[0])
export class Spray {
  constructor(scene, u) {
    const geo = (this.geo = new T.BufferGeometry())
    this.capacity = 384
    for (const a of ['position', 'color', 'particle'])
      geo.setAttribute(
        a,
        new T.BufferAttribute(new Float32Array(this.capacity * 3), 3).setUsage(T.DynamicDrawUsage),
      )
    const mesh = new T.Points(
      geo,
      new T.ShaderMaterial({
        uniforms: u,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        vertexShader:
          common +
          `attribute vec3 particle; varying vec3 shade;varying vec2 densityShape;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(particle.x*715./max(.2,-mv.z),1.,50.);
        densityShape=particle.yz;
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,
        fragmentShader: `varying vec3 shade; varying vec2 densityShape;
        void main(){
          float r=length((gl_PointCoord-.5)*vec2(1.+densityShape.y,1.));
          float soft=1.-smoothstep(.03,.5,r);
          gl_FragColor=vec4(shade,densityShape.x*soft);
        }`,
      }),
    )
    mesh.frustumCulled = false
    scene.add(mesh)
    this.pool = Array.from({ length: this.capacity }, () => ({ life: 0 }))
    this.reset()
  }
  reset() {
    for (const p of this.pool) p.life = 0
    this.index = 0
    this.geo.setDrawRange(0, 0)
  }
  update(dt, events) {
    if (!dt) return
    for (const e of events) {
      const profile = profiles[e.material] || profiles.gravel
      const n =
        e.type === 'hit'
          ? 25
          : 1 + Math.min(14, Math.floor(((e.depth || 0) + 0.07) * e.speed + Math.min(4, e.slip || 0)))
      for (let i = 0; i < n; i++) {
        const p = this.pool[this.index++ % this.capacity]
        const speed = Math.min(8, e.speed * 0.28) * Math.random()
        p.x = e.x
        p.s = e.s
        p.y = e.y + 0.09
        p.vx = e.nx * speed + Math.random() - 0.5
        p.vs = e.ns * speed + Math.random() - 0.5
        p.vy = 0.55 + speed * (0.3 + 0.57 * Math.random())
        p.profile = profile
        p.life = p.duration = profile[1] * (0.68 + 0.46 * Math.random())
        p.size = profile[2] * (0.63 + 0.72 * Math.random())
      }
    }
    const { position, color, particle } = this.geo.attributes
    let count = 0
    for (const p of this.pool) {
      if (p.life <= 0) continue
      p.life -= dt
      if (p.life <= 0) continue
      const [tint, , , gravity, drag] = p.profile
      const damping = Math.exp(-drag * dt)
      p.vx *= damping
      p.vs *= damping
      p.x += p.vx * dt
      p.s += p.vs * dt
      p.vy -= gravity * dt
      p.y += p.vy * dt
      const remaining = p.life / p.duration
      const cloud = drag > 1.8
      position.setXYZ(count, p.x, p.y, -p.s)
      color.setXYZ(count, tint.r, tint.g, tint.b)
      particle.setXYZ(
        count,
        p.size * (cloud ? 3.2 - remaining * 2.2 : 1),
        remaining * (cloud ? 0.36 : 0.88),
        cloud ? 0 : Math.min(0.95, Math.abs(p.vy) * 0.19),
      )
      count++
    }
    if (count) for (const attr of [position, color, particle]) attr.needsUpdate = true
    this.geo.setDrawRange(0, count)
  }
}
