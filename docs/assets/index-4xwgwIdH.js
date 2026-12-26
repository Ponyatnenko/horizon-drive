import{B as Ce,V as B,a as Ze,b as rt,D as so,R as io,c as Ct,L as bt,d as go,e as Oe,M as ut,f as Ve,S as At,g as X,h as xo,T as Be,C as Lt,i as jt,F as ft,G as le,j as Ee,k as bo,W as wo,l as ao,m as yo,n as qe,o as mt,P as ye,p as Mo,q as $e,r as We,s as _o,t as ko,u as zo,v as De,H as Ft,U as So,w as no,x as ro,y as To,O as Po,z as Do,N as Ro,A as lo,E as Co,Q as co,I as Ao,J as Lo,K as ho,X as fo,Y as Pt,Z as jo,_ as qo,$ as Et,a0 as Uo,a1 as Vt,a2 as dt,a3 as Gt,a4 as Io,a5 as No,a6 as Fo,a7 as Eo,a8 as Vo}from"./three-7lYrwL0h.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const tt=new B;function ce(a,e,t,o,s,r){const l=2*Math.PI*s/4,d=Math.max(r-2*s,0),f=Math.PI/4;tt.copy(e),tt[o]=0,tt.normalize();const c=.5*l/(l+d),h=1-tt.angleTo(a)/f;return Math.sign(tt[t])===1?h*c:d/(l+d)+c+c*(1-h)}class lt extends Ce{constructor(e=1,t=1,o=1,s=2,r=.1){const l=s*2+1;if(r=Math.min(e/2,t/2,o/2,r),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:s,radius:r},l===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const f=new B,c=new B,h=new B(e,t,o).divideScalar(2).subScalar(r),u=this.attributes.position.array,m=this.attributes.normal.array,i=this.attributes.uv.array,p=u.length/6,n=new B,g=.5/l;for(let v=0,x=0;v<u.length;v+=3,x+=2)switch(f.fromArray(u,v),c.copy(f),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[v+0]=h.x*Math.sign(f.x)+c.x*r,u[v+1]=h.y*Math.sign(f.y)+c.y*r,u[v+2]=h.z*Math.sign(f.z)+c.z*r,m[v+0]=c.x,m[v+1]=c.y,m[v+2]=c.z,Math.floor(v/p)){case 0:n.set(1,0,0),i[x+0]=ce(n,c,"z","y",r,o),i[x+1]=1-ce(n,c,"y","z",r,t);break;case 1:n.set(-1,0,0),i[x+0]=1-ce(n,c,"z","y",r,o),i[x+1]=1-ce(n,c,"y","z",r,t);break;case 2:n.set(0,1,0),i[x+0]=1-ce(n,c,"x","z",r,e),i[x+1]=ce(n,c,"z","x",r,o);break;case 3:n.set(0,-1,0),i[x+0]=1-ce(n,c,"x","z",r,e),i[x+1]=1-ce(n,c,"z","x",r,o);break;case 4:n.set(0,0,1),i[x+0]=1-ce(n,c,"x","y",r,e),i[x+1]=1-ce(n,c,"y","x",r,t);break;case 5:n.set(0,0,-1),i[x+0]=ce(n,c,"x","y",r,e),i[x+1]=1-ce(n,c,"y","x",r,t);break}}static fromJSON(e){return new lt(e.width,e.height,e.depth,e.segments,e.radius)}}function po(a,e=!1){const t=a[0].index!==null,o=new Set(Object.keys(a[0].attributes)),s=new Set(Object.keys(a[0].morphAttributes)),r={},l={},d=a[0].morphTargetsRelative,f=new Ze;let c=0;for(let h=0;h<a.length;++h){const u=a[h];let m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const i in u.attributes){if(!o.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.'),null;r[i]===void 0&&(r[i]=[]),r[i].push(u.attributes[i]),m++}if(m!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(d!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const i in u.morphAttributes){if(!s.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;l[i]===void 0&&(l[i]=[]),l[i].push(u.morphAttributes[i])}if(e){let i;if(t)i=u.index.count;else if(u.attributes.position!==void 0)i=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;f.addGroup(c,i,h),c+=i}}if(t){let h=0;const u=[];for(let m=0;m<a.length;++m){const i=a[m].index;for(let p=0;p<i.count;++p)u.push(i.getX(p)+h);h+=a[m].attributes.position.count}f.setIndex(u)}for(const h in r){const u=Bt(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;f.setAttribute(h,u)}for(const h in l){const u=l[h][0].length;if(u===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[h]=[];for(let m=0;m<u;++m){const i=[];for(let n=0;n<l[h].length;++n)i.push(l[h][n][m]);const p=Bt(i);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;f.morphAttributes[h].push(p)}}return f}function Bt(a){let e,t,o,s=-1,r=0;for(let c=0;c<a.length;++c){const h=a[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=h.normalized),o!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const l=new e(r),d=new rt(l,t,o);let f=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const u=f/t;for(let m=0,i=h.count;m<i;m++)for(let p=0;p<t;p++){const n=h.getComponent(m,p);d.setComponent(m+u,p,n)}}else l.set(h.array,f);f+=h.count*t}return s!==void 0&&(d.gpuType=s),d}const R=(a,e=0,t=1)=>Math.min(t,Math.max(e,a)),Go=(a,e,t)=>a+(e-a)*t,be=(a,e,t,o)=>Go(a,e,1-Math.exp(-t*o)),Ae=a=>()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),{sin:$,cos:ke,abs:Le}=Math,Bo=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([a,e,t,o,s,r,l,d,f,c,h])=>({grip:a,width:e,rough:t,scale:o,particles:s,count:r,height:l,range:d,crown:f,fog:c,sunset:h}));class uo{constructor(e=0){this.id=e,this.profile=Bo[e];const{grip:t,width:o,rough:s,scale:r}=this.profile;Object.assign(this,{grip:t,width:o,rough:s,scale:r}),this.obstacles=new Map}defect(e,t){if(this.id===0)return R((Le(e)-10)*.33)*R(($(e*.039+$(e*.097)+t*.22)+.32*ke(e*.27-t*.5)-1.02)*3);const o=Math.floor((e+10)/20),s=$(o*57.74+this.id*83.9),r=(e-o*20-s*5)/(1.03+.64*ke(o*13)),l=(t-2.55*$(o*3.54+this.id)-.18*r)/(.61+.24*s);return R(1-r*r-l*l)*(.58+.4*$(o*17.13))}ice(e,t){return this.id===0?R((Le(e)-10)*.33)*R(($(e*.096+$(.27*e)*.28)-.72+.16*ke(1.7*t+e*.7))*4):0}water(e,t){const o=R(($(.43*e+1.6*t+.57*$(e*.15))+ke(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,o){const s=t-this.x(e),r=Le(s)-this.width,l=R((r+.36)*1.25),d=this.ice(e,s)*(1-l),f=this.water(e,s),c=this.id===0?Math.max(this.defect(e,s)*.12,R((r+.17)*.86)*(.8+.18*$(e*.2))):l*.21+f*.14;o.height=this.y(e,t),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],d>.5&&(o.material="ice"),f>.3&&(o.material="water"),l>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*l-.47*d-.31*f),Object.assign(o,{depth:c,water:f,loose:l,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*ke(t*.019)+6.5*ke(t*.036+this.id)+32*$(t*.008+this.id)+2.4*$(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*ke(e*.014+this.id)+.72*$(e*.037)+1.2*ke(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*$(e*.033+this.id)}y(e,t){const o=t-this.x(e),s=Le(o),r=Math.max(0,s-this.width);let l=this.height(e)+this.bank(e)*R(o,-6,6);if(!r){const h=Le(Le(Le(o+.12*$(e*.19))-this.width*.47)-.78),u=Math.exp(-h*h*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),m=this.id===0?.089*this.defect(e,o):0,i=this.id===0?0:this.defect(e,o)*(this.id===3?.021:.051);return l+R((this.width-s)*2)*(this.rough*.009*($(1.7*e+o)+$(.78*e-o))-.052*this.water(e,o)-u+m-i)}if(this.id===3&&o<0)return l-Math.max(0,r-1)*1.5;const d=$(e*.46+s)*.13+$(.11*e-s*.63)*.28+$(.026*e+s*.31)*.46,f=this.id===3?.6:this.id===2?.012:.13,c=this.id===0?.68+.21*$(.2*e):.06;return l+R(r*.9)*(d*(this.id===2?.34:1)+c)+Math.max(0,r-3)*f*(1+$(e*.05+o*.1)*.44)}}const Wo=a=>new B(...a.match(/../g).map(e=>parseInt(e,16)/255)),Oo=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function $o(){const a=Ae(5482),e=new so(Uint8Array.from({length:256*256},()=>a()*255),256,256,io);e.wrapS=e.wrapT=Ct,e.generateMipmaps=!0,e.magFilter=bt,e.minFilter=go,e.needsUpdate=!0;const t={};for(const[o,s]of Object.entries({shade:0,sunPixel:0,sunDepth:null,sunView:new ut,roll:0,rangeLimit:255,chase:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new B(0,-1e3,0)),lampWarmth:0,sun:new B,eye:new B,facing:new Oe,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Oe}))t[o]={value:s};return t}function Ho(a,e,t){const o=e.id,[s,r,l,d]=Oo[o][t].split(" ").map(Wo),f=[.77,e.profile.sunset,-.31][t];a.sun.value.set(f,[.69,.105,.32][t],-1).normalize(),a.zenith.value=s,a.mist.value=r,a.ambient.value=l,a.sunlight.value=d,a.density.value=e.profile.fog*[.78,1,1.21][t],a.region.value=o,a.tod.value=t,a.halfWidth.value=e.width}const J=`
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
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
    if(region==1.)glow+=vec3(.49,.12,.021)*smoothstep(.27,.85,n(p.xz*.09+clockT*.026));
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
      f*=mix(.52,.88,layer);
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

`;function Xo(a,e){const t=new Ve(new At(440,32,20),new X({uniforms:{...a,horizon:{value:new Be().load(e)}},side:xo,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:J+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function He(a,e,t){const o=document.createElement("canvas");o.width=a,o.height=e,t(o.getContext("2d"),a,e);const s=new Lt(o);return s.colorSpace=jt,s.anisotropy=4,s}function Wt(a=!1){return He(512,256,(e,t,o)=>{const s=Ae(8559),{sin:r}=Math,l=e.createImageData(t,o);for(let d=0;d<t*o;d++){const f=d%t,c=d/t|0,h=c+5*r(f*.023+c*.07)+3*r(f*.02)+4*r(.034*c),u=a?74+5*r(h*.94)+7*r(h*.48+1.5*r(.034*f))+17*r(h*.124)+s()*10:29+s()**3*24;l.data.set(a?[u*1.28,u*.68,u*.36,255]:[u,u*1.03,u*1.11,255],d*4)}if(e.putImageData(l,0,0),a){const d=e.createLinearGradient(0,0,0,o);d.addColorStop(0,"#0009"),d.addColorStop(.2,"#fff2"),d.addColorStop(.63,"#0001"),d.addColorStop(1,"#000a"),e.fillStyle=d,e.fillRect(0,0,t,o)}})}function Zo(a){return He(512,512,(e,t,o)=>{e.translate(256,256);const s=(d,f)=>{e.fillStyle=f,e.beginPath(),e.arc(0,0,d,0,Math.PI*2),e.fill()},r=(d,f,c,h,u="#ffedcd")=>{e.font="500 "+h+"px Arial",e.fillStyle=u,e.textAlign="center",e.textBaseline="middle",e.fillText(d,f,c)};s(255,"#3b3d42"),s(248,"#080909");const l=e.createLinearGradient(0,-242,0,242);if(l.addColorStop(0,"#0c0b0a"),l.addColorStop(.52,"#242325"),l.addColorStop(1,"#141315"),s(238,l),a<2){const d=a?35:48;for(let f=0;f<=d;f++){const c=-2.29+4.58*f/d,h=f%(a?5:4)===0;e.save(),e.rotate(c),e.fillStyle=a&&f>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,h?6:3,h?25:13),e.restore(),h&&r(a?f/5:f*5,Math.sin(c)*163,-Math.cos(c)*163,31)}if(r(a?"1/min × 1000":"km/h",0,57,20),!a)r("H O R I Z O N",0,-86,16);else{e.save(),e.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let f=0;f<12;f++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}}else{for(let d=0;d<3;d++){const f=d*2.094;e.save(),e.rotate(f),e.translate(0,-80);for(let c=-5;c<=5;c++)e.save(),e.rotate(c*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,c%5?3:6,c%5?9:22),e.restore();e.rotate([.48,.78,-.15][d]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),e.restore()}r("E    1/2    F",0,-161,22),r("°C",-81,14,24),r("OIL",91,13,22)}})}function Yo(){const a=He(384,96,()=>{}),e=a.image.getContext("2d");let t="";function o(s,r,l){const d=s.reverse?"R":"D"+s.gear,f=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),c=d+f+r+l;if(t===c)return;t=c;const h=e;h.fillStyle="#070808",h.fillRect(0,0,384,96),h.fillStyle=l?"#ffba62":"#f9edcf",h.font="bold 66px Arial",h.textAlign="center",h.fillText(d,51,71),h.fillStyle="#393735",h.fillRect(101,9,4,78);let u=131;h.font="bold 59px monospace";for(const m of f)h.fillStyle=l?"#ffaa52":"#f6e7c9",h.fillText(m,u,69),u+=m==="."?16:37;if(r){h.lineWidth=5,h.strokeStyle=r===2?"#56aeff":"#59e493",h.beginPath(),h.moveTo(347,27),h.bezierCurveTo(383,25,383,72,347,70),h.closePath();for(let m=0;m<4;m++)h.moveTo(341,29+12*m),h.lineTo(317,(r===2?29:37)+12*m);h.stroke()}a.needsUpdate=!0}return{map:a,update:o}}const at=.323,ne=[1.29,-1.51],vt=.77,Ot=ne[0]-ne[1];function Ko(a,e,t){if(e<0)return 0;const o=Math.tan(a)/Ot;return Math.atan(Ot*o/(1-t*o))}function Q(a){const e=[],t=a[0].length;for(let s=1;s<a.length;s++)for(let r=1;r<t;r++){const l=s*t+r;e.push(l-t-1,l-1,l,l-t-1,l,l-t)}const o=new Ze;return o.setAttribute("position",new ft(a.flat(2),3)),o.setIndex(e),o.computeVertexNormals(),o}const ot=a=>.896-.052*(a/2.31)**6-.073*(a/2.31)**38,yt=a=>.907+.026*a-.051*(a/2.31)**8,ze=a=>.749+.019*a,Mt=a=>.534+.011*a,Qo=a=>a.slice().reverse().map(([e,t,o])=>[-e,t,o]),$t=(a,e)=>a.map(([t,o,s])=>[t*e,o,s]);function Jo({add:a,bead:e,box:t,paint:o,seal:s,chrome:r,grey:l,cladding:d,gold:f}){const c=[],h=[],u=[],m=[];for(let i=0;i<=210;i++){const p=-2.31+i*.022,n=ot(p),g=yt(p),v=Math.min(...ne.map(F=>Math.abs(p+F))),x=p<-ne[0]-.39||p>-ne[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(v/.393)**2)),b=.025*Math.max(0,1-(v/.59)**2),S=ze(p)+.033,T=[[n-.078,x,p],[n-.009,x+.005,p],[n+b,x+.019,p],[n+b,Math.max(x+.021,.577+.017*p),p],[n+b*.76,ze(p)-.012,p],[n+.006+b*.63,ze(p),p],[n+.004+b*.54,ze(p)+.012,p],[n-.006,S,p],[n-.019,g-.042,p],[n-.042,g-.018,p],[n-.082,g-.008,p],[n-.15,g-.006,p],[n-.177,g-.001,p],[n-.235,g+.002,p],[.427,g+.011,p],[.396,g+.011,p],[.361,g+.008,p]];c.push([...T,[0,g+.014,p],...Qo(T)]),i%3===0&&(h.push([n-.032,g-.026,p]),u.push([n+.006+b*.63,ze(p),p]),(p<-.97||p>1.64)&&m.push([n-.152,g-.005,p]))}a(Q(c),o);for(const i of[c[0],c.at(-1)]){const p=i.slice(7,-7);a(Q([p,p.map(([n,,g])=>[n,.48,g])]),o)}t(0,.425,0,1.25,.49,4.47,s,.067);for(const i of[-1,1]){const p=b=>$t(b,i);e(p(h),.0035,r),e(p(u),.0029,s);for(const b of[-1,1])e(p(m.filter(S=>S[2]*b>0)),.0036,s);for(const b of ne){const S=[],T=[];for(let F=0;F<=52;F++){const C=Math.PI*F/52,E=(V,Y,H)=>{const y=-b+V*Math.cos(C),P=.219+Y*Math.sin(C),M=Math.max(0,.36-P)*.26;return[i*(ot(y)+H-M),P,y]};S.push([E(.392,.504,.019),E(.399,.518,.028),E(.417,.533,.023),E(.445,.546,.009)]),T.push([E(.389,.501,.017),E(.389,.501,-.31),E(0,0,-.31)])}a(Q(S.slice(10,-10)),o),a(Q(S.slice(0,11)),d),a(Q(S.slice(-11)),d),a(Q(T),s)}const n=[],g=[],v=[];for(let b=0;b<=38;b++){const S=b/38,T=(F,C)=>{const E=.405*Math.sqrt(1-((F-.208)/.53)**2),V=-ne[0]+E+(ne[0]-ne[1]-2*E)*S;return[i*(ot(V)+C),F+.011*V,V]};n.push([T(.208,-.033),T(.22,.001),T(.26,.014),T(.38,.021),T(.51,.018),T(.54,.01),T(.55,0)]),g.push([T(.486,.018),T(.49,.025),T(.522,.025),T(.526,.018)]),v.push([T(.526,.017),T(.531,.026),T(.539,.026),T(.543,.012)])}a(Q(n),d),a(Q(g),s),a(Q(v),r);for(const b of[-.813,.209,1.086]){const S=b>1,T=[[.821,yt(b)+.004,b+.03],[.87,yt(b)-.021,b+.018],[.895,ze(b)+.035,b],[.908,ze(b),b],[.909,.61,b-.011],[.915,Mt(b)+.02,b-.018],[.924,Mt(b)-.001,b-.021],[.925,Mt(b)-.045,b-.025],[.923,.454,b-.032],[.919,.373,b-(S?.061:.034)],[.907,.262,b-(S?.086:.038)],[.883,.225,b-(S?.092:.043)]];e(p(T),.0042,s)}for(const b of[.039,.914]){const S=ze(b)+.033;t(.906*i,S,b,.032,.053,.19,s,.014),t(.922*i,S+.008,b,.024,.022,.159,l,.01),t(.935*i,S+.014,b,.006,.006,.132,r,.003),t(.936*i,S+.002,b+.063,.007,.011,.01,r,.003)}t(i*ot(-1.894),.679,-1.894,.026,.035,.096,s,.011),t(i*(ot(-1.894)+.011),.679,-1.894,.021,.027,.085,f,.009),t(i*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,t(i*.906,.976,-.713,.219,.065,.126,s,.032);const x=t(i*.993,1.018,-.72,.208,.132,.177,o,.055);x.rotation.y=i*.19,t(i*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=i*.19,t(i*1.006,1.02,-.618,.172,.095,.012,r,.006).rotation.y=i*.19}for(const i of[-1,1]){const p=[];for(let g=0;g<=12;g++){const v=g*Math.PI/24;p.push([.708+.184*Math.sin(v),2.181+.216*Math.cos(v),Math.sin(v),Math.cos(v)])}p.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,i===1?1.91:1.69,1,0]);const n=(g,v)=>{const x=p.map(([b,S,T,F],C)=>g.map(([E,V])=>{const Y=i===1?-ne[1]:ne[0],H=C===p.length-1?Y+.392*Math.sqrt(1-((E-.208)/.53)**2):S,y=E+.011*H*i;return[b+T*V,y,i*(H+F*V)]}));a(Q([...x.slice(1).reverse().map(b=>$t(b,-1)),...x]),v)};n([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],d),n([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),n([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],r),n([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function es({box:a,add:e,seal:t,chrome:o,grey:s,gold:r},l,d,f){for(const c of[-1,1]){const h=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],u=(i,p,n,g,v,x=0)=>{const b=i.map(([S,T])=>{const F=Math.max(0,Math.min(1,(S-.765)*11)),C=(E,V)=>[c*(S+E*F),p+V,v*(T+E*(1-F))];return[C(x-.018,-n*.5),C(x-.004,-n*.496),C(x,-n*.33),C(x+.003,0),C(x-.001,n*.37),C(x-.008,n*.5),C(x-.033,n*.5)]});e(Q(b),g)};u(h,.641,.207,t,-1,-.004),u(h,.642,.161,r,-1,.009);for(let i=0;i<3;i++)u(h,.603+.037*i,.004,s,-1,.013);a(c*.53,.641,-2.314,.402,.226,.088,t,.024),a(c*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[i,p]of[[.426,.143],[.611,.211]])a(c*i,.643,-2.373,p,.181,.021,l,.01);a(c*.503,.643,-2.386,.006,.178,.005,s);const m=[[.347,2.336],[.364,2.36],[.502,2.36],...h];u(m,.69,.232,t,1);for(let i=0;i<5;i++)u(m,.607+i*.043,.039,i===4?r:d,1,.013);a(.426*c,.736,2.378,.128,.033,.015,f,.007),a(.67*c,.451,2.436,.14,.027,.01,d,.004),a(.537*c,.535,2.401,.094,.014,.025,s,.005)}}function ts(a,{add:e,box:t,finish:o,finishMat:s,tyre:r,grey:l,seal:d,chrome:f}){const c=new le,h=s(10330789,.28),u=s(2237222,.023);function m(i,p){const n=i.map(([g,v])=>new Oe(v,g));e(new bo(n,64),p,[0,0,0],c).rotation.z=-Math.PI/2}m([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(i=>[[i-.004,at],[i-.003,.315],[i+.003,.315],[i+.004,at]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],r);for(const i of[.224,.229,.271,.288])m([[.106,i-.002],[.111,i],[.107,i+.002]],u);m([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],d),m([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],f),m([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],h),m([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],l),m([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],h),m([[.105,0],[.105,.041],[.1,.044]],l),m([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],f);for(let i=0;i<15;i++){const p=i*2*Math.PI/15,n=(x,b)=>[x,b*Math.cos(p),b*Math.sin(p)],g=new Ce(.023,.084,.042,1,4,1),v=g.attributes.position;for(let x=0;x<v.count;x++){const b=v.getY(x),S=v.getZ(x);v.setXYZ(x,v.getX(x)-.008*Math.cos(66*b),b,S*(.82+Math.pow(b/.043,2)*.41))}g.computeVertexNormals(),e(g,h,n(.086,.15),c).rotation.x=p,i%3===0&&(e(new Ee(.014,.014,.004,14),d,n(.104,.074),c).rotation.z=Math.PI/2,e(new Ee(.009,.009,.008,6),f,n(.107,.074),c).rotation.z=Math.PI/2)}for(let i=0;i<56;i++)for(const p of[-1,1]){const n=i*Math.PI/28;t(p*.077,.321*Math.cos(n),.321*Math.sin(n),.043,.003,.006,d,0,c).rotation.set(n,p*.34,0,"XYZ")}return o(c),ne.flatMap((i,p)=>[-vt,vt].map((n,g)=>{const v=new le,x=c.clone();return v.position.set(n,at,-i),x.scale.x=Math.sign(n),v.add(x),a.add(v),{pivot:v,rim:x,index:p*2+g}}))}const os=(...a)=>new B(...a);function _t(a){const e=new Map;for(const t of[...a.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry;o.deleteAttribute("uv"),o.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o),a.remove(t)}for(const[t,o]of e){const s=po(o);a.add(new Ve(s,t)),o.forEach(r=>r.dispose())}}class ss{constructor(e,t){this.root=new le,this.root.visible=!1,e.scene.add(this.root);const o=this.body=new le;this.root.add(o),this.capture=new wo(256,{generateMipmaps:!0,minFilter:ao}),this.probe=new yo(.18,520,this.capture),this.next=0;const s=(y,P=.04,M=0)=>new X({uniforms:{...t,paint:{value:new We(y).convertLinearToSRGB()},shine:{value:M},gloss:{value:P},surround:{value:this.capture.texture}},side:$e,vertexShader:`varying vec3 P,N,localPos;
    void main(){localPos=position;P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:J+`
    uniform samplerCube surround;
    uniform vec3 paint;
    uniform float gloss,shine;
    varying vec3 P,N,localPos;
    void main(){
      vec3 norm=normalize(N),V=normalize(cameraPosition-P);
      if(dot(norm,V)<0.)norm=-norm;
      vec3 R=reflect(-V,norm);
      float f=pow(1.-sat(dot(V,norm)),4.);
      vec3 env=sRGBTransferOETF(textureCube(surround,R,gloss>.65?.15:1.18)).rgb;
      // Two lobes for metallic base and clear lacquer, with a grazing sky reflection.
      float lacquer=step(.4,gloss)*(1.-step(.7,gloss));
      float soft=pow(sat(dot(R,sun)),21.);
      float horizon=exp(-abs(R.y-.085)*6.);
      float shade=mix(.48,1.,shadow(P));
      float spec=pow(sat(dot(R,sun)),190.);
      vec3 light=ambient*(.48+.36*norm.y)+sunlight*sat(dot(norm,sun))*.57;
      vec3 local=vec3(0.);
      if(tod!=0.)for(int i=0;i<5;i++){
        vec3 d=street[i]-P;
        local+=vec3(1.,.54,.21)*exp(-.012*dot(d,d))*(.56+pow(sat(dot(R,normalize(d))),67.)*4.);
      }
      vec3 c=paint*(light*mix(1.,shade,.55)+local)+paint*shine;
      c+=lacquer*(sunlight*soft*.13*shade+mist*horizon*.108);
      if(region==1.)c+=paint*vec3(.61,.185,.024)*(.55+.45*sin(P.x+clockT*2.));
      float fluting=.78+.22*cos(P.y*294.);
      if(paint.r>paint.g*2.6)c*=fluting;
      if(abs(gloss-.29)<.001){
        float d=abs(localPos.x);
        vec2 q=vec2((d-(d<.5?.426:.611))/(d<.5?.072:.107),(localPos.y-.643)/.09);
        float ring=length(q);
        float activeLamp=d>.5?min(1.,shine):max(0.,shine-1.);
        float lens=.63+.16*cos(q.y*5.+.6)+.09*cos(7.*ring)+.15*cos(d*460.)+.06*cos(q.y*28.);
        c=paint*light*lens+env*.17+vec3(1.,.89,.635)*activeLamp*(1.15*exp(-1.9*ring*ring)+.51+.13*cos(d*460.));
      }
      if(abs(gloss-.16)<.001)c+=vec3(.52,.029,.006)*shine*exp(-80.*pow(abs(abs(localPos.x)-.61),2.))*fluting;
      c+=gloss*(env*(.51+f*.87)+spec*sunlight*shade+local*.35);
      float transmission=abs(gloss-.73)<.002?(.45+.46*f):1.;
      gl_FragColor=vec4(radiance(c),transmission);
    }`}),r=s(4413801,.53),l=s(462613,.73),d=s(461067,.055),f=s(6514542,.91),c=s(3356989,.17),h=s(1513241,.014),u=s(3490634,.26),m=s(14444820,.15,.08),i=s(14278874,.31,.06),p=this.red=s(10096907,.16,.37),n=this.head=s(13289647,.29),g=this.reverse=s(12101007,.21),v=(y,P,M=[0,0,0],I=o)=>{const q=new Ve(y,P);return q.position.set(...M),I.add(q),q},x=(y,P,M,I,q,j,G,ie=0,xe)=>v(ie?new lt(I,q,j,2,ie):new Ce(I,q,j),G,[y,P,M],xe);function b(y,P,M){const I=y.map(q=>os(...q));v(new _o(new ko(I),Math.max(8,I.length*3),P,7,!1),M)}const S={add:v,box:x,bead:b,finish:_t,finishMat:s,paint:r,chrome:f,grey:c,seal:d,gold:m,cladding:u,tyre:h};Jo(S),this.wheels=ts(this.root,S),l.transparent=!0,l.depthWrite=!1,l.forceSinglePass=!0;const T=s(4798772,.045);x(0,.92,.23,1.535,.069,2.13,d,.03),x(0,.971,-.696,1.411,.104,.408,c,.046),x(0,.991,1.135,1.384,.147,.405,T,.056);for(const y of[-1,1])x(y*.394,1.026,.319,.538,.327,.15,T,.063).rotation.x=.16,x(y*.394,1.222,.372,.341,.17,.139,T,.056),x(y*.394,1.113,1.18,.321,.139,.143,T,.047);const F=new le;o.add(F),F.position.set(-.378,.967,-.42),F.rotation.x=-.34,this.steering=new le,F.add(this.steering),v(new qe(.172,.017,12,56),d,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,d,.015,this.steering),x(0,-.016,0,.151,.111,.046,c,.022,this.steering);for(const y of[-1,1])x(y*.078,-.091,0,.03,.139,.031,d,.012,this.steering).rotation.z=y*.51;_t(this.steering),x(0,1.29,-.437,.252,.079,.036,d,.012),x(0,1.028,1.33,.238,.046,.076,d,.018),x(0,1.036,1.369,.212,.021,.013,p,.005);const E=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([y,P,M])=>Array.from({length:25},(I,q)=>{const j=q/12-1;return[M*j,P+.031*(1-j*j),y+(y<0?1:-1)*.052*j*j]}));v(Q(E.slice(0,3)),l),v(Q(E.slice(-3)),l),v(Q(E.slice(2,-2).map(y=>y.map(([P,M,I])=>[P,M+.012,I]))),r);for(let y=0;y<10;y++){const P=(y+.6)/10,M=E.at(-3).map((I,q)=>I.map((j,G)=>j+(E.at(-2)[q][G]-j)*P+(G===1?.005:0)));b(M,.0013,c)}for(const y of[-1,1]){const P=j=>j.map(([G,ie,xe])=>[G*y,ie,xe]),M=E.map(j=>j[24]),I=M.map(([,j,G])=>[.816,.912+.026*G,G]);v(Q(M.map((j,G)=>P([j,I[G]]))),l),b(P(M),.028,r),b(P(M.map(([j,G,ie])=>[j+.018,G-.015,ie])),.008,f),b(P(I),.019,d),b(P(I.map(([j,G,ie])=>[j+.023,G,ie])),.007,f);const q=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];v(Q(q.map(P)),r),b(P(q[0]),.012,d),b(P(q[1]),.015,r);for(const j of[.183,.244]){const G=[.827,.917,j],ie=[.699,1.406,j+.035];b(P([G,ie]),.009,d)}v(Q([P([[.827,.917,.183],[.699,1.406,.218]]),P([[.827,.917,.244],[.699,1.406,.279]])]),d),b(P([[.831,.931,.844],[.721,1.368,.73]]),.01,d),b(P([[.827,.945,1.054],[.724,1.364,.854]]),.004,f),b(P([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,d)}es(S,n,p,g),this.wiper=new le,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new le,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,d,.006,this.arm),x(-.465,.009,0,.581,.007,.009,c,0,this.arm),x(0,.38,-2.444,.525,.135,.013,d,.006),x(0,.294,-2.405,.739,.068,.021,d,.009);for(let y=-1;y<=1;y++)x(0,.287+y*.017,-2.419,.67,.005,.009,c);for(const y of[-1,1])x(y*.574,.308,-2.407,.268,.069,.02,d,.009),x(y*.574,.308,-2.418,.241,.048,.012,i,.006);x(0,.654,-2.335,.684,.336,.094,f,.039),x(0,.656,-2.387,.623,.282,.017,d,.008);for(let y=0;y<8;y++)x(0,.534+y*.034,-2.398,.606,.009,.008,f);x(0,.654,-2.404,.017,.274,.011,f),x(0,.686,2.334,.65,.205,.051,c,.018),x(0,.807,2.345,.668,.022,.036,f,.01);const V=He(512,112,y=>{y.fillStyle="#e5e1d5",y.fillRect(0,0,512,112),y.font="bold 72px Arial",y.fillStyle="#1b2631",y.textAlign="center",y.fillText("HORIZON",256,82)}),Y=new mt({map:V});for(const y of[-1,1])v(new ye(.492,.109),Y,[0,y>0?.68:.38,y>0?2.365:-2.452]).rotation.y=y>0?0:Math.PI;for(const y of[-.602,-.518])v(new Ee(.038,.038,.25,32,1,!0),f,[y,.197,2.289]).rotation.x=Math.PI/2,v(new Ee(.033,.033,.22,32),d,[y,.197,2.297]).rotation.x=Math.PI/2,v(new qe(.035,.003,8,28),f,[y,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,f,.009);for(const[y,P]of[[-2.335,.87],[2.322,.875]])b([[-.048,P,y],[-.016,P+.04,y],[.002,P+.011,y],[.017,P+.024,y],[.047,P,y]],.005,f),b([[-.048,P,y],[.047,P,y]],.004,f),v(new At(.011,12,8),m,[.011,P+.031,y]);_t(o);const H=He(128,256,y=>{y.filter="blur(9px)",y.fillStyle="#000e",y.fillRect(17,18,94,220)});v(new ye(2.63,5.42),new mt({map:H,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,o,s,r,l){const d=o.road,f=Math.cos(o.yaw),c=Math.sin(o.yaw);this.root.position.set(o.x,d.y(o.s,o.x),-o.s),this.root.rotation.set(d.grade(o.s)*f+d.bank(o.s)*c,-o.yaw,d.bank(o.s)*f-d.grade(o.s)*c,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-l,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:h,rim:u,index:m}of this.wheels){const i=o.wheels[m];h.rotation.y=-i.steering,u.rotation.x=i.rotation;const p=o.s+i.a*f-i.b*c,n=o.x+i.a*c+i.b*f,g=this.root.position.y+this.root.rotation.x*i.a+this.root.rotation.z*i.b;h.position.y=at-.004+Mo.clamp(d.y(p,n)-g,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,r>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=r+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}const is=`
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
  }`,mo=`
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`,as=J+mo+`
  // Restrict the scattering integral to the segment in front of opaque geometry.
  uniform float outside;
  void main(){
    vec3 delta=unproject(v,texture2D(depthMap,v).r)-origin;
    float dist=length(delta);
    vec3 ray=delta/max(.001,dist);
    float facingSun=pow(max(dot(sun,ray),0.),10.);
    vec3 c=vec3(0.);
    float reach=min(dist,beams>1.5?62.:39.);
    if(beams>0. && (tod!=0.||region==1.) && (outside>.5||dot(ray.xz,facing)>.32)){
      int count=quality>2.?10:6;
      float stride=reach/float(count);
      float start=.5+.54*(hash(floor(gl_FragCoord.xy))-.5);
      for(int i=0;i<10;i++){
        if(i>=count)break;
        vec3 p=origin+ray*((float(i)+start)*stride);
        vec3 d=p-eye;
        float z=dot(d.xz,facing);
        if(z<2.18)continue;
        float h=d.y-grade*z;
        float dust=region==0.?snowDrift(p):0.;
        float medium=.55+5.8*dust+.45*exp(-abs(h+1.)*2.);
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
    if(tod!=2.&&quality>1.&&facingSun>.03){
      float light=0.;
      float len=min(74.,dist);
      for(int i=0;i<5;i++){
        vec3 point=origin+ray*((float(i)+.5)*len*.2);
        light+=shadow(point);
      }
      c+=radiance(sunlight)*facingSun*light*.012*(1.-exp(-len*density));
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
  }`,ns=mo+`
  uniform sampler2D cabinImage,film,flare,history;
  uniform float outside,mode,quality,pan,blade,speed,gain,t,shutter;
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
    vec2 windowUV=vec2(uv.x+tan(pan)*px.x/px.y*.74,uv.y);
    vec4 glass=texture2D(film,clamp(windowUV,0.,1.));
    float mask=(1.-outside)*min(.63,glass.a)*gain*(1.-smoothstep(.45,.5,abs(windowUV.x-.5)));
    vec2 slope=vec2(dFdx(mask),dFdy(mask));
    vec2 sceneUV=uv+slope*.017;
    vec3 scene=moving(sceneUV);
    vec3 glow=quality>1.?texture2D(flare,sceneUV).rgb:vec3(0.);
    if(mode>0.){
      vec2 shift=d*r*px*(1.6+speed*6.);
      scene.r=mix(scene.r,texture2D(frame,sceneUV+shift).r,.28);
      scene.b=mix(scene.b,texture2D(frame,sceneUV-shift).b,.28);
    }
    scene+=glow;
    vec3 residue=sRGBTransferEOTF(glass).rgb*(.14+.63*scene+glow*1.7);
    scene=mix(scene,residue,mask)+max(0.,slope.y-slope.x)*(.045+scene*.52);
    vec2 delta=vec2(windowUV.x,1.-windowUV.y)*vec2(960.,540.)-vec2(487.,338.);
    vec2 axis=-vec2(cos(blade),sin(blade));
    float len=dot(delta,axis);
    float side=dot(delta,vec2(-axis.y,axis.x));
    float bladeDist=abs(side)-mix(2.3,3.4,step(74.,len));
    if(outside==0. && len>0. && len<383.)
      scene=mix(scene,vec3(.003+.015*smoothstep(1.,3.,side)),1.-smoothstep(-.6,.6,bladeDist));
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
  }`;class rs{constructor(e,t,o){this.hdr=e.extensions.has("EXT_color_buffer_float"),this.camera=new zo,this.u={...t,...o};for(const[l,d]of Object.entries({frame:null,depthMap:null,cabinImage:null,flare:null,history:null,dt:0,resetMeter:1,shutter:0,origin:new B,inverseVP:new ut,previousVP:new ut}))this.u[l]={value:d};const s=new ye(2,2),r=l=>{const d=new Ve(s,new X({uniforms:this.u,fragmentShader:l,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}"}));return d.frustumCulled=!1,d};this.meter=r(is),this.shafts=r(as),this.finish=r(ns),this.history=[0,1].map(()=>new De(1,1,{depthBuffer:!1,type:this.hdr?Ft:So})),this.u.history.value=this.history[0].texture,this.valid=!1}prepare(e,t,o){const s=this.u;e.getDrawingBufferSize(s.px.value);const{x:r,y:l}=s.px.value,d=s.quality.value,f=this.hdr&&d>=2,c=d===3&&r*l<24e5?2:0,h=[r,l,d,c].join(":");if(this.key!==h){for(const i of[this.world,this.cabin,this.air])i?.dispose();this.key=h;const u=f?{type:Ft}:{colorSpace:jt};this.world=new De(r,l,{...u,depthTexture:new no(r,l)}),this.cabin=new De(r,l,{...u,samples:c});const m=d===3?3:4;this.air=new De(Math.ceil(r/m),Math.ceil(l/m),{...u,depthBuffer:!1}),s.frame.value=this.world.texture,s.depthMap.value=this.world.depthTexture,s.cabinImage.value=this.cabin.texture,s.flare.value=this.air.texture,this.valid=!1}s.px.value.set(1/r,1/l),s.origin.value.copy(t.position),t.updateMatrixWorld(),s.inverseVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),s.dt.value=o,s.resetMeter.value=+!this.valid,s.shutter.value=this.valid&&o>0&&o<.08?Math.min(.52,.006/o):0,this.valid||s.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}compose(e,t){const o=this.u;(o.dt.value>0||!this.valid)&&(e.setRenderTarget(this.history[1]),e.render(this.meter,this.camera),this.history.reverse(),o.history.value=this.history[0].texture),o.quality.value>=2&&(e.setRenderTarget(this.air),e.render(this.shafts,this.camera)),e.setRenderTarget(null),e.render(this.finish,this.camera),o.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.valid=!0}}class ls{constructor(e,t){const o=document.createElement("canvas");o.width=960,o.height=540,this.ctx=o.getContext("2d");const s=new Lt(o);s.generateMipmaps=!1,s.minFilter=bt,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:s},px:{value:new Oe},mode:{value:0},gain:{value:1},t:{value:0}},this.lens=new rs(e,t,this.u),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.lens.valid=!1}wipe(){this.wiping=!0}update(e,t,o,s,r){if(e===0)return;const l=this.ctx,d=o.road.id,f=t.glass/100,c=r.some(m=>m.type==="hit"||m.depth>.09&&m.wheel<2),h=[14,8,2,.75,73][d]+(c?170:0);let u=!1;if(d===4&&f)for(let m=this.drops.length-1;m>=0;m--){const i=this.drops[m];l.save(),l.globalCompositeOperation="destination-out",l.fillStyle="#ffffffda",l.beginPath(),l.arc(i.x,i.y,i.r+1.5,0,7),l.fill(),l.restore(),i.y+=e*(i.r*8-o.speed*.44),i.x+=e*(Math.sin(i.y*.08)*4-o.v);const p=Math.atan2(338-i.y,487-i.x),n=Math.hypot(338-i.y,487-i.x);if(i.y>355||i.y<0||i.x<0||i.x>960||this.wiping&&Math.abs(p-this.angle-.1)<e*11&&n>74&&n<384){this.drops.splice(m,1);continue}for(let g=0;g<m;g++){const v=this.drops[g];if((i.x-v.x)**2+(i.y-v.y)**2<(i.r+v.r)**2){i.r=Math.min(7,Math.hypot(i.r,v.r)),this.drops.splice(g,1),m--;break}}l.fillStyle="#cceeff59",l.strokeStyle="#edfaff85",l.lineWidth=.8,l.beginPath(),l.ellipse(i.x,i.y,i.r,i.r*1.2,0,0,7),l.fill(),l.stroke(),u=!0}if(f)for(let m=Math.random();m<e*h;m++){const i=Math.random()*960,p=Math.random()*340,n=.65+Math.random()**3*(c?7:2.4);if(d===4&&!c&&n>1.8&&this.drops.length<62){this.drops.push({x:i,y:p,r:n});continue}l.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][d],c&&d===4&&(l.fillStyle="#522d1980"),l.beginPath(),l.ellipse(i,p,n,n*(d===4?1.6:.83),0,0,Math.PI*2),l.fill(),d===4&&(l.strokeStyle="#edfaff9a",l.lineWidth=.85,l.beginPath(),l.arc(i,p,n,.3,2.1),l.stroke()),u=!0}if(this.wiping){this.phase=Math.min(1,this.phase+e*1.14);const m=Math.sin(Math.PI*this.phase)*2.91;l.save(),l.translate(487,338),l.globalCompositeOperation="destination-out",l.lineWidth=309,l.strokeStyle="#fffffffa",l.beginPath(),l.arc(0,0,229,Math.PI+.09+Math.min(m,this.angle),Math.PI+.11+Math.max(m,this.angle)),l.stroke(),l.restore(),this.angle=m,this.phase>=1&&(this.wiping=!1,this.phase=0),u=!0}u&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=R(o.speed/38),this.u.gain.value=f,this.u.mode.value=t.lens,this.u.t.value=s.clockT.value}draw(e,t,o,s){this.lens.prepare(e,o,s),e.setRenderTarget(this.lens.world),e.render(t.scene,o),e.setRenderTarget(null)}}const cs={powder:13229307,snow:12834026,ice:11123656,water:9873586,ash:5391422,gravel:12297610};class hs{constructor(e,t){const o=this.geo=new Ze;for(const r of["position","color"])o.setAttribute(r,new rt(new Float32Array(384*3),3));const s=new ro(o,new X({uniforms:t,vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:J+`varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,fragmentShader:`varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`}));s.frustumCulled=!1,e.add(s),this.reset()}reset(){this.items=[],this.index=0,this.geo.setDrawRange(0,0)}update(e,t){for(const o of t){const s=o.type==="hit"?25:1+Math.min(14,Math.floor((o.depth+.07)*o.speed));for(let r=0;r<s;r++){const l=this.index++%384,d=Math.min(8,o.speed*.28)*Math.random();this.items[l]={x:o.x,y:o.y+.09,s:o.s,vx:o.nx*d,vs:o.ns*d,vy:1+d*.79,life:.63},this.geo.attributes.color.setXYZ(l,...new We(cs[o.material]||8544322).toArray())}}this.items.forEach((o,s)=>{o.life-=e,o.x+=o.vx*e,o.s+=o.vs*e,o.vy-=12*e,o.y+=o.vy*e,this.geo.attributes.position.setXYZ(s,o.x,o.life>0?o.y:-999,-o.s)});for(const o of Object.values(this.geo.attributes))o.needsUpdate=!0;this.geo.setDrawRange(0,this.items.length)}}class ds{constructor(e){this.count=260;const t=new Ze;this.points=new rt(new Float32Array(this.count*36),3),this.points.setUsage(To),t.setAttribute("position",this.points),this.params=new rt(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new Ve(t,new X({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,transparent:!0,side:$e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:o,s,yaw:r,road:l}=e,d=Math.cos(r),f=Math.sin(r),c=l.id===0||l.id===2||l.id===4||e.off>.15,h=R(e.slide+Math.abs(e.v)*.25);if(!c&&h<.38){this.previous=null;return}const u=[];for(const m of[-.89,-.67,.67,.89]){const i=o+d*m-f*1.38,p=s-f*m-d*1.38;u.push([i,l.y(p,i)+.012,-p])}if(this.previous){let m=this.index*12;for(const i of[0,2])for(const[p,n]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const g=(p?u:this.previous)[n+i];this.params.setXYZ(m,n,p?e.distance:this.previousDistance,t),this.points.setXYZ(m++,...g)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=u}}function fs(a){const e=Math.cos(a.yaw),t=Math.sin(a.yaw),o=Math.floor(a.s/48);for(let s=o-1;s<=o+1;s++){const r=a.road.obstacles.get(s);if(r){for(const l of r)if(!(Math.abs(l.s-a.s)>3+l.radius||Math.abs(l.x-a.x)>3+l.radius))for(const d of[1.32,-1.32,0]){const f=a.x+d*t-l.x,c=a.s+d*e-l.s,h=Math.hypot(f,c)||.001,u=.94+l.radius-h;if(u<=0)continue;const m=f/h,i=c/h,p=m*t+i*e,n=m*e-i*t;a.x+=m*u,a.s+=i*u;const g=-(a.u*p+(a.v+a.omega*d)*n);if(g<=0)continue;const v=g*(l.material==="post"?1.02:1.16)/(1+(d*n)**2/a.inertia);a.u+=v*p,a.v+=v*n,a.omega=R(a.omega+v*d*n/a.inertia,-4,4),g>1&&a.hitCooldown<=0&&(a.hitCooldown=.16,a.bump=R(g*.105),a.rollRate+=n*a.bump,a.pitchRate+=p*a.bump,a.emit({type:"hit",x:l.x,s:l.s,y:a.road.y(l.s,l.x),material:l.material,speed:g,nx:m,ns:i,wheel:null}))}}}}const{abs:Se,sign:ee,cos:Ht,sin:kt,atan2:Xt,tanh:ps}=Math,us=[490,300,208,157,122];class ms{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:ne.flatMap(e=>[-vt,vt].map(t=>({a:e,b:t,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const o=this.road,s=Se(this.u),r=t.Space,l=t.KeyA||t.ArrowLeft,d=t.KeyD||t.ArrowRight,f=t.KeyW||t.ArrowUp,c=t.KeyS||t.ArrowDown,h=+!!d-+!!l;c&&!f&&this.u<.18&&(this.reverse=!0),f&&this.u>-.18&&(this.reverse=!1);const u=(this.reverse?f:c)||f&&c,m=(this.reverse?c:f)&&!u;this.braking=u||r?1:0,this.throttle=be(this.throttle,m?1:0,10,e),this.steer=be(this.steer,h,h?5.8:9,e),this.angle=this.steer*(.46/(1+.012*s*s)+.047),this.slide=be(this.slide,r?1:0,r?15:2.95,e);const i=Ht(this.yaw),p=kt(this.yaw);let n=0,g=0,v=0,x=0,b=0,S=0,T=0,F=0,C=0;const E=o.height(this.s);this.shift=Math.max(0,this.shift-e);const V=(this.reverse?-3.5:6.1/(1+.032*s))*this.throttle*(1-.82*kt(Math.PI*this.shift/.26));for(const[P,M]of this.wheels.entries()){const{a:I,b:q}=M,j=I>0;o.contact(this.s+I*i-q*p,this.x+I*p+q*i,M);const G=R(M.height-E-(I*i-q*p)*o.grade(this.s),-.18,.23),ie=M.initial?(G-M.travel)/e:0;M.travel=G,M.compression=G-this.heave-this.pitch*I+this.roll*q,T+=G*.25,F+=G*ee(q)*.25,C+=G*ee(I)*.25;const xe=(j?-.5:.5)*this.ax*.51/2.8-ee(q)*this.ay*.51/3.08;M.load=this.mass*R((j?2.645:2.26)+xe+R(7*M.compression+ie*.39,-.68,.68),.35,5);const Me=M.mu*M.load/this.mass,Ye=M.steering=Ko(this.angle,I,q),w=Ht(Ye),_=kt(Ye),z=this.u-this.omega*q,D=this.v+this.omega*I,A=z*w+D*_,L=D*w-z*_,U=j?0:V*.5,O=(u?j?3.5:2.4:0)+(!j&&r?6:0);M.initial||(M.spin=A,M.initial=!0),M.spin+=U*e*51,M.spin=ee(M.spin)*Math.max(0,Se(M.spin)-O*e*51);const K=M.spin-A;M.slip=Xt(L,Math.max(3,Se(A)));const oe=j?0:this.slide,_e=-Me*ps(13*M.slip/M.mu)*(1-.86*oe),Ge=K/(e*52),ht=Math.sqrt(Math.max(0,Me**2-_e**2*.91)),de=R(Ge,-ht,ht),Ke=ee(_e)*Math.min(Se(_e),Math.sqrt(Math.max(0,Me**2-de**2)));M.spin=R(M.spin-de*e*51,-53,53),M.spin=A+R(M.spin-A,-(u||oe>.1?55:5),5),M.rotation=(M.rotation-e*M.spin/at)%(2*Math.PI),j||(b+=Se(M.spin)*.5);const Qe=de*w-Ke*_,Je=Ke*w+de*_;n+=Qe,g+=Je,v+=I*Je-q*Qe,S+=M.loose*.25;const et=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(M.depth*(.66+.043*this.speed)+M.depth**2*(1.15+.022*this.speed**2));x+=et,v+=q*et*R(this.u,-1,1)-I*et*R(this.v,-1,1),M.depth>.45&&(M.lastDepth??M.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=R(M.depth*this.speed*.074),this.pitchRate-=this.bump*.45*ee(I),this.rollRate-=this.bump*.65*ee(q),this.emit({type:"hit",x:M.x,s:M.s,y:M.height,material:M.material,speed:this.speed*.53,nx:i*ee(q),ns:-p*ee(q),wheel:P}),this.hitCooldown=.22),M.lastDepth=M.depth,M.spray-=e,M.spray<=0&&this.speed>2&&(M.depth>.04||Se(L)>1||r||o.id===0||o.id===2)&&(this.emit({type:"spray",material:M.material,x:M.x,s:M.s,y:M.height,speed:this.speed,nx:i*ee(q)-p*ee(this.u),ns:-p*ee(q)-i*ee(this.u),wheel:P,depth:M.depth,slip:Se(L)}),M.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=S;const Y=o.grade(this.s),H=.19+.0012*s**2+.33*(1-this.throttle)*R(s/4)+x;this.ax=n-9.81*Y*i*R(s)-ee(this.u)*Math.min(s/e,H),this.ay=g+9.81*Y*p*R(s),this.omega+=e*(v/this.inertia-.31*this.omega),this.assist&&!r&&(this.omega+=e*this.assist*(2.5*Xt(this.v,Math.max(s,3))*ee(this.u)-.57*this.omega)),this.omega=R(this.omega,-4,4),this.u+=(n+this.omega*this.v-9.81*Y*i*R(s))*e,this.u=R(ee(this.u)*Math.max(0,Se(this.u)-e*H),-50,50),this.reverse&&m&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+x/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(p*this.u+i*this.v)*e,this.s+=(i*this.u-p*this.v)*e,this.distance+=this.speed*e,this.bump=be(this.bump,0,6,e),fs(this),this.rollRate+=e*(63*(R(.008*this.ay-F*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(R(.005*this.ax+C*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(T-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const y=us[this.gear-1]*b;if(!this.shift&&!this.reverse){const P=this.gear+(y>5650&&this.gear<5?1:y<2190&&this.gear>1?-1:0);P!==this.gear&&(this.gear=P,this.shift=.26)}this.rpm=be(this.rpm,R(y+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:o}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:o.x(e),yaw:Math.atan(o.slope(e))})}}class vs{constructor(e,t){this.u=e,this.camera=new Po(-48,48,48,-48,.5,280),this.camera.layers.set(1),this.solid=new mt({side:$e,colorWrite:!1}),this.leaves=new Map;for(const[,o]of[t.tree,t.canopy])this.leaves.set(o,new X({uniforms:o.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{SUN_DEPTH:1},side:$e,colorWrite:!1}));this.center=new B,this.anchor=new B,this.dir=new B,this.valid=!1}draw(e,t){const{u:o,camera:s}=this,r=o.quality.value;if(r<2||o.tod.value===2){o.sunPixel.value=0,this.valid=!1,r<2&&this.target&&(this.target.dispose(),this.target=null,o.sunDepth.value=null);return}const l=r===3?1536:1024;if(this.center.copy(o.eye.value),this.center.x+=o.facing.value.x*16,this.center.z+=o.facing.value.y*16,this.valid&&this.anchor.distanceToSquared(this.center)<144&&this.dir.equals(o.sun.value)&&this.target.width===l)return;if(!this.target||this.target.width!==l){this.target?.dispose();const h=new no(l,l);h.compareFunction=Do,h.minFilter=h.magFilter=bt,this.target=new De(l,l,{depthTexture:h,format:io})}this.dir.copy(o.sun.value),this.anchor.copy(this.center),s.position.copy(this.center).addScaledVector(this.dir,145),s.lookAt(this.center),s.updateProjectionMatrix(),s.updateMatrixWorld();const d=o.sunView.value;d.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);for(const h of[12,13]){const u=d.elements[h]*l*.5;s.projectionMatrix.elements[h]+=(Math.round(u)-u)*2/l}d.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const f=[];let c=!0;e.setRenderTarget(this.target);try{for(const h of t.parts.values())for(const u of h.children){if(!u.layers.test(s.layers))continue;const m=this.leaves.get(u.material);if(m){const i=m.uniforms;c&&=!!(i.atlas||i.plants).value.image?.width}f.push([u,u.material]),u.material=m||this.solid}e.render(t.scene,s)}finally{for(const[h,u]of f)h.material=u;e.setRenderTarget(null)}o.sunDepth.value=this.target.depthTexture,o.sunPixel.value=1/l,this.valid=c}}const gs=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,xs=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,bs=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,ws=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,ys=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,Ms=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,_s=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,ks=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,zs=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,Ss=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,Ts=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,Ps=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,Ds=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,Rs=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,Cs=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,As=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,Ls=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,js=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,qs=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,Us=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Is=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,Ns=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,Fs=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,Es=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,Vs=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,Gs=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Bs=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,Ws=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,Os=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,$s=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,Hs=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,Xs=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,Zs="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",Ys=Object.assign({"./art/0.webp":gs,"./art/1.webp":xs,"./art/2.webp":bs,"./art/3.webp":ws,"./art/4.webp":ys,"./art/asphalt_02-Diffuse.webp":Ms,"./art/asphalt_02-arm.webp":_s,"./art/asphalt_02-nor_gl.webp":ks,"./art/brown_mud_03-Diffuse.webp":zs,"./art/brown_mud_03-arm.webp":Ss,"./art/brown_mud_03-nor_gl.webp":Ts,"./art/canopy.webp":Ps,"./art/clean_asphalt-Diffuse.webp":Ds,"./art/clean_asphalt-arm.webp":Rs,"./art/clean_asphalt-nor_gl.webp":Cs,"./art/forest_floor-Diffuse.webp":As,"./art/forest_floor-arm.webp":Ls,"./art/forest_floor-nor_gl.webp":js,"./art/grass.webp":qs,"./art/house.webp":Us,"./art/jungle.webp":Is,"./art/leather_red_02-nor_gl.webp":Ns,"./art/pine_bark-Diffuse.webp":Fs,"./art/pine_bark-arm.webp":Es,"./art/pine_bark-nor_gl.webp":Vs,"./art/routes.webp":Gs,"./art/snow_02-Diffuse.webp":Bs,"./art/snow_02-arm.webp":Ws,"./art/snow_02-nor_gl.webp":Os,"./art/snow_floor-Diffuse.webp":$s,"./art/snow_floor-arm.webp":Hs,"./art/snow_floor-nor_gl.webp":Xs}),Ue=a=>Ys["./art/"+a+".webp"],Ks=new Be;function Ie(a,e=!1){const t=Ks.load(Ue(a));return t.colorSpace=e?jt:Ro,t.wrapS=t.wrapT=Ct,t.anisotropy=8,t}function Zt(a){return[Ie(a+"-Diffuse",!0),Ie(a+"-nor_gl"),Ie(a+"-arm")]}class Qs{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const r of new Set(this.maps))r.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],o=Zt(t),s=e===0?Zt("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((r,l)=>this.u[r].value=this.maps[l])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function Js(a){const e=new Be().load(Ue("house"));e.anisotropy=4;const t=new X({uniforms:a,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:$e,blending:lo,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:J+`
    varying vec3 p;varying vec2 coord;
    void main(){
      float t=clockT;
      float h=coord.y;
      float lateral=coord.x*9.+p.z*.11;
      vec2 adv=vec2(lateral-h*.86,p.y*.82-t*1.76);
      float plume=fb(adv*.73);
      adv.x+=1.3*(plume-.5)+h*1.35;
      float fuel=.6*fb(adv*vec2(2.6,.89))+.26*fb(adv*5.1)+.14*plume;
      float mask=(1.-smoothstep(.16,.5,abs(coord.x-.5)))*smoothstep(.0,.13,h+(plume-.5)*.11);
      float heat=smoothstep(.16,.74,fuel+.19-h*.75)*mask;
      vec3 c=vec3(1.13,.16,.012)*smoothstep(.05,.52,heat)
        +vec3(.6,.56,.11)*smoothstep(.47,.89,heat)+vec3(.1,.28,.46)*smoothstep(.86,1.,heat);
      c+=vec3(.36,.044,.006)*plume*mask*(1.-h);
      gl_FragColor=vec4(radiance(c)*vec3(1.,1.34,1.15),exp(-distance(cameraPosition,p)*.021));
    }`}),o=new X({uniforms:{...a,atlas:{value:e}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:J+`
    uniform sampler2D atlas;varying vec3 p,N,base;varying vec2 st;
    void main(){
      float row=base.r>.9?3.:base.g>.8?2.:abs(N.x)>.65?0.:1.;
      vec3 tex=texture2D(atlas,vec2(.01+.98*st.x,.751-.25*row+.247*st.y)).rgb;
      if(base.b>.9){
        float straw=n(vec2(st.x*312.,st.y*24.))*.38+fb(st*vec2(67.,11.))*.93;
        tex=mix(vec3(.34,.18,.05),vec3(.99,.78,.36),straw);
      }
      vec3 c=tex*(ambient*(.84+.32*N.y)+sunlight*.43*max(dot(N,sun),0.)+illuminate(p));
      if(tod!=0. && base.b<.5 && row<1.5 && tex.b>tex.r*1.24)c+=vec3(1.,.62,.22)*(.46+tex.b);
      gl_FragColor=vec4(haze(c,p),1.);
    }`});return{hut:[new Ce,o],fire:[new ye,t],hay:[new Co(.5,.8,4,10),o],wheel:[new qe(.435,.065,5,20),o]}}function e0(a,e,t,o,s){for(let r=0;r<11;r++){const l=a+o()*48,d=e.x(l)+s*(8+o()*18),f=2.8+o()**2*8.5,c=e.y(l,d);t.fire.add(d,c+f*.39,-l,5+o()*9,f,1,16777215),t.glow.add(d,c+f*.36,-l,16,11,1,11675395)}}function t0(a,e,t,o,s,r){for(let l=-5;l<=5;l++){const d=l*1.6;if(s.box.add(a,e+.34,t+d,.145,1.48,.142,6832937,0,.24*(r()-.5),.2*(r()-.5)),!(l===5||l===0))for(const f of[.34,.74])s.box.add(a-o*.05,e+f,t+d+.8,.104,.116,1.71,9858370,0,.1*(r()-.5))}}function o0(a,e,t,o){for(let s=0;s<5;s++)o.box.add(a,e+s*.18,t,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(a,e+1.24,t+s*.54,.117,2.4,.117,7359275),o.hut.add(a+s*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(a,e+1.52,t,.23,.22,1.58,11635292),o.box.add(a,e+1.14,t,.03,.77,.03,2429960)}function s0(a,e,t,o){o.box.add(a,e+.58,t,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let r=0;r<3;r++)o.box.add(a+s*(.66+r*.05),e+.77+r*.16,t,.09,.13,2.41,10710850);o.box.add(a+.38*s,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const r of[-.85,.85]){o.wheel.add(a+s*.85,e+.43,t+r,1,1,1,65280,1.57);for(let l=0;l<5;l++)o.box.add(a+s*.85,e+.43,t+r,.063,.87,.04,7952194,0,l*.63)}}}function i0(a,e,t,o,s,r,l){const d=(c,h)=>{const u=e.x(h)+c*s;return[u,e.y(h,u),-h]},f=Math.abs(a/48+(s===1?0:3))%6;if(f<3){const c=a+19+o()*6,[h,u,m]=d(13,c),i=-Math.atan(e.slope(c)),p=6.9,n=7.2+f*.85;l(h,c,3.65,"wood");const[g,v,x]=d(6.35,c+4);t.trunk.add(g,v+1.16,x,.14,2.47,.14,5849640),t.box.add(g,v+2.4,x,.23,.41,.23,16760425),t.glow.add(g,v+2.4,x,5,5,1,16754517);for(let C=-6;C<=6;C++)l(e.x(c+C)+s*6.6,c+C,.1,"wood");t.hut.add(h,u+1.32,m,p,3.35,n,0,i),t.hut.add(h,u-.04,m,p+.14,.77,n+.14,65280,i);for(let C=0;C<11;C++)t.hut.add(h,u+3+C*.2,m,p*(1-C/11),.227,n,65280,i);for(const C of[-1,1])t.hut.add(h+C*1.91*Math.cos(i),u+3.99,m-C*1.91*Math.sin(i),4.67,.192,n+.94,16711680,i,0,-C*.555);t.box.add(h+1.2,u+5.1,m+.8,.66,1.76,.66,8938835),t.box.add(h+1.2,u+6,m+.8,.76,.16,.76,5848626),r.push([h,c,6,9]);const[b,S,T]=d(6.6,c);t0(b,S,T,s,{box:{add:(C,E,V,...Y)=>t.box.add(C+e.x(-V)-e.x(c),E+e.height(-V)-e.height(c),V,...Y)}},o),o0(...d(8.7,c-7.5),t),s0(...d(7.7,c+10),t)}for(let c=0;c<4;c++){const h=a+o()*48,[u,m,i]=d(20+o()*16,h);t.hay.add(u,m+.74,i,3.55,1.87,3.4,255),t.box.add(u,m+2.33,i,.081,1.33,.081,5718823),r.push([u,h,3,4])}}function a0(a,e,t){const o=s=>new B(e.x(s)-e.width-.31,e.height(s)-e.bank(s)*e.width+.67,-s);for(let s=a;s<a+48;s+=3){const r=o(s),l=o(s+3),d=l.clone().sub(r);t.box.add(r.x,r.y-.32,r.z,.116,.92,.116,8222583);for(const f of[0,.13])t.box.add(r.x+d.x*.5,r.y+d.y*.5+f,r.z-1.5,.093,.13,d.length()+.045,11183260,-Math.atan(d.x/3),Math.atan(d.y/3))}}function n0(a,e,t,o,s){const r=a+24,l=e.x(r)+e.width+6,d=e.y(r,l),f=-r,c=e.id===3,h=e.id===1,u=c?6.8:4.7;o(l,r,u*.49,c?"rock":"wood"),s.push([l,r,4,u]);const m=c?15718062:h?4535855:9069883;if(t.box.add(l,d+.83,f,u,4.6,6.2,m),t.box.add(l,d+3.18,f,u+1,.29,7,c?15590875:4470057),!c)for(const i of[-1,1])t.box.add(l+i*1.35,d+3.79,f,3.14,.16,7.2,h?2367522:6444358,0,0,-i*.42),e.id===0&&t.box.add(l+i*1.35,d+3.95,f,3.22,.16,7.3,14805749,0,0,-i*.42);for(let i=-1;i<=1;i++)t.box.add(l-u/2-.05,d+1.85,f+i*1.82,.13,1.27,1.54,2432794),t.box.add(l-u/2-.13,d+1.85,f+i*1.82,.05,1.09,1.35,h?1381143:16761975),t.box.add(l-u/2-.18,d+1.85,f+i*1.82,.09,1.14,.07,3286046)}function r0(a,e,t){const o=[],s=[],r=[],l=[],d=a.width,f=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(i=>d+i-.94),c=[...f.map(i=>-i).reverse(),...Array.from({length:25},(i,p)=>d*(p/12-1)),...f],h=c.length;for(let i=0;i<=t;i++){const p=e+i;for(const n of c){const g=a.x(p)+n,v=o.length/3;o.push(g,a.y(p,g),-p),s.push(n,p),r.push(a.water(p,n),a.ice(p,n),a.defect(p,n)),i&&n!==c[0]&&l.push(v-h-1,v-h,v,v-h-1,v,v-1)}}const u=new Ze;u.setAttribute("position",new ft(o,3)),u.setAttribute("uv",new ft(s,2)),u.setAttribute("surfaceState",new ft(r,3)),u.setIndex(l),u.computeVertexNormals();const m=u.attributes.normal;for(const i of[e,e+t])for(const[p,n]of c.entries()){const g=a.x(i)+n,v=a.y(i,g+.5)-a.y(i,g-.5),x=a.y(i+.5,g)-a.y(i-.5,g),b=Math.hypot(v,1,x);m.setXYZ((i-e)*h+p,-v/b,1/b,x/b)}return u}function l0(){const e=new Uint8Array(1048576),t=Ae(214748),o=new Float32Array(512*512),s=(f,c)=>(f&511)+((c&511)<<9),r=f=>f*f*(3-2*f);for(const[f,c]of[[32,.3],[16,.24],[8,.17],[4,.15],[2,.09],[1,.05]]){const h=512/f,u=Float32Array.from({length:h*h},()=>t()*2-1),m=(i,p)=>u[i%h+p%h*h];for(let i=0;i<512;i++)for(let p=0;p<512;p++){const n=Math.floor(p/f),g=Math.floor(i/f),v=r(p%f/f),x=r(i%f/f),b=m(n,g)*(1-v)+m(n+1,g)*v,S=m(n,g+1)*(1-v)+m(n+1,g+1)*v;o[s(p,i)]+=c*(b*(1-x)+S*x)}}const l=f=>Math.max(0,Math.min(255,Math.round(128+f*127)));for(let f=0;f<512;f++)for(let c=0;c<512;c++){const h=s(c,f);e[4*h]=l((o[s(c+1,f)]-o[s(c-1,f)])*2.65),e[4*h+1]=l((o[s(c,f+1)]-o[s(c,f-1)])*2.65),e[4*h+2]=l(o[h]*1.5),e[4*h+3]=t()*255}const d=new so(e,512,512);return d.wrapS=d.wrapT=Ct,d.generateMipmaps=!0,d.minFilter=ao,d.magFilter=bt,d.needsUpdate=!0,d}function c0(a){return new X({uniforms:{...a,grains:{value:l0()}},side:$e,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:J+`
    varying vec3 p,N; uniform sampler2D grains,albedoTex,normalTex,armTex,vergeColor,vergeNormal,vergeArm;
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
        vec2 st=p.xz*vec2(.29,-.29)+.078*vec2(dirt,rough*.18);
        vec2 alt=mat2(.73,.68,-.68,.73)*st*.52;
        vec3 albedo=texture2D(albedoTex,st).rgb;
        vec3 detail=texture2D(normalTex,st).rgb*2.-1.;
        vec2 arm=texture2D(armTex,st).rg;
        if(quality>1.){
          float mask=smoothstep(.24,.76,dirt)*.69;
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
      c=mix(c,sky*(.22+.78*sh)+radiance(sunlight)*glare,film*(.16+.58*fresnel)*(.49+.51*smoothness));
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
        float glint=pow(max(0.,dot(viewDir,normalize(vec3(-.25,.0,-1.)))),15.);
        vec3 ember=vec3(1.,.29,.063);
        float binder=smoothstep(-.32,.16,edge+.28*(rough-.5));
        c*=mix(.67,.54,binder);
        c+=ember*(.013+.23*glint)*water*(1.-binder)*(.24+.76*sh);
        c+=ember*binder*smoothstep(.78,.97,grain)*smoothstep(.54,.75,dirt);
      }
      gl_FragColor=vec4(atmosphere(max(c,0.),p),1.);
    }`})}function Yt(a){const e=Ae(a),t=[],o=new B(0,1,0);function s(f,c,h,u,m=4){const i=c.clone().sub(f),p=f.clone().lerp(c,.5),n=new Ee(u,h,i.length(),m,1,!0);n.applyQuaternion(new co().setFromUnitVectors(o,i.normalize())),n.translate(p.x,p.y,p.z),t.push(n)}let r=new B,l=.023;for(let f=0;f<10;f++){const c=r.clone().add(new B((e()-.5)*.009,.1,(e()-.5)*.01)),h=.014-.00125*f;s(r,c,l,h,10),l=h;for(let u=0;u<(f<2?1:4);u++){const m=r.clone().lerp(c,e()),i=e()*Math.PI*2,p=(.025+e()*.097)*(f<3?.38:1),n=new B(Math.cos(i),e()*.77-.38,Math.sin(i)).multiplyScalar(p),g=m.clone().add(n);if(s(m,g,.0036,85e-5),p>.065){const v=m.clone().lerp(g,.58);n.applyAxisAngle(o,.68).multiplyScalar(.48),n.y+=.011,s(v,v.clone().add(n),.0015,3e-4)}}r=c}const d=po(t);return t.forEach(f=>f.dispose()),d}const Kt=new ut,Qt=new co,h0=new B,d0=new B;class f0{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,o,s,r,l,d,f=0,c=0,h=0){Qt.setFromEuler(new Lo(c,f,h,"YXZ")),Kt.compose(d0.set(e,t,o),Qt,h0.set(s,r,l)),this.items.push([Kt.clone(),new We(d).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new ho(this.geo,this.mat,this.items.length);return this.items.forEach(([t,o],s)=>{e.setMatrixAt(s,t),e.setColorAt(s,o)}),e}}function p0(a){const e=new Be().load(Ue(4)),t=new X({uniforms:a,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:J+`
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
      if(region==1. && base.b>base.r*1.35){
        vec2 bark=vec2((p.x+p.z)*28.,p.y*2.);
        float grooves=fb(bark)+.32*n(bark*4.);
        float rim=pow(1.-abs(dot(normalize(N),normalize(p-cameraPosition))),3.);
        c=vec3(.11,.076,.064)*grooves*(ambient+.15+illuminate(p));
        c+=vec3(.72,.14,.018)*rim*smoothstep(.33,1.,grooves)*(.21+.79*n(p.xz*.19));
      }
      if(base.r>.98 && base.b<.53 && tod!=0.)c+=base*1.3;
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),o=`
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
      float wind=sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase);
      p.x+=wind*uv.y*uv.y*min(.089,.009*instanceMatrix[1].y)*step(.15,instanceColor.b);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,s=new X({uniforms:{...a,wood:{value:Ie("pine_bark-Diffuse",!0)},bump:{value:Ie("pine_bark-nor_gl")},arm:{value:Ie("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:J+`
    uniform sampler2D wood,bump,arm;varying vec3 p,N;varying vec2 st;
    void main(){
      vec2 rg=texture2D(bump,st).rg-.5;
      vec3 normal=normalize(N+rg.x*vec3(N.z,0.,-N.x)+vec3(0.,rg.y,0.));
      vec2 mat=texture2D(arm,st).rg;
      vec3 tint=region==2.?vec3(1.8,2.,2.2):region==1.?vec3(.27,.22,.2):vec3(.86);
      vec3 c=sqrt(texture2D(wood,st).rgb*mat.r)*tint;
      c*=ambient*.62+illuminate(p)+sunlight*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),r=new X({uniforms:a,vertexShader:`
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
      }`,fragmentShader:J+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),l=new X({uniforms:{...a,plants:{value:new Be().load(Ue("canopy"))}},vertexShader:o,fragmentShader:J+`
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
      vec3 c=tex.rgb*vec3(.81,.95,.79)*(sky+key+illuminate(p))*base.r*occlusion;
      gl_FragColor=vec4(haze(c,p),1.);
      #endif
    }`}),d=new X({uniforms:{...a,atlas:{value:e}},vertexShader:o,fragmentShader:J+`
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);

      bool evergreen=region==1. && base.b<.4;
      if(evergreen)range=vec2(5.,407.);
      vec4 pix=texture2D(atlas,vec2(mix(range.x,range.y,st.x)/1536.,st.y));
      if(pix.a<.32)discard;
      #ifdef SUN_DEPTH
        gl_FragColor=vec4(1.);
      #else
      float shade=.45+.45*st.y+.24*abs(st.x-.5);
      vec3 light=ambient*shade+illuminate(p);
      if(tod!=2.){
        float lit=shadow(p);
        float back=pow(sat(dot(normalize(p-cameraPosition),sun)),5.);
        float rim=(1.-smoothstep(.34,.97,pix.a))*back;
        float scattering=region==0.?.22:.53;
        light+=sunlight*((.09+.46*st.y*st.y)*(.28+.72*lit)+rim*scattering);
        light*=.9+.1*lit;
      }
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
      #endif
    }`}),f=new X({uniforms:{...a,atlas:{value:new Be().load(Ue("grass"))}},vertexShader:o,fragmentShader:J+`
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
    }`}),c=new X({transparent:!0,blending:lo,depthWrite:!1,uniforms:a,vertexShader:o,fragmentShader:J+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),h=new Ce,u=new ye,m=new Ao(.5,1),i=m.attributes.position;for(let v=0;v<i.count;v++){const x=i.getX(v),b=i.getY(v),S=i.getZ(v),T=1+.14*Math.cos(x*13+S*6)+.085*Math.sin(16*b-S*11);i.setXYZ(v,x*T,b*T,S*T)}const p=m.attributes.normal,n=new B,g=new B;for(let v=0;v<i.count;v++){n.fromBufferAttribute(i,v).normalize();const x=.14*Math.sin(n.x*6.5+n.z*3),b=.085*Math.cos(n.y*8-n.z*5.5);g.set(-6.5*x,8*b,-3*x-5.5*b),g.addScaledVector(n,-n.dot(g)),n.addScaledVector(g,-.53).normalize(),p.setXYZ(v,n.x,n.y,n.z)}return{snag:[Yt(521),t],broken:[Yt(4534),t],foliage:[u,f],post:[h,r],box:[h,t],tree:[u,d],canopy:[u,l],trunk:[new Ee(.21,.5,1,9),s],rock:[m,t],glow:[u,c]}}function u0(a,e,t){const o=a+21,s=e.x(o)+5.4,r=e.y(o,s),l=-o;t.box.add(s,r+3.1,l,.123,7,.123,4470834),t.box.add(s-.72,r+6.53,l,1.6,.066,.085,4999494,0,0,-.17),t.box.add(s-1.39,r+6.58,l,.59,.15,.23,2366748),t.box.add(s-1.39,r+6.48,l,.47,.06,.2,16763761),t.glow.add(s-1.39,r+6.44,l,6,6,1,16749120),t.glow.add(s-1.39,r+6.45,l,1.35,1,1,16768656)}const Te=48;class m0{constructor(e){this.u=e,this.scene=new fo,this.scene.add(Xo(e,Ue("routes"))),this.silhouettes=new Map,this.maps=new Qs(e),this.types={...p0(e),...Js(e)},this.sunDepth=new vs(e,this.types),this.surface=c0(e),this.parts=new Map;const t=document.createElement("canvas");t.width=t.height=768,this.ctx=t.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new Lt(t),this.shadowFrom=1/0}clear(){this.sunDepth.valid=!1;for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const o of t.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const o=e*Te,s=Ae(e*37548271+13656+332*t.id),r=new le;r.add(new Ve(r0(t,o,Te),this.surface)),r.road=t;const l=[];t.obstacles.set(e,l);const d=(u,m,i,p)=>l.push({x:u,s:m,radius:i,material:p}),f=r.lamps=[];if(t.id===0)for(let u=Math.ceil((o-21)/32);u*32+21<o+Te;u++){const m=(u%12+12)%12;m!==4&&m!==9&&m!==10&&f.push(21+u*32)}else t.id!==2&&e%4===0&&f.push(o+21);r.sources=[];for(const u of f){const m=t.x(u)+5.4;d(m,u,.11,"metal"),r.sources.push(new B(m-1.39,t.y(u,m)+6.44,-u))}const c={};for(const[u,m]of Object.entries(this.types))c[u]=new f0(...m);const h=r.shadows=[];for(const u of f)u0(u-21,t,c);if(t.id!==2&&e%7===2&&n0(o,t,c,d,h),t.id===3)for(let u=o;u<o+48;u+=.42)d(t.x(u)-t.width-.31,u,.065,"rail");t.id===3&&a0(o,t,c);for(const u of[-1,1]){t.id===1&&e0(o,t,c,s,u),t.id===2&&i0(o,t,c,s,u,h,d);const m=t.profile.count;for(let i=0;i<m;i++){const p=o+s()*Te;let n=1.86+s()**1.32*32;if(t.id===3&&u===-1){if(i>1)continue;n=1.25}t.id===2&&n<15&&Math.abs(e+(u===1?0:3))%6<3&&(n+=15),t.id===0&&(n+=1.38+(u<0&&e%11===5?18:0)),u>0&&e%7===2&&t.id!==2&&Math.abs(p-o-24)<10&&n<12&&(n+=12),t.id===4&&e%6===3&&(n+=8);const g=t.x(p)+u*(t.width+n),v=t.profile.height+s()*t.profile.range,x=t.id===1&&i%3===1,b=v*(x?.34:t.profile.crown)*(.74+s()*.45),S=t.y(p,g)-.22;d(g,p,v*.013,"wood");const T=.64+s()*.36;if(t.id===1&&n<10&&!x){const F=i%2?c.snag:c.broken,C=i%5===0?v*.46:v;F.add(g,S,-p,v,C,v,2235190,s()*6.28,0,(T-.81)*.44),h.push([g,p,C,.8]);continue}if(t.id===0&&n<13&&i%6===2){c.broken.add(g,S,-p,v*1.08,v*.76,v*1.08,14078922,s()*6,0,(T-.78)*.38),h.push([g,p,v*.76,.51]);continue}if(n<12&&t.id!==3&&c.trunk.add(g,S+v*.157,-p,v*.027,v*.36,v*.027,t.id===2?12826789:3680542),t.id===4&&i%7!==0){c.canopy.add(g,S+v*.48,-p,b,v,1,new We(T,1,i%2?.01:.12),s()<.5?0:Math.PI),h.push([g,p,v,b]);continue}c.tree.add(g,S+v/2,-p,b,v,1,new We(T,T*(t.id===2?.55+s()*.45:1),x?.05:T),s()>.5?0:Math.PI),h.push([g,p,v,b])}for(let i=0;i<(t.id===2?0:t.id===3?15:36);i++){const p=o+s()*Te,n=t.x(p)+u*(t.width+1.23+s()**2*9),g=.3+s()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(g>1&&t.id!==0&&d(n,p,.41*g,"rock"),t.id===0){s();continue}c.rock.add(n,t.y(p,n)-.21,-p,g,g*(t.id===4?.68:.91),g*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],s()*3)}if(t.id===4||t.id===0){const i=Ae(8371*e+u*5363);for(let p=0;p<(t.id===4?81:17);p++){const n=o+48*i(),g=t.x(n)+u*(t.width+1.13+i()**2*7),v=t.id===4?.63+i()**2*3.8:1.05+i()**2*3.42,x=t.y(n,g)+v*(t.id===4?.36:.41);t.id===4?c.canopy.add(g,x,-n,v*(.54+i()*.33),v,1,new We(.26+i()*.54,1,p%4?.8:.31),i()<.5?0:Math.PI):c.tree.add(g,x,-n,v*.58,v,1,13359854,i()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const i=Ae((e*33+u)*735859),p=t.id===2;for(let n=0;n<(p?114:t.id===1?62:u>0?34:5);n++){const g=o+i()*Te,v=p?i()**2*5+.42:t.id===1?.91+i()*6:u>0?i()**2*16+1.4:1.55,x=t.x(g)+u*(t.width+v),b=p?.29+i()*.49:t.id===1?.4+i()*.98:.84+i()*1.85,S=t.y(g,x)+b*(p?.27:.115);c.foliage.add(x,S,-g,b*(p?1.52:1.32),b,1,i()>.5?16772825:13548698,i()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&u===-1))for(let i=0;i<Te;i+=12){const p=o+i,n=t.x(p)+u*(t.width+.37),g=t.y(p,n);d(n,p,.056,"post"),c.post.add(n,g+.25,-p,.133,1.32,.133,u===1?16733216:16769925,-Math.atan(t.slope(p)))}}for(const[u,m]of Object.entries(c)){const i=m.mesh();i&&(!i.material.transparent&&u!=="foliage"&&i.layers.enable(1),r.add(i))}this.scene.add(r),this.parts.set(e,r)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const o=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,r]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],l=document.createElement("canvas");l.width=94,l.height=188;const d=l.getContext("2d");return d.drawImage(o,s,0,r,o.height,0,0,94,188),d.globalCompositeOperation="source-in",d.fillStyle="#121a28b4",d.fillRect(0,0,94,188),this.silhouettes.set(e,l),l}shadows(e){const{ctx:t,u:o}=this,s=o.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const r=o.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=r||o.quality.value<2?e.s:1/0,o.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const l=-s.x/(s.y+.24),d=s.z/(s.y+.24);for(const f of this.parts.values())for(const[c,h,u,m]of f.shadows){if(Math.abs(h-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(c,h,m*.32,m*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(c,h),t.rotate(Math.atan2(d,l));const i=u*Math.hypot(l,d);if(r&&m>1.5&&u>6){t.rotate(Math.PI*.5),t.drawImage(r,-m*.54,-i,m*1.08,i),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(i*.59,0,i*.41,m*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,i*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const o=Math.floor(e.s/Te),s=[4,6,8,9][t];this.u.rangeLimit.value=[174,257,342,390][t];const r=Math.cos(e.yaw)<-.3?4:s,l=Math.cos(e.yaw)<.3?s:4;for(const m of this.parts.keys())(m<o-l||m>o+r)&&this.remove(m);for(let m=o-l;m<=o+r;m++)this.parts.has(m)||this.generate(m,e.road);const d=this.u.street.value;let f=0,c=0;for(let m=o-2;m<=o+2;m++)for(const i of this.parts.get(m).sources){const p=i.z+e.s;Math.abs(p)>66||f>=d.length||(d[f++].copy(i),c+=Math.exp(-.019*(p*p+(i.x-e.x)**2)))}for(;f<d.length;)d[f++].set(0,-1e3,0);this.u.lampWarmth.value=c,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const h=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),u=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(u*768+h)*4]/255}}function v0(a){const e=Ae(132),t=new Ze;t.setAttribute("position",new rt(Float32Array.from({length:3*4500},e),3));const o=new X({uniforms:a,depthWrite:!1,transparent:!0,vertexShader:J+`
    varying vec4 tint;
    void main(){
      vec3 size=vec3(31.,14.,40.);
      vec3 pos=position*size;
      bool fire=region==1.;
      bool spark=fire&&position.y<.38;
      pos+=vec3(.78*clockT+sin(pos.z+clockT),-clockT*(region==4.?11.:spark?-2.3:1.55),.3*clockT);
      vec3 q=mod(pos-eye+size*.5,size)-size*.5;
      q.xz+=facing*8.;
      if(region==3.)q.y*=.42;
      vec4 mv=viewMatrix*vec4(q+eye,1.);
      gl_Position=projectionMatrix*mv;
      float sz=(region==4.?61.:region==2.?63.:27.)*(.46+position.y);
      gl_PointSize=clamp(sz/(-mv.z),1.,12.);
      float alpha=smoothstep(.35,2.4,-mv.z)*(.37+.59*position.x);
      vec3 col=region==2.?vec3(.97,.54,.06):fire?vec3(.64,.58,.52):vec3(.91,.97,1.);
      tint=vec4(radiance(spark?vec3(1.45,.54,.045):col*(ambient+.32+illuminate(q+eye))),alpha);
    }`,fragmentShader:`uniform float region;varying vec4 tint;
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length((gl_PointCoord-.5)*(region==4.?vec2(4.7,1.):vec2(1.))));}`}),s=new ro(t,o);return s.frustumCulled=!1,s.renderOrder=10,s}class g0{constructor(e){const t=this.scene=new fo;this.camera=new Pt(61,1,.018,10),this.rear=new Pt(38,3,.1,520),this.target=new De(480,160),this.sides=[new De(240,135),new De(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const o=this.light=new jo(16772575,5461088,1.8),s=this.rim=new qo(16761497,2);t.add(o,s,s.target),s.target.position.set(.15,.92,-.61),Object.assign(s.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.002,s.shadow.bias=-24e-5;const r=(w,_=null,z=1973790)=>new Vt({color:w,map:_,specular:z,shininess:24}),l=(w,_=null)=>new mt({color:w,map:_}),d=Ie("leather_red_02-nor_gl");d.repeat.set(3,1.2);const f=new Et({map:Wt(),normalMap:d,normalScale:new Oe(.58,.58),roughness:.67}),c=r(2369066),h=r(526602),u=new Et({color:14342351,metalness:.54,roughness:.23});f.bumpMap=f.map,f.bumpScale=48e-5;const m=new Uo({map:Wt(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),i=new Vt({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),p=(w,_,z,D,A,L=t)=>{const U=new Ve(w,_);return U.position.set(z,D,A),L.add(U),U},n=(w,_,z,D,A,L,U,O=0,K)=>p(O?new lt(D,A,L,2,O):new Ce(D,A,L),U,w,_,z,K),g=(w,_,z,D,A)=>{const L=new B(...w),U=new B(..._),O=L.clone().lerp(U,.5),K=p(new Ee(z,z,L.distanceTo(U),10),D,...O.toArray(),A);return K.quaternion.setFromUnitVectors(new B(0,1,0),U.sub(L).normalize()),K};function v(w,_,z,D,A,L){const U=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let O=1;O<U.length;O++){const K=([oe,_e])=>[w+D*oe,_+D*_e,z];g(K(U[O-1]),K(U[O]),.072*D,A,L)}g([w-D,_-.44*D,z],[w+D,_-.44*D,z],.066*D,A,L),p(new dt(.293*D,32),r(15970131),w+D*.265,_+D*.386,z-5e-4,L)}const x=this.bonnet=new X({uniforms:{...e,forwardScene:{value:null},viewScale:{value:new Oe}},vertexShader:`
      varying vec3 p,hoodNormal;
      void main(){hoodNormal=normal;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:J+`
      uniform sampler2D forwardScene;uniform vec2 viewScale;varying vec3 p,hoodNormal;
      void main(){
        float x=p.x-.33;
        float edge=abs(x);
        float rib=abs(edge-.57-.071*p.z);
        vec3 V=normalize(p-cameraPosition);
        vec3 N=normalize(hoodNormal);
        vec3 reflected=reflect(V,N);
        vec3 ray=mat3(viewMatrix)*reflected;
        vec2 uv=.5+.5*viewScale*ray.xy/max(.01,-ray.z);
        float frameEdge=max(abs(uv.x-.5),abs(uv.y-.5));
        vec3 scene=texture2D(forwardScene,clamp(uv,.003,.997)).rgb;
        vec3 fallback=radiance(mix(mist,zenith,sat(reflected.y*2.5)));
        vec3 refl=mix(scene,fallback,smoothstep(.41,.51,frameEdge));
        float fresnel=.039+.61*pow(1.-sat(dot(N,-V)),5.);
        vec3 c=radiance(ambient)*vec3(.036,.061,.089)+refl*fresnel*.8;
        c+=radiance(ambient)*.084*exp(-rib*123.);
        for(int j=0;j<5;j++){
          vec3 delta=street[j]-eye;
          vec2 axis=vec2(-facing.y,facing.x);
          vec2 center=vec2(dot(axis,delta.xz)*.105+.26,dot(facing,delta.xz)*.059-1.58);
          vec2 blur=(p.xz-center)*vec2(3.6,1.65);
          if(tod!=0.)c+=vec3(1.,.39,.12)*exp(-dot(blur,blur))*.19*step(-100.,delta.y);
        }
        if(region<1.5){
          float grit=n(p.xz*249.);
          float mask=smoothstep(.71,.97,grit)*smoothstep(.46,.77,fb(p.xz*3.))*sat(clockT*.014);
          c=mix(c,region==0.?radiance(ambient):vec3(.013,.009,.007),mask);
        }
        c*=1.-.7*smoothstep(.70,.96,edge);
        c+=radiance(ambient)*.095*exp(-abs(edge-.714-.018*p.z)*150.);
        c*=1.-.77*exp(-abs(edge-.729-.018*p.z)*180.);
        gl_FragColor=vec4(c,1.);
      }`}),b=new ye(2,1,84,32).rotateX(-Math.PI/2),S=b.attributes.position;for(let w=0;w<S.count;w++){const _=S.getZ(w)+.5,z=S.getX(w),D=z*(.83+.14*_),A=-2.435+1.63*_+.25*z**6*(1-_),L=.782+_*.092-.049*z**2-.107*z**10,U=.014*Math.exp(-Math.abs(Math.abs(D)-.57-.071*A)*38);S.setXYZ(w,D,L+U,A)}b.computeVertexNormals(),p(b,x,.33,0,0),v(.33,.831,-2.36,.033,u),n(.33,.796,-2.36,.042,.022,.04,u);const T=-.57,F=1.095,C=(T+F)/2,E=F-T,V=(w,_,z,D,A,L=0,U=.055)=>n(C,w,_,E-2*U,z,D,A,L);V(.777,-.825,.328,.476,f,.056,.019),V(.793,-.583,.106,.067,m,.008),V(.849,-.581,.012,.074,c),V(.733,-.58,.013,.072,h),V(.668,-.593,.132,.066,f,.022);const Y=r(8486e3);V(.849,-.542,.003,.005,Y,.001),V(.734,-.543,.002,.004,Y,.001),n(.68,.788,-.542,.112,.026,.014,c,.005);for(const[w,_]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){n(w,.88,-.586,_+.017,.094,.035,c,.012),n(w,.88,-.565,_,.076,.013,h,.006);for(let z=-3;z<=3;z++)n(w,.88+z*.0094,-.557,_-.005,.004,.009,c,.001);for(let z=-2;z<=2;z++)n(w+_*.16*z,.88,-.556,.003,.073,.006,c);n(w,.88,-.548,.024,.009,.012,c,.002),n(w,.882,-.541,.019,.002,.002,Y),n(w,.922,-.565,_-.003,.002,.012,Y),n(w,.845,-.542,_*.45,.008,.009,h,.003),n(w,.845,-.536,.013,.004,.003,Y,.001)}for(let w=-2;w<=2;w++){n(.311+w*.042,.793,-.543,.033,.059,.022,w===0?r(9774613):c,.006);const _=He(64,64,D=>{D.fillStyle="#fff",D.font="42px Arial",D.textAlign="center",D.fillText(["▤","↟","△","▱","▥"][w+2],32,48)}),z=l(14667707,_);z.transparent=!0,p(new ye(.021,.022),z,.311+w*.042,.793,-.531)}const H=-.066;n(H,.935,-.669,.456,.247,.242,f,.093),n(H,.94,-.577,.412,.192,.088,h,.044),this.trip=Yo(),p(new ye(.059,.01475),l(16777215,this.trip.map),H,.927,-.5269),this.dials=[],this.needles=[];for(const[w,_,z]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const D=H+_,A=w===0?.957:.943,L=-.528,U=l(16777215,Zo(w));this.dials.push(U),p(new dt(z,64),U,D,A,L),p(new qe(z+.001,.0017,8,64),r(6643541),D,A,L);const O=p(new At(z,36,9,0,Math.PI*2,0,Math.PI*.5),i,D,A,L+.005);if(O.rotation.x=Math.PI*.5,O.scale.y=.052,w===2)continue;const K=new le;t.add(K),K.position.set(D,A,L+.002),this.needles.push(K);const oe=new Gt;oe.moveTo(-.00155,-z*.17),oe.lineTo(.00155,-z*.17),oe.lineTo(6e-4,z*.905),oe.lineTo(-6e-4,z*.905),oe.closePath(),p(new Io(oe),l(16751140),0,0,0,K),p(new qe(.0076,95e-5,6,24),u,D,A,L+.0031),p(new dt(.008,24),c,D,A,L+.003)}for(let w=-7;w<=7;w++)n(H+.021*w,.874,-.529,.018,.012,.009,c,.001);for(const w of[-1,1]){const _=H+w*.172;n(_,.88,-.522,.015,.015,.034,h,.006),n(_,.88,-.504,.013,.013,.003,u,.001)}n(H-.157,.856,-.44,.138,.018,.022,c,.006).rotation.z=.15,n(H-.226,.846,-.44,.052,.025,.027,h,.008);const y=new le;t.add(y),y.position.set(H*.84,.912,-.419),y.rotation.x=-.358;const P=this.wheel=new le;y.add(P);const M=new qe(.179,.017,20,144),I=M.attributes.position;for(let w=0;w<I.count;w++){const _=I.getX(w),z=I.getY(w),D=Math.hypot(_,z),A=Math.atan2(z,Math.abs(_)),L=Math.exp(-((A-.33)**2)/.038),U=Math.exp(-((A-.66)**2)/76e-5),O=(D-.179)*(.28*L-.07*U);I.setXYZ(w,_*(1+O/D),z*(1+O/D),I.getZ(w)*(1+.16*L-.11*U))}M.computeVertexNormals(),p(M,f,0,0,0,P),p(new qe(.17,.0014,7,112),h,0,0,.014,P);const q=new ho(new Ce(.0015,.004,.0016),r(10061945),152),j=new No;for(let w=0;w<152;w++){const _=w*Math.PI/76;j.position.set(.171*Math.cos(_),.171*Math.sin(_),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(_),Math.abs(Math.cos(_)))-.33)**2)/.038)),j.rotation.z=_+.32,j.updateMatrix(),q.setMatrixAt(w,j.matrix)}P.add(q);for(const w of[-1,1])n(w*.122,-.004,0,.113,.048,.03,f,.013,P).rotation.z=.18*w,n(w*.079,-.102,0,.042,.126,.032,f,.012,P).rotation.z=w*.51;const G=(w,_,z)=>{const D=new lt(.202,.122,.078,6,.036),A=D.attributes.position;for(let L=0;L<A.count;L++){const U=A.getX(L),O=A.getY(L);A.setXYZ(L,U*(1+1.83*O),O-.009*(U/.1)**2,A.getZ(L)-.012*(U/.1)**2)}D.computeVertexNormals(),p(D,w,0,-.025,z,P).scale.set(_,_,.65)};G(f,1.08,.009),G(h,1.02,.013),G(f,.989,.015);for(const w of[-1,1]){const _=n(w*.134,-.001,.015,.053,.025,.008,c,.004,P);_.rotation.z=w*.18;for(let z=-1;z<=1;z++)n(w*.134,-.001+z*.005,.019,.026,.0013,.001,h,0,P).rotation.z=w*.18}v(0,-.001,.041,.023,u,P);const ie=new X({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:J+`
        varying vec2 coord;
        void main(){
          float y=coord.y;
          float frame=abs(coord.x-.5)*2.;
          float dust=smoothstep(.94,1.,n(coord*vec2(1290.,540.)));
          float shade=.185*smoothstep(.56,.91,y)+.082*smoothstep(.68,.95,frame);
          float dash=.07*(1.-smoothstep(.045,.133,abs(.095-y)));
          float vent=smoothstep(.62,.67,cos(434.*y))*dash*(1.-smoothstep(.04,.09,abs(coord.x-.554)));
          vec3 tone=mix(vec3(.085,.18,.24),ambient,.32)+dust*.45;
          gl_FragColor=vec4(radiance(tone),.014+shade+dash-vent+dust*.13);
        }`});p(new ye(1.69,.91),ie,.257,1.212,-.667).rotation.x=.64;for(const w of[-1,1]){const _=w<0?T:F;g([_,.863,-.91],[_*.86,1.63,-.32],.051,f),g([_*1.055,.863,-.91],[_*.92,1.63,-.32],.028,h),n(_,.536,-.25,.134,.772,1.1,f,.024),n(_,.927,-.277,.043,.019,1.16,h,.008),n(_,.915,-.277,.088,.015,1.16,c,.007);const z=new Gt;z.moveTo(-.9,.916),z.lineTo(-.717,1.121),z.lineTo(-.622,.941),z.lineTo(-.622,.916),z.closePath();const D=new Fo(z,{depth:.035,bevelEnabled:!1});D.rotateY(-Math.PI/2),p(D,c,_+.0175,0,0),n(_,.842,-.28,.14,.03,1,m)}const xe=new Ce(E+.08,.097,.82,32),Me=xe.attributes.position;for(let w=0;w<Me.count;w++){const _=Me.getZ(w);if(_>=0)continue;const z=Me.getX(w),D=Math.min(1,Math.abs(z)/(z<0?.78:.71));Me.setZ(w,_*(1.73-.63*D**3))}xe.computeVertexNormals(),p(xe,f,C,1.546,0),V(.387,-.75,.576,.35,h,.012),V(.14,-.24,.09,1.47,h),n(.31,.603,-.548,.264,.14,.088,h,.012),n(.31,.644,-.497,.214,.032,.016,r(5714201),.003),n(.31,.581,-.494,.178,.017,.023,c,.002);const Ye=(w,_,z,D,A,L)=>{const U=new le;t.add(U),U.position.set(w,_,z),U.rotation.y=L,n(0,0,0,D+.022,A+.023,.042,c,.016,U);const O=(L===0?this.target:this.sides[L>0?0:1]).texture,K=new dt(1,64,Math.PI/64),{position:oe,uv:_e}=K.attributes,Ge=A*.16;for(let de=0;de<_e.count;de++){const Ke=oe.getX(de),Qe=oe.getY(de),Je=Math.sign(Ke)*(D/2-Ge)+Ge*Ke,wt=Math.sign(Qe)*(A/2-Ge)+Ge*Qe;oe.setXY(de,Je,wt);const et=Je/D+.5;_e.setXY(de,1-et,wt/A+.5)}const ht=l(12175830,O);p(K,ht,0,0,.0215,U)};g([.276,1.522,-.59],[.276,1.397,-.61],.017,h),Ye(.276,1.399,-.61,.236,.065,0);for(const w of[-1,1]){const _=w<0?T:F,z=_+w*.19,D=w<0?-.794:-.704;g([_,.967,-.704],[z,1.008,D-.01],.021,c),Ye(z,1.078,D,.191,.107,w<0?.52:-.64)}t.traverse(w=>{!w.material?.isMeshPhongMaterial&&!w.material?.isMeshStandardMaterial||(w.receiveShadow=!0,w.castShadow=w.geometry.type==="CylinderGeometry"||w.parent===P)})}draw(e,t,o,s,r,l,d,f,c,h,u){const{camera:m,rear:i}=this,p=[300,480,660,864][d];if(this.target.width!==p&&(this.target.setSize(p,p/3),this.nextMirror=0),r.clockT.value>=this.nextMirror){this.nextMirror=r.clockT.value+1/[10,18,30,40][d];const x=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;i.aspect=3,i.updateProjectionMatrix(),i.position.copy(o.position),i.rotation.set(-Math.atan(x)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,i);const b=this.turn===0;for(let S=0;S<2;S++){if(!b&&S!==this.turn%2)continue;const T=S===0?-1:1,F=this.sides[S],C=[144,216,304,432][d];F.setSize(C,C*9/16),i.aspect=16/9,i.updateProjectionMatrix(),i.position.copy(o.position),i.position.x+=T*.94*Math.cos(s.yaw),i.position.z+=T*.94*Math.sin(s.yaw),i.position.y-=.18,i.rotation.set(-Math.atan(x)-.092,Math.PI-s.yaw+T*.31,-s.roll,"YXZ"),e.setRenderTarget(F),e.render(t.scene,i)}this.turn++,e.setRenderTarget(null)}this.lean=be(this.lean,s.roll*f,5,l),m.position.set(-this.lean*.59,1.23+s.bump*.007*f,s.pitch*.5*f),m.rotation.set(-.136-s.pitch*.29*f,-this.lean*1.35-c,-this.lean*.7,"YXZ"),m.aspect=o.aspect,m.fov=o.fov,m.updateProjectionMatrix(),this.bonnet.uniforms.forwardScene.value=u,this.bonnet.uniforms.viewScale.value.set(m.projectionMatrix.elements[0],m.projectionMatrix.elements[5]),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,r.beams.value,r.tod.value!==0),this.light.intensity=[2.6,1.6,.48][r.tod.value];const n=s.road.id===1?.6+.27*Math.sin(s.s*.36+r.clockT.value*3.1)+.1*Math.sin(13*r.clockT.value):0,g=r.tod.value!==0?r.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*n-.4*g,.74-.57*n-.39*g),this.light.intensity+=1.4*g+1.13*n;for(const x of this.dials)x.color.set(r.tod.value===2?16755560:r.beams.value?16768434:16777215);this.rim.position.copy(r.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=d===3,e.shadowMap.enabled=d===3,this.rim.intensity=[2.8,1.5,.4][r.tod.value]*(1-r.shade.value*.62),this.rim.color.setRGB(...r.sunlight.value.toArray()),e.setRenderTarget(h);const v=e.getClearAlpha();e.setClearAlpha(0),e.render(this.scene,m),e.setClearAlpha(v),e.setRenderTarget(null)}}class x0{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const o=e.createDynamicsCompressor();t.connect(o).connect(e.destination);const s={};function r(u,m,i,p,n="motor"){const g=e.createGain(),v=e.createBiquadFilter();return g.gain.value=0,v.type=m,v.frequency.value=i,v.Q.value=p,u.connect(v).connect(g).connect(s[n]),u.start(),{gain:g.gain,freq:v.frequency,pitch:u.frequency}}this.bus=s;for(const u of["motor","road","wind","environment","impact"]){const m=e.createGain();m.connect(t),this.bus[u]=m}const l=e.createOscillator();l.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=r(l,"lowpass",420,.75);const d=e.createOscillator();d.type="triangle",this.low=r(d,"lowpass",180,.5);const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),c=f.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1;function h(u,m=1,i="environment"){const p=e.createBufferSource();return p.buffer=f,p.loop=!0,p.playbackRate.value=.93+Math.random()*.14,r(p,"bandpass",u,m,i)}this.wind=h(230,1.15,"wind"),this.tires=h(390,.94,"road"),this.skid=h(690,6,"road"),this.env=h(300,.8),this.boost=h(120,.85,"motor"),this.noise=f,this.air=h(3300,1.3)}mix(e){if(this.ctx)for(const[t,o]of Object.entries(this.bus))o.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,o=t.createBufferSource(),s=t.createGain(),r=t.createBiquadFilter();o.buffer=this.noise,r.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,r.Q.value=2,o.connect(r).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(R(e.speed/12),t.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),o.start(),o.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const o=(m,i)=>m.setTargetAtTime(i,this.ctx.currentTime,.051),s=R(e.speed/38),r=e.rpm/60,l=e.throttle,d=e.road,f=Math.max(...e.wheels.map(m=>Math.abs(m.slip||0))),c=R((f-.066)*3.6+e.slide)*R(s*5);o(this.engine.pitch,r*(1+.004*Math.sin(13*t))),o(this.engine.gain,.102+.178*l+.105*s),o(this.engine.freq,115+r*(3+l*4.5)),o(this.low.pitch,r*1.5),o(this.low.gain,.08+.086*l),o(this.boost.freq,r*3.1),o(this.boost.gain,.095*l),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const h=e.wheels[0].material,u={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[h]??165;o(this.tires.freq,u+s*196+d.rough*135),o(this.tires.gain,(.08+.098*d.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,c*(d.id===0?.16:.265)),o(this.skid.freq,d.id===0?405:880+Math.sin(19*t)*34),o(this.env.freq,[360,130,670,244,690][d.id]+27*Math.sin(t*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][d.id]*(.72+.24*Math.cos(t*1.47))),o(this.air.freq,d.id===4?3700+450*Math.sin(t*21):2750),o(this.air.gain,d.id===4?.032*Math.max(0,Math.sin(t*12)):d.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const b0={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function Z(a){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+b0[a]+"</svg>"}const st=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],Jt={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},zt=["День","Вечер","Ночь"],w0=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],k=a=>document.getElementById(a),ue=(a,e,t,o=!1)=>`<button id="${a}" title="${t}" aria-label="${t}" class="tool">${Z(e)}${o?"<span>"+t+"</span>":""}</button>`,St=(a,e)=>`<button data-index="${a}">${e}</button>`;function y0(a){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Zs}" alt="">Ponyatnenko</div>
        <nav>${ue("help","keyboard","Управление",!0)}${ue("audio","audio","Звук")}${ue("settings","settings","Настройки")}${ue("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${Z("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${Z("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${zt.map((n,g)=>St(g,Z(["sun","sunset","moon"][g])+n)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${Z("right")}</button>${ue("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${st.map(([n],g)=>St(g,`<div class="pic" style="background-position:${g%2*100}% ${Math.floor(g/2)*100}%"></div><span>${n}</span><b>${Z("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${ue("pause","pause","Пауза")}${ue("lamp","lights","Фары")}${ue("wipe","wipe","Дворник · V")}${ue("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${Z("left")}</button><button data-code="KeyD" aria-label="Вправо">${Z("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${Z("right")}</button>
      <button id="photo">Фоторежим ${Z("camera")}</button>
      <button id="adjust">Настройки ${Z("settings")}</button>
      <button id="keys">Управление ${Z("keyboard")}</button>
      <button id="again">Начать заново ${Z("refresh")}</button>
      <button id="rescue">Эвакуация ${Z("road")}</button>
      <button id="home">В главное меню ${Z("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${ue("close","close","Закрыть")}</div>
      <section id="controls">
        ${w0.map(([n,...g])=>"<div>"+n+"<span>"+g.map(v=>"<kbd>"+v+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((n,g)=>St(g,n)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(Jt).map(([n,g])=>`<label for="${n}">${g}</label><input type="range" id="${n}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:n,playing:g,current:v,route:x,time:b,update:S,...T}=e;try{localStorage.setItem("horizon.options",JSON.stringify(T))}catch{}a.settings(e)},o=(n,g)=>{for(const[v,x]of[...k(n).children].entries())x.setAttribute("aria-pressed",String(v===g))},s=()=>{const[n,g,v,x,b]=st[e.route];k("route").textContent=n,k("place").textContent=g,k("surface").textContent=v;const S=b[e.time];k("temp").innerHTML=Z(e.route===3&&e.time===2?"moon":x)+(S<0?"−":"+")+Math.abs(S)+" °C",k("cover").style.backgroundImage="url("+Ue(e.route===4?"jungle":e.route)+")",k("cover").className=["day","","night"][e.time],k("degrees").value=e.fov+"°",o("routes",e.route),o("times",e.time),o("graphics",e.quality);const T=e.current===e.route;k("start").firstChild.textContent=T?"Продолжить":"Начать поездку",k("reset").hidden=!T,k("audio").innerHTML=Z(e.muted||!e.volume?"muted":"audio")};function r(n){k("modalTitle").textContent=n?"Управление":"Настройки",k("controls").hidden=!n,k("options").hidden=n,k("modal").showModal()}k("modal").onclick=n=>{n.target===k("modal")&&k("modal").close()},k("close").onclick=()=>k("modal").close(),k("help").onclick=()=>r(!0),k("settings").onclick=()=>r(!1);for(const n of["assist","lens"])k(n).selectedIndex=e[n],k(n).onchange=()=>{e[n]=k(n).selectedIndex,t()};for(const n of["volume","fov","shake",...Object.keys(Jt)])k(n).value=e[n],k(n).oninput=g=>{e[n]=Number(g.target.value),n==="volume"&&(e.muted=!1),t(),s()};for(const[n,g]of[["routes","route"],["times","time"],["graphics","quality"]])for(const v of k(n).children)v.onclick=()=>{e[g]=Number(v.dataset.index),s(),n==="graphics"&&t()};const l=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,k("volume").value=65),e.playing&&a.volume(e.muted?0:e.volume/100),t(),s(),e.playing&&f(e.muted?"Звук выключен":"Звук включён")};let d;function f(n){k("notice").textContent=n,clearTimeout(d),d=setTimeout(()=>k("notice").textContent="",1650)}async function c(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{k("full").innerHTML=Z(document.fullscreenElement?"collapse":"expand")}),k("full").onclick=c,k("audio").onclick=l;function h(n=!1){k("paused").close(),a.play(e,n||e.current!==e.route),e.playing=!0,e.current=e.route,k("menu").hidden=!0,k("hud").hidden=!1,document.activeElement?.blur()}function u(){e.playing&&(e.playing=!1,a.pause(),s(),k("journey").textContent=st[e.route][0]+"  ·  "+zt[e.time]+"  ·  "+k("kmh").textContent+" км/ч",k("hud").hidden=!0,k("paused").showModal())}function m(n){e.photo=n,k("photoBar").hidden=!n,n&&k("paused").close(),a.photo(n),n||k("paused").showModal()}k("photo").onclick=()=>m(!0),k("leavePhoto").onclick=()=>m(!1),k("savePhoto").onclick=a.capture,k("resume").onclick=()=>h(),k("adjust").onclick=()=>r(!1),k("keys").onclick=()=>r(!0),k("again").onclick=()=>h(!0),k("rescue").onclick=()=>{a.recover(),h(),f("Машина на дороге")},k("home").onclick=()=>{k("paused").close(),k("menu").hidden=!1},k("paused").oncancel=n=>{n.preventDefault(),h()},k("pause").onclick=u,k("wipe").onclick=a.wipe;const i=()=>{const n=a.view();k("camera").classList.toggle("on",n),k("wipe").hidden=n,f(n?"Вид снаружи · потяните для обзора":"Вид из салона")};k("camera").onclick=i;const p=()=>f(["Фары выключены","Ближний свет","Дальний свет"][a.lights()]);k("lamp").onclick=p,k("start").onclick=()=>h(),k("reset").onclick=()=>h(!0);for(const n of document.querySelectorAll("[data-code]"))n.onpointerdown=g=>{n.setPointerCapture(g.pointerId),a.key(n.dataset.code,!0),n.classList.add("held")},n.onlostpointercapture=()=>{a.key(n.dataset.code,!1),n.classList.remove("held")};return addEventListener("keydown",n=>{if(!(k("modal").open||n.metaKey||n.altKey||n.ctrlKey)&&!(n.repeat||k("paused").open)){if(e.photo){n.code==="Escape"&&(n.preventDefault(),m(!1));return}n.code==="KeyF"?c():n.code==="KeyM"?l():e.playing?(n.code==="Escape"?u():n.code==="KeyC"?i():n.code==="KeyV"?a.wipe():n.code==="KeyR"?(a.restart(),f("С начала маршрута")):n.code==="KeyH"?k("hud").hidden=!k("hud").hidden:n.code==="KeyL"?p():n.code==="KeyT"?(e.time=(e.time+1)%3,a.time(e.time),f(zt[e.time])):a.key(n.code,!0),n.preventDefault()):n.code==="Enter"&&document.activeElement===document.body?h():(n.code==="ArrowRight"||n.code==="ArrowLeft")&&(e.route=(e.route+(n.code==="ArrowRight"?1:st.length-1))%st.length,s())}}),addEventListener("keyup",n=>a.key(n.code,!1)),addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),s(),t(),e.update=(n,g)=>{const v=String(Math.round(n.speed*3.6)),x=n.reverse?"R":"D"+n.gear;k("kmh").textContent!==v&&(k("kmh").textContent=v),k("gear").textContent!==x&&(k("gear").textContent=x),k("lamp").classList.toggle("on",!!g)},e}const fe=new Eo({antialias:!0,powerPreference:"high-performance"});fe.shadowMap.type=Vo;document.body.prepend(fe.domElement);const W=$o(),te=new m0(W),qt=v0(W);te.weather=qt;te.scene.add(qt);const he=new ls(fe,W),Ut=new hs(te.scene,W),It=new ds(te.scene),se=new Pt(61,1,.15,520),ge=new g0(W),N=new ms(new uo),Pe=new x0;let gt={},je=0,Dt=0,pt=0,Re=1,nt=0,eo=1;const Xe=fe.domElement;let it=null,pe=!1,me,ve=.58,Ne=.28,Fe=6.25;function Tt(){return pe=!pe,he.lens.valid=!1,me||(me=new ss(te,W)),me.root.visible=!1,me.next=0,ge.nextMirror=0,ge.turn=0,ct(),we=0,ve=.58,pe}Xe.onwheel=a=>{(ae.playing||ae.photo)&&pe&&(Fe=R(Fe+a.deltaY*.007,4.4,9))};let re=null,we=0,Nt=0;Xe.onpointerdown=a=>{!ae.playing&&!ae.photo||re||(Xe.setPointerCapture(a.pointerId),re={id:a.pointerId,x:a.clientX,y:a.clientY,orbit:ve,elevation:Ne,pan:we})};Xe.onpointermove=a=>{if(re?.id===a.pointerId&&pe){ve=re.orbit+(a.clientX-re.x)*6/innerWidth,Ne=R(re.elevation+(a.clientY-re.y)*2/innerHeight,.034,1.27);return}re?.id===a.pointerId&&(Nt=R(re.pan+(a.clientX-re.x)*1.45/innerWidth,-.69,.67))};function ct(){re=null,Nt=0}Xe.onlostpointercapture=ct;function Rt(){se.aspect=innerWidth/innerHeight;const a=innerWidth*innerHeight;eo=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Re]/a),[.83,1.15,1.6,2][Re]),fe.setPixelRatio(eo),fe.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(ae.playing||ae.photo)&&Rt()});function to(a){me&&(me.next=0),Ho(W,N.road,a),W.beams.value=+(a!==0),te.shadowFrom=1/0,ge.turn=0,ge.nextMirror=0}function oo(){ct(),we=0,It.reset(),he.reset(),Ut.reset(),N.reset(),je=0,me&&(me.next=0),pt=0,nt=0,gt={},ge.turn=0,ge.nextMirror=0,ge.lean=0}const ae=y0({view:Tt,photo(a){a?(it={exterior:pe,orbit:ve,elevation:Ne,distance:Fe},pe||Tt(),Rt(),ve=.72,Ne=.21,Fe=5.95):it&&(it.exterior||Tt(),{orbit:ve,elevation:Ne,distance:Fe}=it,it=null,ct(),xt(0))},capture(){xt(0),Xe.toBlob(a=>{if(!a)return;const e=document.createElement("a");e.href=URL.createObjectURL(a),e.download="Horizon-"+N.road.id+"-"+Math.round(N.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(){he.wipe()},recover(){It.reset(),he.lens.valid=!1,N.recover(),Ut.reset(),nt=we=ge.nextMirror=ge.lean=0},play(a,e){e&&(te.clear(),N.road=new uo(a.route),oo()),(e||a.time!==W.tod.value)&&to(a.time),Rt(),qt.geometry.setDrawRange(0,Math.floor(N.road.profile.particles*[.32,.64,.86,1][Re])),te.update(N,Re),Pe.play(),Pe.mix(a),Pe.volume(a.muted?0:a.volume/100),Dt=performance.now()},pause(){ct(),gt={},Pe.volume(0)},volume(a){Pe.volume(a)},lights(){return W.beams.value=(W.beams.value+1)%3,W.beams.value},settings(a){N.assist=a.assist,Re!==a.quality&&(te.shadowFrom=1/0),Re=W.quality.value=a.quality,Pe.mix(a)},key(a,e){gt[a]=e},time:to,restart:oo});function xt(a){const{x:e,s:t,yaw:o,road:s}=N,r=ae.shake/100*(ae.lens===2?1.23:1),l=r*((s.rough+.8*N.off)*R(N.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+N.bump*.024*Math.sin(58*je));se.position.set(e,s.y(t,e)+1.31+l+N.heave*.32*r,-t),nt=be(nt,N.roll*1.35+.24*Math.atan2(N.v,Math.max(3,Math.abs(N.u))),5,a),we=be(we,Nt,re?15:6,a),se.rotation.set(Math.atan(s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o))-.136+(N.pitch+l*.33)*r,-o-nt*r-we,N.roll*r+s.bank(t),"YXZ"),se.fov=ae.fov+R((N.speed-14)/27)*6+R(1.38-se.aspect)*14,se.updateProjectionMatrix(),W.eye.value.copy(se.position),W.facing.value.set(Math.sin(o),-Math.cos(o)),W.grade.value=s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o)+N.pitch,W.roll.value=N.roll+s.bank(t),W.clockT.value=je,te.update(N,Re),te.maps.update(a),te.sunDepth.draw(fe,te),It.update(N,je);const d=N.events;for(const f of d)f.type==="hit"&&Pe.impact(f);if(Ut.update(a,d),he.update(a,ae,N,W,d),d.length=0,he.u.outside.value=Number(pe),pe){!ae.photo&&N.speed>1&&!re&&(ve=be(ve,Math.round(ve/(2*Math.PI))*2*Math.PI,1.6,a)),me.update(fe,te,N,W,je,he.u.blade.value);const f=ve-o,c=me.root.position,h=Fe*Math.cos(Ne),u=c.x+Math.sin(f)*h,m=c.z+Math.cos(f)*h;se.position.set(u,Math.max(s.y(-m,u)+.38,c.y+.81+Math.sin(Ne)*Fe),m),se.lookAt(c.x,c.y+.79,c.z),se.fov=R(40+Math.max(0,1.47-se.aspect)*47+N.speed*.32,40,100),se.updateProjectionMatrix()}he.u.pan.value=we,W.chase.value=Number(pe),he.draw(fe,te,se,a),W.chase.value=0,pe||ge.draw(fe,te,se,N,W,a,Re,r,we,he.lens.cabin,he.lens.world.texture),he.lens.compose(fe,se),ae.update(N,W.beams.value),a>0&&Pe.update(N,je)}function vo(a){if(ae.playing){const e=R((a-Dt)/1e3,0,.1);for(Dt=a,pt+=e,je+=e;pt>=1/120;)N.step(1/120,gt),pt-=1/120;xt(e)}ae.photo&&xt(0),requestAnimationFrame(vo)}requestAnimationFrame(vo);
