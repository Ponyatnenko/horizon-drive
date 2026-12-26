import * as T from 'three'
import { common } from './light.js'

export function terrain(road, from, len) {
  const pos = [],
    uv = [],
    faces = [],
    w = road.width
  const side = [1, 1.3, 1.7, 2.4, 3.3, 4.6, 6, 8, 11, 15, 20, 28, 40, 58, 87, 135].map((x) => w + x - 0.94)
  const offsets = [
    ...side.map((x) => -x).reverse(),
    ...Array.from({ length: 25 }, (_, j) => w * (j / 12 - 1)),
    ...side,
  ]
  const count = offsets.length
  for (let i = 0; i <= len; i++) {
    const s = from + i
    for (const o of offsets) {
      const x = road.x(s) + o,
        j = pos.length / 3
      pos.push(x, road.y(s, x), -s)
      uv.push(o, s)
      if (i && o !== offsets[0]) faces.push(j - count - 1, j - count, j, j - count - 1, j, j - 1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  // Use the same centered derivatives on either side of a chunk boundary.
  const normal = geo.attributes.normal
  for (const station of [from, from + len]) {
    for (const [index, offset] of offsets.entries()) {
      const x = road.x(station) + offset
      const dx = road.y(station, x + 0.5) - road.y(station, x - 0.5)
      const ds = road.y(station + 0.5, x) - road.y(station - 0.5, x)
      const length = Math.hypot(dx, 1, ds)
      normal.setXYZ((station - from) * count + index, -dx / length, 1 / length, ds / length)
    }
  }
  return geo
}
// Periodic height, two finite differences and a crystal mask.
function grains() {
  const size = 512,
    data = new Uint8Array(size * size * 4)
  const h = (x, y) =>
    Math.sin(((x * 33 + y * 7) * Math.PI) / 256) * 0.3 +
    Math.cos(((y * 71 - x * 13) * Math.PI) / 256) * 0.26 +
    Math.sin(((x * 171 - y * 84) * Math.PI) / 256) * 0.18
  for (let i = 0; i < size * size; i++) {
    const x = i % size,
      y = Math.floor(i / size),
      z = h(x, y)
    data.set(
      [
        127 + 92 * (h(x + 1, y) - z),
        127 + 92 * (h(x, y + 1) - z),
        127 + 134 * z,
        255 * Math.abs(Math.sin(i * 133.77)),
      ],
      i * 4,
    )
  }
  const t = new T.DataTexture(data, size, size)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.generateMipmaps = true
  t.minFilter = T.LinearMipmapLinearFilter
  t.magFilter = T.LinearFilter
  t.needsUpdate = true
  return t
}
export function groundMaterial(u) {
  return new T.ShaderMaterial({
    uniforms: { ...u, grains: { value: grains() } },
    side: T.DoubleSide,
    vertexShader: `varying vec3 p,N;varying vec2 coord;
    void main(){p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:
      common +
      /*glsl*/ `
    uniform sampler2D grains;varying vec3 p,N; varying vec2 coord;
    void main(){
      vec2 q=coord;
      float grain=n(q*48.);
      float rough=fb(q*3.2);
      float dirt=fb(q*.54);
      float offset=abs(q.x+.12*sin(q.y*.19)+.17*(dirt-.5));
      float a=abs(q.x);
      float edge=a-halfWidth;
      float rut=abs(abs(offset-halfWidth*.47)-.78+(rough-.5)*.084);
      float stripes=n(vec2(q.x*19.,q.y*.38));
      float streak=fb(vec2(q.x*9.,q.y*.63));
      float tracks=1.-smoothstep(.06,.33,rut+.1*streak);
      float roadNoise=(grain-.5)*.18+(rough-.5)*.28+(dirt-.5)*.22;
      float wet=region==4.?sat((sin(.43*q.y+1.6*q.x)+cos(.23*q.y-2.1*q.x)-1.12)*1.6):0.;
      float ice=region==0.?sat((sin(q.y*.096)-.72)*4.):0.;
      vec3 color;
      vec3 viewDir=normalize(p-cameraPosition);
      if(region==0.){
        float snow=.82+roadNoise+.28*(streak-.5)+.095*(stripes-.5)-.24*tracks-.1*(1.-smoothstep(.0,.54,rut));
        snow+=.12*smoothstep(-.86,.28,edge);
        snow=mix(snow,.82+roadNoise*.53,smoothstep(.03,.38,edge));
        color=vec3(snow)*vec3(.92,.97,1.);
      color=mix(color,vec3(.46,.51,.59)+roadNoise,.56*ice*(1.-smoothstep(-.5,.1,edge)));
      }else if(region==4.){
        color=mix(vec3(.16,.103,.071),vec3(.51,.32,.195),dirt)+roadNoise-.092*tracks+.12*(streak-.5);
        color=mix(color,vec3(.11,.24,.057)+roadNoise,smoothstep(-.62,.78,edge+rough-.5));
      }else if(region==2.){
        color=mix(vec3(.32,.23,.12),vec3(.86,.64,.41),dirt)+roadNoise-.18*tracks+.23*(streak-.5);
        float grass=smoothstep(-.78,.57,edge+(rough-.5)*1.8);
        color=mix(color,mix(vec3(.25,.23,.07),vec3(.88,.68,.26),dirt)+roadNoise*1.7,grass);
        vec2 leaf=q*vec2(14.,17.)+vec2(rough,grain*.27+dirt*4.);
        if(n(floor(leaf))>.79-.28*grass && rough>.62-.18*grass && length(fract(leaf)-.5)<.38 && distance(p,eye)<30.)
          color=vec3(.99,.48+grain*.31,.07);
      }else{
        color=vec3(.284,.282,.294)+roadNoise*.73+.05*(stripes-.5)-tracks*.03;
        vec2 tar=q*vec2(1.4,.69)+rough*.21;
        float split=abs(fb(tar)-.48);
        float fissure=(1.-smoothstep(.003,.012+fwidth(split),split))*smoothstep(.56,.76,dirt);
        color*=1.-.55*fissure*(1.-smoothstep(12.,45.,distance(p,eye)));
        float line=1.-smoothstep(.047,.075,abs(a-.115));
        color=mix(color,vec3(1.,.75,.15),line*(.55+rough*.5));
        color=mix(color,vec3(.91,.89,.82),1.-smoothstep(.07,.1,abs(edge+.42)));
        vec3 earth=region==1.?vec3(.21,.17,.16):vec3(.68,.53,.34);
        color=mix(color,earth+roadNoise*1.5+(dirt-.5)*.32,smoothstep(-.25,.25,edge+.28*(rough-.5)));
      }
      vec3 norm=normalize(N);
      vec4 tex=texture2D(grains,p.xz*.19);
      if(quality>1.)tex=mix(tex,texture2D(grains,p.zx*.48+.07*rough),.47);
      norm=normalize(norm+vec3(tex.r-.5,0.,tex.g-.5)*(.31-.23*wet));
      float sh=shadow(p);
      vec3 light=ambient*(.5+.34*sh+.22*dot(norm,sun)) + illuminate(p);
      if(tod!=2.)light+=sunlight*sh*.15*(1.+dot(norm,sun));
      vec3 c=color*light;
      float glare=pow(max(0.,dot(reflect(viewDir,norm),sun)),22.);
      c+=sunlight*glare*sh*(grain*.06+.05+tracks*.12)*(tod==2.?.14:1.);
      if(region==0.)c+=(max(0.,grain-.9)+max(0.,tex.a-.964)*4.*glare)*light;
      float film=max(wet,ice*.46)*(1.-smoothstep(-.35,.2,edge));
      vec3 refl=reflect(viewDir,norm);
      vec3 sky=mix(air(refl),zenith,sat(refl.y*2.));
      float fresnel=pow(1.-sat(dot(-viewDir,norm)),4.);
      c=mix(c,sky*(.25+.75*sh)+sunlight*glare,film*(.29+.55*fresnel));
      c+=illuminate(p)*fresnel*(.09+.23*film+.09*tracks);
      if(region==1.){
        // Narrow broken reflections on wet asphalt, dark ash beside the pavement.
        float water=smoothstep(.23,.71,streak*.32+dirt*.34+rough*.19+grain*.15);
        float glint=pow(max(0.,dot(viewDir,normalize(vec3(-.25,.0,-1.)))),15.);
        vec3 ember=vec3(1.,.29,.063);
        float binder=smoothstep(-.32,.16,edge+.28*(rough-.5));
        c*=mix(.67,.54,binder);
        c+=ember*(.045+.37*glint)*water*(1.-binder)*(.24+.76*sh);
        c+=ember*binder*smoothstep(.78,.97,grain)*smoothstep(.54,.75,dirt);
      }
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
}
