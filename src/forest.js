import * as T from 'three'
import { random } from './road.js'

// Two bent, intersecting sheets per crown. Their azimuth stays in world space.
// The inner billboard remains in place as these outer branches taper away.
export function crownGeometry() {
  const positions = [],
    uv = [],
    indices = []
  for (let k = 0; k < 2; k++) {
    const start = positions.length / 3
    for (let row = 0; row <= 4; row++) {
      const v = row / 4
      for (let col = 0; col <= 4; col++) {
        const u = col / 4
        const a = (u - 0.5) * (k ? 0.91 : 1)
        const b = 0.13 * Math.sin(Math.PI * v) * Math.sin((u * 1.8 + k * 0.5) * Math.PI)
        positions.push(k ? b : a, v * (k ? 0.88 : 0.97) - 0.5, k ? -a : b)
        uv.push(k ? 1 - u : u, v)
        if (col === 4 || row === 4) continue
        const i = start + row * 5 + col
        indices.push(i, i + 1, i + 5, i + 1, i + 6, i + 5)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  return geo
}

export const crownVertex = /*glsl*/ `
  varying vec3 p,base;
  varying vec2 st;
  uniform float clockT,quality,chase;
  uniform vec3 eye;
  void main(){
    vec3 center=instanceMatrix[3].xyz;
    float dist=distance(eye.xz,center.xz);
    float fade=1.-smoothstep(quality>2.?32.:20.,quality>2.?62.:40.,dist);
    vec2 sight=eye.xz-cameraPosition.xz;
    float t=clamp(dot(center.xz-cameraPosition.xz,sight)/max(dot(sight,sight),.01),0.,1.);
    float clearance=distance(center.xz,cameraPosition.xz+t*sight);
    if(fade<=0.||quality<2.||(chase>.5&&t<.93&&clearance<1.34+length(instanceMatrix[0].xyz)*.55)){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec3 local=position;
    local.xz*=fade;
    p=(instanceMatrix*vec4(local,1.)).xyz;
    float phase=dot(center.xz,vec2(.49,.23));
    p.x+=uv.y*uv.y*(sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase))*min(.089,.009*instanceMatrix[1].y);
    base=instanceColor;
    base.r*=.90+.08*sin(phase+uv.x*4.);
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`

// These decorative groups have their own seed so changes in density do not
// move collision bodies, buildings or lamp positions.
export function understory(start, r, b, side) {
  const rng = random(53271 + start * 173 + side * 127 + r.id * 378)
  const id = r.id
  if (id === 3 && side < 0) return
  for (let cluster = 0; cluster < (id === 3 ? 2 : 4); cluster++) {
    const mid = start + 5 + cluster * 11 + rng() * 5
    const margin = 1.48 + rng() * 3.6
    if (side > 0 && (start / 48) % 7 === 2 && Math.abs(mid - start - 24) < 10) continue
    const count = 3 + Math.floor(rng() * 5)
    for (let j = 0; j < count; j++) {
      const s = mid + (rng() - 0.5) * 5
      const x = r.x(s) + side * (r.width + margin + rng() * 1.55)
      const y = r.y(s, x),
        h = 0.23 + rng() ** 2 * 0.94
      if (id === 0) {
        if (j % 3 === 0)
          b.broken.add(x, y - 0.22, -s, 1.6, h * 0.93, 1.6, 0x716553, rng() * 6, 0, (rng() - 0.5) * 0.58)
        else b.tree.add(x, y + h * 0.37, -s, h * 0.66, h, 1, 0xb7cbe5, rng() < 0.5 ? 0 : Math.PI)
      } else if (id === 4) {
        b.canopy.add(
          x,
          y + h * 0.39,
          -s,
          h * 1.16,
          h,
          1,
          new T.Color(0.25 + rng() * 0.49, 1, 0.74),
          rng() < 0.5 ? 0 : Math.PI,
        )
      } else if (id === 1) {
        if (j % 2 === 0)
          b.broken.add(x, y - 0.11, -s, h, h * 1.2, h, 0x201936, rng() * 6, 0, (rng() - 0.5) * 1.43)
      } else {
        b.foliage.add(
          x,
          y + h * 0.32,
          -s,
          h * 1.66,
          h,
          1,
          rng() > 0.5 ? 0xbfa479 : 0xf8e2b1,
          rng() < 0.5 ? 0 : Math.PI,
        )
      }
    }
  }
}
