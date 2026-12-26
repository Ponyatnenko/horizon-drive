import{B as Lt,V as E,a as Bt,b as Yt,D as e0,R as d0,c as ke,L as ze,d as f0,e as Kt,M as jt,S as Se,f as $,g as p0,T as Ft,C as Te,h as o0,F as ie,G as st,i as Ut,j as u0,W as m0,k as s0,l as g0,m as Tt,n as we,P as mt,o as v0,p as he,q as Nt,r as x0,s as b0,t as ae,H as Ie,U as Fe,u as Pe,v as w0,w as i0,x as y0,N as M0,A as a0,y as _0,Q as n0,z as k0,E as z0,I as S0,J as r0,K as ye,O as T0,X as P0,Y as Ne,Z as R0,_ as Ee,$ as se,a0 as C0,a1 as A0,a2 as D0,a3 as L0,a4 as U0}from"./three-BAXpTOgC.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Vt=new E;function at(i,t,e,o,s,r){const l=2*Math.PI*s/4,d=Math.max(r-2*s,0),u=Math.PI/4;Vt.copy(t),Vt[o]=0,Vt.normalize();const h=.5*l/(l+d),p=1-Vt.angleTo(i)/u;return Math.sign(Vt[e])===1?p*h:d/(l+d)+h+h*(1-p)}class Qt extends Lt{constructor(t=1,e=1,o=1,s=2,r=.1){const l=s*2+1;if(r=Math.min(t/2,e/2,o/2,r),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:o,segments:s,radius:r},l===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const u=new E,h=new E,p=new E(t,e,o).divideScalar(2).subScalar(r),f=this.attributes.position.array,g=this.attributes.normal.array,n=this.attributes.uv.array,c=f.length/6,a=new E,v=.5/l;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(u.fromArray(f,m),h.copy(u),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),f[m+0]=p.x*Math.sign(u.x)+h.x*r,f[m+1]=p.y*Math.sign(u.y)+h.y*r,f[m+2]=p.z*Math.sign(u.z)+h.z*r,g[m+0]=h.x,g[m+1]=h.y,g[m+2]=h.z,Math.floor(m/c)){case 0:a.set(1,0,0),n[x+0]=at(a,h,"z","y",r,o),n[x+1]=1-at(a,h,"y","z",r,e);break;case 1:a.set(-1,0,0),n[x+0]=1-at(a,h,"z","y",r,o),n[x+1]=1-at(a,h,"y","z",r,e);break;case 2:a.set(0,1,0),n[x+0]=1-at(a,h,"x","z",r,t),n[x+1]=at(a,h,"z","x",r,o);break;case 3:a.set(0,-1,0),n[x+0]=1-at(a,h,"x","z",r,t),n[x+1]=1-at(a,h,"z","x",r,o);break;case 4:a.set(0,0,1),n[x+0]=1-at(a,h,"x","y",r,t),n[x+1]=1-at(a,h,"y","x",r,e);break;case 5:a.set(0,0,-1),n[x+0]=at(a,h,"x","y",r,t),n[x+1]=1-at(a,h,"y","x",r,e);break}}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.segments,t.radius)}}function l0(i,t=!1){const e=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},l={},d=i[0].morphTargetsRelative,u=new Bt;let h=0;for(let p=0;p<i.length;++p){const f=i[p];let g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const n in f.attributes){if(!o.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+n+'" attribute exists among all geometries, or in none of them.'),null;r[n]===void 0&&(r[n]=[]),r[n].push(f.attributes[n]),g++}if(g!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(d!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const n in f.morphAttributes){if(!s.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;l[n]===void 0&&(l[n]=[]),l[n].push(f.morphAttributes[n])}if(t){let n;if(e)n=f.index.count;else if(f.attributes.position!==void 0)n=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,n,p),h+=n}}if(e){let p=0;const f=[];for(let g=0;g<i.length;++g){const n=i[g].index;for(let c=0;c<n.count;++c)f.push(n.getX(c)+p);p+=i[g].attributes.position.count}u.setIndex(f)}for(const p in r){const f=Ge(r[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,f)}for(const p in l){const f=l[p][0].length;if(f===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let g=0;g<f;++g){const n=[];for(let a=0;a<l[p].length;++a)n.push(l[p][a][g]);const c=Ge(n);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(c)}}return u}function Ge(i){let t,e,o,s=-1,r=0;for(let h=0;h<i.length;++h){const p=i[h];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=p.normalized),o!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}const l=new t(r),d=new Yt(l,e,o);let u=0;for(let h=0;h<i.length;++h){const p=i[h];if(p.isInterleavedBufferAttribute){const f=u/e;for(let g=0,n=p.count;g<n;g++)for(let c=0;c<e;c++){const a=p.getComponent(g,c);d.setComponent(g+f,c,a)}}else l.set(p.array,u);u+=p.count*e}return s!==void 0&&(d.gpuType=s),d}const C=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),j0=(i,t,e)=>i+(t-i)*e,ht=(i,t,e,o)=>j0(i,t,1-Math.exp(-e*o)),Pt=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:B,cos:vt,abs:kt}=Math,q0=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,t,e,o,s,r,l,d,u,h,p])=>({grip:i,width:t,rough:e,scale:o,particles:s,count:r,height:l,range:d,crown:u,fog:h,sunset:p}));class c0{constructor(t=0){this.id=t,this.profile=q0[t];const{grip:e,width:o,rough:s,scale:r}=this.profile;Object.assign(this,{grip:e,width:o,rough:s,scale:r}),this.obstacles=new Map}defect(t,e){if(this.id===0)return C((kt(t)-10)*.33)*C((B(t*.039+B(t*.097)+e*.22)+.32*vt(t*.27-e*.5)-1.02)*3);const o=Math.floor((t+10)/20),s=B(o*57.74+this.id*83.9),r=(t-o*20-s*5)/(1.03+.64*vt(o*13)),l=(e-2.55*B(o*3.54+this.id)-.18*r)/(.61+.24*s);return C(1-r*r-l*l)*(.58+.4*B(o*17.13))}ice(t,e){return this.id===0?C((kt(t)-10)*.33)*C((B(t*.096+B(.27*t)*.28)-.72+.16*vt(1.7*e+t*.7))*4):0}water(t,e){const o=C((B(.43*t+1.6*e+.57*B(t*.15))+vt(.23*t-2.1*e)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(t,e)):this.id===1||this.id===2?this.defect(t,e)*.76:0}contact(t,e,o){const s=e-this.x(t),r=kt(s)-this.width,l=C((r+.36)*1.25),d=this.ice(t,s)*(1-l),u=this.water(t,s),h=this.id===0?Math.max(this.defect(t,s)*.12,C((r+.17)*.86)*(.8+.18*B(t*.2))):l*.21+u*.14;o.height=this.y(t,e),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],d>.5&&(o.material="ice"),u>.3&&(o.material="water"),l>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*l-.47*d-.31*u),Object.assign(o,{depth:h,water:u,loose:l,x:e,s:t})}x(t){const e=t/this.scale;return this.scale*(20*vt(e*.019)+6.5*vt(e*.036+this.id)+32*B(e*.008+this.id)+2.4*B(e*.053))}slope(t){return(this.x(t+.2)-this.x(t-.2))*2.5}height(t){return 3.2*vt(t*.014+this.id)+.72*B(t*.037)+1.2*vt(t*.023)}grade(t){return(this.height(t+.2)-this.height(t-.2))*2.5}bank(t){return .022*B(t*.033+this.id)}y(t,e){const o=e-this.x(t),s=kt(o),r=Math.max(0,s-this.width);let l=this.height(t)+this.bank(t)*C(o,-6,6);if(!r){const p=kt(kt(kt(o+.12*B(t*.19))-this.width*.47)-.78),f=Math.exp(-p*p*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),g=this.id===0?.089*this.defect(t,o):0,n=this.id===0?0:this.defect(t,o)*(this.id===3?.021:.051);return l+C((this.width-s)*2)*(this.rough*.009*(B(1.7*t+o)+B(.78*t-o))-.052*this.water(t,o)-f+g-n)}if(this.id===3&&o<0)return l-Math.max(0,r-1)*1.5;const d=B(t*.46+s)*.13+B(.11*t-s*.63)*.28+B(.026*t+s*.31)*.46,u=this.id===3?.6:this.id===2?.012:.13,h=this.id===0?.68+.21*B(.2*t):.06;return l+C(r*.9)*(d*(this.id===2?.34:1)+h)+Math.max(0,r-3)*u*(1+B(t*.05+o*.1)*.44)}}const I0=i=>new E(...i.match(/../g).map(t=>parseInt(t,16)/255)),F0=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function N0(){const i=Pt(5482),t=new e0(Uint8Array.from({length:256*256},()=>i()*255),256,256,d0);t.wrapS=t.wrapT=ke,t.generateMipmaps=!0,t.magFilter=ze,t.minFilter=f0,t.needsUpdate=!0;const e={};for(const[o,s]of Object.entries({shade:0,chase:0,noiseTex:t,grade:0,quality:1,street:Array.from({length:5},()=>new E(0,-1e3,0)),lampWarmth:0,sun:new E,eye:new E,facing:new Kt,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Kt}))e[o]={value:s};return e}function E0(i,t,e){const o=t.id,[s,r,l,d]=F0[o][e].split(" ").map(I0),u=[.77,t.profile.sunset,-.31][e];i.sun.value.set(u,[.69,.105,.32][e],-1).normalize(),i.zenith.value=s,i.mist.value=r,i.ambient.value=l,i.sunlight.value=d,i.density.value=t.profile.fog*[.78,1,1.21][e],i.region.value=o,i.tod.value=e,i.halfWidth.value=t.width}const K=`
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
  uniform vec3 street[5]; uniform float grade,quality;uniform float region,tod,density,clockT,beams,halfWidth;
  float sat(float x){return clamp(x,0.,1.);}
  float n(vec2 p){return texture2D(noiseTex,(p+.5)/256.).r;}
  float fb(vec2 p){return .48*n(p)+.275*n(2.07*p)+.15*n(4.21*p)+.095*n(8.7*p);}
  float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
  float halo(vec3 d){return pow(max(0.,dot(d,sun)),10.);}
  vec3 air(vec3 d){
    return mist+sunlight*halo(d)*(tod==1.?.32:.13);
  }
  float shadow(vec3 p){
    vec2 uv=(vec2(p.x,-p.z)-shadowAt)/160.+.5;
    return mix(1.,texture2D(shadowTex,vec2(uv.x,1.-uv.y)).r,
      1.-smoothstep(.42,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
  }
  vec3 illuminate(vec3 p){
    vec3 dp=p-eye;
    float along=dot(dp.xz,facing);
    float side=abs(dot(dp.xz,vec2(facing.y,-facing.x)));
    float high=step(1.5,beams);
    float spread=.45+max(along,0.)*mix(.226,.178,high);
    vec2 lobes=(vec2(side)+vec2(-.69,.69))/spread;
    float dist=length(dp);
    float cut=smoothstep(-.38,.19,-dp.y-.53+grade*along+.009*along);
    cut=mix(cut,smoothstep(-.8,.47,-dp.y+.28+grade*along+.058*along),high);
    float head=min(1.,beams)*cut*smoothstep(.5,3.,along)*dot(exp(-lobes*lobes),vec2(.59+.1*high))*exp(-mix(.037,.019,high)*dist);
    vec3 glow=head*vec3(1.,.92,.74)*(tod==0.?.32:tod==1.?.66:1.24);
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
  vec3 haze(vec3 c,vec3 p){
    vec3 dp=p-cameraPosition;
    float d=length(dp);
    vec3 dir=dp/d;
    float f=max(0.,d-7.)*density;
    vec3 fog=air(dir);
    if(region==1.){
      float smoke=fb(p.xy*.055+p.z*.038+vec2(-.055,-.09)*clockT);
      fog*=.49+.77*smoke;
      fog*=1.-.48*smoothstep(.015,.18,dir.y);
      fog=mix(fog,mist*.58,smoothstep(58.,135.,d));
      f*=.58+smoke;
    }
    if(region==4.||region==0.){
      float layer=exp(-abs(dp.y+1.)*.56);
      f*=.77+layer*.54;
      fog+=sunlight*layer*halo(dir)*.21;
    }
    if(region==0. && tod!=0.){
      float band=exp(-abs(dp.y-1.5)*.27);
      fog+=vec3(.47,.25,.125)*band;
      f*=1.22+band*.43;
    }
    if(quality>1. && tod!=0. && region!=2.){
      // Integrate a Gaussian halo only along the visible part of each view ray.
      for(int i=0;i<5;i++){
        vec3 rel=street[i]-cameraPosition;
        float along=clamp(dot(dir,rel),0.,d);
        vec3 nearPoint=rel-dir*along;
        float dist2=dot(nearPoint,nearPoint);
        c+=vec3(.176,.079,.026)*exp(-.106*dist2)*smoothstep(.5,6.,along);
      }
      if(beams>0.){
        float align=max(0.,dot(dir.xz,facing));
        float mistBeam=exp(-abs(dir.y-grade+.024)*11.)*pow(align,18.);
        c+=vec3(.96,.85,.61)*mistBeam*min(.08,d*.0016)*beams;
      }
    }
    float veil=1.-exp(-f*(.26+f*.55));
    return mix(c,fog,max(veil,smoothstep(155.,255.,d)));
  }
`;function G0(i,t){const e=new jt(new Se(440,32,20),new $({uniforms:{...i,horizon:{value:new Ft().load(t)}},side:p0,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:K+`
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
        gl_FragColor=vec4(c,1.);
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
      gl_FragColor=vec4(c,1.);
    }`}));return e.frustumCulled=!1,e.renderOrder=10,e}function Et(i,t,e){const o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);const s=new Te(o);return s.colorSpace=o0,s.anisotropy=4,s}function Be(i=!1){return Et(512,256,(t,e,o)=>{const s=Pt(8559),{sin:r}=Math,l=t.createImageData(e,o);for(let d=0;d<e*o;d++){const u=d%e,h=d/e|0,p=h+5*r(u*.023+h*.07)+3*r(u*.02)+4*r(.034*h),f=i?74+5*r(p*.94)+7*r(p*.48+1.5*r(.034*u))+17*r(p*.124)+s()*10:29+s()**3*24;l.data.set(i?[f*1.28,f*.68,f*.36,255]:[f,f*1.03,f*1.11,255],d*4)}if(t.putImageData(l,0,0),i){const d=t.createLinearGradient(0,0,0,o);d.addColorStop(0,"#0009"),d.addColorStop(.2,"#fff2"),d.addColorStop(.63,"#0001"),d.addColorStop(1,"#000a"),t.fillStyle=d,t.fillRect(0,0,e,o)}})}function B0(i){return Et(512,512,(t,e,o)=>{t.translate(256,256);const s=(d,u)=>{t.fillStyle=u,t.beginPath(),t.arc(0,0,d,0,Math.PI*2),t.fill()},r=(d,u,h,p,f="#ffedcd")=>{t.font="500 "+p+"px Arial",t.fillStyle=f,t.textAlign="center",t.textBaseline="middle",t.fillText(d,u,h)};s(255,"#3b3d42"),s(248,"#080909");const l=t.createLinearGradient(0,-242,0,242);if(l.addColorStop(0,"#0c0b0a"),l.addColorStop(.52,"#242325"),l.addColorStop(1,"#141315"),s(238,l),i<2){const d=i?35:48;for(let u=0;u<=d;u++){const h=-2.29+4.58*u/d,p=u%(i?5:4)===0;t.save(),t.rotate(h),t.fillStyle=i&&u>=30?"#ee4f2c":"#f9eed3",t.fillRect(-2,-220,p?6:3,p?25:13),t.restore(),p&&r(i?u/5:u*5,Math.sin(h)*163,-Math.cos(h)*163,31)}if(r(i?"1/min × 1000":"km/h",0,57,20),!i)r("H O R I Z O N",0,-86,16);else{t.save(),t.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let u=0;u<12;u++)t.rotate(Math.PI/6),t.fillStyle="#ceb99c",t.fillRect(-2,-55,4,8);t.fillStyle="#ffae4e",t.fillRect(-2,-36,4,36),t.rotate(-1.3),t.fillRect(-3,-29,6,29),t.restore()}}else{for(let d=0;d<3;d++){const u=d*2.094;t.save(),t.rotate(u),t.translate(0,-80);for(let h=-5;h<=5;h++)t.save(),t.rotate(h*.18),t.fillStyle="#ffedce",t.fillRect(-2,-129,h%5?3:6,h%5?9:22),t.restore();t.rotate([.48,.78,-.15][d]),t.fillStyle="#ff9d26",t.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),t.restore()}r("E    1/2    F",0,-161,22),r("°C",-81,14,24),r("OIL",91,13,22)}})}function O0(){const i=Et(384,96,()=>{}),t=i.image.getContext("2d");let e="";function o(s,r,l){const d=s.reverse?"R":"D"+s.gear,u=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),h=d+u+r+l;if(e===h)return;e=h;const p=t;p.fillStyle="#070808",p.fillRect(0,0,384,96),p.fillStyle=l?"#ffba62":"#f9edcf",p.font="bold 66px Arial",p.textAlign="center",p.fillText(d,51,71),p.fillStyle="#393735",p.fillRect(101,9,4,78);let f=131;p.font="bold 59px monospace";for(const g of u)p.fillStyle=l?"#ffaa52":"#f6e7c9",p.fillText(g,f,69),f+=g==="."?16:37;if(r){p.lineWidth=5,p.strokeStyle=r===2?"#56aeff":"#59e493",p.beginPath(),p.moveTo(347,27),p.bezierCurveTo(383,25,383,72,347,70),p.closePath();for(let g=0;g<4;g++)p.moveTo(341,29+12*g),p.lineTo(317,(r===2?29:37)+12*g);p.stroke()}i.needsUpdate=!0}return{map:i,update:o}}const Xt=.323,et=[1.29,-1.51],re=.77,Oe=et[0]-et[1];function V0(i,t,e){if(t<0)return 0;const o=Math.tan(i)/Oe;return Math.atan(Oe*o/(1-e*o))}function X(i){const t=[],e=i[0].length;for(let s=1;s<i.length;s++)for(let r=1;r<e;r++){const l=s*e+r;t.push(l-e-1,l-1,l,l-e-1,l,l-e)}const o=new Bt;return o.setAttribute("position",new ie(i.flat(2),3)),o.setIndex(t),o.computeVertexNormals(),o}const Wt=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,pe=i=>.907+.026*i-.051*(i/2.31)**8,xt=i=>.749+.019*i,ue=i=>.534+.011*i,W0=i=>i.slice().reverse().map(([t,e,o])=>[-t,e,o]),Ve=(i,t)=>i.map(([e,o,s])=>[e*t,o,s]);function $0({add:i,bead:t,box:e,paint:o,seal:s,chrome:r,grey:l,cladding:d,gold:u}){const h=[],p=[],f=[],g=[];for(let n=0;n<=210;n++){const c=-2.31+n*.022,a=Wt(c),v=pe(c),m=Math.min(...et.map(j=>Math.abs(c+j))),x=c<-et[0]-.39||c>-et[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(m/.393)**2)),w=.025*Math.max(0,1-(m/.59)**2),S=xt(c)+.033,T=[[a-.078,x,c],[a-.009,x+.005,c],[a+w,x+.019,c],[a+w,Math.max(x+.021,.577+.017*c),c],[a+w*.76,xt(c)-.012,c],[a+.006+w*.63,xt(c),c],[a+.004+w*.54,xt(c)+.012,c],[a-.006,S,c],[a-.019,v-.042,c],[a-.042,v-.018,c],[a-.082,v-.008,c],[a-.15,v-.006,c],[a-.177,v-.001,c],[a-.235,v+.002,c],[.427,v+.011,c],[.396,v+.011,c],[.361,v+.008,c]];h.push([...T,[0,v+.014,c],...W0(T)]),n%3===0&&(p.push([a-.032,v-.026,c]),f.push([a+.006+w*.63,xt(c),c]),(c<-.97||c>1.64)&&g.push([a-.152,v-.005,c]))}i(X(h),o);for(const n of[h[0],h.at(-1)]){const c=n.slice(7,-7);i(X([c,c.map(([a,,v])=>[a,.48,v])]),o)}e(0,.425,0,1.25,.49,4.47,s,.067);for(const n of[-1,1]){const c=w=>Ve(w,n);t(c(p),.0035,r),t(c(f),.0029,s);for(const w of[-1,1])t(c(g.filter(S=>S[2]*w>0)),.0036,s);for(const w of et){const S=[],T=[];for(let j=0;j<=52;j++){const A=Math.PI*j/52,D=(G,H,it)=>{const M=-w+G*Math.cos(A),R=.219+H*Math.sin(A),_=Math.max(0,.36-R)*.26;return[n*(Wt(M)+it-_),R,M]};S.push([D(.392,.504,.019),D(.399,.518,.028),D(.417,.533,.023),D(.445,.546,.009)]),T.push([D(.389,.501,.017),D(.389,.501,-.31),D(0,0,-.31)])}i(X(S.slice(10,-10)),o),i(X(S.slice(0,11)),d),i(X(S.slice(-11)),d),i(X(T),s)}const a=[],v=[],m=[];for(let w=0;w<=38;w++){const S=w/38,T=(j,A)=>{const D=.405*Math.sqrt(1-((j-.208)/.53)**2),G=-et[0]+D+(et[0]-et[1]-2*D)*S;return[n*(Wt(G)+A),j+.011*G,G]};a.push([T(.208,-.033),T(.22,.001),T(.26,.014),T(.38,.021),T(.51,.018),T(.54,.01),T(.55,0)]),v.push([T(.486,.018),T(.49,.025),T(.522,.025),T(.526,.018)]),m.push([T(.526,.017),T(.531,.026),T(.539,.026),T(.543,.012)])}i(X(a),d),i(X(v),s),i(X(m),r);for(const w of[-.813,.209,1.086]){const S=w>1,T=[[.821,pe(w)+.004,w+.03],[.87,pe(w)-.021,w+.018],[.895,xt(w)+.035,w],[.908,xt(w),w],[.909,.61,w-.011],[.915,ue(w)+.02,w-.018],[.924,ue(w)-.001,w-.021],[.925,ue(w)-.045,w-.025],[.923,.454,w-.032],[.919,.373,w-(S?.061:.034)],[.907,.262,w-(S?.086:.038)],[.883,.225,w-(S?.092:.043)]];t(c(T),.0042,s)}for(const w of[.039,.914]){const S=xt(w)+.033;e(.906*n,S,w,.032,.053,.19,s,.014),e(.922*n,S+.008,w,.024,.022,.159,l,.01),e(.935*n,S+.014,w,.006,.006,.132,r,.003),e(.936*n,S+.002,w+.063,.007,.011,.01,r,.003)}e(n*Wt(-1.894),.679,-1.894,.026,.035,.096,s,.011),e(n*(Wt(-1.894)+.011),.679,-1.894,.021,.027,.085,u,.009),e(n*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,e(n*.906,.976,-.713,.219,.065,.126,s,.032);const x=e(n*.993,1.018,-.72,.208,.132,.177,o,.055);x.rotation.y=n*.19,e(n*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=n*.19,e(n*1.006,1.02,-.618,.172,.095,.012,r,.006).rotation.y=n*.19}for(const n of[-1,1]){const c=[];for(let v=0;v<=12;v++){const m=v*Math.PI/24;c.push([.708+.184*Math.sin(m),2.181+.216*Math.cos(m),Math.sin(m),Math.cos(m)])}c.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,n===1?1.91:1.69,1,0]);const a=(v,m)=>{const x=c.map(([w,S,T,j],A)=>v.map(([D,G])=>{const H=n===1?-et[1]:et[0],it=A===c.length-1?H+.392*Math.sqrt(1-((D-.208)/.53)**2):S,M=D+.011*it*n;return[w+T*G,M,n*(it+j*G)]}));i(X([...x.slice(1).reverse().map(w=>Ve(w,-1)),...x]),m)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],d),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],r),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function H0({box:i,add:t,seal:e,chrome:o,grey:s,gold:r},l,d,u){for(const h of[-1,1]){const p=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],f=(n,c,a,v,m,x=0)=>{const w=n.map(([S,T])=>{const j=Math.max(0,Math.min(1,(S-.765)*11)),A=(D,G)=>[h*(S+D*j),c+G,m*(T+D*(1-j))];return[A(x-.018,-a*.5),A(x-.004,-a*.496),A(x,-a*.33),A(x+.003,0),A(x-.001,a*.37),A(x-.008,a*.5),A(x-.033,a*.5)]});t(X(w),v)};f(p,.641,.207,e,-1,-.004),f(p,.642,.161,r,-1,.009);for(let n=0;n<3;n++)f(p,.603+.037*n,.004,s,-1,.013);i(h*.53,.641,-2.314,.402,.226,.088,e,.024),i(h*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[n,c]of[[.426,.143],[.611,.211]])i(h*n,.643,-2.373,c,.181,.021,l,.01);i(h*.503,.643,-2.386,.006,.178,.005,s);const g=[[.347,2.336],[.364,2.36],[.502,2.36],...p];f(g,.69,.232,e,1);for(let n=0;n<5;n++)f(g,.607+n*.043,.039,n===4?r:d,1,.013);i(.426*h,.736,2.378,.128,.033,.015,u,.007),i(.67*h,.451,2.436,.14,.027,.01,d,.004),i(.537*h,.535,2.401,.094,.014,.025,s,.005)}}function X0(i,{add:t,box:e,finish:o,finishMat:s,tyre:r,grey:l,seal:d,chrome:u}){const h=new st,p=s(10330789,.28),f=s(2237222,.023);function g(n,c){const a=n.map(([v,m])=>new Kt(m,v));t(new u0(a,64),c,[0,0,0],h).rotation.z=-Math.PI/2}g([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(n=>[[n-.004,Xt],[n-.003,.315],[n+.003,.315],[n+.004,Xt]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],r);for(const n of[.224,.229,.271,.288])g([[.106,n-.002],[.111,n],[.107,n+.002]],f);g([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],d),g([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],u),g([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],p),g([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],l),g([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],p),g([[.105,0],[.105,.041],[.1,.044]],l),g([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],u);for(let n=0;n<15;n++){const c=n*2*Math.PI/15,a=(x,w)=>[x,w*Math.cos(c),w*Math.sin(c)],v=new Lt(.023,.084,.042,1,4,1),m=v.attributes.position;for(let x=0;x<m.count;x++){const w=m.getY(x),S=m.getZ(x);m.setXYZ(x,m.getX(x)-.008*Math.cos(66*w),w,S*(.82+Math.pow(w/.043,2)*.41))}v.computeVertexNormals(),t(v,p,a(.086,.15),h).rotation.x=c,n%3===0&&(t(new Ut(.014,.014,.004,14),d,a(.104,.074),h).rotation.z=Math.PI/2,t(new Ut(.009,.009,.008,6),u,a(.107,.074),h).rotation.z=Math.PI/2)}for(let n=0;n<56;n++)for(const c of[-1,1]){const a=n*Math.PI/28;e(c*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,d,0,h).rotation.set(a,c*.34,0,"XYZ")}return o(h),et.flatMap((n,c)=>[-re,re].map((a,v)=>{const m=new st,x=h.clone();return m.position.set(a,Xt,-n),x.scale.x=Math.sign(a),m.add(x),i.add(m),{pivot:m,rim:x,index:c*2+v}}))}const Z0=(...i)=>new E(...i);function me(i){const t=new Map;for(const e of[...i.children]){if(!e.isMesh||e.material.map)continue;e.updateMatrix();const o=e.geometry.index?e.geometry.toNonIndexed():e.geometry;o.deleteAttribute("uv"),o.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(o),i.remove(e)}for(const[e,o]of t){const s=l0(o);i.add(new jt(s,e)),o.forEach(r=>r.dispose())}}class Y0{constructor(t,e){this.root=new st,this.root.visible=!1,t.scene.add(this.root);const o=this.body=new st;this.root.add(o),this.capture=new m0(256,{generateMipmaps:!0,minFilter:s0}),this.probe=new g0(.18,520,this.capture),this.next=0;const s=(M,R=.04,_=0)=>new $({uniforms:{...e,paint:{value:new Nt(M).convertLinearToSRGB()},shine:{value:_},gloss:{value:R},surround:{value:this.capture.texture}},side:he,vertexShader:`varying vec3 P,N,localPos;
    void main(){localPos=position;P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:K+`
    uniform samplerCube surround;
    uniform vec3 paint;
    uniform float gloss,shine;
    varying vec3 P,N,localPos;
    void main(){
      vec3 norm=normalize(N),V=normalize(cameraPosition-P);
      if(dot(norm,V)<0.)norm=-norm;
      vec3 R=reflect(-V,norm);
      float f=pow(1.-sat(dot(V,norm)),4.);
      vec3 env=textureCube(surround,R,gloss>.65?.15:1.18).rgb;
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
      gl_FragColor=vec4(c,transmission);
    }`}),r=s(4413801,.53),l=s(462613,.73),d=s(461067,.055),u=s(6514542,.91),h=s(3356989,.17),p=s(1513241,.014),f=s(3490634,.26),g=s(14444820,.15,.08),n=s(14278874,.31,.06),c=this.red=s(10096907,.16,.37),a=this.head=s(13289647,.29),v=this.reverse=s(12101007,.21),m=(M,R,_=[0,0,0],I=o)=>{const b=new jt(M,R);return b.position.set(..._),I.add(b),b},x=(M,R,_,I,b,y,k,P=0,L)=>m(P?new Qt(I,b,y,2,P):new Lt(I,b,y),k,[M,R,_],L);function w(M,R,_){const I=M.map(b=>Z0(...b));m(new x0(new b0(I),Math.max(8,I.length*3),R,7,!1),_)}const S={add:m,box:x,bead:w,finish:me,finishMat:s,paint:r,chrome:u,grey:h,seal:d,gold:g,cladding:f,tyre:p};$0(S),this.wheels=X0(this.root,S),l.transparent=!0,l.depthWrite=!1,l.forceSinglePass=!0;const T=s(4798772,.045);x(0,.92,.23,1.535,.069,2.13,d,.03),x(0,.971,-.696,1.411,.104,.408,h,.046),x(0,.991,1.135,1.384,.147,.405,T,.056);for(const M of[-1,1])x(M*.394,1.026,.319,.538,.327,.15,T,.063).rotation.x=.16,x(M*.394,1.222,.372,.341,.17,.139,T,.056),x(M*.394,1.113,1.18,.321,.139,.143,T,.047);const j=new st;o.add(j),j.position.set(-.378,.967,-.42),j.rotation.x=-.34,this.steering=new st,j.add(this.steering),m(new Tt(.172,.017,12,56),d,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,d,.015,this.steering),x(0,-.016,0,.151,.111,.046,h,.022,this.steering);for(const M of[-1,1])x(M*.078,-.091,0,.03,.139,.031,d,.012,this.steering).rotation.z=M*.51;me(this.steering),x(0,1.29,-.437,.252,.079,.036,d,.012),x(0,1.028,1.33,.238,.046,.076,d,.018),x(0,1.036,1.369,.212,.021,.013,c,.005);const D=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([M,R,_])=>Array.from({length:25},(I,b)=>{const y=b/12-1;return[_*y,R+.031*(1-y*y),M+(M<0?1:-1)*.052*y*y]}));m(X(D.slice(0,3)),l),m(X(D.slice(-3)),l),m(X(D.slice(2,-2).map(M=>M.map(([R,_,I])=>[R,_+.012,I]))),r);for(let M=0;M<10;M++){const R=(M+.6)/10,_=D.at(-3).map((I,b)=>I.map((y,k)=>y+(D.at(-2)[b][k]-y)*R+(k===1?.005:0)));w(_,.0013,h)}for(const M of[-1,1]){const R=y=>y.map(([k,P,L])=>[k*M,P,L]),_=D.map(y=>y[24]),I=_.map(([,y,k])=>[.816,.912+.026*k,k]);m(X(_.map((y,k)=>R([y,I[k]]))),l),w(R(_),.028,r),w(R(_.map(([y,k,P])=>[y+.018,k-.015,P])),.008,u),w(R(I),.019,d),w(R(I.map(([y,k,P])=>[y+.023,k,P])),.007,u);const b=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];m(X(b.map(R)),r),w(R(b[0]),.012,d),w(R(b[1]),.015,r);for(const y of[.183,.244]){const k=[.827,.917,y],P=[.699,1.406,y+.035];w(R([k,P]),.009,d)}m(X([R([[.827,.917,.183],[.699,1.406,.218]]),R([[.827,.917,.244],[.699,1.406,.279]])]),d),w(R([[.831,.931,.844],[.721,1.368,.73]]),.01,d),w(R([[.827,.945,1.054],[.724,1.364,.854]]),.004,u),w(R([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,d)}H0(S,a,c,v),this.wiper=new st,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new st,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,d,.006,this.arm),x(-.465,.009,0,.581,.007,.009,h,0,this.arm),x(0,.38,-2.444,.525,.135,.013,d,.006),x(0,.294,-2.405,.739,.068,.021,d,.009);for(let M=-1;M<=1;M++)x(0,.287+M*.017,-2.419,.67,.005,.009,h);for(const M of[-1,1])x(M*.574,.308,-2.407,.268,.069,.02,d,.009),x(M*.574,.308,-2.418,.241,.048,.012,n,.006);x(0,.654,-2.335,.684,.336,.094,u,.039),x(0,.656,-2.387,.623,.282,.017,d,.008);for(let M=0;M<8;M++)x(0,.534+M*.034,-2.398,.606,.009,.008,u);x(0,.654,-2.404,.017,.274,.011,u),x(0,.686,2.334,.65,.205,.051,h,.018),x(0,.807,2.345,.668,.022,.036,u,.01);const G=Et(512,112,M=>{M.fillStyle="#e5e1d5",M.fillRect(0,0,512,112),M.font="bold 72px Arial",M.fillStyle="#1b2631",M.textAlign="center",M.fillText("HORIZON",256,82)}),H=new we({map:G});for(const M of[-1,1])m(new mt(.492,.109),H,[0,M>0?.68:.38,M>0?2.365:-2.452]).rotation.y=M>0?0:Math.PI;for(const M of[-.602,-.518])m(new Ut(.038,.038,.25,32,1,!0),u,[M,.197,2.289]).rotation.x=Math.PI/2,m(new Ut(.033,.033,.22,32),d,[M,.197,2.297]).rotation.x=Math.PI/2,m(new Tt(.035,.003,8,28),u,[M,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,u,.009);for(const[M,R]of[[-2.335,.87],[2.322,.875]])w([[-.048,R,M],[-.016,R+.04,M],[.002,R+.011,M],[.017,R+.024,M],[.047,R,M]],.005,u),w([[-.048,R,M],[.047,R,M]],.004,u),m(new Se(.011,12,8),g,[.011,R+.031,M]);me(o);const it=Et(128,256,M=>{M.filter="blur(9px)",M.fillStyle="#000e",M.fillRect(17,18,94,220)});m(new mt(2.63,5.42),new we({map:it,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(t,e,o,s,r,l){const d=o.road,u=Math.cos(o.yaw),h=Math.sin(o.yaw);this.root.position.set(o.x,d.y(o.s,o.x),-o.s),this.root.rotation.set(d.grade(o.s)*u+d.bank(o.s)*h,-o.yaw,d.bank(o.s)*u-d.grade(o.s)*h,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-l,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:p,rim:f,index:g}of this.wheels){const n=o.wheels[g];p.rotation.y=-n.steering,f.rotation.x=n.rotation;const c=o.s+n.a*u-n.b*h,a=o.x+n.a*h+n.b*u,v=this.root.position.y+this.root.rotation.x*n.a+this.root.rotation.z*n.b;p.position.y=Xt-.004+v0.clamp(d.y(c,a)-v,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,r>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,e.weather.visible=!1,this.probe.update(t,e.scene),e.weather.visible=!0,this.next=r+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}class K0{constructor(t){const e=document.createElement("canvas");e.width=960,e.height=540,this.ctx=e.getContext("2d");const o=new Te(e);o.generateMipmaps=!1,o.minFilter=ze;const s=t.extensions.has("EXT_color_buffer_float");this.target=new ae(1,1,{type:s?Ie:Fe}),this.hdr=s,this.scene=new Pe,this.camera=new w0,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:o},frame:{value:this.target.texture},px:{value:new Kt},exposure:{value:1},mode:{value:0},gain:{value:1},t:{value:0},quality:{value:1}},this.scene.add(new jt(new mt(2,2),new $({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D frame,film;
      uniform float outside,exposure,mode,gain,t,quality,blade,speed,pan;
      uniform vec2 px;
      varying vec2 v;
      vec3 linearAt(vec2 uv){vec3 a=texture2D(frame,uv).rgb;return a*a;}
      void main(){
        vec2 d=v-.5;
        float r=dot(d,d);
        vec2 uv=v-d*r*(mode==2.?.097:mode==1.?.031:0.);
        vec2 windowUV=vec2(v.x+tan(pan)*px.x/px.y*.74,v.y);
        vec4 glass=texture2D(film,clamp(windowUV,0.,1.));
        float mask=(1.-outside)*min(.63,glass.a)*gain*(1.-smoothstep(.46,.5,abs(windowUV.x-.5)));
        vec2 slope=vec2(dFdx(mask),dFdy(mask));
        vec3 c=linearAt(uv+slope*.017);
        if(quality>0.){
          vec3 scatter=vec3(0.);
          for(int i=0;i<8;i++){
            float a=float(i)*2.399;
            vec2 off=vec2(cos(a),sin(a))*px*(2.+float(i)*2.7);
            scatter+=max(linearAt(uv+off)-.56,0.);
          }
          c+=scatter*(.018+mask*.045);
        }
        c*=exposure;
        c=mix(c,glass.rgb*glass.rgb*(.18+.65*c),mask);
        c+=max(0.,slope.y-slope.x)*(.07+c*.53);
        c=sqrt(max(c,0.));
        c=c/(1.+max(c-.78,0.)*.47);
        if(mode>0.){
          vec2 shift=d*r*px*(1.6+speed*6.);
          c.r=mix(c.r,texture2D(frame,uv+shift).r,.28);
          c.b=mix(c.b,texture2D(frame,uv-shift).b,.28);
          float noise=fract(52.982*fract(dot(gl_FragCoord.xy+floor(t*30.),vec2(.06711,.005837))));
          c=(c-.4)*1.06+.4+(noise-.5)*.032;
          c*=mode==1.?vec3(1.055,.99,.894):vec3(.968,1.,1.035);
        }
        vec2 delta=vec2(windowUV.x,1.-windowUV.y)*vec2(960.,540.)-vec2(487.,338.);
        vec2 axis=-vec2(cos(blade),sin(blade));
        float len=dot(delta,axis);
        float side=dot(delta,vec2(-axis.y,axis.x));
        float bladeDist=abs(side)-mix(2.3,3.4,step(74.,len));
        if(outside==0. && len>0. && len<383.)c=mix(c,vec3(.034+.12*smoothstep(1.,3.,side)),1.-smoothstep(-.6,.6,bladeDist));
        gl_FragColor=vec4(c*(1.-r*(.16+.15*mode)),1.);
      }`}))),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.u.exposure.value=1}wipe(){this.wiping=!0}update(t,e,o,s,r){if(t===0)return;const l=this.ctx,d=o.road.id,u=e.glass/100,h=r.some(n=>n.type==="hit"||n.depth>.09&&n.wheel<2),p=[14,8,2,.75,73][d]+(h?170:0);let f=!1;if(d===4&&u)for(let n=this.drops.length-1;n>=0;n--){const c=this.drops[n];l.save(),l.globalCompositeOperation="destination-out",l.fillStyle="#ffffffda",l.beginPath(),l.arc(c.x,c.y,c.r+1.5,0,7),l.fill(),l.restore(),c.y+=t*(c.r*8-o.speed*.44),c.x+=t*(Math.sin(c.y*.08)*4-o.v);const a=Math.atan2(338-c.y,487-c.x),v=Math.hypot(338-c.y,487-c.x);if(c.y>355||c.y<0||c.x<0||c.x>960||this.wiping&&Math.abs(a-this.angle-.1)<t*11&&v>74&&v<384){this.drops.splice(n,1);continue}for(let m=0;m<n;m++){const x=this.drops[m];if((c.x-x.x)**2+(c.y-x.y)**2<(c.r+x.r)**2){c.r=Math.min(7,Math.hypot(c.r,x.r)),this.drops.splice(m,1),n--;break}}l.fillStyle="#cceeff59",l.strokeStyle="#edfaff85",l.lineWidth=.8,l.beginPath(),l.ellipse(c.x,c.y,c.r,c.r*1.2,0,0,7),l.fill(),l.stroke(),f=!0}if(u)for(let n=Math.random();n<t*p;n++){const c=Math.random()*960,a=Math.random()*340,v=.65+Math.random()**3*(h?7:2.4);if(d===4&&!h&&v>1.8&&this.drops.length<62){this.drops.push({x:c,y:a,r:v});continue}l.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][d],h&&d===4&&(l.fillStyle="#522d1980"),l.beginPath(),l.ellipse(c,a,v,v*(d===4?1.6:.83),0,0,Math.PI*2),l.fill(),d===4&&(l.strokeStyle="#edfaff9a",l.lineWidth=.85,l.beginPath(),l.arc(c,a,v,.3,2.1),l.stroke()),f=!0}if(this.wiping){this.phase=Math.min(1,this.phase+t*1.14);const n=Math.sin(Math.PI*this.phase)*2.91;l.save(),l.translate(487,338),l.globalCompositeOperation="destination-out",l.lineWidth=309,l.strokeStyle="#fffffffa",l.beginPath(),l.arc(0,0,229,Math.PI+.09+Math.min(n,this.angle),Math.PI+.11+Math.max(n,this.angle)),l.stroke(),l.restore(),this.angle=n,this.phase>=1&&(this.wiping=!1,this.phase=0),f=!0}f&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=C(o.speed/38),this.u.gain.value=u,this.u.mode.value=e.lens,this.u.quality.value=e.quality,this.u.t.value=s.clockT.value;const g=s.tod.value!==0?.085*s.lampWarmth.value:0;this.u.exposure.value=ht(this.u.exposure.value,C([.98,1.08,1.21][s.tod.value]-g+s.shade.value*.07,.8,1.35),1.7,t)}draw(t,e,o){t.getDrawingBufferSize(this.u.px.value);const{x:s,y:r}=this.u.px.value,l=this.hdr&&this.u.quality.value>=2?Ie:Fe;this.target.texture.type!==l&&(this.target.dispose(),this.target.texture.type=l),this.target.setSize(s,r),this.u.px.value.set(1/s,1/r),t.setRenderTarget(this.target),t.render(e.scene,o),t.setRenderTarget(null),t.render(this.scene,this.camera)}}const Q0={powder:13229307,snow:12834026,ice:11123656,water:9873586,ash:5391422,gravel:12297610};class J0{constructor(t){const e=this.geo=new Bt;for(const s of["position","color"])e.setAttribute(s,new Yt(new Float32Array(384*3),3));const o=new i0(e,new $({vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=sqrt(color);}`,fragmentShader:`varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`}));o.frustumCulled=!1,t.add(o),this.reset()}reset(){this.items=[],this.index=0,this.geo.setDrawRange(0,0)}update(t,e){for(const o of e){const s=o.type==="hit"?25:1+Math.min(14,Math.floor((o.depth+.07)*o.speed));for(let r=0;r<s;r++){const l=this.index++%384,d=Math.min(8,o.speed*.28)*Math.random();this.items[l]={x:o.x,y:o.y+.09,s:o.s,vx:o.nx*d,vs:o.ns*d,vy:1+d*.79,life:.63},this.geo.attributes.color.setXYZ(l,...new Nt(Q0[o.material]||8544322).toArray())}}this.items.forEach((o,s)=>{o.life-=t,o.x+=o.vx*t,o.s+=o.vs*t,o.vy-=12*t,o.y+=o.vy*t,this.geo.attributes.position.setXYZ(s,o.x,o.life>0?o.y:-999,-o.s)});for(const o of Object.values(this.geo.attributes))o.needsUpdate=!0;this.geo.setDrawRange(0,this.items.length)}}class to{constructor(t){this.count=260;const e=new Bt;this.points=new Yt(new Float32Array(this.count*36),3),this.points.setUsage(y0),e.setAttribute("position",this.points),this.params=new Yt(new Float32Array(this.count*36),3),e.setAttribute("params",this.params),this.time={value:0},this.mesh=new jt(e,new $({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.058,.052,.049,fade*alpha);
        }`,transparent:!0,side:he,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,t.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(t,e){if(this.time.value=e,t.distance-this.distance<.42)return;this.distance=t.distance;const{x:o,s,yaw:r,road:l}=t,d=Math.cos(r),u=Math.sin(r),h=l.id===0||l.id===2||l.id===4||t.off>.15,p=C(t.slide+Math.abs(t.v)*.25);if(!h&&p<.38){this.previous=null;return}const f=[];for(const g of[-.89,-.67,.67,.89]){const n=o+d*g-u*1.38,c=s-u*g-d*1.38;f.push([n,l.y(c,n)+.012,-c])}if(this.previous){let g=this.index*12;for(const n of[0,2])for(const[c,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(c?f:this.previous)[a+n];this.params.setXYZ(g,a,c?t.distance:this.previousDistance,e),this.points.setXYZ(g++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=t.distance,this.previous=f}}function eo(i){const t=Math.cos(i.yaw),e=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const r=i.road.obstacles.get(s);if(r){for(const l of r)if(!(Math.abs(l.s-i.s)>3+l.radius||Math.abs(l.x-i.x)>3+l.radius))for(const d of[1.32,-1.32,0]){const u=i.x+d*e-l.x,h=i.s+d*t-l.s,p=Math.hypot(u,h)||.001,f=.94+l.radius-p;if(f<=0)continue;const g=u/p,n=h/p,c=g*e+n*t,a=g*t-n*e;i.x+=g*f,i.s+=n*f;const v=-(i.u*c+(i.v+i.omega*d)*a);if(v<=0)continue;const m=v*(l.material==="post"?1.02:1.16)/(1+(d*a)**2/i.inertia);i.u+=m*c,i.v+=m*a,i.omega=C(i.omega+m*d*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=C(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=c*i.bump,i.emit({type:"hit",x:l.x,s:l.s,y:i.road.y(l.s,l.x),material:l.material,speed:v,nx:g,ns:n,wheel:null}))}}}}const{abs:bt,sign:Z,cos:We,sin:ge,atan2:$e,tanh:oo}=Math,so=[490,300,208,157,122];class io{constructor(t){this.road=t,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:et.flatMap(t=>[-re,re].map(e=>({a:t,b:e,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(t,e){const o=this.road,s=bt(this.u),r=e.Space,l=e.KeyA||e.ArrowLeft,d=e.KeyD||e.ArrowRight,u=e.KeyW||e.ArrowUp,h=e.KeyS||e.ArrowDown,p=+!!d-+!!l;h&&!u&&this.u<.18&&(this.reverse=!0),u&&this.u>-.18&&(this.reverse=!1);const f=(this.reverse?u:h)||u&&h,g=(this.reverse?h:u)&&!f;this.braking=f||r?1:0,this.throttle=ht(this.throttle,g?1:0,10,t),this.steer=ht(this.steer,p,p?5.8:9,t),this.angle=this.steer*(.46/(1+.012*s*s)+.047),this.slide=ht(this.slide,r?1:0,r?15:2.95,t);const n=We(this.yaw),c=ge(this.yaw);let a=0,v=0,m=0,x=0,w=0,S=0,T=0,j=0,A=0;const D=o.height(this.s);this.shift=Math.max(0,this.shift-t);const G=(this.reverse?-3.5:6.1/(1+.032*s))*this.throttle*(1-.82*ge(Math.PI*this.shift/.26));for(const[R,_]of this.wheels.entries()){const{a:I,b}=_,y=I>0;o.contact(this.s+I*n-b*c,this.x+I*c+b*n,_);const k=C(_.height-D-(I*n-b*c)*o.grade(this.s),-.18,.23),P=_.initial?(k-_.travel)/t:0;_.travel=k,_.compression=k-this.heave-this.pitch*I+this.roll*b,T+=k*.25,j+=k*Z(b)*.25,A+=k*Z(I)*.25;const L=(y?-.5:.5)*this.ax*.51/2.8-Z(b)*this.ay*.51/3.08;_.load=this.mass*C((y?2.645:2.26)+L+C(7*_.compression+P*.39,-.68,.68),.35,5);const U=_.mu*_.load/this.mass,q=_.steering=V0(this.angle,I,b),N=We(q),V=ge(q),Y=this.u-this.omega*b,_t=this.v+this.omega*I,lt=Y*N+_t*V,qt=_t*N-Y*V,nt=y?0:G*.5,te=(f?y?3.5:2.4:0)+(!y&&r?6:0);_.initial||(_.spin=lt,_.initial=!0),_.spin+=nt*t*51,_.spin=Z(_.spin)*Math.max(0,bt(_.spin)-te*t*51);const ee=_.spin-lt;_.slip=$e(qt,Math.max(3,bt(lt)));const Ot=y?0:this.slide,It=-U*oo(13*_.slip/_.mu)*(1-.86*Ot),de=ee/(t*52),Le=Math.sqrt(Math.max(0,U**2-It**2*.91)),oe=C(de,-Le,Le),Ue=Z(It)*Math.min(bt(It),Math.sqrt(Math.max(0,U**2-oe**2)));_.spin=C(_.spin-oe*t*51,-53,53),_.spin=lt+C(_.spin-lt,-(f||Ot>.1?55:5),5),_.rotation=(_.rotation-t*_.spin/Xt)%(2*Math.PI),y||(w+=bt(_.spin)*.5);const je=oe*N-Ue*V,qe=Ue*N+oe*V;a+=je,v+=qe,m+=I*qe-b*je,S+=_.loose*.25;const fe=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(_.depth*(.66+.043*this.speed)+_.depth**2*(1.15+.022*this.speed**2));x+=fe,m+=b*fe*C(this.u,-1,1)-I*fe*C(this.v,-1,1),_.depth>.45&&(_.lastDepth??_.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=C(_.depth*this.speed*.074),this.pitchRate-=this.bump*.45*Z(I),this.rollRate-=this.bump*.65*Z(b),this.emit({type:"hit",x:_.x,s:_.s,y:_.height,material:_.material,speed:this.speed*.53,nx:n*Z(b),ns:-c*Z(b),wheel:R}),this.hitCooldown=.22),_.lastDepth=_.depth,_.spray-=t,_.spray<=0&&this.speed>2&&(_.depth>.04||bt(qt)>1||r||o.id===0||o.id===2)&&(this.emit({type:"spray",material:_.material,x:_.x,s:_.s,y:_.height,speed:this.speed,nx:n*Z(b)-c*Z(this.u),ns:-c*Z(b)-n*Z(this.u),wheel:R,depth:_.depth,slip:bt(qt)}),_.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-t),this.off=S;const H=o.grade(this.s),it=.19+.0012*s**2+.33*(1-this.throttle)*C(s/4)+x;this.ax=a-9.81*H*n*C(s)-Z(this.u)*Math.min(s/t,it),this.ay=v+9.81*H*c*C(s),this.omega+=t*(m/this.inertia-.31*this.omega),this.assist&&!r&&(this.omega+=t*this.assist*(2.5*$e(this.v,Math.max(s,3))*Z(this.u)-.57*this.omega)),this.omega=C(this.omega,-4,4),this.u+=(a+this.omega*this.v-9.81*H*n*C(s))*t,this.u=C(Z(this.u)*Math.max(0,bt(this.u)-t*it),-50,50),this.reverse&&g&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+t*4)),this.v+=(this.ay-this.u*this.omega)*t,this.v*=Math.exp(-t*(.15+x/Math.max(1,this.speed))),this.yaw+=this.omega*t,this.x+=(c*this.u+n*this.v)*t,this.s+=(n*this.u-c*this.v)*t,this.distance+=this.speed*t,this.bump=ht(this.bump,0,6,t),eo(this),this.rollRate+=t*(63*(C(.008*this.ay-j*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=t*(69*(C(.005*this.ax+A*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=t*(105*(T-this.heave)-13*this.lift),this.roll+=t*this.rollRate,this.pitch+=t*this.pitchRate,this.heave+=t*this.lift;const M=so[this.gear-1]*w;if(!this.shift&&!this.reverse){const R=this.gear+(M>5650&&this.gear<5?1:M<2190&&this.gear>1?-1:0);R!==this.gear&&(this.gear=R,this.shift=.26)}this.rpm=ht(this.rpm,C(M+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,t)}emit(t){this.events.length<96&&this.events.push(t)}recover(){const{s:t,distance:e,road:o}=this;this.reset(),Object.assign(this,{s:t,distance:e,x:o.x(t),yaw:Math.atan(o.slope(t))})}}const ao=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,no=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,ro=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,lo=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,co=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,ho=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,fo=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,po=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,uo=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,mo=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,go=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,vo=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,xo=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,bo=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,wo=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,yo=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,Mo=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,_o=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,ko=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,zo=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,So=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,To=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,Po=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,Ro=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,Co=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,Ao=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Do=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,Lo=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,Uo=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,jo=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,qo=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,Io=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,Fo="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",No=Object.assign({"./art/0.webp":ao,"./art/1.webp":no,"./art/2.webp":ro,"./art/3.webp":lo,"./art/4.webp":co,"./art/asphalt_02-Diffuse.webp":ho,"./art/asphalt_02-arm.webp":fo,"./art/asphalt_02-nor_gl.webp":po,"./art/brown_mud_03-Diffuse.webp":uo,"./art/brown_mud_03-arm.webp":mo,"./art/brown_mud_03-nor_gl.webp":go,"./art/canopy.webp":vo,"./art/clean_asphalt-Diffuse.webp":xo,"./art/clean_asphalt-arm.webp":bo,"./art/clean_asphalt-nor_gl.webp":wo,"./art/forest_floor-Diffuse.webp":yo,"./art/forest_floor-arm.webp":Mo,"./art/forest_floor-nor_gl.webp":_o,"./art/grass.webp":ko,"./art/house.webp":zo,"./art/jungle.webp":So,"./art/leather_red_02-nor_gl.webp":To,"./art/pine_bark-Diffuse.webp":Po,"./art/pine_bark-arm.webp":Ro,"./art/pine_bark-nor_gl.webp":Co,"./art/routes.webp":Ao,"./art/snow_02-Diffuse.webp":Do,"./art/snow_02-arm.webp":Lo,"./art/snow_02-nor_gl.webp":Uo,"./art/snow_floor-Diffuse.webp":jo,"./art/snow_floor-arm.webp":qo,"./art/snow_floor-nor_gl.webp":Io}),Rt=i=>No["./art/"+i+".webp"],Eo=new Ft;function Ct(i,t=!1){const e=Eo.load(Rt(i));return e.colorSpace=t?o0:M0,e.wrapS=e.wrapT=ke,e.anisotropy=8,e}function He(i){return[Ct(i+"-Diffuse",!0),Ct(i+"-nor_gl"),Ct(i+"-arm")]}class Go{constructor(t){this.u=t;for(const e of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])t[e]={value:null};t.ready={value:0},this.maps=[]}use(t){if(t===this.id)return;this.id=t,this.u.ready.value=0;for(const r of new Set(this.maps))r.dispose();const e=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][t],o=He(e),s=t===0?He("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((r,l)=>this.u[r].value=this.maps[l])}update(t){this.maps.every(e=>e.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+t*4))}}function Bo(i){const t=new Ft().load(Rt("house"));t.anisotropy=4;const e=new $({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:he,blending:a0,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:K+`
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
      gl_FragColor=vec4(c,exp(-distance(cameraPosition,p)*.021));
    }`}),o=new $({uniforms:{...i,atlas:{value:t}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:K+`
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
    }`});return{hut:[new Lt,o],fire:[new mt,e],hay:[new _0(.5,.8,4,10),o],wheel:[new Tt(.435,.065,5,20),o]}}function Oo(i,t,e,o,s){for(let r=0;r<11;r++){const l=i+o()*48,d=t.x(l)+s*(8+o()*18),u=2.8+o()**2*8.5,h=t.y(l,d);e.fire.add(d,h+u*.39,-l,5+o()*9,u,1,16777215),e.glow.add(d,h+u*.36,-l,16,11,1,11675395)}}function Vo(i,t,e,o,s,r){for(let l=-5;l<=5;l++){const d=l*1.6;if(s.box.add(i,t+.34,e+d,.145,1.48,.142,6832937,0,.24*(r()-.5),.2*(r()-.5)),!(l===5||l===0))for(const u of[.34,.74])s.box.add(i-o*.05,t+u,e+d+.8,.104,.116,1.71,9858370,0,.1*(r()-.5))}}function Wo(i,t,e,o){for(let s=0;s<5;s++)o.box.add(i,t+s*.18,e,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,t+1.24,e+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,t+2.17,e,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,t+1.52,e,.23,.22,1.58,11635292),o.box.add(i,t+1.14,e,.03,.77,.03,2429960)}function $o(i,t,e,o){o.box.add(i,t+.58,e,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let r=0;r<3;r++)o.box.add(i+s*(.66+r*.05),t+.77+r*.16,e,.09,.13,2.41,10710850);o.box.add(i+.38*s,t+.43,e+2,.083,.086,2.35,8409140,.28);for(const r of[-.85,.85]){o.wheel.add(i+s*.85,t+.43,e+r,1,1,1,65280,1.57);for(let l=0;l<5;l++)o.box.add(i+s*.85,t+.43,e+r,.063,.87,.04,7952194,0,l*.63)}}}function Ho(i,t,e,o,s,r,l){const d=(h,p)=>{const f=t.x(p)+h*s;return[f,t.y(p,f),-p]},u=Math.abs(i/48+(s===1?0:3))%6;if(u<3){const h=i+19+o()*6,[p,f,g]=d(13,h),n=-Math.atan(t.slope(h)),c=6.9,a=7.2+u*.85;l(p,h,3.65,"wood");const[v,m,x]=d(6.35,h+4);e.trunk.add(v,m+1.16,x,.14,2.47,.14,5849640),e.box.add(v,m+2.4,x,.23,.41,.23,16760425),e.glow.add(v,m+2.4,x,5,5,1,16754517);for(let A=-6;A<=6;A++)l(t.x(h+A)+s*6.6,h+A,.1,"wood");e.hut.add(p,f+1.32,g,c,3.35,a,0,n),e.hut.add(p,f-.04,g,c+.14,.77,a+.14,65280,n);for(let A=0;A<11;A++)e.hut.add(p,f+3+A*.2,g,c*(1-A/11),.227,a,65280,n);for(const A of[-1,1])e.hut.add(p+A*1.91*Math.cos(n),f+3.99,g-A*1.91*Math.sin(n),4.67,.192,a+.94,16711680,n,0,-A*.555);e.box.add(p+1.2,f+5.1,g+.8,.66,1.76,.66,8938835),e.box.add(p+1.2,f+6,g+.8,.76,.16,.76,5848626),r.push([p,h,6,9]);const[w,S,T]=d(6.6,h);Vo(w,S,T,s,{box:{add:(A,D,G,...H)=>e.box.add(A+t.x(-G)-t.x(h),D+t.height(-G)-t.height(h),G,...H)}},o),Wo(...d(8.7,h-7.5),e),$o(...d(7.7,h+10),e)}for(let h=0;h<4;h++){const p=i+o()*48,[f,g,n]=d(20+o()*16,p);e.hay.add(f,g+.74,n,3.55,1.87,3.4,255),e.box.add(f,g+2.33,n,.081,1.33,.081,5718823),r.push([f,p,3,4])}}function Xo(i,t,e){const o=s=>new E(t.x(s)-t.width-.31,t.height(s)-t.bank(s)*t.width+.67,-s);for(let s=i;s<i+48;s+=3){const r=o(s),l=o(s+3),d=l.clone().sub(r);e.box.add(r.x,r.y-.32,r.z,.116,.92,.116,8222583);for(const u of[0,.13])e.box.add(r.x+d.x*.5,r.y+d.y*.5+u,r.z-1.5,.093,.13,d.length()+.045,11183260,-Math.atan(d.x/3),Math.atan(d.y/3))}}function Zo(i,t,e,o,s){const r=i+24,l=t.x(r)+t.width+6,d=t.y(r,l),u=-r,h=t.id===3,p=t.id===1,f=h?6.8:4.7;o(l,r,f*.49,h?"rock":"wood"),s.push([l,r,4,f]);const g=h?15718062:p?4535855:9069883;if(e.box.add(l,d+.83,u,f,4.6,6.2,g),e.box.add(l,d+3.18,u,f+1,.29,7,h?15590875:4470057),!h)for(const n of[-1,1])e.box.add(l+n*1.35,d+3.79,u,3.14,.16,7.2,p?2367522:6444358,0,0,-n*.42),t.id===0&&e.box.add(l+n*1.35,d+3.95,u,3.22,.16,7.3,14805749,0,0,-n*.42);for(let n=-1;n<=1;n++)e.box.add(l-f/2-.05,d+1.85,u+n*1.82,.13,1.27,1.54,2432794),e.box.add(l-f/2-.13,d+1.85,u+n*1.82,.05,1.09,1.35,p?1381143:16761975),e.box.add(l-f/2-.18,d+1.85,u+n*1.82,.09,1.14,.07,3286046)}function Yo(i,t,e){const o=[],s=[],r=[],l=[],d=i.width,u=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(n=>d+n-.94),h=[...u.map(n=>-n).reverse(),...Array.from({length:25},(n,c)=>d*(c/12-1)),...u],p=h.length;for(let n=0;n<=e;n++){const c=t+n;for(const a of h){const v=i.x(c)+a,m=o.length/3;o.push(v,i.y(c,v),-c),s.push(a,c),r.push(i.water(c,a),i.ice(c,a),i.defect(c,a)),n&&a!==h[0]&&l.push(m-p-1,m-p,m,m-p-1,m,m-1)}}const f=new Bt;f.setAttribute("position",new ie(o,3)),f.setAttribute("uv",new ie(s,2)),f.setAttribute("surfaceState",new ie(r,3)),f.setIndex(l),f.computeVertexNormals();const g=f.attributes.normal;for(const n of[t,t+e])for(const[c,a]of h.entries()){const v=i.x(n)+a,m=i.y(n,v+.5)-i.y(n,v-.5),x=i.y(n+.5,v)-i.y(n-.5,v),w=Math.hypot(m,1,x);g.setXYZ((n-t)*p+c,-m/w,1/w,x/w)}return f}function Ko(){const t=new Uint8Array(1048576),e=(s,r)=>Math.sin((s*33+r*7)*Math.PI/256)*.3+Math.cos((r*71-s*13)*Math.PI/256)*.26+Math.sin((s*171-r*84)*Math.PI/256)*.18;for(let s=0;s<512*512;s++){const r=s%512,l=Math.floor(s/512),d=e(r,l);t.set([127+92*(e(r+1,l)-d),127+92*(e(r,l+1)-d),127+134*d,255*Math.abs(Math.sin(s*133.77))],s*4)}const o=new e0(t,512,512);return o.wrapS=o.wrapT=ke,o.generateMipmaps=!0,o.minFilter=s0,o.magFilter=ze,o.needsUpdate=!0,o}function Qo(i){return new $({uniforms:{...i,grains:{value:Ko()}},side:he,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:K+`
    varying vec3 p,N; uniform sampler2D grains,albedoTex,normalTex,armTex,vergeColor,vergeNormal,vergeArm;
    uniform float ready; varying vec3 state;
    vec3 dielectric(vec3 albedo,vec3 normal,vec3 V,float micro,float occlusion,float shade){
      vec3 H=normalize(V+sun);
      float nv=max(.025,dot(normal,V)),nl=sat(dot(normal,sun)),nh=sat(dot(normal,H));
      float a2=pow(micro,4.);
      float D=a2/(3.14159*pow(nh*nh*(a2-1.)+1.,2.)+.0001);
      float k=pow(micro+1.,2.)*.125;
      float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);
      float F=.038+.962*pow(1.-sat(dot(H,V)),5.);
      float spec=min(.84,D*F*G/max(.02,4.*nv));
      vec3 skyLight=ambient*ambient*(.32+.38*shade)*occlusion;
      vec3 key=sunlight*sunlight*shade*(tod==2.?.07:tod==1.?.76:1.);
      vec3 local=illuminate(p);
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
      vec4 tex=texture2D(grains,p.xz*.19);
      if(quality>1.)tex=mix(tex,texture2D(grains,p.zx*.48+.07*rough),.47);
      norm=normalize(norm+vec3(tex.r-.5,0.,tex.g-.5)*(.31-.23*wet));
      float sh=shadow(p);
      vec3 light=ambient*(.5+.34*sh+.22*dot(norm,sun)) + illuminate(p);
      if(tod!=2.)light+=sunlight*sh*.15*(1.+dot(norm,sun));
      vec3 c=color*light;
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
        float micro=clamp(arm.g-.36*tracks-.32*ice-.6*wet,.11,.96);
        vec3 paint=max(color,vec3(.01));
        float road=region==1.||region==3.?1.-margin:1.;
        float markings=(region==1.||region==3.)?smoothstep(.46,.75,paint.r):0.;
        float tint=region==0.?.47:region==4.?.52:.65;
        vec3 diffuse=mix(paint*paint,albedo,tint*road*(1.-markings));
        diffuse*=1.-tracks*.14-wet*.35;
        vec3 physical=dielectric(diffuse,norm,-viewDir,micro,mix(1.,arm.r,.67),sh);
        c=mix(c,sqrt(max(physical,vec3(0.))),ready*(quality==1.?.49:.83));
        c*=1.-.19*state.z*float(region!=0.);
      }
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
    }`})}function Xe(i){const t=Pt(i),e=[],o=new E(0,1,0);function s(u,h,p,f,g=4){const n=h.clone().sub(u),c=u.clone().lerp(h,.5),a=new Ut(f,p,n.length(),g,1,!0);a.applyQuaternion(new n0().setFromUnitVectors(o,n.normalize())),a.translate(c.x,c.y,c.z),e.push(a)}let r=new E,l=.023;for(let u=0;u<10;u++){const h=r.clone().add(new E((t()-.5)*.009,.1,(t()-.5)*.01)),p=.014-.00125*u;s(r,h,l,p,10),l=p;for(let f=0;f<(u<2?1:4);f++){const g=r.clone().lerp(h,t()),n=t()*Math.PI*2,c=(.025+t()*.097)*(u<3?.38:1),a=new E(Math.cos(n),t()*.77-.38,Math.sin(n)).multiplyScalar(c),v=g.clone().add(a);if(s(g,v,.0036,85e-5),c>.065){const m=g.clone().lerp(v,.58);a.applyAxisAngle(o,.68).multiplyScalar(.48),a.y+=.011,s(m,m.clone().add(a),.0015,3e-4)}}r=h}const d=l0(e);return e.forEach(u=>u.dispose()),d}const Ze=new S0,Ye=new n0,Jo=new E,ts=new E;class es{constructor(t,e){this.geo=t,this.mat=e,this.items=[]}add(t,e,o,s,r,l,d,u=0,h=0,p=0){Ye.setFromEuler(new z0(h,u,p,"YXZ")),Ze.compose(ts.set(t,e,o),Ye,Jo.set(s,r,l)),this.items.push([Ze.clone(),new Nt(d).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const t=new r0(this.geo,this.mat,this.items.length);return this.items.forEach(([e,o],s)=>{t.setMatrixAt(s,e),t.setColorAt(s,o)}),t}}function os(i){const t=new Ft().load(Rt(4)),e=new $({uniforms:i,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:K+`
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
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      float phase=dot(center.xz,vec2(.49,.23));
      float wind=sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase);
      p.x+=wind*uv.y*uv.y*min(.089,.009*instanceMatrix[1].y)*step(.15,instanceColor.b);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,s=new $({uniforms:{...i,wood:{value:Ct("pine_bark-Diffuse",!0)},bump:{value:Ct("pine_bark-nor_gl")},arm:{value:Ct("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:K+`
    uniform sampler2D wood,bump,arm;varying vec3 p,N;varying vec2 st;
    void main(){
      vec2 rg=texture2D(bump,st).rg-.5;
      vec3 normal=normalize(N+rg.x*vec3(N.z,0.,-N.x)+vec3(0.,rg.y,0.));
      vec2 mat=texture2D(arm,st).rg;
      vec3 tint=region==2.?vec3(1.8,2.,2.2):region==1.?vec3(.27,.22,.2):vec3(.86);
      vec3 c=sqrt(texture2D(wood,st).rgb*mat.r)*tint;
      c*=ambient*.62+illuminate(p)+sunlight*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),r=new $({uniforms:i,vertexShader:`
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
      }`,fragmentShader:K+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),l=new $({uniforms:{...i,plants:{value:new Ft().load(Rt("canopy"))}},vertexShader:o,fragmentShader:K+`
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
      vec3 sky=ambient*(.48+.62*st.y);
      float shafts=shadow(p)*.55+.45;
      vec3 key=(tod==2.?.04:.61)*sunlight*shafts*(.22+st.y);
      float occlusion=mix(.34,1.,smoothstep(.18,.6,st.y));
      vec3 c=tex.rgb*vec3(.81,.95,.79)*(sky+key+illuminate(p))*base.r*occlusion;
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),d=new $({uniforms:{...i,atlas:{value:t}},vertexShader:o,fragmentShader:K+`
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);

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
    }`}),u=new $({uniforms:{...i,atlas:{value:new Ft().load(Rt("grass"))}},vertexShader:o,fragmentShader:K+`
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
    }`}),h=new $({transparent:!0,blending:a0,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:K+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),p=new Lt,f=new mt,g=new k0(.5,1),n=g.attributes.position;for(let m=0;m<n.count;m++){const x=n.getX(m),w=n.getY(m),S=n.getZ(m),T=1+.14*Math.cos(x*13+S*6)+.085*Math.sin(16*w-S*11);n.setXYZ(m,x*T,w*T,S*T)}const c=g.attributes.normal,a=new E,v=new E;for(let m=0;m<n.count;m++){a.fromBufferAttribute(n,m).normalize();const x=.14*Math.sin(a.x*6.5+a.z*3),w=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*x,8*w,-3*x-5.5*w),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),c.setXYZ(m,a.x,a.y,a.z)}return{snag:[Xe(521),e],broken:[Xe(4534),e],foliage:[f,u],post:[p,r],box:[p,e],tree:[f,d],canopy:[f,l],trunk:[new Ut(.21,.5,1,9),s],rock:[g,e],glow:[f,h]}}function ss(i,t,e){const o=i+21,s=t.x(o)+5.4,r=t.y(o,s),l=-o;e.box.add(s,r+3.1,l,.123,7,.123,4470834),e.box.add(s-.72,r+6.53,l,1.6,.066,.085,4999494,0,0,-.17),e.box.add(s-1.39,r+6.58,l,.59,.15,.23,2366748),e.box.add(s-1.39,r+6.48,l,.47,.06,.2,16763761),e.glow.add(s-1.39,r+6.44,l,6,6,1,16749120),e.glow.add(s-1.39,r+6.45,l,1.35,1,1,16768656)}const wt=48;class is{constructor(t){this.u=t,this.scene=new Pe,this.scene.add(G0(t,Rt("routes"))),this.silhouettes=new Map,this.maps=new Go(t),this.types={...os(t),...Bo(t)},this.surface=Qo(t),this.parts=new Map;const e=document.createElement("canvas");e.width=e.height=768,this.ctx=e.getContext("2d",{willReadFrequently:!0}),t.shadowTex.value=new Te(e),this.shadowFrom=1/0}clear(){for(const t of this.parts.keys())this.remove(t);this.shadowFrom=1/0}remove(t){const e=this.parts.get(t);this.scene.remove(e);for(const o of e.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();e.road.obstacles.delete(t),this.parts.delete(t)}generate(t,e){const o=t*wt,s=Pt(t*37548271+13656+332*e.id),r=new st;r.add(new jt(Yo(e,o,wt),this.surface)),r.road=e;const l=[];e.obstacles.set(t,l);const d=(f,g,n,c)=>l.push({x:f,s:g,radius:n,material:c}),u=r.lamps=[];if(e.id===0)for(let f=Math.ceil((o-21)/32);f*32+21<o+wt;f++){const g=(f%12+12)%12;g!==4&&g!==9&&g!==10&&u.push(21+f*32)}else e.id!==2&&t%4===0&&u.push(o+21);r.sources=[];for(const f of u){const g=e.x(f)+5.4;d(g,f,.11,"metal"),r.sources.push(new E(g-1.39,e.y(f,g)+6.44,-f))}const h={};for(const[f,g]of Object.entries(this.types))h[f]=new es(...g);const p=r.shadows=[];for(const f of u)ss(f-21,e,h);if(e.id!==2&&t%7===2&&Zo(o,e,h,d,p),e.id===3)for(let f=o;f<o+48;f+=.42)d(e.x(f)-e.width-.31,f,.065,"rail");e.id===3&&Xo(o,e,h);for(const f of[-1,1]){e.id===1&&Oo(o,e,h,s,f),e.id===2&&Ho(o,e,h,s,f,p,d);const g=e.profile.count;for(let n=0;n<g;n++){const c=o+s()*wt;let a=1.86+s()**1.32*32;if(e.id===3&&f===-1){if(n>1)continue;a=1.25}e.id===2&&a<15&&Math.abs(t+(f===1?0:3))%6<3&&(a+=15),e.id===0&&(a+=1.38+(f<0&&t%11===5?18:0)),f>0&&t%7===2&&e.id!==2&&Math.abs(c-o-24)<10&&a<12&&(a+=12),e.id===4&&t%6===3&&(a+=8);const v=e.x(c)+f*(e.width+a),m=e.profile.height+s()*e.profile.range,x=e.id===1&&n%3===1,w=m*(x?.34:e.profile.crown)*(.74+s()*.45),S=e.y(c,v)-.22;d(v,c,m*.013,"wood");const T=.64+s()*.36;if(e.id===1&&a<10&&!x){const j=n%2?h.snag:h.broken,A=n%5===0?m*.46:m;j.add(v,S,-c,m,A,m,2235190,s()*6.28,0,(T-.81)*.44),p.push([v,c,A,.8]);continue}if(e.id===0&&a<13&&n%6===2){h.broken.add(v,S,-c,m*1.08,m*.76,m*1.08,14078922,s()*6,0,(T-.78)*.38),p.push([v,c,m*.76,.51]);continue}if(a<12&&e.id!==3&&h.trunk.add(v,S+m*.157,-c,m*.027,m*.36,m*.027,e.id===2?12826789:3680542),e.id===4&&n%7!==0){h.canopy.add(v,S+m*.48,-c,w,m,1,new Nt(T,1,n%2?.01:.12),s()<.5?0:Math.PI),p.push([v,c,m,w]);continue}h.tree.add(v,S+m/2,-c,w,m,1,new Nt(T,T*(e.id===2?.55+s()*.45:1),x?.05:T),s()>.5?0:Math.PI),p.push([v,c,m,w])}for(let n=0;n<(e.id===2?0:e.id===3?15:36);n++){const c=o+s()*wt,a=e.x(c)+f*(e.width+1.23+s()**2*9),v=.3+s()**2*(e.id===3?1.6:e.id===1?1.35:2.6);if(v>1&&e.id!==0&&d(a,c,.41*v,"rock"),e.id===0){s();continue}h.rock.add(a,e.y(c,a)-.21,-c,v,v*(e.id===4?.68:.91),v*1.06,[14477815,2301473,6906157,7954754,4215344][e.id],s()*3)}if(e.id===4||e.id===0){const n=Pt(8371*t+f*5363);for(let c=0;c<(e.id===4?81:17);c++){const a=o+48*n(),v=e.x(a)+f*(e.width+1.13+n()**2*7),m=e.id===4?.63+n()**2*3.8:1.05+n()**2*3.42,x=e.y(a,v)+m*(e.id===4?.36:.41);e.id===4?h.canopy.add(v,x,-a,m*(.54+n()*.33),m,1,new Nt(.26+n()*.54,1,c%4?.8:.31),n()<.5?0:Math.PI):h.tree.add(v,x,-a,m*.58,m,1,13359854,n()<.5?0:Math.PI)}}if(e.id>=1&&e.id!==4){const n=Pt((t*33+f)*735859),c=e.id===2;for(let a=0;a<(c?114:e.id===1?62:f>0?34:5);a++){const v=o+n()*wt,m=c?n()**2*5+.42:e.id===1?.91+n()*6:f>0?n()**2*16+1.4:1.55,x=e.x(v)+f*(e.width+m),w=c?.29+n()*.49:e.id===1?.4+n()*.98:.84+n()*1.85,S=e.y(v,x)+w*(c?.27:.115);h.foliage.add(x,S,-v,w*(c?1.52:1.32),w,1,n()>.5?16772825:13548698,n()>.5?0:Math.PI)}}if(e.id!==2&&e.id!==4&&!(e.id===3&&f===-1))for(let n=0;n<wt;n+=12){const c=o+n,a=e.x(c)+f*(e.width+.37),v=e.y(c,a);d(a,c,.056,"post"),h.post.add(a,v+.25,-c,.133,1.32,.133,f===1?16733216:16769925,-Math.atan(e.slope(c)))}}for(const f of Object.values(h)){const g=f.mesh();g&&r.add(g)}this.scene.add(r),this.parts.set(t,r)}silhouette(t){if(this.silhouettes.has(t))return this.silhouettes.get(t);const o=this.types[t===4?"canopy":"tree"][1].uniforms[t===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,r]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][t],l=document.createElement("canvas");l.width=94,l.height=188;const d=l.getContext("2d");return d.drawImage(o,s,0,r,o.height,0,0,94,188),d.globalCompositeOperation="source-in",d.fillStyle="#121a28b4",d.fillRect(0,0,94,188),this.silhouettes.set(t,l),l}shadows(t){const{ctx:e,u:o}=this,s=o.sun.value;e.setTransform(1,0,0,1,0,0),e.fillStyle="white",e.fillRect(0,0,768,768);const r=o.quality.value>1?this.silhouette(t.road.id):null;this.shadowFrom=r||o.quality.value<2?t.s:1/0,o.shadowAt.value.set(t.x,t.s+25),e.scale(4.8,4.8),e.translate(80-t.x,55-t.s);const l=-s.x/(s.y+.24),d=s.z/(s.y+.24);for(const u of this.parts.values())for(const[h,p,f,g]of u.shadows){if(Math.abs(p-t.s-35)>135)continue;e.fillStyle="#252535ad",e.beginPath(),e.ellipse(h,p,g*.32,g*.43,0,0,Math.PI*2),e.fill(),e.save(),e.translate(h,p),e.rotate(Math.atan2(d,l));const n=f*Math.hypot(l,d);if(r&&g>1.5&&f>6){e.rotate(Math.PI*.5),e.drawImage(r,-g*.54,-n,g*1.08,n),e.restore();continue}e.fillStyle="#10172782",e.beginPath(),e.ellipse(n*.59,0,n*.41,g*.34,0,0,Math.PI*2),e.fill(),e.fillRect(0,-.17,n*.8,.34),e.restore()}this.shadowPixels=e.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(t,e){this.maps.use(t.road.id);const o=Math.floor(t.s/wt),s=[4,6,8,9][e],r=Math.cos(t.yaw)<-.3?4:s,l=Math.cos(t.yaw)<.3?s:4;for(const g of this.parts.keys())(g<o-l||g>o+r)&&this.remove(g);for(let g=o-l;g<=o+r;g++)this.parts.has(g)||this.generate(g,t.road);const d=this.u.street.value;let u=0,h=0;for(let g=o-2;g<=o+2;g++)for(const n of this.parts.get(g).sources){const c=n.z+t.s;Math.abs(c)>66||u>=d.length||(d[u++].copy(n),h+=Math.exp(-.019*(c*c+(n.x-t.x)**2)))}for(;u<d.length;)d[u++].set(0,-1e3,0);this.u.lampWarmth.value=h,(Math.abs(t.s-this.shadowFrom)>28||Math.abs(t.x-this.u.shadowAt.value.x)>54)&&this.shadows(t);const p=Math.floor(384+4.8*(t.x-this.u.shadowAt.value.x)),f=Math.floor(384+4.8*(t.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(f*768+p)*4]/255}}function as(i){const t=Pt(132),e=new Bt;e.setAttribute("position",new Yt(Float32Array.from({length:3*4500},t),3));const o=new $({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:K+`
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
      tint=vec4(spark?vec3(1.45,.54,.045):col*(ambient+.32+illuminate(q+eye)),alpha);
    }`,fragmentShader:`uniform float region;varying vec4 tint;
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length((gl_PointCoord-.5)*(region==4.?vec2(4.7,1.):vec2(1.))));}`}),s=new i0(e,o);return s.frustumCulled=!1,s.renderOrder=10,s}class ns{constructor(t){const e=this.scene=new Pe;this.camera=new ye(61,1,.018,10),this.rear=new ye(38,3,.1,520),this.target=new ae(480,160),this.sides=[new ae(240,135),new ae(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const o=this.light=new T0(16772575,5461088,1.8),s=this.rim=new P0(16761497,2);e.add(o,s,s.target),s.target.position.set(.15,.92,-.61),Object.assign(s.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.002,s.shadow.bias=-24e-5;const r=(b,y=null,k=1973790)=>new Ee({color:b,map:y,specular:k,shininess:24}),l=(b,y=null)=>new we({color:b,map:y}),d=Ct("leather_red_02-nor_gl");d.repeat.set(3,1.2);const u=new Ne({map:Be(),normalMap:d,normalScale:new Kt(.58,.58),roughness:.67}),h=r(2369066),p=r(526602),f=new Ne({color:14342351,metalness:.54,roughness:.23});u.bumpMap=u.map,u.bumpScale=48e-5;const g=new R0({map:Be(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),n=new Ee({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),c=(b,y,k,P,L,U=e)=>{const q=new jt(b,y);return q.position.set(k,P,L),U.add(q),q},a=(b,y,k,P,L,U,q,N=0,V)=>c(N?new Qt(P,L,U,2,N):new Lt(P,L,U),q,b,y,k,V),v=(b,y,k,P,L)=>{const U=new E(...b),q=new E(...y),N=U.clone().lerp(q,.5),V=c(new Ut(k,k,U.distanceTo(q),10),P,...N.toArray(),L);return V.quaternion.setFromUnitVectors(new E(0,1,0),q.sub(U).normalize()),V};function m(b,y,k,P,L,U){const q=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let N=1;N<q.length;N++){const V=([Y,_t])=>[b+P*Y,y+P*_t,k];v(V(q[N-1]),V(q[N]),.072*P,L,U)}v([b-P,y-.44*P,k],[b+P,y-.44*P,k],.066*P,L,U),c(new se(.293*P,32),r(15970131),b+P*.265,y+P*.386,k-5e-4,U)}const x=new $({uniforms:{...t,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:K+`
      uniform sampler2D rearView;varying vec3 p;
      void main(){
        float x=p.x-.33;
        float edge=abs(x);
        float rib=abs(edge-.57-.071*p.z);
        vec2 uv=vec2(.5+x*.45,clamp(-p.z*.37+.16-.19*edge*edge+.055*exp(-rib*40.),.05,.97));
        vec3 refl=texture2D(rearView,uv).rgb;
        vec3 c=ambient*.07+mix(mist,refl,.83)*(.44-.21*(p.z+2.));
        c+=sunlight*pow(max(0.,1.-abs(x-sun.x)*1.6),9.)*.14;
        c+=.26*ambient*exp(-rib*123.);
        for(int j=0;j<5;j++){
          vec3 delta=street[j]-eye;
          vec2 axis=vec2(-facing.y,facing.x);
          vec2 center=vec2(dot(axis,delta.xz)*.105+.26,dot(facing,delta.xz)*.059-1.58);
          vec2 blur=(p.xz-center)*vec2(3.6,1.65);
          if(tod!=0.)c+=vec3(1.,.54,.19)*exp(-dot(blur,blur))*.45*step(-100.,delta.y);
        }
        if(region<1.5){
          float grit=n(p.xz*249.);
          float mask=smoothstep(.71,.97,grit)*smoothstep(.46,.77,fb(p.xz*3.))*sat(clockT*.014);
          c=mix(c,region==0.?ambient:vec3(.12,.092,.08),mask);
        }
        c*=1.-.7*smoothstep(.70,.96,edge);
        c+=ambient*.22*exp(-abs(edge-.714-.018*p.z)*150.);
        c*=1.-.77*exp(-abs(edge-.729-.018*p.z)*180.);
        gl_FragColor=vec4(c,1.);
      }`}),w=new mt(2,1,84,32).rotateX(-Math.PI/2),S=w.attributes.position;for(let b=0;b<S.count;b++){const y=S.getZ(b)+.5,k=S.getX(b),P=k*(.83+.14*y),L=-2.435+1.63*y+.25*k**6*(1-y),U=.782+y*.092-.049*k**2-.107*k**10,q=.014*Math.exp(-Math.abs(Math.abs(P)-.57-.071*L)*38);S.setXYZ(b,P,U+q,L)}c(w,x,.33,0,0),m(.33,.831,-2.36,.033,f),a(.33,.796,-2.36,.042,.022,.04,f),a(.29,.777,-.825,2.52,.328,.476,u,.056),a(.32,.793,-.583,2.54,.106,.067,g,.008),a(.31,.849,-.581,2.56,.012,.074,h),a(.31,.733,-.58,2.56,.013,.072,p),a(.31,.668,-.593,2.54,.132,.066,u,.022);const T=r(8486e3);a(.31,.849,-.542,2.5,.003,.005,T,.001),a(.31,.734,-.543,2.5,.002,.004,T,.001),a(.68,.788,-.542,.112,.026,.014,h,.005);for(const[b,y]of[[-.36,.132],[.243,.133],[.386,.133],[.948,.16]]){a(b,.88,-.586,y+.017,.094,.035,h,.012),a(b,.88,-.565,y,.076,.013,p,.006);for(let k=-3;k<=3;k++)a(b,.88+k*.0094,-.557,y-.005,.004,.009,h,.001);for(let k=-2;k<=2;k++)a(b+y*.16*k,.88,-.556,.003,.073,.006,h);a(b,.88,-.548,.024,.009,.012,h,.002),a(b,.882,-.541,.019,.002,.002,T),a(b,.922,-.565,y-.003,.002,.012,T),a(b,.845,-.542,y*.45,.008,.009,p,.003),a(b,.845,-.536,.013,.004,.003,T,.001)}for(let b=-2;b<=2;b++){a(.311+b*.042,.793,-.543,.033,.059,.022,b===0?r(9774613):h,.006);const y=Et(64,64,P=>{P.fillStyle="#fff",P.font="42px Arial",P.textAlign="center",P.fillText(["▤","↟","△","▱","▥"][b+2],32,48)}),k=l(14667707,y);k.transparent=!0,c(new mt(.021,.022),k,.311+b*.042,.793,-.531)}const j=-.066;a(j,.935,-.669,.456,.247,.242,u,.093),a(j,.94,-.577,.412,.192,.088,p,.044),this.trip=O0(),c(new mt(.059,.01475),l(16777215,this.trip.map),j,.927,-.5269),this.dials=[],this.needles=[];for(const[b,y,k]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const P=j+y,L=b===0?.957:.943,U=-.528,q=l(16777215,B0(b));this.dials.push(q),c(new se(k,64),q,P,L,U),c(new Tt(k+.001,.0017,8,64),r(6643541),P,L,U);const N=c(new Se(k,36,9,0,Math.PI*2,0,Math.PI*.5),n,P,L,U+.005);if(N.rotation.x=Math.PI*.5,N.scale.y=.052,b===2)continue;const V=new st;e.add(V),V.position.set(P,L,U+.002),this.needles.push(V);const Y=new C0;Y.moveTo(-.00155,-k*.17),Y.lineTo(.00155,-k*.17),Y.lineTo(6e-4,k*.905),Y.lineTo(-6e-4,k*.905),Y.closePath(),c(new A0(Y),l(16751140),0,0,0,V),c(new Tt(.0076,95e-5,6,24),f,P,L,U+.0031),c(new se(.008,24),h,P,L,U+.003)}for(let b=-7;b<=7;b++)a(j+.021*b,.874,-.529,.018,.012,.009,h,.001);for(const b of[-1,1]){const y=j+b*.172;a(y,.88,-.522,.015,.015,.034,p,.006),a(y,.88,-.504,.013,.013,.003,f,.001)}a(j-.157,.856,-.44,.138,.018,.022,h,.006).rotation.z=.15,a(j-.226,.846,-.44,.052,.025,.027,p,.008);const A=new st;e.add(A),A.position.set(j*.84,.912,-.419),A.rotation.x=-.358;const D=this.wheel=new st;A.add(D);const G=new Tt(.179,.017,20,144),H=G.attributes.position;for(let b=0;b<H.count;b++){const y=H.getX(b),k=H.getY(b),P=Math.hypot(y,k),L=Math.atan2(k,Math.abs(y)),U=Math.exp(-((L-.33)**2)/.038),q=Math.exp(-((L-.66)**2)/76e-5),N=(P-.179)*(.28*U-.07*q);H.setXYZ(b,y*(1+N/P),k*(1+N/P),H.getZ(b)*(1+.16*U-.11*q))}G.computeVertexNormals(),c(G,u,0,0,0,D),c(new Tt(.17,.0014,7,112),p,0,0,.014,D);const it=new r0(new Lt(.0015,.004,.0016),r(10061945),152),M=new D0;for(let b=0;b<152;b++){const y=b*Math.PI/76;M.position.set(.171*Math.cos(y),.171*Math.sin(y),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(y),Math.abs(Math.cos(y)))-.33)**2)/.038)),M.rotation.z=y+.32,M.updateMatrix(),it.setMatrixAt(b,M.matrix)}D.add(it);for(const b of[-1,1])a(b*.122,-.004,0,.113,.048,.03,u,.013,D).rotation.z=.18*b,a(b*.079,-.102,0,.042,.126,.032,u,.012,D).rotation.z=b*.51;const R=(b,y,k)=>{const P=new Qt(.202,.122,.078,6,.036),L=P.attributes.position;for(let U=0;U<L.count;U++){const q=L.getX(U),N=L.getY(U);L.setXYZ(U,q*(1+1.83*N),N-.009*(q/.1)**2,L.getZ(U)-.012*(q/.1)**2)}P.computeVertexNormals(),c(P,b,0,-.025,k,D).scale.set(y,y,.65)};R(u,1.08,.009),R(p,1.02,.013),R(u,.989,.015);for(const b of[-1,1]){const y=a(b*.134,-.001,.015,.053,.025,.008,h,.004,D);y.rotation.z=b*.18;for(let k=-1;k<=1;k++)a(b*.134,-.001+k*.005,.019,.026,.0013,.001,p,0,D).rotation.z=b*.18}m(0,-.001,.041,.023,f,D);const _=new $({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:K+`
        varying vec2 coord;
        void main(){
          float y=coord.y;
          float frame=abs(coord.x-.5)*2.;
          float dust=smoothstep(.94,1.,n(coord*vec2(1290.,540.)));
          float shade=.185*smoothstep(.56,.91,y)+.082*smoothstep(.68,.95,frame);
          float dash=.07*(1.-smoothstep(.045,.133,abs(.095-y)));
          float vent=smoothstep(.62,.67,cos(434.*y))*dash*(1.-smoothstep(.04,.09,abs(coord.x-.554)));
          vec3 tone=mix(vec3(.085,.18,.24),ambient,.32)+dust*.45;
          gl_FragColor=vec4(tone,.014+shade+dash-vent+dust*.13);
        }`});c(new mt(1.69,.91),_,.257,1.212,-.667).rotation.x=.64;for(const b of[-1,1]){const y=b<0?-.57:1.095;v([y,.863,-.91],[y*.86,1.63,-.32],.051,u),v([y*1.055,.863,-.91],[y*.92,1.63,-.32],.028,p),a(y,.701,-.25,.134,.442,1.1,u,.024),a(y,.842,-.28,.14,.03,1,g)}a(.234,1.546,-.416,1.95,.097,.736,u,.031),a(.28,.387,-.65,1.79,.576,.54,p,.012),a(.28,.14,-.24,1.78,.09,1.47,p),a(.31,.603,-.548,.264,.14,.088,p,.012),a(.31,.644,-.497,.214,.032,.016,r(5714201),.003),a(.31,.581,-.494,.178,.017,.023,h,.002);const I=(b,y,k,P,L,U)=>{const q=new st;e.add(q),q.position.set(b,y,k),q.rotation.y=U,a(0,0,0,P+.022,L+.023,.042,h,.016,q);const N=(U===0?this.target:this.sides[U>0?0:1]).texture,V=new se(1,64,Math.PI/64),{position:Y,uv:_t}=V.attributes,lt=L*.16;for(let nt=0;nt<_t.count;nt++){const te=Y.getX(nt),ee=Y.getY(nt),Ot=Math.sign(te)*(P/2-lt)+lt*te,It=Math.sign(ee)*(L/2-lt)+lt*ee;Y.setXY(nt,Ot,It);const de=Ot/P+.5;_t.setXY(nt,1-de,It/L+.5)}const qt=l(12175830,N);qt.onBeforeCompile=nt=>{nt.fragmentShader=nt.fragmentShader.replace("#include <colorspace_fragment>","")},c(V,qt,0,0,.0215,q)};v([.276,1.522,-.66],[.276,1.397,-.61],.017,p),I(.276,1.399,-.61,.236,.065,0),I(-.78,1.091,-.837,.191,.107,.52),I(1.197,1.041,-.76,.191,.107,-.64),e.traverse(b=>{!b.material?.isMeshPhongMaterial&&!b.material?.isMeshStandardMaterial||(b.receiveShadow=!0,b.castShadow=b.geometry.type==="CylinderGeometry"||b.parent===D)})}draw(t,e,o,s,r,l,d,u,h){const{camera:p,rear:f}=this,g=[300,480,660,864][d];if(this.target.width!==g&&(this.target.setSize(g,g/3),this.nextMirror=0),r.clockT.value>=this.nextMirror){this.nextMirror=r.clockT.value+1/[10,18,30,40][d];const a=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;f.aspect=3,f.updateProjectionMatrix(),f.position.copy(o.position),f.rotation.set(-Math.atan(a)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),t.setRenderTarget(this.target),t.render(e.scene,f);const v=this.turn===0;for(let m=0;m<2;m++){if(!v&&m!==this.turn%2)continue;const x=m===0?-1:1,w=this.sides[m],S=[144,216,304,432][d];w.setSize(S,S*9/16),f.aspect=16/9,f.updateProjectionMatrix(),f.position.copy(o.position),f.position.x+=x*.94*Math.cos(s.yaw),f.position.z+=x*.94*Math.sin(s.yaw),f.position.y-=.18,f.rotation.set(-Math.atan(a)-.092,Math.PI-s.yaw+x*.31,-s.roll,"YXZ"),t.setRenderTarget(w),t.render(e.scene,f)}this.turn++,t.setRenderTarget(null)}this.lean=ht(this.lean,s.roll*u,5,l),p.position.set(-this.lean*.59,1.23+s.bump*.007*u,s.pitch*.5*u),p.rotation.set(-.136-s.pitch*.29*u,-this.lean*1.35-h,-this.lean*.7,"YXZ"),p.aspect=o.aspect,p.fov=o.fov,p.updateProjectionMatrix(),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,r.beams.value,r.tod.value!==0),this.light.intensity=[2.6,1.6,.48][r.tod.value];const n=s.road.id===1?.6+.27*Math.sin(s.s*.36+r.clockT.value*3.1)+.1*Math.sin(13*r.clockT.value):0,c=r.tod.value!==0?r.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*n-.4*c,.74-.57*n-.39*c),this.light.intensity+=1.4*c+1.13*n;for(const a of this.dials)a.color.set(r.tod.value===2?16755560:r.beams.value?16768434:16777215);this.rim.position.copy(r.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=d===3,t.shadowMap.enabled=d===3,this.rim.intensity=[2.8,1.5,.4][r.tod.value]*(1-r.shade.value*.62),this.rim.color.setRGB(...r.sunlight.value.toArray()),t.autoClear=!1,t.clearDepth(),t.render(this.scene,p),t.autoClear=!0}}class rs{create(){const t=this.ctx=new AudioContext,e=this.master=t.createGain();e.gain.value=0;const o=t.createDynamicsCompressor();e.connect(o).connect(t.destination);const s={};function r(f,g,n,c,a="motor"){const v=t.createGain(),m=t.createBiquadFilter();return v.gain.value=0,m.type=g,m.frequency.value=n,m.Q.value=c,f.connect(m).connect(v).connect(s[a]),f.start(),{gain:v.gain,freq:m.frequency,pitch:f.frequency}}this.bus=s;for(const f of["motor","road","wind","environment","impact"]){const g=t.createGain();g.connect(e),this.bus[f]=g}const l=t.createOscillator();l.setPeriodicWave(t.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=r(l,"lowpass",420,.75);const d=t.createOscillator();d.type="triangle",this.low=r(d,"lowpass",180,.5);const u=t.createBuffer(1,t.sampleRate*3,t.sampleRate),h=u.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;function p(f,g=1,n="environment"){const c=t.createBufferSource();return c.buffer=u,c.loop=!0,c.playbackRate.value=.93+Math.random()*.14,r(c,"bandpass",f,g,n)}this.wind=p(230,1.15,"wind"),this.tires=p(390,.94,"road"),this.skid=p(690,6,"road"),this.env=p(300,.8),this.boost=p(120,.85,"motor"),this.noise=u,this.air=p(3300,1.3)}mix(t){if(this.ctx)for(const[e,o]of Object.entries(this.bus))o.gain.setTargetAtTime(t[e]/100,this.ctx.currentTime,.045)}impact(t){if(!this.ctx)return;const e=this.ctx,o=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();o.buffer=this.noise,r.frequency.value={metal:1700,rail:1200,wood:430,post:830}[t.material]||240,r.Q.value=2,o.connect(r).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(C(t.speed/12),e.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),o.start(),o.stop(e.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(t){this.master?.gain.setTargetAtTime(t*.68,this.ctx.currentTime,.065)}update(t,e){if(!this.ctx)return;const o=(g,n)=>g.setTargetAtTime(n,this.ctx.currentTime,.051),s=C(t.speed/38),r=t.rpm/60,l=t.throttle,d=t.road,u=Math.max(...t.wheels.map(g=>Math.abs(g.slip||0))),h=C((u-.066)*3.6+t.slide)*C(s*5);o(this.engine.pitch,r*(1+.004*Math.sin(13*e))),o(this.engine.gain,.102+.178*l+.105*s),o(this.engine.freq,115+r*(3+l*4.5)),o(this.low.pitch,r*1.5),o(this.low.gain,.08+.086*l),o(this.boost.freq,r*3.1),o(this.boost.gain,.095*l),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const p=t.wheels[0].material,f={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[p]??165;o(this.tires.freq,f+s*196+d.rough*135),o(this.tires.gain,(.08+.098*d.rough+t.off*.14+(t.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,h*(d.id===0?.16:.265)),o(this.skid.freq,d.id===0?405:880+Math.sin(19*e)*34),o(this.env.freq,[360,130,670,244,690][d.id]+27*Math.sin(e*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][d.id]*(.72+.24*Math.cos(e*1.47))),o(this.air.freq,d.id===4?3700+450*Math.sin(e*21):2750),o(this.air.gain,d.id===4?.032*Math.max(0,Math.sin(e*12)):d.id===1?Math.random()**4*.08:.007+.004*Math.cos(e))}}const ls={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function W(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+ls[i]+"</svg>"}const $t=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],Ke={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},ve=["День","Вечер","Ночь"],cs=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],z=i=>document.getElementById(i),ct=(i,t,e,o=!1)=>`<button id="${i}" title="${e}" aria-label="${e}" class="tool">${W(t)}${o?"<span>"+e+"</span>":""}</button>`,xe=(i,t)=>`<button data-index="${i}">${t}</button>`;function hs(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Fo}" alt="">Ponyatnenko</div>
        <nav>${ct("help","keyboard","Управление",!0)}${ct("audio","audio","Звук")}${ct("settings","settings","Настройки")}${ct("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${W("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${W("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${ve.map((a,v)=>xe(v,W(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${W("right")}</button>${ct("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${$t.map(([a],v)=>xe(v,`<div class="pic" style="background-position:${v%2*100}% ${Math.floor(v/2)*100}%"></div><span>${a}</span><b>${W("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${ct("pause","pause","Пауза")}${ct("lamp","lights","Фары")}${ct("wipe","wipe","Дворник · V")}${ct("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${W("left")}</button><button data-code="KeyD" aria-label="Вправо">${W("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${W("right")}</button>
      <button id="photo">Фоторежим ${W("camera")}</button>
      <button id="adjust">Настройки ${W("settings")}</button>
      <button id="keys">Управление ${W("keyboard")}</button>
      <button id="again">Начать заново ${W("refresh")}</button>
      <button id="rescue">Эвакуация ${W("road")}</button>
      <button id="home">В главное меню ${W("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${ct("close","close","Закрыть")}</div>
      <section id="controls">
        ${cs.map(([a,...v])=>"<div>"+a+"<span>"+v.map(m=>"<kbd>"+m+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>xe(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(Ke).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const t={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(t,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const e=()=>{const{photo:a,playing:v,current:m,route:x,time:w,update:S,...T}=t;try{localStorage.setItem("horizon.options",JSON.stringify(T))}catch{}i.settings(t)},o=(a,v)=>{for(const[m,x]of[...z(a).children].entries())x.setAttribute("aria-pressed",String(m===v))},s=()=>{const[a,v,m,x,w]=$t[t.route];z("route").textContent=a,z("place").textContent=v,z("surface").textContent=m;const S=w[t.time];z("temp").innerHTML=W(t.route===3&&t.time===2?"moon":x)+(S<0?"−":"+")+Math.abs(S)+" °C",z("cover").style.backgroundImage="url("+Rt(t.route===4?"jungle":t.route)+")",z("cover").className=["day","","night"][t.time],z("degrees").value=t.fov+"°",o("routes",t.route),o("times",t.time),o("graphics",t.quality);const T=t.current===t.route;z("start").firstChild.textContent=T?"Продолжить":"Начать поездку",z("reset").hidden=!T,z("audio").innerHTML=W(t.muted||!t.volume?"muted":"audio")};function r(a){z("modalTitle").textContent=a?"Управление":"Настройки",z("controls").hidden=!a,z("options").hidden=a,z("modal").showModal()}z("modal").onclick=a=>{a.target===z("modal")&&z("modal").close()},z("close").onclick=()=>z("modal").close(),z("help").onclick=()=>r(!0),z("settings").onclick=()=>r(!1);for(const a of["assist","lens"])z(a).selectedIndex=t[a],z(a).onchange=()=>{t[a]=z(a).selectedIndex,e()};for(const a of["volume","fov","shake",...Object.keys(Ke)])z(a).value=t[a],z(a).oninput=v=>{t[a]=Number(v.target.value),a==="volume"&&(t.muted=!1),e(),s()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const m of z(a).children)m.onclick=()=>{t[v]=Number(m.dataset.index),s(),a==="graphics"&&e()};const l=()=>{t.muted=!t.muted,t.volume||(t.muted=!1,t.volume=65,z("volume").value=65),t.playing&&i.volume(t.muted?0:t.volume/100),e(),s(),t.playing&&u(t.muted?"Звук выключен":"Звук включён")};let d;function u(a){z("notice").textContent=a,clearTimeout(d),d=setTimeout(()=>z("notice").textContent="",1650)}async function h(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=W(document.fullscreenElement?"collapse":"expand")}),z("full").onclick=h,z("audio").onclick=l;function p(a=!1){z("paused").close(),i.play(t,a||t.current!==t.route),t.playing=!0,t.current=t.route,z("menu").hidden=!0,z("hud").hidden=!1,document.activeElement?.blur()}function f(){t.playing&&(t.playing=!1,i.pause(),s(),z("journey").textContent=$t[t.route][0]+"  ·  "+ve[t.time]+"  ·  "+z("kmh").textContent+" км/ч",z("hud").hidden=!0,z("paused").showModal())}function g(a){t.photo=a,z("photoBar").hidden=!a,a&&z("paused").close(),i.photo(a),a||z("paused").showModal()}z("photo").onclick=()=>g(!0),z("leavePhoto").onclick=()=>g(!1),z("savePhoto").onclick=i.capture,z("resume").onclick=()=>p(),z("adjust").onclick=()=>r(!1),z("keys").onclick=()=>r(!0),z("again").onclick=()=>p(!0),z("rescue").onclick=()=>{i.recover(),p(),u("Машина на дороге")},z("home").onclick=()=>{z("paused").close(),z("menu").hidden=!1},z("paused").oncancel=a=>{a.preventDefault(),p()},z("pause").onclick=f,z("wipe").onclick=i.wipe;const n=()=>{const a=i.view();z("camera").classList.toggle("on",a),z("wipe").hidden=a,u(a?"Вид снаружи · потяните для обзора":"Вид из салона")};z("camera").onclick=n;const c=()=>u(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);z("lamp").onclick=c,z("start").onclick=()=>p(),z("reset").onclick=()=>p(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(z("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||z("paused").open)){if(t.photo){a.code==="Escape"&&(a.preventDefault(),g(!1));return}a.code==="KeyF"?h():a.code==="KeyM"?l():t.playing?(a.code==="Escape"?f():a.code==="KeyC"?n():a.code==="KeyV"?i.wipe():a.code==="KeyR"?(i.restart(),u("С начала маршрута")):a.code==="KeyH"?z("hud").hidden=!z("hud").hidden:a.code==="KeyL"?c():a.code==="KeyT"?(t.time=(t.time+1)%3,i.time(t.time),u(ve[t.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?p():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(t.route=(t.route+(a.code==="ArrowRight"?1:$t.length-1))%$t.length,s())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),s(),e(),t.update=(a,v)=>{const m=String(Math.round(a.speed*3.6)),x=a.reverse?"R":"D"+a.gear;z("kmh").textContent!==m&&(z("kmh").textContent=m),z("gear").textContent!==x&&(z("gear").textContent=x),z("lamp").classList.toggle("on",!!v)},t}const gt=new L0({antialias:!0,powerPreference:"high-performance"});gt.shadowMap.type=U0;document.body.prepend(gt.domElement);const O=N0(),tt=new is(O),Re=as(O);tt.weather=Re;tt.scene.add(Re);const zt=new K0(gt),Ce=new J0(tt.scene),Ae=new to(tt.scene),Q=new ye(61,1,.15,520),pt=new ns(O),F=new io(new c0),yt=new rs;let le={},St=0,Me=0,ne=0,Mt=1,Zt=0,Qe=1;const Gt=gt.domElement;let Ht=null,rt=!1,dt,ft=.58,At=.28,Dt=6.25;function be(){return rt=!rt,dt||(dt=new Y0(tt,O)),dt.root.visible=!1,dt.next=0,pt.nextMirror=0,pt.turn=0,Jt(),ut=0,ft=.58,rt}Gt.onwheel=i=>{(J.playing||J.photo)&&rt&&(Dt=C(Dt+i.deltaY*.007,4.4,9))};let ot=null,ut=0,De=0;Gt.onpointerdown=i=>{!J.playing&&!J.photo||ot||(Gt.setPointerCapture(i.pointerId),ot={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:ft,elevation:At,pan:ut})};Gt.onpointermove=i=>{if(ot?.id===i.pointerId&&rt){ft=ot.orbit+(i.clientX-ot.x)*6/innerWidth,At=C(ot.elevation+(i.clientY-ot.y)*2/innerHeight,.034,1.27);return}ot?.id===i.pointerId&&(De=C(ot.pan+(i.clientX-ot.x)*1.45/innerWidth,-.69,.67))};function Jt(){ot=null,De=0}Gt.onlostpointercapture=Jt;function _e(){Q.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;Qe=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Mt]/i),[.83,1.15,1.6,2][Mt]),gt.setPixelRatio(Qe),gt.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(J.playing||J.photo)&&_e()});function Je(i){dt&&(dt.next=0),E0(O,F.road,i),O.beams.value=+(i!==0),tt.shadowFrom=1/0,pt.turn=0,pt.nextMirror=0}function t0(){Jt(),ut=0,Ae.reset(),zt.reset(),Ce.reset(),F.reset(),St=0,dt&&(dt.next=0),ne=0,Zt=0,le={},pt.turn=0,pt.nextMirror=0,pt.lean=0}const J=hs({view:be,photo(i){i?(Ht={exterior:rt,orbit:ft,elevation:At,distance:Dt},rt||be(),_e(),ft=.72,At=.21,Dt=5.95):Ht&&(Ht.exterior||be(),{orbit:ft,elevation:At,distance:Dt}=Ht,Ht=null,Jt(),ce(0))},capture(){ce(0),Gt.toBlob(i=>{if(!i)return;const t=document.createElement("a");t.href=URL.createObjectURL(i),t.download="Horizon-"+F.road.id+"-"+Math.round(F.distance)+"m.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),15e3)})},wipe(){zt.wipe()},recover(){Ae.reset(),F.recover(),Ce.reset(),Zt=ut=pt.nextMirror=pt.lean=0},play(i,t){t&&(tt.clear(),F.road=new c0(i.route),t0()),(t||i.time!==O.tod.value)&&Je(i.time),_e(),Re.geometry.setDrawRange(0,Math.floor(F.road.profile.particles*[.32,.64,.86,1][Mt])),tt.update(F,Mt),yt.play(),yt.mix(i),yt.volume(i.muted?0:i.volume/100),Me=performance.now()},pause(){Jt(),le={},yt.volume(0)},volume(i){yt.volume(i)},lights(){return O.beams.value=(O.beams.value+1)%3,O.beams.value},settings(i){F.assist=i.assist,Mt!==i.quality&&(tt.shadowFrom=1/0),Mt=O.quality.value=i.quality,yt.mix(i)},key(i,t){le[i]=t},time:Je,restart:t0});function ce(i){const{x:t,s:e,yaw:o,road:s}=F,r=J.shake/100*(J.lens===2?1.23:1),l=r*((s.rough+.8*F.off)*C(F.speed/12)*(.004*Math.sin(2*e)+.007*Math.sin(.82*e))+F.bump*.024*Math.sin(58*St));Q.position.set(t,s.y(e,t)+1.31+l+F.heave*.32*r,-e),Zt=ht(Zt,F.roll*1.35+.24*Math.atan2(F.v,Math.max(3,Math.abs(F.u))),5,i),ut=ht(ut,De,ot?15:6,i),Q.rotation.set(Math.atan(s.grade(e)*Math.cos(o)+s.bank(e)*Math.sin(o))-.136+(F.pitch+l*.33)*r,-o-Zt*r-ut,F.roll*r+s.bank(e),"YXZ"),Q.fov=J.fov+C((F.speed-14)/27)*6+C(1.38-Q.aspect)*14,Q.updateProjectionMatrix(),O.eye.value.copy(Q.position),O.facing.value.set(Math.sin(o),-Math.cos(o)),O.grade.value=s.grade(e)*Math.cos(o)+s.bank(e)*Math.sin(o)+F.pitch,O.clockT.value=St,tt.update(F,Mt),tt.maps.update(i),Ae.update(F,St);const d=F.events;for(const u of d)u.type==="hit"&&yt.impact(u);if(Ce.update(i,d),zt.update(i,J,F,O,d),d.length=0,zt.u.outside.value=Number(rt),rt){!J.photo&&F.speed>1&&!ot&&(ft=ht(ft,Math.round(ft/(2*Math.PI))*2*Math.PI,1.6,i)),dt.update(gt,tt,F,O,St,zt.u.blade.value);const u=ft-o,h=dt.root.position,p=Dt*Math.cos(At),f=h.x+Math.sin(u)*p,g=h.z+Math.cos(u)*p;Q.position.set(f,Math.max(s.y(-g,f)+.38,h.y+.81+Math.sin(At)*Dt),g),Q.lookAt(h.x,h.y+.79,h.z),Q.fov=C(40+Math.max(0,1.47-Q.aspect)*47+F.speed*.32,40,100),Q.updateProjectionMatrix()}zt.u.pan.value=ut,O.chase.value=Number(rt),zt.draw(gt,tt,Q),O.chase.value=0,rt||pt.draw(gt,tt,Q,F,O,i,Mt,r,ut),J.update(F,O.beams.value),i>0&&yt.update(F,St)}function h0(i){if(J.playing){const t=C((i-Me)/1e3,0,.1);for(Me=i,ne+=t,St+=t;ne>=1/120;)F.step(1/120,le),ne-=1/120;ce(t)}J.photo&&ce(0),requestAnimationFrame(h0)}requestAnimationFrame(h0);
