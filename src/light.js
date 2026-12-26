import * as T from 'three'
import { fireSlots } from './wildfire.js'
import { random } from './road.js'
const color = (hex) => new T.Vector3(...hex.match(/../g).map((c) => parseInt(c, 16) / 255))

// Artist palettes are specified in sRGB. All offscreen targets store linear light.
const palettes = [
  ['4183b6 bdd4df e0eefa fff6dc', '162844 78879d 446492 feac79', '060d22 253455 16243e 9bbaff'],
  ['4a3733 e09b69 b58175 ffc078', '22191f 9c4931 815153 ff843e', '0c0a16 602025 331a25 ff4921'],
  ['4388bd e9dcc1 fff1cf fff6c5', '596e88 fcd19a e0ae76 ffaa52', '080e20 353752 222943 afc9ff'],
  ['1888ca bbe7f3 fffaf0 ffffc5', '475a9b ffac91 e49b79 ff9d5a', '070d26 433e60 21233e b1cafa'],
  ['388aac cbe7d4 b4d5ba fff2be', '335568 f4cd87 91ad97 ffb554', '071628 254145 1a3540 7fbdff'],
]
export function light() {
  const rand = random(5482)
  const noise = new T.DataTexture(
    Uint8Array.from({ length: 256 * 256 }, () => rand() * 255),
    256,
    256,
    T.RedFormat,
  )
  noise.wrapS = noise.wrapT = T.RepeatWrapping
  noise.generateMipmaps = true
  noise.magFilter = T.LinearFilter
  noise.minFilter = T.LinearMipMapLinearFilter
  noise.needsUpdate = true
  const uniforms = {}
  for (const [key, value] of Object.entries({
    shade: 0,
    sunPixel: 0,
    sunDepth: null,
    sunView: new T.Matrix4(),
    roll: 0,
    rangeLimit: 255,
    chase: 0,
    noiseTex: noise,
    grade: 0,
    quality: 1,
    street: Array.from({ length: 5 }, () => new T.Vector3(0, -1000, 0)),
    lampWarmth: 0,
    fireWarmth: 0,
    fires: Array.from({ length: fireSlots }, () => new T.Vector4(0, -1000, 0, 0)),
    sun: new T.Vector3(),
    eye: new T.Vector3(),
    facing: new T.Vector2(),
    zenith: null,
    mist: null,
    ambient: null,
    sunlight: null,
    region: 0,
    tod: 1,
    density: 0,
    clockT: 0,
    beams: 1,
    halfWidth: 4,
    shadowTex: null,
    shadowAt: new T.Vector2(),
  }))
    uniforms[key] = { value }
  return uniforms
}
export function setLight(u, road, time) {
  const id = road.id
  const [a, b, c, d] = palettes[id][time].split(' ').map(color)
  const sx = [0.77, road.profile.sunset, -0.31][time]
  u.sun.value.set(sx, [0.69, 0.105, 0.32][time], -1).normalize()
  u.zenith.value = a
  u.mist.value = b
  u.ambient.value = c
  u.sunlight.value = d
  u.density.value = road.profile.fog * [0.78, 1, 1.21][time]
  u.region.value = id
  u.tod.value = time
  u.halfWidth.value = road.width
}
export const common = /*glsl*/ `
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
  const int FIRE_SLOTS=${fireSlots};
  uniform vec4 fires[FIRE_SLOTS];
  uniform vec3 street[5]; uniform float grade,quality;uniform float region,tod,density,clockT,beams,halfWidth,roll,rangeLimit;
  vec3 radiance(vec3 c){
    c=max(c,vec3(0.));
    return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));
  }
  float sat(float x){return clamp(x,0.,1.);}
  float n(vec2 p){return texture2D(noiseTex,(p+.5)/256.).r;}
  float fb(vec2 p){return .48*n(p)+.275*n(2.07*p)+.15*n(4.21*p)+.095*n(8.7*p);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
  float halo(vec3 d){return pow(max(0.,dot(d,sun)),10.);}
  vec3 air(vec3 d){
    return mist+sunlight*halo(d)*(tod==1.?.32:.13);
  }
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 sunView;
  uniform float sunPixel;
  float shadow(vec3 p){
    vec2 uv=(vec2(p.x,-p.z)-shadowAt)/160.+.5;
    float farShade=mix(1.,texture2D(shadowTex,vec2(uv.x,1.-uv.y)).r,
      1.-smoothstep(.42,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
    if(sunPixel==0.)return farShade;
    vec3 q=(sunView*vec4(p,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    float weight=(1.-smoothstep(.38,.49,edge))*(1.-smoothstep(46.,83.,length(p-eye)));
    if(weight<.001)return farShade;
    q.z-=.00068;
    vec2 t=vec2(.91,.42)*sunPixel;
    float transmission=texture(sunDepth,q)*.4;
    transmission+=.15*(texture(sunDepth,q+vec3(t,0.))+texture(sunDepth,q-vec3(t,0.))
                    +texture(sunDepth,q+vec3(-t.y,t.x,0.))+texture(sunDepth,q+vec3(t.y,-t.x,0.)));
    return mix(farShade,.14+.86*transmission,weight);

  }
  float snowDrift(vec3 p){
    float height=p.y-eye.y+1.31-dot(p.xz-eye.xz,facing)*grade;
    vec2 q=p.xz*vec2(.38,.18)-clockT*vec2(.89,.19);
    float wisps=n(q+.78*n(q*.41))*.71+.29*n(q*3.9);
    return smoothstep(.39,.83,wisps)*exp(-abs(height-.21)*3.55);
  }
  float headlight(vec3 d){
    float along=dot(d.xz,facing);
    float z=along-2.27;
    if(z<0.||beams<.5)return 0.;
    float side=dot(d.xz,vec2(-facing.y,facing.x));
    float high=step(1.5,beams);
    float height=d.y+.66-grade*along-roll*side;
    vec2 lamps=vec2(side-.61,side+.61);
    vec2 horizontal=(lamps-sign(vec2(1.,-1.))*.029*z)/(.32+z*mix(.265,.167,high));
    float dip=mix(.026,-.008,high);
    float upper=height+dip*z-.039*sat(side)*z;
    float cutoff=1.-smoothstep(-.16-z*.014,.085+z*mix(.014,.075,high),upper);
    float vertical=(height+.044*z)/(.55+.089*z);
    float beam=dot(exp(-horizontal*horizontal),vec2(.53));
    float spill=.19*exp(-side*side/(1.6+.31*z*z));
    return (beam+spill)*cutoff*exp(-vertical*vertical*.45)*smoothstep(0.,1.35,z)
         * (1.+high*.18)*exp(-z*mix(.029,.015,high));
  }
  vec3 illuminate(vec3 p){
    float head=headlight(p-eye);
    vec3 glow=head*vec3(1.,.922,.78)*(tod==0.?.32:tod==1.?.67:1.08);
    if(tod!=0.){
      for(int j=0;j<5;j++){
        vec3 toLamp=street[j]-p;
        float d2=dot(toLamp,toLamp);
        float spot=smoothstep(-.23,.87,toLamp.y*inversesqrt(.1+d2));
        glow+=vec3(.82,.44,.19)*(.27+.73*spot)*exp(-.011*d2);
      }
    }
    if(region==1.){
      float heat=0.;
      for(int i=0;i<FIRE_SLOTS;i++){
        vec3 delta=fires[i].xyz-p;
        float r2=dot(delta,delta);
        heat+=fires[i].w*max(0.,1.-r2*.0016)/(1.+.019*r2);
      }
      glow+=vec3(.57,.164,.032)*heat+vec3(.135,.041,.014)*n(p.xz*.09+clockT*.026);
    }
    return glow;
  }
  vec3 atmosphere(vec3 light,vec3 p){
    vec3 dp=p-cameraPosition;
    float d=max(.01,length(dp));
    vec3 dir=dp/d;
    float f=max(0.,d-9.)*density;
    vec3 fog=air(dir);
    if(region==1.){
      float smoke=fb(p.xy*.055+p.z*.038+vec2(-.055,-.09)*clockT);
      fog*=.49+.77*smoke;
      fog=mix(fog,mist*.58,smoothstep(58.,135.,d));
      f*=.58+smoke;
    }else{
      float layer=exp(-abs(dp.y+1.1)*.49);
      float depthLayer=smoothstep(16.,110.,d);
      f*=mix(.46,.86,layer)*mix(.69,1.,depthLayer);
      if(region==0.||region==4.){
        f*=1.+.29*layer;
        fog+=sunlight*layer*halo(dir)*.14;
      }
      if(region==0.&&tod==1.)fog+=vec3(.24,.096,.073)*exp(-abs(dp.y-1.5)*.22);
    }
    float veil=1.-exp(-f*(.135+.42*f));
    float boundary=smoothstep(rangeLimit*.76,rangeLimit,d);
    return mix(light,radiance(fog),max(veil,boundary));
  }
  vec3 haze(vec3 c,vec3 p){return atmosphere(radiance(c),p);}

`
export function sky(u, landscape) {
  const sky = new T.Mesh(
    new T.SphereGeometry(440, 32, 20),
    new T.ShaderMaterial({
      uniforms: { ...u, horizon: { value: new T.TextureLoader().load(landscape) } },
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
      fragmentShader:
        common +
        /*glsl*/ `
    uniform sampler2D horizon;
    varying vec3 world;
    void main(){
      vec3 d=normalize(world);
      float y=max(.001,d.y);
      float s=length(sun-d);
      vec3 c=mix(air(d),zenith,1.-exp(-y*3.6));
      vec2 uv=d.xz/(y+.09)*1.6;
      float cloud=fb(uv+vec2(clockT*.014,0.))+.11*fb(uv*6.);
      vec3 tint=mix(mist,zenith,.52)+sunlight*.19;
      if(region==1.){
        // The upper part of the Canadian landscape supplies only the distant ridge.
        // Its azimuth stays fixed as the driver turns. Foreground trees move independently.
        float az=atan(d.x,-d.z);
        vec2 ridgeUV=vec2(.75+.246*sin(az),.714+clamp(d.y,-.014,.44)*.643);
        vec3 ridge=texture2D(horizon,ridgeUV).rgb;
        float vapor=fb(d.xy*8.+d.z*3.+vec2(-.026,-.045)*clockT+cloud*1.5);
        vec3 smoke=mix(mist,zenith,smoothstep(.18,.78,vapor+y*.56));
        vec3 grade=tod==0.?vec3(1.,.96,.89):tod==1.?vec3(1.,.88,.8):vec3(.67,.46,.39);
        ridge=ridge*grade+(tod==0.?vec3(.12,.115,.095):vec3(.0));
        c=mix(ridge,smoke,.12+.29*smoothstep(.49,.8,vapor)+.58*smoothstep(.31,.44,y));
        c=mix(c,mist*.58,1.-smoothstep(.01,.185,d.y));
        gl_FragColor=vec4(radiance(c),1.);
        return;
      }else{
        c=mix(c,tint,smoothstep(.42,.77,cloud)*smoothstep(.0,.24,y));
        if(tod==2.)c+=smoothstep(.998,1.,hash(floor(d.xy*620.)))*smoothstep(.0,.4,y)*.75;
      }
      float disc=tod==1.?.031:.021;
      c+=sunlight*(.34*exp(-s*6.)+.47*exp(-s*24.)+1.9*(1.-smoothstep(disc,disc+.002,s)))*(tod==2.?.48:1.);
      float a=atan(d.x,-d.z);
      for(int i=0;i<3;i++){
        float k=float(i);
        float h=fb(vec2(a*4.,8.+3.*k))*.21+fb(vec2(a*35.,k*2.))*.018-.056-.028*k;
        h+=.006*n(vec2(320.*a,21.+k));
        if(region==3.)h*=smoothstep(-1.3,-.05,d.x);
        if(region==2.)h*=.43;

        vec3 hills=mix(air(d),zenith*.62,.25+k*.15)+sunlight*.11*halo(d);
        c=mix(c,hills,1.-smoothstep(h-.002,h+.002,d.y));
      }
      if(region==3. && d.y<.09){
        float district=exp(-pow(abs((a+.69)*4.),2.));
        float block=n(vec2(floor(a*107.),45.));
        float high=district*(.009+.046*pow(block,4.))-.005;
        if(d.y<high && d.y>-.011){
          c=mix(mist,zenith,(tod==1.?.32:.54)+block*.19);
          vec2 lightUV=vec2(a*640.,d.y*495.);
          float windowLight=step(.73,n(floor(lightUV)))*step(.32,fract(lightUV.x))*step(.39,fract(lightUV.y));
          if(tod!=0.)c+=vec3(1.,.68,.29)*(.1+windowLight)*district*(tod==2.?1.:.6);
        }
      }
      if(region==3. && d.y<-.01){
        vec2 ripples=vec2(d.x*11.,18.)/(-d.y+.031);
        float wave=fb(ripples+clockT*.29)+.23*n(ripples*3.-clockT*.41);
        c=mix(air(d),vec3(.06,.41,.53)*(ambient+.12),smoothstep(.0,.156,-d.y));
        c+=sunlight*pow(max(0.,dot(reflect(d,vec3(0.,1.,0.)),sun)),54.)*smoothstep(.32,.68,wave);
        c*=.61+wave*.56;
        c+=sunlight*.35*smoothstep(.72,.89,wave)*smoothstep(.03,.16,-d.y);
        if(tod==2.)c+=vec3(.69,.46,.16)*exp(-abs(a+.69)*4.)*smoothstep(.52,.81,wave);
      }
      gl_FragColor=vec4(radiance(c),1.);
    }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = 10
  return sky
}
