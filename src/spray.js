import { common } from './light.js'
import * as T from 'three'
const colors = {
  powder: 0xc9dcfb,
  snow: 0xc3d4ea,
  ice: 0xa9bbc8,
  water: 0x96a8b2,
  ash: 0x52443e,
  gravel: 0xbba58a,
}
export class Spray {
  constructor(scene, u) {
    const geo = (this.geo = new T.BufferGeometry())
    for (const a of ['position', 'color'])
      geo.setAttribute(a, new T.BufferAttribute(new Float32Array(384 * 3), 3))
    const mesh = new T.Points(
      geo,
      new T.ShaderMaterial({
        uniforms: u,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        vertexShader:
          common +
          `varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,
        fragmentShader: `varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`,
      }),
    )
    mesh.frustumCulled = false
    scene.add(mesh)
    this.reset()
  }
  reset() {
    this.items = []
    this.index = 0
    this.geo.setDrawRange(0, 0)
  }
  update(dt, events) {
    for (const e of events) {
      const n = e.type === 'hit' ? 25 : 1 + Math.min(14, Math.floor((e.depth + 0.07) * e.speed))
      for (let i = 0; i < n; i++) {
        const k = this.index++ % 384
        const speed = Math.min(8, e.speed * 0.28) * Math.random()
        this.items[k] = {
          x: e.x,
          y: e.y + 0.09,
          s: e.s,
          vx: e.nx * speed,
          vs: e.ns * speed,
          vy: 1 + speed * 0.79,
          life: 0.63,
        }
        this.geo.attributes.color.setXYZ(k, ...new T.Color(colors[e.material] || 0x826042).toArray())
      }
    }
    this.items.forEach((p, i) => {
      p.life -= dt
      p.x += p.vx * dt
      p.s += p.vs * dt
      p.vy -= 12 * dt
      p.y += p.vy * dt
      this.geo.attributes.position.setXYZ(i, p.x, p.life > 0 ? p.y : -999, -p.s)
    })
    for (const attr of Object.values(this.geo.attributes)) attr.needsUpdate = true
    this.geo.setDrawRange(0, this.items.length)
  }
}
