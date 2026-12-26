import { snagGeometry } from './snags.js'
import { artwork } from './art.js'
import * as T from 'three'
import { common } from './light.js'

const matrix = new T.Matrix4(),
  rotation = new T.Quaternion(),
  scale = new T.Vector3(),
  position = new T.Vector3()
export class Batch {
  constructor(geo, mat) {
    this.geo = geo
    this.mat = mat
    this.items = []
  }
  add(x, y, z, w, h, d, color, angle = 0, tilt = 0, roll = 0) {
    rotation.setFromEuler(new T.Euler(tilt, angle, roll, 'YXZ'))
    matrix.compose(position.set(x, y, z), rotation, scale.set(w, h, d))
    this.items.push([matrix.clone(), new T.Color(color).convertLinearToSRGB()])
  }
  mesh() {
    if (!this.items.length) return
    const m = new T.InstancedMesh(this.geo, this.mat, this.items.length)
    this.items.forEach(([mat, c], i) => {
      m.setMatrixAt(i, mat)
      m.setColorAt(i, c)
    })
    return m
  }
}
export function objects(u) {
  const treeTex = new T.TextureLoader().load(artwork(4))
  const solid = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: /*glsl*/ `
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      common +
      /*glsl*/ `
    varying vec3 p,N,base;
    void main(){
      float k=.63+.33*N.y+.33*max(dot(N,sun),0.);
      vec3 c=base*(k*ambient+illuminate(p)+.25*sunlight*max(dot(N,sun),0.));
      vec2 stone=vec2(p.x+p.y*.57,p.z-p.y*.91);
      c*=.66+.51*fb(stone*3.)+.19*n(stone*67.);
      if(region==0. && base.b>base.r && base.b>.8)c=mix(c,vec3(.87,.93,1.)*(ambient*.84+illuminate(p)+sunlight*.12),.62);
      if(region==1. && base.b>base.r*1.35){
        vec2 bark=vec2((p.x+p.z)*28.,p.y*2.);
        float grooves=fb(bark)+.32*n(bark*4.);
        float rim=pow(1.-abs(dot(normalize(N),normalize(p-cameraPosition))),3.);
        c=vec3(.11,.076,.064)*grooves*(ambient+.15+illuminate(p));
        c+=vec3(.72,.14,.018)*rim*smoothstep(.33,1.,grooves)*(.21+.79*n(p.xz*.19));
      }
      if(base.r>.98 && base.b<.53 && tod!=0.)c+=base*1.3;
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
  const billboard = /*glsl*/ `
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 delta=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`
  const post = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: `
      varying vec3 p,base;varying vec2 st;
      void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        st=uv;
        base=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:
      common +
      `
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*3.+.23),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`,
  })
  const canopy = new T.ShaderMaterial({
    uniforms: { ...u, plants: { value: new T.TextureLoader().load(artwork('canopy')) } },
    vertexShader: billboard,
    fragmentShader:
      common +
      `
    uniform sampler2D plants;
    varying vec3 p,base;varying vec2 st;
    void main(){
      float kind=floor(base.b*3.99);
      vec2 uv=vec2((kind+.007+st.x*.986)*.25,st.y);
      vec4 tex=texture2D(plants,uv);
      float fade=smoothstep(0.,.036,min(st.x,1.-st.x));
      if(tex.a*fade<.43)discard;
      vec3 sky=ambient*(.48+.62*st.y);
      float shafts=shadow(p)*.55+.45;
      vec3 key=(tod==2.?.04:.61)*sunlight*shafts*(.22+st.y);
      vec3 c=tex.rgb*vec3(.75,1.,.88)*(sky+key+illuminate(p))*base.r;
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
  const tree = new T.ShaderMaterial({
    uniforms: { ...u, atlas: { value: treeTex } },
    vertexShader: billboard,
    fragmentShader:
      common +
      /*glsl*/ `
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);
      if(region==4.&&base.b>.56)range=vec2(722.,1176.);
      bool evergreen=region==1. && base.b<.4;
      if(evergreen)range=vec2(5.,407.);
      vec4 pix=texture2D(atlas,vec2(mix(range.x,range.y,st.x)/1536.,st.y));
      if(pix.a<.32)discard;
      float shade=.45+.45*st.y+.24*abs(st.x-.5);
      vec3 light=ambient*shade+illuminate(p);
      if(tod!=2.)light+=sunlight*(.07+.42*st.y*st.y);
      if(region==1.)light*=.46;
      vec3 c=pix.rgb*base*light;
      if(region==4.){
        float leaf=dot(pix.rgb,vec3(.4,.5,.1));
        c=leaf*base*light*vec3(.38,.93,.24);
      }
      if(evergreen){
        float needle=dot(pix.rgb,vec3(.28,.61,.11));
        c=vec3(.032,.023,.023)+pow(needle,2.)*light*vec3(.38,.16,.09);
      }
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
  const foliage = new T.ShaderMaterial({
    uniforms: { ...u, atlas: { value: new T.TextureLoader().load(artwork('grass')) } },
    vertexShader: billboard,
    fragmentShader:
      common +
      `
    varying vec3 p,base;
    varying vec2 st;
    uniform sampler2D atlas;
    void main(){
      vec4 pix=texture2D(atlas,vec2(.48*st.x+(region==2.?.01:.51),st.y*.89+.084));
      float edge=min(min(st.x,1.-st.x),st.y);
      float rim=length((st-vec2(.5,.4))*vec2(1.,.82));
      if(pix.a*smoothstep(.0,.15,edge)*(1.-smoothstep(.31,.53,rim))<.24+.38*n(st*130.))discard;
      vec3 light=ambient*(.37+.7*st.y)+illuminate(p)+.17*sunlight*st.y;
      if(region==4.)pix.rgb=vec3(.36,.86,.21)*pix.r;
      if(region==1.)light*=vec3(.45,.22,.21);
      gl_FragColor=vec4(haze(pix.rgb*light*base,p),1.);
    }`,
  })
  const glow = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    uniforms: u,
    vertexShader: billboard,
    fragmentShader:
      common +
      /*glsl*/ `
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`,
  })
  const box = new T.BoxGeometry(),
    plane = new T.PlaneGeometry(),
    rock = new T.DodecahedronGeometry(0.5, 1)
  // Break up uniform rock silhouettes without creating more meshes per chunk.
  const points = rock.attributes.position
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const k = 1 + 0.14 * Math.cos(x * 13 + z * 6) + 0.085 * Math.sin(16 * y - z * 11)
    points.setXYZ(i, x * k, y * k, z * k)
  }
  rock.computeVertexNormals()
  return {
    snag: [snagGeometry(521), solid],
    broken: [snagGeometry(4534), solid],
    foliage: [plane, foliage],
    post: [box, post],
    box: [box, solid],
    tree: [plane, tree],
    canopy: [plane, canopy],
    trunk: [new T.CylinderGeometry(0.21, 0.5, 1, 9), solid],
    rock: [rock, solid],
    glow: [plane, glow],
  }
}
export function winter(from, road, batch) {
  const s = from + 21,
    x = road.x(s) + 5.4,
    y = road.y(s, x),
    z = -s
  batch.box.add(x, y + 3.1, z, 0.123, 7, 0.123, 0x443832)
  batch.box.add(x - 0.72, y + 6.53, z, 1.6, 0.066, 0.085, 0x4c4946, 0, 0, -0.17)
  batch.box.add(x - 1.39, y + 6.58, z, 0.59, 0.15, 0.23, 0x241d1c)
  batch.box.add(x - 1.39, y + 6.48, z, 0.47, 0.06, 0.2, 0xffcb71)
  batch.glow.add(x - 1.39, y + 6.44, z, 6, 6, 1, 0xff9240)
  batch.glow.add(x - 1.39, y + 6.45, z, 1.35, 1, 1, 0xffde90)
}
