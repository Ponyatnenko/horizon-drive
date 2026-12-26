import * as T from 'three'
import { random } from './road.js'
import { common } from './light.js'

export function terrain(road, from, len) {
  const pos = [],
    uv = [],
    states = [],
    gradients = [],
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
    const bank = road.bank(s)
    const forward = road.grade(s) - bank * road.slope(s)
    const bankRate = road.bank(s + 0.5) - road.bank(s - 0.5)
    for (const o of offsets) {
      gradients.push(-bank, forward + bankRate * o)
      const x = road.x(s) + o,
        j = pos.length / 3
      pos.push(x, road.y(s, x), -s)
      uv.push(o, s)
      states.push(road.water(s, o), road.ice(s, o), road.defect(s, o))
      if (i && o !== offsets[0]) faces.push(j - count - 1, j - count, j, j - count - 1, j, j - 1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('surfaceState', new T.Float32BufferAttribute(states, 3))
  geo.setAttribute('gradient', new T.Float32BufferAttribute(gradients, 2))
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
  // Periodic noise avoids seams, with ridges, packed grains and crystals in one tile.
  const rng = random(214748)
  const heights = new Float32Array(size * size)
  const at = (x, y) => (x & 511) + ((y & 511) << 9)
  const smooth = (t) => t * t * (3 - 2 * t)
  for (const [step, weight] of [
    [32, 0.3],
    [16, 0.24],
    [8, 0.17],
    [4, 0.15],
    [2, 0.09],
    [1, 0.05],
  ]) {
    const n = size / step
    const lattice = Float32Array.from({ length: n * n }, () => rng() * 2 - 1)
    const sample = (x, y) => lattice[(x % n) + (y % n) * n]
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const i = Math.floor(x / step),
          j = Math.floor(y / step)
        const tx = smooth((x % step) / step),
          ty = smooth((y % step) / step)
        const a = sample(i, j) * (1 - tx) + sample(i + 1, j) * tx
        const b = sample(i, j + 1) * (1 - tx) + sample(i + 1, j + 1) * tx
        heights[at(x, y)] += weight * (a * (1 - ty) + b * ty)
      }
  }
  const pack = (v) => Math.max(0, Math.min(255, Math.round(128 + v * 127)))
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = at(x, y)
      data[4 * i] = pack((heights[at(x + 1, y)] - heights[at(x - 1, y)]) * 2.65)
      data[4 * i + 1] = pack((heights[at(x, y + 1)] - heights[at(x, y - 1)]) * 2.65)
      data[4 * i + 2] = pack(heights[i] * 1.5)
      data[4 * i + 3] = rng() * 255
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
    vertexShader: `attribute vec2 gradient;varying vec2 slope;attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){slope=gradient;state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:
      common +
      /*glsl*/ `
    varying vec3 p,N; uniform sampler2D grains,albedoTex,normalTex,armTex,vergeColor,vergeNormal,vergeArm;
    varying vec2 slope;
    uniform sampler2D reflectionMap,reflectionDepth;
    uniform vec2 reflectionClip;
    uniform mat4 reflectionVP;
    uniform float reflectionOn;
    uniform float ready; varying vec3 state;
    vec3 dielectric(vec3 albedo,vec3 normal,vec3 V,float micro,float occlusion,float shade, vec3 local){
      vec3 H=normalize(V+sun);
      float nv=max(.025,dot(normal,V)),nl=sat(dot(normal,sun)),nh=sat(dot(normal,H));
      float a2=pow(micro,4.);
      float D=a2/(3.14159*pow(nh*nh*(a2-1.)+1.,2.)+.0001);
      float k=pow(micro+1.,2.)*.125;
      float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);
      float F=.038+.962*pow(1.-sat(dot(H,V)),5.);
      float spec=min(.84,D*F*G/max(.02,4.*nv));
      vec3 skyLight=radiance(ambient)*(.44+.27*shade)*occlusion;
      vec3 key=radiance(sunlight)*shade*(tod==2.?.07:tod==1.?.76:1.);

      return albedo*(skyLight+key*(nl+.09)+local*(.55+local)) + key*spec;
    }
    varying vec2 coord;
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
      float wet=smoothstep(.09,.75,state.x);
      float ice=state.y;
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
      if(region==3. && quality>0. && edge>0.){
        // Blend vertical projections on cliffs where overhead UVs stretch.
        vec2 side=vec2(p.z+.24*p.x,p.y);
        vec2 front=vec2(p.x+.24*p.z,p.y);
        float along=abs(norm.z)/(abs(norm.x)+abs(norm.z)+.001);
        float rock=mix(fb(side*vec2(.61,1.45)),fb(front*vec2(.61,1.45)),along);
        float band=p.y*3.1+p.z*.12+rock*1.1;
        float layer=n(vec2(band,p.z*.23))-.5;
        float grains=n(vec2(p.x+p.z,p.y)*19.)-.5;
        float sheer=smoothstep(.06,.41,1.-norm.y)*smoothstep(.1,1.4,edge);
        vec3 strata=mix(vec3(.35,.238,.166),vec3(.84,.677,.469),rock);
        color=mix(color,strata+.17*layer+.11*grains,sheer*.91);
        norm=normalize(norm+vec3(.0,layer*.43+grains*.27,rock*.32-.16)*sheer);
      }
      vec4 tex=texture2D(grains,p.xz*.24);
      vec2 relief=tex.rg-.5;
      float packedSnow=clamp(.2+.59*tracks+.33*ice-.25*state.z,0.,1.);
      if(quality>1. && region==0.){
        vec3 wind=texture2D(grains,p.xz*vec2(.038,.064)).rgb-.5;
        vec3 striae=texture2D(grains,q*vec2(.415,.018)+wind.z*.07).rgb-.5;
        vec3 crust=texture2D(grains,p.zx*.79).rgb-.5;
        float lateral=sign(offset-halfWidth*.47)*sign(q.x)*sign(abs(offset-halfWidth*.47)-.78);
        float furrow=exp(-pow(abs(rut-.2)*11.,2.))*lateral;
        relief=relief*.47+wind.xy*.93+crust.yx*.42;
        relief+=packedSnow*vec2(striae.x*1.31-.27*furrow,striae.y*.19);
        color*=1.+wind.z*.23+crust.z*.16+striae.z*tracks*.39;
        color*=mix(vec3(1.),vec3(.83,.91,1.02),.43*packedSnow);
      }
      norm=normalize(norm+vec3(relief.x,0.,relief.y)*(.26-.21*wet));
      float sh=shadow(p);
      vec3 local=illuminate(p);
      vec3 light=ambient*(.57+.29*sh+.2*dot(norm,sun))+local;
      if(tod!=2.)light+=sunlight*sh*.15*(1.+dot(norm,sun));
      vec3 c=radiance(color*light);
      float micro=.73;
      if(ready>0. && quality>0.){
        // Continuous metre-scale warp hides repeated features without moving
        // markings, puddles or the contact masks as the camera moves.
        vec2 st=p.xz*vec2(.29,-.29)+.078*vec2(dirt,rough*.18);
        if(quality>1.)st+=.23*(vec2(n(p.xz*.18),n(p.zx*.16+16.))-.5);
        vec2 alt=mat2(.73,.68,-.68,.73)*st*.52;
        vec3 albedo=texture2D(albedoTex,st).rgb;
        vec3 detail=texture2D(normalTex,st).rgb*2.-1.;
        vec2 arm=texture2D(armTex,st).rg;
        if(quality>1.){
          float cluster=n(p.zx*.35+5.);
          float mask=smoothstep(.24,.76,.48*dirt+.52*cluster)*.88;
          albedo=mix(albedo,texture2D(albedoTex,alt).rgb,mask);
          vec2 tilted=texture2D(normalTex,alt).rg*2.-1.;
          detail.xy=mix(detail.xy,mat2(.73,-.68,.68,.73)*tilted,mask);
          arm=mix(arm,texture2D(armTex,alt).rg,mask);
        }
        float margin=smoothstep(-.84,.17,edge+.36*(rough-.5));
        float snow=region==0.?max(margin,state.z):0.;
        if(region==0.){
          vec2 bankUV=st+vec2(p.y*.14,p.y*.04);
          albedo=mix(albedo*4.7,texture2D(vergeColor,bankUV).rgb*2.1,snow);
          detail=mix(detail,texture2D(vergeNormal,bankUV).rgb*2.-vec3(1.15,1.15,1.),snow);
          arm=mix(arm,texture2D(vergeArm,bankUV).rg,snow);
        }
        float strength=(region==0.?.64:region==4.?.39:.55)*(1.-wet*.95);
        norm=normalize(norm+strength*vec3(detail.x,0.,-detail.y));
        micro=clamp(arm.g-.31*tracks-.37*ice-.62*wet,.11,.96);
        vec3 paint=max(color,vec3(.01));
        float road=region==1.||region==3.?1.-margin:1.;
        float markings=(region==1.||region==3.)?smoothstep(.46,.75,paint.r):0.;
        float tint=region==0.?.47:region==4.?.52:.65;
        vec3 diffuse=mix(radiance(paint),albedo,tint*road*(1.-markings));
        diffuse*=1.-tracks*.14-wet*.35;
        vec3 physical=dielectric(diffuse,norm,-viewDir,micro,mix(1.,arm.r,.67),sh,local);
        c=mix(c,physical,ready*(quality==1.?.49:.83));
        c*=1.-.19*state.z*float(region!=0.);
      }
      vec3 refl=reflect(viewDir,norm);
      float smoothness=1.-micro;
      float glare=pow(sat(dot(refl,sun)),16.+68.*smoothness);
      c+=radiance(sunlight)*glare*sh*(grain*.06+.05+tracks*.12)*(tod==2.?.14:1.);
      if(region==0.){
        float crystal=smoothstep(.76,.97,tex.a);
        float sparkle=crystal*(glare*sh+.13*local.r)*(1.-packedSnow);
        c+=vec3(.82,.92,1.)*(sparkle+.025*(tex.b-.5)*light);
        c*=mix(vec3(.81,.91,1.05),vec3(1.),sat(sh+local.r));
        c+=radiance(ambient)*(.033+.05*state.z)*(1.-tracks);
      }
      float film=max(wet,ice*.61)*(1.-smoothstep(-.35,.2,edge));
      float fresnel=pow(1.-sat(dot(-viewDir,norm)),4.);
      vec3 sky=radiance(mix(air(refl),zenith,sat(refl.y*2.)));
      vec3 reflected=sky*(.22+.78*sh)+radiance(sunlight)*glare;
      float dampTar=region==1.?.12*smoothstep(.32,.74,dirt*.65+rough*.35)*(1.-smoothstep(-.45,.0,edge)):0.;
      float surfaceFilm=max(film,dampTar);
      if(reflectionOn>.5 && surfaceFilm>.005 && distance(eye,p)<65.){
        vec4 clip=reflectionVP*vec4(p,1.);
        // Reproject from each patch's tangent, keeping the depression of a
        // pothole out of the water normal. Clip w is mirror view-space depth.
        vec3 sheet=normalize(vec3(slope.x,1.,slope.y));
        vec3 rippleN=normalize(mix(sheet,norm,.042+.083*micro));
        vec4 ray=reflectionVP*vec4(reflect(viewDir,rippleN),0.);
        vec4 probe=clip+ray*15.;
        vec2 guess=probe.xy/max(.08,probe.w)*.5+.5;
        float depth=texture2D(reflectionDepth,clamp(guess,.002,.998)).r;
        float z=reflectionClip.x*reflectionClip.y/mix(reflectionClip.y,reflectionClip.x,depth);
        float reach=clamp((z-clip.w)/max(.08,ray.w),1.,85.);
        probe=clip+ray*reach;
        vec2 uv=probe.xy/max(.08,probe.w)*.5+.5;
        // Fine rain dimples break up the reflected canopy in the wettest spots.
        vec2 ripple=vec2(0.);
        if(region==4. && quality>2.){
          vec2 grid=p.xz*2.6;
          vec2 center=fract(grid)-.5;
          float offset=hash(floor(grid));
          float age=fract(clockT*1.24+offset);
          float radius=length(center);
          ripple=center*cos((radius-age*.45)*64.)*exp(-abs(radius-age*.45)*20.)*(1.-age)*step(.48,offset)*.024;
        }
        uv+=ripple;
        float inside=(1.-smoothstep(.4,.495,max(abs(uv.x-.5),abs(uv.y-.5))))*step(.08,clip.w);
        float weight=inside*(1.-smoothstep(34.,65.,distance(eye,p)));
        vec3 sampleRGB=texture2D(reflectionMap,clamp(uv,.002,.998)).rgb;
        if(quality>2.){
          vec2 blur=vec2(.0012,.006)*micro;
          sampleRGB=.5*sampleRGB+.25*(texture2D(reflectionMap,uv+blur).rgb+texture2D(reflectionMap,uv-blur).rgb);
        }
        reflected=mix(reflected,sampleRGB,weight*.92);
      }
      c=mix(c,reflected,surfaceFilm*(.19+.66*fresnel)*(.57+.43*smoothness));
      c+=local*fresnel*(.022+.091*film+.037*tracks);
      // Local luminaires form broken, elongated reflections on the wet road.
      if(quality>1. && tod!=0. && region!=2.){
        float coat=region==0.?.023+.06*tracks:region==1.?.13:.038;
        float polish=coat+film*.89;
        vec3 specDir=reflect(viewDir,normalize(mix(N,norm,.24+.22*micro)));
        for(int i=0;i<5;i++){
          vec3 L=street[i]-p;
          float d2=dot(L,L);
          if(d2>2500.)continue;
          float lobe=pow(sat(dot(specDir,L*inversesqrt(d2+.01))),16.+98.*smoothness);
          c+=vec3(1.,.43,.156)*lobe*polish*(.33+fresnel)*exp(-.0019*d2);
        }
      }
      if(region==1.){
        // Narrow broken reflections on wet asphalt, dark ash beside the pavement.
        float water=smoothstep(.23,.71,streak*.32+dirt*.34+rough*.19+grain*.15);
        float glint=0.;
        if(quality>1.){
          vec3 dir=reflect(viewDir,normalize(mix(N,norm,.36)));
          for(int j=0;j<FIRE_SLOTS;j++){
            vec3 delta=fires[j].xyz-p;
            float d2=dot(delta,delta);
            float angle=sat(dot(dir,delta*inversesqrt(.01+d2)));
            glint+=fires[j].w*pow(angle,10.+23.*smoothness)*max(0.,1.-d2*.0016);
          }
        }
        vec3 ember=vec3(1.,.29,.063);
        float binder=smoothstep(-.32,.16,edge+.28*(rough-.5));
        c*=mix(.67,.54,binder);
        c+=ember*(.01+.34*glint)*water*(1.-binder)*(.59+.41*fresnel);
        c+=ember*binder*smoothstep(.78,.97,grain)*smoothstep(.54,.75,dirt);
      }
      gl_FragColor=vec4(atmosphere(max(c,0.),p),1.);
    }`,
  })
}
