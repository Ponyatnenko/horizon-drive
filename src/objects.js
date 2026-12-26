import { crownGeometry, crownVertex } from './forest.js'
import { tile } from './materials.js'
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
      if(region==4. && base.g>base.r){
        float moss=smoothstep(.31,.69,.42*N.y+.86*fb(stone*2.4)+.15*n(stone*59.));
        vec3 tint=mix(vec3(.12,.102,.077),vec3(.19,.245,.086),moss);
        c=tint*(k*ambient+illuminate(p)+.12*sunlight*max(dot(N,sun),0.));
        c*=.22+.69*fb(stone*9.)+.61*n(stone*81.);
      }
      if(region==0. && base.b>base.r && base.b>.8)c=mix(c,vec3(.87,.93,1.)*(ambient*.84+illuminate(p)+sunlight*.12),.62);
      if(region==0. && base.r>.82&&base.b<.82){
        float dash=fb(vec2(p.x+p.z,p.y*41.));
        c*=mix(.24,1.07,smoothstep(.28,.46,dash));
      }
      if(region==1. && base.b>base.r*.87 && base.b<base.r*1.35){
        float ash=fb(stone*4.3)+.26*n(stone*43.);
        c*=.44+ash;
        c+=vec3(.085,.058,.049)*smoothstep(.41,.83,ash)*sat(N.y+.28);
      }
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
    varying float crownLight,seed;
    varying vec3 p,base;
    varying vec2 st;
    uniform float clockT,chase;uniform vec3 eye;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 delta=cameraPosition.xz-center.xz;
      // Cull vegetation cards crossing the sight line from the orbit camera.
      if(chase>.5){
        vec2 ray=eye.xz-cameraPosition.xz;
        float t=clamp(dot(-delta,ray)/max(.01,dot(ray,ray)),0.,1.);
        if(t<.93&&length(delta+t*ray)<1.34+abs(instanceMatrix[0].x)*.48){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
      }
      #ifdef SUN_DEPTH
        delta=normalize(cameraPosition.xz-eye.xz);
      #endif
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      float phase=dot(center.xz,vec2(.49,.23));
      seed=phase;
      crownLight=1.;
      float wind=sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase);
      p.x+=wind*uv.y*uv.y*min(.089,.009*instanceMatrix[1].y)*step(.15,instanceColor.b);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`
  const bark = new T.ShaderMaterial({
    uniforms: {
      ...u,
      wood: { value: tile('pine_bark-Diffuse', true) },
      bump: { value: tile('pine_bark-nor_gl') },
      arm: { value: tile('pine_bark-arm') },
    },
    vertexShader: `varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      common +
      `
    uniform sampler2D wood,bump,arm;varying vec3 p,N;varying vec2 st;
    void main(){
      vec2 rg=texture2D(bump,st).rg-.5;
      vec3 normal=normalize(N+rg.x*vec3(N.z,0.,-N.x)+vec3(0.,rg.y,0.));
      vec2 mat=texture2D(arm,st).rg;
      vec3 tint=region==2.?vec3(1.8,2.,2.2):region==1.?vec3(.27,.22,.2):vec3(.86);
      vec3 c=sqrt(texture2D(wood,st).rgb*mat.r)*tint;
      if(region==2.){
        float scars=smoothstep(.58,.76,fb(vec2(st.x*8.,st.y*16.))+.24*n(st*vec2(55.,220.)));
        c=mix(vec3(.86,.82,.73)*(.69+.43*mat.r),vec3(.13,.092,.065),scars);
      }
      float shade=.26+.74*shadow(p);
      c*=ambient*.62+illuminate(p)+sunlight*shade*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
  const post = new T.ShaderMaterial({
    uniforms: u,
    vertexShader: `
      varying vec3 p,base;varying vec2 st;
      uniform float chase; uniform vec3 eye;
      void main(){
        vec2 ray=eye.xz-cameraPosition.xz;
        vec2 delta=instanceMatrix[3].xz-cameraPosition.xz;
        float t=dot(delta,ray)/max(.01,dot(ray,ray));
        if(chase>.5&&t>0.&&t<.84&&length(delta-t*ray)<2.24*t+.2){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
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
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`,
  })
  const canopy = new T.ShaderMaterial({
    uniforms: { ...u, plants: { value: new T.TextureLoader().load(artwork('canopy')) } },
    vertexShader: billboard,
    fragmentShader:
      common +
      `
    varying float crownLight,seed;
    uniform sampler2D plants;
    varying vec3 p,base;varying vec2 st;
    void main(){
      float kind=floor(base.b*3.99);
      vec2 uv=vec2((kind+.007+st.x*.986)*.25,st.y);
      vec4 tex=texture2D(plants,uv);
      // Break the straight edges of atlas tiles along the tips of the fronds.
      float tip=min(st.x,1.-st.x);
      float edge=.009+.025*sin(st.y*47.+kind)+.012*sin(st.y*166.);
      float fade=smoothstep(edge,edge+.048,tip)*smoothstep(.01,.13,st.y);
      if(kind>1.5) {
        fade*=smoothstep(.0,.026,1.-st.y);
        fade*=smoothstep(.03,.12,tip+.19*st.y);
      }
      if(tex.a*fade<.58)discard;
      #ifdef SUN_DEPTH
        gl_FragColor=vec4(1.);
      #else
      vec3 sky=ambient*(.48+.62*st.y);
      float shafts=shadow(p)*.55+.45;
      vec3 key=(tod==2.?.04:.61)*sunlight*shafts*(.22+st.y);
      float occlusion=mix(.34,1.,smoothstep(.18,.6,st.y));
      vec3 c=tex.rgb*vec3(.81,.95,.79)*(sky+key+illuminate(p))*base.r*occlusion*crownLight;
      gl_FragColor=vec4(haze(c,p),1.);
      #endif
    }`,
  })
  const tree = new T.ShaderMaterial({
    uniforms: { ...u, atlas: { value: treeTex } },
    vertexShader: billboard,
    fragmentShader:
      common +
      /*glsl*/ `
    varying float crownLight,seed;
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);

      bool evergreen=region==1. && base.b<.4;
      bool cypress=region==3.&&base.b<.4;
      if(evergreen||cypress)range=vec2(5.,407.);
      vec2 tileUV=st;
      if(region==0.||region==2.||evergreen||cypress){
        float taper=sin(3.14*st.y);
        tileUV.x+=(st.x-.5)*taper*(.14*sin(9.*st.y+seed)+.08*sin(31.*st.y+2.*seed));
        tileUV.y+=.021*taper*sin(seed+5.*st.x+st.y*9.);
      }
      vec4 pix=texture2D(atlas,vec2(mix(range.x,range.y,clamp(tileUV.x,0.,1.))/1536.,tileUV.y));
      float coverage=pix.a*smoothstep(0.,.024,min(tileUV.x,1.-tileUV.x));
      float charred=0.;
      if(evergreen){
        // Wind-exposed limbs lose needles in clusters, from the ground up.
        charred=smoothstep(.24,.87,.51+.29*sin(seed)+.29*(1.-st.y)-.54*pix.g);
        float holes=n(st*vec2(23.,68.)+seed)+.35*n(st*vec2(71.,191.)-seed);
        coverage*=smoothstep(charred*.71,charred*.71+.19,holes);
      }
      if(coverage<.32)discard;
      #ifdef SUN_DEPTH
        gl_FragColor=vec4(1.);
      #else
      float shade=.45+.45*st.y+.24*abs(st.x-.5);
      vec3 bounce=illuminate(p);
      vec3 light=ambient*shade+bounce;
      if(tod!=2.){
        float lit=shadow(p);
        float back=pow(sat(dot(normalize(p-cameraPosition),sun)),5.);
        float rim=(1.-smoothstep(.34,.97,pix.a))*back;
        float scattering=region==0.?.22:.53;
        light+=sunlight*((.09+.46*st.y*st.y)*(.28+.72*lit)+rim*scattering);
        light*=.9+.1*lit;
      }
      light*=crownLight;
      if(region==1.)light*=.56;
      if(region==2.&&st.y>.13){
        float warmth=1.-smoothstep(.55,.99,base.g);
        pix.rgb*=mix(vec3(1.02,1.04,.96),vec3(1.09,.42,.33),warmth);
      }
      vec3 c=pix.rgb*base*light;
      if(region==4.){
        float leaf=dot(pix.rgb,vec3(.4,.5,.1));
        c=leaf*base*light*vec3(.38,.93,.24);
      }
      if(cypress)c=vec3(.17,.29,.105)*light*(.35+.91*pix.g);
      if(evergreen){
        float needle=dot(pix.rgb,vec3(.28,.61,.11));
        vec3 needles=mix(vec3(.22,.36,.165),vec3(.127,.069,.044),charred);
        c=vec3(.026,.021,.021)+needle*light*needles;
        float rim=smoothstep(.23,.8,charred)*smoothstep(.34,.73,needle);
        c+=bounce*rim*vec3(.37,.22,.075);
      }
      gl_FragColor=vec4(haze(c,p),1.);
      #endif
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
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`,
  })
  const box = new T.BoxGeometry(),
    plane = new T.PlaneGeometry(),
    rock = new T.IcosahedronGeometry(0.5, 3)
  // Break up uniform rock silhouettes without creating more meshes per chunk.
  const points = rock.attributes.position
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const k = 1 + 0.14 * Math.cos(x * 13 + z * 6) + 0.085 * Math.sin(16 * y - z * 11)
    points.setXYZ(i, x * k, y * k, z * k)
  }
  // Sample the radial deformation gradient so duplicated vertices agree at each face.
  const normal = rock.attributes.normal
  const v = new T.Vector3()
  const grad = new T.Vector3()
  for (let i = 0; i < points.count; i++) {
    v.fromBufferAttribute(points, i).normalize()
    const a = 0.14 * Math.sin(v.x * 6.5 + v.z * 3)
    const b = 0.085 * Math.cos(v.y * 8 - v.z * 5.5)
    grad.set(-6.5 * a, 8 * b, -3 * a - 5.5 * b)
    grad.addScaledVector(v, -v.dot(grad))
    v.addScaledVector(grad, -0.53).normalize()
    normal.setXYZ(i, v.x, v.y, v.z)
  }
  const shell = crownGeometry()
  const crown = (source) => [
    shell,
    new T.ShaderMaterial({
      uniforms: source.uniforms,
      vertexShader: crownVertex,
      fragmentShader: source.fragmentShader,
      side: T.DoubleSide,
    }),
  ]
  return {
    crown: crown(tree),
    broadleaf: crown(canopy),
    branches: [snagGeometry(377), bark],
    snag: [snagGeometry(521), solid],
    broken: [snagGeometry(4534), solid],
    foliage: [plane, foliage],
    post: [box, post],
    box: [box, solid],
    tree: [plane, tree],
    canopy: [plane, canopy],
    trunk: [new T.CylinderGeometry(0.21, 0.5, 1, 9), bark],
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
