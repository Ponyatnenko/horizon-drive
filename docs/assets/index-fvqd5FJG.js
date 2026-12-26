import{B as Ae,V as I,a as Le,b as Ee,D as Vt,R as oo,c as mt,L as ut,d as so,e as Je,M as ze,S as $t,f as E,g as io,T as Re,C as gt,h as Wt,G as ce,W as ao,i as Ht,j as no,k as Ge,l as ht,P as ve,m as Be,n as ro,o as ot,p as Pe,q as lo,r as co,F as Ye,s as Ke,H as Tt,U as Ct,t as vt,u as ho,v as Xt,w as fo,N as po,A as Zt,x as mo,Q as Yt,y as uo,E as go,z as vo,I as Kt,J as dt,K as xo,O as bo,X as Rt,Y as wo,Z as Pt,_ as Ze,$ as yo,a0 as Mo,a1 as _o}from"./three-MPt2qrQx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Ue=new I;function J(i,e,t,o,s,a){const r=2*Math.PI*s/4,c=Math.max(a-2*s,0),f=Math.PI/4;Ue.copy(e),Ue[o]=0,Ue.normalize();const h=.5*r/(r+c),p=1-Ue.angleTo(i)/f;return Math.sign(Ue[t])===1?p*h:c/(r+c)+h+h*(1-p)}class Oe extends Ae{constructor(e=1,t=1,o=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(e/2,t/2,o/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:s,radius:a},r===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const f=new I,h=new I,p=new I(e,t,o).divideScalar(2).subScalar(a),d=this.attributes.position.array,v=this.attributes.normal.array,l=this.attributes.uv.array,m=d.length/6,n=new I,x=.5/r;for(let u=0,z=0;u<d.length;u+=3,z+=2)switch(f.fromArray(d,u),h.copy(f),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),d[u+0]=p.x*Math.sign(f.x)+h.x*a,d[u+1]=p.y*Math.sign(f.y)+h.y*a,d[u+2]=p.z*Math.sign(f.z)+h.z*a,v[u+0]=h.x,v[u+1]=h.y,v[u+2]=h.z,Math.floor(u/m)){case 0:n.set(1,0,0),l[z+0]=J(n,h,"z","y",a,o),l[z+1]=1-J(n,h,"y","z",a,t);break;case 1:n.set(-1,0,0),l[z+0]=1-J(n,h,"z","y",a,o),l[z+1]=1-J(n,h,"y","z",a,t);break;case 2:n.set(0,1,0),l[z+0]=1-J(n,h,"x","z",a,e),l[z+1]=J(n,h,"z","x",a,o);break;case 3:n.set(0,-1,0),l[z+0]=1-J(n,h,"x","z",a,e),l[z+1]=1-J(n,h,"z","x",a,o);break;case 4:n.set(0,0,1),l[z+0]=1-J(n,h,"x","y",a,e),l[z+1]=1-J(n,h,"y","x",a,t);break;case 5:n.set(0,0,-1),l[z+0]=J(n,h,"x","y",a,e),l[z+1]=1-J(n,h,"y","x",a,t);break}}static fromJSON(e){return new Oe(e.width,e.height,e.depth,e.segments,e.radius)}}function Qt(i,e=!1){const t=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},c=i[0].morphTargetsRelative,f=new Le;let h=0;for(let p=0;p<i.length;++p){const d=i[p];let v=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in d.attributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;a[l]===void 0&&(a[l]=[]),a[l].push(d.attributes[l]),v++}if(v!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(c!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in d.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(d.morphAttributes[l])}if(e){let l;if(t)l=d.index.count;else if(d.attributes.position!==void 0)l=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;f.addGroup(h,l,p),h+=l}}if(t){let p=0;const d=[];for(let v=0;v<i.length;++v){const l=i[v].index;for(let m=0;m<l.count;++m)d.push(l.getX(m)+p);p+=i[v].attributes.position.count}f.setIndex(d)}for(const p in a){const d=At(a[p]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;f.setAttribute(p,d)}for(const p in r){const d=r[p][0].length;if(d===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[p]=[];for(let v=0;v<d;++v){const l=[];for(let n=0;n<r[p].length;++n)l.push(r[p][n][v]);const m=At(l);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;f.morphAttributes[p].push(m)}}return f}function At(i){let e,t,o,s=-1,a=0;for(let h=0;h<i.length;++h){const p=i[h];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=p.normalized),o!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*t}const r=new e(a),c=new Ee(r,t,o);let f=0;for(let h=0;h<i.length;++h){const p=i[h];if(p.isInterleavedBufferAttribute){const d=f/t;for(let v=0,l=p.count;v<l;v++)for(let m=0;m<t;m++){const n=p.getComponent(v,m);c.setComponent(v+d,m,n)}}else r.set(p.array,f);f+=p.count*t}return s!==void 0&&(c.gpuType=s),c}const C=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ko=(i,e,t)=>i+(e-i)*t,oe=(i,e,t,o)=>ko(i,e,1-Math.exp(-t*o)),we=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:q,cos:fe,abs:xe}=Math,zo=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,e,t,o,s,a,r,c,f,h,p])=>({grip:i,width:e,rough:t,scale:o,particles:s,count:a,height:r,range:c,crown:f,fog:h,sunset:p}));class Jt{constructor(e=0){this.id=e,this.profile=zo[e];const{grip:t,width:o,rough:s,scale:a}=this.profile;Object.assign(this,{grip:t,width:o,rough:s,scale:a}),this.obstacles=new Map}defect(e,t){if(this.id===0)return C((xe(e)-10)*.33)*C((q(e*.039+q(e*.097)+t*.22)+.32*fe(e*.27-t*.5)-1.02)*3);const o=Math.floor((e+10)/20),s=q(o*57.74+this.id*83.9),a=(e-o*20-s*5)/(1.03+.64*fe(o*13)),r=(t-2.55*q(o*3.54+this.id)-.18*a)/(.61+.24*s);return C(1-a*a-r*r)*(.58+.4*q(o*17.13))}ice(e,t){return this.id===0?C((xe(e)-10)*.33)*C((q(e*.096+q(.27*e)*.28)-.72+.16*fe(1.7*t+e*.7))*4):0}water(e,t){const o=C((q(.43*e+1.6*t+.57*q(e*.15))+fe(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,o){const s=t-this.x(e),a=xe(s)-this.width,r=C((a+.36)*1.25),c=this.ice(e,s)*(1-r),f=this.water(e,s),h=this.id===0?Math.max(this.defect(e,s)*.12,C((a+.17)*.86)*(.8+.18*q(e*.2))):r*.21+f*.14;o.height=this.y(e,t),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],c>.5&&(o.material="ice"),f>.3&&(o.material="water"),r>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*r-.47*c-.31*f),Object.assign(o,{depth:h,water:f,loose:r,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*fe(t*.019)+6.5*fe(t*.036+this.id)+32*q(t*.008+this.id)+2.4*q(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*fe(e*.014+this.id)+.72*q(e*.037)+1.2*fe(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*q(e*.033+this.id)}y(e,t){const o=t-this.x(e),s=xe(o),a=Math.max(0,s-this.width);let r=this.height(e)+this.bank(e)*C(o,-6,6);if(!a){const p=xe(xe(xe(o+.12*q(e*.19))-this.width*.47)-.78),d=Math.exp(-p*p*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),v=this.id===0?.089*this.defect(e,o):0,l=this.id===0?0:this.defect(e,o)*(this.id===3?.021:.051);return r+C((this.width-s)*2)*(this.rough*.009*(q(1.7*e+o)+q(.78*e-o))-.052*this.water(e,o)-d+v-l)}if(this.id===3&&o<0)return r-Math.max(0,a-1)*1.5;const c=q(e*.46+s)*.13+q(.11*e-s*.63)*.28+q(.026*e+s*.31)*.46,f=this.id===3?.6:this.id===2?.012:.13,h=this.id===0?.68+.21*q(.2*e):.06;return r+C(a*.9)*(c*(this.id===2?.34:1)+h)+Math.max(0,a-3)*f*(1+q(e*.05+o*.1)*.44)}}const So=i=>new I(...i.match(/../g).map(e=>parseInt(e,16)/255)),To=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function Co(){const i=we(5482),e=new Vt(Uint8Array.from({length:256*256},()=>i()*255),256,256,oo);e.wrapS=e.wrapT=mt,e.generateMipmaps=!0,e.magFilter=ut,e.minFilter=so,e.needsUpdate=!0;const t={};for(const[o,s]of Object.entries({shade:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new I(0,-1e3,0)),lampWarmth:0,sun:new I,eye:new I,facing:new Je,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Je}))t[o]={value:s};return t}function Ro(i,e,t){const o=e.id,[s,a,r,c]=To[o][t].split(" ").map(So),f=[.77,e.profile.sunset,-.31][t];i.sun.value.set(f,[.69,.105,.32][t],-1).normalize(),i.zenith.value=s,i.mist.value=a,i.ambient.value=r,i.sunlight.value=c,i.density.value=e.profile.fog*[.78,1,1.21][t],i.region.value=o,i.tod.value=t,i.halfWidth.value=e.width}const O=`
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
`;function Po(i,e){const t=new ze(new $t(440,32,20),new E({uniforms:{...i,horizon:{value:new Re().load(e)}},side:io,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:O+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function Ve(i,e,t){const o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);const s=new gt(o);return s.colorSpace=Wt,s.anisotropy=4,s}function Dt(i=!1){return Ve(512,256,(e,t,o)=>{const s=we(8559),{sin:a}=Math,r=e.createImageData(t,o);for(let c=0;c<t*o;c++){const f=c%t,h=c/t|0,p=h+5*a(f*.023+h*.07)+3*a(f*.02)+4*a(.034*h),d=i?75+8*a(p)+11*a(p*.58)+17*a(p*.124)+s()*13:22+s()**3*16;r.data.set(i?[d*1.35,d*.69,d*.32,255]:[d,d*1.03,d*1.11,255],c*4)}if(e.putImageData(r,0,0),i){const c=e.createLinearGradient(0,0,0,o);c.addColorStop(0,"#0009"),c.addColorStop(.2,"#fff2"),c.addColorStop(.63,"#0001"),c.addColorStop(1,"#000a"),e.fillStyle=c,e.fillRect(0,0,t,o)}})}function Ao(i){return Ve(512,512,(e,t,o)=>{e.translate(256,256);const s=(c,f)=>{e.fillStyle=f,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill()},a=(c,f,h,p,d="#ffedcd")=>{e.font="500 "+p+"px Arial",e.fillStyle=d,e.textAlign="center",e.textBaseline="middle",e.fillText(c,f,h)};s(255,"#3b3d42"),s(248,"#080909");const r=e.createLinearGradient(0,-242,0,242);if(r.addColorStop(0,"#0c0b0a"),r.addColorStop(.52,"#242325"),r.addColorStop(1,"#141315"),s(238,r),i<2){const c=i?35:48;for(let f=0;f<=c;f++){const h=-2.29+4.58*f/c,p=f%(i?5:4)===0;e.save(),e.rotate(h),e.fillStyle=i&&f>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,p?6:3,p?25:13),e.restore(),p&&a(i?f/5:f*5,Math.sin(h)*163,-Math.cos(h)*163,31)}if(a(i?"1/min × 1000":"km/h",0,62,20),i){e.save(),e.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let f=0;f<12;f++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}else{for(let f=0;f<6;f++)e.fillStyle="#070808",e.fillRect(-74+f*25,-88,23,36),a("128904"[f],-63+f*25,-69,25);a("0 0 0 0",0,122,22)}}else{for(let c=0;c<3;c++){const f=c*2.094;e.save(),e.rotate(f),e.translate(0,-80);for(let h=-5;h<=5;h++)e.save(),e.rotate(h*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,h%5?3:6,h%5?9:22),e.restore();e.rotate([.48,.78,-.15][c]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),e.restore()}a("E    1/2    F",0,-161,22),a("°C",-81,14,24),a("OIL",91,13,22)}})}const Do=(...i)=>new I(...i),Lo=Math.PI*2;function Ie(i){const e=i.flat(2),t=[],o=i[0].length;for(let a=1;a<i.length;a++)for(let r=1;r<o;r++){const c=a*o+r;t.push(c-o-1,c-1,c,c-o-1,c,c-o)}const s=new Le;return s.setAttribute("position",new Ye(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function Lt(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry;o.deleteAttribute("uv"),o.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o),i.remove(t)}for(const[t,o]of e){const s=Qt(o);i.add(new ze(s,t)),o.forEach(a=>a.dispose())}}class jo{constructor(e,t){this.root=new ce,this.root.visible=!1,e.scene.add(this.root);const o=this.body=new ce;this.root.add(o),this.capture=new ao(256,{generateMipmaps:!0,minFilter:Ht}),this.probe=new no(.18,520,this.capture),this.next=0;const s=(y,g=.04,w=0)=>new E({uniforms:{...t,paint:{value:new Pe(y).convertLinearToSRGB()},shine:{value:w},gloss:{value:g},surround:{value:this.capture.texture}},side:ot,vertexShader:`varying vec3 P,N;
    void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:O+`
    uniform samplerCube surround;
    uniform vec3 paint;
    uniform float gloss,shine;
    varying vec3 P,N;
    void main(){
      vec3 norm=normalize(N),V=normalize(cameraPosition-P);
      if(dot(norm,V)<0.)norm=-norm;
      vec3 R=reflect(-V,norm);
      float f=pow(1.-sat(dot(V,norm)),4.);
      vec3 env=textureCube(surround,R).rgb;
      float spec=pow(sat(dot(R,sun)),190.);
      vec3 light=ambient*(.48+.36*norm.y)+sunlight*sat(dot(norm,sun))*.57;
      vec3 local=vec3(0.);
      if(tod!=0.)for(int i=0;i<5;i++){
        vec3 d=street[i]-P;
        local+=vec3(1.,.54,.21)*exp(-.012*dot(d,d))*(.56+pow(sat(dot(R,normalize(d))),67.)*4.);
      }
      vec3 c=paint*(light+local)+paint*shine;
      float fluting=.78+.22*cos(P.y*294.);
      if(paint.r>paint.g*2.6)c*=fluting;
      if(shine>.6 && paint.b>.55)c+=vec3(.28,.21,.14)*fluting;
      c+=gloss*(env*(.72+f*.92)+spec*sunlight+local*.37);
      float transmission=abs(gloss-.73)<.002?(.61+.32*f):1.;
      gl_FragColor=vec4(c,transmission);
    }`}),a=s(2372161,.49),r=s(462613,.73),c=s(461067,.055),f=s(7501950,.93),h=s(3356989,.17),p=s(1513241,.014),d=s(16352539,.15,.22),v=s(14278874,.31,.06),l=this.red=s(15078153,.16,.37),m=this.head=s(16769707,.29),n=this.reverse=s(12101007,.21),x=(y,g,w=[0,0,0],M=o)=>{const b=new ze(y,g);return b.position.set(...w),M.add(b),b},u=(y,g,w,M,b,_,S,T=0,P)=>x(T?new Oe(M,b,_,3,T):new Ae(M,b,_),S,[y,g,w],P);function z(y,g,w){const M=y.map(b=>Do(...b));x(new lo(new co(M),Math.max(8,M.length*3),g,7,!1),w)}const R=[],L=[],A=[];for(let y=0;y<=184;y++){const g=-2.31+y*4.62/184,w=Math.abs(g)/2.31,M=.897-.052*w**6-.064*w**42,b=.918+.032*g-.045*w**7,_=Math.min(Math.abs(g-1.51),Math.abs(g+1.29)),S=.214+.488*Math.sqrt(Math.max(0,1-(_/.397)**4)),T=.019*Math.max(0,1-_**2/.275),P=[[M-.048,S,g],[M-.018,S+.011,g],[M+T,Math.max(.54,S+.026),g],[M+T,.759+.01*g,g],[M-.006,b-.094,g],[M-.028,b-.043,g],[M-.079,b-.02,g],[M-.173,b-.016,g],[M-.198,b-.009,g],[.34,b,g]];R.push([...P,[0,b+.004,g],...P.slice().reverse().map(([U,V,X])=>[-U,V,X])]),y%4===0&&(L.push([M-.023,b-.044,g]),A.push([M+T,.744+.01*g,g]))}x(Ie(R),a),u(0,.46,0,1.245,.54,4.51,c,.06),u(0,.592,-2.27,1.58,.39,.101,a,.05),u(0,.647,2.26,1.615,.52,.116,a,.046),r.transparent=!0,r.depthWrite=!1,r.forceSinglePass=!0;const B=s(4798772,.045);u(0,.92,.23,1.535,.069,2.13,c,.03),u(0,.971,-.696,1.411,.104,.408,h,.046),u(0,.991,1.135,1.384,.147,.405,B,.056);for(const y of[-1,1])u(y*.394,1.026,.319,.538,.327,.15,B,.063).rotation.x=.16,u(y*.394,1.222,.372,.341,.17,.139,B,.056),u(y*.394,1.113,1.18,.321,.139,.143,B,.047);x(new Ge(.164,.017,12,48),c,[-.378,.964,-.42]).rotation.x=-.34,u(-.378,.974,-.431,.301,.073,.081,c,.021),u(0,1.29,-.437,.252,.079,.036,c,.012);const Y=[[-1.045,.9,.82],[-.98,.95,.821],[-.41,1.345,.706],[-.32,1.39,.687],[-.19,1.411,.682],[.78,1.415,.684],[.91,1.39,.695],[1.02,1.345,.71],[1.62,.985,.816],[1.69,.926,.822]].map(([y,g,w])=>Array.from({length:25},(M,b)=>{const _=b/12-1;return[w*_,g+.031*(1-_*_),y+(y<0?1:-1)*.052*_*_]}));x(Ie(Y),r),x(Ie(Y.slice(2,8).map(y=>y.map(([g,w,M])=>[g,w+.012,M]))),a);for(let y=0;y<10;y++){const g=(y+.6)/10,w=Y[7].map((M,b)=>M.map((_,S)=>_+(Y[8][b][S]-_)*g+(S===1?.005:0)));z(w,.002,h)}this.wheels=[];for(const y of[-1,1]){const g=b=>b.map(([_,S,T])=>[y*_,S,T]);z(g(L),.007,f),z(g(A),.006,c);const w=Y.map(b=>b[24]),M=w.map(([,b,_])=>[.818,.895+.024*_,_]);x(Ie(w.map((b,_)=>g([b,M[_]]))),r),z(g(w),.023,a),z(g(w.map(([b,_,S])=>[b+.015,_-.009,S])),.009,f),z(g(M),.021,c),z(g(M.map(([b,_,S])=>[b+.027,_,S])),.01,f);for(const[b,_]of[[.242,.094],[1.16,.031]]){const S=b>1?.295:.489;u(y*(b>1?.786:.757),.91+S*.5,b,.048,S+.02,_,c,.011).rotation.z=.26*y}x(Ie([g([[.824,.946,1.17],[.741,1.306,1.1]]),g([[.825,.946,1.664],[.816,.986,1.61]])]),a);for(const b of[-.84,.24,1.09])z(g([[.846,.88+.025*b,b],[.9,.75,b],[.899,.49,b-.015],[.879,.245,b-.04]]),.006,c);for(const b of[.066,.93])u(.904*y,.757,b,.034,.052,.183,c,.015),u(.925*y,.765,b,.017,.018,.154,f,.008);for(const[b,_]of[[-2.01,.55],[.1,1.97],[2.085,.29]])u(.887*y,.404,b,.037,.291,_,h,.018),u(.907*y,.551,b,.015,.022,_,f,.006),u(.907*y,.504,b,.016,.045,_,c,.007);u(.914*y,.96,-.733,.25,.057,.12,c,.026),u(1.012*y,1.011,-.73,.193,.116,.141,a,.046),u(1.014*y,1.011,-.658,.162,.086,.012,f,.006);for(const b of[-1.29,1.51]){const _=new ce;this.root.add(_),_.position.set(y*.78,.321,b);const S=new ce;_.add(S),this.wheels.push({pivot:_,rim:S,z:b,side:y,index:(b>0?2:0)+(y>0?1:0)});const T=(P,U,V,X)=>{x(new Be(P,P,U,56),X,[y*V,0,0],S).rotation.z=Math.PI/2};T(.323,.19,0,p),T(.293,.216,0,p),T(.215,.222,0,f),T(.191,.224,0,c),T(.122,.234,0,f),T(.066,.239,0,h),T(.042,.245,0,f);for(const[P,U,V]of[[.297,.025,p],[.208,.008,f],[.184,.009,f],[.121,.005,h]])x(new Ge(P,U,9,54),V,[y*(P>.28?.082:.114),0,0],S).rotation.y=Math.PI/2;for(let P=0;P<15;P++){const U=P*Lo/15;u(.113*y,.151*Math.cos(U),.151*Math.sin(U),.013,.078,.034,f,.004,S).rotation.x=U,P%3===0&&u(.122*y,.079*Math.cos(U),.079*Math.sin(U),.011,.016,.016,h,.004,S)}Lt(S)}u(.581*y,.641,-2.318,.49,.211,.065,f,.022),u(.553*y,.644,-2.355,.399,.173,.021,m,.009),u(.789*y,.64,-2.343,.077,.164,.044,d,.012);for(let b=0;b<17;b++)u((.37+b*.022)*y,.645,-2.368,.003,.163,.003,v);u(.591*y,.68,2.32,.492,.227,.077,c,.023);for(let b=0;b<5;b++)u(.583*y,.6+b*.041,2.361,.452,.036,.022,b===4?d:l,.009);u(.414*y,.724,2.374,.105,.028,.009,n,.004),u(.832*y,.682,2.233,.044,.179,.201,c,.018)}for(const y of[-1,1])for(let g=0;g<5;g++)z([[y*.8,.6+g*.041,2.365],[y*.827,.6+g*.041,2.358],[y*.851,.6+g*.041,2.319]],.016,g===4?d:l);for(const y of[-1,1])u(0,.37,y*2.265,1.784,.254,.29,h,.077),u(0,.428,y*2.284,1.797,.094,.287,c,.042),u(0,.488,y*2.276,1.781,.022,.281,f,.01),u(0,.38,y*2.434,.509,.126,.016,c,.006);for(const y of[-1,1]){u(y*.574,.324,-2.415,.268,.069,.02,c,.009),u(y*.574,.324,-2.428,.241,.048,.012,v,.006),u(y*.82,.67,2.282,.047,.202,.126,c,.021);for(let g=0;g<5;g++)u(y*.852,.6+g*.041,2.248,.014,.034,.168,g===4?d:l,.005);u(y*.697,.411,2.438,.12,.034,.011,l,.005)}u(0,.654,-2.335,.684,.336,.094,f,.039),u(0,.656,-2.387,.623,.282,.017,c,.008);for(let y=0;y<8;y++)u(0,.534+y*.034,-2.398,.606,.009,.008,f);u(0,.654,-2.404,.017,.274,.011,f),u(0,.686,2.334,.65,.205,.051,h,.018),u(0,.807,2.345,.668,.022,.036,f,.01);const K=Ve(512,112,y=>{y.fillStyle="#e5e1d5",y.fillRect(0,0,512,112),y.font="bold 72px Arial",y.fillStyle="#1b2631",y.textAlign="center",y.fillText("HORIZON",256,82)}),ee=new ht({map:K});for(const y of[-1,1])x(new ve(.492,.109),ee,[0,y>0?.68:.38,y>0?2.365:-2.445]).rotation.y=y>0?0:Math.PI;x(new Be(.048,.044,.24,24),h,[-.61,.22,2.327]).rotation.x=Math.PI/2;for(const[y,g]of[[-2.318,.784],[2.325,.864]])z([[-.048,g,y],[-.016,g+.04,y],[.002,g+.011,y],[.017,g+.024,y],[.047,g,y]],.006,f);Lt(o);const Se=Ve(128,256,y=>{y.filter="blur(9px)",y.fillStyle="#000e",y.fillRect(17,18,94,220)});x(new ve(2.63,5.42),new ht({map:Se,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,o,s,a,r){const c=o.road,f=Math.cos(o.yaw),h=Math.sin(o.yaw);this.root.position.set(o.x,c.y(o.s,o.x),-o.s),this.root.rotation.set(c.grade(o.s)*f+c.bank(o.s)*h,-o.yaw,c.bank(o.s)*f-c.grade(o.s)*h,"YXZ"),this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:p,rim:d,z:v,index:l}of this.wheels)p.rotation.y=v<0?-o.angle:0,d.rotation.x-=r*o.wheels[l].spin/.323,p.position.y=.321+ro.clamp(o.wheels[l].travel||0,-.085,.085);this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,a>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=a+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}class Uo{constructor(e){const t=document.createElement("canvas");t.width=960,t.height=540,this.ctx=t.getContext("2d");const o=new gt(t);o.generateMipmaps=!1,o.minFilter=ut;const s=e.extensions.has("EXT_color_buffer_float");this.target=new Ke(1,1,{type:s?Tt:Ct}),this.hdr=s,this.scene=new vt,this.camera=new ho,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:o},frame:{value:this.target.texture},px:{value:new Je},exposure:{value:1},mode:{value:0},gain:{value:1},t:{value:0},quality:{value:1}},this.scene.add(new ze(new ve(2,2),new E({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}))),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.u.exposure.value=1}wipe(){this.wiping=!0}update(e,t,o,s,a){if(e===0)return;const r=this.ctx,c=o.road.id,f=t.glass/100,h=a.some(l=>l.type==="hit"||l.depth>.09&&l.wheel<2),p=[14,8,2,.75,73][c]+(h?170:0);let d=!1;if(c===4&&f)for(let l=this.drops.length-1;l>=0;l--){const m=this.drops[l];r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="#ffffffda",r.beginPath(),r.arc(m.x,m.y,m.r+1.5,0,7),r.fill(),r.restore(),m.y+=e*(m.r*8-o.speed*.44),m.x+=e*(Math.sin(m.y*.08)*4-o.v);const n=Math.atan2(338-m.y,487-m.x),x=Math.hypot(338-m.y,487-m.x);if(m.y>355||m.y<0||m.x<0||m.x>960||this.wiping&&Math.abs(n-this.angle-.1)<e*11&&x>74&&x<384){this.drops.splice(l,1);continue}for(let u=0;u<l;u++){const z=this.drops[u];if((m.x-z.x)**2+(m.y-z.y)**2<(m.r+z.r)**2){m.r=Math.min(7,Math.hypot(m.r,z.r)),this.drops.splice(u,1),l--;break}}r.fillStyle="#cceeff59",r.strokeStyle="#edfaff85",r.lineWidth=.8,r.beginPath(),r.ellipse(m.x,m.y,m.r,m.r*1.2,0,0,7),r.fill(),r.stroke(),d=!0}if(f)for(let l=Math.random();l<e*p;l++){const m=Math.random()*960,n=Math.random()*340,x=.65+Math.random()**3*(h?7:2.4);if(c===4&&!h&&x>1.8&&this.drops.length<62){this.drops.push({x:m,y:n,r:x});continue}r.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][c],h&&c===4&&(r.fillStyle="#522d1980"),r.beginPath(),r.ellipse(m,n,x,x*(c===4?1.6:.83),0,0,Math.PI*2),r.fill(),c===4&&(r.strokeStyle="#edfaff9a",r.lineWidth=.85,r.beginPath(),r.arc(m,n,x,.3,2.1),r.stroke()),d=!0}if(this.wiping){this.phase=Math.min(1,this.phase+e*1.14);const l=Math.sin(Math.PI*this.phase)*2.91;r.save(),r.translate(487,338),r.globalCompositeOperation="destination-out",r.lineWidth=309,r.strokeStyle="#fffffffa",r.beginPath(),r.arc(0,0,229,Math.PI+.09+Math.min(l,this.angle),Math.PI+.11+Math.max(l,this.angle)),r.stroke(),r.restore(),this.angle=l,this.phase>=1&&(this.wiping=!1,this.phase=0),d=!0}d&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=C(o.speed/38),this.u.gain.value=f,this.u.mode.value=t.lens,this.u.quality.value=t.quality,this.u.t.value=s.clockT.value;const v=s.tod.value!==0?.085*s.lampWarmth.value:0;this.u.exposure.value=oe(this.u.exposure.value,C([.98,1.08,1.21][s.tod.value]-v+s.shade.value*.07,.8,1.35),1.7,e)}draw(e,t,o){e.getDrawingBufferSize(this.u.px.value);const{x:s,y:a}=this.u.px.value,r=this.hdr&&this.u.quality.value>=2?Tt:Ct;this.target.texture.type!==r&&(this.target.dispose(),this.target.texture.type=r),this.target.setSize(s,a),this.u.px.value.set(1/s,1/a),e.setRenderTarget(this.target),e.render(t.scene,o),e.setRenderTarget(null),e.render(this.scene,this.camera)}}const Io={powder:13229307,snow:12834026,ice:11123656,water:9873586,ash:5391422,gravel:12297610};class qo{constructor(e){const t=this.geo=new Le;for(const s of["position","color"])t.setAttribute(s,new Ee(new Float32Array(384*3),3));const o=new Xt(t,new E({vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=sqrt(color);}`,fragmentShader:`varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`}));o.frustumCulled=!1,e.add(o),this.reset()}reset(){this.items=[],this.index=0,this.geo.setDrawRange(0,0)}update(e,t){for(const o of t){const s=o.type==="hit"?25:1+Math.min(14,Math.floor((o.depth+.07)*o.speed));for(let a=0;a<s;a++){const r=this.index++%384,c=Math.min(8,o.speed*.28)*Math.random();this.items[r]={x:o.x,y:o.y+.09,s:o.s,vx:o.nx*c,vs:o.ns*c,vy:1+c*.79,life:.63},this.geo.attributes.color.setXYZ(r,...new Pe(Io[o.material]||8544322).toArray())}}this.items.forEach((o,s)=>{o.life-=e,o.x+=o.vx*e,o.s+=o.vs*e,o.vy-=12*e,o.y+=o.vy*e,this.geo.attributes.position.setXYZ(s,o.x,o.life>0?o.y:-999,-o.s)});for(const o of Object.values(this.geo.attributes))o.needsUpdate=!0;this.geo.setDrawRange(0,this.items.length)}}class Fo{constructor(e){this.count=260;const t=new Le;this.points=new Ee(new Float32Array(this.count*36),3),this.points.setUsage(fo),t.setAttribute("position",this.points),this.params=new Ee(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new ze(t,new E({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.058,.052,.049,fade*alpha);
        }`,transparent:!0,side:ot,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:o,s,yaw:a,road:r}=e,c=Math.cos(a),f=Math.sin(a),h=r.id===0||r.id===2||r.id===4||e.off>.15,p=C(e.slide+Math.abs(e.v)*.25);if(!h&&p<.38){this.previous=null;return}const d=[];for(const v of[-.89,-.67,.67,.89]){const l=o+c*v-f*1.38,m=s-f*v-c*1.38;d.push([l,r.y(m,l)+.012,-m])}if(this.previous){let v=this.index*12;for(const l of[0,2])for(const[m,n]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const x=(m?d:this.previous)[n+l];this.params.setXYZ(v,n,m?e.distance:this.previousDistance,t),this.points.setXYZ(v++,...x)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=d}}function No(i){const e=Math.cos(i.yaw),t=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const a=i.road.obstacles.get(s);if(a){for(const r of a)if(!(Math.abs(r.s-i.s)>3+r.radius||Math.abs(r.x-i.x)>3+r.radius))for(const c of[1.32,-1.32,0]){const f=i.x+c*t-r.x,h=i.s+c*e-r.s,p=Math.hypot(f,h)||.001,d=.94+r.radius-p;if(d<=0)continue;const v=f/p,l=h/p,m=v*t+l*e,n=v*e-l*t;i.x+=v*d,i.s+=l*d;const x=-(i.u*m+(i.v+i.omega*c)*n);if(x<=0)continue;const u=x*(r.material==="post"?1.02:1.16)/(1+(c*n)**2/i.inertia);i.u+=u*m,i.v+=u*n,i.omega=C(i.omega+u*c*n/i.inertia,-4,4),x>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=C(x*.105),i.rollRate+=n*i.bump,i.pitchRate+=m*i.bump,i.emit({type:"hit",x:r.x,s:r.s,y:i.road.y(r.s,r.x),material:r.material,speed:x,nx:v,ns:l,wheel:null}))}}}}const{abs:pe,sign:G,cos:jt,sin:nt,atan2:Ut,tanh:Eo}=Math,Go=[490,300,208,157,122];class Bo{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:[1.29,-1.51].flatMap(e=>[-.77,.77].map(t=>({a:e,b:t,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const o=this.road,s=pe(this.u),a=t.Space,r=t.KeyA||t.ArrowLeft,c=t.KeyD||t.ArrowRight,f=t.KeyW||t.ArrowUp,h=t.KeyS||t.ArrowDown,p=+!!c-+!!r;h&&!f&&this.u<.18&&(this.reverse=!0),f&&this.u>-.18&&(this.reverse=!1);const d=(this.reverse?f:h)||f&&h,v=(this.reverse?h:f)&&!d;this.braking=d||a?1:0,this.throttle=oe(this.throttle,v?1:0,10,e),this.steer=oe(this.steer,p,p?5.8:9,e),this.angle=this.steer*(.46/(1+.012*s*s)+.047),this.slide=oe(this.slide,a?1:0,a?15:2.95,e);const l=jt(this.yaw),m=nt(this.yaw);let n=0,x=0,u=0,z=0,R=0,L=0,A=0,B=0,j=0;const Y=o.height(this.s);this.shift=Math.max(0,this.shift-e);const K=(this.reverse?-3.5:6.1/(1+.032*s))*this.throttle*(1-.82*nt(Math.PI*this.shift/.26));for(const[g,w]of this.wheels.entries()){const{a:M,b}=w,_=M>0;o.contact(this.s+M*l-b*m,this.x+M*m+b*l,w);const S=C(w.height-Y-(M*l-b*m)*o.grade(this.s),-.18,.23),T=w.initial?(S-w.travel)/e:0;w.travel=S,w.compression=S-this.heave-this.pitch*M+this.roll*b,A+=S*.25,B+=S*G(b)*.25,j+=S*G(M)*.25;const P=(_?-.5:.5)*this.ax*.51/2.8-G(b)*this.ay*.51/3.08;w.load=this.mass*C((_?2.645:2.26)+P+C(7*w.compression+T*.39,-.68,.68),.35,5);const U=w.mu*w.load/this.mass,V=_?this.angle:0,X=jt(V),re=nt(V),je=this.u-this.omega*b,Q=this.v+this.omega*M,de=je*X+Q*re,Te=Q*X-je*re,We=_?0:K*.5,He=(d?_?3.5:2.4:0)+(!_&&a?6:0);w.initial||(w.spin=de,w.initial=!0),w.spin+=We*e*51,w.spin=G(w.spin)*Math.max(0,pe(w.spin)-He*e*51);const st=w.spin-de;w.slip=Ut(Te,Math.max(3,pe(de)));const Mt=_?0:this.slide,it=-U*Eo(13*w.slip/w.mu)*(1-.86*Mt),to=st/(e*52),_t=Math.sqrt(Math.max(0,U**2-it**2*.91)),Xe=C(to,-_t,_t),kt=G(it)*Math.min(pe(it),Math.sqrt(Math.max(0,U**2-Xe**2)));w.spin=C(w.spin-Xe*e*51,-53,53),w.spin=de+C(w.spin-de,-(d||Mt>.1?55:5),5),_||(R+=pe(w.spin)*.5);const zt=Xe*X-kt*re,St=kt*X+Xe*re;n+=zt,x+=St,u+=M*St-b*zt,L+=w.loose*.25;const at=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(w.depth*(.66+.043*this.speed)+w.depth**2*(1.15+.022*this.speed**2));z+=at,u+=b*at*C(this.u,-1,1)-M*at*C(this.v,-1,1),w.depth>.45&&(w.lastDepth??w.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=C(w.depth*this.speed*.074),this.pitchRate-=this.bump*.45*G(M),this.rollRate-=this.bump*.65*G(b),this.emit({type:"hit",x:w.x,s:w.s,y:w.height,material:w.material,speed:this.speed*.53,nx:l*G(b),ns:-m*G(b),wheel:g}),this.hitCooldown=.22),w.lastDepth=w.depth,w.spray-=e,w.spray<=0&&this.speed>2&&(w.depth>.04||pe(Te)>1||a||o.id===0||o.id===2)&&(this.emit({type:"spray",material:w.material,x:w.x,s:w.s,y:w.height,speed:this.speed,nx:l*G(b)-m*G(this.u),ns:-m*G(b)-l*G(this.u),wheel:g,depth:w.depth,slip:pe(Te)}),w.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=L;const ee=o.grade(this.s),Se=.19+.0012*s**2+.33*(1-this.throttle)*C(s/4)+z;this.ax=n-9.81*ee*l*C(s)-G(this.u)*Math.min(s/e,Se),this.ay=x+9.81*ee*m*C(s),this.omega+=e*(u/this.inertia-.31*this.omega),this.assist&&!a&&(this.omega+=e*this.assist*(2.5*Ut(this.v,Math.max(s,3))*G(this.u)-.57*this.omega)),this.omega=C(this.omega,-4,4),this.u+=(n+this.omega*this.v-9.81*ee*l*C(s))*e,this.u=C(G(this.u)*Math.max(0,pe(this.u)-e*Se),-50,50),this.reverse&&v&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+z/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(m*this.u+l*this.v)*e,this.s+=(l*this.u-m*this.v)*e,this.distance+=this.speed*e,this.bump=oe(this.bump,0,6,e),No(this),this.rollRate+=e*(63*(C(.008*this.ay-B*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(C(.005*this.ax+j*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(A-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const y=Go[this.gear-1]*R;if(!this.shift&&!this.reverse){const g=this.gear+(y>5650&&this.gear<5?1:y<2190&&this.gear>1?-1:0);g!==this.gear&&(this.gear=g,this.shift=.26)}this.rpm=oe(this.rpm,C(y+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:o}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:o.x(e),yaw:Math.atan(o.slope(e))})}}const Oo=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,Vo=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,$o=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,Wo=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Ho=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,Xo=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,Zo=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,Yo=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,Ko=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,Qo=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,Jo=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,es=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,ts=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,os=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,ss=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,is=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,as=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,ns=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,rs=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,ls=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,cs=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,hs=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,ds=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,fs=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,ps=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,ms=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,us=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,gs=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,vs=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,xs=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,bs=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,ws=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,ys="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",Ms=Object.assign({"./art/0.webp":Oo,"./art/1.webp":Vo,"./art/2.webp":$o,"./art/3.webp":Wo,"./art/4.webp":Ho,"./art/asphalt_02-Diffuse.webp":Xo,"./art/asphalt_02-arm.webp":Zo,"./art/asphalt_02-nor_gl.webp":Yo,"./art/brown_mud_03-Diffuse.webp":Ko,"./art/brown_mud_03-arm.webp":Qo,"./art/brown_mud_03-nor_gl.webp":Jo,"./art/canopy.webp":es,"./art/clean_asphalt-Diffuse.webp":ts,"./art/clean_asphalt-arm.webp":os,"./art/clean_asphalt-nor_gl.webp":ss,"./art/forest_floor-Diffuse.webp":is,"./art/forest_floor-arm.webp":as,"./art/forest_floor-nor_gl.webp":ns,"./art/grass.webp":rs,"./art/house.webp":ls,"./art/jungle.webp":cs,"./art/leather_red_02-nor_gl.webp":hs,"./art/pine_bark-Diffuse.webp":ds,"./art/pine_bark-arm.webp":fs,"./art/pine_bark-nor_gl.webp":ps,"./art/routes.webp":ms,"./art/snow_02-Diffuse.webp":us,"./art/snow_02-arm.webp":gs,"./art/snow_02-nor_gl.webp":vs,"./art/snow_floor-Diffuse.webp":xs,"./art/snow_floor-arm.webp":bs,"./art/snow_floor-nor_gl.webp":ws}),ye=i=>Ms["./art/"+i+".webp"],_s=new Re;function Me(i,e=!1){const t=_s.load(ye(i));return t.colorSpace=e?Wt:po,t.wrapS=t.wrapT=mt,t.anisotropy=8,t}function It(i){return[Me(i+"-Diffuse",!0),Me(i+"-nor_gl"),Me(i+"-arm")]}class ks{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const a of new Set(this.maps))a.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],o=It(t),s=e===0?It("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((a,r)=>this.u[a].value=this.maps[r])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function zs(i){const e=new Re().load(ye("house"));e.anisotropy=4;const t=new E({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:ot,blending:Zt,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:O+`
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
    }`}),o=new E({uniforms:{...i,atlas:{value:e}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:O+`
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
    }`});return{hut:[new Ae,o],fire:[new ve,t],hay:[new mo(.5,.8,4,10),o],wheel:[new Ge(.435,.065,5,20),o]}}function Ss(i,e,t,o,s){for(let a=0;a<11;a++){const r=i+o()*48,c=e.x(r)+s*(8+o()*18),f=2.8+o()**2*8.5,h=e.y(r,c);t.fire.add(c,h+f*.39,-r,5+o()*9,f,1,16777215),t.glow.add(c,h+f*.36,-r,16,11,1,11675395)}}function Ts(i,e,t,o,s,a){for(let r=-5;r<=5;r++){const c=r*1.6;if(s.box.add(i,e+.34,t+c,.145,1.48,.142,6832937,0,.24*(a()-.5),.2*(a()-.5)),!(r===5||r===0))for(const f of[.34,.74])s.box.add(i-o*.05,e+f,t+c+.8,.104,.116,1.71,9858370,0,.1*(a()-.5))}}function Cs(i,e,t,o){for(let s=0;s<5;s++)o.box.add(i,e+s*.18,t,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,e+1.24,t+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,e+1.52,t,.23,.22,1.58,11635292),o.box.add(i,e+1.14,t,.03,.77,.03,2429960)}function Rs(i,e,t,o){o.box.add(i,e+.58,t,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let a=0;a<3;a++)o.box.add(i+s*(.66+a*.05),e+.77+a*.16,t,.09,.13,2.41,10710850);o.box.add(i+.38*s,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const a of[-.85,.85]){o.wheel.add(i+s*.85,e+.43,t+a,1,1,1,65280,1.57);for(let r=0;r<5;r++)o.box.add(i+s*.85,e+.43,t+a,.063,.87,.04,7952194,0,r*.63)}}}function Ps(i,e,t,o,s,a,r){const c=(h,p)=>{const d=e.x(p)+h*s;return[d,e.y(p,d),-p]},f=Math.abs(i/48+(s===1?0:3))%6;if(f<3){const h=i+19+o()*6,[p,d,v]=c(13,h),l=-Math.atan(e.slope(h)),m=6.9,n=7.2+f*.85;r(p,h,3.65,"wood");const[x,u,z]=c(6.35,h+4);t.trunk.add(x,u+1.16,z,.14,2.47,.14,5849640),t.box.add(x,u+2.4,z,.23,.41,.23,16760425),t.glow.add(x,u+2.4,z,5,5,1,16754517);for(let j=-6;j<=6;j++)r(e.x(h+j)+s*6.6,h+j,.1,"wood");t.hut.add(p,d+1.32,v,m,3.35,n,0,l),t.hut.add(p,d-.04,v,m+.14,.77,n+.14,65280,l);for(let j=0;j<11;j++)t.hut.add(p,d+3+j*.2,v,m*(1-j/11),.227,n,65280,l);for(const j of[-1,1])t.hut.add(p+j*1.91*Math.cos(l),d+3.99,v-j*1.91*Math.sin(l),4.67,.192,n+.94,16711680,l,0,-j*.555);t.box.add(p+1.2,d+5.1,v+.8,.66,1.76,.66,8938835),t.box.add(p+1.2,d+6,v+.8,.76,.16,.76,5848626),a.push([p,h,6,9]);const[R,L,A]=c(6.6,h);Ts(R,L,A,s,{box:{add:(j,Y,K,...ee)=>t.box.add(j+e.x(-K)-e.x(h),Y+e.height(-K)-e.height(h),K,...ee)}},o),Cs(...c(8.7,h-7.5),t),Rs(...c(7.7,h+10),t)}for(let h=0;h<4;h++){const p=i+o()*48,[d,v,l]=c(20+o()*16,p);t.hay.add(d,v+.74,l,3.55,1.87,3.4,255),t.box.add(d,v+2.33,l,.081,1.33,.081,5718823),a.push([d,p,3,4])}}function As(i,e,t){const o=s=>new I(e.x(s)-e.width-.31,e.height(s)-e.bank(s)*e.width+.67,-s);for(let s=i;s<i+48;s+=3){const a=o(s),r=o(s+3),c=r.clone().sub(a);t.box.add(a.x,a.y-.32,a.z,.116,.92,.116,8222583);for(const f of[0,.13])t.box.add(a.x+c.x*.5,a.y+c.y*.5+f,a.z-1.5,.093,.13,c.length()+.045,11183260,-Math.atan(c.x/3),Math.atan(c.y/3))}}function Ds(i,e,t,o,s){const a=i+24,r=e.x(a)+e.width+6,c=e.y(a,r),f=-a,h=e.id===3,p=e.id===1,d=h?6.8:4.7;o(r,a,d*.49,h?"rock":"wood"),s.push([r,a,4,d]);const v=h?15718062:p?4535855:9069883;if(t.box.add(r,c+.83,f,d,4.6,6.2,v),t.box.add(r,c+3.18,f,d+1,.29,7,h?15590875:4470057),!h)for(const l of[-1,1])t.box.add(r+l*1.35,c+3.79,f,3.14,.16,7.2,p?2367522:6444358,0,0,-l*.42),e.id===0&&t.box.add(r+l*1.35,c+3.95,f,3.22,.16,7.3,14805749,0,0,-l*.42);for(let l=-1;l<=1;l++)t.box.add(r-d/2-.05,c+1.85,f+l*1.82,.13,1.27,1.54,2432794),t.box.add(r-d/2-.13,c+1.85,f+l*1.82,.05,1.09,1.35,p?1381143:16761975),t.box.add(r-d/2-.18,c+1.85,f+l*1.82,.09,1.14,.07,3286046)}function Ls(i,e,t){const o=[],s=[],a=[],r=[],c=i.width,f=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(l=>c+l-.94),h=[...f.map(l=>-l).reverse(),...Array.from({length:25},(l,m)=>c*(m/12-1)),...f],p=h.length;for(let l=0;l<=t;l++){const m=e+l;for(const n of h){const x=i.x(m)+n,u=o.length/3;o.push(x,i.y(m,x),-m),s.push(n,m),a.push(i.water(m,n),i.ice(m,n),i.defect(m,n)),l&&n!==h[0]&&r.push(u-p-1,u-p,u,u-p-1,u,u-1)}}const d=new Le;d.setAttribute("position",new Ye(o,3)),d.setAttribute("uv",new Ye(s,2)),d.setAttribute("surfaceState",new Ye(a,3)),d.setIndex(r),d.computeVertexNormals();const v=d.attributes.normal;for(const l of[e,e+t])for(const[m,n]of h.entries()){const x=i.x(l)+n,u=i.y(l,x+.5)-i.y(l,x-.5),z=i.y(l+.5,x)-i.y(l-.5,x),R=Math.hypot(u,1,z);v.setXYZ((l-e)*p+m,-u/R,1/R,z/R)}return d}function js(){const e=new Uint8Array(1048576),t=(s,a)=>Math.sin((s*33+a*7)*Math.PI/256)*.3+Math.cos((a*71-s*13)*Math.PI/256)*.26+Math.sin((s*171-a*84)*Math.PI/256)*.18;for(let s=0;s<512*512;s++){const a=s%512,r=Math.floor(s/512),c=t(a,r);e.set([127+92*(t(a+1,r)-c),127+92*(t(a,r+1)-c),127+134*c,255*Math.abs(Math.sin(s*133.77))],s*4)}const o=new Vt(e,512,512);return o.wrapS=o.wrapT=mt,o.generateMipmaps=!0,o.minFilter=Ht,o.magFilter=ut,o.needsUpdate=!0,o}function Us(i){return new E({uniforms:{...i,grains:{value:js()}},side:ot,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:O+`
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
    }`})}function qt(i){const e=we(i),t=[],o=new I(0,1,0);function s(f,h,p,d,v=4){const l=h.clone().sub(f),m=f.clone().lerp(h,.5),n=new Be(d,p,l.length(),v,1,!0);n.applyQuaternion(new Yt().setFromUnitVectors(o,l.normalize())),n.translate(m.x,m.y,m.z),t.push(n)}let a=new I,r=.023;for(let f=0;f<10;f++){const h=a.clone().add(new I((e()-.5)*.009,.1,(e()-.5)*.01)),p=.014-.00125*f;s(a,h,r,p,10),r=p;for(let d=0;d<(f<2?1:4);d++){const v=a.clone().lerp(h,e()),l=e()*Math.PI*2,m=(.025+e()*.097)*(f<3?.38:1),n=new I(Math.cos(l),e()*.77-.38,Math.sin(l)).multiplyScalar(m),x=v.clone().add(n);if(s(v,x,.0036,85e-5),m>.065){const u=v.clone().lerp(x,.58);n.applyAxisAngle(o,.68).multiplyScalar(.48),n.y+=.011,s(u,u.clone().add(n),.0015,3e-4)}}a=h}const c=Qt(t);return t.forEach(f=>f.dispose()),c}const Ft=new vo,Nt=new Yt,Is=new I,qs=new I;class Fs{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,o,s,a,r,c,f=0,h=0,p=0){Nt.setFromEuler(new go(h,f,p,"YXZ")),Ft.compose(qs.set(e,t,o),Nt,Is.set(s,a,r)),this.items.push([Ft.clone(),new Pe(c).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new Kt(this.geo,this.mat,this.items.length);return this.items.forEach(([t,o],s)=>{e.setMatrixAt(s,t),e.setColorAt(s,o)}),e}}function Ns(i){const e=new Re().load(ye(4)),t=new E({uniforms:i,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:O+`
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
    uniform float clockT;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 delta=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      float phase=dot(center.xz,vec2(.49,.23));
      float wind=sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase);
      p.x+=wind*uv.y*uv.y*min(.089,.009*instanceMatrix[1].y)*step(.15,instanceColor.b);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,s=new E({uniforms:{...i,wood:{value:Me("pine_bark-Diffuse",!0)},bump:{value:Me("pine_bark-nor_gl")},arm:{value:Me("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:O+`
    uniform sampler2D wood,bump,arm;varying vec3 p,N;varying vec2 st;
    void main(){
      vec2 rg=texture2D(bump,st).rg-.5;
      vec3 normal=normalize(N+rg.x*vec3(N.z,0.,-N.x)+vec3(0.,rg.y,0.));
      vec2 mat=texture2D(arm,st).rg;
      vec3 tint=region==2.?vec3(1.8,2.,2.2):region==1.?vec3(.27,.22,.2):vec3(.86);
      vec3 c=sqrt(texture2D(wood,st).rgb*mat.r)*tint;
      c*=ambient*.62+illuminate(p)+sunlight*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),a=new E({uniforms:i,vertexShader:`
      varying vec3 p,base;varying vec2 st;
      void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        st=uv;
        base=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:O+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),r=new E({uniforms:{...i,plants:{value:new Re().load(ye("canopy"))}},vertexShader:o,fragmentShader:O+`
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
    }`}),c=new E({uniforms:{...i,atlas:{value:e}},vertexShader:o,fragmentShader:O+`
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
    }`}),f=new E({uniforms:{...i,atlas:{value:new Re().load(ye("grass"))}},vertexShader:o,fragmentShader:O+`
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
    }`}),h=new E({transparent:!0,blending:Zt,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:O+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),p=new Ae,d=new ve,v=new uo(.5,1),l=v.attributes.position;for(let u=0;u<l.count;u++){const z=l.getX(u),R=l.getY(u),L=l.getZ(u),A=1+.14*Math.cos(z*13+L*6)+.085*Math.sin(16*R-L*11);l.setXYZ(u,z*A,R*A,L*A)}const m=v.attributes.normal,n=new I,x=new I;for(let u=0;u<l.count;u++){n.fromBufferAttribute(l,u).normalize();const z=.14*Math.sin(n.x*6.5+n.z*3),R=.085*Math.cos(n.y*8-n.z*5.5);x.set(-6.5*z,8*R,-3*z-5.5*R),x.addScaledVector(n,-n.dot(x)),n.addScaledVector(x,-.53).normalize(),m.setXYZ(u,n.x,n.y,n.z)}return{snag:[qt(521),t],broken:[qt(4534),t],foliage:[d,f],post:[p,a],box:[p,t],tree:[d,c],canopy:[d,r],trunk:[new Be(.21,.5,1,9),s],rock:[v,t],glow:[d,h]}}function Es(i,e,t){const o=i+21,s=e.x(o)+5.4,a=e.y(o,s),r=-o;t.box.add(s,a+3.1,r,.123,7,.123,4470834),t.box.add(s-.72,a+6.53,r,1.6,.066,.085,4999494,0,0,-.17),t.box.add(s-1.39,a+6.58,r,.59,.15,.23,2366748),t.box.add(s-1.39,a+6.48,r,.47,.06,.2,16763761),t.glow.add(s-1.39,a+6.44,r,6,6,1,16749120),t.glow.add(s-1.39,a+6.45,r,1.35,1,1,16768656)}const me=48;class Gs{constructor(e){this.u=e,this.scene=new vt,this.scene.add(Po(e,ye("routes"))),this.silhouettes=new Map,this.maps=new ks(e),this.types={...Ns(e),...zs(e)},this.surface=Us(e),this.parts=new Map;const t=document.createElement("canvas");t.width=t.height=768,this.ctx=t.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new gt(t),this.shadowFrom=1/0}clear(){for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const o of t.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const o=e*me,s=we(e*37548271+13656+332*t.id),a=new ce;a.add(new ze(Ls(t,o,me),this.surface)),a.road=t;const r=[];t.obstacles.set(e,r);const c=(d,v,l,m)=>r.push({x:d,s:v,radius:l,material:m}),f=a.lamps=[];if(t.id===0)for(let d=Math.ceil((o-21)/32);d*32+21<o+me;d++){const v=(d%12+12)%12;v!==4&&v!==9&&v!==10&&f.push(21+d*32)}else t.id!==2&&e%4===0&&f.push(o+21);a.sources=[];for(const d of f){const v=t.x(d)+5.4;c(v,d,.11,"metal"),a.sources.push(new I(v-1.39,t.y(d,v)+6.44,-d))}const h={};for(const[d,v]of Object.entries(this.types))h[d]=new Fs(...v);const p=a.shadows=[];for(const d of f)Es(d-21,t,h);if(t.id!==2&&e%7===2&&Ds(o,t,h,c,p),t.id===3)for(let d=o;d<o+48;d+=.42)c(t.x(d)-t.width-.31,d,.065,"rail");t.id===3&&As(o,t,h);for(const d of[-1,1]){t.id===1&&Ss(o,t,h,s,d),t.id===2&&Ps(o,t,h,s,d,p,c);const v=t.profile.count;for(let l=0;l<v;l++){const m=o+s()*me;let n=1.86+s()**1.32*32;if(t.id===3&&d===-1){if(l>1)continue;n=1.25}t.id===2&&n<15&&Math.abs(e+(d===1?0:3))%6<3&&(n+=15),t.id===0&&(n+=1.38+(d<0&&e%11===5?18:0)),d>0&&e%7===2&&t.id!==2&&Math.abs(m-o-24)<10&&n<12&&(n+=12),t.id===4&&e%6===3&&(n+=8);const x=t.x(m)+d*(t.width+n),u=t.profile.height+s()*t.profile.range,z=t.id===1&&l%3===1,R=u*(z?.34:t.profile.crown)*(.74+s()*.45),L=t.y(m,x)-.22;c(x,m,u*.013,"wood");const A=.64+s()*.36;if(t.id===1&&n<10&&!z){const B=l%2?h.snag:h.broken,j=l%5===0?u*.46:u;B.add(x,L,-m,u,j,u,2235190,s()*6.28,0,(A-.81)*.44),p.push([x,m,j,.8]);continue}if(t.id===0&&n<13&&l%6===2){h.broken.add(x,L,-m,u*1.08,u*.76,u*1.08,14078922,s()*6,0,(A-.78)*.38),p.push([x,m,u*.76,.51]);continue}if(n<12&&t.id!==3&&h.trunk.add(x,L+u*.157,-m,u*.027,u*.36,u*.027,t.id===2?12826789:3680542),t.id===4&&l%7!==0){h.canopy.add(x,L+u*.48,-m,R,u,1,new Pe(A,1,l%2?.01:.12),s()<.5?0:Math.PI),p.push([x,m,u,R]);continue}h.tree.add(x,L+u/2,-m,R,u,1,new Pe(A,A*(t.id===2?.55+s()*.45:1),z?.05:A),s()>.5?0:Math.PI),p.push([x,m,u,R])}for(let l=0;l<(t.id===2?0:t.id===3?15:36);l++){const m=o+s()*me,n=t.x(m)+d*(t.width+1.23+s()**2*9),x=.3+s()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(x>1&&t.id!==0&&c(n,m,.41*x,"rock"),t.id===0){s();continue}h.rock.add(n,t.y(m,n)-.21,-m,x,x*(t.id===4?.68:.91),x*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],s()*3)}if(t.id===4||t.id===0){const l=we(8371*e+d*5363);for(let m=0;m<(t.id===4?81:17);m++){const n=o+48*l(),x=t.x(n)+d*(t.width+1.13+l()**2*7),u=t.id===4?.63+l()**2*3.8:1.05+l()**2*3.42,z=t.y(n,x)+u*(t.id===4?.36:.41);t.id===4?h.canopy.add(x,z,-n,u*(.54+l()*.33),u,1,new Pe(.26+l()*.54,1,m%4?.8:.31),l()<.5?0:Math.PI):h.tree.add(x,z,-n,u*.58,u,1,13359854,l()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const l=we((e*33+d)*735859),m=t.id===2;for(let n=0;n<(m?114:t.id===1?62:d>0?34:5);n++){const x=o+l()*me,u=m?l()**2*5+.42:t.id===1?.91+l()*6:d>0?l()**2*16+1.4:1.55,z=t.x(x)+d*(t.width+u),R=m?.29+l()*.49:t.id===1?.4+l()*.98:.84+l()*1.85,L=t.y(x,z)+R*(m?.27:.115);h.foliage.add(z,L,-x,R*(m?1.52:1.32),R,1,l()>.5?16772825:13548698,l()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&d===-1))for(let l=0;l<me;l+=12){const m=o+l,n=t.x(m)+d*(t.width+.37),x=t.y(m,n);c(n,m,.056,"post"),h.post.add(n,x+.25,-m,.133,1.32,.133,d===1?16733216:16769925,-Math.atan(t.slope(m)))}}for(const d of Object.values(h)){const v=d.mesh();v&&a.add(v)}this.scene.add(a),this.parts.set(e,a)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const o=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,a]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],r=document.createElement("canvas");r.width=94,r.height=188;const c=r.getContext("2d");return c.drawImage(o,s,0,a,o.height,0,0,94,188),c.globalCompositeOperation="source-in",c.fillStyle="#121a28b4",c.fillRect(0,0,94,188),this.silhouettes.set(e,r),r}shadows(e){const{ctx:t,u:o}=this,s=o.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const a=o.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=a||o.quality.value<2?e.s:1/0,o.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const r=-s.x/(s.y+.24),c=s.z/(s.y+.24);for(const f of this.parts.values())for(const[h,p,d,v]of f.shadows){if(Math.abs(p-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(h,p,v*.32,v*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(h,p),t.rotate(Math.atan2(c,r));const l=d*Math.hypot(r,c);if(a&&v>1.5&&d>6){t.rotate(Math.PI*.5),t.drawImage(a,-v*.54,-l,v*1.08,l),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(l*.59,0,l*.41,v*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,l*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const o=Math.floor(e.s/me),s=[4,6,8,9][t],a=Math.cos(e.yaw)<-.3?4:s,r=Math.cos(e.yaw)<.3?s:4;for(const v of this.parts.keys())(v<o-r||v>o+a)&&this.remove(v);for(let v=o-r;v<=o+a;v++)this.parts.has(v)||this.generate(v,e.road);const c=this.u.street.value;let f=0,h=0;for(let v=o-2;v<=o+2;v++)for(const l of this.parts.get(v).sources){const m=l.z+e.s;Math.abs(m)>66||f>=c.length||(c[f++].copy(l),h+=Math.exp(-.019*(m*m+(l.x-e.x)**2)))}for(;f<c.length;)c[f++].set(0,-1e3,0);this.u.lampWarmth.value=h,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const p=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),d=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(d*768+p)*4]/255}}function Bs(i){const e=we(132),t=new Le;t.setAttribute("position",new Ee(Float32Array.from({length:3*4500},e),3));const o=new E({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:O+`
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
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length((gl_PointCoord-.5)*(region==4.?vec2(4.7,1.):vec2(1.))));}`}),s=new Xt(t,o);return s.frustumCulled=!1,s.renderOrder=10,s}class Os{constructor(e){const t=this.scene=new vt;this.camera=new dt(61,1,.018,10),this.rear=new dt(38,3,.1,520),this.target=new Ke(480,160),this.sides=[new Ke(240,135),new Ke(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const o=this.light=new xo(16772575,5461088,1.8),s=this.rim=new bo(16761497,2);t.add(o,s,s.target),s.target.position.set(.15,.92,-.61),Object.assign(s.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.002,s.shadow.bias=-24e-5;const a=(g,w=null,M=1973790)=>new Pt({color:g,map:w,specular:M,shininess:24}),r=(g,w=null)=>new ht({color:g,map:w}),c=Me("leather_red_02-nor_gl");c.repeat.set(3,1.2);const f=new Rt({map:Dt(),normalMap:c,normalScale:new Je(.58,.58),roughness:.67}),h=a(1513500),p=a(526602),d=new Rt({color:14342351,metalness:.54,roughness:.23});f.bumpMap=f.map,f.bumpScale=48e-5;const v=new wo({map:Dt(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),l=new Pt({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),m=(g,w,M,b,_,S=t)=>{const T=new ze(g,w);return T.position.set(M,b,_),S.add(T),T},n=(g,w,M,b,_,S,T,P=0,U)=>m(P?new Oe(b,_,S,2,P):new Ae(b,_,S),T,g,w,M,U),x=(g,w,M,b,_)=>{const S=new I(...g),T=new I(...w),P=S.clone().lerp(T,.5),U=m(new Be(M,M,S.distanceTo(T),10),b,...P.toArray(),_);return U.quaternion.setFromUnitVectors(new I(0,1,0),T.sub(S).normalize()),U};function u(g,w,M,b,_,S){const T=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let P=1;P<T.length;P++){const U=([V,X])=>[g+b*V,w+b*X,M];x(U(T[P-1]),U(T[P]),.072*b,_,S)}x([g-b,w-.44*b,M],[g+b,w-.44*b,M],.066*b,_,S),m(new Ze(.293*b,32),a(15970131),g+b*.265,w+b*.386,M-5e-4,S)}const z=new E({uniforms:{...e,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:O+`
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
      }`}),R=new ve(2,1,84,32).rotateX(-Math.PI/2),L=R.attributes.position;for(let g=0;g<L.count;g++){const w=L.getZ(g)+.5,M=L.getX(g),b=M*(.83+.14*w),_=-2.435+1.63*w+.25*M**6*(1-w),S=.782+w*.092-.049*M**2-.107*M**10,T=.014*Math.exp(-Math.abs(Math.abs(b)-.57-.071*_)*38);L.setXYZ(g,b,S+T,_)}m(R,z,.33,0,0),u(.33,.831,-2.36,.033,d),n(.33,.796,-2.36,.042,.022,.04,d),n(.29,.777,-.825,2.52,.328,.476,f,.056),n(.32,.793,-.583,2.54,.106,.067,v,.008),n(.31,.849,-.581,2.56,.012,.074,h),n(.31,.733,-.58,2.56,.013,.072,p),n(.31,.668,-.593,2.54,.132,.066,f,.022),n(.68,.788,-.542,.112,.026,.014,h,.005);for(const[g,w]of[[-.36,.132],[.243,.133],[.386,.133],[.948,.16]]){n(g,.88,-.586,w+.017,.094,.035,h,.012),n(g,.88,-.565,w,.076,.013,p,.006);for(let M=-3;M<=3;M++)n(g,.88+M*.0094,-.557,w-.005,.004,.009,h,.001);for(let M=-2;M<=2;M++)n(g+w*.16*M,.88,-.556,.003,.073,.006,h);n(g,.88,-.548,.024,.009,.012,h,.002)}for(let g=-2;g<=2;g++){n(.311+g*.042,.793,-.543,.033,.059,.022,g===0?a(9774613):h,.006);const w=Ve(64,64,b=>{b.fillStyle="#fff",b.font="42px Arial",b.textAlign="center",b.fillText(["▤","↟","△","▱","▥"][g+2],32,48)}),M=r(14667707,w);M.transparent=!0,m(new ve(.021,.022),M,.311+g*.042,.793,-.531)}const A=-.073;n(A,.935,-.669,.456,.247,.242,f,.093),n(A,.94,-.577,.412,.192,.088,p,.044),this.dials=[],this.needles=[];for(const[g,w,M]of[[0,0,.068],[1,.127,.057],[2,-.127,.057]]){const b=A+w,_=.957,S=-.528,T=r(16777215,Ao(g));this.dials.push(T),m(new Ze(M,64),T,b,_,S),m(new Ge(M+.001,.0017,8,64),a(6643541),b,_,S);const P=m(new $t(M,36,9,0,Math.PI*2,0,Math.PI*.5),l,b,_,S+.005);if(P.rotation.x=Math.PI*.5,P.scale.y=.052,g===2)continue;const U=new ce;t.add(U),U.position.set(b,_,S+.002),this.needles.push(U),n(0,M*.36,0,.0021,M*1.03,.001,r(16749847),0,U),m(new Ze(.008,24),h,b,_,S+.003)}for(let g=-7;g<=7;g++)n(A+.021*g,.874,-.529,.018,.012,.009,g===-4?r(15434786):h,.001);this.indicator=n(A,.874,-.523,.012,.006,.003,r(7206032)),n(A-.157,.856,-.44,.138,.018,.022,h,.006).rotation.z=.15,n(A-.226,.846,-.44,.052,.025,.027,p,.008);const B=new ce;t.add(B),B.position.set(A,.922,-.457),B.rotation.x=-.31;const j=this.wheel=new ce;B.add(j),m(new Ge(.179,.0168,20,104),f,0,0,0,j);const Y=new Kt(new Ae(.0015,.004,.0016),a(6574917),152),K=new yo;for(let g=0;g<152;g++){const w=g*Math.PI/76;K.position.set(.171*Math.cos(w),.171*Math.sin(w),.0145),K.rotation.z=w+.32,K.updateMatrix(),Y.setMatrixAt(g,K.matrix)}j.add(Y);for(const g of[-1,1])n(g*.122,-.004,0,.113,.048,.03,f,.013,j).rotation.z=.18*g,n(g*.079,-.102,0,.042,.126,.032,f,.012,j).rotation.z=g*.51;const ee=(g,w,M)=>{const b=new Oe(.202,.122,.078,6,.036),_=b.attributes.position;for(let S=0;S<_.count;S++){const T=_.getX(S),P=_.getY(S);_.setXYZ(S,T*(1+1.83*P),P-.009*(T/.1)**2,_.getZ(S)-.012*(T/.1)**2)}b.computeVertexNormals(),m(b,g,0,-.013,M,j).scale.set(w,w,.65)};ee(f,1.08,.009),ee(h,.99,.015),u(0,.001,.041,.023,d,j);const Se=new E({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:O+`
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
        }`});m(new ve(1.69,.91),Se,.257,1.212,-.667).rotation.x=.64;for(const g of[-1,1]){const w=g<0?-.57:1.095;x([w,.863,-.91],[w*.86,1.63,-.32],.051,f),x([w*1.055,.863,-.91],[w*.92,1.63,-.32],.028,p),n(w,.701,-.25,.134,.442,1.1,f,.024),n(w,.842,-.28,.14,.03,1,v)}n(.234,1.546,-.416,1.95,.097,.736,f,.031),n(.28,.387,-.65,1.79,.576,.54,p,.012),n(.28,.14,-.24,1.78,.09,1.47,p),n(.31,.603,-.548,.264,.14,.088,p,.012),n(.31,.644,-.497,.214,.032,.016,a(5714201),.003),n(.31,.581,-.494,.178,.017,.023,h,.002);const y=(g,w,M,b,_,S)=>{const T=new ce;t.add(T),T.position.set(g,w,M),T.rotation.y=S,n(0,0,0,b+.022,_+.023,.042,h,.016,T);const P=(S===0?this.target:this.sides[S>0?0:1]).texture,U=new Ze(1,64,Math.PI/64),{position:V,uv:X}=U.attributes,re=_*.16;for(let Q=0;Q<X.count;Q++){const de=V.getX(Q),Te=V.getY(Q),We=Math.sign(de)*(b/2-re)+re*de,He=Math.sign(Te)*(_/2-re)+re*Te;V.setXY(Q,We,He);const st=We/b+.5;X.setXY(Q,1-st,He/_+.5)}const je=r(12175830,P);je.onBeforeCompile=Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <colorspace_fragment>","")},m(U,je,0,0,.0215,T)};x([.276,1.522,-.66],[.276,1.397,-.61],.017,p),y(.276,1.399,-.61,.236,.065,0),y(-.78,1.091,-.837,.191,.107,.52),y(1.197,1.041,-.76,.191,.107,-.64),t.traverse(g=>{!g.material?.isMeshPhongMaterial&&!g.material?.isMeshStandardMaterial||(g.receiveShadow=!0,g.castShadow=g.geometry.type==="CylinderGeometry"||g.parent===j)})}draw(e,t,o,s,a,r,c,f,h){const{camera:p,rear:d}=this,v=[300,480,660,864][c];if(this.target.width!==v&&(this.target.setSize(v,v/3),this.nextMirror=0),a.clockT.value>=this.nextMirror){this.nextMirror=a.clockT.value+1/[10,18,30,40][c];const n=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;d.aspect=3,d.updateProjectionMatrix(),d.position.copy(o.position),d.rotation.set(-Math.atan(n)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,d);const x=this.turn===0;for(let u=0;u<2;u++){if(!x&&u!==this.turn%2)continue;const z=u===0?-1:1,R=this.sides[u],L=[144,216,304,432][c];R.setSize(L,L*9/16),d.aspect=16/9,d.updateProjectionMatrix(),d.position.copy(o.position),d.position.x+=z*.94*Math.cos(s.yaw),d.position.z+=z*.94*Math.sin(s.yaw),d.position.y-=.18,d.rotation.set(-Math.atan(n)-.092,Math.PI-s.yaw+z*.31,-s.roll,"YXZ"),e.setRenderTarget(R),e.render(t.scene,d)}this.turn++,e.setRenderTarget(null)}this.lean=oe(this.lean,s.roll*f,5,r),p.position.set(-this.lean*.59,1.23+s.bump*.007*f,s.pitch*.5*f),p.rotation.set(-.136-s.pitch*.29*f,-this.lean*1.35-h,-this.lean*.7,"YXZ"),p.aspect=o.aspect,p.fov=o.fov,p.updateProjectionMatrix(),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.indicator.visible=!!a.beams.value,this.indicator.material.color.set(a.beams.value===2?5029119:7206032),this.light.intensity=[2.6,1.6,.48][a.tod.value];const l=s.road.id===1?.6+.27*Math.sin(s.s*.36+a.clockT.value*3.1)+.1*Math.sin(13*a.clockT.value):0,m=a.tod.value!==0?a.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*l-.4*m,.74-.57*l-.39*m),this.light.intensity+=1.4*m+1.13*l;for(const n of this.dials)n.color.set(a.tod.value===2?16755560:a.beams.value?16768434:16777215);this.rim.position.copy(a.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=c===3,e.shadowMap.enabled=c===3,this.rim.intensity=[2.8,1.5,.4][a.tod.value]*(1-a.shade.value*.62),this.rim.color.setRGB(...a.sunlight.value.toArray()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,p),e.autoClear=!0}}class Vs{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const o=e.createDynamicsCompressor();t.connect(o).connect(e.destination);const s={};function a(d,v,l,m,n="motor"){const x=e.createGain(),u=e.createBiquadFilter();return x.gain.value=0,u.type=v,u.frequency.value=l,u.Q.value=m,d.connect(u).connect(x).connect(s[n]),d.start(),{gain:x.gain,freq:u.frequency,pitch:d.frequency}}this.bus=s;for(const d of["motor","road","wind","environment","impact"]){const v=e.createGain();v.connect(t),this.bus[d]=v}const r=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=a(r,"lowpass",420,.75);const c=e.createOscillator();c.type="triangle",this.low=a(c,"lowpass",180,.5);const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=f.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;function p(d,v=1,l="environment"){const m=e.createBufferSource();return m.buffer=f,m.loop=!0,m.playbackRate.value=.93+Math.random()*.14,a(m,"bandpass",d,v,l)}this.wind=p(230,1.15,"wind"),this.tires=p(390,.94,"road"),this.skid=p(690,6,"road"),this.env=p(300,.8),this.boost=p(120,.85,"motor"),this.noise=f,this.air=p(3300,1.3)}mix(e){if(this.ctx)for(const[t,o]of Object.entries(this.bus))o.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,o=t.createBufferSource(),s=t.createGain(),a=t.createBiquadFilter();o.buffer=this.noise,a.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,a.Q.value=2,o.connect(a).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(C(e.speed/12),t.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),o.start(),o.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const o=(v,l)=>v.setTargetAtTime(l,this.ctx.currentTime,.051),s=C(e.speed/38),a=e.rpm/60,r=e.throttle,c=e.road,f=Math.max(...e.wheels.map(v=>Math.abs(v.slip||0))),h=C((f-.066)*3.6+e.slide)*C(s*5);o(this.engine.pitch,a*(1+.004*Math.sin(13*t))),o(this.engine.gain,.102+.178*r+.105*s),o(this.engine.freq,115+a*(3+r*4.5)),o(this.low.pitch,a*1.5),o(this.low.gain,.08+.086*r),o(this.boost.freq,a*3.1),o(this.boost.gain,.095*r),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const p=e.wheels[0].material,d={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[p]??165;o(this.tires.freq,d+s*196+c.rough*135),o(this.tires.gain,(.08+.098*c.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,h*(c.id===0?.16:.265)),o(this.skid.freq,c.id===0?405:880+Math.sin(19*t)*34),o(this.env.freq,[360,130,670,244,690][c.id]+27*Math.sin(t*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][c.id]*(.72+.24*Math.cos(t*1.47))),o(this.air.freq,c.id===4?3700+450*Math.sin(t*21):2750),o(this.air.gain,c.id===4?.032*Math.max(0,Math.sin(t*12)):c.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const $s={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function N(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$s[i]+"</svg>"}const qe=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],Et={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},rt=["День","Вечер","Ночь"],Ws=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],k=i=>document.getElementById(i),te=(i,e,t,o=!1)=>`<button id="${i}" title="${t}" aria-label="${t}" class="tool">${N(e)}${o?"<span>"+t+"</span>":""}</button>`,lt=(i,e)=>`<button data-index="${i}">${e}</button>`;function Hs(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${ys}" alt="">Ponyatnenko</div>
        <nav>${te("help","keyboard","Управление",!0)}${te("audio","audio","Звук")}${te("settings","settings","Настройки")}${te("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${N("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${N("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${rt.map((n,x)=>lt(x,N(["sun","sunset","moon"][x])+n)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${N("right")}</button>${te("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${qe.map(([n],x)=>lt(x,`<div class="pic" style="background-position:${x%2*100}% ${Math.floor(x/2)*100}%"></div><span>${n}</span><b>${N("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${te("pause","pause","Пауза")}${te("lamp","lights","Фары")}${te("wipe","wipe","Дворник · V")}${te("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${N("left")}</button><button data-code="KeyD" aria-label="Вправо">${N("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${N("right")}</button>
      <button id="photo">Фоторежим ${N("camera")}</button>
      <button id="adjust">Настройки ${N("settings")}</button>
      <button id="keys">Управление ${N("keyboard")}</button>
      <button id="again">Начать заново ${N("refresh")}</button>
      <button id="rescue">Эвакуация ${N("road")}</button>
      <button id="home">В главное меню ${N("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${te("close","close","Закрыть")}</div>
      <section id="controls">
        ${Ws.map(([n,...x])=>"<div>"+n+"<span>"+x.map(u=>"<kbd>"+u+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((n,x)=>lt(x,n)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(Et).map(([n,x])=>`<label for="${n}">${x}</label><input type="range" id="${n}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:n,playing:x,current:u,route:z,time:R,update:L,...A}=e;try{localStorage.setItem("horizon.options",JSON.stringify(A))}catch{}i.settings(e)},o=(n,x)=>{for(const[u,z]of[...k(n).children].entries())z.setAttribute("aria-pressed",String(u===x))},s=()=>{const[n,x,u,z,R]=qe[e.route];k("route").textContent=n,k("place").textContent=x,k("surface").textContent=u;const L=R[e.time];k("temp").innerHTML=N(e.route===3&&e.time===2?"moon":z)+(L<0?"−":"+")+Math.abs(L)+" °C",k("cover").style.backgroundImage="url("+ye(e.route===4?"jungle":e.route)+")",k("cover").className=["day","","night"][e.time],k("degrees").value=e.fov+"°",o("routes",e.route),o("times",e.time),o("graphics",e.quality);const A=e.current===e.route;k("start").firstChild.textContent=A?"Продолжить":"Начать поездку",k("reset").hidden=!A,k("audio").innerHTML=N(e.muted||!e.volume?"muted":"audio")};function a(n){k("modalTitle").textContent=n?"Управление":"Настройки",k("controls").hidden=!n,k("options").hidden=n,k("modal").showModal()}k("modal").onclick=n=>{n.target===k("modal")&&k("modal").close()},k("close").onclick=()=>k("modal").close(),k("help").onclick=()=>a(!0),k("settings").onclick=()=>a(!1);for(const n of["assist","lens"])k(n).selectedIndex=e[n],k(n).onchange=()=>{e[n]=k(n).selectedIndex,t()};for(const n of["volume","fov","shake",...Object.keys(Et)])k(n).value=e[n],k(n).oninput=x=>{e[n]=Number(x.target.value),n==="volume"&&(e.muted=!1),t(),s()};for(const[n,x]of[["routes","route"],["times","time"],["graphics","quality"]])for(const u of k(n).children)u.onclick=()=>{e[x]=Number(u.dataset.index),s(),n==="graphics"&&t()};const r=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,k("volume").value=65),e.playing&&i.volume(e.muted?0:e.volume/100),t(),s(),e.playing&&f(e.muted?"Звук выключен":"Звук включён")};let c;function f(n){k("notice").textContent=n,clearTimeout(c),c=setTimeout(()=>k("notice").textContent="",1650)}async function h(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{k("full").innerHTML=N(document.fullscreenElement?"collapse":"expand")}),k("full").onclick=h,k("audio").onclick=r;function p(n=!1){k("paused").close(),i.play(e,n||e.current!==e.route),e.playing=!0,e.current=e.route,k("menu").hidden=!0,k("hud").hidden=!1,document.activeElement?.blur()}function d(){e.playing&&(e.playing=!1,i.pause(),s(),k("journey").textContent=qe[e.route][0]+"  ·  "+rt[e.time]+"  ·  "+k("kmh").textContent+" км/ч",k("hud").hidden=!0,k("paused").showModal())}function v(n){e.photo=n,k("photoBar").hidden=!n,n&&k("paused").close(),i.photo(n),n||k("paused").showModal()}k("photo").onclick=()=>v(!0),k("leavePhoto").onclick=()=>v(!1),k("savePhoto").onclick=i.capture,k("resume").onclick=()=>p(),k("adjust").onclick=()=>a(!1),k("keys").onclick=()=>a(!0),k("again").onclick=()=>p(!0),k("rescue").onclick=()=>{i.recover(),p(),f("Машина на дороге")},k("home").onclick=()=>{k("paused").close(),k("menu").hidden=!1},k("paused").oncancel=n=>{n.preventDefault(),p()},k("pause").onclick=d,k("wipe").onclick=i.wipe;const l=()=>{const n=i.view();k("camera").classList.toggle("on",n),k("wipe").hidden=n,f(n?"Вид снаружи · потяните для обзора":"Вид из салона")};k("camera").onclick=l;const m=()=>f(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);k("lamp").onclick=m,k("start").onclick=()=>p(),k("reset").onclick=()=>p(!0);for(const n of document.querySelectorAll("[data-code]"))n.onpointerdown=x=>{n.setPointerCapture(x.pointerId),i.key(n.dataset.code,!0),n.classList.add("held")},n.onlostpointercapture=()=>{i.key(n.dataset.code,!1),n.classList.remove("held")};return addEventListener("keydown",n=>{if(!(k("modal").open||n.metaKey||n.altKey||n.ctrlKey)&&!(n.repeat||k("paused").open)){if(e.photo){n.code==="Escape"&&(n.preventDefault(),v(!1));return}n.code==="KeyF"?h():n.code==="KeyM"?r():e.playing?(n.code==="Escape"?d():n.code==="KeyC"?l():n.code==="KeyV"?i.wipe():n.code==="KeyR"?(i.restart(),f("С начала маршрута")):n.code==="KeyH"?k("hud").hidden=!k("hud").hidden:n.code==="KeyL"?m():n.code==="KeyT"?(e.time=(e.time+1)%3,i.time(e.time),f(rt[e.time])):i.key(n.code,!0),n.preventDefault()):n.code==="Enter"&&document.activeElement===document.body?p():(n.code==="ArrowRight"||n.code==="ArrowLeft")&&(e.route=(e.route+(n.code==="ArrowRight"?1:qe.length-1))%qe.length,s())}}),addEventListener("keyup",n=>i.key(n.code,!1)),addEventListener("blur",d),document.addEventListener("visibilitychange",()=>{document.hidden&&d()}),s(),t(),e.update=(n,x)=>{const u=String(Math.round(n.speed*3.6)),z=n.reverse?"R":"D"+n.gear;k("kmh").textContent!==u&&(k("kmh").textContent=u),k("gear").textContent!==z&&(k("gear").textContent=z),k("lamp").classList.toggle("on",!!x)},e}const he=new Mo({antialias:!0,powerPreference:"high-performance"});he.shadowMap.type=_o;document.body.prepend(he.domElement);const F=Co(),H=new Gs(F),xt=Bs(F);H.weather=xt;H.scene.add(xt);const Ce=new Uo(he),bt=new qo(H.scene),wt=new Fo(H.scene),$=new dt(61,1,.15,520),ae=new Os(F),D=new Bo(new Jt),ue=new Vs;let et={},be=0,ft=0,Qe=0,ge=1,Ne=0,Gt=1;const De=he.domElement;let Fe=null,ne=!1,se,ie=.58,_e=.28,ke=6.25;function ct(){return ne=!ne,se||(se=new jo(H,F)),se.root.visible=!1,se.next=0,ae.nextMirror=0,ae.turn=0,$e(),le=0,ie=.58,ne}De.onwheel=i=>{(W.playing||W.photo)&&ne&&(ke=C(ke+i.deltaY*.007,4.4,9))};let Z=null,le=0,yt=0;De.onpointerdown=i=>{!W.playing&&!W.photo||Z||(De.setPointerCapture(i.pointerId),Z={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:ie,elevation:_e,pan:le})};De.onpointermove=i=>{if(Z?.id===i.pointerId&&ne){ie=Z.orbit+(i.clientX-Z.x)*6/innerWidth,_e=C(Z.elevation+(i.clientY-Z.y)*2/innerHeight,.034,1.27);return}Z?.id===i.pointerId&&(yt=C(Z.pan+(i.clientX-Z.x)*1.45/innerWidth,-.69,.67))};function $e(){Z=null,yt=0}De.onlostpointercapture=$e;function pt(){$.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;Gt=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][ge]/i),[.83,1.15,1.6,2][ge]),he.setPixelRatio(Gt),he.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(W.playing||W.photo)&&pt()});function Bt(i){se&&(se.next=0),Ro(F,D.road,i),F.beams.value=+(i!==0),H.shadowFrom=1/0,ae.turn=0,ae.nextMirror=0}function Ot(){$e(),le=0,wt.reset(),Ce.reset(),bt.reset(),D.reset(),be=0,se&&(se.next=0),Qe=0,Ne=0,et={},ae.turn=0,ae.nextMirror=0,ae.lean=0}const W=Hs({view:ct,photo(i){i?(Fe={exterior:ne,orbit:ie,elevation:_e,distance:ke},ne||ct(),pt(),ie=.72,_e=.21,ke=5.95):Fe&&(Fe.exterior||ct(),{orbit:ie,elevation:_e,distance:ke}=Fe,Fe=null,$e(),tt(0))},capture(){tt(0),De.toBlob(i=>{if(!i)return;const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Horizon-"+D.road.id+"-"+Math.round(D.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(){Ce.wipe()},recover(){wt.reset(),D.recover(),bt.reset(),Ne=le=ae.nextMirror=ae.lean=0},play(i,e){e&&(H.clear(),D.road=new Jt(i.route),Ot()),(e||i.time!==F.tod.value)&&Bt(i.time),pt(),xt.geometry.setDrawRange(0,Math.floor(D.road.profile.particles*[.32,.64,.86,1][ge])),H.update(D,ge),ue.play(),ue.mix(i),ue.volume(i.muted?0:i.volume/100),ft=performance.now()},pause(){$e(),et={},ue.volume(0)},volume(i){ue.volume(i)},lights(){return F.beams.value=(F.beams.value+1)%3,F.beams.value},settings(i){D.assist=i.assist,ge!==i.quality&&(H.shadowFrom=1/0),ge=F.quality.value=i.quality,ue.mix(i)},key(i,e){et[i]=e},time:Bt,restart:Ot});function tt(i){const{x:e,s:t,yaw:o,road:s}=D,a=W.shake/100*(W.lens===2?1.23:1),r=a*((s.rough+.8*D.off)*C(D.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+D.bump*.024*Math.sin(58*be));$.position.set(e,s.y(t,e)+1.31+r+D.heave*.32*a,-t),Ne=oe(Ne,D.roll*1.35+.24*Math.atan2(D.v,Math.max(3,Math.abs(D.u))),5,i),le=oe(le,yt,Z?15:6,i),$.rotation.set(Math.atan(s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o))-.136+(D.pitch+r*.33)*a,-o-Ne*a-le,D.roll*a+s.bank(t),"YXZ"),$.fov=W.fov+C((D.speed-14)/27)*6+C(1.38-$.aspect)*14,$.updateProjectionMatrix(),F.eye.value.copy($.position),F.facing.value.set(Math.sin(o),-Math.cos(o)),F.grade.value=s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o)+D.pitch,F.clockT.value=be,H.update(D,ge),H.maps.update(i),wt.update(D,be);const c=D.events;for(const f of c)f.type==="hit"&&ue.impact(f);if(bt.update(i,c),Ce.update(i,W,D,F,c),c.length=0,Ce.u.outside.value=Number(ne),ne){!W.photo&&D.speed>1&&!Z&&(ie=oe(ie,Math.round(ie/(2*Math.PI))*2*Math.PI,1.6,i)),se.update(he,H,D,F,be,i);const f=ie-o,h=se.root.position,p=ke*Math.cos(_e),d=h.x+Math.sin(f)*p,v=h.z+Math.cos(f)*p;$.position.set(d,Math.max(s.y(-v,d)+.38,h.y+.81+Math.sin(_e)*ke),v),$.lookAt(h.x,h.y+.79,h.z),$.fov=C(40+Math.max(0,1.47-$.aspect)*47+D.speed*.32,40,100),$.updateProjectionMatrix()}Ce.u.pan.value=le,Ce.draw(he,H,$),ne||ae.draw(he,H,$,D,F,i,ge,a,le),W.update(D,F.beams.value),i>0&&ue.update(D,be)}function eo(i){if(W.playing){const e=C((i-ft)/1e3,0,.1);for(ft=i,Qe+=e,be+=e;Qe>=1/120;)D.step(1/120,et),Qe-=1/120;tt(e)}W.photo&&tt(0),requestAnimationFrame(eo)}requestAnimationFrame(eo);
