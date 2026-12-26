import{B as qe,V as E,a as Fe,b as ft,D as So,R as Po,c as Yt,L as At,d as $o,e as ze,M as pt,f as Ye,S as Kt,g as Z,h as Ho,T as et,C as Qt,i as Lt,F as Ie,G as ce,j as Ze,k as Xo,W as Zo,l as To,m as Yo,n as Be,o as zt,P as Te,p as Do,q as Ue,r as Se,s as Ko,t as Qo,u as Jo,v as Pe,H as lo,U as es,w as Bt,x as Ro,y as Co,z as St,A as co,O as ts,N as os,E as Ao,I as ss,Q as Lo,J as is,K as as,X as jo,Y as qo,Z as ns,_ as rs,$ as ho,a0 as ls,a1 as fo,a2 as wt,a3 as po,a4 as cs,a5 as hs,a6 as ds,a7 as fs,a8 as ps}from"./three-CqZgFdJ2.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=t(s);fetch(s.href,l)}})();const nt=new E;function he(i,e,t,o,s,l){const n=2*Math.PI*s/4,c=Math.max(l-2*s,0),u=Math.PI/4;nt.copy(e),nt[o]=0,nt.normalize();const h=.5*n/(n+c),d=1-nt.angleTo(i)/u;return Math.sign(nt[t])===1?d*h:c/(n+c)+h+h*(1-d)}class ut extends qe{constructor(e=1,t=1,o=1,s=2,l=.1){const n=s*2+1;if(l=Math.min(e/2,t/2,o/2,l),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:s,radius:l},n===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const u=new E,h=new E,d=new E(e,t,o).divideScalar(2).subScalar(l),f=this.attributes.position.array,m=this.attributes.normal.array,r=this.attributes.uv.array,p=f.length/6,a=new E,v=.5/n;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(u.fromArray(f,g),h.copy(u),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),f[g+0]=d.x*Math.sign(u.x)+h.x*l,f[g+1]=d.y*Math.sign(u.y)+h.y*l,f[g+2]=d.z*Math.sign(u.z)+h.z*l,m[g+0]=h.x,m[g+1]=h.y,m[g+2]=h.z,Math.floor(g/p)){case 0:a.set(1,0,0),r[b+0]=he(a,h,"z","y",l,o),r[b+1]=1-he(a,h,"y","z",l,t);break;case 1:a.set(-1,0,0),r[b+0]=1-he(a,h,"z","y",l,o),r[b+1]=1-he(a,h,"y","z",l,t);break;case 2:a.set(0,1,0),r[b+0]=1-he(a,h,"x","z",l,e),r[b+1]=he(a,h,"z","x",l,o);break;case 3:a.set(0,-1,0),r[b+0]=1-he(a,h,"x","z",l,e),r[b+1]=1-he(a,h,"z","x",l,o);break;case 4:a.set(0,0,1),r[b+0]=1-he(a,h,"x","y",l,e),r[b+1]=1-he(a,h,"y","x",l,t);break;case 5:a.set(0,0,-1),r[b+0]=he(a,h,"x","y",l,e),r[b+1]=1-he(a,h,"y","x",l,t);break}}static fromJSON(e){return new ut(e.width,e.height,e.depth,e.segments,e.radius)}}function Io(i,e=!1){const t=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),l={},n={},c=i[0].morphTargetsRelative,u=new Fe;let h=0;for(let d=0;d<i.length;++d){const f=i[d];let m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const r in f.attributes){if(!o.has(r))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+r+'" attribute exists among all geometries, or in none of them.'),null;l[r]===void 0&&(l[r]=[]),l[r].push(f.attributes[r]),m++}if(m!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const r in f.morphAttributes){if(!s.has(r))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;n[r]===void 0&&(n[r]=[]),n[r].push(f.morphAttributes[r])}if(e){let r;if(t)r=f.index.count;else if(f.attributes.position!==void 0)r=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,r,d),h+=r}}if(t){let d=0;const f=[];for(let m=0;m<i.length;++m){const r=i[m].index;for(let p=0;p<r.count;++p)f.push(r.getX(p)+d);d+=i[m].attributes.position.count}u.setIndex(f)}for(const d in l){const f=uo(l[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,f)}for(const d in n){const f=n[d][0].length;if(f===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let m=0;m<f;++m){const r=[];for(let a=0;a<n[d].length;++a)r.push(n[d][a][m]);const p=uo(r);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(p)}}return u}function uo(i){let e,t,o,s=-1,l=0;for(let h=0;h<i.length;++h){const d=i[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=d.count*t}const n=new e(l),c=new ft(n,t,o);let u=0;for(let h=0;h<i.length;++h){const d=i[h];if(d.isInterleavedBufferAttribute){const f=u/t;for(let m=0,r=d.count;m<r;m++)for(let p=0;p<t;p++){const a=d.getComponent(m,p);c.setComponent(m+f,p,a)}}else n.set(d.array,u);u+=d.count*t}return s!==void 0&&(c.gpuType=s),c}const D=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),us=(i,e,t)=>i+(e-i)*t,ve=(i,e,t,o)=>us(i,e,1-Math.exp(-t*o)),ge=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:X,cos:De,abs:Ge}=Math,ms=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,e,t,o,s,l,n,c,u,h,d])=>({grip:i,width:e,rough:t,scale:o,particles:s,count:l,height:n,range:c,crown:u,fog:h,sunset:d}));class Uo{constructor(e=0){this.id=e,this.profile=ms[e];const{grip:t,width:o,rough:s,scale:l}=this.profile;Object.assign(this,{grip:t,width:o,rough:s,scale:l}),this.obstacles=new Map}defect(e,t){if(this.id===0)return D((Ge(e)-10)*.33)*D((X(e*.039+X(e*.097)+t*.22)+.32*De(e*.27-t*.5)-1.02)*3);const o=Math.floor((e+10)/20),s=X(o*57.74+this.id*83.9),l=(e-o*20-s*5)/(1.03+.64*De(o*13)),n=(t-2.55*X(o*3.54+this.id)-.18*l)/(.61+.24*s);return D(1-l*l-n*n)*(.58+.4*X(o*17.13))}ice(e,t){return this.id===0?D((Ge(e)-10)*.33)*D((X(e*.096+X(.27*e)*.28)-.72+.16*De(1.7*t+e*.7))*4):0}water(e,t){const o=D((X(.43*e+1.6*t+.57*X(e*.15))+De(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,o){const s=t-this.x(e),l=Ge(s)-this.width,n=D((l+.36)*1.25),c=this.ice(e,s)*(1-n),u=this.water(e,s),h=this.id===0?Math.max(this.defect(e,s)*.12,D((l+.17)*.86)*(.8+.18*X(e*.2))):n*.21+u*.14;o.height=this.y(e,t),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],c>.5&&(o.material="ice"),u>.3&&(o.material="water"),n>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*n-.47*c-.31*u),Object.assign(o,{depth:h,water:u,loose:n,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*De(t*.019)+6.5*De(t*.036+this.id)+32*X(t*.008+this.id)+2.4*X(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*De(e*.014+this.id)+.72*X(e*.037)+1.2*De(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*X(e*.033+this.id)}y(e,t){const o=t-this.x(e),s=Ge(o),l=Math.max(0,s-this.width);let n=this.height(e)+this.bank(e)*D(o,-6,6);if(!l){const d=Ge(Ge(Ge(o+.12*X(e*.19))-this.width*.47)-.78),f=Math.exp(-d*d*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),m=this.id===0?.089*this.defect(e,o):0,r=this.id===0?0:this.defect(e,o)*(this.id===3?.021:.051);return n+D((this.width-s)*2)*(this.rough*.009*(X(1.7*e+o)+X(.78*e-o))-.052*this.water(e,o)-f+m-r)}if(this.id===3&&o<0)return n-Math.max(0,l-1)*1.5;const c=X(e*.46+s)*.13+X(.11*e-s*.63)*.28+X(.026*e+s*.31)*.46,u=this.id===3?.6:this.id===2?.012:.13,h=this.id===0?.68+.21*X(.2*e):.06;return n+D(l*.9)*(c*(this.id===2?.34:1)+h)+Math.max(0,l-3)*u*(1+X(e*.05+o*.1)*.44)}}const vs=i=>new E(...i.match(/../g).map(e=>parseInt(e,16)/255)),gs=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function xs(){const i=ge(5482),e=new So(Uint8Array.from({length:256*256},()=>i()*255),256,256,Po);e.wrapS=e.wrapT=Yt,e.generateMipmaps=!0,e.magFilter=At,e.minFilter=$o,e.needsUpdate=!0;const t={};for(const[o,s]of Object.entries({shade:0,sunPixel:0,sunDepth:null,sunView:new pt,roll:0,rangeLimit:255,chase:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new E(0,-1e3,0)),lampWarmth:0,sun:new E,eye:new E,facing:new ze,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new ze}))t[o]={value:s};return t}function bs(i,e,t){const o=e.id,[s,l,n,c]=gs[o][t].split(" ").map(vs),u=[.77,e.profile.sunset,-.31][t];i.sun.value.set(u,[.69,.105,.32][t],-1).normalize(),i.zenith.value=s,i.mist.value=l,i.ambient.value=n,i.sunlight.value=c,i.density.value=e.profile.fog*[.78,1,1.21][t],i.region.value=o,i.tod.value=t,i.halfWidth.value=e.width}const J=`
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

`;function ys(i,e){const t=new Ye(new Kt(440,32,20),new Z({uniforms:{...i,horizon:{value:new et().load(e)}},side:Ho,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:J+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function st(i,e,t){const o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);const s=new Qt(o);return s.colorSpace=Lt,s.anisotropy=4,s}function mo(i=!1){return st(512,256,(e,t,o)=>{const s=ge(8559),{sin:l}=Math,n=e.createImageData(t,o);for(let c=0;c<t*o;c++){const u=c%t,h=c/t|0,d=h+5*l(u*.023+h*.07)+3*l(u*.02)+4*l(.034*h),f=i?74+5*l(d*.94)+7*l(d*.48+1.5*l(.034*u))+17*l(d*.124)+s()*10:29+s()**3*24;n.data.set(i?[f*1.28,f*.68,f*.36,255]:[f,f*1.03,f*1.11,255],c*4)}if(e.putImageData(n,0,0),i){const c=e.createLinearGradient(0,0,0,o);c.addColorStop(0,"#0009"),c.addColorStop(.2,"#fff2"),c.addColorStop(.63,"#0001"),c.addColorStop(1,"#000a"),e.fillStyle=c,e.fillRect(0,0,t,o)}})}function ws(i){return st(512,512,(e,t,o)=>{e.translate(256,256);const s=(c,u)=>{e.fillStyle=u,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill()},l=(c,u,h,d,f="#ffedcd")=>{e.font="500 "+d+"px Arial",e.fillStyle=f,e.textAlign="center",e.textBaseline="middle",e.fillText(c,u,h)};s(255,"#3b3d42"),s(248,"#080909");const n=e.createLinearGradient(0,-242,0,242);if(n.addColorStop(0,"#0c0b0a"),n.addColorStop(.52,"#242325"),n.addColorStop(1,"#141315"),s(238,n),i<2){const c=i?35:48;for(let u=0;u<=c;u++){const h=-2.29+4.58*u/c,d=u%(i?5:4)===0;e.save(),e.rotate(h),e.fillStyle=i&&u>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,d?6:3,d?25:13),e.restore(),d&&l(i?u/5:u*5,Math.sin(h)*163,-Math.cos(h)*163,31)}if(l(i?"1/min × 1000":"km/h",0,57,20),!i)l("H O R I Z O N",0,-86,16);else{e.save(),e.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let u=0;u<12;u++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}}else{for(let c=0;c<3;c++){const u=c*2.094;e.save(),e.rotate(u),e.translate(0,-80);for(let h=-5;h<=5;h++)e.save(),e.rotate(h*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,h%5?3:6,h%5?9:22),e.restore();e.rotate([.48,.78,-.15][c]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),e.restore()}l("E    1/2    F",0,-161,22),l("°C",-81,14,24),l("OIL",91,13,22)}})}function Ms(){const i=st(384,96,()=>{}),e=i.image.getContext("2d");let t="";function o(s,l,n){const c=s.reverse?"R":"D"+s.gear,u=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),h=c+u+l+n;if(t===h)return;t=h;const d=e;d.fillStyle="#070808",d.fillRect(0,0,384,96),d.fillStyle=n?"#ffba62":"#f9edcf",d.font="bold 66px Arial",d.textAlign="center",d.fillText(c,51,71),d.fillStyle="#393735",d.fillRect(101,9,4,78);let f=131;d.font="bold 59px monospace";for(const m of u)d.fillStyle=n?"#ffaa52":"#f6e7c9",d.fillText(m,f,69),f+=m==="."?16:37;if(l){d.lineWidth=5,d.strokeStyle=l===2?"#56aeff":"#59e493",d.beginPath(),d.moveTo(347,27),d.bezierCurveTo(383,25,383,72,347,70),d.closePath();for(let m=0;m<4;m++)d.moveTo(341,29+12*m),d.lineTo(317,(l===2?29:37)+12*m);d.stroke()}i.needsUpdate=!0}return{map:i,update:o}}const ht=.323,ne=[1.29,-1.51],Pt=.77,vo=ne[0]-ne[1];function ks(i,e,t){if(e<0)return 0;const o=Math.tan(i)/vo;return Math.atan(vo*o/(1-t*o))}function te(i){const e=[],t=i[0].length;for(let s=1;s<i.length;s++)for(let l=1;l<t;l++){const n=s*t+l;e.push(n-t-1,n-1,n,n-t-1,n,n-t)}const o=new Fe;return o.setAttribute("position",new Ie(i.flat(2),3)),o.setIndex(e),o.computeVertexNormals(),o}const rt=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,It=i=>.907+.026*i-.051*(i/2.31)**8,Re=i=>.749+.019*i,Ut=i=>.534+.011*i,_s=i=>i.slice().reverse().map(([e,t,o])=>[-e,t,o]),go=(i,e)=>i.map(([t,o,s])=>[t*e,o,s]);function zs({add:i,bead:e,box:t,paint:o,seal:s,chrome:l,grey:n,cladding:c,gold:u}){const h=[],d=[],f=[],m=[];for(let r=0;r<=210;r++){const p=-2.31+r*.022,a=rt(p),v=It(p),g=Math.min(...ne.map(C=>Math.abs(p+C))),b=p<-ne[0]-.39||p>-ne[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(g/.393)**2)),y=.025*Math.max(0,1-(g/.59)**2),_=Re(p)+.033,S=[[a-.078,b,p],[a-.009,b+.005,p],[a+y,b+.019,p],[a+y,Math.max(b+.021,.577+.017*p),p],[a+y*.76,Re(p)-.012,p],[a+.006+y*.63,Re(p),p],[a+.004+y*.54,Re(p)+.012,p],[a-.006,_,p],[a-.019,v-.042,p],[a-.042,v-.018,p],[a-.082,v-.008,p],[a-.15,v-.006,p],[a-.177,v-.001,p],[a-.235,v+.002,p],[.427,v+.011,p],[.396,v+.011,p],[.361,v+.008,p]];h.push([...S,[0,v+.014,p],..._s(S)]),r%3===0&&(d.push([a-.032,v-.026,p]),f.push([a+.006+y*.63,Re(p),p]),(p<-.97||p>1.64)&&m.push([a-.152,v-.005,p]))}i(te(h),o);for(const r of[h[0],h.at(-1)]){const p=r.slice(7,-7);i(te([p,p.map(([a,,v])=>[a,.48,v])]),o)}t(0,.425,0,1.25,.49,4.47,s,.067);for(const r of[-1,1]){const p=y=>go(y,r);e(p(d),.0035,l),e(p(f),.0029,s);for(const y of[-1,1])e(p(m.filter(_=>_[2]*y>0)),.0036,s);for(const y of ne){const _=[],S=[];for(let C=0;C<=52;C++){const A=Math.PI*C/52,U=(T,$,H)=>{const w=-y+T*Math.cos(A),R=.219+$*Math.sin(A),q=Math.max(0,.36-R)*.26;return[r*(rt(w)+H-q),R,w]};_.push([U(.392,.504,.019),U(.399,.518,.028),U(.417,.533,.023),U(.445,.546,.009)]),S.push([U(.389,.501,.017),U(.389,.501,-.31),U(0,0,-.31)])}i(te(_.slice(10,-10)),o),i(te(_.slice(0,11)),c),i(te(_.slice(-11)),c),i(te(S),s)}const a=[],v=[],g=[];for(let y=0;y<=38;y++){const _=y/38,S=(C,A)=>{const U=.405*Math.sqrt(1-((C-.208)/.53)**2),T=-ne[0]+U+(ne[0]-ne[1]-2*U)*_;return[r*(rt(T)+A),C+.011*T,T]};a.push([S(.208,-.033),S(.22,.001),S(.26,.014),S(.38,.021),S(.51,.018),S(.54,.01),S(.55,0)]),v.push([S(.486,.018),S(.49,.025),S(.522,.025),S(.526,.018)]),g.push([S(.526,.017),S(.531,.026),S(.539,.026),S(.543,.012)])}i(te(a),c),i(te(v),s),i(te(g),l);for(const y of[-.813,.209,1.086]){const _=y>1,S=[[.821,It(y)+.004,y+.03],[.87,It(y)-.021,y+.018],[.895,Re(y)+.035,y],[.908,Re(y),y],[.909,.61,y-.011],[.915,Ut(y)+.02,y-.018],[.924,Ut(y)-.001,y-.021],[.925,Ut(y)-.045,y-.025],[.923,.454,y-.032],[.919,.373,y-(_?.061:.034)],[.907,.262,y-(_?.086:.038)],[.883,.225,y-(_?.092:.043)]];e(p(S),.0042,s)}for(const y of[.039,.914]){const _=Re(y)+.033;t(.906*r,_,y,.032,.053,.19,s,.014),t(.922*r,_+.008,y,.024,.022,.159,n,.01),t(.935*r,_+.014,y,.006,.006,.132,l,.003),t(.936*r,_+.002,y+.063,.007,.011,.01,l,.003)}t(r*rt(-1.894),.679,-1.894,.026,.035,.096,s,.011),t(r*(rt(-1.894)+.011),.679,-1.894,.021,.027,.085,u,.009),t(r*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,t(r*.906,.976,-.713,.219,.065,.126,s,.032);const b=t(r*.993,1.018,-.72,.208,.132,.177,o,.055);b.rotation.y=r*.19,t(r*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=r*.19,t(r*1.006,1.02,-.618,.172,.095,.012,l,.006).rotation.y=r*.19}for(const r of[-1,1]){const p=[];for(let v=0;v<=12;v++){const g=v*Math.PI/24;p.push([.708+.184*Math.sin(g),2.181+.216*Math.cos(g),Math.sin(g),Math.cos(g)])}p.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,r===1?1.91:1.69,1,0]);const a=(v,g)=>{const b=p.map(([y,_,S,C],A)=>v.map(([U,T])=>{const $=r===1?-ne[1]:ne[0],H=A===p.length-1?$+.392*Math.sqrt(1-((U-.208)/.53)**2):_,w=U+.011*H*r;return[y+S*T,w,r*(H+C*T)]}));i(te([...b.slice(1).reverse().map(y=>go(y,-1)),...b]),g)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],c),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],l),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function Ss({box:i,add:e,seal:t,chrome:o,grey:s,gold:l},n,c,u){for(const h of[-1,1]){const d=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],f=(r,p,a,v,g,b=0)=>{const y=r.map(([_,S])=>{const C=Math.max(0,Math.min(1,(_-.765)*11)),A=(U,T)=>[h*(_+U*C),p+T,g*(S+U*(1-C))];return[A(b-.018,-a*.5),A(b-.004,-a*.496),A(b,-a*.33),A(b+.003,0),A(b-.001,a*.37),A(b-.008,a*.5),A(b-.033,a*.5)]});e(te(y),v)};f(d,.641,.207,t,-1,-.004),f(d,.642,.161,l,-1,.009);for(let r=0;r<3;r++)f(d,.603+.037*r,.004,s,-1,.013);i(h*.53,.641,-2.314,.402,.226,.088,t,.024),i(h*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[r,p]of[[.426,.143],[.611,.211]])i(h*r,.643,-2.373,p,.181,.021,n,.01);i(h*.503,.643,-2.386,.006,.178,.005,s);const m=[[.347,2.336],[.364,2.36],[.502,2.36],...d];f(m,.69,.232,t,1);for(let r=0;r<5;r++)f(m,.607+r*.043,.039,r===4?l:c,1,.013);i(.426*h,.736,2.378,.128,.033,.015,u,.007),i(.67*h,.451,2.436,.14,.027,.01,c,.004),i(.537*h,.535,2.401,.094,.014,.025,s,.005)}}function Ps(i,{add:e,box:t,finish:o,finishMat:s,tyre:l,grey:n,seal:c,chrome:u}){const h=new ce,d=s(10330789,.28),f=s(2237222,.023);function m(r,p){const a=r.map(([v,g])=>new ze(g,v));e(new Xo(a,64),p,[0,0,0],h).rotation.z=-Math.PI/2}m([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(r=>[[r-.004,ht],[r-.003,.315],[r+.003,.315],[r+.004,ht]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],l);for(const r of[.224,.229,.271,.288])m([[.106,r-.002],[.111,r],[.107,r+.002]],f);m([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],c),m([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],u),m([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],d),m([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],n),m([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],d),m([[.105,0],[.105,.041],[.1,.044]],n),m([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],u);for(let r=0;r<15;r++){const p=r*2*Math.PI/15,a=(b,y)=>[b,y*Math.cos(p),y*Math.sin(p)],v=new qe(.023,.084,.042,1,4,1),g=v.attributes.position;for(let b=0;b<g.count;b++){const y=g.getY(b),_=g.getZ(b);g.setXYZ(b,g.getX(b)-.008*Math.cos(66*y),y,_*(.82+Math.pow(y/.043,2)*.41))}v.computeVertexNormals(),e(v,d,a(.086,.15),h).rotation.x=p,r%3===0&&(e(new Ze(.014,.014,.004,14),c,a(.104,.074),h).rotation.z=Math.PI/2,e(new Ze(.009,.009,.008,6),u,a(.107,.074),h).rotation.z=Math.PI/2)}for(let r=0;r<56;r++)for(const p of[-1,1]){const a=r*Math.PI/28;t(p*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,c,0,h).rotation.set(a,p*.34,0,"XYZ")}return o(h),ne.flatMap((r,p)=>[-Pt,Pt].map((a,v)=>{const g=new ce,b=h.clone();return g.position.set(a,ht,-r),b.scale.x=Math.sign(a),g.add(b),i.add(g),{pivot:g,rim:b,index:p*2+v}}))}const Ts=(...i)=>new E(...i);function Ft(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry;o.deleteAttribute("uv"),o.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o),i.remove(t)}for(const[t,o]of e){const s=Io(o);i.add(new Ye(s,t)),o.forEach(l=>l.dispose())}}class Ds{constructor(e,t){this.root=new ce,this.root.visible=!1,e.scene.add(this.root);const o=this.body=new ce;this.root.add(o),this.capture=new Zo(256,{generateMipmaps:!0,minFilter:To}),this.probe=new Yo(.18,520,this.capture),this.next=0;const s=(w,R=.04,q=0)=>new Z({uniforms:{...t,paint:{value:new Se(w).convertLinearToSRGB()},shine:{value:q},gloss:{value:R},surround:{value:this.capture.texture}},side:Ue,vertexShader:`varying vec3 P,N,localPos;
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
    }`}),l=s(4413801,.53),n=s(462613,.73),c=s(461067,.055),u=s(6514542,.91),h=s(3356989,.17),d=s(1513241,.014),f=s(3490634,.26),m=s(14444820,.15,.08),r=s(14278874,.31,.06),p=this.red=s(10096907,.16,.37),a=this.head=s(13289647,.29),v=this.reverse=s(12101007,.21),g=(w,R,q=[0,0,0],B=o)=>{const G=new Ye(w,R);return G.position.set(...q),B.add(G),G},b=(w,R,q,B,G,N,V,oe=0,we)=>g(oe?new ut(B,G,N,2,oe):new qe(B,G,N),V,[w,R,q],we);function y(w,R,q){const B=w.map(G=>Ts(...G));g(new Ko(new Qo(B),Math.max(8,B.length*3),R,7,!1),q)}const _={add:g,box:b,bead:y,finish:Ft,finishMat:s,paint:l,chrome:u,grey:h,seal:c,gold:m,cladding:f,tyre:d};zs(_),this.wheels=Ps(this.root,_),n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;const S=s(4798772,.045);b(0,.92,.23,1.535,.069,2.13,c,.03),b(0,.971,-.696,1.411,.104,.408,h,.046),b(0,.991,1.135,1.384,.147,.405,S,.056);for(const w of[-1,1])b(w*.394,1.026,.319,.538,.327,.15,S,.063).rotation.x=.16,b(w*.394,1.222,.372,.341,.17,.139,S,.056),b(w*.394,1.113,1.18,.321,.139,.143,S,.047);const C=new ce;o.add(C),C.position.set(-.378,.967,-.42),C.rotation.x=-.34,this.steering=new ce,C.add(this.steering),g(new Be(.172,.017,12,56),c,[0,0,0],this.steering),b(0,0,0,.325,.046,.034,c,.015,this.steering),b(0,-.016,0,.151,.111,.046,h,.022,this.steering);for(const w of[-1,1])b(w*.078,-.091,0,.03,.139,.031,c,.012,this.steering).rotation.z=w*.51;Ft(this.steering),b(0,1.29,-.437,.252,.079,.036,c,.012),b(0,1.028,1.33,.238,.046,.076,c,.018),b(0,1.036,1.369,.212,.021,.013,p,.005);const U=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([w,R,q])=>Array.from({length:25},(B,G)=>{const N=G/12-1;return[q*N,R+.031*(1-N*N),w+(w<0?1:-1)*.052*N*N]}));g(te(U.slice(0,3)),n),g(te(U.slice(-3)),n),g(te(U.slice(2,-2).map(w=>w.map(([R,q,B])=>[R,q+.012,B]))),l);for(let w=0;w<10;w++){const R=(w+.6)/10,q=U.at(-3).map((B,G)=>B.map((N,V)=>N+(U.at(-2)[G][V]-N)*R+(V===1?.005:0)));y(q,.0013,h)}for(const w of[-1,1]){const R=N=>N.map(([V,oe,we])=>[V*w,oe,we]),q=U.map(N=>N[24]),B=q.map(([,N,V])=>[.816,.912+.026*V,V]);g(te(q.map((N,V)=>R([N,B[V]]))),n),y(R(q),.028,l),y(R(q.map(([N,V,oe])=>[N+.018,V-.015,oe])),.008,u),y(R(B),.019,c),y(R(B.map(([N,V,oe])=>[N+.023,V,oe])),.007,u);const G=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];g(te(G.map(R)),l),y(R(G[0]),.012,c),y(R(G[1]),.015,l);for(const N of[.183,.244]){const V=[.827,.917,N],oe=[.699,1.406,N+.035];y(R([V,oe]),.009,c)}g(te([R([[.827,.917,.183],[.699,1.406,.218]]),R([[.827,.917,.244],[.699,1.406,.279]])]),c),y(R([[.831,.931,.844],[.721,1.368,.73]]),.01,c),y(R([[.827,.945,1.054],[.724,1.364,.854]]),.004,u),y(R([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,c)}Ss(_,a,p,v),this.wiper=new ce,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new ce,this.wiper.add(this.arm),b(-.387,0,.003,.773,.014,.018,c,.006,this.arm),b(-.465,.009,0,.581,.007,.009,h,0,this.arm),b(0,.38,-2.444,.525,.135,.013,c,.006),b(0,.294,-2.405,.739,.068,.021,c,.009);for(let w=-1;w<=1;w++)b(0,.287+w*.017,-2.419,.67,.005,.009,h);for(const w of[-1,1])b(w*.574,.308,-2.407,.268,.069,.02,c,.009),b(w*.574,.308,-2.418,.241,.048,.012,r,.006);b(0,.654,-2.335,.684,.336,.094,u,.039),b(0,.656,-2.387,.623,.282,.017,c,.008);for(let w=0;w<8;w++)b(0,.534+w*.034,-2.398,.606,.009,.008,u);b(0,.654,-2.404,.017,.274,.011,u),b(0,.686,2.334,.65,.205,.051,h,.018),b(0,.807,2.345,.668,.022,.036,u,.01);const T=st(512,112,w=>{w.fillStyle="#e5e1d5",w.fillRect(0,0,512,112),w.font="bold 72px Arial",w.fillStyle="#1b2631",w.textAlign="center",w.fillText("HORIZON",256,82)}),$=new zt({map:T});for(const w of[-1,1])g(new Te(.492,.109),$,[0,w>0?.68:.38,w>0?2.365:-2.452]).rotation.y=w>0?0:Math.PI;for(const w of[-.602,-.518])g(new Ze(.038,.038,.25,32,1,!0),u,[w,.197,2.289]).rotation.x=Math.PI/2,g(new Ze(.033,.033,.22,32),c,[w,.197,2.297]).rotation.x=Math.PI/2,g(new Be(.035,.003,8,28),u,[w,.197,2.415]);b(0,.831,-2.329,.046,.03,.052,u,.009);for(const[w,R]of[[-2.335,.87],[2.322,.875]])y([[-.048,R,w],[-.016,R+.04,w],[.002,R+.011,w],[.017,R+.024,w],[.047,R,w]],.005,u),y([[-.048,R,w],[.047,R,w]],.004,u),g(new Kt(.011,12,8),m,[.011,R+.031,w]);Ft(o);const H=st(128,256,w=>{w.filter="blur(9px)",w.fillStyle="#000e",w.fillRect(17,18,94,220)});g(new Te(2.63,5.42),new zt({map:H,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,o,s,l,n){const c=o.road,u=Math.cos(o.yaw),h=Math.sin(o.yaw);this.root.position.set(o.x,c.y(o.s,o.x),-o.s),this.root.rotation.set(c.grade(o.s)*u+c.bank(o.s)*h,-o.yaw,c.bank(o.s)*u-c.grade(o.s)*h,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-n,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:d,rim:f,index:m}of this.wheels){const r=o.wheels[m];d.rotation.y=-r.steering,f.rotation.x=r.rotation;const p=o.s+r.a*u-r.b*h,a=o.x+r.a*h+r.b*u,v=this.root.position.y+this.root.rotation.x*r.a+this.root.rotation.z*r.b;d.position.y=ht-.004+Do.clamp(c.y(p,a)-v,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,l>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=l+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}function Wt(i){return[[i,.863,-.91],[i*.86,1.63,-.32]]}function Rs(i,e){const[t,o]=Wt(i),[s,l]=Wt(e),n=new Fe;n.setAttribute("position",new Ie([...t,...s,...o,...l],3));const c=u=>(u[0]-i)/(e-i);return n.setAttribute("uv",new Ie([0,0,1,0,c(o),1,c(l),1],2)),n.setIndex([0,1,2,2,1,3]),n}const Ve=960,kt=540,tt=487,Ae=486,Tt=74,Dt=384,Je=.1;function Cs(i,e,t,o){const s=Math.hypot(tt-i,Ae-e),l=Math.atan2(Ae-e,tt-i);return s>=Tt&&s<=Dt&&l>=Je-.01+Math.min(t,o)&&l<=Je+.01+Math.max(t,o)}function As(i,e=Math.random){if(i.type!=="hit"&&(i.wheel>=2||i.depth<.045||i.speed<3))return;const t=i.wheel==null?Math.sign(-i.nx):i.wheel%2?1:-1,o=D(i.speed*(i.type==="hit"?.061:i.depth*.35));if(!(o<.09))return{x:Ve/2+t*(173+e()*163),y:Ae-20-o*(53+e()*178),count:Math.ceil(3+o*13),radius:1.15+o*4.4}}const Ls=`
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
  }`,Fo=`
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`,js=J+Fo+`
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
  }`,qs=Fo+`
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
  }`;class Is{constructor(e,t,o){this.hdr=e.extensions.has("EXT_color_buffer_float"),this.camera=new Jo,this.u={...t,...o};for(const[n,c]of Object.entries({frame:null,depthMap:null,cabinImage:null,flare:null,history:null,dt:0,resetMeter:1,shutter:0,origin:new E,inverseVP:new pt,previousVP:new pt}))this.u[n]={value:c};const s=new Te(2,2),l=n=>{const c=new Ye(s,new Z({uniforms:this.u,fragmentShader:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}"}));return c.frustumCulled=!1,c};this.meter=l(Ls),this.shafts=l(js),this.finish=l(qs),this.history=[0,1].map(()=>new Pe(1,1,{depthBuffer:!1,type:this.hdr?lo:es})),this.u.history.value=this.history[0].texture,this.valid=!1}prepare(e,t,o){const s=this.u;e.getDrawingBufferSize(s.px.value);const{x:l,y:n}=s.px.value,c=s.quality.value,u=this.hdr&&c>=2,h=c===3&&l*n<24e5?2:0,d=[l,n,c,h].join(":");if(this.key!==d){for(const r of[this.world,this.cabin,this.air])r?.dispose();this.key=d;const f=u?{type:lo}:{colorSpace:Lt};this.world=new Pe(l,n,{...f,depthTexture:new Bt(l,n)}),this.cabin=new Pe(l,n,{...f,samples:h});const m=c===3?3:4;this.air=new Pe(Math.ceil(l/m),Math.ceil(n/m),{...f,depthBuffer:!1}),s.frame.value=this.world.texture,s.depthMap.value=this.world.depthTexture,s.cabinImage.value=this.cabin.texture,s.flare.value=this.air.texture,this.valid=!1}s.px.value.set(1/l,1/n),s.origin.value.copy(t.position),t.updateMatrixWorld(),s.inverseVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),s.dt.value=o,s.resetMeter.value=+!this.valid,s.shutter.value=this.valid&&o>0&&o<.08?Math.min(.52,.006/o):0,this.valid||s.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}compose(e,t){const o=this.u;(o.dt.value>0||!this.valid)&&(e.setRenderTarget(this.history[1]),e.render(this.meter,this.camera),this.history.reverse(),o.history.value=this.history[0].texture),o.quality.value>=2&&(e.setRenderTarget(this.air),e.render(this.shafts,this.camera)),e.setRenderTarget(null),e.render(this.finish,this.camera),o.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.valid=!0}}class Us{constructor(e,t){const o=document.createElement("canvas");o.width=Ve,o.height=kt,this.ctx=o.getContext("2d");const s=new Qt(o);s.generateMipmaps=!1,s.minFilter=At,this.u={outside:{value:0},blade:{value:0},speed:{value:0},film:{value:s},px:{value:new ze},mode:{value:0},gain:{value:1},t:{value:0}},this.lens=new Is(e,t,this.u),this.reset()}reset(){this.ctx.clearRect(0,0,Ve,kt),this.drops=[],this.repeat=!1,this.wash=0,this.decay=0,this.phase=0,this.wiping=!1,this.angle=0,this.u.blade.value=Je,this.u.film.value.needsUpdate=!0,this.lens.valid=!1}wipe(e=!1){e&&(this.wash=.43,this.repeat=!0),this.wiping=!0}update(e,t,o,s,l){if(e===0)return;const n=this.ctx,c=o.road.id,u=t.glass/100,h=[14,8,2,.75,73][c]*(1+Math.min(o.speed/50,.72));let d=!1;const f=this.wiping?Math.sin(Math.PI*Math.min(1,this.phase+e*1.14))*2.91:this.angle;if(this.decay+=e,this.decay>1&&(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle=c===4?"#ffffff12":"#ffffff04",n.fillRect(0,0,Ve,kt),n.restore(),this.decay=0,d=!0),u)for(const m of l){const r=As(m);if(r){n.fillStyle=c===0?"#d7e8faa6":m.material==="water"?"#a5c7e452":c===1?"#41322a80":"#62412989";for(let p=0;p<r.count;p++){const a=.5+Math.random()**2*r.radius,v=(Math.random()-.5)*123;n.beginPath(),n.ellipse(r.x+v,r.y+78*Math.random()-.5*Math.abs(v),a,a*(1.1+Math.random()),v*.007,0,7),n.fill()}d=!0}}if(this.wash>0&&(this.wash=Math.max(0,this.wash-e),u))for(let m=Math.random();m<e*470;m++){const r=tt+(Math.random()-.5)*578,p=Ae-238+Math.random()*170;n.fillStyle="#d3edff66",n.beginPath(),n.ellipse(r,p,1+Math.random()*3,3+Math.random()*7,(r-tt)*.0016,0,7),n.fill(),this.drops.length<62&&this.drops.push({x:r,y:p,r:2+Math.random()*3}),d=!0}if(this.drops.length&&u)for(let m=this.drops.length-1;m>=0;m--){const r=this.drops[m];if(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#ffffffda",n.beginPath(),n.arc(r.x,r.y,r.r+1.5,0,7),n.fill(),n.restore(),r.y+=e*(r.r*8-o.speed*.44),r.x+=e*(Math.sin(r.y*.08)*4-o.v),d=!0,r.y>Ae+17||r.y<0||r.x<0||r.x>Ve||this.wiping&&Cs(r.x,r.y,this.angle,f)){this.drops.splice(m,1);continue}for(let p=0;p<m;p++){const a=this.drops[p];if((r.x-a.x)**2+(r.y-a.y)**2<(r.r+a.r)**2){r.r=Math.min(7,Math.hypot(r.r,a.r)),this.drops.splice(p,1),m--;break}}n.fillStyle="#cceeff59",n.strokeStyle="#edfaff85",n.lineWidth=.8,n.beginPath(),n.ellipse(r.x,r.y,r.r,r.r*1.2,0,0,7),n.fill(),n.stroke(),d=!0}if(u)for(let m=Math.random();m<e*h;m++){const r=Math.random()*Ve,p=60+Math.random()*(Ae-58),a=.65+Math.random()**3*2.4;if(c===4&&a>1.8&&this.drops.length<62){this.drops.push({x:r,y:p,r:a});continue}n.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][c],n.beginPath(),n.ellipse(r,p,a,a*(c===4?1.6:.83),0,0,Math.PI*2),n.fill(),c===4&&(n.strokeStyle="#edfaff9a",n.lineWidth=.85,n.beginPath(),n.arc(r,p,a,.3,2.1),n.stroke()),d=!0}this.wiping&&(this.phase=Math.min(1,this.phase+e*1.14),n.save(),n.translate(tt,Ae),n.globalCompositeOperation="destination-out",n.lineWidth=Dt-Tt,n.strokeStyle="#fffffffa",n.beginPath(),n.arc(0,0,(Dt+Tt)/2,Math.PI+Je-.01+Math.min(f,this.angle),Math.PI+Je+.01+Math.max(f,this.angle)),n.stroke(),n.restore(),this.angle=f,this.phase>=1&&(this.wiping=this.repeat,this.repeat=!1,this.phase=0),d=!0),d&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=Je+this.angle,this.u.speed.value=D(o.speed/38),this.u.gain.value=u,this.u.mode.value=t.lens,this.u.t.value=s.clockT.value}draw(e,t,o,s){this.lens.prepare(e,o,s),e.setRenderTarget(this.lens.world),e.render(t.scene,o),e.setRenderTarget(null)}}const $t={powder:[14083323,1.08,.165,5.3,2.5],snow:[13228781,.78,.102,7,1.9],ice:[12639722,.44,.036,10,.4],water:[11980766,.54,.043,10,.67],mud:[7491640,.58,.067,11,.97],dirt:[12554594,1.1,.154,4.4,3],grass:[10059843,.68,.068,7,1.6],ash:[6510932,1.2,.126,4,2.8],gravel:[12297610,.49,.052,12,.83],asphalt:[10330021,.83,.119,4.1,2.4],wood:[10052156,.53,.048,9.81,.9]};for(const i of Object.values($t))i[0]=new Se(i[0]);class Fs{constructor(e,t){const o=this.geo=new Fe;this.capacity=384;for(const l of["position","color","particle"])o.setAttribute(l,new ft(new Float32Array(this.capacity*3),3).setUsage(Ro));const s=new Co(o,new Z({uniforms:t,vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:J+`attribute vec3 particle; varying vec3 shade;varying vec2 densityShape;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(particle.x*715./max(.2,-mv.z),1.,50.);
        densityShape=particle.yz;
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,fragmentShader:`varying vec3 shade; varying vec2 densityShape;
        void main(){
          float r=length((gl_PointCoord-.5)*vec2(1.+densityShape.y,1.));
          float soft=1.-smoothstep(.03,.5,r);
          gl_FragColor=vec4(shade,densityShape.x*soft);
        }`}));s.frustumCulled=!1,e.add(s),this.pool=Array.from({length:this.capacity},()=>({life:0})),this.reset()}reset(){for(const e of this.pool)e.life=0;this.index=0,this.geo.setDrawRange(0,0)}update(e,t){if(!e)return;for(const c of t){const u=$t[c.material]||$t.gravel,h=c.type==="hit"?25:1+Math.min(14,Math.floor(((c.depth||0)+.07)*c.speed+Math.min(4,c.slip||0)));for(let d=0;d<h;d++){const f=this.pool[this.index++%this.capacity],m=Math.min(8,c.speed*.28)*Math.random();f.x=c.x,f.s=c.s,f.y=c.y+.09,f.vx=c.nx*m+Math.random()-.5,f.vs=c.ns*m+Math.random()-.5,f.vy=.55+m*(.3+.57*Math.random()),f.profile=u,f.life=f.duration=u[1]*(.68+.46*Math.random()),f.size=u[2]*(.63+.72*Math.random())}}const{position:o,color:s,particle:l}=this.geo.attributes;let n=0;for(const c of this.pool){if(c.life<=0||(c.life-=e,c.life<=0))continue;const[u,,,h,d]=c.profile,f=Math.exp(-d*e);c.vx*=f,c.vs*=f,c.x+=c.vx*e,c.s+=c.vs*e,c.vy-=h*e,c.y+=c.vy*e;const m=c.life/c.duration,r=d>1.8;o.setXYZ(n,c.x,c.y,-c.s),s.setXYZ(n,u.r,u.g,u.b),l.setXYZ(n,c.size*(r?3.2-m*2.2:1),m*(r?.36:.88),r?0:Math.min(.95,Math.abs(c.vy)*.19)),n++}if(n)for(const c of[o,s,l])c.needsUpdate=!0;this.geo.setDrawRange(0,n)}}class Ns{constructor(e){this.count=260;const t=new Fe;this.points=new ft(new Float32Array(this.count*36),3),this.points.setUsage(Ro),t.setAttribute("position",this.points),this.params=new ft(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new Ye(t,new Z({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,transparent:!0,side:Ue,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:o,s,yaw:l,road:n}=e,c=Math.cos(l),u=Math.sin(l),h=n.id===0||n.id===2||n.id===4||e.off>.15,d=D(e.slide+Math.abs(e.v)*.25+e.wheelspin*.65);if(!h&&d<.38){this.previous=null;return}const f=[];for(const m of[-.89,-.67,.67,.89]){const r=o+c*m-u*1.38,p=s-u*m-c*1.38;f.push([r,n.y(p,r)+.012,-p])}if(this.previous){let m=this.index*12;for(const r of[0,2])for(const[p,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(p?f:this.previous)[a+r];this.params.setXYZ(m,a,p?e.distance:this.previousDistance,t),this.points.setXYZ(m++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=f}}function Es(i){const e=Math.cos(i.yaw),t=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const l=i.road.obstacles.get(s);if(l){for(const n of l)if(!(Math.abs(n.s-i.s)>3+n.radius||Math.abs(n.x-i.x)>3+n.radius))for(const c of[1.32,-1.32,0]){const u=i.x+c*t-n.x,h=i.s+c*e-n.s,d=Math.hypot(u,h)||.001,f=.94+n.radius-d;if(f<=0)continue;const m=u/d,r=h/d,p=m*t+r*e,a=m*e-r*t;i.x+=m*f,i.s+=r*f;const v=-(i.u*p+(i.v+i.omega*c)*a);if(v<=0)continue;const g=v*(n.material==="post"?1.02:1.16)/(1+(c*a)**2/i.inertia);i.u+=g*p,i.v+=g*a,i.omega=D(i.omega+g*c*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=D(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=p*i.bump,i.emit({type:"hit",x:n.x,s:n.s,y:i.road.y(n.s,n.x),material:n.material,speed:v,nx:m,ns:r,wheel:null}))}}}}const{abs:ue,sign:se,cos:xo,sin:Nt,atan2:Mt,tanh:Gs}=Math,Vs=[490,300,208,157,122];class Os{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,wheelspin:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:ne.flatMap(e=>[-Pt,Pt].map(t=>({a:e,b:t,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const o=this.road,s=ue(this.u),l=t.Space,n=t.KeyA||t.ArrowLeft,c=t.KeyD||t.ArrowRight,u=t.KeyW||t.ArrowUp,h=t.KeyS||t.ArrowDown,d=+!!c-+!!n;h&&!u&&this.u<.18&&(this.reverse=!0),u&&this.u>-.18&&(this.reverse=!1);const f=(this.reverse?u:h)||u&&h,m=(this.reverse?h:u)&&!f;this.braking=f||l?1:0,this.throttle=ve(this.throttle,m?1:0,10,e);const r=Mt(this.v+this.omega*ne[0],Math.max(4,s)),p=this.u>0&&d*r>.04;this.steer=ve(this.steer,d,d?p?9.4:6.4:9,e);const a=.46/(1+.012*s*s)+.047,v=this.u>0&&this.steer*r>0?Math.max(0,ue(r)-.025):0;this.angle=this.steer*Math.min(.61,a+v*.89),this.slide=ve(this.slide,l?1:0,l?15:2.95,e);const g=xo(this.yaw),b=Nt(this.yaw);let y=0,_=0,S=0,C=0,A=0,U=0,T=0,$=0,H=0,w=0;const R=o.height(this.s);this.shift=Math.max(0,this.shift-e);const q=Vs[this.gear-1],B=Mt(ue(this.v+this.omega*ne[1]),Math.max(4,s)),G=D((B-.03)/.14),N=(this.reverse?-3.5:7.85/(1+.03*s))*this.throttle*(1-.62*Nt(Math.PI*this.shift/.26)),V=D(this.slide*3.6)*this.throttle,oe=1-this.assist*.28*(1-V);for(const[Me,x]of this.wheels.entries()){const{a:M,b:k}=x,P=M>0;o.contact(this.s+M*g-k*b,this.x+M*b+k*g,x);const L=D(x.height-R-(M*g-k*b)*o.grade(this.s),-.18,.23),j=x.initial?(L-x.travel)/e:0;x.travel=L,x.compression=L-this.heave-this.pitch*M+this.roll*k,$+=L*.25,H+=L*se(k)*.25,w+=L*se(M)*.25;const F=(P?-.5:.5)*this.ax*.51/2.8-se(k)*this.ay*.51/3.08;x.load=this.mass*D((P?2.645:2.26)+F+D(7*x.compression+j*.39,-.68,.68),.35,5);const W=x.mu*x.load/this.mass,Y=x.steering=ks(this.angle,M,k),ee=xo(Y),ke=Nt(Y),Ee=this.u-this.omega*k,vt=this.v+this.omega*M,re=Ee*ee+vt*ke,Qe=vt*ee-Ee*ke,gt=P?0:N*.5,xt=(f?P?3.5:2.4:0)+(!P&&l?6:0);x.initial||(x.spin=re,x.initial=!0),x.spin+=gt*e*51,x.spin=se(x.spin)*Math.max(0,ue(x.spin)-xt*e*51);const at=x.spin-re;x.slip=Mt(Qe,Math.max(3,ue(re)));const bt=P?0:this.slide,jt=-W*Gs(13*x.slip/x.mu)*(1-.86*bt),Eo=at/(e*52),Go=D((at-.75)/3.5),so=!P&&!l&&!f&&!this.reverse?this.throttle*oe*D(s/8):0,Vo=D((x.mu-.63)/.42),Oo=so*(.12+.15*Go+.12*G+Vo*.38*(1-this.assist*.44)),io=Math.sqrt(Math.max(0,W**2-jt**2*(.91-Oo))),yt=D(Eo,-io,io),ao=se(jt)*Math.min(ue(jt),Math.sqrt(Math.max(0,W**2-yt**2)));x.spin=D(x.spin-yt*e*51,-53,53);const Bo=Math.max(0,6150/q-re),Wo=P||this.reverse?5:Math.min(Bo,1.4+s*.11+so*4.8*G);x.spin=re+D(x.spin-re,-(f||bt>.1?55:5),Wo),!P&&!f&&!l&&!this.reverse&&(U+=.5*D((x.spin-re-1.5)/6)),x.rotation=(x.rotation-e*x.spin/ht)%(2*Math.PI),P||(A+=ue(x.spin)*.5);const no=yt*ee-ao*ke,ro=ao*ee+yt*ke;y+=no,_+=ro,S+=M*ro-k*no,T+=x.loose*.25;const qt=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(x.depth*(.66+.043*this.speed)+x.depth**2*(1.15+.022*this.speed**2));C+=qt,S+=k*qt*D(this.u,-1,1)-M*qt*D(this.v,-1,1),x.depth>.45&&(x.lastDepth??x.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=D(x.depth*this.speed*.074),this.pitchRate-=this.bump*.45*se(M),this.rollRate-=this.bump*.65*se(k),this.emit({type:"hit",x:x.x,s:x.s,y:x.height,material:x.material,speed:this.speed*.53,nx:g*se(k),ns:-b*se(k),wheel:Me}),this.hitCooldown=.22),x.lastDepth=x.depth,x.spray-=e,x.spray<=0&&this.speed>2&&(x.depth>.04||ue(Qe)>1||l||o.id===0||o.id===2)&&(this.emit({type:"spray",material:x.material,x:x.x,s:x.s,y:x.height,speed:this.speed,nx:g*se(k)-b*se(this.u),ns:-b*se(k)-g*se(this.u),wheel:Me,depth:x.depth,slip:ue(Qe)}),x.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=T,this.wheelspin=U;const we=o.grade(this.s),Ke=.19+.0012*s**2+.33*(1-this.throttle)*D(s/4)+C;this.ax=y-9.81*we*g*D(s)-se(this.u)*Math.min(s/e,Ke),this.ay=_+9.81*we*b*D(s),this.omega+=e*(S/this.inertia-.31*this.omega),this.assist&&!l&&(this.omega+=e*this.assist*(1-.59*V)*(2.5*Mt(this.v,Math.max(s,3))*se(this.u)-.57*this.omega)),this.omega=D(this.omega,-4,4),this.u+=(y+this.omega*this.v-9.81*we*g*D(s))*e,this.u=D(se(this.u)*Math.max(0,ue(this.u)-e*Ke),-50,50),this.reverse&&m&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+C/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(b*this.u+g*this.v)*e,this.s+=(g*this.u-b*this.v)*e,this.distance+=this.speed*e,this.bump=ve(this.bump,0,6,e),Es(this),this.rollRate+=e*(63*(D(.008*this.ay-H*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(D(.005*this.ax+w*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*($-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const Ne=q*A;if(!this.shift&&!this.reverse){const Me=q*s,x=Me+(1-G)*D(Ne-Me,0,650),M=this.gear+(x>5650&&this.gear<5?1:Me<2190&&this.gear>1&&!l?-1:0);M!==this.gear&&(this.gear=M,this.shift=.26)}this.rpm=ve(this.rpm,D(Ne+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:o}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:o.x(e),yaw:Math.atan(o.slope(e))})}}function Bs(){const i=[],e=[],t=[];for(let s=0;s<2;s++){const l=i.length/3;for(let n=0;n<=4;n++){const c=n/4;for(let u=0;u<=4;u++){const h=u/4,d=(h-.5)*(s?.91:1),f=.13*Math.sin(Math.PI*c)*Math.sin((h*1.8+s*.5)*Math.PI);if(i.push(s?f:d,c*(s?.88:.97)-.5,s?-d:f),e.push(s?1-h:h,c),u===4||n===4)continue;const m=l+n*5+u;t.push(m,m+1,m+5,m+1,m+6,m+5)}}}const o=new Fe;return o.setAttribute("position",new Ie(i,3)),o.setAttribute("uv",new Ie(e,2)),o.setIndex(t),o}const Ws=`
  varying vec3 p,base;
  varying vec2 st;
  uniform float clockT,quality,chase;
  uniform vec3 eye;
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
    local.xz*=fade;
    p=(instanceMatrix*vec4(local,1.)).xyz;
    float phase=dot(center.xz,vec2(.49,.23));
    p.x+=uv.y*uv.y*(sin(clockT*.65+phase)+.35*sin(clockT*1.92+phase))*min(.089,.009*instanceMatrix[1].y);
    base=instanceColor;
    base.r*=.90+.08*sin(phase+uv.x*4.);
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`;function $s(i,e,t,o){const s=ge(53271+i*173+o*127+e.id*378),l=e.id;if(!(l===3&&o<0))for(let n=0;n<(l===3?2:4);n++){const c=i+5+n*11+s()*5,u=1.48+s()*3.6;if(o>0&&i/48%7===2&&Math.abs(c-i-24)<10)continue;const h=3+Math.floor(s()*5);for(let d=0;d<h;d++){const f=c+(s()-.5)*5,m=e.x(f)+o*(e.width+u+s()*1.55),r=e.y(f,m),p=.23+s()**2*.94;l===0?d%3===0?t.broken.add(m,r-.22,-f,1.6,p*.93,1.6,7431507,s()*6,0,(s()-.5)*.58):t.tree.add(m,r+p*.37,-f,p*.66,p,1,12045285,s()<.5?0:Math.PI):l===4?t.canopy.add(m,r+p*.39,-f,p*1.16,p,1,new Se(.25+s()*.49,1,.74),s()<.5?0:Math.PI):l===1?d%2===0&&t.broken.add(m,r-.11,-f,p,p*1.2,p,2103606,s()*6,0,(s()-.5)*1.43):t.foliage.add(m,r+p*.32,-f,p*1.66,p,1,s()>.5?12559481:16310961,s()<.5?0:Math.PI)}}}const Ht=2;class Hs{constructor(e){this.u=e,e.reflectionMap={value:null},e.reflectionVP={value:new pt},e.reflectionOn={value:0},this.camera=new St,this.camera.layers.set(Ht),this.normal=new E,this.anchor=new E,this.direction=new E,this.last=-1/0}draw(e,t,o,s,l){const n=this.u,c=n.quality.value,{road:u,s:h}=s;if(n.reflectionOn.value=0,c<2||u.id===3){this.target&&(this.target.dispose(),this.target=null,n.reflectionMap.value=null);return}const d=c===3?512:320,f=Math.round(d/Do.clamp(o.aspect,.62,2.3)),m=n.clockT.value;if(!this.target)this.target=new Pe(d,f,{colorSpace:Lt}),n.reflectionMap.value=this.target.texture;else if(this.target.width===d&&this.target.height===f&&this.region===u.id&&this.time===n.tod.value&&this.beams===n.beams.value&&l>0&&m>=this.last&&m-this.last<(c===3?.032:.059)&&this.cameraPosition.distanceToSquared(o.position)<1){n.reflectionOn.value=1;return}this.target.setSize(d,f);const r=u.bank(h),p=this.normal.set(-r,1,u.grade(h)-r*u.slope(h)).normalize(),a=this.anchor.set(u.x(h),u.height(h),-h),v=this.camera;v.position.copy(o.position).sub(a).reflect(p).add(a),v.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(p),o.getWorldDirection(this.direction).reflect(p),v.lookAt(this.direction.add(v.position)),v.fov=Math.min(o.fov+14,125),v.aspect=o.aspect,v.near=.14,v.far=510,v.updateProjectionMatrix(),v.updateMatrixWorld();const g=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t.scene,v)}finally{e.setRenderTarget(g)}n.reflectionVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),n.reflectionOn.value=1,this.last=m,this.region=u.id,this.time=n.tod.value,this.beams=n.beams.value,this.cameraPosition??=new E,this.cameraPosition.copy(o.position)}}class Xs{constructor(e,t){this.u=e,this.inactive=new Bt(1,1),this.inactive.compareFunction=co,this.inactive.needsUpdate=!0,e.sunDepth.value=this.inactive,this.camera=new ts(-48,48,48,-48,.5,280),this.camera.layers.set(1),this.solid=new zt({side:Ue,colorWrite:!1}),this.leaves=new Map;for(const[,o]of[t.tree,t.canopy,t.crown,t.broadleaf].filter(Boolean))this.leaves.set(o,new Z({uniforms:o.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{SUN_DEPTH:1},side:Ue,colorWrite:!1}));this.center=new E,this.anchor=new E,this.dir=new E,this.valid=!1}draw(e,t){const{u:o,camera:s}=this,l=o.quality.value;if(l<2||o.tod.value===2){o.sunPixel.value=0,o.sunDepth.value=this.inactive,this.valid=!1,l<2&&this.target&&(this.target.dispose(),this.target=null);return}const n=l===3?1536:1024;if(this.center.copy(o.eye.value),this.center.x+=o.facing.value.x*16,this.center.z+=o.facing.value.y*16,this.valid&&this.anchor.distanceToSquared(this.center)<144&&this.dir.equals(o.sun.value)&&this.target.width===n)return;if(!this.target||this.target.width!==n){this.target?.dispose();const d=new Bt(n,n);d.compareFunction=co,d.minFilter=d.magFilter=At,this.target=new Pe(n,n,{depthTexture:d,format:Po})}this.dir.copy(o.sun.value),this.anchor.copy(this.center),s.position.copy(this.center).addScaledVector(this.dir,145),s.lookAt(this.center),s.updateProjectionMatrix(),s.updateMatrixWorld();const c=o.sunView.value;c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);for(const d of[12,13]){const f=c.elements[d]*n*.5;s.projectionMatrix.elements[d]+=(Math.round(f)-f)*2/n}c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const u=[];let h=!0;e.setRenderTarget(this.target);try{for(const d of t.parts.values())for(const f of d.children){if(!f.layers.test(s.layers))continue;const m=this.leaves.get(f.material);if(m){const r=m.uniforms;h&&=!!(r.atlas||r.plants).value.image?.width}u.push([f,f.material]),f.material=m||this.solid}e.render(t.scene,s)}finally{for(const[d,f]of u)d.material=f;e.setRenderTarget(null)}o.sunDepth.value=this.target.depthTexture,o.sunPixel.value=1/n,this.valid=h}}const Zs=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,Ys=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,Ks=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,Qs=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Js=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,ei=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,ti=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,oi=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,si=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,ii=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,ai=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,ni=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,ri=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,li=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,ci=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,hi=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,di=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,fi=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,pi=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,ui=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,mi=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,vi=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,gi=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,xi=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,bi=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,yi=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,wi=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,Mi=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,ki=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,_i=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,zi=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,Si=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,Pi="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",Ti=Object.assign({"./art/0.webp":Zs,"./art/1.webp":Ys,"./art/2.webp":Ks,"./art/3.webp":Qs,"./art/4.webp":Js,"./art/asphalt_02-Diffuse.webp":ei,"./art/asphalt_02-arm.webp":ti,"./art/asphalt_02-nor_gl.webp":oi,"./art/brown_mud_03-Diffuse.webp":si,"./art/brown_mud_03-arm.webp":ii,"./art/brown_mud_03-nor_gl.webp":ai,"./art/canopy.webp":ni,"./art/clean_asphalt-Diffuse.webp":ri,"./art/clean_asphalt-arm.webp":li,"./art/clean_asphalt-nor_gl.webp":ci,"./art/forest_floor-Diffuse.webp":hi,"./art/forest_floor-arm.webp":di,"./art/forest_floor-nor_gl.webp":fi,"./art/grass.webp":pi,"./art/house.webp":ui,"./art/jungle.webp":mi,"./art/leather_red_02-nor_gl.webp":vi,"./art/pine_bark-Diffuse.webp":gi,"./art/pine_bark-arm.webp":xi,"./art/pine_bark-nor_gl.webp":bi,"./art/routes.webp":yi,"./art/snow_02-Diffuse.webp":wi,"./art/snow_02-arm.webp":Mi,"./art/snow_02-nor_gl.webp":ki,"./art/snow_floor-Diffuse.webp":_i,"./art/snow_floor-arm.webp":zi,"./art/snow_floor-nor_gl.webp":Si}),We=i=>Ti["./art/"+i+".webp"],Di=new et;function $e(i,e=!1){const t=Di.load(We(i));return t.colorSpace=e?Lt:os,t.wrapS=t.wrapT=Yt,t.anisotropy=8,t}function bo(i){return[$e(i+"-Diffuse",!0),$e(i+"-nor_gl"),$e(i+"-arm")]}class Ri{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const l of new Set(this.maps))l.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],o=bo(t),s=e===0?bo("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((l,n)=>this.u[l].value=this.maps[n])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function Ci(i){const e=new et().load(We("house"));e.anisotropy=4;const t=new Z({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Ue,blending:Ao,vertexShader:`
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
      float tongue=fb(adv*vec2(3.2,.38)+plume*2.);
      float heat=smoothstep(.16,.74,fuel+.19-h*.75+(tongue-.5)*.42)*mask;
      heat*=1.-smoothstep(.77,1.,h);
      vec3 c=vec3(1.13,.16,.012)*smoothstep(.05,.52,heat)
        +vec3(.6,.56,.11)*smoothstep(.47,.89,heat)+vec3(.1,.28,.46)*smoothstep(.86,1.,heat);
      c+=vec3(.36,.044,.006)*plume*mask*(1.-h);
      gl_FragColor=vec4(radiance(c)*vec3(1.,1.34,1.15),exp(-distance(cameraPosition,p)*.021));
    }`}),o=new Z({uniforms:i,transparent:!0,depthWrite:!1,side:Ue,forceSinglePass:!0,vertexShader:t.vertexShader,fragmentShader:J+`
      varying vec3 p; varying vec2 coord;
      void main(){
        vec2 uv=coord;
        float h=uv.y;
        float phase=p.z*.12+p.x*.032;
        vec2 drift=vec2(phase+.16*clockT,p.y*.15-clockT*.24);
        float swirl=fb(drift+fb(drift*1.6));
        float lateral=uv.x-.5+(.19-h*.4)*sin(phase*.74)+.18*(swirl-.5);
        float cloud=fb(vec2(lateral*5.,h*4.-clockT*.45)+1.7*swirl+phase);
        float edge=1.-smoothstep(.0,.49,min(1.,abs(uv.x-.5)));
        float core=1.-smoothstep(.035,.12+.36*h,abs(lateral));
        float feather=smoothstep(.0,.18,h)*(1.-smoothstep(.59,1.,h));
        float d=distance(p,cameraPosition);
        float alpha=core*edge*feather*smoothstep(.16,.73,cloud)*smoothstep(3.,14.,d)*exp(-.011*d);
        vec3 soot=mix(vec3(.055,.044,.049),mist*.55,swirl);
        vec3 hot=vec3(.75,.174,.032)*exp(-5.*h)*(.42+swirl);
        gl_FragColor=vec4(radiance(soot+hot),.67*alpha);
      }`}),s=new Z({uniforms:{...i,atlas:{value:e}},vertexShader:`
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
    }`});return{hut:[new qe,s],fire:[new Te,t],smoke:[new Te,o],hay:[new ss(.5,.8,4,10),s],wheel:[new Be(.435,.065,5,20),s]}}function Ai(i,e,t,o,s){for(let l=0;l<11;l++){const n=i+o()*48,c=e.x(n)+s*(8+o()*18),u=2.8+o()**2*8.5,h=e.y(n,c);t.fire.add(c,h+u*.39,-n,5+o()*9,u,1,16777215),l%3===0&&t.smoke.add(c,h+u*1.45,-n,9+u*1.37,u*2.66,1,16777215),t.glow.add(c,h+u*.36,-n,16,11,1,11675395)}}function Li(i,e,t,o,s,l){for(let n=-5;n<=5;n++){const c=n*1.6;if(s.box.add(i,e+.34,t+c,.145,1.48,.142,6832937,0,.24*(l()-.5),.2*(l()-.5)),!(n===5||n===0))for(const u of[.34,.74])s.box.add(i-o*.05,e+u,t+c+.8,.104,.116,1.71,9858370,0,.1*(l()-.5))}}function ji(i,e,t,o){for(let s=0;s<5;s++)o.box.add(i,e+s*.18,t,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,e+1.24,t+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,e+1.52,t,.23,.22,1.58,11635292),o.box.add(i,e+1.14,t,.03,.77,.03,2429960)}function qi(i,e,t,o){o.box.add(i,e+.58,t,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let l=0;l<3;l++)o.box.add(i+s*(.66+l*.05),e+.77+l*.16,t,.09,.13,2.41,10710850);o.box.add(i+.38*s,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const l of[-.85,.85]){o.wheel.add(i+s*.85,e+.43,t+l,1,1,1,65280,1.57);for(let n=0;n<5;n++)o.box.add(i+s*.85,e+.43,t+l,.063,.87,.04,7952194,0,n*.63)}}}function Ii(i,e,t,o,s,l,n){const c=(h,d)=>{const f=e.x(d)+h*s;return[f,e.y(d,f),-d]},u=Math.abs(i/48+(s===1?0:3))%6;if(u<3){const h=i+19+o()*6,[d,f,m]=c(13,h),r=-Math.atan(e.slope(h)),p=6.9,a=7.2+u*.85;n(d,h,3.65,"wood");const[v,g,b]=c(6.35,h+4);t.trunk.add(v,g+1.16,b,.14,2.47,.14,5849640),t.box.add(v,g+2.4,b,.23,.41,.23,16760425),t.glow.add(v,g+2.4,b,5,5,1,16754517);for(let T=-6;T<=6;T++)n(e.x(h+T)+s*6.6,h+T,.1,"wood");t.hut.add(d,f+1.32,m,p,3.35,a,0,r),t.hut.add(d,f-.04,m,p+.14,.77,a+.14,65280,r);for(let T=0;T<11;T++)t.hut.add(d,f+3+T*.2,m,p*(1-T/11),.227,a,65280,r);for(const T of[-1,1])t.hut.add(d+T*1.91*Math.cos(r),f+3.99,m-T*1.91*Math.sin(r),4.67,.192,a+.94,16711680,r,0,-T*.555);t.box.add(d+1.2,f+5.1,m+.8,.66,1.76,.66,8938835),t.box.add(d+1.2,f+6,m+.8,.76,.16,.76,5848626);const y=Math.abs(Math.floor(i/48)+ +(s<0))%3,_=(T,$,H,w,R,q,B,G=0,N=0)=>{t.box.add(d-s*T*Math.cos(r)+H*Math.sin(r),f+$,m+s*T*Math.sin(r)+H*Math.cos(r),w,R,q,B,r,G,N*s)};for(const T of[-1,1])_(3.49,1.62,T*(a*.5-.16),.19,2.89,.24,6439207),_(3.86,2.89,T*(a*.5+.18),.19,.34,.2,5715237);if(_(3.91,2.81,0,.15,.18,a+.95,9527350),y===0){_(4.16,.27,0,1.55,.42,2.32,6963753),_(4.99,.11,0,.32,.23,2.31,9790527),_(4.14,2.41,0,1.97,.14,2.85,5781280,0,.2),_(3.47,1.36,0,.13,2.13,1.16,3811095);for(const T of[-1,1])_(4.69,1.39,T*.98,.105,2.05,.105,11895115),_(4.21,1.04,T*.98,1.37,.103,.14,10843977)}else if(y===1){_(1.3,.96,a*.5+1.13,3.95,2.84,2.36,6899506),_(1.26,2.63,a*.5+1.05,4.67,.19,3.14,4270618,0,.19);for(let T=0;T<7;T++)_(3.31,1.27,a*.5+.23+T*.31,.08,2.26,.24,T%2?8804665:9987908)}else{for(let T=-2;T<=2;T++)_(3.65,2.91,T*1.73,.89,.16,.16,6896929);_(3.66,.57,0,.46,.33,a+.35,9329203)}l.push([d,h,6,9]);const[S,C,A]=c(6.6,h);Li(S,C,A,s,{box:{add:(T,$,H,...w)=>t.box.add(T+e.x(-H)-e.x(h),$+e.height(-H)-e.height(h),H,...w)}},o),ji(...c(8.7,h-7.5),t),qi(...c(7.7,h+10),t)}for(let h=0;h<4;h++){const d=i+o()*48,[f,m,r]=c(20+o()*16,d);t.hay.add(f,m+.74,r,3.55,1.87,3.4,255),t.box.add(f,m+2.33,r,.081,1.33,.081,5718823),l.push([f,d,3,4])}}function Ui(i,e,t){const o=s=>new E(e.x(s)-e.width-.31,e.height(s)-e.bank(s)*e.width+.67,-s);for(let s=i;s<i+48;s+=3){const l=o(s),n=o(s+3),c=n.clone().sub(l);t.box.add(l.x,l.y-.32,l.z,.116,.92,.116,8222583);for(const u of[0,.13])t.box.add(l.x+c.x*.5,l.y+c.y*.5+u,l.z-1.5,.093,.13,c.length()+.045,11183260,-Math.atan(c.x/3),Math.atan(c.y/3))}}function Fi(i,e,t,o,s){const l=i+24,n=e.x(l)+e.width+6,c=e.y(l,n),u=-l,h=e.id===3,d=e.id===1,f=Math.abs(Math.floor(i/336))%3,m=h?6.8:4.7;o(n,l,m*.49,h?"rock":"wood"),s.push([n,l,4,m]);const r=h?[15718062,14595728,15789017][f]:d?4535855:[9069883,6571051,7880756][f];if(h){t.box.add(n-m*.5-.77,c+.21,u,1.84,.19,6.63,14929849);for(let p=-3;p<=3;p++)t.box.add(n-m*.5-1.6,c+.79,u+p,.048,1.06,.048,4209463);if(t.box.add(n-m*.5-1.6,c+1.31,u,.07,.066,6.1,4405553),f!==2){t.box.add(n+.42,c+4.62,u+.56,m-.94,2.84,4.67,r),t.box.add(n+.42,c+6.03,u+.56,m-.19,.24,5.25,16777215);for(const p of[-.52,1.56])t.box.add(n-m*.5+.84,c+4.62,u+p,.18,1.75,1.91,4543587)}}else{const p=n-m*.5;t.box.add(p-.78,c+.28,u,1.75,.19,6.65,6374963);for(const a of[-1,0,1])t.box.add(p-1.47,c+1.47,u+2.94*a,.14,2.52,.14,r),e.id===4&&t.trunk.add(p-1.47,c-.28,u+2.94*a,.36,1.13,.36,4470058);t.box.add(p-.87,c+2.73,u,2.04,.14,6.8,e.id===0?14872058:5455402,0,0,.15),f!==1&&t.box.add(n+.62,c+4.21,u+1.56,.46,2.09,.51,7031096)}if(t.box.add(n,c+.83,u,m,4.6,6.2,r),t.box.add(n,c+3.18,u,m+1,.29,7,h?15590875:4470057),!h)for(const p of[-1,1])t.box.add(n+p*1.35,c+3.79,u,3.14,.16,7.2,d?2367522:6444358,0,0,-p*.42),e.id===0&&t.box.add(n+p*1.35,c+3.95,u,3.22,.16,7.3,14805749,0,0,-p*.42);for(let p=-1;p<=1;p++)t.box.add(n-m/2-.05,c+1.85,u+p*1.82,.13,1.27,1.54,2432794),t.box.add(n-m/2-.13,c+1.85,u+p*1.82,.05,1.09,1.35,d?1381143:16761975),t.box.add(n-m/2-.18,c+1.85,u+p*1.82,.09,1.14,.07,3286046)}function Ni(i,e,t){const o=[],s=[],l=[],n=[],c=i.width,u=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(r=>c+r-.94),h=[...u.map(r=>-r).reverse(),...Array.from({length:25},(r,p)=>c*(p/12-1)),...u],d=h.length;for(let r=0;r<=t;r++){const p=e+r;for(const a of h){const v=i.x(p)+a,g=o.length/3;o.push(v,i.y(p,v),-p),s.push(a,p),l.push(i.water(p,a),i.ice(p,a),i.defect(p,a)),r&&a!==h[0]&&n.push(g-d-1,g-d,g,g-d-1,g,g-1)}}const f=new Fe;f.setAttribute("position",new Ie(o,3)),f.setAttribute("uv",new Ie(s,2)),f.setAttribute("surfaceState",new Ie(l,3)),f.setIndex(n),f.computeVertexNormals();const m=f.attributes.normal;for(const r of[e,e+t])for(const[p,a]of h.entries()){const v=i.x(r)+a,g=i.y(r,v+.5)-i.y(r,v-.5),b=i.y(r+.5,v)-i.y(r-.5,v),y=Math.hypot(g,1,b);m.setXYZ((r-e)*d+p,-g/y,1/y,b/y)}return f}function Ei(){const e=new Uint8Array(1048576),t=ge(214748),o=new Float32Array(512*512),s=(u,h)=>(u&511)+((h&511)<<9),l=u=>u*u*(3-2*u);for(const[u,h]of[[32,.3],[16,.24],[8,.17],[4,.15],[2,.09],[1,.05]]){const d=512/u,f=Float32Array.from({length:d*d},()=>t()*2-1),m=(r,p)=>f[r%d+p%d*d];for(let r=0;r<512;r++)for(let p=0;p<512;p++){const a=Math.floor(p/u),v=Math.floor(r/u),g=l(p%u/u),b=l(r%u/u),y=m(a,v)*(1-g)+m(a+1,v)*g,_=m(a,v+1)*(1-g)+m(a+1,v+1)*g;o[s(p,r)]+=h*(y*(1-b)+_*b)}}const n=u=>Math.max(0,Math.min(255,Math.round(128+u*127)));for(let u=0;u<512;u++)for(let h=0;h<512;h++){const d=s(h,u);e[4*d]=n((o[s(h+1,u)]-o[s(h-1,u)])*2.65),e[4*d+1]=n((o[s(h,u+1)]-o[s(h,u-1)])*2.65),e[4*d+2]=n(o[d]*1.5),e[4*d+3]=t()*255}const c=new So(e,512,512);return c.wrapS=c.wrapT=Yt,c.generateMipmaps=!0,c.minFilter=To,c.magFilter=At,c.needsUpdate=!0,c}function Gi(i){return new Z({uniforms:{...i,grains:{value:Ei()}},side:Ue,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:J+`
    varying vec3 p,N; uniform sampler2D grains,albedoTex,normalTex,armTex,vergeColor,vergeNormal,vergeArm;
    uniform sampler2D reflectionMap;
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
      vec3 reflected=sky*(.22+.78*sh)+radiance(sunlight)*glare;
      float dampTar=region==1.?.12*smoothstep(.32,.74,dirt*.65+rough*.35)*(1.-smoothstep(-.45,.0,edge)):0.;
      float surfaceFilm=max(film,dampTar);
      if(reflectionOn>.5 && surfaceFilm>.005 && distance(eye,p)<65.){
        vec4 clip=reflectionVP*vec4(p,1.);
        vec2 uv=clip.xy/max(.08,clip.w)*.5+.5;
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
        uv+=vec2(-norm.x,norm.z)*(.034+.04*micro)+ripple;
        float inside=(1.-smoothstep(.4,.495,max(abs(uv.x-.5),abs(uv.y-.5))))*step(.08,clip.w);
        float weight=inside*(1.-smoothstep(34.,65.,distance(eye,p)));
        vec3 sampleRGB=texture2D(reflectionMap,clamp(uv,.002,.998)).rgb;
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
        float glint=pow(max(0.,dot(viewDir,normalize(vec3(-.25,.0,-1.)))),15.);
        vec3 ember=vec3(1.,.29,.063);
        float binder=smoothstep(-.32,.16,edge+.28*(rough-.5));
        c*=mix(.67,.54,binder);
        c+=ember*(.013+.23*glint)*water*(1.-binder)*(.24+.76*sh);
        c+=ember*binder*smoothstep(.78,.97,grain)*smoothstep(.54,.75,dirt);
      }
      gl_FragColor=vec4(atmosphere(max(c,0.),p),1.);
    }`})}function Et(i){const e=ge(i),t=[],o=new E(0,1,0);function s(u,h,d,f,m=4){const r=h.clone().sub(u),p=u.clone().lerp(h,.5),a=new Ze(f,d,r.length(),m,1,!0);a.applyQuaternion(new Lo().setFromUnitVectors(o,r.normalize())),a.translate(p.x,p.y,p.z),t.push(a)}let l=new E,n=.023;for(let u=0;u<10;u++){const h=l.clone().add(new E((e()-.5)*.009,.1,(e()-.5)*.01)),d=.014-.00125*u;s(l,h,n,d,10),n=d;for(let f=0;f<(u<2?1:4);f++){const m=l.clone().lerp(h,e()),r=e()*Math.PI*2,p=(.025+e()*.097)*(u<3?.38:1),a=new E(Math.cos(r),e()*.77-.38,Math.sin(r)).multiplyScalar(p),v=m.clone().add(a);if(s(m,v,.0036,85e-5),p>.065){const g=m.clone().lerp(v,.58);a.applyAxisAngle(o,.68).multiplyScalar(.48),a.y+=.011,s(g,g.clone().add(a),.0015,3e-4)}}l=h}const c=Io(t);return t.forEach(u=>u.dispose()),c}const yo=new pt,wo=new Lo,Vi=new E,Oi=new E;class Bi{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,o,s,l,n,c,u=0,h=0,d=0){wo.setFromEuler(new as(h,u,d,"YXZ")),yo.compose(Oi.set(e,t,o),wo,Vi.set(s,l,n)),this.items.push([yo.clone(),new Se(c).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new jo(this.geo,this.mat,this.items.length);return this.items.forEach(([t,o],s)=>{e.setMatrixAt(s,t),e.setColorAt(s,o)}),e}}function Wi(i){const e=new et().load(We(4)),t=new Z({uniforms:i,vertexShader:`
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
    }`,s=new Z({uniforms:{...i,wood:{value:$e("pine_bark-Diffuse",!0)},bump:{value:$e("pine_bark-nor_gl")},arm:{value:$e("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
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
    }`}),l=new Z({uniforms:i,vertexShader:`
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
      }`}),n=new Z({uniforms:{...i,plants:{value:new et().load(We("canopy"))}},vertexShader:o,fragmentShader:J+`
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
    }`}),c=new Z({uniforms:{...i,atlas:{value:e}},vertexShader:o,fragmentShader:J+`
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);

      bool evergreen=region==1. && base.b<.4;
      bool cypress=region==3.&&base.b<.4;
      if(evergreen||cypress)range=vec2(5.,407.);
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
        c=vec3(.032,.023,.023)+pow(needle,2.)*light*vec3(.38,.16,.09);
      }
      gl_FragColor=vec4(haze(c,p),1.);
      #endif
    }`}),u=new Z({uniforms:{...i,atlas:{value:new et().load(We("grass"))}},vertexShader:o,fragmentShader:J+`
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
    }`}),h=new Z({transparent:!0,blending:Ao,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:J+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),d=new qe,f=new Te,m=new is(.5,1),r=m.attributes.position;for(let y=0;y<r.count;y++){const _=r.getX(y),S=r.getY(y),C=r.getZ(y),A=1+.14*Math.cos(_*13+C*6)+.085*Math.sin(16*S-C*11);r.setXYZ(y,_*A,S*A,C*A)}const p=m.attributes.normal,a=new E,v=new E;for(let y=0;y<r.count;y++){a.fromBufferAttribute(r,y).normalize();const _=.14*Math.sin(a.x*6.5+a.z*3),S=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*_,8*S,-3*_-5.5*S),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),p.setXYZ(y,a.x,a.y,a.z)}const g=Bs(),b=y=>[g,new Z({uniforms:y.uniforms,vertexShader:Ws,fragmentShader:y.fragmentShader,side:Ue})];return{crown:b(c),broadleaf:b(n),branches:[Et(377),s],snag:[Et(521),t],broken:[Et(4534),t],foliage:[f,u],post:[d,l],box:[d,t],tree:[f,c],canopy:[f,n],trunk:[new Ze(.21,.5,1,9),s],rock:[m,t],glow:[f,h]}}function $i(i,e,t){const o=i+21,s=e.x(o)+5.4,l=e.y(o,s),n=-o;t.box.add(s,l+3.1,n,.123,7,.123,4470834),t.box.add(s-.72,l+6.53,n,1.6,.066,.085,4999494,0,0,-.17),t.box.add(s-1.39,l+6.58,n,.59,.15,.23,2366748),t.box.add(s-1.39,l+6.48,n,.47,.06,.2,16763761),t.glow.add(s-1.39,l+6.44,n,6,6,1,16749120),t.glow.add(s-1.39,l+6.45,n,1.35,1,1,16768656)}const _e=48;class Hi{constructor(e){this.u=e,this.scene=new qo;const t=ys(e,We("routes"));t.layers.enable(Ht),this.scene.add(t),this.reflections=new Hs(e),this.silhouettes=new Map,this.maps=new Ri(e),this.types={...Wi(e),...Ci(e)},this.sunDepth=new Xs(e,this.types),this.surface=Gi(e),this.parts=new Map;const o=document.createElement("canvas");o.width=o.height=768,this.ctx=o.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new Qt(o),this.shadowFrom=1/0}clear(){this.sunDepth.valid=!1;for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const o of t.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const o=e*_e,s=ge(e*37548271+13656+332*t.id),l=new ce;l.add(new Ye(Ni(t,o,_e),this.surface)),l.road=t;const n=[];t.obstacles.set(e,n);const c=(f,m,r,p)=>n.push({x:f,s:m,radius:r,material:p}),u=l.lamps=[];if(t.id===0)for(let f=Math.ceil((o-21)/32);f*32+21<o+_e;f++){const m=(f%12+12)%12;m!==4&&m!==9&&m!==10&&u.push(21+f*32)}else t.id!==2&&e%4===0&&u.push(o+21);l.sources=[];for(const f of u){const m=t.x(f)+5.4;c(m,f,.11,"metal"),l.sources.push(new E(m-1.39,t.y(f,m)+6.44,-f))}const h={};for(const[f,m]of Object.entries(this.types))h[f]=new Bi(...m);const d=l.shadows=[];for(const f of u)$i(f-21,t,h);if(t.id!==2&&e%7===2&&Fi(o,t,h,c,d),t.id===3)for(let f=o;f<o+48;f+=.42)c(t.x(f)-t.width-.31,f,.065,"rail");t.id===3&&Ui(o,t,h);for(const f of[-1,1]){const m=ge(o*71+f*233+415);$s(o,t,h,f),t.id===1&&Ai(o,t,h,s,f),t.id===2&&Ii(o,t,h,s,f,d,c);const r=t.profile.count;for(let p=0;p<r;p++){const a=o+s()*_e;let v=1.86+s()**1.32*32;if(t.id===3&&f===-1){if(p>1)continue;v=1.25}t.id===2&&v<15&&Math.abs(e+(f===1?0:3))%6<3&&(v+=15),t.id===0&&(v+=1.38+(f<0&&e%11===5?18:0)),f>0&&e%7===2&&t.id!==2&&Math.abs(a-o-24)<10&&v<12&&(v+=12),t.id===4&&e%6===3&&(v+=8);const g=t.x(a)+f*(t.width+v),b=t.profile.height+s()*t.profile.range,y=t.id===1&&p%3===1,_=t.id===3&&f>0&&p%3===1,S=b*(_?.135:y?.34:t.profile.crown)*(.74+s()*.45),C=t.y(a,g)-.22;c(g,a,b*.013,"wood");const A=.64+s()*.36;if(t.id===1&&v<10&&!y){const U=p%2?h.snag:h.broken,T=p%5===0?b*.46:b;U.add(g,C,-a,b,T,b,2235190,s()*6.28,0,(A-.81)*.44),d.push([g,a,T,.8]);continue}if(t.id===0&&v<13&&p%6===2){h.broken.add(g,C,-a,b*1.08,b*.76,b*1.08,14078922,s()*6,0,(A-.78)*.38),d.push([g,a,b*.76,.51]);continue}if(v<12&&t.id!==3&&(h.branches.add(g,C,-a,b*.61,b*(t.id===4?.77:.69),b*.61,4401441,m()*6),h.trunk.add(g,C+b*.157,-a,b*.027,b*.36,b*.027,3680542)),v<17&&(t.id!==1||y)&&(t.id!==3||_)){const U=t.id===4&&p%7!==0,T=U?new Se(A,1,p%2?.01:.12):new Se(A,A*(t.id===2?.55+.45*m():1),y||_?.05:A);(U?h.broadleaf:h.crown).add(g,C+b*.5,-a,S*(.96+.22*m()),b,S,T,m()*Math.PI)}if(t.id===4&&p%7!==0){h.canopy.add(g,C+b*.48,-a,S,b,1,new Se(A,1,p%2?.01:.12),s()<.5?0:Math.PI),d.push([g,a,b,S]);continue}h.tree.add(g,C+b/2,-a,S,b,1,new Se(A,A*(t.id===2?.55+s()*.45:1),y||_?.05:A),s()>.5?0:Math.PI),d.push([g,a,b,S])}for(let p=0;p<(t.id===2?0:t.id===3?15:36);p++){const a=o+s()*_e,v=t.x(a)+f*(t.width+1.23+s()**2*9),g=.3+s()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(g>1&&t.id!==0&&c(v,a,.41*g,"rock"),t.id===0){s();continue}h.rock.add(v,t.y(a,v)-.21,-a,g,g*(t.id===4?.68:.91),g*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],s()*3)}if(t.id===4||t.id===0){const p=ge(8371*e+f*5363);for(let a=0;a<(t.id===4?81:17);a++){const v=o+48*p(),g=t.x(v)+f*(t.width+1.13+p()**2*7),b=t.id===4?.63+p()**2*3.8:1.05+p()**2*3.42,y=t.y(v,g)+b*(t.id===4?.36:.41);t.id===4?h.canopy.add(g,y,-v,b*(.54+p()*.33),b,1,new Se(.26+p()*.54,1,a%4?.8:.31),p()<.5?0:Math.PI):h.tree.add(g,y,-v,b*.58,b,1,13359854,p()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const p=ge((e*33+f)*735859),a=t.id===2;for(let v=0;v<(a?114:t.id===1?62:f>0?34:5);v++){const g=o+p()*_e,b=a?p()**2*5+.42:t.id===1?.91+p()*6:f>0?p()**2*16+1.4:1.55,y=t.x(g)+f*(t.width+b),_=a?.29+p()*.49:t.id===1?.4+p()*.98:.84+p()*1.85,S=t.y(g,y)+_*(a?.27:.115);h.foliage.add(y,S,-g,_*(a?1.52:1.32),_,1,p()>.5?16772825:13548698,p()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&f===-1))for(let p=0;p<_e;p+=12){const a=o+p,v=t.x(a)+f*(t.width+.37),g=t.y(a,v);c(v,a,.056,"post"),h.post.add(v,g+.25,-a,.133,1.32,.133,f===1?16733216:16769925,-Math.atan(t.slope(a)))}}for(const[f,m]of Object.entries(h)){const r=m.mesh();r&&(r.userData.near=["crown","broadleaf","branches"].includes(f),r.layers.enable(Ht),!r.material.transparent&&f!=="foliage"&&r.layers.enable(1),l.add(r))}this.scene.add(l),this.parts.set(e,l)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const o=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,l]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],n=document.createElement("canvas");n.width=94,n.height=188;const c=n.getContext("2d");return c.drawImage(o,s,0,l,o.height,0,0,94,188),c.globalCompositeOperation="source-in",c.fillStyle="#121a28b4",c.fillRect(0,0,94,188),this.silhouettes.set(e,n),n}shadows(e){const{ctx:t,u:o}=this,s=o.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const l=o.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=l||o.quality.value<2?e.s:1/0,o.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const n=-s.x/(s.y+.24),c=s.z/(s.y+.24);for(const u of this.parts.values())for(const[h,d,f,m]of u.shadows){if(Math.abs(d-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(h,d,m*.32,m*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(h,d),t.rotate(Math.atan2(c,n));const r=f*Math.hypot(n,c);if(l&&m>1.5&&f>6){t.rotate(Math.PI*.5),t.drawImage(l,-m*.54,-r,m*1.08,r),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(r*.59,0,r*.41,m*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,r*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const o=Math.floor(e.s/_e),s=[4,6,8,9][t];this.u.rangeLimit.value=[174,257,342,390][t];const l=Math.cos(e.yaw)<-.3?4:s,n=Math.cos(e.yaw)<.3?s:4;for(const m of this.parts.keys())(m<o-n||m>o+l)&&this.remove(m);for(let m=o-n;m<=o+l;m++)this.parts.has(m)||this.generate(m,e.road);for(const[m,r]of this.parts)for(const p of r.children)p.userData.near&&(p.visible=t>=2&&Math.abs((m+.5)*_e-e.s)<(t===3?102:83));const c=this.u.street.value;let u=0,h=0;for(let m=o-2;m<=o+2;m++)for(const r of this.parts.get(m).sources){const p=r.z+e.s;Math.abs(p)>66||u>=c.length||(c[u++].copy(r),h+=Math.exp(-.019*(p*p+(r.x-e.x)**2)))}for(;u<c.length;)c[u++].set(0,-1e3,0);this.u.lampWarmth.value=h,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const d=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),f=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(f*768+d)*4]/255}}function Xi(i){const e=ge(132),t=new Fe;t.setAttribute("position",new ft(Float32Array.from({length:3*4500},e),3));const o=new Z({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:J+`
    varying vec4 tint;varying vec2 turn;
    void main(){
      vec3 size=vec3(31.,14.,40.);
      vec3 pos=position*size;
      float phase=clockT*(1.4+position.y*2.5)+17.*position.z;
      turn=vec2(cos(phase),sin(phase));
      if(region==2.)pos.xz+=turn*vec2(.93,.32);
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
      if(fire||region==2.)alpha*=.55+.45*abs(turn.x);
      if(region==3.)alpha*=.38;
      vec3 col=region==2.?vec3(.97,.54,.06):fire?vec3(.64,.58,.52):vec3(.91,.97,1.);
      tint=vec4(radiance(spark?vec3(1.45,.54,.045):col*(ambient+.32+illuminate(q+eye))),alpha);
    }`,fragmentShader:`uniform float region;varying vec4 tint;varying vec2 turn;
    void main(){
      vec2 q=gl_PointCoord-.5;
      vec2 v=mat2(turn.x,turn.y,-turn.y,turn.x)*q;
      if(region==2.){
        v.y*=1.5+abs(turn.x);
        v.y+=.52*v.x*v.x;
      }else if(region==4.)v=vec2(4.7*(q.x+q.y*.083),q.y);
      else if(region==1.)v.x*=1.7;
      gl_FragColor=tint;
      gl_FragColor.a*=1.-smoothstep(region==2.?.29:.1,.5,length(v));
    }`}),s=new Co(t,o);return s.frustumCulled=!1,s.renderOrder=10,s}class Zi{constructor(e,t){const o=this.scene=new qo;this.camera=new St(61,1,.018,10),this.rear=new St(38,3,.1,520),this.target=new Pe(480,160),this.sides=[new Pe(240,135),new Pe(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const s=this.light=new ns(16772575,5461088,1.8),l=this.rim=new rs(16761497,2);o.add(s,l,l.target),l.target.position.set(.15,.92,-.61),Object.assign(l.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),l.shadow.camera.updateProjectionMatrix(),l.shadow.mapSize.set(1024,1024),l.shadow.normalBias=.002,l.shadow.bias=-24e-5;const n=(x,M=null,k=1973790)=>new fo({color:x,map:M,specular:k,shininess:24}),c=(x,M=null)=>new zt({color:x,map:M}),u=$e("leather_red_02-nor_gl");u.repeat.set(3,1.2);const h=new ho({map:mo(),normalMap:u,normalScale:new ze(.58,.58),roughness:.67}),d=n(2369066),f=n(526602),m=new ho({color:14342351,metalness:.54,roughness:.23});h.bumpMap=h.map,h.bumpScale=48e-5;const r=new ls({map:mo(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),p=new fo({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),a=(x,M,k,P,L,j=o)=>{const F=new Ye(x,M);return F.position.set(k,P,L),j.add(F),F},v=(x,M,k,P,L,j,F,W=0,Y)=>a(W?new ut(P,L,j,2,W):new qe(P,L,j),F,x,M,k,Y),g=(x,M,k,P,L)=>{const j=new E(...x),F=new E(...M),W=j.clone().lerp(F,.5),Y=a(new Ze(k,k,j.distanceTo(F),10),P,...W.toArray(),L);return Y.quaternion.setFromUnitVectors(new E(0,1,0),F.sub(j).normalize()),Y};function b(x,M,k,P,L,j){const F=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let W=1;W<F.length;W++){const Y=([ee,ke])=>[x+P*ee,M+P*ke,k];g(Y(F[W-1]),Y(F[W]),.072*P,L,j)}g([x-P,M-.44*P,k],[x+P,M-.44*P,k],.066*P,L,j),a(new wt(.293*P,32),n(15970131),x+P*.265,M+P*.386,k-5e-4,j)}const y=this.bonnet=new Z({uniforms:{...e,forwardScene:{value:null},viewScale:{value:new ze}},vertexShader:`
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
      }`}),_=new Te(2,1,84,32).rotateX(-Math.PI/2),S=_.attributes.position;for(let x=0;x<S.count;x++){const M=S.getZ(x)+.5,k=S.getX(x),P=k*(.83+.14*M),L=-2.435+1.63*M+.25*k**6*(1-M),j=.782+M*.092-.049*k**2-.107*k**10,F=.014*Math.exp(-Math.abs(Math.abs(P)-.57-.071*L)*38);S.setXYZ(x,P,j+F,L)}_.computeVertexNormals(),a(_,y,.33,0,0),b(.33,.831,-2.36,.033,m),v(.33,.796,-2.36,.042,.022,.04,m);const C=-.57,A=1.095,U=(C+A)/2,T=A-C,$=(x,M,k,P,L,j=0,F=.055)=>v(U,x,M,T-2*F,k,P,L,j);$(.777,-.825,.328,.476,h,.056,.019),$(.793,-.583,.106,.067,r,.008),$(.849,-.581,.012,.074,d),$(.733,-.58,.013,.072,f),$(.668,-.593,.132,.066,h,.022);const H=n(8486e3);$(.849,-.542,.003,.005,H,.001),$(.734,-.543,.002,.004,H,.001),v(.68,.788,-.542,.112,.026,.014,d,.005);for(const[x,M]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){v(x,.88,-.586,M+.017,.094,.035,d,.012),v(x,.88,-.565,M,.076,.013,f,.006);for(let k=-3;k<=3;k++)v(x,.88+k*.0094,-.557,M-.005,.004,.009,d,.001);for(let k=-2;k<=2;k++)v(x+M*.16*k,.88,-.556,.003,.073,.006,d);v(x,.88,-.548,.024,.009,.012,d,.002),v(x,.882,-.541,.019,.002,.002,H),v(x,.922,-.565,M-.003,.002,.012,H),v(x,.845,-.542,M*.45,.008,.009,f,.003),v(x,.845,-.536,.013,.004,.003,H,.001)}for(let x=-2;x<=2;x++){v(.311+x*.042,.793,-.543,.033,.059,.022,x===0?n(9774613):d,.006);const M=st(64,64,P=>{P.fillStyle="#fff",P.font="42px Arial",P.textAlign="center",P.fillText(["▤","↟","△","▱","▥"][x+2],32,48)}),k=c(14667707,M);k.transparent=!0,a(new Te(.021,.022),k,.311+x*.042,.793,-.531)}const w=-.066;v(w,.935,-.669,.456,.247,.242,h,.093),v(w,.94,-.577,.412,.192,.088,f,.044),this.trip=Ms(),a(new Te(.059,.01475),c(16777215,this.trip.map),w,.927,-.5269),this.dials=[],this.needles=[];for(const[x,M,k]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const P=w+M,L=x===0?.957:.943,j=-.528,F=c(16777215,ws(x));this.dials.push(F),a(new wt(k,64),F,P,L,j),a(new Be(k+.001,.0017,8,64),n(6643541),P,L,j);const W=a(new Kt(k,36,9,0,Math.PI*2,0,Math.PI*.5),p,P,L,j+.005);if(W.rotation.x=Math.PI*.5,W.scale.y=.052,x===2)continue;const Y=new ce;o.add(Y),Y.position.set(P,L,j+.002),this.needles.push(Y);const ee=new po;ee.moveTo(-.00155,-k*.17),ee.lineTo(.00155,-k*.17),ee.lineTo(6e-4,k*.905),ee.lineTo(-6e-4,k*.905),ee.closePath(),a(new cs(ee),c(16751140),0,0,0,Y),a(new Be(.0076,95e-5,6,24),m,P,L,j+.0031),a(new wt(.008,24),d,P,L,j+.003)}for(let x=-7;x<=7;x++)v(w+.021*x,.874,-.529,.018,.012,.009,d,.001);for(const x of[-1,1]){const M=w+x*.172;v(M,.88,-.522,.015,.015,.034,f,.006),v(M,.88,-.504,.013,.013,.003,m,.001)}v(w-.157,.856,-.44,.138,.018,.022,d,.006).rotation.z=.15,v(w-.226,.846,-.44,.052,.025,.027,f,.008);const R=new ce;o.add(R),R.position.set(w*.84,.912,-.419),R.rotation.x=-.358;const q=this.wheel=new ce;R.add(q);const B=new Be(.179,.017,20,144),G=B.attributes.position;for(let x=0;x<G.count;x++){const M=G.getX(x),k=G.getY(x),P=Math.hypot(M,k),L=Math.atan2(k,Math.abs(M)),j=Math.exp(-((L-.33)**2)/.038),F=Math.exp(-((L-.66)**2)/76e-5),W=(P-.179)*(.28*j-.07*F);G.setXYZ(x,M*(1+W/P),k*(1+W/P),G.getZ(x)*(1+.16*j-.11*F))}B.computeVertexNormals(),a(B,h,0,0,0,q),a(new Be(.17,.0014,7,112),f,0,0,.014,q);const N=new jo(new qe(.0015,.004,.0016),n(10061945),152),V=new hs;for(let x=0;x<152;x++){const M=x*Math.PI/76;V.position.set(.171*Math.cos(M),.171*Math.sin(M),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(M),Math.abs(Math.cos(M)))-.33)**2)/.038)),V.rotation.z=M+.32,V.updateMatrix(),N.setMatrixAt(x,V.matrix)}q.add(N);for(const x of[-1,1])v(x*.122,-.004,0,.113,.048,.03,h,.013,q).rotation.z=.18*x,v(x*.079,-.102,0,.042,.126,.032,h,.012,q).rotation.z=x*.51;const oe=(x,M,k)=>{const P=new ut(.202,.122,.078,6,.036),L=P.attributes.position;for(let j=0;j<L.count;j++){const F=L.getX(j),W=L.getY(j);L.setXYZ(j,F*(1+1.83*W),W-.009*(F/.1)**2,L.getZ(j)-.012*(F/.1)**2)}P.computeVertexNormals(),a(P,x,0,-.025,k,q).scale.set(M,M,.65)};oe(h,1.08,.009),oe(f,1.02,.013),oe(h,.989,.015);for(const x of[-1,1]){const M=v(x*.134,-.001,.015,.053,.025,.008,d,.004,q);M.rotation.z=x*.18;for(let k=-1;k<=1;k++)v(x*.134,-.001+k*.005,.019,.026,.0013,.001,f,0,q).rotation.z=x*.18}b(0,-.001,.041,.023,m,q);const we=new Z({uniforms:{...e,forwardScene:y.uniforms.forwardScene,px:t.px,film:t.film,blade:t.blade,gain:t.gain,filmSize:{value:new ze(Ve,kt)},pivot:{value:new ze(tt,Ae)},sweep:{value:new ze(Tt,Dt)}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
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
        }`});a(Rs(C,A),we,0,0,0);for(const x of[-1,1]){const M=x<0?C:A;g(...Wt(M),.051,h),g([M*1.055,.863,-.91],[M*.92,1.63,-.32],.028,f),v(M,.536,-.25,.134,.772,1.1,h,.024),v(M,.927,-.277,.043,.019,1.16,f,.008),v(M,.915,-.277,.088,.015,1.16,d,.007);const k=new po;k.moveTo(-.9,.916),k.lineTo(-.717,1.121),k.lineTo(-.622,.941),k.lineTo(-.622,.916),k.closePath();const P=new ds(k,{depth:.035,bevelEnabled:!1});P.rotateY(-Math.PI/2),a(P,d,M+.0175,0,0),v(M,.842,-.28,.14,.03,1,r)}const Ke=new qe(T+.08,.097,.82,32),Ne=Ke.attributes.position;for(let x=0;x<Ne.count;x++){const M=Ne.getZ(x);if(M>=0)continue;const k=Ne.getX(x),P=Math.min(1,Math.abs(k)/(k<0?.78:.71));Ne.setZ(x,M*(1.73-.63*P**3))}Ke.computeVertexNormals(),a(Ke,h,U,1.546,0),$(.387,-.75,.576,.35,f,.012),$(.14,-.24,.09,1.47,f),v(.31,.603,-.548,.264,.14,.088,f,.012),v(.31,.644,-.497,.214,.032,.016,n(5714201),.003),v(.31,.581,-.494,.178,.017,.023,d,.002);const Me=(x,M,k,P,L,j)=>{const F=new ce;o.add(F),F.position.set(x,M,k),F.rotation.y=j,v(0,0,0,P+.022,L+.023,.042,d,.016,F);const W=(j===0?this.target:this.sides[j>0?0:1]).texture,Y=new wt(1,64,Math.PI/64),{position:ee,uv:ke}=Y.attributes,Ee=L*.16;for(let re=0;re<ke.count;re++){const Qe=ee.getX(re),gt=ee.getY(re),xt=Math.sign(Qe)*(P/2-Ee)+Ee*Qe,at=Math.sign(gt)*(L/2-Ee)+Ee*gt;ee.setXY(re,xt,at);const bt=xt/P+.5;ke.setXY(re,1-bt,at/L+.5)}const vt=c(12175830,W);a(Y,vt,0,0,.0215,F)};g([.276,1.522,-.59],[.276,1.397,-.61],.017,f),Me(.276,1.399,-.61,.236,.065,0);for(const x of[-1,1]){const M=x<0?C:A,k=M+x*.19,P=x<0?-.794:-.704;g([M,.967,-.704],[k,1.008,P-.01],.021,d),Me(k,1.078,P,.191,.107,x<0?.52:-.64)}o.traverse(x=>{!x.material?.isMeshPhongMaterial&&!x.material?.isMeshStandardMaterial||(x.receiveShadow=!0,x.castShadow=x.geometry.type==="CylinderGeometry"||x.parent===q)})}draw(e,t,o,s,l,n,c,u,h,d,f){const{camera:m,rear:r}=this,p=[300,480,660,864][c];if(this.target.width!==p&&(this.target.setSize(p,p/3),this.nextMirror=0),l.clockT.value>=this.nextMirror){this.nextMirror=l.clockT.value+1/[10,18,30,40][c];const b=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;r.aspect=3,r.updateProjectionMatrix(),r.position.copy(o.position),r.rotation.set(-Math.atan(b)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,r);const y=this.turn===0;for(let _=0;_<2;_++){if(!y&&_!==this.turn%2)continue;const S=_===0?-1:1,C=this.sides[_],A=[144,216,304,432][c];C.setSize(A,A*9/16),r.aspect=16/9,r.updateProjectionMatrix(),r.position.copy(o.position),r.position.x+=S*.94*Math.cos(s.yaw),r.position.z+=S*.94*Math.sin(s.yaw),r.position.y-=.18,r.rotation.set(-Math.atan(b)-.092,Math.PI-s.yaw+S*.31,-s.roll,"YXZ"),e.setRenderTarget(C),e.render(t.scene,r)}this.turn++,e.setRenderTarget(null)}this.lean=ve(this.lean,s.roll*u,5,n),m.position.set(-this.lean*.59,1.23+s.bump*.007*u,s.pitch*.5*u),m.rotation.set(-.136-s.pitch*.29*u,-this.lean*1.35-h,-this.lean*.7,"YXZ"),m.aspect=o.aspect,m.fov=o.fov,m.updateProjectionMatrix(),this.bonnet.uniforms.forwardScene.value=f,this.bonnet.uniforms.viewScale.value.set(m.projectionMatrix.elements[0],m.projectionMatrix.elements[5]),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,l.beams.value,l.tod.value!==0),this.light.intensity=[2.6,1.6,.48][l.tod.value];const a=s.road.id===1?.6+.27*Math.sin(s.s*.36+l.clockT.value*3.1)+.1*Math.sin(13*l.clockT.value):0,v=l.tod.value!==0?l.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*a-.4*v,.74-.57*a-.39*v),this.light.intensity+=1.4*v+1.13*a;for(const b of this.dials)b.color.set(l.tod.value===2?16755560:l.beams.value?16768434:16777215);this.rim.position.copy(l.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=c===3,e.shadowMap.enabled=c===3,this.rim.intensity=[2.8,1.5,.4][l.tod.value]*(1-l.shade.value*.62),this.rim.color.setRGB(...l.sunlight.value.toArray()),e.setRenderTarget(d);const g=e.getClearAlpha();e.setClearAlpha(0),e.render(this.scene,m),e.setClearAlpha(g),e.setRenderTarget(null)}}class Yi{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const o=e.createDynamicsCompressor();t.connect(o).connect(e.destination);const s={};function l(f,m,r,p,a="motor"){const v=e.createGain(),g=e.createBiquadFilter();return v.gain.value=0,g.type=m,g.frequency.value=r,g.Q.value=p,f.connect(g).connect(v).connect(s[a]),f.start(),{gain:v.gain,freq:g.frequency,pitch:f.frequency}}this.bus=s;for(const f of["motor","road","wind","environment","impact"]){const m=e.createGain();m.connect(t),this.bus[f]=m}const n=e.createOscillator();n.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=l(n,"lowpass",420,.75);const c=e.createOscillator();c.type="triangle",this.low=l(c,"lowpass",180,.5);const u=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=u.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;function d(f,m=1,r="environment"){const p=e.createBufferSource();return p.buffer=u,p.loop=!0,p.playbackRate.value=.93+Math.random()*.14,l(p,"bandpass",f,m,r)}this.wind=d(230,1.15,"wind"),this.tires=d(390,.94,"road"),this.skid=d(690,6,"road"),this.env=d(300,.8),this.boost=d(120,.85,"motor"),this.noise=u,this.air=d(3300,1.3)}mix(e){if(this.ctx)for(const[t,o]of Object.entries(this.bus))o.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,o=t.createBufferSource(),s=t.createGain(),l=t.createBiquadFilter();o.buffer=this.noise,l.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,l.Q.value=2,o.connect(l).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(D(e.speed/12),t.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),o.start(),o.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const o=(r,p)=>r.setTargetAtTime(p,this.ctx.currentTime,.051),s=D(e.speed/38),l=e.rpm/60,n=e.throttle,c=e.road,u=Math.max(...e.wheels.map(r=>Math.abs(r.slip||0))),h=e.wheelspin*(c.id===1||c.id===3?.75:.26),d=Math.max(h,D((u-.066)*3.6+e.slide))*D(s*5);o(this.engine.pitch,l*(1+.004*Math.sin(13*t))),o(this.engine.gain,.102+.178*n+.105*s),o(this.engine.freq,115+l*(3+n*4.5)),o(this.low.pitch,l*1.5),o(this.low.gain,.08+.086*n),o(this.boost.freq,l*3.1),o(this.boost.gain,.095*n),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const f=e.wheels[0].material,m={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[f]??165;o(this.tires.freq,m+s*196+c.rough*135),o(this.tires.gain,(.08+.098*c.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,d*(c.id===0?.16:.265)),o(this.skid.freq,c.id===0?405:880+Math.sin(19*t)*34),o(this.env.freq,[360,130,670,244,690][c.id]+27*Math.sin(t*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][c.id]*(.72+.24*Math.cos(t*1.47))),o(this.air.freq,c.id===4?3700+450*Math.sin(t*21):2750),o(this.air.gain,c.id===4?.032*Math.max(0,Math.sin(t*12)):c.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const Ki={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function K(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+Ki[i]+"</svg>"}const lt=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],Mo={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},Gt=["День","Вечер","Ночь"],Qi=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Омыватель","Shift + V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],z=i=>document.getElementById(i),me=(i,e,t,o=!1)=>`<button id="${i}" title="${t}" aria-label="${t}" class="tool">${K(e)}${o?"<span>"+t+"</span>":""}</button>`,Vt=(i,e)=>`<button data-index="${i}">${e}</button>`;function Ji(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Pi}" alt="">Ponyatnenko</div>
        <nav>${me("help","keyboard","Управление",!0)}${me("audio","audio","Звук")}${me("settings","settings","Настройки")}${me("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${K("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${K("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Gt.map((a,v)=>Vt(v,K(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${K("right")}</button>${me("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${lt.map(([a],v)=>Vt(v,`<div class="pic" style="background-position:${v%2*100}% ${Math.floor(v/2)*100}%"></div><span>${a}</span><b>${K("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${me("pause","pause","Пауза")}${me("lamp","lights","Фары")}${me("wipe","wipe","Дворник · V")}${me("camera","camera","Сменить камеру · C")}</div>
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
      <div class="heading"><h2 id="modalTitle"></h2>${me("close","close","Закрыть")}</div>
      <section id="controls">
        ${Qi.map(([a,...v])=>"<div>"+a+"<span>"+v.map(g=>"<kbd>"+g+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для дрифта выберите «Ралли» в настройках стабилизации. В повороте коротко нажмите ручник. Поддерживайте занос газом и поворачивайте руль в сторону заноса. Для выхода плавно сбросьте газ и выровняйте руль.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>Vt(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(Mo).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:a,playing:v,current:g,route:b,time:y,update:_,...S}=e;try{localStorage.setItem("horizon.options",JSON.stringify(S))}catch{}i.settings(e)},o=(a,v)=>{for(const[g,b]of[...z(a).children].entries())b.setAttribute("aria-pressed",String(g===v))},s=()=>{const[a,v,g,b,y]=lt[e.route];z("route").textContent=a,z("place").textContent=v,z("surface").textContent=g;const _=y[e.time];z("temp").innerHTML=K(e.route===3&&e.time===2?"moon":b)+(_<0?"−":"+")+Math.abs(_)+" °C",z("cover").style.backgroundImage="url("+We(e.route===4?"jungle":e.route)+")",z("cover").className=["day","","night"][e.time],z("degrees").value=e.fov+"°",o("routes",e.route),o("times",e.time),o("graphics",e.quality);const S=e.current===e.route;z("start").firstChild.textContent=S?"Продолжить":"Начать поездку",z("reset").hidden=!S,z("audio").innerHTML=K(e.muted||!e.volume?"muted":"audio")};function l(a){z("modalTitle").textContent=a?"Управление":"Настройки",z("controls").hidden=!a,z("options").hidden=a,z("modal").showModal()}z("modal").onclick=a=>{a.target===z("modal")&&z("modal").close()},z("close").onclick=()=>z("modal").close(),z("help").onclick=()=>l(!0),z("settings").onclick=()=>l(!1);for(const a of["assist","lens"])z(a).selectedIndex=e[a],z(a).onchange=()=>{e[a]=z(a).selectedIndex,t()};for(const a of["volume","fov","shake",...Object.keys(Mo)])z(a).value=e[a],z(a).oninput=v=>{e[a]=Number(v.target.value),a==="volume"&&(e.muted=!1),t(),s()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const g of z(a).children)g.onclick=()=>{e[v]=Number(g.dataset.index),s(),a==="graphics"&&t()};const n=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,z("volume").value=65),e.playing&&i.volume(e.muted?0:e.volume/100),t(),s(),e.playing&&u(e.muted?"Звук выключен":"Звук включён")};let c;function u(a){z("notice").textContent=a,clearTimeout(c),c=setTimeout(()=>z("notice").textContent="",1650)}async function h(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=K(document.fullscreenElement?"collapse":"expand")}),z("full").onclick=h,z("audio").onclick=n;function d(a=!1){z("paused").close(),i.play(e,a||e.current!==e.route),e.playing=!0,e.current=e.route,z("menu").hidden=!0,z("hud").hidden=!1,document.activeElement?.blur()}function f(){e.playing&&(e.playing=!1,i.pause(),s(),z("journey").textContent=lt[e.route][0]+"  ·  "+Gt[e.time]+"  ·  "+z("kmh").textContent+" км/ч",z("hud").hidden=!0,z("paused").showModal())}function m(a){e.photo=a,z("photoBar").hidden=!a,a&&z("paused").close(),i.photo(a),a||z("paused").showModal()}z("photo").onclick=()=>m(!0),z("leavePhoto").onclick=()=>m(!1),z("savePhoto").onclick=i.capture,z("resume").onclick=()=>d(),z("adjust").onclick=()=>l(!1),z("keys").onclick=()=>l(!0),z("again").onclick=()=>d(!0),z("rescue").onclick=()=>{i.recover(),d(),u("Машина на дороге")},z("home").onclick=()=>{z("paused").close(),z("menu").hidden=!1},z("paused").oncancel=a=>{a.preventDefault(),d()},z("pause").onclick=f,z("wipe").onclick=a=>i.wipe(a.shiftKey);const r=()=>{const a=i.view();z("camera").classList.toggle("on",a),z("wipe").hidden=a,u(a?"Вид снаружи · потяните для обзора":"Вид из салона")};z("camera").onclick=r;const p=()=>u(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);z("lamp").onclick=p,z("start").onclick=()=>d(),z("reset").onclick=()=>d(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(z("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||z("paused").open)){if(e.photo){a.code==="Escape"&&(a.preventDefault(),m(!1));return}a.code==="KeyF"?h():a.code==="KeyM"?n():e.playing?(a.code==="Escape"?f():a.code==="KeyC"?r():a.code==="KeyV"?(i.wipe(a.shiftKey),a.shiftKey&&u("Омыватель")):a.code==="KeyR"?(i.restart(),u("С начала маршрута")):a.code==="KeyH"?z("hud").hidden=!z("hud").hidden:a.code==="KeyL"?p():a.code==="KeyT"?(e.time=(e.time+1)%3,i.time(e.time),u(Gt[e.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?d():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(e.route=(e.route+(a.code==="ArrowRight"?1:lt.length-1))%lt.length,s())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),s(),t(),e.update=(a,v)=>{const g=String(Math.round(a.speed*3.6)),b=a.reverse?"R":"D"+a.gear;z("kmh").textContent!==g&&(z("kmh").textContent=g),z("gear").textContent!==b&&(z("gear").textContent=b),z("lamp").classList.toggle("on",!!v)},e}const fe=new fs({antialias:!0,powerPreference:"high-performance"});fe.shadowMap.type=ps;document.body.prepend(fe.domElement);const O=xs(),Q=new Hi(O),Jt=Xi(O);Q.weather=Jt;Q.scene.add(Jt);const de=new Us(fe,O),eo=new Fs(Q.scene,O),to=new Ns(Q.scene),ie=new St(61,1,.15,520),ye=new Zi(O,de.u),I=new Os(new Uo),Ce=new Yi;let Rt={},Oe=0,Xt=0,_t=0,Le=1,dt=0,ko=1;const it=fe.domElement;let ct=null,pe=!1,xe,ot=0,be=.58,He=.28,Xe=6.25;function Ot(){return ot=0,pe=!pe,de.lens.valid=!1,xe||(xe=new Ds(Q,O)),xe.root.visible=!1,xe.next=0,ye.nextMirror=0,ye.turn=0,mt(),je=0,be=.58,pe}it.onwheel=i=>{(ae.playing||ae.photo)&&pe&&(Xe=D(Xe+i.deltaY*.007,4.4,9))};let le=null,je=0,oo=0;it.onpointerdown=i=>{!ae.playing&&!ae.photo||le||(it.setPointerCapture(i.pointerId),le={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:be,elevation:He,pan:je})};it.onpointermove=i=>{if(le?.id===i.pointerId&&pe){be=le.orbit+(i.clientX-le.x)*6/innerWidth,He=D(le.elevation+(i.clientY-le.y)*2/innerHeight,.034,1.27);return}le?.id===i.pointerId&&(oo=D(le.pan+(i.clientX-le.x)*1.45/innerWidth,-.69,.67))};function mt(){le=null,oo=0}it.onlostpointercapture=mt;function Zt(){ie.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;ko=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Le]/i),[.83,1.15,1.6,2][Le]),fe.setPixelRatio(ko),fe.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(ae.playing||ae.photo)&&Zt()});function _o(i){xe&&(xe.next=0),bs(O,I.road,i),O.beams.value=+(i!==0),Q.shadowFrom=1/0,ye.turn=0,ye.nextMirror=0}function zo(){mt(),je=0,to.reset(),de.reset(),eo.reset(),I.reset(),Oe=0,xe&&(xe.next=0),_t=0,dt=ot=0,Rt={},ye.turn=0,ye.nextMirror=0,ye.lean=0}const ae=Ji({view:Ot,photo(i){i?(ct={exterior:pe,orbit:be,elevation:He,distance:Xe},pe||Ot(),Zt(),be=.72,He=.21,Xe=5.95):ct&&(ct.exterior||Ot(),{orbit:be,elevation:He,distance:Xe}=ct,ct=null,mt(),Ct(0))},capture(){Ct(0),it.toBlob(i=>{if(!i)return;const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Horizon-"+I.road.id+"-"+Math.round(I.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(i=!1){de.wipe(i)},recover(){to.reset(),de.lens.valid=!1,I.recover(),eo.reset(),dt=ot=je=ye.nextMirror=ye.lean=0},play(i,e){e&&(Q.clear(),I.road=new Uo(i.route),zo()),(e||i.time!==O.tod.value)&&_o(i.time),Zt(),Jt.geometry.setDrawRange(0,Math.floor(I.road.profile.particles*[.32,.64,.86,1][Le])),Q.update(I,Le),Ce.play(),Ce.mix(i),Ce.volume(i.muted?0:i.volume/100),Xt=performance.now()},pause(){mt(),Rt={},Ce.volume(0)},volume(i){Ce.volume(i)},lights(){return O.beams.value=(O.beams.value+1)%3,O.beams.value},settings(i){I.assist=i.assist,Le!==i.quality&&(Q.shadowFrom=1/0),Le=O.quality.value=i.quality,Ce.mix(i)},key(i,e){Rt[i]=e},time:_o,restart:zo});function Ct(i){const{x:e,s:t,yaw:o,road:s}=I,l=ae.shake/100*(ae.lens===2?1.23:1),n=l*((s.rough+.8*I.off)*D(I.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+I.bump*.024*Math.sin(58*Oe));ie.position.set(e,s.y(t,e)+1.31+n+I.heave*.32*l,-t),dt=ve(dt,I.roll*1.35+.24*Math.atan2(I.v,Math.max(3,Math.abs(I.u))),5,i),je=ve(je,oo,le?15:6,i),ie.rotation.set(Math.atan(s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o))-.136+(I.pitch+n*.33)*l,-o-dt*l-je,I.roll*l+s.bank(t),"YXZ"),ie.fov=ae.fov+D((I.speed-14)/27)*6+D(1.38-ie.aspect)*14,ie.updateProjectionMatrix(),O.eye.value.copy(ie.position),O.facing.value.set(Math.sin(o),-Math.cos(o)),O.grade.value=s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o)+I.pitch,O.roll.value=I.roll+s.bank(t),O.clockT.value=Oe,Q.update(I,Le),Q.maps.update(i),Q.sunDepth.draw(fe,Q),to.update(I,Oe);const c=I.events;for(const u of c)u.type==="hit"&&Ce.impact(u);if(eo.update(i,c),de.update(i,ae,I,O,c),c.length=0,de.u.outside.value=Number(pe),pe){if(!ae.photo&&I.speed>1&&!le&&(be=ve(be,Math.round(be/(2*Math.PI))*2*Math.PI,1.6,i)),xe.update(fe,Q,I,O,Oe,de.u.blade.value),!ae.photo){const r=Math.atan2(I.v,Math.max(4,I.u)),p=le?0:D((I.u-2)/6);ot=ve(ot,p*D(r*.88,-.55,.55),6.5,i)}const u=be-o-(ae.photo?0:ot),h=xe.root.position,d=Xe*Math.cos(He),f=h.x+Math.sin(u)*d,m=h.z+Math.cos(u)*d;ie.position.set(f,Math.max(s.y(-m,f)+.38,h.y+.81+Math.sin(He)*Xe),m),ie.lookAt(h.x,h.y+.79,h.z),ie.fov=D(40+Math.max(0,1.47-ie.aspect)*47+I.speed*.32,40,100),ie.updateProjectionMatrix()}O.chase.value=Number(pe),Q.reflections.draw(fe,Q,ie,I,i),de.draw(fe,Q,ie,i),O.reflectionOn.value=0,O.chase.value=0,pe||ye.draw(fe,Q,ie,I,O,i,Le,l,je,de.lens.cabin,de.lens.world.texture),de.lens.compose(fe,ie),ae.update(I,O.beams.value),i>0&&Ce.update(I,Oe)}function No(i){if(ae.playing){const e=D((i-Xt)/1e3,0,.1);for(Xt=i,_t+=e,Oe+=e;_t>=1/120;)I.step(1/120,Rt),_t-=1/120;Ct(e)}ae.photo&&Ct(0),requestAnimationFrame(No)}requestAnimationFrame(No);
