import{B as Rt,V as O,a as $t,b as ae,D as s0,R as p0,c as Re,L as Ce,d as u0,e as ne,M as Et,S as Ae,f as Z,g as m0,T as Bt,C as De,h as i0,F as he,G as ct,i as Ft,j as g0,W as v0,k as a0,l as x0,m as Lt,n as ze,P as bt,o as b0,p as ge,q as Ot,r as w0,s as y0,t as de,H as Ne,U as Fe,u as Le,v as M0,w as n0,x as _0,N as k0,A as r0,y as z0,Q as l0,z as S0,E as T0,I as P0,J as c0,K as Se,O as R0,X as C0,Y as Ee,Z as A0,_ as Ge,$ as ce,a0 as Be,a1 as D0,a2 as L0,a3 as U0,a4 as j0,a5 as I0}from"./three-DCzafb3a.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Jt=new O;function ht(i,t,e,o,s,r){const c=2*Math.PI*s/4,d=Math.max(r-2*s,0),u=Math.PI/4;Jt.copy(t),Jt[o]=0,Jt.normalize();const h=.5*c/(c+d),p=1-Jt.angleTo(i)/u;return Math.sign(Jt[e])===1?p*h:d/(c+d)+h+h*(1-p)}class re extends Rt{constructor(t=1,e=1,o=1,s=2,r=.1){const c=s*2+1;if(r=Math.min(t/2,e/2,o/2,r),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:o,segments:s,radius:r},c===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const u=new O,h=new O,p=new O(t,e,o).divideScalar(2).subScalar(r),f=this.attributes.position.array,g=this.attributes.normal.array,n=this.attributes.uv.array,l=f.length/6,a=new O,v=.5/c;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(u.fromArray(f,m),h.copy(u),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),f[m+0]=p.x*Math.sign(u.x)+h.x*r,f[m+1]=p.y*Math.sign(u.y)+h.y*r,f[m+2]=p.z*Math.sign(u.z)+h.z*r,g[m+0]=h.x,g[m+1]=h.y,g[m+2]=h.z,Math.floor(m/l)){case 0:a.set(1,0,0),n[x+0]=ht(a,h,"z","y",r,o),n[x+1]=1-ht(a,h,"y","z",r,e);break;case 1:a.set(-1,0,0),n[x+0]=1-ht(a,h,"z","y",r,o),n[x+1]=1-ht(a,h,"y","z",r,e);break;case 2:a.set(0,1,0),n[x+0]=1-ht(a,h,"x","z",r,t),n[x+1]=ht(a,h,"z","x",r,o);break;case 3:a.set(0,-1,0),n[x+0]=1-ht(a,h,"x","z",r,t),n[x+1]=1-ht(a,h,"z","x",r,o);break;case 4:a.set(0,0,1),n[x+0]=1-ht(a,h,"x","y",r,t),n[x+1]=1-ht(a,h,"y","x",r,e);break;case 5:a.set(0,0,-1),n[x+0]=ht(a,h,"x","y",r,t),n[x+1]=1-ht(a,h,"y","x",r,e);break}}static fromJSON(t){return new re(t.width,t.height,t.depth,t.segments,t.radius)}}function h0(i,t=!1){const e=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},c={},d=i[0].morphTargetsRelative,u=new $t;let h=0;for(let p=0;p<i.length;++p){const f=i[p];let g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const n in f.attributes){if(!o.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+n+'" attribute exists among all geometries, or in none of them.'),null;r[n]===void 0&&(r[n]=[]),r[n].push(f.attributes[n]),g++}if(g!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(d!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const n in f.morphAttributes){if(!s.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;c[n]===void 0&&(c[n]=[]),c[n].push(f.morphAttributes[n])}if(t){let n;if(e)n=f.index.count;else if(f.attributes.position!==void 0)n=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,n,p),h+=n}}if(e){let p=0;const f=[];for(let g=0;g<i.length;++g){const n=i[g].index;for(let l=0;l<n.count;++l)f.push(n.getX(l)+p);p+=i[g].attributes.position.count}u.setIndex(f)}for(const p in r){const f=Oe(r[p]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,f)}for(const p in c){const f=c[p][0].length;if(f===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let g=0;g<f;++g){const n=[];for(let a=0;a<c[p].length;++a)n.push(c[p][a][g]);const l=Oe(n);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(l)}}return u}function Oe(i){let t,e,o,s=-1,r=0;for(let h=0;h<i.length;++h){const p=i[h];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=p.normalized),o!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}const c=new t(r),d=new ae(c,e,o);let u=0;for(let h=0;h<i.length;++h){const p=i[h];if(p.isInterleavedBufferAttribute){const f=u/e;for(let g=0,n=p.count;g<n;g++)for(let l=0;l<e;l++){const a=p.getComponent(g,l);d.setComponent(g+f,l,a)}}else c.set(p.array,u);u+=p.count*e}return s!==void 0&&(d.gpuType=s),d}const C=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),q0=(i,t,e)=>i+(t-i)*e,pt=(i,t,e,o)=>q0(i,t,1-Math.exp(-e*o)),Ut=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:W,cos:_t,abs:Ct}=Math,N0=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,t,e,o,s,r,c,d,u,h,p])=>({grip:i,width:t,rough:e,scale:o,particles:s,count:r,height:c,range:d,crown:u,fog:h,sunset:p}));class d0{constructor(t=0){this.id=t,this.profile=N0[t];const{grip:e,width:o,rough:s,scale:r}=this.profile;Object.assign(this,{grip:e,width:o,rough:s,scale:r}),this.obstacles=new Map}defect(t,e){if(this.id===0)return C((Ct(t)-10)*.33)*C((W(t*.039+W(t*.097)+e*.22)+.32*_t(t*.27-e*.5)-1.02)*3);const o=Math.floor((t+10)/20),s=W(o*57.74+this.id*83.9),r=(t-o*20-s*5)/(1.03+.64*_t(o*13)),c=(e-2.55*W(o*3.54+this.id)-.18*r)/(.61+.24*s);return C(1-r*r-c*c)*(.58+.4*W(o*17.13))}ice(t,e){return this.id===0?C((Ct(t)-10)*.33)*C((W(t*.096+W(.27*t)*.28)-.72+.16*_t(1.7*e+t*.7))*4):0}water(t,e){const o=C((W(.43*t+1.6*e+.57*W(t*.15))+_t(.23*t-2.1*e)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(t,e)):this.id===1||this.id===2?this.defect(t,e)*.76:0}contact(t,e,o){const s=e-this.x(t),r=Ct(s)-this.width,c=C((r+.36)*1.25),d=this.ice(t,s)*(1-c),u=this.water(t,s),h=this.id===0?Math.max(this.defect(t,s)*.12,C((r+.17)*.86)*(.8+.18*W(t*.2))):c*.21+u*.14;o.height=this.y(t,e),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],d>.5&&(o.material="ice"),u>.3&&(o.material="water"),c>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*c-.47*d-.31*u),Object.assign(o,{depth:h,water:u,loose:c,x:e,s:t})}x(t){const e=t/this.scale;return this.scale*(20*_t(e*.019)+6.5*_t(e*.036+this.id)+32*W(e*.008+this.id)+2.4*W(e*.053))}slope(t){return(this.x(t+.2)-this.x(t-.2))*2.5}height(t){return 3.2*_t(t*.014+this.id)+.72*W(t*.037)+1.2*_t(t*.023)}grade(t){return(this.height(t+.2)-this.height(t-.2))*2.5}bank(t){return .022*W(t*.033+this.id)}y(t,e){const o=e-this.x(t),s=Ct(o),r=Math.max(0,s-this.width);let c=this.height(t)+this.bank(t)*C(o,-6,6);if(!r){const p=Ct(Ct(Ct(o+.12*W(t*.19))-this.width*.47)-.78),f=Math.exp(-p*p*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),g=this.id===0?.089*this.defect(t,o):0,n=this.id===0?0:this.defect(t,o)*(this.id===3?.021:.051);return c+C((this.width-s)*2)*(this.rough*.009*(W(1.7*t+o)+W(.78*t-o))-.052*this.water(t,o)-f+g-n)}if(this.id===3&&o<0)return c-Math.max(0,r-1)*1.5;const d=W(t*.46+s)*.13+W(.11*t-s*.63)*.28+W(.026*t+s*.31)*.46,u=this.id===3?.6:this.id===2?.012:.13,h=this.id===0?.68+.21*W(.2*t):.06;return c+C(r*.9)*(d*(this.id===2?.34:1)+h)+Math.max(0,r-3)*u*(1+W(t*.05+o*.1)*.44)}}const F0=i=>new O(...i.match(/../g).map(t=>parseInt(t,16)/255)),E0=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function G0(){const i=Ut(5482),t=new s0(Uint8Array.from({length:256*256},()=>i()*255),256,256,p0);t.wrapS=t.wrapT=Re,t.generateMipmaps=!0,t.magFilter=Ce,t.minFilter=u0,t.needsUpdate=!0;const e={};for(const[o,s]of Object.entries({shade:0,chase:0,noiseTex:t,grade:0,quality:1,street:Array.from({length:5},()=>new O(0,-1e3,0)),lampWarmth:0,sun:new O,eye:new O,facing:new ne,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new ne}))e[o]={value:s};return e}function B0(i,t,e){const o=t.id,[s,r,c,d]=E0[o][e].split(" ").map(F0),u=[.77,t.profile.sunset,-.31][e];i.sun.value.set(u,[.69,.105,.32][e],-1).normalize(),i.zenith.value=s,i.mist.value=r,i.ambient.value=c,i.sunlight.value=d,i.density.value=t.profile.fog*[.78,1,1.21][e],i.region.value=o,i.tod.value=e,i.halfWidth.value=t.width}const et=`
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
`;function O0(i,t){const e=new Et(new Ae(440,32,20),new Z({uniforms:{...i,horizon:{value:new Bt().load(t)}},side:m0,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:et+`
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
    }`}));return e.frustumCulled=!1,e.renderOrder=10,e}function Vt(i,t,e){const o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);const s=new De(o);return s.colorSpace=i0,s.anisotropy=4,s}function Ve(i=!1){return Vt(512,256,(t,e,o)=>{const s=Ut(8559),{sin:r}=Math,c=t.createImageData(e,o);for(let d=0;d<e*o;d++){const u=d%e,h=d/e|0,p=h+5*r(u*.023+h*.07)+3*r(u*.02)+4*r(.034*h),f=i?74+5*r(p*.94)+7*r(p*.48+1.5*r(.034*u))+17*r(p*.124)+s()*10:29+s()**3*24;c.data.set(i?[f*1.28,f*.68,f*.36,255]:[f,f*1.03,f*1.11,255],d*4)}if(t.putImageData(c,0,0),i){const d=t.createLinearGradient(0,0,0,o);d.addColorStop(0,"#0009"),d.addColorStop(.2,"#fff2"),d.addColorStop(.63,"#0001"),d.addColorStop(1,"#000a"),t.fillStyle=d,t.fillRect(0,0,e,o)}})}function V0(i){return Vt(512,512,(t,e,o)=>{t.translate(256,256);const s=(d,u)=>{t.fillStyle=u,t.beginPath(),t.arc(0,0,d,0,Math.PI*2),t.fill()},r=(d,u,h,p,f="#ffedcd")=>{t.font="500 "+p+"px Arial",t.fillStyle=f,t.textAlign="center",t.textBaseline="middle",t.fillText(d,u,h)};s(255,"#3b3d42"),s(248,"#080909");const c=t.createLinearGradient(0,-242,0,242);if(c.addColorStop(0,"#0c0b0a"),c.addColorStop(.52,"#242325"),c.addColorStop(1,"#141315"),s(238,c),i<2){const d=i?35:48;for(let u=0;u<=d;u++){const h=-2.29+4.58*u/d,p=u%(i?5:4)===0;t.save(),t.rotate(h),t.fillStyle=i&&u>=30?"#ee4f2c":"#f9eed3",t.fillRect(-2,-220,p?6:3,p?25:13),t.restore(),p&&r(i?u/5:u*5,Math.sin(h)*163,-Math.cos(h)*163,31)}if(r(i?"1/min × 1000":"km/h",0,57,20),!i)r("H O R I Z O N",0,-86,16);else{t.save(),t.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let u=0;u<12;u++)t.rotate(Math.PI/6),t.fillStyle="#ceb99c",t.fillRect(-2,-55,4,8);t.fillStyle="#ffae4e",t.fillRect(-2,-36,4,36),t.rotate(-1.3),t.fillRect(-3,-29,6,29),t.restore()}}else{for(let d=0;d<3;d++){const u=d*2.094;t.save(),t.rotate(u),t.translate(0,-80);for(let h=-5;h<=5;h++)t.save(),t.rotate(h*.18),t.fillStyle="#ffedce",t.fillRect(-2,-129,h%5?3:6,h%5?9:22),t.restore();t.rotate([.48,.78,-.15][d]),t.fillStyle="#ff9d26",t.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),t.restore()}r("E    1/2    F",0,-161,22),r("°C",-81,14,24),r("OIL",91,13,22)}})}function W0(){const i=Vt(384,96,()=>{}),t=i.image.getContext("2d");let e="";function o(s,r,c){const d=s.reverse?"R":"D"+s.gear,u=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),h=d+u+r+c;if(e===h)return;e=h;const p=t;p.fillStyle="#070808",p.fillRect(0,0,384,96),p.fillStyle=c?"#ffba62":"#f9edcf",p.font="bold 66px Arial",p.textAlign="center",p.fillText(d,51,71),p.fillStyle="#393735",p.fillRect(101,9,4,78);let f=131;p.font="bold 59px monospace";for(const g of u)p.fillStyle=c?"#ffaa52":"#f6e7c9",p.fillText(g,f,69),f+=g==="."?16:37;if(r){p.lineWidth=5,p.strokeStyle=r===2?"#56aeff":"#59e493",p.beginPath(),p.moveTo(347,27),p.bezierCurveTo(383,25,383,72,347,70),p.closePath();for(let g=0;g<4;g++)p.moveTo(341,29+12*g),p.lineTo(317,(r===2?29:37)+12*g);p.stroke()}i.needsUpdate=!0}return{map:i,update:o}}const se=.323,rt=[1.29,-1.51],pe=.77,We=rt[0]-rt[1];function $0(i,t,e){if(t<0)return 0;const o=Math.tan(i)/We;return Math.atan(We*o/(1-e*o))}function Q(i){const t=[],e=i[0].length;for(let s=1;s<i.length;s++)for(let r=1;r<e;r++){const c=s*e+r;t.push(c-e-1,c-1,c,c-e-1,c,c-e)}const o=new $t;return o.setAttribute("position",new he(i.flat(2),3)),o.setIndex(t),o.computeVertexNormals(),o}const te=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,xe=i=>.907+.026*i-.051*(i/2.31)**8,kt=i=>.749+.019*i,be=i=>.534+.011*i,H0=i=>i.slice().reverse().map(([t,e,o])=>[-t,e,o]),$e=(i,t)=>i.map(([e,o,s])=>[e*t,o,s]);function X0({add:i,bead:t,box:e,paint:o,seal:s,chrome:r,grey:c,cladding:d,gold:u}){const h=[],p=[],f=[],g=[];for(let n=0;n<=210;n++){const l=-2.31+n*.022,a=te(l),v=xe(l),m=Math.min(...rt.map(E=>Math.abs(l+E))),x=l<-rt[0]-.39||l>-rt[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(m/.393)**2)),b=.025*Math.max(0,1-(m/.59)**2),S=kt(l)+.033,T=[[a-.078,x,l],[a-.009,x+.005,l],[a+b,x+.019,l],[a+b,Math.max(x+.021,.577+.017*l),l],[a+b*.76,kt(l)-.012,l],[a+.006+b*.63,kt(l),l],[a+.004+b*.54,kt(l)+.012,l],[a-.006,S,l],[a-.019,v-.042,l],[a-.042,v-.018,l],[a-.082,v-.008,l],[a-.15,v-.006,l],[a-.177,v-.001,l],[a-.235,v+.002,l],[.427,v+.011,l],[.396,v+.011,l],[.361,v+.008,l]];h.push([...T,[0,v+.014,l],...H0(T)]),n%3===0&&(p.push([a-.032,v-.026,l]),f.push([a+.006+b*.63,kt(l),l]),(l<-.97||l>1.64)&&g.push([a-.152,v-.005,l]))}i(Q(h),o);for(const n of[h[0],h.at(-1)]){const l=n.slice(7,-7);i(Q([l,l.map(([a,,v])=>[a,.48,v])]),o)}e(0,.425,0,1.25,.49,4.47,s,.067);for(const n of[-1,1]){const l=b=>$e(b,n);t(l(p),.0035,r),t(l(f),.0029,s);for(const b of[-1,1])t(l(g.filter(S=>S[2]*b>0)),.0036,s);for(const b of rt){const S=[],T=[];for(let E=0;E<=52;E++){const L=Math.PI*E/52,F=(G,Y,H)=>{const y=-b+G*Math.cos(L),P=.219+Y*Math.sin(L),M=Math.max(0,.36-P)*.26;return[n*(te(y)+H-M),P,y]};S.push([F(.392,.504,.019),F(.399,.518,.028),F(.417,.533,.023),F(.445,.546,.009)]),T.push([F(.389,.501,.017),F(.389,.501,-.31),F(0,0,-.31)])}i(Q(S.slice(10,-10)),o),i(Q(S.slice(0,11)),d),i(Q(S.slice(-11)),d),i(Q(T),s)}const a=[],v=[],m=[];for(let b=0;b<=38;b++){const S=b/38,T=(E,L)=>{const F=.405*Math.sqrt(1-((E-.208)/.53)**2),G=-rt[0]+F+(rt[0]-rt[1]-2*F)*S;return[n*(te(G)+L),E+.011*G,G]};a.push([T(.208,-.033),T(.22,.001),T(.26,.014),T(.38,.021),T(.51,.018),T(.54,.01),T(.55,0)]),v.push([T(.486,.018),T(.49,.025),T(.522,.025),T(.526,.018)]),m.push([T(.526,.017),T(.531,.026),T(.539,.026),T(.543,.012)])}i(Q(a),d),i(Q(v),s),i(Q(m),r);for(const b of[-.813,.209,1.086]){const S=b>1,T=[[.821,xe(b)+.004,b+.03],[.87,xe(b)-.021,b+.018],[.895,kt(b)+.035,b],[.908,kt(b),b],[.909,.61,b-.011],[.915,be(b)+.02,b-.018],[.924,be(b)-.001,b-.021],[.925,be(b)-.045,b-.025],[.923,.454,b-.032],[.919,.373,b-(S?.061:.034)],[.907,.262,b-(S?.086:.038)],[.883,.225,b-(S?.092:.043)]];t(l(T),.0042,s)}for(const b of[.039,.914]){const S=kt(b)+.033;e(.906*n,S,b,.032,.053,.19,s,.014),e(.922*n,S+.008,b,.024,.022,.159,c,.01),e(.935*n,S+.014,b,.006,.006,.132,r,.003),e(.936*n,S+.002,b+.063,.007,.011,.01,r,.003)}e(n*te(-1.894),.679,-1.894,.026,.035,.096,s,.011),e(n*(te(-1.894)+.011),.679,-1.894,.021,.027,.085,u,.009),e(n*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,e(n*.906,.976,-.713,.219,.065,.126,s,.032);const x=e(n*.993,1.018,-.72,.208,.132,.177,o,.055);x.rotation.y=n*.19,e(n*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=n*.19,e(n*1.006,1.02,-.618,.172,.095,.012,r,.006).rotation.y=n*.19}for(const n of[-1,1]){const l=[];for(let v=0;v<=12;v++){const m=v*Math.PI/24;l.push([.708+.184*Math.sin(m),2.181+.216*Math.cos(m),Math.sin(m),Math.cos(m)])}l.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,n===1?1.91:1.69,1,0]);const a=(v,m)=>{const x=l.map(([b,S,T,E],L)=>v.map(([F,G])=>{const Y=n===1?-rt[1]:rt[0],H=L===l.length-1?Y+.392*Math.sqrt(1-((F-.208)/.53)**2):S,y=F+.011*H*n;return[b+T*G,y,n*(H+E*G)]}));i(Q([...x.slice(1).reverse().map(b=>$e(b,-1)),...x]),m)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],d),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],r),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function Z0({box:i,add:t,seal:e,chrome:o,grey:s,gold:r},c,d,u){for(const h of[-1,1]){const p=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],f=(n,l,a,v,m,x=0)=>{const b=n.map(([S,T])=>{const E=Math.max(0,Math.min(1,(S-.765)*11)),L=(F,G)=>[h*(S+F*E),l+G,m*(T+F*(1-E))];return[L(x-.018,-a*.5),L(x-.004,-a*.496),L(x,-a*.33),L(x+.003,0),L(x-.001,a*.37),L(x-.008,a*.5),L(x-.033,a*.5)]});t(Q(b),v)};f(p,.641,.207,e,-1,-.004),f(p,.642,.161,r,-1,.009);for(let n=0;n<3;n++)f(p,.603+.037*n,.004,s,-1,.013);i(h*.53,.641,-2.314,.402,.226,.088,e,.024),i(h*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[n,l]of[[.426,.143],[.611,.211]])i(h*n,.643,-2.373,l,.181,.021,c,.01);i(h*.503,.643,-2.386,.006,.178,.005,s);const g=[[.347,2.336],[.364,2.36],[.502,2.36],...p];f(g,.69,.232,e,1);for(let n=0;n<5;n++)f(g,.607+n*.043,.039,n===4?r:d,1,.013);i(.426*h,.736,2.378,.128,.033,.015,u,.007),i(.67*h,.451,2.436,.14,.027,.01,d,.004),i(.537*h,.535,2.401,.094,.014,.025,s,.005)}}function Y0(i,{add:t,box:e,finish:o,finishMat:s,tyre:r,grey:c,seal:d,chrome:u}){const h=new ct,p=s(10330789,.28),f=s(2237222,.023);function g(n,l){const a=n.map(([v,m])=>new ne(m,v));t(new g0(a,64),l,[0,0,0],h).rotation.z=-Math.PI/2}g([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(n=>[[n-.004,se],[n-.003,.315],[n+.003,.315],[n+.004,se]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],r);for(const n of[.224,.229,.271,.288])g([[.106,n-.002],[.111,n],[.107,n+.002]],f);g([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],d),g([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],u),g([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],p),g([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],c),g([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],p),g([[.105,0],[.105,.041],[.1,.044]],c),g([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],u);for(let n=0;n<15;n++){const l=n*2*Math.PI/15,a=(x,b)=>[x,b*Math.cos(l),b*Math.sin(l)],v=new Rt(.023,.084,.042,1,4,1),m=v.attributes.position;for(let x=0;x<m.count;x++){const b=m.getY(x),S=m.getZ(x);m.setXYZ(x,m.getX(x)-.008*Math.cos(66*b),b,S*(.82+Math.pow(b/.043,2)*.41))}v.computeVertexNormals(),t(v,p,a(.086,.15),h).rotation.x=l,n%3===0&&(t(new Ft(.014,.014,.004,14),d,a(.104,.074),h).rotation.z=Math.PI/2,t(new Ft(.009,.009,.008,6),u,a(.107,.074),h).rotation.z=Math.PI/2)}for(let n=0;n<56;n++)for(const l of[-1,1]){const a=n*Math.PI/28;e(l*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,d,0,h).rotation.set(a,l*.34,0,"XYZ")}return o(h),rt.flatMap((n,l)=>[-pe,pe].map((a,v)=>{const m=new ct,x=h.clone();return m.position.set(a,se,-n),x.scale.x=Math.sign(a),m.add(x),i.add(m),{pivot:m,rim:x,index:l*2+v}}))}const K0=(...i)=>new O(...i);function we(i){const t=new Map;for(const e of[...i.children]){if(!e.isMesh||e.material.map)continue;e.updateMatrix();const o=e.geometry.index?e.geometry.toNonIndexed():e.geometry;o.deleteAttribute("uv"),o.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(o),i.remove(e)}for(const[e,o]of t){const s=h0(o);i.add(new Et(s,e)),o.forEach(r=>r.dispose())}}class Q0{constructor(t,e){this.root=new ct,this.root.visible=!1,t.scene.add(this.root);const o=this.body=new ct;this.root.add(o),this.capture=new v0(256,{generateMipmaps:!0,minFilter:a0}),this.probe=new x0(.18,520,this.capture),this.next=0;const s=(y,P=.04,M=0)=>new Z({uniforms:{...e,paint:{value:new Ot(y).convertLinearToSRGB()},shine:{value:M},gloss:{value:P},surround:{value:this.capture.texture}},side:ge,vertexShader:`varying vec3 P,N,localPos;
    void main(){localPos=position;P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:et+`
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
    }`}),r=s(4413801,.53),c=s(462613,.73),d=s(461067,.055),u=s(6514542,.91),h=s(3356989,.17),p=s(1513241,.014),f=s(3490634,.26),g=s(14444820,.15,.08),n=s(14278874,.31,.06),l=this.red=s(10096907,.16,.37),a=this.head=s(13289647,.29),v=this.reverse=s(12101007,.21),m=(y,P,M=[0,0,0],q=o)=>{const j=new Et(y,P);return j.position.set(...M),q.add(j),j},x=(y,P,M,q,j,U,B,ot=0,vt)=>m(ot?new re(q,j,U,2,ot):new Rt(q,j,U),B,[y,P,M],vt);function b(y,P,M){const q=y.map(j=>K0(...j));m(new w0(new y0(q),Math.max(8,q.length*3),P,7,!1),M)}const S={add:m,box:x,bead:b,finish:we,finishMat:s,paint:r,chrome:u,grey:h,seal:d,gold:g,cladding:f,tyre:p};X0(S),this.wheels=Y0(this.root,S),c.transparent=!0,c.depthWrite=!1,c.forceSinglePass=!0;const T=s(4798772,.045);x(0,.92,.23,1.535,.069,2.13,d,.03),x(0,.971,-.696,1.411,.104,.408,h,.046),x(0,.991,1.135,1.384,.147,.405,T,.056);for(const y of[-1,1])x(y*.394,1.026,.319,.538,.327,.15,T,.063).rotation.x=.16,x(y*.394,1.222,.372,.341,.17,.139,T,.056),x(y*.394,1.113,1.18,.321,.139,.143,T,.047);const E=new ct;o.add(E),E.position.set(-.378,.967,-.42),E.rotation.x=-.34,this.steering=new ct,E.add(this.steering),m(new Lt(.172,.017,12,56),d,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,d,.015,this.steering),x(0,-.016,0,.151,.111,.046,h,.022,this.steering);for(const y of[-1,1])x(y*.078,-.091,0,.03,.139,.031,d,.012,this.steering).rotation.z=y*.51;we(this.steering),x(0,1.29,-.437,.252,.079,.036,d,.012),x(0,1.028,1.33,.238,.046,.076,d,.018),x(0,1.036,1.369,.212,.021,.013,l,.005);const F=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([y,P,M])=>Array.from({length:25},(q,j)=>{const U=j/12-1;return[M*U,P+.031*(1-U*U),y+(y<0?1:-1)*.052*U*U]}));m(Q(F.slice(0,3)),c),m(Q(F.slice(-3)),c),m(Q(F.slice(2,-2).map(y=>y.map(([P,M,q])=>[P,M+.012,q]))),r);for(let y=0;y<10;y++){const P=(y+.6)/10,M=F.at(-3).map((q,j)=>q.map((U,B)=>U+(F.at(-2)[j][B]-U)*P+(B===1?.005:0)));b(M,.0013,h)}for(const y of[-1,1]){const P=U=>U.map(([B,ot,vt])=>[B*y,ot,vt]),M=F.map(U=>U[24]),q=M.map(([,U,B])=>[.816,.912+.026*B,B]);m(Q(M.map((U,B)=>P([U,q[B]]))),c),b(P(M),.028,r),b(P(M.map(([U,B,ot])=>[U+.018,B-.015,ot])),.008,u),b(P(q),.019,d),b(P(q.map(([U,B,ot])=>[U+.023,B,ot])),.007,u);const j=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];m(Q(j.map(P)),r),b(P(j[0]),.012,d),b(P(j[1]),.015,r);for(const U of[.183,.244]){const B=[.827,.917,U],ot=[.699,1.406,U+.035];b(P([B,ot]),.009,d)}m(Q([P([[.827,.917,.183],[.699,1.406,.218]]),P([[.827,.917,.244],[.699,1.406,.279]])]),d),b(P([[.831,.931,.844],[.721,1.368,.73]]),.01,d),b(P([[.827,.945,1.054],[.724,1.364,.854]]),.004,u),b(P([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,d)}Z0(S,a,l,v),this.wiper=new ct,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new ct,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,d,.006,this.arm),x(-.465,.009,0,.581,.007,.009,h,0,this.arm),x(0,.38,-2.444,.525,.135,.013,d,.006),x(0,.294,-2.405,.739,.068,.021,d,.009);for(let y=-1;y<=1;y++)x(0,.287+y*.017,-2.419,.67,.005,.009,h);for(const y of[-1,1])x(y*.574,.308,-2.407,.268,.069,.02,d,.009),x(y*.574,.308,-2.418,.241,.048,.012,n,.006);x(0,.654,-2.335,.684,.336,.094,u,.039),x(0,.656,-2.387,.623,.282,.017,d,.008);for(let y=0;y<8;y++)x(0,.534+y*.034,-2.398,.606,.009,.008,u);x(0,.654,-2.404,.017,.274,.011,u),x(0,.686,2.334,.65,.205,.051,h,.018),x(0,.807,2.345,.668,.022,.036,u,.01);const G=Vt(512,112,y=>{y.fillStyle="#e5e1d5",y.fillRect(0,0,512,112),y.font="bold 72px Arial",y.fillStyle="#1b2631",y.textAlign="center",y.fillText("HORIZON",256,82)}),Y=new ze({map:G});for(const y of[-1,1])m(new bt(.492,.109),Y,[0,y>0?.68:.38,y>0?2.365:-2.452]).rotation.y=y>0?0:Math.PI;for(const y of[-.602,-.518])m(new Ft(.038,.038,.25,32,1,!0),u,[y,.197,2.289]).rotation.x=Math.PI/2,m(new Ft(.033,.033,.22,32),d,[y,.197,2.297]).rotation.x=Math.PI/2,m(new Lt(.035,.003,8,28),u,[y,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,u,.009);for(const[y,P]of[[-2.335,.87],[2.322,.875]])b([[-.048,P,y],[-.016,P+.04,y],[.002,P+.011,y],[.017,P+.024,y],[.047,P,y]],.005,u),b([[-.048,P,y],[.047,P,y]],.004,u),m(new Ae(.011,12,8),g,[.011,P+.031,y]);we(o);const H=Vt(128,256,y=>{y.filter="blur(9px)",y.fillStyle="#000e",y.fillRect(17,18,94,220)});m(new bt(2.63,5.42),new ze({map:H,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(t,e,o,s,r,c){const d=o.road,u=Math.cos(o.yaw),h=Math.sin(o.yaw);this.root.position.set(o.x,d.y(o.s,o.x),-o.s),this.root.rotation.set(d.grade(o.s)*u+d.bank(o.s)*h,-o.yaw,d.bank(o.s)*u-d.grade(o.s)*h,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-c,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:p,rim:f,index:g}of this.wheels){const n=o.wheels[g];p.rotation.y=-n.steering,f.rotation.x=n.rotation;const l=o.s+n.a*u-n.b*h,a=o.x+n.a*h+n.b*u,v=this.root.position.y+this.root.rotation.x*n.a+this.root.rotation.z*n.b;p.position.y=se-.004+b0.clamp(d.y(l,a)-v,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,r>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,e.weather.visible=!1,this.probe.update(t,e.scene),e.weather.visible=!0,this.next=r+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}class J0{constructor(t){const e=document.createElement("canvas");e.width=960,e.height=540,this.ctx=e.getContext("2d");const o=new De(e);o.generateMipmaps=!1,o.minFilter=Ce;const s=t.extensions.has("EXT_color_buffer_float");this.target=new de(1,1,{type:s?Ne:Fe}),this.hdr=s,this.scene=new Le,this.camera=new M0,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:o},frame:{value:this.target.texture},px:{value:new ne},exposure:{value:1},mode:{value:0},gain:{value:1},t:{value:0},quality:{value:1}},this.scene.add(new Et(new bt(2,2),new Z({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}))),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.u.exposure.value=1}wipe(){this.wiping=!0}update(t,e,o,s,r){if(t===0)return;const c=this.ctx,d=o.road.id,u=e.glass/100,h=r.some(n=>n.type==="hit"||n.depth>.09&&n.wheel<2),p=[14,8,2,.75,73][d]+(h?170:0);let f=!1;if(d===4&&u)for(let n=this.drops.length-1;n>=0;n--){const l=this.drops[n];c.save(),c.globalCompositeOperation="destination-out",c.fillStyle="#ffffffda",c.beginPath(),c.arc(l.x,l.y,l.r+1.5,0,7),c.fill(),c.restore(),l.y+=t*(l.r*8-o.speed*.44),l.x+=t*(Math.sin(l.y*.08)*4-o.v);const a=Math.atan2(338-l.y,487-l.x),v=Math.hypot(338-l.y,487-l.x);if(l.y>355||l.y<0||l.x<0||l.x>960||this.wiping&&Math.abs(a-this.angle-.1)<t*11&&v>74&&v<384){this.drops.splice(n,1);continue}for(let m=0;m<n;m++){const x=this.drops[m];if((l.x-x.x)**2+(l.y-x.y)**2<(l.r+x.r)**2){l.r=Math.min(7,Math.hypot(l.r,x.r)),this.drops.splice(m,1),n--;break}}c.fillStyle="#cceeff59",c.strokeStyle="#edfaff85",c.lineWidth=.8,c.beginPath(),c.ellipse(l.x,l.y,l.r,l.r*1.2,0,0,7),c.fill(),c.stroke(),f=!0}if(u)for(let n=Math.random();n<t*p;n++){const l=Math.random()*960,a=Math.random()*340,v=.65+Math.random()**3*(h?7:2.4);if(d===4&&!h&&v>1.8&&this.drops.length<62){this.drops.push({x:l,y:a,r:v});continue}c.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][d],h&&d===4&&(c.fillStyle="#522d1980"),c.beginPath(),c.ellipse(l,a,v,v*(d===4?1.6:.83),0,0,Math.PI*2),c.fill(),d===4&&(c.strokeStyle="#edfaff9a",c.lineWidth=.85,c.beginPath(),c.arc(l,a,v,.3,2.1),c.stroke()),f=!0}if(this.wiping){this.phase=Math.min(1,this.phase+t*1.14);const n=Math.sin(Math.PI*this.phase)*2.91;c.save(),c.translate(487,338),c.globalCompositeOperation="destination-out",c.lineWidth=309,c.strokeStyle="#fffffffa",c.beginPath(),c.arc(0,0,229,Math.PI+.09+Math.min(n,this.angle),Math.PI+.11+Math.max(n,this.angle)),c.stroke(),c.restore(),this.angle=n,this.phase>=1&&(this.wiping=!1,this.phase=0),f=!0}f&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=C(o.speed/38),this.u.gain.value=u,this.u.mode.value=e.lens,this.u.quality.value=e.quality,this.u.t.value=s.clockT.value;const g=s.tod.value!==0?.085*s.lampWarmth.value:0;this.u.exposure.value=pt(this.u.exposure.value,C([.98,1.08,1.21][s.tod.value]-g+s.shade.value*.07,.8,1.35),1.7,t)}draw(t,e,o){t.getDrawingBufferSize(this.u.px.value);const{x:s,y:r}=this.u.px.value,c=this.hdr&&this.u.quality.value>=2?Ne:Fe;this.target.texture.type!==c&&(this.target.dispose(),this.target.texture.type=c),this.target.setSize(s,r),this.u.px.value.set(1/s,1/r),t.setRenderTarget(this.target),t.render(e.scene,o),t.setRenderTarget(null),t.render(this.scene,this.camera)}}const to={powder:13229307,snow:12834026,ice:11123656,water:9873586,ash:5391422,gravel:12297610};class eo{constructor(t){const e=this.geo=new $t;for(const s of["position","color"])e.setAttribute(s,new ae(new Float32Array(384*3),3));const o=new n0(e,new Z({vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=sqrt(color);}`,fragmentShader:`varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`}));o.frustumCulled=!1,t.add(o),this.reset()}reset(){this.items=[],this.index=0,this.geo.setDrawRange(0,0)}update(t,e){for(const o of e){const s=o.type==="hit"?25:1+Math.min(14,Math.floor((o.depth+.07)*o.speed));for(let r=0;r<s;r++){const c=this.index++%384,d=Math.min(8,o.speed*.28)*Math.random();this.items[c]={x:o.x,y:o.y+.09,s:o.s,vx:o.nx*d,vs:o.ns*d,vy:1+d*.79,life:.63},this.geo.attributes.color.setXYZ(c,...new Ot(to[o.material]||8544322).toArray())}}this.items.forEach((o,s)=>{o.life-=t,o.x+=o.vx*t,o.s+=o.vs*t,o.vy-=12*t,o.y+=o.vy*t,this.geo.attributes.position.setXYZ(s,o.x,o.life>0?o.y:-999,-o.s)});for(const o of Object.values(this.geo.attributes))o.needsUpdate=!0;this.geo.setDrawRange(0,this.items.length)}}class oo{constructor(t){this.count=260;const e=new $t;this.points=new ae(new Float32Array(this.count*36),3),this.points.setUsage(_0),e.setAttribute("position",this.points),this.params=new ae(new Float32Array(this.count*36),3),e.setAttribute("params",this.params),this.time={value:0},this.mesh=new Et(e,new Z({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.058,.052,.049,fade*alpha);
        }`,transparent:!0,side:ge,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,t.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(t,e){if(this.time.value=e,t.distance-this.distance<.42)return;this.distance=t.distance;const{x:o,s,yaw:r,road:c}=t,d=Math.cos(r),u=Math.sin(r),h=c.id===0||c.id===2||c.id===4||t.off>.15,p=C(t.slide+Math.abs(t.v)*.25);if(!h&&p<.38){this.previous=null;return}const f=[];for(const g of[-.89,-.67,.67,.89]){const n=o+d*g-u*1.38,l=s-u*g-d*1.38;f.push([n,c.y(l,n)+.012,-l])}if(this.previous){let g=this.index*12;for(const n of[0,2])for(const[l,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(l?f:this.previous)[a+n];this.params.setXYZ(g,a,l?t.distance:this.previousDistance,e),this.points.setXYZ(g++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=t.distance,this.previous=f}}function so(i){const t=Math.cos(i.yaw),e=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const r=i.road.obstacles.get(s);if(r){for(const c of r)if(!(Math.abs(c.s-i.s)>3+c.radius||Math.abs(c.x-i.x)>3+c.radius))for(const d of[1.32,-1.32,0]){const u=i.x+d*e-c.x,h=i.s+d*t-c.s,p=Math.hypot(u,h)||.001,f=.94+c.radius-p;if(f<=0)continue;const g=u/p,n=h/p,l=g*e+n*t,a=g*t-n*e;i.x+=g*f,i.s+=n*f;const v=-(i.u*l+(i.v+i.omega*d)*a);if(v<=0)continue;const m=v*(c.material==="post"?1.02:1.16)/(1+(d*a)**2/i.inertia);i.u+=m*l,i.v+=m*a,i.omega=C(i.omega+m*d*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=C(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=l*i.bump,i.emit({type:"hit",x:c.x,s:c.s,y:i.road.y(c.s,c.x),material:c.material,speed:v,nx:g,ns:n,wheel:null}))}}}}const{abs:zt,sign:J,cos:He,sin:ye,atan2:Xe,tanh:io}=Math,ao=[490,300,208,157,122];class no{constructor(t){this.road=t,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:rt.flatMap(t=>[-pe,pe].map(e=>({a:t,b:e,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(t,e){const o=this.road,s=zt(this.u),r=e.Space,c=e.KeyA||e.ArrowLeft,d=e.KeyD||e.ArrowRight,u=e.KeyW||e.ArrowUp,h=e.KeyS||e.ArrowDown,p=+!!d-+!!c;h&&!u&&this.u<.18&&(this.reverse=!0),u&&this.u>-.18&&(this.reverse=!1);const f=(this.reverse?u:h)||u&&h,g=(this.reverse?h:u)&&!f;this.braking=f||r?1:0,this.throttle=pt(this.throttle,g?1:0,10,t),this.steer=pt(this.steer,p,p?5.8:9,t),this.angle=this.steer*(.46/(1+.012*s*s)+.047),this.slide=pt(this.slide,r?1:0,r?15:2.95,t);const n=He(this.yaw),l=ye(this.yaw);let a=0,v=0,m=0,x=0,b=0,S=0,T=0,E=0,L=0;const F=o.height(this.s);this.shift=Math.max(0,this.shift-t);const G=(this.reverse?-3.5:6.1/(1+.032*s))*this.throttle*(1-.82*ye(Math.PI*this.shift/.26));for(const[P,M]of this.wheels.entries()){const{a:q,b:j}=M,U=q>0;o.contact(this.s+q*n-j*l,this.x+q*l+j*n,M);const B=C(M.height-F-(q*n-j*l)*o.grade(this.s),-.18,.23),ot=M.initial?(B-M.travel)/t:0;M.travel=B,M.compression=B-this.heave-this.pitch*q+this.roll*j,T+=B*.25,E+=B*J(j)*.25,L+=B*J(q)*.25;const vt=(U?-.5:.5)*this.ax*.51/2.8-J(j)*this.ay*.51/3.08;M.load=this.mass*C((U?2.645:2.26)+vt+C(7*M.compression+ot*.39,-.68,.68),.35,5);const yt=M.mu*M.load/this.mass,Ht=M.steering=$0(this.angle,q,j),w=He(Ht),_=ye(Ht),z=this.u-this.omega*j,R=this.v+this.omega*q,A=z*w+R*_,D=R*w-z*_,I=U?0:G*.5,V=(f?U?3.5:2.4:0)+(!U&&r?6:0);M.initial||(M.spin=A,M.initial=!0),M.spin+=I*t*51,M.spin=J(M.spin)*Math.max(0,zt(M.spin)-V*t*51);const K=M.spin-A;M.slip=Xe(D,Math.max(3,zt(A)));const tt=U?0:this.slide,Mt=-yt*io(13*M.slip/M.mu)*(1-.86*tt),Gt=K/(t*52),Xt=Math.sqrt(Math.max(0,yt**2-Mt**2*.91)),st=C(Gt,-Xt,Xt),Zt=J(Mt)*Math.min(zt(Mt),Math.sqrt(Math.max(0,yt**2-st**2)));M.spin=C(M.spin-st*t*51,-53,53),M.spin=A+C(M.spin-A,-(f||tt>.1?55:5),5),M.rotation=(M.rotation-t*M.spin/se)%(2*Math.PI),U||(b+=zt(M.spin)*.5);const Yt=st*w-Zt*_,Kt=Zt*w+st*_;a+=Yt,v+=Kt,m+=q*Kt-j*Yt,S+=M.loose*.25;const Qt=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(M.depth*(.66+.043*this.speed)+M.depth**2*(1.15+.022*this.speed**2));x+=Qt,m+=j*Qt*C(this.u,-1,1)-q*Qt*C(this.v,-1,1),M.depth>.45&&(M.lastDepth??M.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=C(M.depth*this.speed*.074),this.pitchRate-=this.bump*.45*J(q),this.rollRate-=this.bump*.65*J(j),this.emit({type:"hit",x:M.x,s:M.s,y:M.height,material:M.material,speed:this.speed*.53,nx:n*J(j),ns:-l*J(j),wheel:P}),this.hitCooldown=.22),M.lastDepth=M.depth,M.spray-=t,M.spray<=0&&this.speed>2&&(M.depth>.04||zt(D)>1||r||o.id===0||o.id===2)&&(this.emit({type:"spray",material:M.material,x:M.x,s:M.s,y:M.height,speed:this.speed,nx:n*J(j)-l*J(this.u),ns:-l*J(j)-n*J(this.u),wheel:P,depth:M.depth,slip:zt(D)}),M.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-t),this.off=S;const Y=o.grade(this.s),H=.19+.0012*s**2+.33*(1-this.throttle)*C(s/4)+x;this.ax=a-9.81*Y*n*C(s)-J(this.u)*Math.min(s/t,H),this.ay=v+9.81*Y*l*C(s),this.omega+=t*(m/this.inertia-.31*this.omega),this.assist&&!r&&(this.omega+=t*this.assist*(2.5*Xe(this.v,Math.max(s,3))*J(this.u)-.57*this.omega)),this.omega=C(this.omega,-4,4),this.u+=(a+this.omega*this.v-9.81*Y*n*C(s))*t,this.u=C(J(this.u)*Math.max(0,zt(this.u)-t*H),-50,50),this.reverse&&g&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+t*4)),this.v+=(this.ay-this.u*this.omega)*t,this.v*=Math.exp(-t*(.15+x/Math.max(1,this.speed))),this.yaw+=this.omega*t,this.x+=(l*this.u+n*this.v)*t,this.s+=(n*this.u-l*this.v)*t,this.distance+=this.speed*t,this.bump=pt(this.bump,0,6,t),so(this),this.rollRate+=t*(63*(C(.008*this.ay-E*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=t*(69*(C(.005*this.ax+L*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=t*(105*(T-this.heave)-13*this.lift),this.roll+=t*this.rollRate,this.pitch+=t*this.pitchRate,this.heave+=t*this.lift;const y=ao[this.gear-1]*b;if(!this.shift&&!this.reverse){const P=this.gear+(y>5650&&this.gear<5?1:y<2190&&this.gear>1?-1:0);P!==this.gear&&(this.gear=P,this.shift=.26)}this.rpm=pt(this.rpm,C(y+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,t)}emit(t){this.events.length<96&&this.events.push(t)}recover(){const{s:t,distance:e,road:o}=this;this.reset(),Object.assign(this,{s:t,distance:e,x:o.x(t),yaw:Math.atan(o.slope(t))})}}const ro=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,lo=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,co=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,ho=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,fo=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,po=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,uo=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,mo=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,go=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,vo=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,xo=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,bo=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,wo=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,yo=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,Mo=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,_o=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,ko=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,zo=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,So=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,To=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Po=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,Ro=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,Co=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,Ao=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,Do=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,Lo=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Uo=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,jo=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,Io=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,qo=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,No=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,Fo=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,Eo="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",Go=Object.assign({"./art/0.webp":ro,"./art/1.webp":lo,"./art/2.webp":co,"./art/3.webp":ho,"./art/4.webp":fo,"./art/asphalt_02-Diffuse.webp":po,"./art/asphalt_02-arm.webp":uo,"./art/asphalt_02-nor_gl.webp":mo,"./art/brown_mud_03-Diffuse.webp":go,"./art/brown_mud_03-arm.webp":vo,"./art/brown_mud_03-nor_gl.webp":xo,"./art/canopy.webp":bo,"./art/clean_asphalt-Diffuse.webp":wo,"./art/clean_asphalt-arm.webp":yo,"./art/clean_asphalt-nor_gl.webp":Mo,"./art/forest_floor-Diffuse.webp":_o,"./art/forest_floor-arm.webp":ko,"./art/forest_floor-nor_gl.webp":zo,"./art/grass.webp":So,"./art/house.webp":To,"./art/jungle.webp":Po,"./art/leather_red_02-nor_gl.webp":Ro,"./art/pine_bark-Diffuse.webp":Co,"./art/pine_bark-arm.webp":Ao,"./art/pine_bark-nor_gl.webp":Do,"./art/routes.webp":Lo,"./art/snow_02-Diffuse.webp":Uo,"./art/snow_02-arm.webp":jo,"./art/snow_02-nor_gl.webp":Io,"./art/snow_floor-Diffuse.webp":qo,"./art/snow_floor-arm.webp":No,"./art/snow_floor-nor_gl.webp":Fo}),jt=i=>Go["./art/"+i+".webp"],Bo=new Bt;function It(i,t=!1){const e=Bo.load(jt(i));return e.colorSpace=t?i0:k0,e.wrapS=e.wrapT=Re,e.anisotropy=8,e}function Ze(i){return[It(i+"-Diffuse",!0),It(i+"-nor_gl"),It(i+"-arm")]}class Oo{constructor(t){this.u=t;for(const e of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])t[e]={value:null};t.ready={value:0},this.maps=[]}use(t){if(t===this.id)return;this.id=t,this.u.ready.value=0;for(const r of new Set(this.maps))r.dispose();const e=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][t],o=Ze(e),s=t===0?Ze("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((r,c)=>this.u[r].value=this.maps[c])}update(t){this.maps.every(e=>e.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+t*4))}}function Vo(i){const t=new Bt().load(jt("house"));t.anisotropy=4;const e=new Z({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:ge,blending:r0,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:et+`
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
    }`}),o=new Z({uniforms:{...i,atlas:{value:t}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:et+`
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
    }`});return{hut:[new Rt,o],fire:[new bt,e],hay:[new z0(.5,.8,4,10),o],wheel:[new Lt(.435,.065,5,20),o]}}function Wo(i,t,e,o,s){for(let r=0;r<11;r++){const c=i+o()*48,d=t.x(c)+s*(8+o()*18),u=2.8+o()**2*8.5,h=t.y(c,d);e.fire.add(d,h+u*.39,-c,5+o()*9,u,1,16777215),e.glow.add(d,h+u*.36,-c,16,11,1,11675395)}}function $o(i,t,e,o,s,r){for(let c=-5;c<=5;c++){const d=c*1.6;if(s.box.add(i,t+.34,e+d,.145,1.48,.142,6832937,0,.24*(r()-.5),.2*(r()-.5)),!(c===5||c===0))for(const u of[.34,.74])s.box.add(i-o*.05,t+u,e+d+.8,.104,.116,1.71,9858370,0,.1*(r()-.5))}}function Ho(i,t,e,o){for(let s=0;s<5;s++)o.box.add(i,t+s*.18,e,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,t+1.24,e+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,t+2.17,e,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,t+1.52,e,.23,.22,1.58,11635292),o.box.add(i,t+1.14,e,.03,.77,.03,2429960)}function Xo(i,t,e,o){o.box.add(i,t+.58,e,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let r=0;r<3;r++)o.box.add(i+s*(.66+r*.05),t+.77+r*.16,e,.09,.13,2.41,10710850);o.box.add(i+.38*s,t+.43,e+2,.083,.086,2.35,8409140,.28);for(const r of[-.85,.85]){o.wheel.add(i+s*.85,t+.43,e+r,1,1,1,65280,1.57);for(let c=0;c<5;c++)o.box.add(i+s*.85,t+.43,e+r,.063,.87,.04,7952194,0,c*.63)}}}function Zo(i,t,e,o,s,r,c){const d=(h,p)=>{const f=t.x(p)+h*s;return[f,t.y(p,f),-p]},u=Math.abs(i/48+(s===1?0:3))%6;if(u<3){const h=i+19+o()*6,[p,f,g]=d(13,h),n=-Math.atan(t.slope(h)),l=6.9,a=7.2+u*.85;c(p,h,3.65,"wood");const[v,m,x]=d(6.35,h+4);e.trunk.add(v,m+1.16,x,.14,2.47,.14,5849640),e.box.add(v,m+2.4,x,.23,.41,.23,16760425),e.glow.add(v,m+2.4,x,5,5,1,16754517);for(let L=-6;L<=6;L++)c(t.x(h+L)+s*6.6,h+L,.1,"wood");e.hut.add(p,f+1.32,g,l,3.35,a,0,n),e.hut.add(p,f-.04,g,l+.14,.77,a+.14,65280,n);for(let L=0;L<11;L++)e.hut.add(p,f+3+L*.2,g,l*(1-L/11),.227,a,65280,n);for(const L of[-1,1])e.hut.add(p+L*1.91*Math.cos(n),f+3.99,g-L*1.91*Math.sin(n),4.67,.192,a+.94,16711680,n,0,-L*.555);e.box.add(p+1.2,f+5.1,g+.8,.66,1.76,.66,8938835),e.box.add(p+1.2,f+6,g+.8,.76,.16,.76,5848626),r.push([p,h,6,9]);const[b,S,T]=d(6.6,h);$o(b,S,T,s,{box:{add:(L,F,G,...Y)=>e.box.add(L+t.x(-G)-t.x(h),F+t.height(-G)-t.height(h),G,...Y)}},o),Ho(...d(8.7,h-7.5),e),Xo(...d(7.7,h+10),e)}for(let h=0;h<4;h++){const p=i+o()*48,[f,g,n]=d(20+o()*16,p);e.hay.add(f,g+.74,n,3.55,1.87,3.4,255),e.box.add(f,g+2.33,n,.081,1.33,.081,5718823),r.push([f,p,3,4])}}function Yo(i,t,e){const o=s=>new O(t.x(s)-t.width-.31,t.height(s)-t.bank(s)*t.width+.67,-s);for(let s=i;s<i+48;s+=3){const r=o(s),c=o(s+3),d=c.clone().sub(r);e.box.add(r.x,r.y-.32,r.z,.116,.92,.116,8222583);for(const u of[0,.13])e.box.add(r.x+d.x*.5,r.y+d.y*.5+u,r.z-1.5,.093,.13,d.length()+.045,11183260,-Math.atan(d.x/3),Math.atan(d.y/3))}}function Ko(i,t,e,o,s){const r=i+24,c=t.x(r)+t.width+6,d=t.y(r,c),u=-r,h=t.id===3,p=t.id===1,f=h?6.8:4.7;o(c,r,f*.49,h?"rock":"wood"),s.push([c,r,4,f]);const g=h?15718062:p?4535855:9069883;if(e.box.add(c,d+.83,u,f,4.6,6.2,g),e.box.add(c,d+3.18,u,f+1,.29,7,h?15590875:4470057),!h)for(const n of[-1,1])e.box.add(c+n*1.35,d+3.79,u,3.14,.16,7.2,p?2367522:6444358,0,0,-n*.42),t.id===0&&e.box.add(c+n*1.35,d+3.95,u,3.22,.16,7.3,14805749,0,0,-n*.42);for(let n=-1;n<=1;n++)e.box.add(c-f/2-.05,d+1.85,u+n*1.82,.13,1.27,1.54,2432794),e.box.add(c-f/2-.13,d+1.85,u+n*1.82,.05,1.09,1.35,p?1381143:16761975),e.box.add(c-f/2-.18,d+1.85,u+n*1.82,.09,1.14,.07,3286046)}function Qo(i,t,e){const o=[],s=[],r=[],c=[],d=i.width,u=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(n=>d+n-.94),h=[...u.map(n=>-n).reverse(),...Array.from({length:25},(n,l)=>d*(l/12-1)),...u],p=h.length;for(let n=0;n<=e;n++){const l=t+n;for(const a of h){const v=i.x(l)+a,m=o.length/3;o.push(v,i.y(l,v),-l),s.push(a,l),r.push(i.water(l,a),i.ice(l,a),i.defect(l,a)),n&&a!==h[0]&&c.push(m-p-1,m-p,m,m-p-1,m,m-1)}}const f=new $t;f.setAttribute("position",new he(o,3)),f.setAttribute("uv",new he(s,2)),f.setAttribute("surfaceState",new he(r,3)),f.setIndex(c),f.computeVertexNormals();const g=f.attributes.normal;for(const n of[t,t+e])for(const[l,a]of h.entries()){const v=i.x(n)+a,m=i.y(n,v+.5)-i.y(n,v-.5),x=i.y(n+.5,v)-i.y(n-.5,v),b=Math.hypot(m,1,x);g.setXYZ((n-t)*p+l,-m/b,1/b,x/b)}return f}function Jo(){const t=new Uint8Array(1048576),e=(s,r)=>Math.sin((s*33+r*7)*Math.PI/256)*.3+Math.cos((r*71-s*13)*Math.PI/256)*.26+Math.sin((s*171-r*84)*Math.PI/256)*.18;for(let s=0;s<512*512;s++){const r=s%512,c=Math.floor(s/512),d=e(r,c);t.set([127+92*(e(r+1,c)-d),127+92*(e(r,c+1)-d),127+134*d,255*Math.abs(Math.sin(s*133.77))],s*4)}const o=new s0(t,512,512);return o.wrapS=o.wrapT=Re,o.generateMipmaps=!0,o.minFilter=a0,o.magFilter=Ce,o.needsUpdate=!0,o}function ts(i){return new Z({uniforms:{...i,grains:{value:Jo()}},side:ge,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:et+`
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
    }`})}function Ye(i){const t=Ut(i),e=[],o=new O(0,1,0);function s(u,h,p,f,g=4){const n=h.clone().sub(u),l=u.clone().lerp(h,.5),a=new Ft(f,p,n.length(),g,1,!0);a.applyQuaternion(new l0().setFromUnitVectors(o,n.normalize())),a.translate(l.x,l.y,l.z),e.push(a)}let r=new O,c=.023;for(let u=0;u<10;u++){const h=r.clone().add(new O((t()-.5)*.009,.1,(t()-.5)*.01)),p=.014-.00125*u;s(r,h,c,p,10),c=p;for(let f=0;f<(u<2?1:4);f++){const g=r.clone().lerp(h,t()),n=t()*Math.PI*2,l=(.025+t()*.097)*(u<3?.38:1),a=new O(Math.cos(n),t()*.77-.38,Math.sin(n)).multiplyScalar(l),v=g.clone().add(a);if(s(g,v,.0036,85e-5),l>.065){const m=g.clone().lerp(v,.58);a.applyAxisAngle(o,.68).multiplyScalar(.48),a.y+=.011,s(m,m.clone().add(a),.0015,3e-4)}}r=h}const d=h0(e);return e.forEach(u=>u.dispose()),d}const Ke=new P0,Qe=new l0,es=new O,os=new O;class ss{constructor(t,e){this.geo=t,this.mat=e,this.items=[]}add(t,e,o,s,r,c,d,u=0,h=0,p=0){Qe.setFromEuler(new T0(h,u,p,"YXZ")),Ke.compose(os.set(t,e,o),Qe,es.set(s,r,c)),this.items.push([Ke.clone(),new Ot(d).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const t=new c0(this.geo,this.mat,this.items.length);return this.items.forEach(([e,o],s)=>{t.setMatrixAt(s,e),t.setColorAt(s,o)}),t}}function is(i){const t=new Bt().load(jt(4)),e=new Z({uniforms:i,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:et+`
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
    }`,s=new Z({uniforms:{...i,wood:{value:It("pine_bark-Diffuse",!0)},bump:{value:It("pine_bark-nor_gl")},arm:{value:It("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:et+`
    uniform sampler2D wood,bump,arm;varying vec3 p,N;varying vec2 st;
    void main(){
      vec2 rg=texture2D(bump,st).rg-.5;
      vec3 normal=normalize(N+rg.x*vec3(N.z,0.,-N.x)+vec3(0.,rg.y,0.));
      vec2 mat=texture2D(arm,st).rg;
      vec3 tint=region==2.?vec3(1.8,2.,2.2):region==1.?vec3(.27,.22,.2):vec3(.86);
      vec3 c=sqrt(texture2D(wood,st).rgb*mat.r)*tint;
      c*=ambient*.62+illuminate(p)+sunlight*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),r=new Z({uniforms:i,vertexShader:`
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
      }`,fragmentShader:et+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),c=new Z({uniforms:{...i,plants:{value:new Bt().load(jt("canopy"))}},vertexShader:o,fragmentShader:et+`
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
    }`}),d=new Z({uniforms:{...i,atlas:{value:t}},vertexShader:o,fragmentShader:et+`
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
    }`}),u=new Z({uniforms:{...i,atlas:{value:new Bt().load(jt("grass"))}},vertexShader:o,fragmentShader:et+`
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
    }`}),h=new Z({transparent:!0,blending:r0,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:et+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),p=new Rt,f=new bt,g=new S0(.5,1),n=g.attributes.position;for(let m=0;m<n.count;m++){const x=n.getX(m),b=n.getY(m),S=n.getZ(m),T=1+.14*Math.cos(x*13+S*6)+.085*Math.sin(16*b-S*11);n.setXYZ(m,x*T,b*T,S*T)}const l=g.attributes.normal,a=new O,v=new O;for(let m=0;m<n.count;m++){a.fromBufferAttribute(n,m).normalize();const x=.14*Math.sin(a.x*6.5+a.z*3),b=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*x,8*b,-3*x-5.5*b),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),l.setXYZ(m,a.x,a.y,a.z)}return{snag:[Ye(521),e],broken:[Ye(4534),e],foliage:[f,u],post:[p,r],box:[p,e],tree:[f,d],canopy:[f,c],trunk:[new Ft(.21,.5,1,9),s],rock:[g,e],glow:[f,h]}}function as(i,t,e){const o=i+21,s=t.x(o)+5.4,r=t.y(o,s),c=-o;e.box.add(s,r+3.1,c,.123,7,.123,4470834),e.box.add(s-.72,r+6.53,c,1.6,.066,.085,4999494,0,0,-.17),e.box.add(s-1.39,r+6.58,c,.59,.15,.23,2366748),e.box.add(s-1.39,r+6.48,c,.47,.06,.2,16763761),e.glow.add(s-1.39,r+6.44,c,6,6,1,16749120),e.glow.add(s-1.39,r+6.45,c,1.35,1,1,16768656)}const St=48;class ns{constructor(t){this.u=t,this.scene=new Le,this.scene.add(O0(t,jt("routes"))),this.silhouettes=new Map,this.maps=new Oo(t),this.types={...is(t),...Vo(t)},this.surface=ts(t),this.parts=new Map;const e=document.createElement("canvas");e.width=e.height=768,this.ctx=e.getContext("2d",{willReadFrequently:!0}),t.shadowTex.value=new De(e),this.shadowFrom=1/0}clear(){for(const t of this.parts.keys())this.remove(t);this.shadowFrom=1/0}remove(t){const e=this.parts.get(t);this.scene.remove(e);for(const o of e.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();e.road.obstacles.delete(t),this.parts.delete(t)}generate(t,e){const o=t*St,s=Ut(t*37548271+13656+332*e.id),r=new ct;r.add(new Et(Qo(e,o,St),this.surface)),r.road=e;const c=[];e.obstacles.set(t,c);const d=(f,g,n,l)=>c.push({x:f,s:g,radius:n,material:l}),u=r.lamps=[];if(e.id===0)for(let f=Math.ceil((o-21)/32);f*32+21<o+St;f++){const g=(f%12+12)%12;g!==4&&g!==9&&g!==10&&u.push(21+f*32)}else e.id!==2&&t%4===0&&u.push(o+21);r.sources=[];for(const f of u){const g=e.x(f)+5.4;d(g,f,.11,"metal"),r.sources.push(new O(g-1.39,e.y(f,g)+6.44,-f))}const h={};for(const[f,g]of Object.entries(this.types))h[f]=new ss(...g);const p=r.shadows=[];for(const f of u)as(f-21,e,h);if(e.id!==2&&t%7===2&&Ko(o,e,h,d,p),e.id===3)for(let f=o;f<o+48;f+=.42)d(e.x(f)-e.width-.31,f,.065,"rail");e.id===3&&Yo(o,e,h);for(const f of[-1,1]){e.id===1&&Wo(o,e,h,s,f),e.id===2&&Zo(o,e,h,s,f,p,d);const g=e.profile.count;for(let n=0;n<g;n++){const l=o+s()*St;let a=1.86+s()**1.32*32;if(e.id===3&&f===-1){if(n>1)continue;a=1.25}e.id===2&&a<15&&Math.abs(t+(f===1?0:3))%6<3&&(a+=15),e.id===0&&(a+=1.38+(f<0&&t%11===5?18:0)),f>0&&t%7===2&&e.id!==2&&Math.abs(l-o-24)<10&&a<12&&(a+=12),e.id===4&&t%6===3&&(a+=8);const v=e.x(l)+f*(e.width+a),m=e.profile.height+s()*e.profile.range,x=e.id===1&&n%3===1,b=m*(x?.34:e.profile.crown)*(.74+s()*.45),S=e.y(l,v)-.22;d(v,l,m*.013,"wood");const T=.64+s()*.36;if(e.id===1&&a<10&&!x){const E=n%2?h.snag:h.broken,L=n%5===0?m*.46:m;E.add(v,S,-l,m,L,m,2235190,s()*6.28,0,(T-.81)*.44),p.push([v,l,L,.8]);continue}if(e.id===0&&a<13&&n%6===2){h.broken.add(v,S,-l,m*1.08,m*.76,m*1.08,14078922,s()*6,0,(T-.78)*.38),p.push([v,l,m*.76,.51]);continue}if(a<12&&e.id!==3&&h.trunk.add(v,S+m*.157,-l,m*.027,m*.36,m*.027,e.id===2?12826789:3680542),e.id===4&&n%7!==0){h.canopy.add(v,S+m*.48,-l,b,m,1,new Ot(T,1,n%2?.01:.12),s()<.5?0:Math.PI),p.push([v,l,m,b]);continue}h.tree.add(v,S+m/2,-l,b,m,1,new Ot(T,T*(e.id===2?.55+s()*.45:1),x?.05:T),s()>.5?0:Math.PI),p.push([v,l,m,b])}for(let n=0;n<(e.id===2?0:e.id===3?15:36);n++){const l=o+s()*St,a=e.x(l)+f*(e.width+1.23+s()**2*9),v=.3+s()**2*(e.id===3?1.6:e.id===1?1.35:2.6);if(v>1&&e.id!==0&&d(a,l,.41*v,"rock"),e.id===0){s();continue}h.rock.add(a,e.y(l,a)-.21,-l,v,v*(e.id===4?.68:.91),v*1.06,[14477815,2301473,6906157,7954754,4215344][e.id],s()*3)}if(e.id===4||e.id===0){const n=Ut(8371*t+f*5363);for(let l=0;l<(e.id===4?81:17);l++){const a=o+48*n(),v=e.x(a)+f*(e.width+1.13+n()**2*7),m=e.id===4?.63+n()**2*3.8:1.05+n()**2*3.42,x=e.y(a,v)+m*(e.id===4?.36:.41);e.id===4?h.canopy.add(v,x,-a,m*(.54+n()*.33),m,1,new Ot(.26+n()*.54,1,l%4?.8:.31),n()<.5?0:Math.PI):h.tree.add(v,x,-a,m*.58,m,1,13359854,n()<.5?0:Math.PI)}}if(e.id>=1&&e.id!==4){const n=Ut((t*33+f)*735859),l=e.id===2;for(let a=0;a<(l?114:e.id===1?62:f>0?34:5);a++){const v=o+n()*St,m=l?n()**2*5+.42:e.id===1?.91+n()*6:f>0?n()**2*16+1.4:1.55,x=e.x(v)+f*(e.width+m),b=l?.29+n()*.49:e.id===1?.4+n()*.98:.84+n()*1.85,S=e.y(v,x)+b*(l?.27:.115);h.foliage.add(x,S,-v,b*(l?1.52:1.32),b,1,n()>.5?16772825:13548698,n()>.5?0:Math.PI)}}if(e.id!==2&&e.id!==4&&!(e.id===3&&f===-1))for(let n=0;n<St;n+=12){const l=o+n,a=e.x(l)+f*(e.width+.37),v=e.y(l,a);d(a,l,.056,"post"),h.post.add(a,v+.25,-l,.133,1.32,.133,f===1?16733216:16769925,-Math.atan(e.slope(l)))}}for(const f of Object.values(h)){const g=f.mesh();g&&r.add(g)}this.scene.add(r),this.parts.set(t,r)}silhouette(t){if(this.silhouettes.has(t))return this.silhouettes.get(t);const o=this.types[t===4?"canopy":"tree"][1].uniforms[t===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,r]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][t],c=document.createElement("canvas");c.width=94,c.height=188;const d=c.getContext("2d");return d.drawImage(o,s,0,r,o.height,0,0,94,188),d.globalCompositeOperation="source-in",d.fillStyle="#121a28b4",d.fillRect(0,0,94,188),this.silhouettes.set(t,c),c}shadows(t){const{ctx:e,u:o}=this,s=o.sun.value;e.setTransform(1,0,0,1,0,0),e.fillStyle="white",e.fillRect(0,0,768,768);const r=o.quality.value>1?this.silhouette(t.road.id):null;this.shadowFrom=r||o.quality.value<2?t.s:1/0,o.shadowAt.value.set(t.x,t.s+25),e.scale(4.8,4.8),e.translate(80-t.x,55-t.s);const c=-s.x/(s.y+.24),d=s.z/(s.y+.24);for(const u of this.parts.values())for(const[h,p,f,g]of u.shadows){if(Math.abs(p-t.s-35)>135)continue;e.fillStyle="#252535ad",e.beginPath(),e.ellipse(h,p,g*.32,g*.43,0,0,Math.PI*2),e.fill(),e.save(),e.translate(h,p),e.rotate(Math.atan2(d,c));const n=f*Math.hypot(c,d);if(r&&g>1.5&&f>6){e.rotate(Math.PI*.5),e.drawImage(r,-g*.54,-n,g*1.08,n),e.restore();continue}e.fillStyle="#10172782",e.beginPath(),e.ellipse(n*.59,0,n*.41,g*.34,0,0,Math.PI*2),e.fill(),e.fillRect(0,-.17,n*.8,.34),e.restore()}this.shadowPixels=e.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(t,e){this.maps.use(t.road.id);const o=Math.floor(t.s/St),s=[4,6,8,9][e],r=Math.cos(t.yaw)<-.3?4:s,c=Math.cos(t.yaw)<.3?s:4;for(const g of this.parts.keys())(g<o-c||g>o+r)&&this.remove(g);for(let g=o-c;g<=o+r;g++)this.parts.has(g)||this.generate(g,t.road);const d=this.u.street.value;let u=0,h=0;for(let g=o-2;g<=o+2;g++)for(const n of this.parts.get(g).sources){const l=n.z+t.s;Math.abs(l)>66||u>=d.length||(d[u++].copy(n),h+=Math.exp(-.019*(l*l+(n.x-t.x)**2)))}for(;u<d.length;)d[u++].set(0,-1e3,0);this.u.lampWarmth.value=h,(Math.abs(t.s-this.shadowFrom)>28||Math.abs(t.x-this.u.shadowAt.value.x)>54)&&this.shadows(t);const p=Math.floor(384+4.8*(t.x-this.u.shadowAt.value.x)),f=Math.floor(384+4.8*(t.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(f*768+p)*4]/255}}function rs(i){const t=Ut(132),e=new $t;e.setAttribute("position",new ae(Float32Array.from({length:3*4500},t),3));const o=new Z({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:et+`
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
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length((gl_PointCoord-.5)*(region==4.?vec2(4.7,1.):vec2(1.))));}`}),s=new n0(e,o);return s.frustumCulled=!1,s.renderOrder=10,s}class ls{constructor(t){const e=this.scene=new Le;this.camera=new Se(61,1,.018,10),this.rear=new Se(38,3,.1,520),this.target=new de(480,160),this.sides=[new de(240,135),new de(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const o=this.light=new R0(16772575,5461088,1.8),s=this.rim=new C0(16761497,2);e.add(o,s,s.target),s.target.position.set(.15,.92,-.61),Object.assign(s.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.002,s.shadow.bias=-24e-5;const r=(w,_=null,z=1973790)=>new Ge({color:w,map:_,specular:z,shininess:24}),c=(w,_=null)=>new ze({color:w,map:_}),d=It("leather_red_02-nor_gl");d.repeat.set(3,1.2);const u=new Ee({map:Ve(),normalMap:d,normalScale:new ne(.58,.58),roughness:.67}),h=r(2369066),p=r(526602),f=new Ee({color:14342351,metalness:.54,roughness:.23});u.bumpMap=u.map,u.bumpScale=48e-5;const g=new A0({map:Ve(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),n=new Ge({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),l=(w,_,z,R,A,D=e)=>{const I=new Et(w,_);return I.position.set(z,R,A),D.add(I),I},a=(w,_,z,R,A,D,I,V=0,K)=>l(V?new re(R,A,D,2,V):new Rt(R,A,D),I,w,_,z,K),v=(w,_,z,R,A)=>{const D=new O(...w),I=new O(..._),V=D.clone().lerp(I,.5),K=l(new Ft(z,z,D.distanceTo(I),10),R,...V.toArray(),A);return K.quaternion.setFromUnitVectors(new O(0,1,0),I.sub(D).normalize()),K};function m(w,_,z,R,A,D){const I=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let V=1;V<I.length;V++){const K=([tt,Mt])=>[w+R*tt,_+R*Mt,z];v(K(I[V-1]),K(I[V]),.072*R,A,D)}v([w-R,_-.44*R,z],[w+R,_-.44*R,z],.066*R,A,D),l(new ce(.293*R,32),r(15970131),w+R*.265,_+R*.386,z-5e-4,D)}const x=new Z({uniforms:{...t,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:et+`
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
      }`}),b=new bt(2,1,84,32).rotateX(-Math.PI/2),S=b.attributes.position;for(let w=0;w<S.count;w++){const _=S.getZ(w)+.5,z=S.getX(w),R=z*(.83+.14*_),A=-2.435+1.63*_+.25*z**6*(1-_),D=.782+_*.092-.049*z**2-.107*z**10,I=.014*Math.exp(-Math.abs(Math.abs(R)-.57-.071*A)*38);S.setXYZ(w,R,D+I,A)}l(b,x,.33,0,0),m(.33,.831,-2.36,.033,f),a(.33,.796,-2.36,.042,.022,.04,f);const T=-.57,E=1.095,L=(T+E)/2,F=E-T,G=(w,_,z,R,A,D=0,I=.055)=>a(L,w,_,F-2*I,z,R,A,D);G(.777,-.825,.328,.476,u,.056,.019),G(.793,-.583,.106,.067,g,.008),G(.849,-.581,.012,.074,h),G(.733,-.58,.013,.072,p),G(.668,-.593,.132,.066,u,.022);const Y=r(8486e3);G(.849,-.542,.003,.005,Y,.001),G(.734,-.543,.002,.004,Y,.001),a(.68,.788,-.542,.112,.026,.014,h,.005);for(const[w,_]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){a(w,.88,-.586,_+.017,.094,.035,h,.012),a(w,.88,-.565,_,.076,.013,p,.006);for(let z=-3;z<=3;z++)a(w,.88+z*.0094,-.557,_-.005,.004,.009,h,.001);for(let z=-2;z<=2;z++)a(w+_*.16*z,.88,-.556,.003,.073,.006,h);a(w,.88,-.548,.024,.009,.012,h,.002),a(w,.882,-.541,.019,.002,.002,Y),a(w,.922,-.565,_-.003,.002,.012,Y),a(w,.845,-.542,_*.45,.008,.009,p,.003),a(w,.845,-.536,.013,.004,.003,Y,.001)}for(let w=-2;w<=2;w++){a(.311+w*.042,.793,-.543,.033,.059,.022,w===0?r(9774613):h,.006);const _=Vt(64,64,R=>{R.fillStyle="#fff",R.font="42px Arial",R.textAlign="center",R.fillText(["▤","↟","△","▱","▥"][w+2],32,48)}),z=c(14667707,_);z.transparent=!0,l(new bt(.021,.022),z,.311+w*.042,.793,-.531)}const H=-.066;a(H,.935,-.669,.456,.247,.242,u,.093),a(H,.94,-.577,.412,.192,.088,p,.044),this.trip=W0(),l(new bt(.059,.01475),c(16777215,this.trip.map),H,.927,-.5269),this.dials=[],this.needles=[];for(const[w,_,z]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const R=H+_,A=w===0?.957:.943,D=-.528,I=c(16777215,V0(w));this.dials.push(I),l(new ce(z,64),I,R,A,D),l(new Lt(z+.001,.0017,8,64),r(6643541),R,A,D);const V=l(new Ae(z,36,9,0,Math.PI*2,0,Math.PI*.5),n,R,A,D+.005);if(V.rotation.x=Math.PI*.5,V.scale.y=.052,w===2)continue;const K=new ct;e.add(K),K.position.set(R,A,D+.002),this.needles.push(K);const tt=new Be;tt.moveTo(-.00155,-z*.17),tt.lineTo(.00155,-z*.17),tt.lineTo(6e-4,z*.905),tt.lineTo(-6e-4,z*.905),tt.closePath(),l(new D0(tt),c(16751140),0,0,0,K),l(new Lt(.0076,95e-5,6,24),f,R,A,D+.0031),l(new ce(.008,24),h,R,A,D+.003)}for(let w=-7;w<=7;w++)a(H+.021*w,.874,-.529,.018,.012,.009,h,.001);for(const w of[-1,1]){const _=H+w*.172;a(_,.88,-.522,.015,.015,.034,p,.006),a(_,.88,-.504,.013,.013,.003,f,.001)}a(H-.157,.856,-.44,.138,.018,.022,h,.006).rotation.z=.15,a(H-.226,.846,-.44,.052,.025,.027,p,.008);const y=new ct;e.add(y),y.position.set(H*.84,.912,-.419),y.rotation.x=-.358;const P=this.wheel=new ct;y.add(P);const M=new Lt(.179,.017,20,144),q=M.attributes.position;for(let w=0;w<q.count;w++){const _=q.getX(w),z=q.getY(w),R=Math.hypot(_,z),A=Math.atan2(z,Math.abs(_)),D=Math.exp(-((A-.33)**2)/.038),I=Math.exp(-((A-.66)**2)/76e-5),V=(R-.179)*(.28*D-.07*I);q.setXYZ(w,_*(1+V/R),z*(1+V/R),q.getZ(w)*(1+.16*D-.11*I))}M.computeVertexNormals(),l(M,u,0,0,0,P),l(new Lt(.17,.0014,7,112),p,0,0,.014,P);const j=new c0(new Rt(.0015,.004,.0016),r(10061945),152),U=new L0;for(let w=0;w<152;w++){const _=w*Math.PI/76;U.position.set(.171*Math.cos(_),.171*Math.sin(_),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(_),Math.abs(Math.cos(_)))-.33)**2)/.038)),U.rotation.z=_+.32,U.updateMatrix(),j.setMatrixAt(w,U.matrix)}P.add(j);for(const w of[-1,1])a(w*.122,-.004,0,.113,.048,.03,u,.013,P).rotation.z=.18*w,a(w*.079,-.102,0,.042,.126,.032,u,.012,P).rotation.z=w*.51;const B=(w,_,z)=>{const R=new re(.202,.122,.078,6,.036),A=R.attributes.position;for(let D=0;D<A.count;D++){const I=A.getX(D),V=A.getY(D);A.setXYZ(D,I*(1+1.83*V),V-.009*(I/.1)**2,A.getZ(D)-.012*(I/.1)**2)}R.computeVertexNormals(),l(R,w,0,-.025,z,P).scale.set(_,_,.65)};B(u,1.08,.009),B(p,1.02,.013),B(u,.989,.015);for(const w of[-1,1]){const _=a(w*.134,-.001,.015,.053,.025,.008,h,.004,P);_.rotation.z=w*.18;for(let z=-1;z<=1;z++)a(w*.134,-.001+z*.005,.019,.026,.0013,.001,p,0,P).rotation.z=w*.18}m(0,-.001,.041,.023,f,P);const ot=new Z({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:et+`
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
        }`});l(new bt(1.69,.91),ot,.257,1.212,-.667).rotation.x=.64;for(const w of[-1,1]){const _=w<0?T:E;v([_,.863,-.91],[_*.86,1.63,-.32],.051,u),v([_*1.055,.863,-.91],[_*.92,1.63,-.32],.028,p),a(_,.536,-.25,.134,.772,1.1,u,.024),a(_,.927,-.277,.043,.019,1.16,p,.008),a(_,.915,-.277,.088,.015,1.16,h,.007);const z=new Be;z.moveTo(-.9,.916),z.lineTo(-.717,1.121),z.lineTo(-.622,.941),z.lineTo(-.622,.916),z.closePath();const R=new U0(z,{depth:.035,bevelEnabled:!1});R.rotateY(-Math.PI/2),l(R,h,_+.0175,0,0),a(_,.842,-.28,.14,.03,1,g)}const vt=new Rt(F+.08,.097,.82,32),yt=vt.attributes.position;for(let w=0;w<yt.count;w++){const _=yt.getZ(w);if(_>=0)continue;const z=yt.getX(w),R=Math.min(1,Math.abs(z)/(z<0?.78:.71));yt.setZ(w,_*(1.73-.63*R**3))}vt.computeVertexNormals(),l(vt,u,L,1.546,0),G(.387,-.75,.576,.35,p,.012),G(.14,-.24,.09,1.47,p),a(.31,.603,-.548,.264,.14,.088,p,.012),a(.31,.644,-.497,.214,.032,.016,r(5714201),.003),a(.31,.581,-.494,.178,.017,.023,h,.002);const Ht=(w,_,z,R,A,D)=>{const I=new ct;e.add(I),I.position.set(w,_,z),I.rotation.y=D,a(0,0,0,R+.022,A+.023,.042,h,.016,I);const V=(D===0?this.target:this.sides[D>0?0:1]).texture,K=new ce(1,64,Math.PI/64),{position:tt,uv:Mt}=K.attributes,Gt=A*.16;for(let st=0;st<Mt.count;st++){const Zt=tt.getX(st),Yt=tt.getY(st),Kt=Math.sign(Zt)*(R/2-Gt)+Gt*Zt,ve=Math.sign(Yt)*(A/2-Gt)+Gt*Yt;tt.setXY(st,Kt,ve);const Qt=Kt/R+.5;Mt.setXY(st,1-Qt,ve/A+.5)}const Xt=c(12175830,V);Xt.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <colorspace_fragment>","")},l(K,Xt,0,0,.0215,I)};v([.276,1.522,-.59],[.276,1.397,-.61],.017,p),Ht(.276,1.399,-.61,.236,.065,0);for(const w of[-1,1]){const _=w<0?T:E,z=_+w*.19,R=w<0?-.794:-.704;v([_,.967,-.704],[z,1.008,R-.01],.021,h),Ht(z,1.078,R,.191,.107,w<0?.52:-.64)}e.traverse(w=>{!w.material?.isMeshPhongMaterial&&!w.material?.isMeshStandardMaterial||(w.receiveShadow=!0,w.castShadow=w.geometry.type==="CylinderGeometry"||w.parent===P)})}draw(t,e,o,s,r,c,d,u,h){const{camera:p,rear:f}=this,g=[300,480,660,864][d];if(this.target.width!==g&&(this.target.setSize(g,g/3),this.nextMirror=0),r.clockT.value>=this.nextMirror){this.nextMirror=r.clockT.value+1/[10,18,30,40][d];const a=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;f.aspect=3,f.updateProjectionMatrix(),f.position.copy(o.position),f.rotation.set(-Math.atan(a)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),t.setRenderTarget(this.target),t.render(e.scene,f);const v=this.turn===0;for(let m=0;m<2;m++){if(!v&&m!==this.turn%2)continue;const x=m===0?-1:1,b=this.sides[m],S=[144,216,304,432][d];b.setSize(S,S*9/16),f.aspect=16/9,f.updateProjectionMatrix(),f.position.copy(o.position),f.position.x+=x*.94*Math.cos(s.yaw),f.position.z+=x*.94*Math.sin(s.yaw),f.position.y-=.18,f.rotation.set(-Math.atan(a)-.092,Math.PI-s.yaw+x*.31,-s.roll,"YXZ"),t.setRenderTarget(b),t.render(e.scene,f)}this.turn++,t.setRenderTarget(null)}this.lean=pt(this.lean,s.roll*u,5,c),p.position.set(-this.lean*.59,1.23+s.bump*.007*u,s.pitch*.5*u),p.rotation.set(-.136-s.pitch*.29*u,-this.lean*1.35-h,-this.lean*.7,"YXZ"),p.aspect=o.aspect,p.fov=o.fov,p.updateProjectionMatrix(),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,r.beams.value,r.tod.value!==0),this.light.intensity=[2.6,1.6,.48][r.tod.value];const n=s.road.id===1?.6+.27*Math.sin(s.s*.36+r.clockT.value*3.1)+.1*Math.sin(13*r.clockT.value):0,l=r.tod.value!==0?r.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*n-.4*l,.74-.57*n-.39*l),this.light.intensity+=1.4*l+1.13*n;for(const a of this.dials)a.color.set(r.tod.value===2?16755560:r.beams.value?16768434:16777215);this.rim.position.copy(r.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=d===3,t.shadowMap.enabled=d===3,this.rim.intensity=[2.8,1.5,.4][r.tod.value]*(1-r.shade.value*.62),this.rim.color.setRGB(...r.sunlight.value.toArray()),t.autoClear=!1,t.clearDepth(),t.render(this.scene,p),t.autoClear=!0}}class cs{create(){const t=this.ctx=new AudioContext,e=this.master=t.createGain();e.gain.value=0;const o=t.createDynamicsCompressor();e.connect(o).connect(t.destination);const s={};function r(f,g,n,l,a="motor"){const v=t.createGain(),m=t.createBiquadFilter();return v.gain.value=0,m.type=g,m.frequency.value=n,m.Q.value=l,f.connect(m).connect(v).connect(s[a]),f.start(),{gain:v.gain,freq:m.frequency,pitch:f.frequency}}this.bus=s;for(const f of["motor","road","wind","environment","impact"]){const g=t.createGain();g.connect(e),this.bus[f]=g}const c=t.createOscillator();c.setPeriodicWave(t.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=r(c,"lowpass",420,.75);const d=t.createOscillator();d.type="triangle",this.low=r(d,"lowpass",180,.5);const u=t.createBuffer(1,t.sampleRate*3,t.sampleRate),h=u.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;function p(f,g=1,n="environment"){const l=t.createBufferSource();return l.buffer=u,l.loop=!0,l.playbackRate.value=.93+Math.random()*.14,r(l,"bandpass",f,g,n)}this.wind=p(230,1.15,"wind"),this.tires=p(390,.94,"road"),this.skid=p(690,6,"road"),this.env=p(300,.8),this.boost=p(120,.85,"motor"),this.noise=u,this.air=p(3300,1.3)}mix(t){if(this.ctx)for(const[e,o]of Object.entries(this.bus))o.gain.setTargetAtTime(t[e]/100,this.ctx.currentTime,.045)}impact(t){if(!this.ctx)return;const e=this.ctx,o=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();o.buffer=this.noise,r.frequency.value={metal:1700,rail:1200,wood:430,post:830}[t.material]||240,r.Q.value=2,o.connect(r).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(C(t.speed/12),e.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),o.start(),o.stop(e.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(t){this.master?.gain.setTargetAtTime(t*.68,this.ctx.currentTime,.065)}update(t,e){if(!this.ctx)return;const o=(g,n)=>g.setTargetAtTime(n,this.ctx.currentTime,.051),s=C(t.speed/38),r=t.rpm/60,c=t.throttle,d=t.road,u=Math.max(...t.wheels.map(g=>Math.abs(g.slip||0))),h=C((u-.066)*3.6+t.slide)*C(s*5);o(this.engine.pitch,r*(1+.004*Math.sin(13*e))),o(this.engine.gain,.102+.178*c+.105*s),o(this.engine.freq,115+r*(3+c*4.5)),o(this.low.pitch,r*1.5),o(this.low.gain,.08+.086*c),o(this.boost.freq,r*3.1),o(this.boost.gain,.095*c),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const p=t.wheels[0].material,f={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[p]??165;o(this.tires.freq,f+s*196+d.rough*135),o(this.tires.gain,(.08+.098*d.rough+t.off*.14+(t.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,h*(d.id===0?.16:.265)),o(this.skid.freq,d.id===0?405:880+Math.sin(19*e)*34),o(this.env.freq,[360,130,670,244,690][d.id]+27*Math.sin(e*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][d.id]*(.72+.24*Math.cos(e*1.47))),o(this.air.freq,d.id===4?3700+450*Math.sin(e*21):2750),o(this.air.gain,d.id===4?.032*Math.max(0,Math.sin(e*12)):d.id===1?Math.random()**4*.08:.007+.004*Math.cos(e))}}const hs={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function X(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+hs[i]+"</svg>"}const ee=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],Je={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},Me=["День","Вечер","Ночь"],ds=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],k=i=>document.getElementById(i),ft=(i,t,e,o=!1)=>`<button id="${i}" title="${e}" aria-label="${e}" class="tool">${X(t)}${o?"<span>"+e+"</span>":""}</button>`,_e=(i,t)=>`<button data-index="${i}">${t}</button>`;function fs(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Eo}" alt="">Ponyatnenko</div>
        <nav>${ft("help","keyboard","Управление",!0)}${ft("audio","audio","Звук")}${ft("settings","settings","Настройки")}${ft("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${X("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${X("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Me.map((a,v)=>_e(v,X(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${X("right")}</button>${ft("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${ee.map(([a],v)=>_e(v,`<div class="pic" style="background-position:${v%2*100}% ${Math.floor(v/2)*100}%"></div><span>${a}</span><b>${X("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${ft("pause","pause","Пауза")}${ft("lamp","lights","Фары")}${ft("wipe","wipe","Дворник · V")}${ft("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${X("left")}</button><button data-code="KeyD" aria-label="Вправо">${X("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${X("right")}</button>
      <button id="photo">Фоторежим ${X("camera")}</button>
      <button id="adjust">Настройки ${X("settings")}</button>
      <button id="keys">Управление ${X("keyboard")}</button>
      <button id="again">Начать заново ${X("refresh")}</button>
      <button id="rescue">Эвакуация ${X("road")}</button>
      <button id="home">В главное меню ${X("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${ft("close","close","Закрыть")}</div>
      <section id="controls">
        ${ds.map(([a,...v])=>"<div>"+a+"<span>"+v.map(m=>"<kbd>"+m+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>_e(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(Je).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const t={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(t,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const e=()=>{const{photo:a,playing:v,current:m,route:x,time:b,update:S,...T}=t;try{localStorage.setItem("horizon.options",JSON.stringify(T))}catch{}i.settings(t)},o=(a,v)=>{for(const[m,x]of[...k(a).children].entries())x.setAttribute("aria-pressed",String(m===v))},s=()=>{const[a,v,m,x,b]=ee[t.route];k("route").textContent=a,k("place").textContent=v,k("surface").textContent=m;const S=b[t.time];k("temp").innerHTML=X(t.route===3&&t.time===2?"moon":x)+(S<0?"−":"+")+Math.abs(S)+" °C",k("cover").style.backgroundImage="url("+jt(t.route===4?"jungle":t.route)+")",k("cover").className=["day","","night"][t.time],k("degrees").value=t.fov+"°",o("routes",t.route),o("times",t.time),o("graphics",t.quality);const T=t.current===t.route;k("start").firstChild.textContent=T?"Продолжить":"Начать поездку",k("reset").hidden=!T,k("audio").innerHTML=X(t.muted||!t.volume?"muted":"audio")};function r(a){k("modalTitle").textContent=a?"Управление":"Настройки",k("controls").hidden=!a,k("options").hidden=a,k("modal").showModal()}k("modal").onclick=a=>{a.target===k("modal")&&k("modal").close()},k("close").onclick=()=>k("modal").close(),k("help").onclick=()=>r(!0),k("settings").onclick=()=>r(!1);for(const a of["assist","lens"])k(a).selectedIndex=t[a],k(a).onchange=()=>{t[a]=k(a).selectedIndex,e()};for(const a of["volume","fov","shake",...Object.keys(Je)])k(a).value=t[a],k(a).oninput=v=>{t[a]=Number(v.target.value),a==="volume"&&(t.muted=!1),e(),s()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const m of k(a).children)m.onclick=()=>{t[v]=Number(m.dataset.index),s(),a==="graphics"&&e()};const c=()=>{t.muted=!t.muted,t.volume||(t.muted=!1,t.volume=65,k("volume").value=65),t.playing&&i.volume(t.muted?0:t.volume/100),e(),s(),t.playing&&u(t.muted?"Звук выключен":"Звук включён")};let d;function u(a){k("notice").textContent=a,clearTimeout(d),d=setTimeout(()=>k("notice").textContent="",1650)}async function h(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{k("full").innerHTML=X(document.fullscreenElement?"collapse":"expand")}),k("full").onclick=h,k("audio").onclick=c;function p(a=!1){k("paused").close(),i.play(t,a||t.current!==t.route),t.playing=!0,t.current=t.route,k("menu").hidden=!0,k("hud").hidden=!1,document.activeElement?.blur()}function f(){t.playing&&(t.playing=!1,i.pause(),s(),k("journey").textContent=ee[t.route][0]+"  ·  "+Me[t.time]+"  ·  "+k("kmh").textContent+" км/ч",k("hud").hidden=!0,k("paused").showModal())}function g(a){t.photo=a,k("photoBar").hidden=!a,a&&k("paused").close(),i.photo(a),a||k("paused").showModal()}k("photo").onclick=()=>g(!0),k("leavePhoto").onclick=()=>g(!1),k("savePhoto").onclick=i.capture,k("resume").onclick=()=>p(),k("adjust").onclick=()=>r(!1),k("keys").onclick=()=>r(!0),k("again").onclick=()=>p(!0),k("rescue").onclick=()=>{i.recover(),p(),u("Машина на дороге")},k("home").onclick=()=>{k("paused").close(),k("menu").hidden=!1},k("paused").oncancel=a=>{a.preventDefault(),p()},k("pause").onclick=f,k("wipe").onclick=i.wipe;const n=()=>{const a=i.view();k("camera").classList.toggle("on",a),k("wipe").hidden=a,u(a?"Вид снаружи · потяните для обзора":"Вид из салона")};k("camera").onclick=n;const l=()=>u(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);k("lamp").onclick=l,k("start").onclick=()=>p(),k("reset").onclick=()=>p(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(k("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||k("paused").open)){if(t.photo){a.code==="Escape"&&(a.preventDefault(),g(!1));return}a.code==="KeyF"?h():a.code==="KeyM"?c():t.playing?(a.code==="Escape"?f():a.code==="KeyC"?n():a.code==="KeyV"?i.wipe():a.code==="KeyR"?(i.restart(),u("С начала маршрута")):a.code==="KeyH"?k("hud").hidden=!k("hud").hidden:a.code==="KeyL"?l():a.code==="KeyT"?(t.time=(t.time+1)%3,i.time(t.time),u(Me[t.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?p():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(t.route=(t.route+(a.code==="ArrowRight"?1:ee.length-1))%ee.length,s())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),s(),e(),t.update=(a,v)=>{const m=String(Math.round(a.speed*3.6)),x=a.reverse?"R":"D"+a.gear;k("kmh").textContent!==m&&(k("kmh").textContent=m),k("gear").textContent!==x&&(k("gear").textContent=x),k("lamp").classList.toggle("on",!!v)},t}const wt=new j0({antialias:!0,powerPreference:"high-performance"});wt.shadowMap.type=I0;document.body.prepend(wt.domElement);const $=G0(),nt=new ns($),Ue=rs($);nt.weather=Ue;nt.scene.add(Ue);const At=new J0(wt),je=new eo(nt.scene),Ie=new oo(nt.scene),it=new Se(61,1,.15,520),gt=new ls($),N=new no(new d0),Tt=new cs;let ue={},Dt=0,Te=0,fe=0,Pt=1,ie=0,t0=1;const Wt=wt.domElement;let oe=null,dt=!1,ut,mt=.58,qt=.28,Nt=6.25;function ke(){return dt=!dt,ut||(ut=new Q0(nt,$)),ut.root.visible=!1,ut.next=0,gt.nextMirror=0,gt.turn=0,le(),xt=0,mt=.58,dt}Wt.onwheel=i=>{(at.playing||at.photo)&&dt&&(Nt=C(Nt+i.deltaY*.007,4.4,9))};let lt=null,xt=0,qe=0;Wt.onpointerdown=i=>{!at.playing&&!at.photo||lt||(Wt.setPointerCapture(i.pointerId),lt={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:mt,elevation:qt,pan:xt})};Wt.onpointermove=i=>{if(lt?.id===i.pointerId&&dt){mt=lt.orbit+(i.clientX-lt.x)*6/innerWidth,qt=C(lt.elevation+(i.clientY-lt.y)*2/innerHeight,.034,1.27);return}lt?.id===i.pointerId&&(qe=C(lt.pan+(i.clientX-lt.x)*1.45/innerWidth,-.69,.67))};function le(){lt=null,qe=0}Wt.onlostpointercapture=le;function Pe(){it.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;t0=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Pt]/i),[.83,1.15,1.6,2][Pt]),wt.setPixelRatio(t0),wt.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(at.playing||at.photo)&&Pe()});function e0(i){ut&&(ut.next=0),B0($,N.road,i),$.beams.value=+(i!==0),nt.shadowFrom=1/0,gt.turn=0,gt.nextMirror=0}function o0(){le(),xt=0,Ie.reset(),At.reset(),je.reset(),N.reset(),Dt=0,ut&&(ut.next=0),fe=0,ie=0,ue={},gt.turn=0,gt.nextMirror=0,gt.lean=0}const at=fs({view:ke,photo(i){i?(oe={exterior:dt,orbit:mt,elevation:qt,distance:Nt},dt||ke(),Pe(),mt=.72,qt=.21,Nt=5.95):oe&&(oe.exterior||ke(),{orbit:mt,elevation:qt,distance:Nt}=oe,oe=null,le(),me(0))},capture(){me(0),Wt.toBlob(i=>{if(!i)return;const t=document.createElement("a");t.href=URL.createObjectURL(i),t.download="Horizon-"+N.road.id+"-"+Math.round(N.distance)+"m.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),15e3)})},wipe(){At.wipe()},recover(){Ie.reset(),N.recover(),je.reset(),ie=xt=gt.nextMirror=gt.lean=0},play(i,t){t&&(nt.clear(),N.road=new d0(i.route),o0()),(t||i.time!==$.tod.value)&&e0(i.time),Pe(),Ue.geometry.setDrawRange(0,Math.floor(N.road.profile.particles*[.32,.64,.86,1][Pt])),nt.update(N,Pt),Tt.play(),Tt.mix(i),Tt.volume(i.muted?0:i.volume/100),Te=performance.now()},pause(){le(),ue={},Tt.volume(0)},volume(i){Tt.volume(i)},lights(){return $.beams.value=($.beams.value+1)%3,$.beams.value},settings(i){N.assist=i.assist,Pt!==i.quality&&(nt.shadowFrom=1/0),Pt=$.quality.value=i.quality,Tt.mix(i)},key(i,t){ue[i]=t},time:e0,restart:o0});function me(i){const{x:t,s:e,yaw:o,road:s}=N,r=at.shake/100*(at.lens===2?1.23:1),c=r*((s.rough+.8*N.off)*C(N.speed/12)*(.004*Math.sin(2*e)+.007*Math.sin(.82*e))+N.bump*.024*Math.sin(58*Dt));it.position.set(t,s.y(e,t)+1.31+c+N.heave*.32*r,-e),ie=pt(ie,N.roll*1.35+.24*Math.atan2(N.v,Math.max(3,Math.abs(N.u))),5,i),xt=pt(xt,qe,lt?15:6,i),it.rotation.set(Math.atan(s.grade(e)*Math.cos(o)+s.bank(e)*Math.sin(o))-.136+(N.pitch+c*.33)*r,-o-ie*r-xt,N.roll*r+s.bank(e),"YXZ"),it.fov=at.fov+C((N.speed-14)/27)*6+C(1.38-it.aspect)*14,it.updateProjectionMatrix(),$.eye.value.copy(it.position),$.facing.value.set(Math.sin(o),-Math.cos(o)),$.grade.value=s.grade(e)*Math.cos(o)+s.bank(e)*Math.sin(o)+N.pitch,$.clockT.value=Dt,nt.update(N,Pt),nt.maps.update(i),Ie.update(N,Dt);const d=N.events;for(const u of d)u.type==="hit"&&Tt.impact(u);if(je.update(i,d),At.update(i,at,N,$,d),d.length=0,At.u.outside.value=Number(dt),dt){!at.photo&&N.speed>1&&!lt&&(mt=pt(mt,Math.round(mt/(2*Math.PI))*2*Math.PI,1.6,i)),ut.update(wt,nt,N,$,Dt,At.u.blade.value);const u=mt-o,h=ut.root.position,p=Nt*Math.cos(qt),f=h.x+Math.sin(u)*p,g=h.z+Math.cos(u)*p;it.position.set(f,Math.max(s.y(-g,f)+.38,h.y+.81+Math.sin(qt)*Nt),g),it.lookAt(h.x,h.y+.79,h.z),it.fov=C(40+Math.max(0,1.47-it.aspect)*47+N.speed*.32,40,100),it.updateProjectionMatrix()}At.u.pan.value=xt,$.chase.value=Number(dt),At.draw(wt,nt,it),$.chase.value=0,dt||gt.draw(wt,nt,it,N,$,i,Pt,r,xt),at.update(N,$.beams.value),i>0&&Tt.update(N,Dt)}function f0(i){if(at.playing){const t=C((i-Te)/1e3,0,.1);for(Te=i,fe+=t,Dt+=t;fe>=1/120;)N.step(1/120,ue),fe-=1/120;me(t)}at.photo&&me(0),requestAnimationFrame(f0)}requestAnimationFrame(f0);
