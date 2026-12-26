import * as T from 'three'
import { common } from './light.js'

// Keep the exposure history on the GPU. The logarithmic average gives a passing
// lamp much less influence than a sustained change in the surrounding light.
const meter = /*glsl*/ `
  varying vec2 v;
  uniform sampler2D frame,history;
  uniform float tod,dt,resetMeter;
  void main(){
    float sum=0.;
    for(int i=0;i<60;i++){
      vec2 uv=(vec2(mod(float(i),10.),floor(float(i)/10.))+.5)/vec2(10.,6.);
      vec3 c=texture2D(frame,uv*vec2(.86,.52)+vec2(.07,.27)).rgb;
      sum+=log2(clamp(dot(c,vec3(.2126,.7152,.0722)),.004,.86));
    }
    float ref=tod==0.?.205:tod==1.?.068:.019;
    float ev=clamp((log2(ref)-sum/60.)*.32,-.38,.52)+(tod==2.?.19:.06);
    float prev=texture2D(history,vec2(.5)).r*2.-1.;
    float k=resetMeter>.5?1.:1.-exp(-dt*(ev<prev?3.6:1.35));
    gl_FragColor=vec4(.5+.5*mix(prev,ev,k),0.,0.,1.);
  }`

const rays = /*glsl*/ `
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`

const shafts =
  common +
  rays +
  /*glsl*/ `
  // Restrict the scattering integral to the segment in front of opaque geometry.
  uniform float outside;
  void main(){
    vec3 delta=unproject(v,texture2D(depthMap,v).r)-origin;
    float dist=length(delta);
    vec3 ray=delta/max(.001,dist);
    float facingSun=pow(sat(dot(sun,ray)),8.);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 c=vec3(0.);
    float reach=min(dist,beams>1.5?62.:39.);
    if(beams>0. && (tod!=0.||region==1.) && (outside>.5||dot(ray.xz,facing)>.32)){
      int count=quality>2.?10:6;
      float stride=reach/float(count);
      float start=.5+.72*(jitter-.5);
      for(int i=0;i<10;i++){
        if(i>=count)break;
        vec3 p=origin+ray*((float(i)+start)*stride);
        vec3 d=p-eye;
        float z=dot(d.xz,facing);
        if(z<2.18)continue;
        float h=d.y-grade*z;
        float dust=region==0.?snowDrift(p):0.;
        float medium=.55+5.8*dust+.45*exp(-abs(h+1.)*2.);
        float strand=n(p.xz*.19+vec2(p.y*.61-clockT*.15,clockT*.035));
        medium*=mix(.72,1.26,strand);
        float power=headlight(d);
        c+=vec3(1.,.815,.55)*medium*power*stride*density*(outside>.5?.31:.155);
      }
    }
    if(tod!=0.)for(int i=0;i<5;i++){
      vec3 rel=street[i]-origin;
      float along=dot(rel,ray);
      vec3 miss=rel-ray*along;
      float r2=dot(miss,miss);
      if(along<=0.||r2>125.)continue;
      float lengthLit=smoothstep(-3.2,3.2,dist-along);
      float cone=exp(-.044*r2)*smoothstep(-.6,4.,miss.y);
      float halo=.132*exp(-.39*r2)+.028*exp(-.086*r2);
      c+=vec3(1.,.392,.106)*(halo+.059*cone)*lengthLit*exp(-.011*along);
    }
    if(region==1.){
      // Smoke scatters heat only up to the first visible surface.
      for(int i=0;i<FIRE_SLOTS;i++){
        vec3 rel=fires[i].xyz-origin;
        float along=clamp(dot(rel,ray),0.,dist);
        vec3 miss=rel-ray*along;
        float r2=dot(miss,miss);
        if(along<.01||r2>100.)continue;
        float plume=n((origin+ray*along).xy*.26+vec2(rel.z*.3,-.32*clockT));
        float above=smoothstep(-3.,.0,-miss.y);
        float glow=exp(-.053*r2)*smoothstep(0.,6.,along)*(.44+.56*plume);
        c+=vec3(.164,.033,.005)*fires[i].w*glow*(.3+.7*above);
      }
    }
    if(tod!=2.&&facingSun>.015&&sunPixel>0.){
      // Jitter the march through the cached solar depth field to soften
      // discrete steps at the edge of a tree shadow.
      int taps=quality>2.?12:7;
      float len=min(68.,dist);
      float stride=len/float(taps);
      float light=0.;
      for(int i=0;i<12;i++){
        if(i>=taps)break;
        float travel=(float(i)+jitter)*stride;
        vec3 point=origin+ray*travel;
        vec3 q=(sunView*vec4(point,1.)).xyz*.5+.5;
        float edge=max(abs(q.x-.5),abs(q.y-.5));
        float sky=texture(sunDepth,q);
        light+=mix(sky,.37,smoothstep(.43,.5,edge))*exp(-travel*.015);
      }
      float scatter=region==1.?.12:region==4.?.49:region==0.?.33:.24;
      c+=radiance(sunlight)*facingSun*light*stride*density*scatter;
    }
    // Wide highlights at reduced resolution, before mapping highlights to the display.
    vec3 bloom=vec3(0.);
    for(int i=0;i<12;i++){
      float a=float(i)*2.399;
      vec2 off=vec2(cos(a),sin(a))*px*(1.+float(i)*1.85);
      vec3 s=texture2D(frame,v+off).rgb;
      bloom+=min(max(s-.69,0.),vec3(3.));
    }
    gl_FragColor=vec4(c+.009*bloom,1.);
  }`

const finish =
  rays +
  /*glsl*/ `
  uniform sampler2D cabinImage,flare,history;
  uniform float outside,mode,quality,speed,t,shutter;
  uniform mat4 previousVP;
  vec3 moving(vec2 uv){
    vec3 c=texture2D(frame,uv).rgb;
    if(shutter>0. && speed>.04 && mode>.5 && quality>1. && outside<.5){
      float depth=texture2D(depthMap,uv).r;
      vec4 old=previousVP*vec4(unproject(uv,depth),1.);
      vec2 velocity=(old.xy/max(.01,old.w)*.5+.5-uv)/px;
      velocity*=min(shutter,8./max(.01,length(velocity)));
      vec3 sum=c;
      float w=1.;
      for(int j=1;j<=4;j++){
        vec2 tap=uv+velocity*px*(float(j)*.25);
        float z=texture2D(depthMap,tap).r;
        float k=1.-smoothstep(.001,.004,abs(z-depth));
        sum+=texture2D(frame,tap).rgb*k;
        w+=k;
      }
      c=sum/w;
    }
    return c;
  }
  vec3 compress(vec3 x){
    // Preserve dark materials. A continuous shoulder retains colour in snow and flames.
    x=max(x,0.);
    vec3 hot=max(x-.53,0.);
    return min(x,.53)+.47*hot/(hot+.47);
  }
  void main(){
    vec2 d=v-.5;
    float r=dot(d,d);
    vec2 uv=v-d*r*(mode==2.?.079:mode==1.?.021:0.);
    vec4 room=outside>.5?vec4(0.):texture2D(cabinImage,uv);
    vec3 scene=moving(uv);
    vec3 glow=quality>1.?texture2D(flare,uv).rgb:vec3(0.);
    if(mode>0.){
      vec2 shift=d*r*px*(1.6+speed*6.);
      scene.r=mix(scene.r,texture2D(frame,uv+shift).r,.28);
      scene.b=mix(scene.b,texture2D(frame,uv-shift).b,.28);
    }
    scene+=glow;
    // The cabin target contains premultiplied glass over transparent black.
    vec3 colour=room.rgb+scene*(1.-room.a);
    float ev=texture2D(history,vec2(.5)).r*2.-1.;
    colour*=exp2(ev)*(1.-r*(.27+.24*mode));
    if(mode>.5){
      colour*=mode==1.?vec3(1.112,.983,.792):vec3(.928,1.,1.092);
      colour*=mix(vec3(.95),vec3(1.067),smoothstep(.035,.36,colour));
    }
    gl_FragColor=vec4(compress(colour),1.);
    #include <colorspace_fragment>
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy+floor(t*30.),vec2(.06711,.005837))));
    gl_FragColor.rgb+=(noise-.5)*(mode>0.?.025:.0038)*(1.-.85*room.a);
  }`

export class Lens {
  constructor(renderer, light, uniforms) {
    this.hdr = renderer.extensions.has('EXT_color_buffer_float')
    this.camera = new T.Camera()
    this.u = { ...light, ...uniforms }
    for (const [name, value] of Object.entries({
      frame: null,
      depthMap: null,
      cabinImage: null,
      flare: null,
      history: null,
      dt: 0,
      resetMeter: 1,
      shutter: 0,
      origin: new T.Vector3(),
      inverseVP: new T.Matrix4(),
      previousVP: new T.Matrix4(),
    }))
      this.u[name] = { value }
    const geo = new T.PlaneGeometry(2, 2)
    const pass = (fragmentShader) => {
      const mesh = new T.Mesh(
        geo,
        new T.ShaderMaterial({
          uniforms: this.u,
          fragmentShader,
          depthTest: false,
          depthWrite: false,
          vertexShader: 'varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}',
        }),
      )
      mesh.frustumCulled = false
      return mesh
    }
    this.meter = pass(meter)
    this.shafts = pass(shafts)
    this.finish = pass(finish)
    this.history = [0, 1].map(
      () =>
        new T.WebGLRenderTarget(1, 1, {
          depthBuffer: false,
          type: this.hdr ? T.HalfFloatType : T.UnsignedByteType,
        }),
    )
    this.u.history.value = this.history[0].texture
    this.valid = false
  }
  prepare(renderer, camera, dt) {
    const u = this.u
    renderer.getDrawingBufferSize(u.px.value)
    const { x, y } = u.px.value
    const q = u.quality.value
    const high = this.hdr && q >= 2
    const samples = q === 3 && x * y < 2400000 ? 2 : 0
    const key = [x, y, q, samples].join(':')
    if (this.key !== key) {
      for (const target of [this.world, this.cabin, this.air]) target?.dispose()
      this.key = key
      const opts = high ? { type: T.HalfFloatType } : { colorSpace: T.SRGBColorSpace }
      this.world = new T.WebGLRenderTarget(x, y, { ...opts, depthTexture: new T.DepthTexture(x, y) })
      this.cabin = new T.WebGLRenderTarget(x, y, { ...opts, samples })
      const divisor = q === 3 ? 3 : 4
      this.air = new T.WebGLRenderTarget(Math.ceil(x / divisor), Math.ceil(y / divisor), {
        ...opts,
        depthBuffer: false,
      })
      u.frame.value = this.world.texture
      u.depthMap.value = this.world.depthTexture
      u.cabinImage.value = this.cabin.texture
      u.flare.value = this.air.texture
      this.valid = false
    }
    u.px.value.set(1 / x, 1 / y)
    u.origin.value.copy(camera.position)
    camera.updateMatrixWorld()
    u.inverseVP.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse)
    u.dt.value = dt
    u.resetMeter.value = Number(!this.valid)
    u.shutter.value = this.valid && dt > 0 && dt < 0.08 ? Math.min(0.52, 0.006 / dt) : 0
    if (!this.valid) u.previousVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  }
  compose(renderer, camera) {
    const u = this.u
    if (u.dt.value > 0 || !this.valid) {
      renderer.setRenderTarget(this.history[1])
      renderer.render(this.meter, this.camera)
      this.history.reverse()
      u.history.value = this.history[0].texture
    }
    if (u.quality.value >= 2) {
      renderer.setRenderTarget(this.air)
      renderer.render(this.shafts, this.camera)
    }
    renderer.setRenderTarget(null)
    renderer.render(this.finish, this.camera)
    u.previousVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    this.valid = true
  }
}
