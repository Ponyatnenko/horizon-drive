import{B as Fe,V as E,a as Ne,b as dt,c as Po,D as Do,R as Ro,d as Kt,L as Lt,e as Zo,f as pe,M as pt,g as Ke,S as Qt,h as Y,i as Ko,T as tt,C as Jt,j as jt,F as Pe,G as le,k as Ze,l as Qo,W as Jo,m as Co,n as es,o as Be,p as zt,P as Re,q as Ao,r as Ue,s as Te,t as ts,u as os,v as ss,w as De,H as co,U as is,x as St,y as Lo,z as jo,A as Tt,E as ho,O as as,N as ns,I as qo,J as rs,Q as Io,K as ls,X as cs,Y as Fo,Z as Uo,_ as hs,$ as fs,a0 as fo,a1 as ds,a2 as po,a3 as ps,a4 as yt,a5 as uo,a6 as us,a7 as ms,a8 as vs,a9 as gs,aa as xs}from"./three-ClblQeTO.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const rt=new E;function ce(i,e,t,o,s,r){const n=2*Math.PI*s/4,l=Math.max(r-2*s,0),u=Math.PI/4;rt.copy(e),rt[o]=0,rt.normalize();const p=.5*n/(n+l),h=1-rt.angleTo(i)/u;return Math.sign(rt[t])===1?h*p:l/(n+l)+p+p*(1-h)}class ut extends Fe{constructor(e=1,t=1,o=1,s=2,r=.1){const n=s*2+1;if(r=Math.min(e/2,t/2,o/2,r),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:s,radius:r},n===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const u=new E,p=new E,h=new E(e,t,o).divideScalar(2).subScalar(r),f=this.attributes.position.array,m=this.attributes.normal.array,c=this.attributes.uv.array,d=f.length/6,a=new E,v=.5/n;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(u.fromArray(f,g),p.copy(u),p.x-=Math.sign(p.x)*v,p.y-=Math.sign(p.y)*v,p.z-=Math.sign(p.z)*v,p.normalize(),f[g+0]=h.x*Math.sign(u.x)+p.x*r,f[g+1]=h.y*Math.sign(u.y)+p.y*r,f[g+2]=h.z*Math.sign(u.z)+p.z*r,m[g+0]=p.x,m[g+1]=p.y,m[g+2]=p.z,Math.floor(g/d)){case 0:a.set(1,0,0),c[x+0]=ce(a,p,"z","y",r,o),c[x+1]=1-ce(a,p,"y","z",r,t);break;case 1:a.set(-1,0,0),c[x+0]=1-ce(a,p,"z","y",r,o),c[x+1]=1-ce(a,p,"y","z",r,t);break;case 2:a.set(0,1,0),c[x+0]=1-ce(a,p,"x","z",r,e),c[x+1]=ce(a,p,"z","x",r,o);break;case 3:a.set(0,-1,0),c[x+0]=1-ce(a,p,"x","z",r,e),c[x+1]=1-ce(a,p,"z","x",r,o);break;case 4:a.set(0,0,1),c[x+0]=1-ce(a,p,"x","y",r,e),c[x+1]=1-ce(a,p,"y","x",r,t);break;case 5:a.set(0,0,-1),c[x+0]=ce(a,p,"x","y",r,e),c[x+1]=1-ce(a,p,"y","x",r,t);break}}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.segments,e.radius)}}function No(i,e=!1){const t=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},n={},l=i[0].morphTargetsRelative,u=new Ne;let p=0;for(let h=0;h<i.length;++h){const f=i[h];let m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in f.attributes){if(!o.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(f.attributes[c]),m++}if(m!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in f.morphAttributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;n[c]===void 0&&(n[c]=[]),n[c].push(f.morphAttributes[c])}if(e){let c;if(t)c=f.index.count;else if(f.attributes.position!==void 0)c=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;u.addGroup(p,c,h),p+=c}}if(t){let h=0;const f=[];for(let m=0;m<i.length;++m){const c=i[m].index;for(let d=0;d<c.count;++d)f.push(c.getX(d)+h);h+=i[m].attributes.position.count}u.setIndex(f)}for(const h in r){const f=mo(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;u.setAttribute(h,f)}for(const h in n){const f=n[h][0].length;if(f===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[h]=[];for(let m=0;m<f;++m){const c=[];for(let a=0;a<n[h].length;++a)c.push(n[h][a][m]);const d=mo(c);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;u.morphAttributes[h].push(d)}}return u}function mo(i){let e,t,o,s=-1,r=0;for(let p=0;p<i.length;++p){const h=i[p];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=h.normalized),o!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const n=new e(r),l=new dt(n,t,o);let u=0;for(let p=0;p<i.length;++p){const h=i[p];if(h.isInterleavedBufferAttribute){const f=u/t;for(let m=0,c=h.count;m<c;m++)for(let d=0;d<t;d++){const a=h.getComponent(m,d);l.setComponent(m+f,d,a)}}else n.set(h.array,u);u+=h.count*t}return s!==void 0&&(l.gpuType=s),l}const P=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bs=(i,e,t)=>i+(e-i)*t,ge=(i,e,t,o)=>bs(i,e,1-Math.exp(-t*o)),xe=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:X,cos:Ce,abs:Oe}=Math,ws=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,e,t,o,s,r,n,l,u,p,h])=>({grip:i,width:e,rough:t,scale:o,particles:s,count:r,height:n,range:l,crown:u,fog:p,sunset:h}));class Eo{constructor(e=0){this.id=e,this.profile=ws[e];const{grip:t,width:o,rough:s,scale:r}=this.profile;Object.assign(this,{grip:t,width:o,rough:s,scale:r}),this.obstacles=new Map}defect(e,t){if(this.id===0)return P((Oe(e)-10)*.33)*P((X(e*.039+X(e*.097)+t*.22)+.32*Ce(e*.27-t*.5)-1.02)*3);const o=Math.floor((e+10)/20),s=X(o*57.74+this.id*83.9),r=(e-o*20-s*5)/(1.03+.64*Ce(o*13)),n=(t-2.55*X(o*3.54+this.id)-.18*r)/(.61+.24*s);return P(1-r*r-n*n)*(.58+.4*X(o*17.13))}ice(e,t){return this.id===0?P((Oe(e)-10)*.33)*P((X(e*.096+X(.27*e)*.28)-.72+.16*Ce(1.7*t+e*.7))*4):0}water(e,t){const o=P((X(.43*e+1.6*t+.57*X(e*.15))+Ce(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,o){const s=t-this.x(e),r=Oe(s)-this.width,n=P((r+.36)*1.25),l=this.ice(e,s)*(1-n),u=this.water(e,s),p=this.id===0?Math.max(this.defect(e,s)*.12,P((r+.17)*.86)*(.8+.18*X(e*.2))):n*.21+u*.14;o.height=this.y(e,t),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],l>.5&&(o.material="ice"),u>.3&&(o.material="water"),n>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*n-.47*l*(1-n)-.31*u),Object.assign(o,{depth:p,water:u,loose:n,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*Ce(t*.019)+6.5*Ce(t*.036+this.id)+32*X(t*.008+this.id)+2.4*X(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*Ce(e*.014+this.id)+.72*X(e*.037)+1.2*Ce(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*X(e*.033+this.id)}y(e,t){const o=t-this.x(e),s=Oe(o),r=Math.max(0,s-this.width);let n=this.height(e)+this.bank(e)*P(o,-6,6);if(!r){const h=Oe(Oe(Oe(o+.12*X(e*.19))-this.width*.47)-.78),f=Math.exp(-h*h*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),m=this.id===0?.089*this.defect(e,o):0,c=this.id===0?0:this.defect(e,o)*(this.id===3?.021:.051);return n+P((this.width-s)*2)*(this.rough*.009*(X(1.7*e+o)+X(.78*e-o))-.052*this.water(e,o)-f+m-c)}if(this.id===3&&o<0)return n-Math.max(0,r-1)*1.5;const l=X(e*.46+s)*.13+X(.11*e-s*.63)*.28+X(.026*e+s*.31)*.46,u=this.id===3?.6:this.id===2?.012:.13,p=this.id===0?.68+.21*X(.2*e):.06;return n+P(r*.9)*(l*(this.id===2?.34:1)+p)+Math.max(0,r-3)*u*(1+X(e*.05+o*.1)*.44)}}const Vo=8;function ys(i,e,t,o,s,r,n){const l=Math.floor((o-e)/16)*2+ +(t>0),u=.45+n*.106;(!i[l]||i[l].w<u)&&(i[l]=new Po(s,r+n*.28,-o,u))}function Ms(i,e,t){const o=i.fires.value,s=Math.floor((t-8)/16)-1,r=i.clockT.value;let n=0;for(let l=0;l<o.length;l++){const u=s+(l>>1),p=Math.floor(u/3),h=e.get(p)?.fires[(u-3*p)*2+l%2],f=o[l];if(!h){f.set(0,-1e3,0,0);continue}const m=h.x*.73+h.z*.41,c=.92+.17*Math.sin(4.7*r+m)+.09*Math.sin(11*r-m),d=P((24-Math.abs(h.z+t))/7);f.copy(h),f.w*=c*d*d*(3-2*d);const a=i.eye.value,v=(a.x-h.x)**2+(a.z-h.z)**2;n+=f.w*Math.exp(-.007*v)}i.fireWarmth.value=1-Math.exp(-.95*n)}const ks=i=>new E(...i.match(/../g).map(e=>parseInt(e,16)/255)),_s=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function zs(){const i=xe(5482),e=new Do(Uint8Array.from({length:256*256},()=>i()*255),256,256,Ro);e.wrapS=e.wrapT=Kt,e.generateMipmaps=!0,e.magFilter=Lt,e.minFilter=Zo,e.needsUpdate=!0;const t={};for(const[o,s]of Object.entries({shade:0,sunPixel:0,sunDepth:null,sunView:new pt,roll:0,rangeLimit:255,chase:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new E(0,-1e3,0)),lampWarmth:0,fireWarmth:0,fires:Array.from({length:Vo},()=>new Po(0,-1e3,0,0)),sun:new E,eye:new E,facing:new pe,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new pe}))t[o]={value:s};return t}function Ss(i,e,t){const o=e.id,[s,r,n,l]=_s[o][t].split(" ").map(ks),u=[.77,e.profile.sunset,-.31][t];i.sun.value.set(u,[.69,.105,.32][t],-1).normalize(),i.zenith.value=s,i.mist.value=r,i.ambient.value=n,i.sunlight.value=l,i.density.value=e.profile.fog*[.78,1,1.21][t],i.region.value=o,i.tod.value=t,i.halfWidth.value=e.width}const J=`
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
  const int FIRE_SLOTS=${Vo};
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

`;function Ts(i,e){const t=new Ke(new Qt(440,32,20),new Y({uniforms:{...i,horizon:{value:new tt().load(e)}},side:Ko,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:J+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function it(i,e,t){const o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);const s=new Jt(o);return s.colorSpace=jt,s.anisotropy=4,s}function vo(i=!1){return it(512,256,(e,t,o)=>{const s=xe(8559),{sin:r}=Math,n=e.createImageData(t,o);for(let l=0;l<t*o;l++){const u=l%t,p=l/t|0,h=p+5*r(u*.023+p*.07)+3*r(u*.02)+4*r(.034*p),f=i?74+5*r(h*.94)+7*r(h*.48+1.5*r(.034*u))+17*r(h*.124)+s()*10:29+s()**3*24;n.data.set(i?[f*1.28,f*.68,f*.36,255]:[f,f*1.03,f*1.11,255],l*4)}if(e.putImageData(n,0,0),i){const l=e.createLinearGradient(0,0,0,o);l.addColorStop(0,"#0009"),l.addColorStop(.2,"#fff2"),l.addColorStop(.63,"#0001"),l.addColorStop(1,"#000a"),e.fillStyle=l,e.fillRect(0,0,t,o)}})}function Ps(i){return it(512,512,(e,t,o)=>{e.translate(256,256);const s=(l,u)=>{e.fillStyle=u,e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.fill()},r=(l,u,p,h,f="#ffedcd")=>{e.font="500 "+h+"px Arial",e.fillStyle=f,e.textAlign="center",e.textBaseline="middle",e.fillText(l,u,p)};s(255,"#3b3d42"),s(248,"#080909");const n=e.createLinearGradient(0,-242,0,242);if(n.addColorStop(0,"#0c0b0a"),n.addColorStop(.52,"#242325"),n.addColorStop(1,"#141315"),s(238,n),i<2){const l=i?35:48;for(let u=0;u<=l;u++){const p=-2.29+4.58*u/l,h=u%(i?5:4)===0;e.save(),e.rotate(p),e.fillStyle=i&&u>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,h?6:3,h?25:13),e.restore(),h&&r(i?u/5:u*5,Math.sin(p)*163,-Math.cos(p)*163,31)}if(r(i?"1/min × 1000":"km/h",0,57,20),!i)r("H O R I Z O N",0,-86,16);else{e.save(),e.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let u=0;u<12;u++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}}else{for(let l=0;l<3;l++){const u=l*2.094;e.save(),e.rotate(u),e.translate(0,-80);for(let p=-5;p<=5;p++)e.save(),e.rotate(p*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,p%5?3:6,p%5?9:22),e.restore();e.rotate([.48,.78,-.15][l]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),e.restore()}r("E    1/2    F",0,-161,22),r("°C",-81,14,24),r("OIL",91,13,22)}})}function Ds(){const i=it(384,96,()=>{}),e=i.image.getContext("2d");let t="";function o(s,r,n){const l=s.reverse?"R":"D"+s.gear,u=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),p=l+u+r+n;if(t===p)return;t=p;const h=e;h.fillStyle="#070808",h.fillRect(0,0,384,96),h.fillStyle=n?"#ffba62":"#f9edcf",h.font="bold 66px Arial",h.textAlign="center",h.fillText(l,51,71),h.fillStyle="#393735",h.fillRect(101,9,4,78);let f=131;h.font="bold 59px monospace";for(const m of u)h.fillStyle=n?"#ffaa52":"#f6e7c9",h.fillText(m,f,69),f+=m==="."?16:37;if(r){h.lineWidth=5,h.strokeStyle=r===2?"#56aeff":"#59e493",h.beginPath(),h.moveTo(347,27),h.bezierCurveTo(383,25,383,72,347,70),h.closePath();for(let m=0;m<4;m++)h.moveTo(341,29+12*m),h.lineTo(317,(r===2?29:37)+12*m);h.stroke()}i.needsUpdate=!0}return{map:i,update:o}}const ht=.323,ne=[1.29,-1.51],Pt=.77,go=ne[0]-ne[1];function Rs(i,e,t){if(e<0)return 0;const o=Math.tan(i)/go;return Math.atan(go*o/(1-t*o))}function te(i){const e=[],t=i[0].length;for(let s=1;s<i.length;s++)for(let r=1;r<t;r++){const n=s*t+r;e.push(n-t-1,n-1,n,n-t-1,n,n-t)}const o=new Ne;return o.setAttribute("position",new Pe(i.flat(2),3)),o.setIndex(e),o.computeVertexNormals(),o}const lt=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,Ut=i=>.907+.026*i-.051*(i/2.31)**8,Ae=i=>.749+.019*i,Nt=i=>.534+.011*i,Cs=i=>i.slice().reverse().map(([e,t,o])=>[-e,t,o]),xo=(i,e)=>i.map(([t,o,s])=>[t*e,o,s]);function As({add:i,bead:e,box:t,paint:o,seal:s,chrome:r,grey:n,cladding:l,gold:u}){const p=[],h=[],f=[],m=[];for(let c=0;c<=210;c++){const d=-2.31+c*.022,a=lt(d),v=Ut(d),g=Math.min(...ne.map(C=>Math.abs(d+C))),x=d<-ne[0]-.39||d>-ne[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(g/.393)**2)),b=.025*Math.max(0,1-(g/.59)**2),M=Ae(d)+.033,z=[[a-.078,x,d],[a-.009,x+.005,d],[a+b,x+.019,d],[a+b,Math.max(x+.021,.577+.017*d),d],[a+b*.76,Ae(d)-.012,d],[a+.006+b*.63,Ae(d),d],[a+.004+b*.54,Ae(d)+.012,d],[a-.006,M,d],[a-.019,v-.042,d],[a-.042,v-.018,d],[a-.082,v-.008,d],[a-.15,v-.006,d],[a-.177,v-.001,d],[a-.235,v+.002,d],[.427,v+.011,d],[.396,v+.011,d],[.361,v+.008,d]];p.push([...z,[0,v+.014,d],...Cs(z)]),c%3===0&&(h.push([a-.032,v-.026,d]),f.push([a+.006+b*.63,Ae(d),d]),(d<-.97||d>1.64)&&m.push([a-.152,v-.005,d]))}i(te(p),o);for(const c of[p[0],p.at(-1)]){const d=c.slice(7,-7);i(te([d,d.map(([a,,v])=>[a,.48,v])]),o)}t(0,.425,0,1.25,.49,4.47,s,.067);for(const c of[-1,1]){const d=b=>xo(b,c);e(d(h),.0035,r),e(d(f),.0029,s);for(const b of[-1,1])e(d(m.filter(M=>M[2]*b>0)),.0036,s);for(const b of ne){const M=[],z=[];for(let C=0;C<=52;C++){const A=Math.PI*C/52,F=(D,B,$)=>{const k=-b+D*Math.cos(A),R=.219+B*Math.sin(A),I=Math.max(0,.36-R)*.26;return[c*(lt(k)+$-I),R,k]};M.push([F(.392,.504,.019),F(.399,.518,.028),F(.417,.533,.023),F(.445,.546,.009)]),z.push([F(.389,.501,.017),F(.389,.501,-.31),F(0,0,-.31)])}i(te(M.slice(10,-10)),o),i(te(M.slice(0,11)),l),i(te(M.slice(-11)),l),i(te(z),s)}const a=[],v=[],g=[];for(let b=0;b<=38;b++){const M=b/38,z=(C,A)=>{const F=.405*Math.sqrt(1-((C-.208)/.53)**2),D=-ne[0]+F+(ne[0]-ne[1]-2*F)*M;return[c*(lt(D)+A),C+.011*D,D]};a.push([z(.208,-.033),z(.22,.001),z(.26,.014),z(.38,.021),z(.51,.018),z(.54,.01),z(.55,0)]),v.push([z(.486,.018),z(.49,.025),z(.522,.025),z(.526,.018)]),g.push([z(.526,.017),z(.531,.026),z(.539,.026),z(.543,.012)])}i(te(a),l),i(te(v),s),i(te(g),r);for(const b of[-.813,.209,1.086]){const M=b>1,z=[[.821,Ut(b)+.004,b+.03],[.87,Ut(b)-.021,b+.018],[.895,Ae(b)+.035,b],[.908,Ae(b),b],[.909,.61,b-.011],[.915,Nt(b)+.02,b-.018],[.924,Nt(b)-.001,b-.021],[.925,Nt(b)-.045,b-.025],[.923,.454,b-.032],[.919,.373,b-(M?.061:.034)],[.907,.262,b-(M?.086:.038)],[.883,.225,b-(M?.092:.043)]];e(d(z),.0042,s)}for(const b of[.039,.914]){const M=Ae(b)+.033;t(.906*c,M,b,.032,.053,.19,s,.014),t(.922*c,M+.008,b,.024,.022,.159,n,.01),t(.935*c,M+.014,b,.006,.006,.132,r,.003),t(.936*c,M+.002,b+.063,.007,.011,.01,r,.003)}t(c*lt(-1.894),.679,-1.894,.026,.035,.096,s,.011),t(c*(lt(-1.894)+.011),.679,-1.894,.021,.027,.085,u,.009),t(c*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,t(c*.906,.976,-.713,.219,.065,.126,s,.032);const x=t(c*.993,1.018,-.72,.208,.132,.177,o,.055);x.rotation.y=c*.19,t(c*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=c*.19,t(c*1.006,1.02,-.618,.172,.095,.012,r,.006).rotation.y=c*.19}for(const c of[-1,1]){const d=[];for(let v=0;v<=12;v++){const g=v*Math.PI/24;d.push([.708+.184*Math.sin(g),2.181+.216*Math.cos(g),Math.sin(g),Math.cos(g)])}d.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,c===1?1.91:1.69,1,0]);const a=(v,g)=>{const x=d.map(([b,M,z,C],A)=>v.map(([F,D])=>{const B=c===1?-ne[1]:ne[0],$=A===d.length-1?B+.392*Math.sqrt(1-((F-.208)/.53)**2):M,k=F+.011*$*c;return[b+z*D,k,c*($+C*D)]}));i(te([...x.slice(1).reverse().map(b=>xo(b,-1)),...x]),g)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],l),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],r),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function Ls({box:i,add:e,seal:t,chrome:o,grey:s,gold:r},n,l,u){for(const p of[-1,1]){const h=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],f=(c,d,a,v,g,x=0)=>{const b=c.map(([M,z])=>{const C=Math.max(0,Math.min(1,(M-.765)*11)),A=(F,D)=>[p*(M+F*C),d+D,g*(z+F*(1-C))];return[A(x-.018,-a*.5),A(x-.004,-a*.496),A(x,-a*.33),A(x+.003,0),A(x-.001,a*.37),A(x-.008,a*.5),A(x-.033,a*.5)]});e(te(b),v)};f(h,.641,.207,t,-1,-.004),f(h,.642,.161,r,-1,.009);for(let c=0;c<3;c++)f(h,.603+.037*c,.004,s,-1,.013);i(p*.53,.641,-2.314,.402,.226,.088,t,.024),i(p*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[c,d]of[[.426,.143],[.611,.211]])i(p*c,.643,-2.373,d,.181,.021,n,.01);i(p*.503,.643,-2.386,.006,.178,.005,s);const m=[[.347,2.336],[.364,2.36],[.502,2.36],...h];f(m,.69,.232,t,1);for(let c=0;c<5;c++)f(m,.607+c*.043,.039,c===4?r:l,1,.013);i(.426*p,.736,2.378,.128,.033,.015,u,.007),i(.67*p,.451,2.436,.14,.027,.01,l,.004),i(.537*p,.535,2.401,.094,.014,.025,s,.005)}}function js(i,{add:e,box:t,finish:o,finishMat:s,tyre:r,grey:n,seal:l,chrome:u}){const p=new le,h=s(10330789,.28),f=s(2237222,.023);function m(c,d){const a=c.map(([v,g])=>new pe(g,v));e(new Qo(a,64),d,[0,0,0],p).rotation.z=-Math.PI/2}m([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(c=>[[c-.004,ht],[c-.003,.315],[c+.003,.315],[c+.004,ht]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],r);for(const c of[.224,.229,.271,.288])m([[.106,c-.002],[.111,c],[.107,c+.002]],f);m([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],l),m([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],u),m([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],h),m([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],n),m([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],h),m([[.105,0],[.105,.041],[.1,.044]],n),m([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],u);for(let c=0;c<15;c++){const d=c*2*Math.PI/15,a=(x,b)=>[x,b*Math.cos(d),b*Math.sin(d)],v=new Fe(.023,.084,.042,1,4,1),g=v.attributes.position;for(let x=0;x<g.count;x++){const b=g.getY(x),M=g.getZ(x);g.setXYZ(x,g.getX(x)-.008*Math.cos(66*b),b,M*(.82+Math.pow(b/.043,2)*.41))}v.computeVertexNormals(),e(v,h,a(.086,.15),p).rotation.x=d,c%3===0&&(e(new Ze(.014,.014,.004,14),l,a(.104,.074),p).rotation.z=Math.PI/2,e(new Ze(.009,.009,.008,6),u,a(.107,.074),p).rotation.z=Math.PI/2)}for(let c=0;c<56;c++)for(const d of[-1,1]){const a=c*Math.PI/28;t(d*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,l,0,p).rotation.set(a,d*.34,0,"XYZ")}return o(p),ne.flatMap((c,d)=>[-Pt,Pt].map((a,v)=>{const g=new le,x=p.clone();return g.position.set(a,ht,-c),x.scale.x=Math.sign(a),g.add(x),i.add(g),{pivot:g,rim:x,index:d*2+v}}))}const qs=(...i)=>new E(...i);function Et(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry;o.deleteAttribute("uv"),o.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o),i.remove(t)}for(const[t,o]of e){const s=No(o);i.add(new Ke(s,t)),o.forEach(r=>r.dispose())}}class Is{constructor(e,t){this.root=new le,this.root.visible=!1,e.scene.add(this.root);const o=this.body=new le;this.root.add(o),this.capture=new Jo(256,{generateMipmaps:!0,minFilter:Co}),this.probe=new es(.18,520,this.capture),this.next=0;const s=(k,R=.04,I=0)=>new Y({uniforms:{...t,paint:{value:new Te(k).convertLinearToSRGB()},shine:{value:I},gloss:{value:R},surround:{value:this.capture.texture}},side:Ue,vertexShader:`varying vec3 P,N,localPos;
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
    }`}),r=s(4413801,.53),n=s(462613,.73),l=s(461067,.055),u=s(6514542,.91),p=s(3356989,.17),h=s(1513241,.014),f=s(3490634,.26),m=s(14444820,.15,.08),c=s(14278874,.31,.06),d=this.red=s(10096907,.16,.37),a=this.head=s(13289647,.29),v=this.reverse=s(12101007,.21),g=(k,R,I=[0,0,0],W=o)=>{const V=new Ke(k,R);return V.position.set(...I),W.add(V),V},x=(k,R,I,W,V,N,G,oe=0,Me)=>g(oe?new ut(W,V,N,2,oe):new Fe(W,V,N),G,[k,R,I],Me);function b(k,R,I){const W=k.map(V=>qs(...V));g(new ts(new os(W),Math.max(8,W.length*3),R,7,!1),I)}const M={add:g,box:x,bead:b,finish:Et,finishMat:s,paint:r,chrome:u,grey:p,seal:l,gold:m,cladding:f,tyre:h};As(M),this.wheels=js(this.root,M),n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;const z=s(4798772,.045);x(0,.92,.23,1.535,.069,2.13,l,.03),x(0,.971,-.696,1.411,.104,.408,p,.046),x(0,.991,1.135,1.384,.147,.405,z,.056);for(const k of[-1,1])x(k*.394,1.026,.319,.538,.327,.15,z,.063).rotation.x=.16,x(k*.394,1.222,.372,.341,.17,.139,z,.056),x(k*.394,1.113,1.18,.321,.139,.143,z,.047);const C=new le;o.add(C),C.position.set(-.378,.967,-.42),C.rotation.x=-.34,this.steering=new le,C.add(this.steering),g(new Be(.172,.017,12,56),l,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,l,.015,this.steering),x(0,-.016,0,.151,.111,.046,p,.022,this.steering);for(const k of[-1,1])x(k*.078,-.091,0,.03,.139,.031,l,.012,this.steering).rotation.z=k*.51;Et(this.steering),x(0,1.29,-.437,.252,.079,.036,l,.012),x(0,1.028,1.33,.238,.046,.076,l,.018),x(0,1.036,1.369,.212,.021,.013,d,.005);const F=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([k,R,I])=>Array.from({length:25},(W,V)=>{const N=V/12-1;return[I*N,R+.031*(1-N*N),k+(k<0?1:-1)*.052*N*N]}));g(te(F.slice(0,3)),n),g(te(F.slice(-3)),n),g(te(F.slice(2,-2).map(k=>k.map(([R,I,W])=>[R,I+.012,W]))),r);for(let k=0;k<10;k++){const R=(k+.6)/10,I=F.at(-3).map((W,V)=>W.map((N,G)=>N+(F.at(-2)[V][G]-N)*R+(G===1?.005:0)));b(I,.0013,p)}for(const k of[-1,1]){const R=N=>N.map(([G,oe,Me])=>[G*k,oe,Me]),I=F.map(N=>N[24]),W=I.map(([,N,G])=>[.816,.912+.026*G,G]);g(te(I.map((N,G)=>R([N,W[G]]))),n),b(R(I),.028,r),b(R(I.map(([N,G,oe])=>[N+.018,G-.015,oe])),.008,u),b(R(W),.019,l),b(R(W.map(([N,G,oe])=>[N+.023,G,oe])),.007,u);const V=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];g(te(V.map(R)),r),b(R(V[0]),.012,l),b(R(V[1]),.015,r);for(const N of[.183,.244]){const G=[.827,.917,N],oe=[.699,1.406,N+.035];b(R([G,oe]),.009,l)}g(te([R([[.827,.917,.183],[.699,1.406,.218]]),R([[.827,.917,.244],[.699,1.406,.279]])]),l),b(R([[.831,.931,.844],[.721,1.368,.73]]),.01,l),b(R([[.827,.945,1.054],[.724,1.364,.854]]),.004,u),b(R([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,l)}Ls(M,a,d,v),this.wiper=new le,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new le,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,l,.006,this.arm),x(-.465,.009,0,.581,.007,.009,p,0,this.arm),x(0,.38,-2.444,.525,.135,.013,l,.006),x(0,.294,-2.405,.739,.068,.021,l,.009);for(let k=-1;k<=1;k++)x(0,.287+k*.017,-2.419,.67,.005,.009,p);for(const k of[-1,1])x(k*.574,.308,-2.407,.268,.069,.02,l,.009),x(k*.574,.308,-2.418,.241,.048,.012,c,.006);x(0,.654,-2.335,.684,.336,.094,u,.039),x(0,.656,-2.387,.623,.282,.017,l,.008);for(let k=0;k<8;k++)x(0,.534+k*.034,-2.398,.606,.009,.008,u);x(0,.654,-2.404,.017,.274,.011,u),x(0,.686,2.334,.65,.205,.051,p,.018),x(0,.807,2.345,.668,.022,.036,u,.01);const D=it(512,112,k=>{k.fillStyle="#e5e1d5",k.fillRect(0,0,512,112),k.font="bold 72px Arial",k.fillStyle="#1b2631",k.textAlign="center",k.fillText("HORIZON",256,82)}),B=new zt({map:D});for(const k of[-1,1])g(new Re(.492,.109),B,[0,k>0?.68:.38,k>0?2.365:-2.452]).rotation.y=k>0?0:Math.PI;for(const k of[-.602,-.518])g(new Ze(.038,.038,.25,32,1,!0),u,[k,.197,2.289]).rotation.x=Math.PI/2,g(new Ze(.033,.033,.22,32),l,[k,.197,2.297]).rotation.x=Math.PI/2,g(new Be(.035,.003,8,28),u,[k,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,u,.009);for(const[k,R]of[[-2.335,.87],[2.322,.875]])b([[-.048,R,k],[-.016,R+.04,k],[.002,R+.011,k],[.017,R+.024,k],[.047,R,k]],.005,u),b([[-.048,R,k],[.047,R,k]],.004,u),g(new Qt(.011,12,8),m,[.011,R+.031,k]);Et(o);const $=it(128,256,k=>{k.filter="blur(9px)",k.fillStyle="#000e",k.fillRect(17,18,94,220)});g(new Re(2.63,5.42),new zt({map:$,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,o,s,r,n){const l=o.road,u=Math.cos(o.yaw),p=Math.sin(o.yaw);this.root.position.set(o.x,l.y(o.s,o.x),-o.s),this.root.rotation.set(l.grade(o.s)*u+l.bank(o.s)*p,-o.yaw,l.bank(o.s)*u-l.grade(o.s)*p,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-n,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:h,rim:f,index:m}of this.wheels){const c=o.wheels[m];h.rotation.y=-c.steering,f.rotation.x=c.rotation;const d=o.s+c.a*u-c.b*p,a=o.x+c.a*p+c.b*u,v=this.root.position.y+this.root.rotation.x*c.a+this.root.rotation.z*c.b;h.position.y=ht-.004+Ao.clamp(l.y(d,a)-v,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,r>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=r+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}function $t(i){return[[i,.863,-.91],[i*.86,1.63,-.32]]}function Fs(i,e){const[t,o]=$t(i),[s,r]=$t(e),n=new Ne;n.setAttribute("position",new Pe([...t,...s,...o,...r],3));const l=u=>(u[0]-i)/(e-i);return n.setAttribute("uv",new Pe([0,0,1,0,l(o),1,l(r),1],2)),n.setIndex([0,1,2,2,1,3]),n}const Ge=960,kt=540,ot=487,je=486,Dt=74,Rt=384,et=.1;function Us(i,e,t,o){const s=Math.hypot(ot-i,je-e),r=Math.atan2(je-e,ot-i);return s>=Dt&&s<=Rt&&r>=et-.01+Math.min(t,o)&&r<=et+.01+Math.max(t,o)}function Ns(i,e=Math.random){if(i.type!=="hit"&&(i.wheel>=2||i.depth<.045||i.speed<3))return;const t=i.wheel==null?Math.sign(-i.nx):i.wheel%2?1:-1,o=P(i.speed*(i.type==="hit"?.061:i.depth*.35));if(!(o<.09))return{x:Ge/2+t*(173+e()*163),y:je-20-o*(53+e()*178),count:Math.ceil(3+o*13),radius:1.15+o*4.4}}const Es=`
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
  }`,Oo=`
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`,Vs=J+Oo+`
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
  }`,Os=Oo+`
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
  }`;class Gs{constructor(e,t,o){this.hdr=e.extensions.has("EXT_color_buffer_float"),this.camera=new ss,this.u={...t,...o};for(const[n,l]of Object.entries({frame:null,depthMap:null,cabinImage:null,flare:null,history:null,dt:0,resetMeter:1,shutter:0,origin:new E,inverseVP:new pt,previousVP:new pt}))this.u[n]={value:l};const s=new Re(2,2),r=n=>{const l=new Ke(s,new Y({uniforms:this.u,fragmentShader:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}"}));return l.frustumCulled=!1,l};this.meter=r(Es),this.shafts=r(Vs),this.finish=r(Os),this.history=[0,1].map(()=>new De(1,1,{depthBuffer:!1,type:this.hdr?co:is})),this.u.history.value=this.history[0].texture,this.valid=!1}prepare(e,t,o){const s=this.u;e.getDrawingBufferSize(s.px.value);const{x:r,y:n}=s.px.value,l=s.quality.value,u=this.hdr&&l>=2,p=l===3&&r*n<24e5?2:0,h=[r,n,l,p].join(":");if(this.key!==h){for(const c of[this.world,this.cabin,this.air])c?.dispose();this.key=h;const f=u?{type:co}:{colorSpace:jt};this.world=new De(r,n,{...f,depthTexture:new St(r,n)}),this.cabin=new De(r,n,{...f,samples:p});const m=l===3?3:4;this.air=new De(Math.ceil(r/m),Math.ceil(n/m),{...f,depthBuffer:!1}),s.frame.value=this.world.texture,s.depthMap.value=this.world.depthTexture,s.cabinImage.value=this.cabin.texture,s.flare.value=this.air.texture,this.valid=!1}s.px.value.set(1/r,1/n),s.origin.value.copy(t.position),t.updateMatrixWorld(),s.inverseVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),s.dt.value=o,s.resetMeter.value=+!this.valid,s.shutter.value=this.valid&&o>0&&o<.08?Math.min(.52,.006/o):0,this.valid||s.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}compose(e,t){const o=this.u;(o.dt.value>0||!this.valid)&&(e.setRenderTarget(this.history[1]),e.render(this.meter,this.camera),this.history.reverse(),o.history.value=this.history[0].texture),o.quality.value>=2&&(e.setRenderTarget(this.air),e.render(this.shafts,this.camera)),e.setRenderTarget(null),e.render(this.finish,this.camera),o.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.valid=!0}}class Ws{constructor(e,t){const o=document.createElement("canvas");o.width=Ge,o.height=kt,this.ctx=o.getContext("2d");const s=new Jt(o);s.generateMipmaps=!1,s.minFilter=Lt,this.u={outside:{value:0},blade:{value:0},speed:{value:0},film:{value:s},px:{value:new pe},mode:{value:0},gain:{value:1},t:{value:0}},this.lens=new Gs(e,t,this.u),this.reset()}reset(){this.ctx.clearRect(0,0,Ge,kt),this.drops=[],this.repeat=!1,this.wash=0,this.decay=0,this.phase=0,this.wiping=!1,this.angle=0,this.u.blade.value=et,this.u.film.value.needsUpdate=!0,this.lens.valid=!1}wipe(e=!1){e&&(this.wash=.43,this.repeat=!0),this.wiping=!0}update(e,t,o,s,r){if(e===0)return;const n=this.ctx,l=o.road.id,u=t.glass/100,p=[14,8,2,.75,73][l]*(1+Math.min(o.speed/50,.72));let h=!1;const f=this.wiping?Math.sin(Math.PI*Math.min(1,this.phase+e*1.14))*2.91:this.angle;if(this.decay+=e,this.decay>1&&(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle=l===4?"#ffffff12":"#ffffff04",n.fillRect(0,0,Ge,kt),n.restore(),this.decay=0,h=!0),u)for(const m of r){const c=Ns(m);if(c){n.fillStyle=l===0?"#d7e8faa6":m.material==="water"?"#a5c7e452":l===1?"#41322a80":"#62412989";for(let d=0;d<c.count;d++){const a=.5+Math.random()**2*c.radius,v=(Math.random()-.5)*123;n.beginPath(),n.ellipse(c.x+v,c.y+78*Math.random()-.5*Math.abs(v),a,a*(1.1+Math.random()),v*.007,0,7),n.fill()}h=!0}}if(this.wash>0&&(this.wash=Math.max(0,this.wash-e),u))for(let m=Math.random();m<e*470;m++){const c=ot+(Math.random()-.5)*578,d=je-238+Math.random()*170;n.fillStyle="#d3edff66",n.beginPath(),n.ellipse(c,d,1+Math.random()*3,3+Math.random()*7,(c-ot)*.0016,0,7),n.fill(),this.drops.length<62&&this.drops.push({x:c,y:d,r:2+Math.random()*3}),h=!0}if(this.drops.length&&u)for(let m=this.drops.length-1;m>=0;m--){const c=this.drops[m];if(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#ffffffda",n.beginPath(),n.arc(c.x,c.y,c.r+1.5,0,7),n.fill(),n.restore(),c.y+=e*(c.r*8-o.speed*.44),c.x+=e*(Math.sin(c.y*.08)*4-o.v),h=!0,c.y>je+17||c.y<0||c.x<0||c.x>Ge||this.wiping&&Us(c.x,c.y,this.angle,f)){this.drops.splice(m,1);continue}for(let d=0;d<m;d++){const a=this.drops[d];if((c.x-a.x)**2+(c.y-a.y)**2<(c.r+a.r)**2){c.r=Math.min(7,Math.hypot(c.r,a.r)),this.drops.splice(d,1),m--;break}}n.fillStyle="#cceeff59",n.strokeStyle="#edfaff85",n.lineWidth=.8,n.beginPath(),n.ellipse(c.x,c.y,c.r,c.r*1.2,0,0,7),n.fill(),n.stroke(),h=!0}if(u)for(let m=Math.random();m<e*p;m++){const c=Math.random()*Ge,d=60+Math.random()*(je-58),a=.65+Math.random()**3*2.4;if(l===4&&a>1.8&&this.drops.length<62){this.drops.push({x:c,y:d,r:a});continue}n.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][l],n.beginPath(),n.ellipse(c,d,a,a*(l===4?1.6:.83),0,0,Math.PI*2),n.fill(),l===4&&(n.strokeStyle="#edfaff9a",n.lineWidth=.85,n.beginPath(),n.arc(c,d,a,.3,2.1),n.stroke()),h=!0}this.wiping&&(this.phase=Math.min(1,this.phase+e*1.14),n.save(),n.translate(ot,je),n.globalCompositeOperation="destination-out",n.lineWidth=Rt-Dt,n.strokeStyle="#fffffffa",n.beginPath(),n.arc(0,0,(Rt+Dt)/2,Math.PI+et-.01+Math.min(f,this.angle),Math.PI+et+.01+Math.max(f,this.angle)),n.stroke(),n.restore(),this.angle=f,this.phase>=1&&(this.wiping=this.repeat,this.repeat=!1,this.phase=0),h=!0),h&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=et+this.angle,this.u.speed.value=P(o.speed/38),this.u.gain.value=u,this.u.mode.value=t.lens,this.u.t.value=s.clockT.value}draw(e,t,o,s){this.lens.prepare(e,o,s),e.setRenderTarget(this.lens.world),e.render(t.scene,o),e.setRenderTarget(null)}}const Ht={powder:[14083323,1.08,.165,5.3,2.5],snow:[13228781,.78,.102,7,1.9],ice:[12639722,.44,.036,10,.4],water:[11980766,.54,.043,10,.67],mud:[7491640,.58,.067,11,.97],dirt:[12554594,1.1,.154,4.4,3],grass:[10059843,.68,.068,7,1.6],ash:[6510932,1.2,.126,4,2.8],gravel:[12297610,.49,.052,12,.83],asphalt:[10330021,.83,.119,4.1,2.4],wood:[10052156,.53,.048,9.81,.9]};for(const i of Object.values(Ht))i[0]=new Te(i[0]);class Bs{constructor(e,t){const o=this.geo=new Ne;this.capacity=384;for(const r of["position","color","particle"])o.setAttribute(r,new dt(new Float32Array(this.capacity*3),3).setUsage(Lo));const s=new jo(o,new Y({uniforms:t,vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:J+`attribute vec3 particle; varying vec3 shade;varying vec2 densityShape;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(particle.x*715./max(.2,-mv.z),1.,50.);
        densityShape=particle.yz;
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,fragmentShader:`varying vec3 shade; varying vec2 densityShape;
        void main(){
          float r=length((gl_PointCoord-.5)*vec2(1.+densityShape.y,1.));
          float soft=1.-smoothstep(.03,.5,r);
          gl_FragColor=vec4(shade,densityShape.x*soft);
        }`}));s.frustumCulled=!1,e.add(s),this.pool=Array.from({length:this.capacity},()=>({life:0})),this.reset()}reset(){for(const e of this.pool)e.life=0;this.index=0,this.geo.setDrawRange(0,0)}update(e,t){if(!e)return;for(const l of t){const u=Ht[l.material]||Ht.gravel,p=l.type==="hit"?25:1+Math.min(14,Math.floor(((l.depth||0)+.07)*l.speed+Math.min(4,l.slip||0)));for(let h=0;h<p;h++){const f=this.pool[this.index++%this.capacity],m=Math.min(8,l.speed*.28)*Math.random();f.x=l.x,f.s=l.s,f.y=l.y+.09,f.vx=l.nx*m+Math.random()-.5,f.vs=l.ns*m+Math.random()-.5,f.vy=.55+m*(.3+.57*Math.random()),f.profile=u,f.life=f.duration=u[1]*(.68+.46*Math.random()),f.size=u[2]*(.63+.72*Math.random())}}const{position:o,color:s,particle:r}=this.geo.attributes;let n=0;for(const l of this.pool){if(l.life<=0||(l.life-=e,l.life<=0))continue;const[u,,,p,h]=l.profile,f=Math.exp(-h*e);l.vx*=f,l.vs*=f,l.x+=l.vx*e,l.s+=l.vs*e,l.vy-=p*e,l.y+=l.vy*e;const m=l.life/l.duration,c=h>1.8;o.setXYZ(n,l.x,l.y,-l.s),s.setXYZ(n,u.r,u.g,u.b),r.setXYZ(n,l.size*(c?3.2-m*2.2:1),m*(c?.36:.88),c?0:Math.min(.95,Math.abs(l.vy)*.19)),n++}if(n)for(const l of[o,s,r])l.needsUpdate=!0;this.geo.setDrawRange(0,n)}}class $s{constructor(e){this.count=260;const t=new Ne;this.points=new dt(new Float32Array(this.count*36),3),this.points.setUsage(Lo),t.setAttribute("position",this.points),this.params=new dt(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new Ke(t,new Y({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,transparent:!0,side:Ue,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:o,s,yaw:r,road:n}=e,l=Math.cos(r),u=Math.sin(r),p=n.id===0||n.id===2||n.id===4||e.off>.15,h=P(e.slide+Math.abs(e.v)*.25+e.wheelspin*.65);if(!p&&h<.38){this.previous=null;return}const f=[];for(const m of[-.89,-.67,.67,.89]){const c=o+l*m-u*1.38,d=s-u*m-l*1.38;f.push([c,n.y(d,c)+.012,-d])}if(this.previous){let m=this.index*12;for(const c of[0,2])for(const[d,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(d?f:this.previous)[a+c];this.params.setXYZ(m,a,d?e.distance:this.previousDistance,t),this.points.setXYZ(m++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=f}}function Hs(i){const e=Math.cos(i.yaw),t=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const r=i.road.obstacles.get(s);if(r){for(const n of r)if(!(Math.abs(n.s-i.s)>3+n.radius||Math.abs(n.x-i.x)>3+n.radius))for(const l of[1.32,-1.32,0]){const u=i.x+l*t-n.x,p=i.s+l*e-n.s,h=Math.hypot(u,p)||.001,f=.94+n.radius-h;if(f<=0)continue;const m=u/h,c=p/h,d=m*t+c*e,a=m*e-c*t;i.x+=m*f,i.s+=c*f;const v=-(i.u*d+(i.v+i.omega*l)*a);if(v<=0)continue;const g=v*(n.material==="post"?1.02:1.16)/(1+(l*a)**2/i.inertia);i.u+=g*d,i.v+=g*a,i.omega=P(i.omega+g*l*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=P(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=d*i.bump,i.emit({type:"hit",x:n.x,s:n.s,y:i.road.y(n.s,n.x),material:n.material,speed:v,nx:m,ns:c,wheel:null}))}}}}const{abs:de,sign:ee,cos:bo,sin:Vt,atan2:Mt,tanh:Xs}=Math,Ys=[490,300,208,157,122];class Zs{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,wheelspin:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:ne.flatMap(e=>[-Pt,Pt].map(t=>({a:e,b:t,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const o=this.road,s=de(this.u),r=t.Space,n=t.KeyA||t.ArrowLeft,l=t.KeyD||t.ArrowRight,u=t.KeyW||t.ArrowUp,p=t.KeyS||t.ArrowDown,h=+!!l-+!!n;p&&!u&&this.u<.18&&(this.reverse=!0),u&&this.u>-.18&&(this.reverse=!1);const f=(this.reverse?u:p)||u&&p,m=(this.reverse?p:u)&&!f;this.braking=f||r?1:0,this.throttle=ge(this.throttle,m?1:0,10,e);const c=Mt(this.v+this.omega*ne[0],Math.max(4,s)),d=this.u>0&&h*c>.04;this.steer=ge(this.steer,h,h?d?9.4:6.4:9,e);const a=.46/(1+.012*s*s)+.047,v=this.u>0&&this.steer*c>0?Math.max(0,de(c)-.025):0;this.angle=this.steer*Math.min(.61,a+v*.89),this.slide=ge(this.slide,r?1:0,r?15:2.95,e);const g=bo(this.yaw),x=Vt(this.yaw);let b=0,M=0,z=0,C=0,A=0,F=0,D=0,B=0,$=0,k=0;const R=o.height(this.s);this.shift=Math.max(0,this.shift-e);const I=Ys[this.gear-1],W=Mt(de(this.v+this.omega*ne[1]),Math.max(4,s)),V=P((W-.03)/.14),N=(this.reverse?-3.5:7.85/(1+.03*s))*this.throttle*(1-.62*Vt(Math.PI*this.shift/.26)),G=P(this.slide*3.6)*this.throttle,oe=1-this.assist*.28*(1-G);let Me=0;if(o.id===0&&this.reverse&&this.u<.2)Me=.88+.06*P((4-s)/2);else if(o.id===0&&s<4&&de(this.x-o.x(this.s))>o.width-2){const y=o.slope(this.s),w=ee(this.x-o.x(this.s))*(x-y*g)/Math.hypot(1,y),_=P((w-.025)/.27),T=P((4-s)/2);Me=.94*(1-_)*T}for(const[y,w]of this.wheels.entries()){const{a:_,b:T}=w,L=_>0;o.contact(this.s+_*g-T*x,this.x+_*x+T*g,w);const j=P(w.height-R-(_*g-T*x)*o.grade(this.s),-.18,.23),U=w.initial?(j-w.travel)/e:0;w.travel=j,w.compression=j-this.heave-this.pitch*_+this.roll*T,B+=j*.25,$+=j*ee(T)*.25,k+=j*ee(_)*.25;const H=(L?-.5:.5)*this.ax*.51/2.8-ee(T)*this.ay*.51/3.08;w.load=this.mass*P((L?2.645:2.26)+H+P(7*w.compression+U*.39,-.68,.68),.35,5);const Z=w.mu*w.load/this.mass,ae=w.steering=Rs(this.angle,_,T),ke=bo(ae),_e=Vt(ae),vt=this.u-this.omega*T,ze=this.v+this.omega*_,me=vt*ke+ze*_e,Qe=ze*ke-vt*_e,gt=L?0:N*.5,xt=(f?L?3.5:2.4:0)+(!L&&r?6:0);w.initial||(w.spin=me,w.initial=!0),w.spin+=gt*e*51,w.spin=ee(w.spin)*Math.max(0,de(w.spin)-xt*e*51);const bt=w.spin-me;w.slip=Mt(Qe,Math.max(3,de(me)));const so=L?0:this.slide,It=-Z*Xs(13*w.slip/w.mu)*(1-.86*so),Wo=bt/(e*52),Bo=P((bt-.75)/3.5),io=!L&&!r&&!f&&!this.reverse?this.throttle*oe*P(s/8):0,$o=P((w.mu-.63)/.42),Ho=io*(.12+.15*Bo+.12*V+$o*.38*(1-this.assist*.44)),ao=Math.sqrt(Math.max(0,Z**2-It**2*(.91-Ho))),wt=P(Wo,-ao,ao),no=ee(It)*Math.min(de(It),Math.sqrt(Math.max(0,Z**2-wt**2)));w.spin=P(w.spin-wt*e*51,-53,53);const Xo=Math.max(0,6150/I-me),Yo=L||this.reverse?5:Math.min(Xo,1.4+s*.11+io*4.8*V);w.spin=me+P(w.spin-me,-(f||so>.1?55:5),Yo),!L&&!f&&!r&&!this.reverse&&(F+=.5*P((w.spin-me-1.5)/6)),w.rotation=(w.rotation-e*w.spin/ht)%(2*Math.PI),L||(A+=de(w.spin)*.5);const ro=wt*ke-no*_e,lo=no*ke+wt*_e;b+=ro,M+=lo,z+=_*lo-T*ro,D+=w.loose*.25;const Ft=(1-Me*P((w.depth-.12)/.23))*(w.depth*(.66+.043*this.speed)+w.depth**2*(1.15+.022*this.speed**2));C+=Ft,z+=T*Ft*P(this.u,-1,1)-_*Ft*P(this.v,-1,1),w.depth>.45&&(w.lastDepth??w.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=P(w.depth*this.speed*.074),this.pitchRate-=this.bump*.45*ee(_),this.rollRate-=this.bump*.65*ee(T),this.emit({type:"hit",x:w.x,s:w.s,y:w.height,material:w.material,speed:this.speed*.53,nx:g*ee(T),ns:-x*ee(T),wheel:y}),this.hitCooldown=.22),w.lastDepth=w.depth,w.spray-=e,w.spray<=0&&this.speed>2&&(w.depth>.04||de(Qe)>1||r||o.id===0||o.id===2)&&(this.emit({type:"spray",material:w.material,x:w.x,s:w.s,y:w.height,speed:this.speed,nx:g*ee(T)-x*ee(this.u),ns:-x*ee(T)-g*ee(this.u),wheel:y,depth:w.depth,slip:de(Qe)}),w.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=D,this.wheelspin=F;const Ee=o.grade(this.s),Ve=.19+.0012*s**2+.33*(1-this.throttle)*P(s/4)+C;this.ax=b-9.81*Ee*g*P(s)-ee(this.u)*Math.min(s/e,Ve),this.ay=M+9.81*Ee*x*P(s),this.omega+=e*(z/this.inertia-.31*this.omega),this.assist&&!r&&(this.omega+=e*this.assist*(1-.59*G)*(2.5*Mt(this.v,Math.max(s,3))*ee(this.u)-.57*this.omega)),this.omega=P(this.omega,-4,4),this.u+=(b+this.omega*this.v-9.81*Ee*g*P(s))*e,this.u=P(ee(this.u)*Math.max(0,de(this.u)-e*Ve),-50,50),this.reverse&&m&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+C/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(x*this.u+g*this.v)*e,this.s+=(g*this.u-x*this.v)*e,this.distance+=this.speed*e,this.bump=ge(this.bump,0,6,e),Hs(this),this.rollRate+=e*(63*(P(.008*this.ay-$*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(P(.005*this.ax+k*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(B-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const nt=I*A;if(!this.shift&&!this.reverse){const y=I*s,w=y+(1-V)*P(nt-y,0,650),_=this.gear+(w>5650&&this.gear<5?1:y<2190&&this.gear>1&&!r?-1:0);_!==this.gear&&(this.gear=_,this.shift=.26)}this.rpm=ge(this.rpm,P(nt+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:o}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:o.x(e),yaw:Math.atan(o.slope(e))})}}function Ks(){const i=[],e=[],t=[];for(let r=0;r<3;r++){const n=i.length/3;for(let l=0;l<=12;l++){const u=l/12;for(let p=0;p<=4;p++){const h=p/4,f=h-.5,m=Math.abs(f)*2,c=1.07*r+.31*Math.sin(11*u+r)+f*.63,d=f*(1.02+.13*Math.cos(19*u+r*5+f*4)),a=m*m*(.03+.038*Math.sin(15*u+2*r));if(i.push(d*Math.cos(c),u*(.99-.043*r)-a-.5,d*Math.sin(c)),e.push(r===1?1-h:h,u),p===4||l===12)continue;const v=n+l*5+p;t.push(v,v+1,v+5,v+1,v+6,v+5)}}}const s=new Ne;return s.setAttribute("position",new Pe(i,3)),s.setAttribute("uv",new Pe(e,2)),s.setIndex(t),s}const Qs=`
  varying vec3 p,base;
  varying float crownLight,seed;
  varying vec2 st;
  uniform float clockT,quality,chase;
  uniform vec3 eye,sun;
  void main(){
    vec3 center=instanceMatrix[3].xyz;
    float dist=distance(eye.xz,center.xz);
    float fade=1.-smoothstep(quality>2.?32.:20.,quality>2.?62.:40.,dist);
    vec2 sight=eye.xz-cameraPosition.xz;
    float t=clamp(dot(center.xz-cameraPosition.xz,sight)/max(dot(sight,sight),.01),0.,1.);
    float clearance=distance(center.xz,cameraPosition.xz+t*sight);
    if(fade<=0.||quality<2.||(chase>.5&&t<.93&&clearance<1.34+length(instanceMatrix[0].xyz)*.55)){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec3 local=position;
    float phase=dot(center.xz,vec2(.49,.23));
    float spread=.96+.15*sin(phase+uv.y*14.)+.08*sin(phase*3.+uv.y*32.);
    local.xz*=fade*spread;
    local.y+=.025*sin(uv.y*8.+phase)*length(local.xz);
    vec2 radial=mat2(instanceMatrix[0].xz,instanceMatrix[2].xz)*local.xz;
    float lit=dot(radial,sun.xz)*inversesqrt(.05+dot(radial,radial));
    p=(instanceMatrix*vec4(local,1.)).xyz;
    p.x+=uv.y*uv.y*(sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase))*min(.089,.009*instanceMatrix[1].y);
    base=instanceColor;
    base.r*=.90+.08*sin(phase+uv.x*4.);
    crownLight=.86+.15*lit+.08*abs(uv.x-.5);
    seed=phase;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`;function Js(i,e,t,o){const s=xe(53271+i*173+o*127+e.id*378),r=e.id;if(!(r===3&&o<0))for(let n=0;n<(r===3?2:4);n++){const l=i+5+n*11+s()*5,u=1.48+s()*3.6;if(o>0&&i/48%7===2&&Math.abs(l-i-24)<10)continue;const p=3+Math.floor(s()*5);for(let h=0;h<p;h++){const f=l+(s()-.5)*5,m=e.x(f)+o*(e.width+u+s()*1.55),c=e.y(f,m),d=.23+s()**2*.94;r===0?h%3===0?t.broken.add(m,c-.22,-f,1.6,d*.93,1.6,7431507,s()*6,0,(s()-.5)*.58):t.tree.add(m,c+d*.37,-f,d*.66,d,1,12045285,s()<.5?0:Math.PI):r===4?t.canopy.add(m,c+d*.39,-f,d*1.16,d,1,new Te(.25+s()*.49,1,.74),s()<.5?0:Math.PI):r===1?h%2===0&&t.broken.add(m,c-.11,-f,d,d*1.2,d,2103606,s()*6,0,(s()-.5)*1.43):t.foliage.add(m,c+d*.32,-f,d*1.66,d,1,s()>.5?12559481:16310961,s()<.5?0:Math.PI)}}}const Xt=2;class ei{constructor(e){this.u=e,e.reflectionMap={value:null},e.reflectionDepth={value:null},e.reflectionClip={value:new pe},e.reflectionVP={value:new pt},e.reflectionOn={value:0},this.camera=new Tt,this.camera.layers.set(Xt),this.normal=new E,this.anchor=new E,this.direction=new E,this.last=-1/0}draw(e,t,o,s,r){const n=this.u,l=n.quality.value,{road:u,s:p}=s;if(n.reflectionOn.value=0,l<2||u.id===3){this.target&&(this.target.dispose(),this.target=null,n.reflectionMap.value=null,n.reflectionDepth.value=null);return}const h=l===3?512:320,f=Math.round(h/Ao.clamp(o.aspect,.62,2.3)),m=n.clockT.value;if(!this.target)this.target=new De(h,f,{colorSpace:jt,depthTexture:new St(h,f)}),n.reflectionDepth.value=this.target.depthTexture,n.reflectionMap.value=this.target.texture;else if(this.target.width===h&&this.target.height===f&&this.region===u.id&&this.time===n.tod.value&&this.beams===n.beams.value&&r>0&&m>=this.last&&m-this.last<(l===3?.032:.059)&&this.cameraPosition.distanceToSquared(o.position)<1){n.reflectionOn.value=1;return}this.target.setSize(h,f);const c=u.bank(p),d=this.normal.set(-c,1,u.grade(p)-c*u.slope(p)).normalize(),a=this.anchor.set(u.x(p),u.height(p),-p),v=this.camera;v.position.copy(o.position).sub(a).reflect(d).add(a),v.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(d),o.getWorldDirection(this.direction).reflect(d),v.lookAt(this.direction.add(v.position)),v.fov=Math.min(o.fov+14,125),v.aspect=o.aspect,v.near=.14,v.far=510,n.reflectionClip.value.set(v.near,v.far),v.updateProjectionMatrix(),v.updateMatrixWorld();const g=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t.scene,v)}finally{e.setRenderTarget(g)}n.reflectionVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),n.reflectionOn.value=1,this.last=m,this.region=u.id,this.time=n.tod.value,this.beams=n.beams.value,this.cameraPosition??=new E,this.cameraPosition.copy(o.position)}}class ti{constructor(e,t){this.u=e,this.inactive=new St(1,1),this.inactive.compareFunction=ho,this.inactive.needsUpdate=!0,e.sunDepth.value=this.inactive,this.camera=new as(-48,48,48,-48,.5,280),this.camera.layers.set(1),this.solid=new zt({side:Ue,colorWrite:!1}),this.leaves=new Map;for(const[,o]of[t.tree,t.canopy,t.crown,t.broadleaf].filter(Boolean))this.leaves.set(o,new Y({uniforms:o.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{SUN_DEPTH:1},side:Ue,colorWrite:!1}));this.center=new E,this.anchor=new E,this.dir=new E,this.valid=!1}draw(e,t){const{u:o,camera:s}=this,r=o.quality.value;if(r<2||o.tod.value===2){o.sunPixel.value=0,o.sunDepth.value=this.inactive,this.valid=!1,r<2&&this.target&&(this.target.dispose(),this.target=null);return}const n=r===3?1536:1024;if(this.center.copy(o.eye.value),this.center.x+=o.facing.value.x*16,this.center.z+=o.facing.value.y*16,this.valid&&this.anchor.distanceToSquared(this.center)<144&&this.dir.equals(o.sun.value)&&this.target.width===n)return;if(!this.target||this.target.width!==n){this.target?.dispose();const h=new St(n,n);h.compareFunction=ho,h.minFilter=h.magFilter=Lt,this.target=new De(n,n,{depthTexture:h,format:Ro})}this.dir.copy(o.sun.value),this.anchor.copy(this.center),s.position.copy(this.center).addScaledVector(this.dir,145),s.lookAt(this.center),s.updateProjectionMatrix(),s.updateMatrixWorld();const l=o.sunView.value;l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);for(const h of[12,13]){const f=l.elements[h]*n*.5;s.projectionMatrix.elements[h]+=(Math.round(f)-f)*2/n}l.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const u=[];let p=!0;e.setRenderTarget(this.target);try{for(const h of t.parts.values())for(const f of h.children){if(!f.layers.test(s.layers))continue;const m=this.leaves.get(f.material);if(m){const c=m.uniforms;p&&=!!(c.atlas||c.plants).value.image?.width}u.push([f,f.material]),f.material=m||this.solid}e.render(t.scene,s)}finally{for(const[h,f]of u)h.material=f;e.setRenderTarget(null)}o.sunDepth.value=this.target.depthTexture,o.sunPixel.value=1/n,this.valid=p}}const oi=""+new URL("0-Dj41NyfF.webp",import.meta.url).href,si=""+new URL("1-Bb4pFIlr.webp",import.meta.url).href,ii=""+new URL("2-BAv-SsqQ.webp",import.meta.url).href,ai=""+new URL("3-CK0YR9QT.webp",import.meta.url).href,ni=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,ri=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,li=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,ci=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,hi=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,fi=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,di=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,pi=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,ui=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,mi=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,vi=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,gi=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,xi=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,bi=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,wi=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,yi=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Mi=""+new URL("jungle-D9I0W9EY.webp",import.meta.url).href,ki=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,_i=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,zi=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,Si=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,Ti=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Pi=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,Di=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,Ri=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,Ci=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,Ai=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,Li=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,ji="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",qi=Object.assign({"./art/0.webp":oi,"./art/1.webp":si,"./art/2.webp":ii,"./art/3.webp":ai,"./art/4.webp":ni,"./art/asphalt_02-Diffuse.webp":ri,"./art/asphalt_02-arm.webp":li,"./art/asphalt_02-nor_gl.webp":ci,"./art/brown_mud_03-Diffuse.webp":hi,"./art/brown_mud_03-arm.webp":fi,"./art/brown_mud_03-nor_gl.webp":di,"./art/canopy.webp":pi,"./art/clean_asphalt-Diffuse.webp":ui,"./art/clean_asphalt-arm.webp":mi,"./art/clean_asphalt-nor_gl.webp":vi,"./art/forest_floor-Diffuse.webp":gi,"./art/forest_floor-arm.webp":xi,"./art/forest_floor-nor_gl.webp":bi,"./art/grass.webp":wi,"./art/house.webp":yi,"./art/jungle.webp":Mi,"./art/leather_red_02-nor_gl.webp":ki,"./art/pine_bark-Diffuse.webp":_i,"./art/pine_bark-arm.webp":zi,"./art/pine_bark-nor_gl.webp":Si,"./art/routes.webp":Ti,"./art/snow_02-Diffuse.webp":Pi,"./art/snow_02-arm.webp":Di,"./art/snow_02-nor_gl.webp":Ri,"./art/snow_floor-Diffuse.webp":Ci,"./art/snow_floor-arm.webp":Ai,"./art/snow_floor-nor_gl.webp":Li}),$e=i=>qi["./art/"+i+".webp"],Ii=new tt;function He(i,e=!1){const t=Ii.load($e(i));return t.colorSpace=e?jt:ns,t.wrapS=t.wrapT=Kt,t.anisotropy=8,t}function wo(i){return[He(i+"-Diffuse",!0),He(i+"-nor_gl"),He(i+"-arm")]}class Fi{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const r of new Set(this.maps))r.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],o=wo(t),s=e===0?wo("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((r,n)=>this.u[r].value=this.maps[n])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function Ui(i){const e=new tt().load($e("house"));e.anisotropy=4;const t=new Y({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Ue,blending:qo,vertexShader:`
    varying vec3 p;varying vec2 coord;varying float phase;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      phase=dot(center.xz,vec2(.73,.41));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:J+`
    varying vec3 p;varying vec2 coord;varying float phase;
    void main(){
      float t=clockT;
      float h=coord.y;
      float pulse=.92+.17*sin(t*4.7+phase)+.09*sin(t*11.-phase);
      // Advect the hot core and cooler envelope at different rates.
      vec2 flow=vec2(coord.x*7.+phase-h*h*1.5,h*4.-t*1.36+phase);
      float roll=fb(flow*.82+vec2(.31*t,0.));
      flow.x+=(roll-.5)*(.68+2.8*h);
      float fingers=fb(flow*vec2(3.6,.72)+roll);
      float fuel=.55*fb(flow*vec2(1.45,1.)+vec2(0.,-t*.47))+.45*fingers;
      float lateral=abs(coord.x-.49-.095*h*h+.11*(roll-.5));
      float limit=1.-smoothstep(.26,.49,abs(coord.x-.5));
      float mask=limit*smoothstep(.0,.12,h)*(1.-smoothstep(.76,1.,h));
      float temp=fuel+.34+.13*(pulse-1.)-h*.7-.49*lateral+.19*(roll-.5);
      float veil=smoothstep(.19,.52,temp)*mask;
      float amber=smoothstep(.43,.66,temp)*mask;
      float core=smoothstep(.61,.81,temp)*mask;
      vec3 c=vec3(.29,.023,.002)*veil+vec3(1.24,.19,.013)*amber+vec3(.65,.91,.33)*core;
      float d=distance(cameraPosition,p);
      gl_FragColor=vec4(c*pulse,exp(-d*.023)*smoothstep(.6,3.6,d));
    }`}),o=new Y({uniforms:i,transparent:!0,depthWrite:!1,side:Ue,forceSinglePass:!0,vertexShader:t.vertexShader,fragmentShader:J+`
      varying vec3 p; varying vec2 coord; varying float phase;
      void main(){
        vec2 uv=coord;
        float h=uv.y;
        float t=clockT;
        float d=distance(p,cameraPosition);
        vec2 path=vec2((uv.x-.5)*4.8-h*h*1.18,h*5.-t*.36)+phase;
        vec2 curl=vec2(fb(path),fb(path+vec2(7.1,.13*t)))-.5;
        float cloud=fb(path*1.43+curl*2.8+vec2(0.,-t*.14));
        float lateral=uv.x-.5-.12*h+.24*curl.x;
        float core=1.-smoothstep(.025+.07*h,.14+.38*h,abs(lateral));
        float mask=smoothstep(.0,.12,h)*(1.-smoothstep(.51,1.,h))*
                   (1.-smoothstep(.29,.5,abs(uv.x-.5)));
        float alpha=mask*core*smoothstep(.14,.72,cloud)*smoothstep(2.,9.,d)*exp(-.011*d);
        vec3 soot=mix(vec3(.074,.068,.085),mist*.68,sat(.85-cloud+curl.y));
        vec3 hot=vec3(1.,.32,.06)*exp(-5.3*h)*(.82+curl.x);
        gl_FragColor=vec4(radiance(soot+hot),.81*alpha);
      }`}),s=new Y({uniforms:{...i,atlas:{value:e}},vertexShader:`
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
    }`});return{hut:[new Fe,s],fire:[new Re,t],smoke:[new Re,o],hay:[new rs(.5,.8,4,10),s],wheel:[new Be(.435,.065,5,20),s]}}function Ni(i,e,t,o,s,r){for(let n=0;n<11;n++){const l=i+o()*48,u=e.x(l)+s*(8+o()*18),p=2.8+o()**2*8.5,h=e.y(l,u);ys(r,i,s,l,u,h,p),t.fire.add(u,h+p*.39,-l,5+o()*9,p,1,16777215),n%3===0&&t.smoke.add(u,h+p*1.45,-l,9+p*1.37,p*2.66,1,16777215),t.glow.add(u,h+p*.36,-l,16,11,1,11675395)}}function Ei(i,e,t,o,s,r){for(let n=-5;n<=5;n++){const l=n*1.6;if(s.box.add(i,e+.34,t+l,.145,1.48,.142,6832937,0,.24*(r()-.5),.2*(r()-.5)),!(n===5||n===0))for(const u of[.34,.74])s.box.add(i-o*.05,e+u,t+l+.8,.104,.116,1.71,9858370,0,.1*(r()-.5))}}function Vi(i,e,t,o){for(let s=0;s<5;s++)o.box.add(i,e+s*.18,t,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,e+1.24,t+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,e+1.52,t,.23,.22,1.58,11635292),o.box.add(i,e+1.14,t,.03,.77,.03,2429960)}function Oi(i,e,t,o){o.box.add(i,e+.58,t,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let r=0;r<3;r++)o.box.add(i+s*(.66+r*.05),e+.77+r*.16,t,.09,.13,2.41,10710850);o.box.add(i+.38*s,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const r of[-.85,.85]){o.wheel.add(i+s*.85,e+.43,t+r,1,1,1,65280,1.57);for(let n=0;n<5;n++)o.box.add(i+s*.85,e+.43,t+r,.063,.87,.04,7952194,0,n*.63)}}}function Gi(i,e,t,o,s,r,n){const l=(p,h)=>{const f=e.x(h)+p*s;return[f,e.y(h,f),-h]},u=Math.abs(i/48+(s===1?0:3))%6;if(u<3){const p=i+19+o()*6,[h,f,m]=l(13,p),c=-Math.atan(e.slope(p)),d=6.9,a=7.2+u*.85;n(h,p,3.65,"wood");const[v,g,x]=l(6.35,p+4);t.trunk.add(v,g+1.16,x,.14,2.47,.14,5849640),t.box.add(v,g+2.4,x,.23,.41,.23,16760425),t.glow.add(v,g+2.4,x,5,5,1,16754517);for(let D=-6;D<=6;D++)n(e.x(p+D)+s*6.6,p+D,.1,"wood");t.hut.add(h,f+1.32,m,d,3.35,a,0,c),t.hut.add(h,f-.04,m,d+.14,.77,a+.14,65280,c);for(let D=0;D<11;D++)t.hut.add(h,f+3+D*.2,m,d*(1-D/11),.227,a,65280,c);for(const D of[-1,1])t.hut.add(h+D*1.91*Math.cos(c),f+3.99,m-D*1.91*Math.sin(c),4.67,.192,a+.94,16711680,c,0,-D*.555);t.box.add(h+1.2,f+5.1,m+.8,.66,1.76,.66,8938835),t.box.add(h+1.2,f+6,m+.8,.76,.16,.76,5848626);const b=Math.abs(Math.floor(i/48)+ +(s<0))%3,M=(D,B,$,k,R,I,W,V=0,N=0)=>{t.box.add(h-s*D*Math.cos(c)+$*Math.sin(c),f+B,m+s*D*Math.sin(c)+$*Math.cos(c),k,R,I,W,c,V,N*s)};for(const D of[-1,1])M(3.49,1.62,D*(a*.5-.16),.19,2.89,.24,6439207),M(3.86,2.89,D*(a*.5+.18),.19,.34,.2,5715237);if(M(3.91,2.81,0,.15,.18,a+.95,9527350),b===0){M(4.16,.27,0,1.55,.42,2.32,6963753),M(4.99,.11,0,.32,.23,2.31,9790527),M(4.14,2.41,0,1.97,.14,2.85,5781280,0,.2),M(3.47,1.36,0,.13,2.13,1.16,3811095);for(const D of[-1,1])M(4.69,1.39,D*.98,.105,2.05,.105,11895115),M(4.21,1.04,D*.98,1.37,.103,.14,10843977)}else if(b===1){M(1.3,.96,a*.5+1.13,3.95,2.84,2.36,6899506),M(1.26,2.63,a*.5+1.05,4.67,.19,3.14,4270618,0,.19);for(let D=0;D<7;D++)M(3.31,1.27,a*.5+.23+D*.31,.08,2.26,.24,D%2?8804665:9987908)}else{for(let D=-2;D<=2;D++)M(3.65,2.91,D*1.73,.89,.16,.16,6896929);M(3.66,.57,0,.46,.33,a+.35,9329203)}r.push([h,p,6,9]);const[z,C,A]=l(6.6,p);Ei(z,C,A,s,{box:{add:(D,B,$,...k)=>t.box.add(D+e.x(-$)-e.x(p),B+e.height(-$)-e.height(p),$,...k)}},o),Vi(...l(8.7,p-7.5),t),Oi(...l(7.7,p+10),t)}for(let p=0;p<4;p++){const h=i+o()*48,[f,m,c]=l(20+o()*16,h);t.hay.add(f,m+.74,c,3.55,1.87,3.4,255),t.box.add(f,m+2.33,c,.081,1.33,.081,5718823),r.push([f,h,3,4])}}function Wi(i,e,t){const o=s=>new E(e.x(s)-e.width-.31,e.height(s)-e.bank(s)*e.width+.67,-s);for(let s=i;s<i+48;s+=3){const r=o(s),n=o(s+3),l=n.clone().sub(r);t.box.add(r.x,r.y-.32,r.z,.116,.92,.116,8222583);for(const u of[0,.13])t.box.add(r.x+l.x*.5,r.y+l.y*.5+u,r.z-1.5,.093,.13,l.length()+.045,11183260,-Math.atan(l.x/3),Math.atan(l.y/3))}}function Bi(i,e,t,o,s){const r=i+24,n=e.x(r)+e.width+6,l=e.y(r,n),u=-r,p=e.id===3,h=e.id===1,f=Math.abs(Math.floor(i/336))%3,m=p?6.8:4.7;o(n,r,m*.49,p?"rock":"wood"),s.push([n,r,4,m]);const c=p?[15718062,14595728,15789017][f]:h?4535855:[9069883,6571051,7880756][f];if(p){t.box.add(n-m*.5-.77,l+.21,u,1.84,.19,6.63,14929849);for(let d=-3;d<=3;d++)t.box.add(n-m*.5-1.6,l+.79,u+d,.048,1.06,.048,4209463);if(t.box.add(n-m*.5-1.6,l+1.31,u,.07,.066,6.1,4405553),f!==2){t.box.add(n+.42,l+4.62,u+.56,m-.94,2.84,4.67,c),t.box.add(n+.42,l+6.03,u+.56,m-.19,.24,5.25,16777215);for(const d of[-.52,1.56])t.box.add(n-m*.5+.84,l+4.62,u+d,.18,1.75,1.91,4543587)}}else{const d=n-m*.5;t.box.add(d-.78,l+.28,u,1.75,.19,6.65,6374963);for(const a of[-1,0,1])t.box.add(d-1.47,l+1.47,u+2.94*a,.14,2.52,.14,c),e.id===4&&t.trunk.add(d-1.47,l-.28,u+2.94*a,.36,1.13,.36,4470058);t.box.add(d-.87,l+2.73,u,2.04,.14,6.8,e.id===0?14872058:5455402,0,0,.15),f!==1&&t.box.add(n+.62,l+4.21,u+1.56,.46,2.09,.51,7031096)}if(t.box.add(n,l+.83,u,m,4.6,6.2,c),t.box.add(n,l+3.18,u,m+1,.29,7,p?15590875:4470057),!p)for(const d of[-1,1])t.box.add(n+d*1.35,l+3.79,u,3.14,.16,7.2,h?2367522:6444358,0,0,-d*.42),e.id===0&&t.box.add(n+d*1.35,l+3.95,u,3.22,.16,7.3,14805749,0,0,-d*.42);for(let d=-1;d<=1;d++)t.box.add(n-m/2-.05,l+1.85,u+d*1.82,.13,1.27,1.54,2432794),t.box.add(n-m/2-.13,l+1.85,u+d*1.82,.05,1.09,1.35,h?1381143:16761975),t.box.add(n-m/2-.18,l+1.85,u+d*1.82,.09,1.14,.07,3286046)}function $i(i,e,t){const o=[],s=[],r=[],n=[],l=[],u=i.width,p=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(d=>u+d-.94),h=[...p.map(d=>-d).reverse(),...Array.from({length:25},(d,a)=>u*(a/12-1)),...p],f=h.length;for(let d=0;d<=t;d++){const a=e+d,v=i.bank(a),g=i.grade(a)-v*i.slope(a),x=i.bank(a+.5)-i.bank(a-.5);for(const b of h){n.push(-v,g+x*b);const M=i.x(a)+b,z=o.length/3;o.push(M,i.y(a,M),-a),s.push(b,a),r.push(i.water(a,b),i.ice(a,b),i.defect(a,b)),d&&b!==h[0]&&l.push(z-f-1,z-f,z,z-f-1,z,z-1)}}const m=new Ne;m.setAttribute("position",new Pe(o,3)),m.setAttribute("uv",new Pe(s,2)),m.setAttribute("surfaceState",new Pe(r,3)),m.setAttribute("gradient",new Pe(n,2)),m.setIndex(l),m.computeVertexNormals();const c=m.attributes.normal;for(const d of[e,e+t])for(const[a,v]of h.entries()){const g=i.x(d)+v,x=i.y(d,g+.5)-i.y(d,g-.5),b=i.y(d+.5,g)-i.y(d-.5,g),M=Math.hypot(x,1,b);c.setXYZ((d-e)*f+a,-x/M,1/M,b/M)}return m}function Hi(){const e=new Uint8Array(1048576),t=xe(214748),o=new Float32Array(512*512),s=(u,p)=>(u&511)+((p&511)<<9),r=u=>u*u*(3-2*u);for(const[u,p]of[[32,.3],[16,.24],[8,.17],[4,.15],[2,.09],[1,.05]]){const h=512/u,f=Float32Array.from({length:h*h},()=>t()*2-1),m=(c,d)=>f[c%h+d%h*h];for(let c=0;c<512;c++)for(let d=0;d<512;d++){const a=Math.floor(d/u),v=Math.floor(c/u),g=r(d%u/u),x=r(c%u/u),b=m(a,v)*(1-g)+m(a+1,v)*g,M=m(a,v+1)*(1-g)+m(a+1,v+1)*g;o[s(d,c)]+=p*(b*(1-x)+M*x)}}const n=u=>Math.max(0,Math.min(255,Math.round(128+u*127)));for(let u=0;u<512;u++)for(let p=0;p<512;p++){const h=s(p,u);e[4*h]=n((o[s(p+1,u)]-o[s(p-1,u)])*2.65),e[4*h+1]=n((o[s(p,u+1)]-o[s(p,u-1)])*2.65),e[4*h+2]=n(o[h]*1.5),e[4*h+3]=t()*255}const l=new Do(e,512,512);return l.wrapS=l.wrapT=Kt,l.generateMipmaps=!0,l.minFilter=Co,l.magFilter=Lt,l.needsUpdate=!0,l}function Xi(i){return new Y({uniforms:{...i,grains:{value:Hi()}},side:Ue,vertexShader:`attribute vec2 gradient;varying vec2 slope;attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){slope=gradient;state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:J+`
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
    }`})}function Ot(i){const e=xe(i),t=[],o=new E(0,1,0);function s(u,p,h,f,m=4){const c=p.clone().sub(u),d=u.clone().lerp(p,.5),a=new Ze(f,h,c.length(),m,1,!0);a.applyQuaternion(new Io().setFromUnitVectors(o,c.normalize())),a.translate(d.x,d.y,d.z),t.push(a)}let r=new E,n=.023;for(let u=0;u<10;u++){const p=r.clone().add(new E((e()-.5)*.009,.1,(e()-.5)*.01)),h=.014-.00125*u;s(r,p,n,h,10),n=h;for(let f=0;f<(u<2?1:4);f++){const m=r.clone().lerp(p,e()),c=e()*Math.PI*2,d=(.025+e()*.097)*(u<3?.38:1),a=new E(Math.cos(c),e()*.77-.38,Math.sin(c)).multiplyScalar(d),v=m.clone().add(a);if(s(m,v,.0036,85e-5),d>.065){const g=m.clone().lerp(v,.58);a.applyAxisAngle(o,.68).multiplyScalar(.48),a.y+=.011,s(g,g.clone().add(a),.0015,3e-4)}}r=p}const l=No(t);return t.forEach(u=>u.dispose()),l}const yo=new pt,Mo=new Io,Yi=new E,Zi=new E;class Ki{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,o,s,r,n,l,u=0,p=0,h=0){Mo.setFromEuler(new cs(p,u,h,"YXZ")),yo.compose(Zi.set(e,t,o),Mo,Yi.set(s,r,n)),this.items.push([yo.clone(),new Te(l).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new Fo(this.geo,this.mat,this.items.length);return this.items.forEach(([t,o],s)=>{e.setMatrixAt(s,t),e.setColorAt(s,o)}),e}}function Qi(i){const e=new tt().load($e(4)),t=new Y({uniforms:i,vertexShader:`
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
    }`}),o=`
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
    }`,s=new Y({uniforms:{...i,wood:{value:He("pine_bark-Diffuse",!0)},bump:{value:He("pine_bark-nor_gl")},arm:{value:He("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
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
      if(region==2.){
        float scars=smoothstep(.58,.76,fb(vec2(st.x*8.,st.y*16.))+.24*n(st*vec2(55.,220.)));
        c=mix(vec3(.86,.82,.73)*(.69+.43*mat.r),vec3(.13,.092,.065),scars);
      }
      float shade=.26+.74*shadow(p);
      c*=ambient*.62+illuminate(p)+sunlight*shade*max(dot(normal,sun),0.)*(1.-mat.g*.53);
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),r=new Y({uniforms:i,vertexShader:`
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
      }`}),n=new Y({uniforms:{...i,plants:{value:new tt().load($e("canopy"))}},vertexShader:o,fragmentShader:J+`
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
    }`}),l=new Y({uniforms:{...i,atlas:{value:e}},vertexShader:o,fragmentShader:J+`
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
    }`}),u=new Y({uniforms:{...i,atlas:{value:new tt().load($e("grass"))}},vertexShader:o,fragmentShader:J+`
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
    }`}),p=new Y({transparent:!0,blending:qo,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:J+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),h=new Fe,f=new Re,m=new ls(.5,3),c=m.attributes.position;for(let b=0;b<c.count;b++){const M=c.getX(b),z=c.getY(b),C=c.getZ(b),A=1+.14*Math.cos(M*13+C*6)+.085*Math.sin(16*z-C*11);c.setXYZ(b,M*A,z*A,C*A)}const d=m.attributes.normal,a=new E,v=new E;for(let b=0;b<c.count;b++){a.fromBufferAttribute(c,b).normalize();const M=.14*Math.sin(a.x*6.5+a.z*3),z=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*M,8*z,-3*M-5.5*z),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),d.setXYZ(b,a.x,a.y,a.z)}const g=Ks(),x=b=>[g,new Y({uniforms:b.uniforms,vertexShader:Qs,fragmentShader:b.fragmentShader,side:Ue})];return{crown:x(l),broadleaf:x(n),branches:[Ot(377),s],snag:[Ot(521),t],broken:[Ot(4534),t],foliage:[f,u],post:[h,r],box:[h,t],tree:[f,l],canopy:[f,n],trunk:[new Ze(.21,.5,1,9),s],rock:[m,t],glow:[f,p]}}function Ji(i,e,t){const o=i+21,s=e.x(o)+5.4,r=e.y(o,s),n=-o;t.box.add(s,r+3.1,n,.123,7,.123,4470834),t.box.add(s-.72,r+6.53,n,1.6,.066,.085,4999494,0,0,-.17),t.box.add(s-1.39,r+6.58,n,.59,.15,.23,2366748),t.box.add(s-1.39,r+6.48,n,.47,.06,.2,16763761),t.glow.add(s-1.39,r+6.44,n,6,6,1,16749120),t.glow.add(s-1.39,r+6.45,n,1.35,1,1,16768656)}const Se=48;class ea{constructor(e){this.u=e,this.scene=new Uo;const t=Ts(e,$e("routes"));t.layers.enable(Xt),this.scene.add(t),this.reflections=new ei(e),this.silhouettes=new Map,this.maps=new Fi(e),this.types={...Qi(e),...Ui(e)},this.sunDepth=new ti(e,this.types),this.surface=Xi(e),this.parts=new Map;const o=document.createElement("canvas");o.width=o.height=768,this.ctx=o.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new Jt(o),this.shadowFrom=1/0}clear(){this.sunDepth.valid=!1;for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const o of t.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const o=e*Se,s=xe(e*37548271+13656+332*t.id),r=new le;r.add(new Ke($i(t,o,Se),this.surface)),r.road=t;const n=[];t.obstacles.set(e,n);const l=(f,m,c,d)=>n.push({x:f,s:m,radius:c,material:d}),u=r.lamps=[];if(t.id===0)for(let f=Math.ceil((o-21)/32);f*32+21<o+Se;f++){const m=(f%12+12)%12;m!==4&&m!==9&&m!==10&&u.push(21+f*32)}else t.id!==2&&e%4===0&&u.push(o+21);r.sources=[],r.fires=[];for(const f of u){const m=t.x(f)+5.4;l(m,f,.11,"metal"),r.sources.push(new E(m-1.39,t.y(f,m)+6.44,-f))}const p={};for(const[f,m]of Object.entries(this.types))p[f]=new Ki(...m);const h=r.shadows=[];for(const f of u)Ji(f-21,t,p);if(t.id!==2&&e%7===2&&Bi(o,t,p,l,h),t.id===3)for(let f=o;f<o+48;f+=.42)l(t.x(f)-t.width-.31,f,.065,"rail");t.id===3&&Wi(o,t,p);for(const f of[-1,1]){const m=xe(o*71+f*233+415);Js(o,t,p,f),t.id===1&&Ni(o,t,p,s,f,r.fires),t.id===2&&Gi(o,t,p,s,f,h,l);const c=t.profile.count;for(let d=0;d<c;d++){const a=o+s()*Se;let v=1.86+s()**1.32*32;if(t.id===3&&f===-1){if(d>1)continue;v=1.25}t.id===2&&v<15&&Math.abs(e+(f===1?0:3))%6<3&&(v+=15),t.id===0&&(v+=1.38+(f<0&&e%11===5?18:0)),f>0&&e%7===2&&t.id!==2&&Math.abs(a-o-24)<10&&v<12&&(v+=12),t.id===4&&e%6===3&&(v+=8);const g=t.x(a)+f*(t.width+v),x=t.profile.height+s()*t.profile.range,b=t.id===1&&d%3===1,M=t.id===3&&f>0&&d%3===1,z=x*(M?.135:b?.34:t.profile.crown)*(.74+s()*.45),C=t.y(a,g)-.22;l(g,a,x*.013,"wood");const A=.64+s()*.36;if(t.id===1&&v<10&&!b){const F=d%2?p.snag:p.broken,D=d%5===0?x*.46:x;F.add(g,C,-a,x,D,x,2235190,s()*6.28,0,(A-.81)*.44),h.push([g,a,D,.8]);continue}if(t.id===0&&v<13&&d%6===2){p.broken.add(g,C,-a,x*1.08,x*.76,x*1.08,14078922,s()*6,0,(A-.78)*.38),h.push([g,a,x*.76,.51]);continue}if(v<12&&t.id!==3&&(p.branches.add(g,C,-a,x*.61,x*(t.id===4?.77:.69),x*.61,4401441,m()*6),p.trunk.add(g,C+x*.157,-a,x*.027,x*.36,x*.027,3680542)),v<17&&(t.id!==1||b)&&(t.id!==3||M)){const F=t.id===4&&d%7!==0,D=F?new Te(A,1,d%2?.01:.12):new Te(A,A*(t.id===2?.55+.45*m():1),b||M?.05:A);(F?p.broadleaf:p.crown).add(g,C+x*.5,-a,z*(.96+.22*m()),x,z,D,m()*Math.PI)}if(t.id===4&&d%7!==0){p.canopy.add(g,C+x*.48,-a,z,x,1,new Te(A,1,d%2?.01:.12),s()<.5?0:Math.PI),h.push([g,a,x,z]);continue}p.tree.add(g,C+x/2,-a,z,x,1,new Te(A,A*(t.id===2?.55+s()*.45:1),b||M?.05:A),s()>.5?0:Math.PI),h.push([g,a,x,z])}for(let d=0;d<(t.id===2?0:t.id===3?15:36);d++){const a=o+s()*Se,v=t.x(a)+f*(t.width+1.23+s()**2*9),g=.3+s()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(g>1&&t.id!==0&&l(v,a,.41*g,"rock"),t.id===0){s();continue}p.rock.add(v,t.y(a,v)-.21,-a,g,g*(t.id===4?.68:.91),g*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],s()*3)}if(t.id===4||t.id===0){const d=xe(8371*e+f*5363);for(let a=0;a<(t.id===4?81:17);a++){const v=o+48*d(),g=t.x(v)+f*(t.width+1.13+d()**2*7),x=t.id===4?.63+d()**2*3.8:1.05+d()**2*3.42,b=t.y(v,g)+x*(t.id===4?.36:.41);t.id===4?p.canopy.add(g,b,-v,x*(.54+d()*.33),x,1,new Te(.26+d()*.54,1,a%4?.8:.31),d()<.5?0:Math.PI):p.tree.add(g,b,-v,x*.58,x,1,13359854,d()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const d=xe((e*33+f)*735859),a=t.id===2;for(let v=0;v<(a?114:t.id===1?62:f>0?34:5);v++){const g=o+d()*Se,x=a?d()**2*5+.42:t.id===1?.91+d()*6:f>0?d()**2*16+1.4:1.55,b=t.x(g)+f*(t.width+x),M=a?.29+d()*.49:t.id===1?.4+d()*.98:.84+d()*1.85,z=t.y(g,b),C=t.id===3?Math.min(M*.43,Math.abs(z-t.y(g,b-f*M*.65))):0,A=z+M*(a?.27:.115)-C*.5;p.foliage.add(b,A,-g,M*(a?1.52:1.32),M+C,1,d()>.5?16772825:13548698,d()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&f===-1))for(let d=0;d<Se;d+=12){const a=o+d,v=t.x(a)+f*(t.width+.37),g=t.y(a,v);l(v,a,.056,"post"),p.post.add(v,g+.25,-a,.133,1.32,.133,f===1?16733216:16769925,-Math.atan(t.slope(a)))}}for(const[f,m]of Object.entries(p)){const c=m.mesh();c&&(c.userData.near=["crown","broadleaf","branches"].includes(f),c.layers.enable(Xt),!c.material.transparent&&f!=="foliage"&&c.layers.enable(1),r.add(c))}this.scene.add(r),this.parts.set(e,r)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const o=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,r]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],n=document.createElement("canvas");n.width=94,n.height=188;const l=n.getContext("2d");return l.drawImage(o,s,0,r,o.height,0,0,94,188),l.globalCompositeOperation="source-in",l.fillStyle="#121a28b4",l.fillRect(0,0,94,188),this.silhouettes.set(e,n),n}shadows(e){const{ctx:t,u:o}=this,s=o.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const r=o.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=r||o.quality.value<2?e.s:1/0,o.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const n=-s.x/(s.y+.24),l=s.z/(s.y+.24);for(const u of this.parts.values())for(const[p,h,f,m]of u.shadows){if(Math.abs(h-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(p,h,m*.32,m*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(p,h),t.rotate(Math.atan2(l,n));const c=f*Math.hypot(n,l);if(r&&m>1.5&&f>6){t.rotate(Math.PI*.5),t.drawImage(r,-m*.54,-c,m*1.08,c),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(c*.59,0,c*.41,m*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,c*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const o=Math.floor(e.s/Se),s=[4,6,8,9][t];this.u.rangeLimit.value=[174,257,342,390][t];const r=Math.cos(e.yaw)<-.3?4:s,n=Math.cos(e.yaw)<.3?s:4;for(const m of this.parts.keys())(m<o-n||m>o+r)&&this.remove(m);for(let m=o-n;m<=o+r;m++)this.parts.has(m)||this.generate(m,e.road);for(const[m,c]of this.parts)for(const d of c.children)d.userData.near&&(d.visible=t>=2&&Math.abs((m+.5)*Se-e.s)<(t===3?102:83));const l=this.u.street.value;let u=0,p=0;for(let m=o-2;m<=o+2;m++)for(const c of this.parts.get(m).sources){const d=c.z+e.s;Math.abs(d)>66||u>=l.length||(l[u++].copy(c),p+=Math.exp(-.019*(d*d+(c.x-e.x)**2)))}for(;u<l.length;)l[u++].set(0,-1e3,0);this.u.lampWarmth.value=p,e.road.id===1?Ms(this.u,this.parts,e.s):this.u.fireWarmth.value=0,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const h=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),f=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(f*768+h)*4]/255}}function ta(i){const e=xe(132),t=new Ne;t.setAttribute("position",new dt(Float32Array.from({length:3*4500},e),3));const o=new Y({uniforms:{...i,travel:{value:new E}},depthWrite:!1,transparent:!0,vertexShader:J+`
    uniform vec3 travel;
    varying vec4 tint;
    varying vec2 axis;
    varying float stretch,ember;
    void main(){
      vec3 size=vec3(31.,14.,40.);
      float phase=clockT*(1.4+position.y*2.5)+17.*position.z;
      vec2 turn=vec2(cos(phase),sin(phase));
      bool fire=region==1., rain=region==4., leaf=region==2.;
      bool spark=fire&&position.y<.38;
      ember=spark?1.:0.;
      float fall=rain?-(9.+5.*position.x):spark?1.5+2.5*position.x:-(.81+1.27*position.x);
      vec3 wind=vec3(.62+.48*position.z,fall,.3);
      float gust=position.z*40.+clockT;
      vec3 pos=position*size+wind*clockT;
      pos.x+=sin(gust)*(rain?.18:1.);
      wind.x+=cos(gust)*(rain?.18:1.);
      if(leaf||fire)pos.xz+=turn*vec2(.93,.32);

      // Offset the wrapping volume, keeping the particles in world space
      // while the driver turns. Fade both sides of each wrap boundary.
      vec3 offset=vec3(facing.x,0.,facing.y)*6.;
      vec3 cell=mod(pos-eye-offset+size*.5,size)/size-.5;
      vec3 edge=abs(cell);
      float fade=1.-smoothstep(.41,.5,max(edge.x,max(edge.y,edge.z)));
      vec3 q=cell*size+offset;
      if(region==3.)q.y*=.42;
      vec4 mv=viewMatrix*vec4(q+eye,1.);
      gl_Position=projectionMatrix*mv;
      float depth=max(.1,-mv.z);
      vec3 rate=mat3(viewMatrix)*(wind-travel);
      // Perspective derivative, in point coordinates where y grows down.
      vec2 motion=(rate.xy+mv.xy*rate.z/depth)*vec2(1.,-1.);
      float speed=length(motion);
      axis=leaf||speed<.001?turn:motion/speed;
      float width=clamp((leaf?63.:rain?8.:spark?16.:24.)*(.46+position.y)/depth,1.2,12.);
      float trail=leaf?0.:min(rain?18.:7.,speed*(rain?6.:1.75)/depth);
      gl_PointSize=width+trail;
      stretch=gl_PointSize/width;
      float alpha=fade*smoothstep(.48,2.6,depth)*(.37+.59*position.x);
      if(fire||leaf)alpha*=.55+.45*abs(turn.x);
      if(region==3.)alpha*=.38;
      vec3 col=leaf?vec3(.97,.54,.06):fire?vec3(.64,.58,.52):vec3(.91,.97,1.);
      vec3 lit=col*(ambient+.32+illuminate(q+eye));
      if(spark)lit=mix(vec3(.94,.21,.025),vec3(1.61,.79,.18),.5+.5*turn.y);
      tint=vec4(radiance(lit),alpha*inversesqrt(stretch)*(rain?1.34:1.));
    }`,fragmentShader:`uniform float region;
    varying vec4 tint;
    varying vec2 axis;
    varying float stretch,ember;
    void main(){
      vec2 q=gl_PointCoord-.5;
      vec2 v=vec2(dot(axis,q),dot(vec2(-axis.y,axis.x),q)*stretch);
      if(region==2.){
        v.y*=1.5+abs(axis.x);
        v.y+=.52*v.x*v.x;
      }else if(region==1.)v.y*=1.45;
      float r=length(v);
      gl_FragColor=tint;
      gl_FragColor.a*=1.-smoothstep(region==2.?.29:.1,.5,r);
      if(ember>.5)gl_FragColor.a*=.42+1.03*smoothstep(-.45,.3,v.x);
    }`}),s=new jo(t,o);return s.frustumCulled=!1,s.renderOrder=10,s}class oa{constructor(e,t){const o=this.scene=new Uo;this.camera=new Tt(61,1,.018,10),this.rear=new Tt(38,3,.1,520),this.target=new De(480,160),this.sides=[new De(240,135),new De(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const s=this.light=new hs(16772575,5461088,1.8),r=this.rim=new fs(16761497,2);o.add(s,r,r.target),r.target.position.set(.15,.92,-.61),Object.assign(r.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.002,r.shadow.bias=-24e-5;const n=(y,w=null,_=1973790)=>new po({color:y,map:w,specular:_,shininess:24}),l=(y,w=null)=>new zt({color:y,map:w}),u=He("leather_red_02-nor_gl");u.repeat.set(3,1.2);const p=new fo({map:vo(),normalMap:u,normalScale:new pe(.58,.58),roughness:.67}),h=n(2369066),f=n(526602),m=new fo({color:14342351,metalness:.54,roughness:.23});p.bumpMap=p.map,p.bumpScale=48e-5;const c=new ds({map:vo(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),d=new po({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),a=(y,w,_,T,L,j=o)=>{const U=new Ke(y,w);return U.position.set(_,T,L),j.add(U),U},v=(y,w,_,T,L,j,U,H=0,Z)=>a(H?new ut(T,L,j,2,H):new Fe(T,L,j),U,y,w,_,Z),g=(y,w,_,T,L)=>{const j=new E(...y),U=new E(...w),H=j.clone().lerp(U,.5),Z=a(new Ze(_,_,j.distanceTo(U),10),T,...H.toArray(),L);return Z.quaternion.setFromUnitVectors(new E(0,1,0),U.sub(j).normalize()),Z};function x(y,w,_,T,L,j){const U=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let H=1;H<U.length;H++){const Z=([ae,ke])=>[y+T*ae,w+T*ke,_];g(Z(U[H-1]),Z(U[H]),.072*T,L,j)}g([y-T,w-.44*T,_],[y+T,w-.44*T,_],.066*T,L,j),a(new yt(.293*T,32),n(15970131),y+T*.265,w+T*.386,_-5e-4,j)}const b=this.bonnet=new Y({uniforms:{...e,forwardScene:{value:null},forwardDepth:{value:null},viewScale:{value:new pe},forwardClip:{value:new pe},viewToWorld:{value:new ps}},vertexShader:`
      varying vec3 p,hoodNormal;
      void main(){hoodNormal=normal;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:J+`
      uniform sampler2D forwardScene,forwardDepth;
      uniform vec2 viewScale,forwardClip;
      uniform mat3 viewToWorld;
      varying vec3 p,hoodNormal;
      void main(){
        float x=p.x-.33;
        float edge=abs(x);
        float rib=abs(edge-.57-.071*p.z);
        vec3 V=normalize(p-cameraPosition);
        vec3 N=normalize(hoodNormal);
        vec3 reflected=reflect(V,N);
        vec3 ray=mat3(viewMatrix)*reflected;
        vec2 uv=.5+.5*viewScale*ray.xy/max(.01,-ray.z);
        vec3 worldRay=viewToWorld*ray;
        vec3 start=(viewMatrix*vec4(p,1.)).xyz;
        if(quality>1.){
          // One depth lookup supplies parallax for nearby tree trunks and lamps.
          float d=texture2D(forwardDepth,clamp(uv,.002,.998)).r;
          float z=forwardClip.x*forwardClip.y/mix(forwardClip.y,forwardClip.x,d);
          vec3 hit=start+ray*max(3.,(z+start.z)/max(.05,-ray.z));
          uv=.5+.5*viewScale*hit.xy/max(.01,-hit.z);
        }
        float frameEdge=max(abs(uv.x-.5),abs(uv.y-.5));
        vec3 scene=texture2D(forwardScene,clamp(uv,.003,.997)).rgb;
        vec3 fallback=radiance(mix(air(worldRay),zenith,sat(worldRay.y*2.5)));
        if(quality>1.){
          vec2 blur=vec2(.00084,.00139);
          scene=.6*scene+.2*(texture2D(forwardScene,uv+blur).rgb+texture2D(forwardScene,uv-blur).rgb);
        }
        vec3 refl=mix(scene,fallback,smoothstep(.41,.51,frameEdge));
        float fresnel=.039+.61*pow(1.-sat(dot(N,-V)),5.);
        vec3 c=radiance(ambient)*vec3(.036,.061,.089)+refl*fresnel*.8;
        c+=radiance(ambient)*.084*exp(-rib*123.);
        vec3 worldPoint=eye+viewToWorld*start;
        float spec=pow(sat(dot(worldRay,sun)),240.);
        if(tod!=2.)c+=radiance(sunlight)*spec*shadow(worldPoint)*fresnel;
        if(tod!=0.)for(int j=0;j<5;j++){
          vec3 delta=street[j]-worldPoint;
          float d2=dot(delta,delta);
          float angle=sat(dot(worldRay,delta*inversesqrt(d2+.01)));
          c+=vec3(1.,.46,.15)*pow(angle,215.)*fresnel*exp(-.002*d2);
        }
        if(region==1.)for(int j=0;j<FIRE_SLOTS;j++){
          vec3 delta=fires[j].xyz-worldPoint;
          float d2=dot(delta,delta);
          float angle=sat(dot(worldRay,delta*inversesqrt(d2+.01)));
          c+=vec3(1.,.22,.051)*pow(angle,16.)*fires[j].w*fresnel*max(0.,1.-d2*.0016);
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
      }`}),M=new Re(2,1,84,32).rotateX(-Math.PI/2),z=M.attributes.position;for(let y=0;y<z.count;y++){const w=z.getZ(y)+.5,_=z.getX(y),T=_*(.83+.14*w),L=-2.435+1.63*w+.25*_**6*(1-w),j=.782+w*.092-.049*_**2-.107*_**10,U=.014*Math.exp(-Math.abs(Math.abs(T)-.57-.071*L)*38);z.setXYZ(y,T,j+U,L)}M.computeVertexNormals(),a(M,b,.33,0,0),x(.33,.831,-2.36,.033,m),v(.33,.796,-2.36,.042,.022,.04,m);const C=-.57,A=1.095,F=(C+A)/2,D=A-C,B=(y,w,_,T,L,j=0,U=.055)=>v(F,y,w,D-2*U,_,T,L,j);B(.777,-.825,.328,.476,p,.056,.019),B(.793,-.583,.106,.067,c,.008),B(.849,-.581,.012,.074,h),B(.733,-.58,.013,.072,f),B(.668,-.593,.132,.066,p,.022);const $=n(8486e3);B(.849,-.542,.003,.005,$,.001),B(.734,-.543,.002,.004,$,.001),v(.68,.788,-.542,.112,.026,.014,h,.005);for(const[y,w]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){v(y,.88,-.586,w+.017,.094,.035,h,.012),v(y,.88,-.565,w,.076,.013,f,.006);for(let _=-3;_<=3;_++)v(y,.88+_*.0094,-.557,w-.005,.004,.009,h,.001);for(let _=-2;_<=2;_++)v(y+w*.16*_,.88,-.556,.003,.073,.006,h);v(y,.88,-.548,.024,.009,.012,h,.002),v(y,.882,-.541,.019,.002,.002,$),v(y,.922,-.565,w-.003,.002,.012,$),v(y,.845,-.542,w*.45,.008,.009,f,.003),v(y,.845,-.536,.013,.004,.003,$,.001)}for(let y=-2;y<=2;y++){v(.311+y*.042,.793,-.543,.033,.059,.022,y===0?n(9774613):h,.006);const w=it(64,64,T=>{T.fillStyle="#fff",T.font="42px Arial",T.textAlign="center",T.fillText(["▤","↟","△","▱","▥"][y+2],32,48)}),_=l(14667707,w);_.transparent=!0,a(new Re(.021,.022),_,.311+y*.042,.793,-.531)}const k=-.066;v(k,.935,-.669,.456,.247,.242,p,.093),v(k,.94,-.577,.412,.192,.088,f,.044),this.trip=Ds(),a(new Re(.059,.01475),l(16777215,this.trip.map),k,.927,-.5269),this.dials=[],this.needles=[];for(const[y,w,_]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const T=k+w,L=y===0?.957:.943,j=-.528,U=l(16777215,Ps(y));this.dials.push(U),a(new yt(_,64),U,T,L,j),a(new Be(_+.001,.0017,8,64),n(6643541),T,L,j);const H=a(new Qt(_,36,9,0,Math.PI*2,0,Math.PI*.5),d,T,L,j+.005);if(H.rotation.x=Math.PI*.5,H.scale.y=.052,y===2)continue;const Z=new le;o.add(Z),Z.position.set(T,L,j+.002),this.needles.push(Z);const ae=new uo;ae.moveTo(-.00155,-_*.17),ae.lineTo(.00155,-_*.17),ae.lineTo(6e-4,_*.905),ae.lineTo(-6e-4,_*.905),ae.closePath(),a(new us(ae),l(16751140),0,0,0,Z),a(new Be(.0076,95e-5,6,24),m,T,L,j+.0031),a(new yt(.008,24),h,T,L,j+.003)}for(let y=-7;y<=7;y++)v(k+.021*y,.874,-.529,.018,.012,.009,h,.001);for(const y of[-1,1]){const w=k+y*.172;v(w,.88,-.522,.015,.015,.034,f,.006),v(w,.88,-.504,.013,.013,.003,m,.001)}v(k-.157,.856,-.44,.138,.018,.022,h,.006).rotation.z=.15,v(k-.226,.846,-.44,.052,.025,.027,f,.008);const R=new le;o.add(R),R.position.set(k*.84,.912,-.419),R.rotation.x=-.358;const I=this.wheel=new le;R.add(I);const W=new Be(.179,.017,20,144),V=W.attributes.position;for(let y=0;y<V.count;y++){const w=V.getX(y),_=V.getY(y),T=Math.hypot(w,_),L=Math.atan2(_,Math.abs(w)),j=Math.exp(-((L-.33)**2)/.038),U=Math.exp(-((L-.66)**2)/76e-5),H=(T-.179)*(.28*j-.07*U);V.setXYZ(y,w*(1+H/T),_*(1+H/T),V.getZ(y)*(1+.16*j-.11*U))}W.computeVertexNormals(),a(W,p,0,0,0,I),a(new Be(.17,.0014,7,112),f,0,0,.014,I);const N=new Fo(new Fe(.0015,.004,.0016),n(10061945),152),G=new ms;for(let y=0;y<152;y++){const w=y*Math.PI/76;G.position.set(.171*Math.cos(w),.171*Math.sin(w),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(w),Math.abs(Math.cos(w)))-.33)**2)/.038)),G.rotation.z=w+.32,G.updateMatrix(),N.setMatrixAt(y,G.matrix)}I.add(N);for(const y of[-1,1])v(y*.122,-.004,0,.113,.048,.03,p,.013,I).rotation.z=.18*y,v(y*.079,-.102,0,.042,.126,.032,p,.012,I).rotation.z=y*.51;const oe=(y,w,_)=>{const T=new ut(.202,.122,.078,6,.036),L=T.attributes.position;for(let j=0;j<L.count;j++){const U=L.getX(j),H=L.getY(j);L.setXYZ(j,U*(1+1.83*H),H-.009*(U/.1)**2,L.getZ(j)-.012*(U/.1)**2)}T.computeVertexNormals(),a(T,y,0,-.025,_,I).scale.set(w,w,.65)};oe(p,1.08,.009),oe(f,1.02,.013),oe(p,.989,.015);for(const y of[-1,1]){const w=v(y*.134,-.001,.015,.053,.025,.008,h,.004,I);w.rotation.z=y*.18;for(let _=-1;_<=1;_++)v(y*.134,-.001+_*.005,.019,.026,.0013,.001,f,0,I).rotation.z=y*.18}x(0,-.001,.041,.023,m,I);const Me=new Y({uniforms:{...e,forwardScene:b.uniforms.forwardScene,px:t.px,film:t.film,blade:t.blade,gain:t.gain,filmSize:{value:new pe(Ge,kt)},pivot:{value:new pe(ot,je)},sweep:{value:new pe(Dt,Rt)}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          // Only shade open pixels of the cockpit. The roof overhang and
          // inset rear-view mirror must occlude the pane at every head angle.
          gl_Position.z=gl_Position.w;
        }`,fragmentShader:J+`
        varying vec2 coord;
        uniform vec2 px,filmSize,pivot,sweep;
        uniform float blade,gain;
        uniform sampler2D film,forwardScene;
        void main(){
          vec2 point=vec2(coord.x,1.-coord.y)*filmSize;
          vec2 delta=point-pivot;
          vec2 axis=-vec2(cos(blade),sin(blade));
          float len=dot(delta,axis);
          float side=dot(delta,vec2(-axis.y,axis.x));
          float bladeDist=abs(side)-mix(2.3,3.4,step(sweep.x,len));
          float aa=max(.55,.55*fwidth(side));
          float wiper=(1.-smoothstep(-aa,aa,bladeDist))*step(0.,len)*step(len,sweep.y);
          float y=coord.y;
          float frame=abs(coord.x-.5)*2.;
          float dust=smoothstep(.94,1.,n(coord*vec2(1290.,540.)))*gain;
          float shade=.185*smoothstep(.56,.91,y)+.082*smoothstep(.68,.95,frame);
          float dash=.07*(1.-smoothstep(.045,.133,abs(.095-y)));
          float vent=smoothstep(.62,.67,cos(434.*y))*dash*(1.-smoothstep(.04,.09,abs(coord.x-.554)));
          vec3 tone=mix(vec3(.085,.18,.24),ambient,.32)+dust*.45;
          float tint=.014+shade+dash-vent+dust*.13;
          vec4 deposit=texture2D(film,coord);
          float mask=min(.63,deposit.a)*gain;
          if(region==0.&&quality>1.){
            float edge=frame+.38*pow(abs(y-.5),1.4);
            float grain=n(coord*vec2(1024.,512.));
            float frost=n(coord*vec2(92.,61.));
            float rim=smoothstep(.85,1.15,edge+grain*.105+frost*.2)*.44*gain;
            deposit.rgb=mix(deposit.rgb,vec3(.72,.84,.95),rim/(rim+mask+.001));
            mask=max(mask,rim);
          }
          vec2 slope=vec2(dFdx(mask),dFdy(mask));
          vec3 behind=texture2D(forwardScene,gl_FragCoord.xy*px+slope*.017).rgb;
          vec3 residue=sRGBTransferEOTF(deposit).rgb*(.14+.63*behind);
          float lens=min(.58,length(slope)*.85);
          float coverage=mask+(1.-mask)*lens;
          vec3 dirt=residue*mask+behind*lens*(1.-mask)+max(0.,slope.y-slope.x)*(.045+behind*.52);
          vec3 rubber=vec3(.003+.015*smoothstep(1.,3.,side));
          float alpha=mix(coverage,1.,wiper);
          vec3 lit=mix(dirt,rubber,wiper);
          // Store premultiplied colour in the cabin target via normal blending.
          alpha=tint+alpha*(1.-tint);
          lit=radiance(tone)*tint+lit*(1.-tint);
          gl_FragColor=vec4(lit/max(alpha,.001),alpha);
        }`});a(Fs(C,A),Me,0,0,0);for(const y of[-1,1]){const w=y<0?C:A;g(...$t(w),.051,p),g([w*1.055,.863,-.91],[w*.92,1.63,-.32],.028,f),v(w,.536,-.25,.134,.772,1.1,p,.024),v(w,.927,-.277,.043,.019,1.16,f,.008),v(w,.915,-.277,.088,.015,1.16,h,.007);const _=new uo;_.moveTo(-.9,.916),_.lineTo(-.717,1.121),_.lineTo(-.622,.941),_.lineTo(-.622,.916),_.closePath();const T=new vs(_,{depth:.035,bevelEnabled:!1});T.rotateY(-Math.PI/2),a(T,h,w+.0175,0,0),v(w,.842,-.28,.14,.03,1,c)}const Ee=new Fe(D+.08,.097,.82,32),Ve=Ee.attributes.position;for(let y=0;y<Ve.count;y++){const w=Ve.getZ(y);if(w>=0)continue;const _=Ve.getX(y),T=Math.min(1,Math.abs(_)/(_<0?.78:.71));Ve.setZ(y,w*(1.73-.63*T**3))}Ee.computeVertexNormals(),a(Ee,p,F,1.546,0),B(.387,-.75,.576,.35,f,.012),B(.14,-.24,.09,1.47,f),v(.31,.603,-.548,.264,.14,.088,f,.012),v(.31,.644,-.497,.214,.032,.016,n(5714201),.003),v(.31,.581,-.494,.178,.017,.023,h,.002);const nt=(y,w,_,T,L,j)=>{const U=new le;o.add(U),U.position.set(y,w,_),U.rotation.y=j,v(0,0,0,T+.022,L+.023,.042,h,.016,U);const H=(j===0?this.target:this.sides[j>0?0:1]).texture,Z=new yt(1,64,Math.PI/64),{position:ae,uv:ke}=Z.attributes,_e=L*.16;for(let ze=0;ze<ke.count;ze++){const me=ae.getX(ze),Qe=ae.getY(ze),gt=Math.sign(me)*(T/2-_e)+_e*me,xt=Math.sign(Qe)*(L/2-_e)+_e*Qe;ae.setXY(ze,gt,xt);const bt=gt/T+.5;ke.setXY(ze,1-bt,xt/L+.5)}const vt=l(12175830,H);a(Z,vt,0,0,.0215,U)};g([.276,1.522,-.59],[.276,1.397,-.61],.017,f),nt(.276,1.399,-.61,.236,.065,0);for(const y of[-1,1]){const w=y<0?C:A,_=w+y*.19,T=y<0?-.794:-.704;g([w,.967,-.704],[_,1.008,T-.01],.021,h),nt(_,1.078,T,.191,.107,y<0?.52:-.64)}o.traverse(y=>{!y.material?.isMeshPhongMaterial&&!y.material?.isMeshStandardMaterial||(y.receiveShadow=!0,y.castShadow=y.geometry.type==="CylinderGeometry"||y.parent===I)})}draw(e,t,o,s,r,n,l,u,p,h,f){const{camera:m,rear:c}=this,d=[300,480,660,864][l];if(this.target.width!==d&&(this.target.setSize(d,d/3),this.nextMirror=0),r.clockT.value>=this.nextMirror){this.nextMirror=r.clockT.value+1/[10,18,30,40][l];const x=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;c.aspect=3,c.updateProjectionMatrix(),c.position.copy(o.position),c.rotation.set(-Math.atan(x)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,c);const b=this.turn===0;for(let M=0;M<2;M++){if(!b&&M!==this.turn%2)continue;const z=M===0?-1:1,C=this.sides[M],A=[144,216,304,432][l];C.setSize(A,A*9/16),c.aspect=16/9,c.updateProjectionMatrix(),c.position.copy(o.position),c.position.x+=z*.94*Math.cos(s.yaw),c.position.z+=z*.94*Math.sin(s.yaw),c.position.y-=.18,c.rotation.set(-Math.atan(x)-.092,Math.PI-s.yaw+z*.31,-s.roll,"YXZ"),e.setRenderTarget(C),e.render(t.scene,c)}this.turn++,e.setRenderTarget(null)}this.lean=ge(this.lean,s.roll*u,5,n),m.position.set(-this.lean*.59,1.23+s.bump*.007*u,s.pitch*.5*u),m.rotation.set(-.136-s.pitch*.29*u,-this.lean*1.35-p,-this.lean*.7,"YXZ"),m.aspect=o.aspect,m.fov=o.fov,m.updateProjectionMatrix(),this.bonnet.uniforms.forwardScene.value=f.texture,this.bonnet.uniforms.forwardDepth.value=f.depthTexture,this.bonnet.uniforms.forwardClip.value.set(o.near,o.far),this.bonnet.uniforms.viewToWorld.value.setFromMatrix4(o.matrixWorld),this.bonnet.uniforms.viewScale.value.set(m.projectionMatrix.elements[0],m.projectionMatrix.elements[5]),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,r.beams.value,r.tod.value!==0),this.light.intensity=[2.6,1.6,.48][r.tod.value];const a=r.fireWarmth.value,v=r.tod.value!==0?r.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*a-.4*v,.74-.57*a-.39*v),this.light.intensity+=1.4*v+1.13*a;for(const x of this.dials)x.color.set(r.tod.value===2?16755560:r.beams.value?16768434:16777215);this.rim.position.copy(r.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=l===3,e.shadowMap.enabled=l===3,this.rim.intensity=[2.8,1.5,.4][r.tod.value]*(1-r.shade.value*.62),this.rim.color.setRGB(...r.sunlight.value.toArray()),e.setRenderTarget(h);const g=e.getClearAlpha();e.setClearAlpha(0),e.render(this.scene,m),e.setClearAlpha(g),e.setRenderTarget(null)}}class sa{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const o=e.createDynamicsCompressor();t.connect(o).connect(e.destination);const s={};function r(f,m,c,d,a="motor"){const v=e.createGain(),g=e.createBiquadFilter();return v.gain.value=0,g.type=m,g.frequency.value=c,g.Q.value=d,f.connect(g).connect(v).connect(s[a]),f.start(),{gain:v.gain,freq:g.frequency,pitch:f.frequency}}this.bus=s;for(const f of["motor","road","wind","environment","impact"]){const m=e.createGain();m.connect(t),this.bus[f]=m}const n=e.createOscillator();n.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=r(n,"lowpass",420,.75);const l=e.createOscillator();l.type="triangle",this.low=r(l,"lowpass",180,.5);const u=e.createBuffer(1,e.sampleRate*3,e.sampleRate),p=u.getChannelData(0);for(let f=0;f<p.length;f++)p[f]=Math.random()*2-1;function h(f,m=1,c="environment"){const d=e.createBufferSource();return d.buffer=u,d.loop=!0,d.playbackRate.value=.93+Math.random()*.14,r(d,"bandpass",f,m,c)}this.wind=h(230,1.15,"wind"),this.tires=h(390,.94,"road"),this.skid=h(690,6,"road"),this.env=h(300,.8),this.boost=h(120,.85,"motor"),this.noise=u,this.air=h(3300,1.3)}mix(e){if(this.ctx)for(const[t,o]of Object.entries(this.bus))o.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,o=t.createBufferSource(),s=t.createGain(),r=t.createBiquadFilter();o.buffer=this.noise,r.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,r.Q.value=2,o.connect(r).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(P(e.speed/12),t.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),o.start(),o.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const o=(c,d)=>c.setTargetAtTime(d,this.ctx.currentTime,.051),s=P(e.speed/38),r=e.rpm/60,n=e.throttle,l=e.road,u=Math.max(...e.wheels.map(c=>Math.abs(c.slip||0))),p=e.wheelspin*(l.id===1||l.id===3?.75:.26),h=Math.max(p,P((u-.066)*3.6+e.slide))*P(s*5);o(this.engine.pitch,r*(1+.004*Math.sin(13*t))),o(this.engine.gain,.102+.178*n+.105*s),o(this.engine.freq,115+r*(3+n*4.5)),o(this.low.pitch,r*1.5),o(this.low.gain,.08+.086*n),o(this.boost.freq,r*3.1),o(this.boost.gain,.095*n),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const f=e.wheels[0].material,m={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[f]??165;o(this.tires.freq,m+s*196+l.rough*135),o(this.tires.gain,(.08+.098*l.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,h*(l.id===0?.16:.265)),o(this.skid.freq,l.id===0?405:880+Math.sin(19*t)*34),o(this.env.freq,[360,130,670,244,690][l.id]+27*Math.sin(t*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][l.id]*(.72+.24*Math.cos(t*1.47))),o(this.air.freq,l.id===4?3700+450*Math.sin(t*21):2750),o(this.air.gain,l.id===4?.032*Math.max(0,Math.sin(t*12)):l.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const ia={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function K(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+ia[i]+"</svg>"}const Je=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],ko=Je.map((i,e)=>`url("${$e(e===4?"jungle":e)}")`),_o={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},Gt=["День","Вечер","Ночь"],aa=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Омыватель","Shift + V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],S=i=>document.getElementById(i),ve=(i,e,t,o=!1)=>`<button id="${i}" title="${t}" aria-label="${t}" class="tool">${K(e)}${o?"<span>"+t+"</span>":""}</button>`,Wt=(i,e)=>`<button data-index="${i}">${e}</button>`;function na(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${ji}" alt="">Ponyatnenko</div>
        <nav>${ve("help","keyboard","Управление",!0)}${ve("audio","audio","Звук")}${ve("settings","settings","Настройки")}${ve("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${K("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${K("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Gt.map((a,v)=>Wt(v,K(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${K("right")}</button>${ve("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${Je.map(([a],v)=>Wt(v,`<div class="pic"></div><span>${a}</span><b>${K("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${ve("pause","pause","Пауза")}${ve("lamp","lights","Фары")}${ve("wipe","wipe","Дворник · V")}${ve("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${K("left")}</button><button data-code="KeyD" aria-label="Вправо">${K("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${K("right")}</button>
      <button id="photo">Фоторежим ${K("camera")}</button>
      <button id="adjust">Настройки ${K("settings")}</button>
      <button id="keys">Управление ${K("keyboard")}</button>
      <button id="again">Начать заново ${K("refresh")}</button>
      <button id="rescue">Эвакуация ${K("road")}</button>
      <button id="home">В главное меню ${K("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${ve("close","close","Закрыть")}</div>
      <section id="controls">
        ${aa.map(([a,...v])=>"<div>"+a+"<span>"+v.map(g=>"<kbd>"+g+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для дрифта выберите «Ралли» в настройках стабилизации. В повороте коротко нажмите ручник. Поддерживайте занос газом и поворачивайте руль в сторону заноса. Для выхода плавно сбросьте газ и выровняйте руль.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>Wt(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(_o).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:a,playing:v,current:g,route:x,time:b,update:M,...z}=e;try{localStorage.setItem("horizon.options",JSON.stringify(z))}catch{}i.settings(e)};S("routes").querySelectorAll(".pic").forEach((a,v)=>{a.style.backgroundImage=ko[v]});const o=(a,v)=>{for(const[g,x]of[...S(a).children].entries())x.setAttribute("aria-pressed",String(g===v))},s=()=>{const[a,v,g,x,b]=Je[e.route];S("route").textContent=a,S("place").textContent=v,S("surface").textContent=g;const M=b[e.time];S("temp").innerHTML=K(e.route===3&&e.time===2?"moon":x)+(M<0?"−":"+")+Math.abs(M)+" °C",S("cover").style.backgroundImage=ko[e.route],S("cover").className=["day","","night"][e.time],S("degrees").value=e.fov+"°",o("routes",e.route),o("times",e.time),o("graphics",e.quality);const z=e.current===e.route;S("start").firstChild.textContent=z?"Продолжить":"Начать поездку",S("reset").hidden=!z,S("audio").innerHTML=K(e.muted||!e.volume?"muted":"audio")};function r(a){S("modalTitle").textContent=a?"Управление":"Настройки",S("controls").hidden=!a,S("options").hidden=a,S("modal").showModal()}S("modal").onclick=a=>{a.target===S("modal")&&S("modal").close()},S("close").onclick=()=>S("modal").close(),S("help").onclick=()=>r(!0),S("settings").onclick=()=>r(!1);for(const a of["assist","lens"])S(a).selectedIndex=e[a],S(a).onchange=()=>{e[a]=S(a).selectedIndex,t()};for(const a of["volume","fov","shake",...Object.keys(_o)])S(a).value=e[a],S(a).oninput=v=>{e[a]=Number(v.target.value),a==="volume"&&(e.muted=!1),t(),s()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const g of S(a).children)g.onclick=()=>{e[v]=Number(g.dataset.index),s(),a==="graphics"&&t()};const n=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,S("volume").value=65),e.playing&&i.volume(e.muted?0:e.volume/100),t(),s(),e.playing&&u(e.muted?"Звук выключен":"Звук включён")};let l;function u(a){S("notice").textContent=a,clearTimeout(l),l=setTimeout(()=>S("notice").textContent="",1650)}async function p(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{S("full").innerHTML=K(document.fullscreenElement?"collapse":"expand")}),S("full").onclick=p,S("audio").onclick=n;function h(a=!1){S("paused").close(),i.play(e,a||e.current!==e.route),e.playing=!0,e.current=e.route,S("menu").hidden=!0,S("hud").hidden=!1,document.activeElement?.blur()}function f(){e.playing&&(e.playing=!1,i.pause(),s(),S("journey").textContent=Je[e.route][0]+"  ·  "+Gt[e.time]+"  ·  "+S("kmh").textContent+" км/ч",S("hud").hidden=!0,S("paused").showModal())}function m(a){e.photo=a,S("photoBar").hidden=!a,a&&S("paused").close(),i.photo(a),a||S("paused").showModal()}S("photo").onclick=()=>m(!0),S("leavePhoto").onclick=()=>m(!1),S("savePhoto").onclick=i.capture,S("resume").onclick=()=>h(),S("adjust").onclick=()=>r(!1),S("keys").onclick=()=>r(!0),S("again").onclick=()=>h(!0),S("rescue").onclick=()=>{i.recover(),h(),u("Машина на дороге")},S("home").onclick=()=>{S("paused").close(),S("menu").hidden=!1},S("paused").oncancel=a=>{a.preventDefault(),h()},S("pause").onclick=f,S("wipe").onclick=a=>i.wipe(a.shiftKey);const c=()=>{const a=i.view();S("camera").classList.toggle("on",a),S("wipe").hidden=a,u(a?"Вид снаружи · потяните для обзора":"Вид из салона")};S("camera").onclick=c;const d=()=>u(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);S("lamp").onclick=d,S("start").onclick=()=>h(),S("reset").onclick=()=>h(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(S("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||S("paused").open)){if(e.photo){a.code==="Escape"&&(a.preventDefault(),m(!1));return}a.code==="KeyF"?p():a.code==="KeyM"?n():e.playing?(a.code==="Escape"?f():a.code==="KeyC"?c():a.code==="KeyV"?(i.wipe(a.shiftKey),a.shiftKey&&u("Омыватель")):a.code==="KeyR"?(i.restart(),u("С начала маршрута")):a.code==="KeyH"?S("hud").hidden=!S("hud").hidden:a.code==="KeyL"?d():a.code==="KeyT"?(e.time=(e.time+1)%3,i.time(e.time),u(Gt[e.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?h():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(e.route=(e.route+(a.code==="ArrowRight"?1:Je.length-1))%Je.length,s())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),s(),t(),e.update=(a,v)=>{const g=String(Math.round(a.speed*3.6)),x=a.reverse?"R":"D"+a.gear;S("kmh").textContent!==g&&(S("kmh").textContent=g),S("gear").textContent!==x&&(S("gear").textContent=x),S("lamp").classList.toggle("on",!!v)},e}const fe=new gs({antialias:!0,powerPreference:"high-performance"});fe.shadowMap.type=xs;document.body.prepend(fe.domElement);const O=zs(),Q=new ea(O),qt=ta(O);Q.weather=qt;Q.scene.add(qt);const he=new Ws(fe,O),eo=new Bs(Q.scene,O),to=new $s(Q.scene),se=new Tt(61,1,.15,520),ye=new oa(O,he.u),q=new Zs(new Eo),Le=new sa;let Ct={},We=0,Yt=0,_t=0,qe=1,ft=0,zo=1;const at=fe.domElement;let ct=null,ue=!1,be,st=0,we=.58,Xe=.28,Ye=6.25;function Bt(){return st=0,ue=!ue,he.lens.valid=!1,be||(be=new Is(Q,O)),be.root.visible=!1,be.next=0,ye.nextMirror=0,ye.turn=0,mt(),Ie=0,we=.58,ue}at.onwheel=i=>{(ie.playing||ie.photo)&&ue&&(Ye=P(Ye+i.deltaY*.007,4.4,9))};let re=null,Ie=0,oo=0;at.onpointerdown=i=>{!ie.playing&&!ie.photo||re||(at.setPointerCapture(i.pointerId),re={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:we,elevation:Xe,pan:Ie})};at.onpointermove=i=>{if(re?.id===i.pointerId&&ue){we=re.orbit+(i.clientX-re.x)*6/innerWidth,Xe=P(re.elevation+(i.clientY-re.y)*2/innerHeight,.034,1.27);return}re?.id===i.pointerId&&(oo=P(re.pan+(i.clientX-re.x)*1.45/innerWidth,-.69,.67))};function mt(){re=null,oo=0}at.onlostpointercapture=mt;function Zt(){se.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;zo=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][qe]/i),[.83,1.15,1.6,2][qe]),fe.setPixelRatio(zo),fe.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(ie.playing||ie.photo)&&Zt()});function So(i){be&&(be.next=0),Ss(O,q.road,i),O.beams.value=+(i!==0),Q.shadowFrom=1/0,ye.turn=0,ye.nextMirror=0}function To(){mt(),Ie=0,to.reset(),he.reset(),eo.reset(),q.reset(),We=0,be&&(be.next=0),_t=0,ft=st=0,Ct={},ye.turn=0,ye.nextMirror=0,ye.lean=0}const ie=na({view:Bt,photo(i){i?(ct={exterior:ue,orbit:we,elevation:Xe,distance:Ye},ue||Bt(),Zt(),we=.72,Xe=.21,Ye=5.95):ct&&(ct.exterior||Bt(),{orbit:we,elevation:Xe,distance:Ye}=ct,ct=null,mt(),At(0))},capture(){At(0),at.toBlob(i=>{if(!i)return;const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Horizon-"+q.road.id+"-"+Math.round(q.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(i=!1){he.wipe(i)},recover(){to.reset(),he.lens.valid=!1,q.recover(),eo.reset(),ft=st=Ie=ye.nextMirror=ye.lean=0},play(i,e){e&&(Q.clear(),q.road=new Eo(i.route),To()),(e||i.time!==O.tod.value)&&So(i.time),Zt(),qt.geometry.setDrawRange(0,Math.floor(q.road.profile.particles*[.32,.64,.86,1][qe])),Q.update(q,qe),Le.play(),Le.mix(i),Le.volume(i.muted?0:i.volume/100),Yt=performance.now()},pause(){mt(),Ct={},Le.volume(0)},volume(i){Le.volume(i)},lights(){return O.beams.value=(O.beams.value+1)%3,O.beams.value},settings(i){q.assist=i.assist,qe!==i.quality&&(Q.shadowFrom=1/0),qe=O.quality.value=i.quality,Le.mix(i)},key(i,e){Ct[i]=e},time:So,restart:To});function At(i){const{x:e,s:t,yaw:o,road:s}=q,r=ie.shake/100*(ie.lens===2?1.23:1),n=r*((s.rough+.8*q.off)*P(q.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+q.bump*.024*Math.sin(58*We));se.position.set(e,s.y(t,e)+1.31+n+q.heave*.32*r,-t),ft=ge(ft,q.roll*1.35+.24*Math.atan2(q.v,Math.max(3,Math.abs(q.u))),5,i),Ie=ge(Ie,oo,re?15:6,i),se.rotation.set(Math.atan(s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o))-.136+(q.pitch+n*.33)*r,-o-ft*r-Ie,q.roll*r+s.bank(t),"YXZ"),se.fov=ie.fov+P((q.speed-14)/27)*6+P(1.38-se.aspect)*14,se.updateProjectionMatrix(),O.eye.value.copy(se.position),O.facing.value.set(Math.sin(o),-Math.cos(o));const{x:l,y:u}=O.facing.value;qt.material.uniforms.travel.value.set(l*q.u-u*q.v,s.grade(t)*(-u*q.u-l*q.v),u*q.u+l*q.v),O.grade.value=s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o)+q.pitch,O.roll.value=q.roll+s.bank(t),O.clockT.value=We,Q.update(q,qe),Q.maps.update(i),Q.sunDepth.draw(fe,Q),to.update(q,We);const p=q.events;for(const h of p)h.type==="hit"&&Le.impact(h);if(eo.update(i,p),he.update(i,ie,q,O,p),p.length=0,he.u.outside.value=Number(ue),ue){if(!ie.photo&&q.speed>1&&!re&&(we=ge(we,Math.round(we/(2*Math.PI))*2*Math.PI,1.6,i)),be.update(fe,Q,q,O,We,he.u.blade.value),!ie.photo){const a=Math.atan2(q.v,Math.max(4,q.u)),v=re?0:P((q.u-2)/6);st=ge(st,v*P(a*.88,-.55,.55),6.5,i)}const h=we-o-(ie.photo?0:st),f=be.root.position,m=Ye*Math.cos(Xe),c=f.x+Math.sin(h)*m,d=f.z+Math.cos(h)*m;se.position.set(c,Math.max(s.y(-d,c)+.38,f.y+.81+Math.sin(Xe)*Ye),d),se.lookAt(f.x,f.y+.79,f.z),se.fov=P(40+Math.max(0,1.47-se.aspect)*47+q.speed*.32,40,100),se.updateProjectionMatrix()}O.chase.value=Number(ue),Q.reflections.draw(fe,Q,se,q,i),he.draw(fe,Q,se,i),O.reflectionOn.value=0,O.chase.value=0,ue||ye.draw(fe,Q,se,q,O,i,qe,r,Ie,he.lens.cabin,he.lens.world),he.lens.compose(fe,se),ie.update(q,O.beams.value),i>0&&Le.update(q,We)}function Go(i){if(ie.playing){const e=P((i-Yt)/1e3,0,.1);for(Yt=i,_t+=e,We+=e;_t>=1/120;)q.step(1/120,Ct),_t-=1/120;At(e)}ie.photo&&At(0),requestAnimationFrame(Go)}requestAnimationFrame(Go);
