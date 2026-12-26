import{B as je,V as G,a as Be,b as lt,D as ao,R as no,c as Lt,L as yt,d as wo,e as Xe,M as ct,f as Oe,S as Ut,g as X,h as Mo,T as $e,C as It,i as wt,F as He,G as le,j as Ge,k as ko,W as _o,l as ro,m as zo,n as Ie,o as mt,P as me,p as lo,q as qe,r as Me,s as So,t as To,u as Po,v as ze,H as Gt,U as Do,w as co,x as ho,y as fo,z as vt,O as Ro,A as Co,N as Ao,E as po,I as jo,Q as uo,J as qo,K as Lo,X as mo,Y as vo,Z as Uo,_ as Io,$ as Bt,a0 as Fo,a1 as Ot,a2 as pt,a3 as Wt,a4 as No,a5 as Vo,a6 as Eo,a7 as Go,a8 as Bo}from"./three-CqZgFdJ2.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=t(s);fetch(s.href,l)}})();const ot=new G;function ce(i,e,t,o,s,l){const r=2*Math.PI*s/4,c=Math.max(l-2*s,0),d=Math.PI/4;ot.copy(e),ot[o]=0,ot.normalize();const f=.5*r/(r+c),p=1-ot.angleTo(i)/d;return Math.sign(ot[t])===1?p*f:c/(r+c)+f+f*(1-p)}class ht extends je{constructor(e=1,t=1,o=1,s=2,l=.1){const r=s*2+1;if(l=Math.min(e/2,t/2,o/2,l),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:s,radius:l},r===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const d=new G,f=new G,p=new G(e,t,o).divideScalar(2).subScalar(l),u=this.attributes.position.array,m=this.attributes.normal.array,n=this.attributes.uv.array,h=u.length/6,a=new G,v=.5/r;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(d.fromArray(u,g),f.copy(d),f.x-=Math.sign(f.x)*v,f.y-=Math.sign(f.y)*v,f.z-=Math.sign(f.z)*v,f.normalize(),u[g+0]=p.x*Math.sign(d.x)+f.x*l,u[g+1]=p.y*Math.sign(d.y)+f.y*l,u[g+2]=p.z*Math.sign(d.z)+f.z*l,m[g+0]=f.x,m[g+1]=f.y,m[g+2]=f.z,Math.floor(g/h)){case 0:a.set(1,0,0),n[x+0]=ce(a,f,"z","y",l,o),n[x+1]=1-ce(a,f,"y","z",l,t);break;case 1:a.set(-1,0,0),n[x+0]=1-ce(a,f,"z","y",l,o),n[x+1]=1-ce(a,f,"y","z",l,t);break;case 2:a.set(0,1,0),n[x+0]=1-ce(a,f,"x","z",l,e),n[x+1]=ce(a,f,"z","x",l,o);break;case 3:a.set(0,-1,0),n[x+0]=1-ce(a,f,"x","z",l,e),n[x+1]=1-ce(a,f,"z","x",l,o);break;case 4:a.set(0,0,1),n[x+0]=1-ce(a,f,"x","y",l,e),n[x+1]=1-ce(a,f,"y","x",l,t);break;case 5:a.set(0,0,-1),n[x+0]=ce(a,f,"x","y",l,e),n[x+1]=1-ce(a,f,"y","x",l,t);break}}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.segments,e.radius)}}function go(i,e=!1){const t=i[0].index!==null,o=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),l={},r={},c=i[0].morphTargetsRelative,d=new Be;let f=0;for(let p=0;p<i.length;++p){const u=i[p];let m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const n in u.attributes){if(!o.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+n+'" attribute exists among all geometries, or in none of them.'),null;l[n]===void 0&&(l[n]=[]),l[n].push(u.attributes[n]),m++}if(m!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const n in u.morphAttributes){if(!s.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;r[n]===void 0&&(r[n]=[]),r[n].push(u.morphAttributes[n])}if(e){let n;if(t)n=u.index.count;else if(u.attributes.position!==void 0)n=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;d.addGroup(f,n,p),f+=n}}if(t){let p=0;const u=[];for(let m=0;m<i.length;++m){const n=i[m].index;for(let h=0;h<n.count;++h)u.push(n.getX(h)+p);p+=i[m].attributes.position.count}d.setIndex(u)}for(const p in l){const u=$t(l[p]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;d.setAttribute(p,u)}for(const p in r){const u=r[p][0].length;if(u===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[p]=[];for(let m=0;m<u;++m){const n=[];for(let a=0;a<r[p].length;++a)n.push(r[p][a][m]);const h=$t(n);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;d.morphAttributes[p].push(h)}}return d}function $t(i){let e,t,o,s=-1,l=0;for(let f=0;f<i.length;++f){const p=i[f];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=p.normalized),o!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=p.count*t}const r=new e(l),c=new lt(r,t,o);let d=0;for(let f=0;f<i.length;++f){const p=i[f];if(p.isInterleavedBufferAttribute){const u=d/t;for(let m=0,n=p.count;m<n;m++)for(let h=0;h<t;h++){const a=p.getComponent(m,h);c.setComponent(m+u,h,a)}}else r.set(p.array,d);d+=p.count*t}return s!==void 0&&(c.gpuType=s),c}const C=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Oo=(i,e,t)=>i+(e-i)*t,ke=(i,e,t,o)=>Oo(i,e,1-Math.exp(-t*o)),ve=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:H,cos:Pe,abs:Le}=Math,Wo=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,e,t,o,s,l,r,c,d,f,p])=>({grip:i,width:e,rough:t,scale:o,particles:s,count:l,height:r,range:c,crown:d,fog:f,sunset:p}));class xo{constructor(e=0){this.id=e,this.profile=Wo[e];const{grip:t,width:o,rough:s,scale:l}=this.profile;Object.assign(this,{grip:t,width:o,rough:s,scale:l}),this.obstacles=new Map}defect(e,t){if(this.id===0)return C((Le(e)-10)*.33)*C((H(e*.039+H(e*.097)+t*.22)+.32*Pe(e*.27-t*.5)-1.02)*3);const o=Math.floor((e+10)/20),s=H(o*57.74+this.id*83.9),l=(e-o*20-s*5)/(1.03+.64*Pe(o*13)),r=(t-2.55*H(o*3.54+this.id)-.18*l)/(.61+.24*s);return C(1-l*l-r*r)*(.58+.4*H(o*17.13))}ice(e,t){return this.id===0?C((Le(e)-10)*.33)*C((H(e*.096+H(.27*e)*.28)-.72+.16*Pe(1.7*t+e*.7))*4):0}water(e,t){const o=C((H(.43*e+1.6*t+.57*H(e*.15))+Pe(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(o,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,o){const s=t-this.x(e),l=Le(s)-this.width,r=C((l+.36)*1.25),c=this.ice(e,s)*(1-r),d=this.water(e,s),f=this.id===0?Math.max(this.defect(e,s)*.12,C((l+.17)*.86)*(.8+.18*H(e*.2))):r*.21+d*.14;o.height=this.y(e,t),o.material=["snow","asphalt","dirt","asphalt","mud"][this.id],c>.5&&(o.material="ice"),d>.3&&(o.material="water"),r>.3&&(o.material=["powder","ash","grass","gravel","mud"][this.id]),o.mu=this.grip*(1-.5*r-.47*c-.31*d),Object.assign(o,{depth:f,water:d,loose:r,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*Pe(t*.019)+6.5*Pe(t*.036+this.id)+32*H(t*.008+this.id)+2.4*H(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*Pe(e*.014+this.id)+.72*H(e*.037)+1.2*Pe(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*H(e*.033+this.id)}y(e,t){const o=t-this.x(e),s=Le(o),l=Math.max(0,s-this.width);let r=this.height(e)+this.bank(e)*C(o,-6,6);if(!l){const p=Le(Le(Le(o+.12*H(e*.19))-this.width*.47)-.78),u=Math.exp(-p*p*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),m=this.id===0?.089*this.defect(e,o):0,n=this.id===0?0:this.defect(e,o)*(this.id===3?.021:.051);return r+C((this.width-s)*2)*(this.rough*.009*(H(1.7*e+o)+H(.78*e-o))-.052*this.water(e,o)-u+m-n)}if(this.id===3&&o<0)return r-Math.max(0,l-1)*1.5;const c=H(e*.46+s)*.13+H(.11*e-s*.63)*.28+H(.026*e+s*.31)*.46,d=this.id===3?.6:this.id===2?.012:.13,f=this.id===0?.68+.21*H(.2*e):.06;return r+C(l*.9)*(c*(this.id===2?.34:1)+f)+Math.max(0,l-3)*d*(1+H(e*.05+o*.1)*.44)}}const $o=i=>new G(...i.match(/../g).map(e=>parseInt(e,16)/255)),Ho=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function Xo(){const i=ve(5482),e=new ao(Uint8Array.from({length:256*256},()=>i()*255),256,256,no);e.wrapS=e.wrapT=Lt,e.generateMipmaps=!0,e.magFilter=yt,e.minFilter=wo,e.needsUpdate=!0;const t={};for(const[o,s]of Object.entries({shade:0,sunPixel:0,sunDepth:null,sunView:new ct,roll:0,rangeLimit:255,chase:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new G(0,-1e3,0)),lampWarmth:0,sun:new G,eye:new G,facing:new Xe,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Xe}))t[o]={value:s};return t}function Zo(i,e,t){const o=e.id,[s,l,r,c]=Ho[o][t].split(" ").map($o),d=[.77,e.profile.sunset,-.31][t];i.sun.value.set(d,[.69,.105,.32][t],-1).normalize(),i.zenith.value=s,i.mist.value=l,i.ambient.value=r,i.sunlight.value=c,i.density.value=e.profile.fog*[.78,1,1.21][t],i.region.value=o,i.tod.value=t,i.halfWidth.value=e.width}const Q=`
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

`;function Yo(i,e){const t=new Oe(new Ut(440,32,20),new X({uniforms:{...i,horizon:{value:new $e().load(e)}},side:Mo,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Q+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function Ze(i,e,t){const o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);const s=new It(o);return s.colorSpace=wt,s.anisotropy=4,s}function Ht(i=!1){return Ze(512,256,(e,t,o)=>{const s=ve(8559),{sin:l}=Math,r=e.createImageData(t,o);for(let c=0;c<t*o;c++){const d=c%t,f=c/t|0,p=f+5*l(d*.023+f*.07)+3*l(d*.02)+4*l(.034*f),u=i?74+5*l(p*.94)+7*l(p*.48+1.5*l(.034*d))+17*l(p*.124)+s()*10:29+s()**3*24;r.data.set(i?[u*1.28,u*.68,u*.36,255]:[u,u*1.03,u*1.11,255],c*4)}if(e.putImageData(r,0,0),i){const c=e.createLinearGradient(0,0,0,o);c.addColorStop(0,"#0009"),c.addColorStop(.2,"#fff2"),c.addColorStop(.63,"#0001"),c.addColorStop(1,"#000a"),e.fillStyle=c,e.fillRect(0,0,t,o)}})}function Ko(i){return Ze(512,512,(e,t,o)=>{e.translate(256,256);const s=(c,d)=>{e.fillStyle=d,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill()},l=(c,d,f,p,u="#ffedcd")=>{e.font="500 "+p+"px Arial",e.fillStyle=u,e.textAlign="center",e.textBaseline="middle",e.fillText(c,d,f)};s(255,"#3b3d42"),s(248,"#080909");const r=e.createLinearGradient(0,-242,0,242);if(r.addColorStop(0,"#0c0b0a"),r.addColorStop(.52,"#242325"),r.addColorStop(1,"#141315"),s(238,r),i<2){const c=i?35:48;for(let d=0;d<=c;d++){const f=-2.29+4.58*d/c,p=d%(i?5:4)===0;e.save(),e.rotate(f),e.fillStyle=i&&d>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,p?6:3,p?25:13),e.restore(),p&&l(i?d/5:d*5,Math.sin(f)*163,-Math.cos(f)*163,31)}if(l(i?"1/min × 1000":"km/h",0,57,20),!i)l("H O R I Z O N",0,-86,16);else{e.save(),e.translate(0,125),s(62,"#55504b"),s(58,"#100e0e");for(let d=0;d<12;d++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}}else{for(let c=0;c<3;c++){const d=c*2.094;e.save(),e.rotate(d),e.translate(0,-80);for(let f=-5;f<=5;f++)e.save(),e.rotate(f*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,f%5?3:6,f%5?9:22),e.restore();e.rotate([.48,.78,-.15][c]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),s(15,"#0c0c0d"),e.restore()}l("E    1/2    F",0,-161,22),l("°C",-81,14,24),l("OIL",91,13,22)}})}function Qo(){const i=Ze(384,96,()=>{}),e=i.image.getContext("2d");let t="";function o(s,l,r){const c=s.reverse?"R":"D"+s.gear,d=(Math.floor(s.distance/100)/10).toFixed(1).padStart(5,"0"),f=c+d+l+r;if(t===f)return;t=f;const p=e;p.fillStyle="#070808",p.fillRect(0,0,384,96),p.fillStyle=r?"#ffba62":"#f9edcf",p.font="bold 66px Arial",p.textAlign="center",p.fillText(c,51,71),p.fillStyle="#393735",p.fillRect(101,9,4,78);let u=131;p.font="bold 59px monospace";for(const m of d)p.fillStyle=r?"#ffaa52":"#f6e7c9",p.fillText(m,u,69),u+=m==="."?16:37;if(l){p.lineWidth=5,p.strokeStyle=l===2?"#56aeff":"#59e493",p.beginPath(),p.moveTo(347,27),p.bezierCurveTo(383,25,383,72,347,70),p.closePath();for(let m=0;m<4;m++)p.moveTo(341,29+12*m),p.lineTo(317,(l===2?29:37)+12*m);p.stroke()}i.needsUpdate=!0}return{map:i,update:o}}const nt=.323,ne=[1.29,-1.51],gt=.77,Xt=ne[0]-ne[1];function Jo(i,e,t){if(e<0)return 0;const o=Math.tan(i)/Xt;return Math.atan(Xt*o/(1-t*o))}function ee(i){const e=[],t=i[0].length;for(let s=1;s<i.length;s++)for(let l=1;l<t;l++){const r=s*t+l;e.push(r-t-1,r-1,r,r-t-1,r,r-t)}const o=new Be;return o.setAttribute("position",new He(i.flat(2),3)),o.setIndex(e),o.computeVertexNormals(),o}const st=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,kt=i=>.907+.026*i-.051*(i/2.31)**8,De=i=>.749+.019*i,_t=i=>.534+.011*i,es=i=>i.slice().reverse().map(([e,t,o])=>[-e,t,o]),Zt=(i,e)=>i.map(([t,o,s])=>[t*e,o,s]);function ts({add:i,bead:e,box:t,paint:o,seal:s,chrome:l,grey:r,cladding:c,gold:d}){const f=[],p=[],u=[],m=[];for(let n=0;n<=210;n++){const h=-2.31+n*.022,a=st(h),v=kt(h),g=Math.min(...ne.map(A=>Math.abs(h+A))),x=h<-ne[0]-.39||h>-ne[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(g/.393)**2)),b=.025*Math.max(0,1-(g/.59)**2),M=De(h)+.033,T=[[a-.078,x,h],[a-.009,x+.005,h],[a+b,x+.019,h],[a+b,Math.max(x+.021,.577+.017*h),h],[a+b*.76,De(h)-.012,h],[a+.006+b*.63,De(h),h],[a+.004+b*.54,De(h)+.012,h],[a-.006,M,h],[a-.019,v-.042,h],[a-.042,v-.018,h],[a-.082,v-.008,h],[a-.15,v-.006,h],[a-.177,v-.001,h],[a-.235,v+.002,h],[.427,v+.011,h],[.396,v+.011,h],[.361,v+.008,h]];f.push([...T,[0,v+.014,h],...es(T)]),n%3===0&&(p.push([a-.032,v-.026,h]),u.push([a+.006+b*.63,De(h),h]),(h<-.97||h>1.64)&&m.push([a-.152,v-.005,h]))}i(ee(f),o);for(const n of[f[0],f.at(-1)]){const h=n.slice(7,-7);i(ee([h,h.map(([a,,v])=>[a,.48,v])]),o)}t(0,.425,0,1.25,.49,4.47,s,.067);for(const n of[-1,1]){const h=b=>Zt(b,n);e(h(p),.0035,l),e(h(u),.0029,s);for(const b of[-1,1])e(h(m.filter(M=>M[2]*b>0)),.0036,s);for(const b of ne){const M=[],T=[];for(let A=0;A<=52;A++){const j=Math.PI*A/52,V=(P,Z,O)=>{const w=-b+P*Math.cos(j),D=.219+Z*Math.sin(j),k=Math.max(0,.36-D)*.26;return[n*(st(w)+O-k),D,w]};M.push([V(.392,.504,.019),V(.399,.518,.028),V(.417,.533,.023),V(.445,.546,.009)]),T.push([V(.389,.501,.017),V(.389,.501,-.31),V(0,0,-.31)])}i(ee(M.slice(10,-10)),o),i(ee(M.slice(0,11)),c),i(ee(M.slice(-11)),c),i(ee(T),s)}const a=[],v=[],g=[];for(let b=0;b<=38;b++){const M=b/38,T=(A,j)=>{const V=.405*Math.sqrt(1-((A-.208)/.53)**2),P=-ne[0]+V+(ne[0]-ne[1]-2*V)*M;return[n*(st(P)+j),A+.011*P,P]};a.push([T(.208,-.033),T(.22,.001),T(.26,.014),T(.38,.021),T(.51,.018),T(.54,.01),T(.55,0)]),v.push([T(.486,.018),T(.49,.025),T(.522,.025),T(.526,.018)]),g.push([T(.526,.017),T(.531,.026),T(.539,.026),T(.543,.012)])}i(ee(a),c),i(ee(v),s),i(ee(g),l);for(const b of[-.813,.209,1.086]){const M=b>1,T=[[.821,kt(b)+.004,b+.03],[.87,kt(b)-.021,b+.018],[.895,De(b)+.035,b],[.908,De(b),b],[.909,.61,b-.011],[.915,_t(b)+.02,b-.018],[.924,_t(b)-.001,b-.021],[.925,_t(b)-.045,b-.025],[.923,.454,b-.032],[.919,.373,b-(M?.061:.034)],[.907,.262,b-(M?.086:.038)],[.883,.225,b-(M?.092:.043)]];e(h(T),.0042,s)}for(const b of[.039,.914]){const M=De(b)+.033;t(.906*n,M,b,.032,.053,.19,s,.014),t(.922*n,M+.008,b,.024,.022,.159,r,.01),t(.935*n,M+.014,b,.006,.006,.132,l,.003),t(.936*n,M+.002,b+.063,.007,.011,.01,l,.003)}t(n*st(-1.894),.679,-1.894,.026,.035,.096,s,.011),t(n*(st(-1.894)+.011),.679,-1.894,.021,.027,.085,d,.009),t(n*.793,.95,-.715,.098,.15,.12,s,.04).rotation.x=-.38,t(n*.906,.976,-.713,.219,.065,.126,s,.032);const x=t(n*.993,1.018,-.72,.208,.132,.177,o,.055);x.rotation.y=n*.19,t(n*1.001,1.019,-.641,.197,.121,.044,s,.02).rotation.y=n*.19,t(n*1.006,1.02,-.618,.172,.095,.012,l,.006).rotation.y=n*.19}for(const n of[-1,1]){const h=[];for(let v=0;v<=12;v++){const g=v*Math.PI/24;h.push([.708+.184*Math.sin(g),2.181+.216*Math.cos(g),Math.sin(g),Math.cos(g)])}h.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,n===1?1.91:1.69,1,0]);const a=(v,g)=>{const x=h.map(([b,M,T,A],j)=>v.map(([V,P])=>{const Z=n===1?-ne[1]:ne[0],O=j===h.length-1?Z+.392*Math.sqrt(1-((V-.208)/.53)**2):M,w=V+.011*O*n;return[b+T*P,w,n*(O+A*P)]}));i(ee([...x.slice(1).reverse().map(b=>Zt(b,-1)),...x]),g)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],c),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],s),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],l),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],s)}}function os({box:i,add:e,seal:t,chrome:o,grey:s,gold:l},r,c,d){for(const f of[-1,1]){const p=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],u=(n,h,a,v,g,x=0)=>{const b=n.map(([M,T])=>{const A=Math.max(0,Math.min(1,(M-.765)*11)),j=(V,P)=>[f*(M+V*A),h+P,g*(T+V*(1-A))];return[j(x-.018,-a*.5),j(x-.004,-a*.496),j(x,-a*.33),j(x+.003,0),j(x-.001,a*.37),j(x-.008,a*.5),j(x-.033,a*.5)]});e(ee(b),v)};u(p,.641,.207,t,-1,-.004),u(p,.642,.161,l,-1,.009);for(let n=0;n<3;n++)u(p,.603+.037*n,.004,s,-1,.013);i(f*.53,.641,-2.314,.402,.226,.088,t,.024),i(f*.533,.64,-2.356,.381,.206,.027,o,.012);for(const[n,h]of[[.426,.143],[.611,.211]])i(f*n,.643,-2.373,h,.181,.021,r,.01);i(f*.503,.643,-2.386,.006,.178,.005,s);const m=[[.347,2.336],[.364,2.36],[.502,2.36],...p];u(m,.69,.232,t,1);for(let n=0;n<5;n++)u(m,.607+n*.043,.039,n===4?l:c,1,.013);i(.426*f,.736,2.378,.128,.033,.015,d,.007),i(.67*f,.451,2.436,.14,.027,.01,c,.004),i(.537*f,.535,2.401,.094,.014,.025,s,.005)}}function ss(i,{add:e,box:t,finish:o,finishMat:s,tyre:l,grey:r,seal:c,chrome:d}){const f=new le,p=s(10330789,.28),u=s(2237222,.023);function m(n,h){const a=n.map(([v,g])=>new Xe(g,v));e(new ko(a,64),h,[0,0,0],f).rotation.z=-Math.PI/2}m([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(n=>[[n-.004,nt],[n-.003,.315],[n+.003,.315],[n+.004,nt]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],l);for(const n of[.224,.229,.271,.288])m([[.106,n-.002],[.111,n],[.107,n+.002]],u);m([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],c),m([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],d),m([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],p),m([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],r),m([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],p),m([[.105,0],[.105,.041],[.1,.044]],r),m([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],d);for(let n=0;n<15;n++){const h=n*2*Math.PI/15,a=(x,b)=>[x,b*Math.cos(h),b*Math.sin(h)],v=new je(.023,.084,.042,1,4,1),g=v.attributes.position;for(let x=0;x<g.count;x++){const b=g.getY(x),M=g.getZ(x);g.setXYZ(x,g.getX(x)-.008*Math.cos(66*b),b,M*(.82+Math.pow(b/.043,2)*.41))}v.computeVertexNormals(),e(v,p,a(.086,.15),f).rotation.x=h,n%3===0&&(e(new Ge(.014,.014,.004,14),c,a(.104,.074),f).rotation.z=Math.PI/2,e(new Ge(.009,.009,.008,6),d,a(.107,.074),f).rotation.z=Math.PI/2)}for(let n=0;n<56;n++)for(const h of[-1,1]){const a=n*Math.PI/28;t(h*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,c,0,f).rotation.set(a,h*.34,0,"XYZ")}return o(f),ne.flatMap((n,h)=>[-gt,gt].map((a,v)=>{const g=new le,x=f.clone();return g.position.set(a,nt,-n),x.scale.x=Math.sign(a),g.add(x),i.add(g),{pivot:g,rim:x,index:h*2+v}}))}const is=(...i)=>new G(...i);function zt(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry;o.deleteAttribute("uv"),o.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o),i.remove(t)}for(const[t,o]of e){const s=go(o);i.add(new Oe(s,t)),o.forEach(l=>l.dispose())}}class as{constructor(e,t){this.root=new le,this.root.visible=!1,e.scene.add(this.root);const o=this.body=new le;this.root.add(o),this.capture=new _o(256,{generateMipmaps:!0,minFilter:ro}),this.probe=new zo(.18,520,this.capture),this.next=0;const s=(w,D=.04,k=0)=>new X({uniforms:{...t,paint:{value:new Me(w).convertLinearToSRGB()},shine:{value:k},gloss:{value:D},surround:{value:this.capture.texture}},side:qe,vertexShader:`varying vec3 P,N,localPos;
    void main(){localPos=position;P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Q+`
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
    }`}),l=s(4413801,.53),r=s(462613,.73),c=s(461067,.055),d=s(6514542,.91),f=s(3356989,.17),p=s(1513241,.014),u=s(3490634,.26),m=s(14444820,.15,.08),n=s(14278874,.31,.06),h=this.red=s(10096907,.16,.37),a=this.head=s(13289647,.29),v=this.reverse=s(12101007,.21),g=(w,D,k=[0,0,0],F=o)=>{const I=new Oe(w,D);return I.position.set(...k),F.add(I),I},x=(w,D,k,F,I,U,B,ie=0,ye)=>g(ie?new ht(F,I,U,2,ie):new je(F,I,U),B,[w,D,k],ye);function b(w,D,k){const F=w.map(I=>is(...I));g(new So(new To(F),Math.max(8,F.length*3),D,7,!1),k)}const M={add:g,box:x,bead:b,finish:zt,finishMat:s,paint:l,chrome:d,grey:f,seal:c,gold:m,cladding:u,tyre:p};ts(M),this.wheels=ss(this.root,M),r.transparent=!0,r.depthWrite=!1,r.forceSinglePass=!0;const T=s(4798772,.045);x(0,.92,.23,1.535,.069,2.13,c,.03),x(0,.971,-.696,1.411,.104,.408,f,.046),x(0,.991,1.135,1.384,.147,.405,T,.056);for(const w of[-1,1])x(w*.394,1.026,.319,.538,.327,.15,T,.063).rotation.x=.16,x(w*.394,1.222,.372,.341,.17,.139,T,.056),x(w*.394,1.113,1.18,.321,.139,.143,T,.047);const A=new le;o.add(A),A.position.set(-.378,.967,-.42),A.rotation.x=-.34,this.steering=new le,A.add(this.steering),g(new Ie(.172,.017,12,56),c,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,c,.015,this.steering),x(0,-.016,0,.151,.111,.046,f,.022,this.steering);for(const w of[-1,1])x(w*.078,-.091,0,.03,.139,.031,c,.012,this.steering).rotation.z=w*.51;zt(this.steering),x(0,1.29,-.437,.252,.079,.036,c,.012),x(0,1.028,1.33,.238,.046,.076,c,.018),x(0,1.036,1.369,.212,.021,.013,h,.005);const V=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([w,D,k])=>Array.from({length:25},(F,I)=>{const U=I/12-1;return[k*U,D+.031*(1-U*U),w+(w<0?1:-1)*.052*U*U]}));g(ee(V.slice(0,3)),r),g(ee(V.slice(-3)),r),g(ee(V.slice(2,-2).map(w=>w.map(([D,k,F])=>[D,k+.012,F]))),l);for(let w=0;w<10;w++){const D=(w+.6)/10,k=V.at(-3).map((F,I)=>F.map((U,B)=>U+(V.at(-2)[I][B]-U)*D+(B===1?.005:0)));b(k,.0013,f)}for(const w of[-1,1]){const D=U=>U.map(([B,ie,ye])=>[B*w,ie,ye]),k=V.map(U=>U[24]),F=k.map(([,U,B])=>[.816,.912+.026*B,B]);g(ee(k.map((U,B)=>D([U,F[B]]))),r),b(D(k),.028,l),b(D(k.map(([U,B,ie])=>[U+.018,B-.015,ie])),.008,d),b(D(F),.019,c),b(D(F.map(([U,B,ie])=>[U+.023,B,ie])),.007,d);const I=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];g(ee(I.map(D)),l),b(D(I[0]),.012,c),b(D(I[1]),.015,l);for(const U of[.183,.244]){const B=[.827,.917,U],ie=[.699,1.406,U+.035];b(D([B,ie]),.009,c)}g(ee([D([[.827,.917,.183],[.699,1.406,.218]]),D([[.827,.917,.244],[.699,1.406,.279]])]),c),b(D([[.831,.931,.844],[.721,1.368,.73]]),.01,c),b(D([[.827,.945,1.054],[.724,1.364,.854]]),.004,d),b(D([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,c)}os(M,a,h,v),this.wiper=new le,o.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new le,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,c,.006,this.arm),x(-.465,.009,0,.581,.007,.009,f,0,this.arm),x(0,.38,-2.444,.525,.135,.013,c,.006),x(0,.294,-2.405,.739,.068,.021,c,.009);for(let w=-1;w<=1;w++)x(0,.287+w*.017,-2.419,.67,.005,.009,f);for(const w of[-1,1])x(w*.574,.308,-2.407,.268,.069,.02,c,.009),x(w*.574,.308,-2.418,.241,.048,.012,n,.006);x(0,.654,-2.335,.684,.336,.094,d,.039),x(0,.656,-2.387,.623,.282,.017,c,.008);for(let w=0;w<8;w++)x(0,.534+w*.034,-2.398,.606,.009,.008,d);x(0,.654,-2.404,.017,.274,.011,d),x(0,.686,2.334,.65,.205,.051,f,.018),x(0,.807,2.345,.668,.022,.036,d,.01);const P=Ze(512,112,w=>{w.fillStyle="#e5e1d5",w.fillRect(0,0,512,112),w.font="bold 72px Arial",w.fillStyle="#1b2631",w.textAlign="center",w.fillText("HORIZON",256,82)}),Z=new mt({map:P});for(const w of[-1,1])g(new me(.492,.109),Z,[0,w>0?.68:.38,w>0?2.365:-2.452]).rotation.y=w>0?0:Math.PI;for(const w of[-.602,-.518])g(new Ge(.038,.038,.25,32,1,!0),d,[w,.197,2.289]).rotation.x=Math.PI/2,g(new Ge(.033,.033,.22,32),c,[w,.197,2.297]).rotation.x=Math.PI/2,g(new Ie(.035,.003,8,28),d,[w,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,d,.009);for(const[w,D]of[[-2.335,.87],[2.322,.875]])b([[-.048,D,w],[-.016,D+.04,w],[.002,D+.011,w],[.017,D+.024,w],[.047,D,w]],.005,d),b([[-.048,D,w],[.047,D,w]],.004,d),g(new Ut(.011,12,8),m,[.011,D+.031,w]);zt(o);const O=Ze(128,256,w=>{w.filter="blur(9px)",w.fillStyle="#000e",w.fillRect(17,18,94,220)});g(new me(2.63,5.42),new mt({map:O,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,o,s,l,r){const c=o.road,d=Math.cos(o.yaw),f=Math.sin(o.yaw);this.root.position.set(o.x,c.y(o.s,o.x),-o.s),this.root.rotation.set(c.grade(o.s)*d+c.bank(o.s)*f,-o.yaw,c.bank(o.s)*d-c.grade(o.s)*f,"YXZ"),this.steering.rotation.z=-o.angle*14.2,this.arm.rotation.z=-r,this.body.position.y=o.heave*.42,this.body.rotation.set(o.pitch,0,o.roll);for(const{pivot:p,rim:u,index:m}of this.wheels){const n=o.wheels[m];p.rotation.y=-n.steering,u.rotation.x=n.rotation;const h=o.s+n.a*d-n.b*f,a=o.x+n.a*f+n.b*d,v=this.root.position.y+this.root.rotation.x*n.a+this.root.rotation.z*n.b;p.position.y=nt-.004+lo.clamp(c.y(h,a)-v,-.105,.095)}this.red.uniforms.shine.value=o.braking?1.54:s.beams.value?.46:.09,this.reverse.uniforms.shine.value=o.reverse?1.6:0,this.head.uniforms.shine.value=s.beams.value*1.07,l>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=l+[.72,.49,.32,.21][s.quality.value]),this.root.visible=!0}}function ns(i,e,t,o){const s=Math.hypot(487-i,338-e),l=Math.atan2(338-e,487-i);return s>=74&&s<=384&&l>=.09+Math.min(t,o)&&l<=.11+Math.max(t,o)}function rs(i,e=Math.random){if(i.type!=="hit"&&(i.wheel>=2||i.depth<.045||i.speed<3))return;const t=i.wheel==null?Math.sign(-i.nx):i.wheel%2?1:-1,o=C(i.speed*(i.type==="hit"?.061:i.depth*.35));if(!(o<.09))return{x:480+t*(173+e()*163),y:318-o*(53+e()*178),count:Math.ceil(3+o*13),radius:1.15+o*4.4}}const ls=`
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
  }`,bo=`
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`,cs=Q+bo+`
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
  }`,hs=bo+`
  uniform sampler2D cabinImage,film,flare,history;
  uniform float outside,mode,quality,pan,blade,speed,gain,t,shutter,region;
  uniform sampler2D noiseTex;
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
    if(region==0.&&quality>1.&&outside<.5){
      float edge=abs(windowUV.x-.5)*1.9+.38*pow(abs(windowUV.y-.65),1.4);
      float noise=texture2D(noiseTex,windowUV*vec2(4.,2.)).r;
      float frost=texture2D(noiseTex,windowUV*vec2(.36,.24)).r;
      float rim=smoothstep(.83,1.12,edge+noise*.105+frost*.2)*.44*gain;
      rim*=1.-smoothstep(.48,.52,abs(windowUV.x-.5));
      glass.rgb=mix(glass.rgb,vec3(.72,.84,.95),rim/(rim+mask+.001));
      mask=max(mask,rim);
    }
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
  }`;class ds{constructor(e,t,o){this.hdr=e.extensions.has("EXT_color_buffer_float"),this.camera=new Po,this.u={...t,...o};for(const[r,c]of Object.entries({frame:null,depthMap:null,cabinImage:null,flare:null,history:null,dt:0,resetMeter:1,shutter:0,origin:new G,inverseVP:new ct,previousVP:new ct}))this.u[r]={value:c};const s=new me(2,2),l=r=>{const c=new Oe(s,new X({uniforms:this.u,fragmentShader:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}"}));return c.frustumCulled=!1,c};this.meter=l(ls),this.shafts=l(cs),this.finish=l(hs),this.history=[0,1].map(()=>new ze(1,1,{depthBuffer:!1,type:this.hdr?Gt:Do})),this.u.history.value=this.history[0].texture,this.valid=!1}prepare(e,t,o){const s=this.u;e.getDrawingBufferSize(s.px.value);const{x:l,y:r}=s.px.value,c=s.quality.value,d=this.hdr&&c>=2,f=c===3&&l*r<24e5?2:0,p=[l,r,c,f].join(":");if(this.key!==p){for(const n of[this.world,this.cabin,this.air])n?.dispose();this.key=p;const u=d?{type:Gt}:{colorSpace:wt};this.world=new ze(l,r,{...u,depthTexture:new co(l,r)}),this.cabin=new ze(l,r,{...u,samples:f});const m=c===3?3:4;this.air=new ze(Math.ceil(l/m),Math.ceil(r/m),{...u,depthBuffer:!1}),s.frame.value=this.world.texture,s.depthMap.value=this.world.depthTexture,s.cabinImage.value=this.cabin.texture,s.flare.value=this.air.texture,this.valid=!1}s.px.value.set(1/l,1/r),s.origin.value.copy(t.position),t.updateMatrixWorld(),s.inverseVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),s.dt.value=o,s.resetMeter.value=+!this.valid,s.shutter.value=this.valid&&o>0&&o<.08?Math.min(.52,.006/o):0,this.valid||s.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}compose(e,t){const o=this.u;(o.dt.value>0||!this.valid)&&(e.setRenderTarget(this.history[1]),e.render(this.meter,this.camera),this.history.reverse(),o.history.value=this.history[0].texture),o.quality.value>=2&&(e.setRenderTarget(this.air),e.render(this.shafts,this.camera)),e.setRenderTarget(null),e.render(this.finish,this.camera),o.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.valid=!0}}class fs{constructor(e,t){const o=document.createElement("canvas");o.width=960,o.height=540,this.ctx=o.getContext("2d");const s=new It(o);s.generateMipmaps=!1,s.minFilter=yt,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:s},px:{value:new Xe},mode:{value:0},gain:{value:1},t:{value:0}},this.lens=new ds(e,t,this.u),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.repeat=!1,this.wash=0,this.decay=0,this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.lens.valid=!1}wipe(e=!1){e&&(this.wash=.43,this.repeat=!0),this.wiping=!0}update(e,t,o,s,l){if(e===0)return;const r=this.ctx,c=o.road.id,d=t.glass/100,f=[14,8,2,.75,73][c]*(1+Math.min(o.speed/50,.72));let p=!1;const u=this.wiping?Math.sin(Math.PI*Math.min(1,this.phase+e*1.14))*2.91:this.angle;if(this.decay+=e,this.decay>1&&(r.save(),r.globalCompositeOperation="destination-out",r.fillStyle=c===4?"#ffffff12":"#ffffff04",r.fillRect(0,0,960,540),r.restore(),this.decay=0,p=!0),d)for(const m of l){const n=rs(m);if(n){r.fillStyle=c===0?"#d7e8faa6":m.material==="water"?"#a5c7e452":c===1?"#41322a80":"#62412989";for(let h=0;h<n.count;h++){const a=.5+Math.random()**2*n.radius,v=(Math.random()-.5)*123;r.beginPath(),r.ellipse(n.x+v,n.y+78*Math.random()-.5*Math.abs(v),a,a*(1.1+Math.random()),v*.007,0,7),r.fill()}p=!0}}if(this.wash>0&&(this.wash=Math.max(0,this.wash-e),d))for(let m=Math.random();m<e*470;m++){const n=485+(Math.random()-.5)*578,h=100+Math.random()*170;r.fillStyle="#d3edff66",r.beginPath(),r.ellipse(n,h,1+Math.random()*3,3+Math.random()*7,(n-485)*.0016,0,7),r.fill(),this.drops.length<62&&this.drops.push({x:n,y:h,r:2+Math.random()*3}),p=!0}if(this.drops.length&&d)for(let m=this.drops.length-1;m>=0;m--){const n=this.drops[m];if(r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="#ffffffda",r.beginPath(),r.arc(n.x,n.y,n.r+1.5,0,7),r.fill(),r.restore(),n.y+=e*(n.r*8-o.speed*.44),n.x+=e*(Math.sin(n.y*.08)*4-o.v),p=!0,n.y>355||n.y<0||n.x<0||n.x>960||this.wiping&&ns(n.x,n.y,this.angle,u)){this.drops.splice(m,1);continue}for(let h=0;h<m;h++){const a=this.drops[h];if((n.x-a.x)**2+(n.y-a.y)**2<(n.r+a.r)**2){n.r=Math.min(7,Math.hypot(n.r,a.r)),this.drops.splice(h,1),m--;break}}r.fillStyle="#cceeff59",r.strokeStyle="#edfaff85",r.lineWidth=.8,r.beginPath(),r.ellipse(n.x,n.y,n.r,n.r*1.2,0,0,7),r.fill(),r.stroke(),p=!0}if(d)for(let m=Math.random();m<e*f;m++){const n=Math.random()*960,h=Math.random()*340,a=.65+Math.random()**3*2.4;if(c===4&&a>1.8&&this.drops.length<62){this.drops.push({x:n,y:h,r:a});continue}r.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][c],r.beginPath(),r.ellipse(n,h,a,a*(c===4?1.6:.83),0,0,Math.PI*2),r.fill(),c===4&&(r.strokeStyle="#edfaff9a",r.lineWidth=.85,r.beginPath(),r.arc(n,h,a,.3,2.1),r.stroke()),p=!0}this.wiping&&(this.phase=Math.min(1,this.phase+e*1.14),r.save(),r.translate(487,338),r.globalCompositeOperation="destination-out",r.lineWidth=309,r.strokeStyle="#fffffffa",r.beginPath(),r.arc(0,0,229,Math.PI+.09+Math.min(u,this.angle),Math.PI+.11+Math.max(u,this.angle)),r.stroke(),r.restore(),this.angle=u,this.phase>=1&&(this.wiping=this.repeat,this.repeat=!1,this.phase=0),p=!0),p&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=C(o.speed/38),this.u.gain.value=d,this.u.mode.value=t.lens,this.u.t.value=s.clockT.value}draw(e,t,o,s){this.lens.prepare(e,o,s),e.setRenderTarget(this.lens.world),e.render(t.scene,o),e.setRenderTarget(null)}}const Ct={powder:[14083323,1.08,.165,5.3,2.5],snow:[13228781,.78,.102,7,1.9],ice:[12639722,.44,.036,10,.4],water:[11980766,.54,.043,10,.67],mud:[7491640,.58,.067,11,.97],dirt:[12554594,1.1,.154,4.4,3],grass:[10059843,.68,.068,7,1.6],ash:[6510932,1.2,.126,4,2.8],gravel:[12297610,.49,.052,12,.83],asphalt:[10330021,.83,.119,4.1,2.4],wood:[10052156,.53,.048,9.81,.9]};for(const i of Object.values(Ct))i[0]=new Me(i[0]);class ps{constructor(e,t){const o=this.geo=new Be;this.capacity=384;for(const l of["position","color","particle"])o.setAttribute(l,new lt(new Float32Array(this.capacity*3),3).setUsage(ho));const s=new fo(o,new X({uniforms:t,vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:Q+`attribute vec3 particle; varying vec3 shade;varying vec2 densityShape;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(particle.x*715./max(.2,-mv.z),1.,50.);
        densityShape=particle.yz;
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,fragmentShader:`varying vec3 shade; varying vec2 densityShape;
        void main(){
          float r=length((gl_PointCoord-.5)*vec2(1.+densityShape.y,1.));
          float soft=1.-smoothstep(.03,.5,r);
          gl_FragColor=vec4(shade,densityShape.x*soft);
        }`}));s.frustumCulled=!1,e.add(s),this.pool=Array.from({length:this.capacity},()=>({life:0})),this.reset()}reset(){for(const e of this.pool)e.life=0;this.index=0,this.geo.setDrawRange(0,0)}update(e,t){if(!e)return;for(const c of t){const d=Ct[c.material]||Ct.gravel,f=c.type==="hit"?25:1+Math.min(14,Math.floor(((c.depth||0)+.07)*c.speed+Math.min(4,c.slip||0)));for(let p=0;p<f;p++){const u=this.pool[this.index++%this.capacity],m=Math.min(8,c.speed*.28)*Math.random();u.x=c.x,u.s=c.s,u.y=c.y+.09,u.vx=c.nx*m+Math.random()-.5,u.vs=c.ns*m+Math.random()-.5,u.vy=.55+m*(.3+.57*Math.random()),u.profile=d,u.life=u.duration=d[1]*(.68+.46*Math.random()),u.size=d[2]*(.63+.72*Math.random())}}const{position:o,color:s,particle:l}=this.geo.attributes;let r=0;for(const c of this.pool){if(c.life<=0||(c.life-=e,c.life<=0))continue;const[d,,,f,p]=c.profile,u=Math.exp(-p*e);c.vx*=u,c.vs*=u,c.x+=c.vx*e,c.s+=c.vs*e,c.vy-=f*e,c.y+=c.vy*e;const m=c.life/c.duration,n=p>1.8;o.setXYZ(r,c.x,c.y,-c.s),s.setXYZ(r,d.r,d.g,d.b),l.setXYZ(r,c.size*(n?3.2-m*2.2:1),m*(n?.36:.88),n?0:Math.min(.95,Math.abs(c.vy)*.19)),r++}if(r)for(const c of[o,s,l])c.needsUpdate=!0;this.geo.setDrawRange(0,r)}}class us{constructor(e){this.count=260;const t=new Be;this.points=new lt(new Float32Array(this.count*36),3),this.points.setUsage(ho),t.setAttribute("position",this.points),this.params=new lt(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new Oe(t,new X({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,transparent:!0,side:qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:o,s,yaw:l,road:r}=e,c=Math.cos(l),d=Math.sin(l),f=r.id===0||r.id===2||r.id===4||e.off>.15,p=C(e.slide+Math.abs(e.v)*.25);if(!f&&p<.38){this.previous=null;return}const u=[];for(const m of[-.89,-.67,.67,.89]){const n=o+c*m-d*1.38,h=s-d*m-c*1.38;u.push([n,r.y(h,n)+.012,-h])}if(this.previous){let m=this.index*12;for(const n of[0,2])for(const[h,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(h?u:this.previous)[a+n];this.params.setXYZ(m,a,h?e.distance:this.previousDistance,t),this.points.setXYZ(m++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=u}}function ms(i){const e=Math.cos(i.yaw),t=Math.sin(i.yaw),o=Math.floor(i.s/48);for(let s=o-1;s<=o+1;s++){const l=i.road.obstacles.get(s);if(l){for(const r of l)if(!(Math.abs(r.s-i.s)>3+r.radius||Math.abs(r.x-i.x)>3+r.radius))for(const c of[1.32,-1.32,0]){const d=i.x+c*t-r.x,f=i.s+c*e-r.s,p=Math.hypot(d,f)||.001,u=.94+r.radius-p;if(u<=0)continue;const m=d/p,n=f/p,h=m*t+n*e,a=m*e-n*t;i.x+=m*u,i.s+=n*u;const v=-(i.u*h+(i.v+i.omega*c)*a);if(v<=0)continue;const g=v*(r.material==="post"?1.02:1.16)/(1+(c*a)**2/i.inertia);i.u+=g*h,i.v+=g*a,i.omega=C(i.omega+g*c*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=C(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=h*i.bump,i.emit({type:"hit",x:r.x,s:r.s,y:i.road.y(r.s,r.x),material:r.material,speed:v,nx:m,ns:n,wheel:null}))}}}}const{abs:Re,sign:te,cos:Yt,sin:St,atan2:Kt,tanh:vs}=Math,gs=[490,300,208,157,122];class xs{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:ne.flatMap(e=>[-gt,gt].map(t=>({a:e,b:t,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const o=this.road,s=Re(this.u),l=t.Space,r=t.KeyA||t.ArrowLeft,c=t.KeyD||t.ArrowRight,d=t.KeyW||t.ArrowUp,f=t.KeyS||t.ArrowDown,p=+!!c-+!!r;f&&!d&&this.u<.18&&(this.reverse=!0),d&&this.u>-.18&&(this.reverse=!1);const u=(this.reverse?d:f)||d&&f,m=(this.reverse?f:d)&&!u;this.braking=u||l?1:0,this.throttle=ke(this.throttle,m?1:0,10,e),this.steer=ke(this.steer,p,p?5.8:9,e),this.angle=this.steer*(.46/(1+.012*s*s)+.047),this.slide=ke(this.slide,l?1:0,l?15:2.95,e);const n=Yt(this.yaw),h=St(this.yaw);let a=0,v=0,g=0,x=0,b=0,M=0,T=0,A=0,j=0;const V=o.height(this.s);this.shift=Math.max(0,this.shift-e);const P=(this.reverse?-3.5:6.1/(1+.032*s))*this.throttle*(1-.82*St(Math.PI*this.shift/.26));for(const[D,k]of this.wheels.entries()){const{a:F,b:I}=k,U=F>0;o.contact(this.s+F*n-I*h,this.x+F*h+I*n,k);const B=C(k.height-V-(F*n-I*h)*o.grade(this.s),-.18,.23),ie=k.initial?(B-k.travel)/e:0;k.travel=B,k.compression=B-this.heave-this.pitch*F+this.roll*I,T+=B*.25,A+=B*te(I)*.25,j+=B*te(F)*.25;const ye=(U?-.5:.5)*this.ax*.51/2.8-te(I)*this.ay*.51/3.08;k.load=this.mass*C((U?2.645:2.26)+ye+C(7*k.compression+ie*.39,-.68,.68),.35,5);const Se=k.mu*k.load/this.mass,Ke=k.steering=Jo(this.angle,F,I),y=Yt(Ke),_=St(Ke),S=this.u-this.omega*I,R=this.v+this.omega*F,q=S*y+R*_,L=R*y-S*_,N=U?0:P*.5,$=(u?U?3.5:2.4:0)+(!U&&l?6:0);k.initial||(k.spin=q,k.initial=!0),k.spin+=N*e*51,k.spin=te(k.spin)*Math.max(0,Re(k.spin)-$*e*51);const J=k.spin-q;k.slip=Kt(L,Math.max(3,Re(q)));const se=U?0:this.slide,Te=-Se*vs(13*k.slip/k.mu)*(1-.86*se),We=J/(e*52),ft=Math.sqrt(Math.max(0,Se**2-Te**2*.91)),fe=C(We,-ft,ft),Qe=te(Te)*Math.min(Re(Te),Math.sqrt(Math.max(0,Se**2-fe**2)));k.spin=C(k.spin-fe*e*51,-53,53),k.spin=q+C(k.spin-q,-(u||se>.1?55:5),5),k.rotation=(k.rotation-e*k.spin/nt)%(2*Math.PI),U||(b+=Re(k.spin)*.5);const Je=fe*y-Qe*_,et=Qe*y+fe*_;a+=Je,v+=et,g+=F*et-I*Je,M+=k.loose*.25;const tt=(o.id===0&&this.reverse&&this.u<.2?.12:1)*(k.depth*(.66+.043*this.speed)+k.depth**2*(1.15+.022*this.speed**2));x+=tt,g+=I*tt*C(this.u,-1,1)-F*tt*C(this.v,-1,1),k.depth>.45&&(k.lastDepth??k.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=C(k.depth*this.speed*.074),this.pitchRate-=this.bump*.45*te(F),this.rollRate-=this.bump*.65*te(I),this.emit({type:"hit",x:k.x,s:k.s,y:k.height,material:k.material,speed:this.speed*.53,nx:n*te(I),ns:-h*te(I),wheel:D}),this.hitCooldown=.22),k.lastDepth=k.depth,k.spray-=e,k.spray<=0&&this.speed>2&&(k.depth>.04||Re(L)>1||l||o.id===0||o.id===2)&&(this.emit({type:"spray",material:k.material,x:k.x,s:k.s,y:k.height,speed:this.speed,nx:n*te(I)-h*te(this.u),ns:-h*te(I)-n*te(this.u),wheel:D,depth:k.depth,slip:Re(L)}),k.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=M;const Z=o.grade(this.s),O=.19+.0012*s**2+.33*(1-this.throttle)*C(s/4)+x;this.ax=a-9.81*Z*n*C(s)-te(this.u)*Math.min(s/e,O),this.ay=v+9.81*Z*h*C(s),this.omega+=e*(g/this.inertia-.31*this.omega),this.assist&&!l&&(this.omega+=e*this.assist*(2.5*Kt(this.v,Math.max(s,3))*te(this.u)-.57*this.omega)),this.omega=C(this.omega,-4,4),this.u+=(a+this.omega*this.v-9.81*Z*n*C(s))*e,this.u=C(te(this.u)*Math.max(0,Re(this.u)-e*O),-50,50),this.reverse&&m&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+x/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(h*this.u+n*this.v)*e,this.s+=(n*this.u-h*this.v)*e,this.distance+=this.speed*e,this.bump=ke(this.bump,0,6,e),ms(this),this.rollRate+=e*(63*(C(.008*this.ay-A*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(C(.005*this.ax+j*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(T-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const w=gs[this.gear-1]*b;if(!this.shift&&!this.reverse){const D=this.gear+(w>5650&&this.gear<5?1:w<2190&&this.gear>1?-1:0);D!==this.gear&&(this.gear=D,this.shift=.26)}this.rpm=ke(this.rpm,C(w+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:o}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:o.x(e),yaw:Math.atan(o.slope(e))})}}function bs(){const i=[],e=[],t=[];for(let s=0;s<2;s++){const l=i.length/3;for(let r=0;r<=4;r++){const c=r/4;for(let d=0;d<=4;d++){const f=d/4,p=(f-.5)*(s?.91:1),u=.13*Math.sin(Math.PI*c)*Math.sin((f*1.8+s*.5)*Math.PI);if(i.push(s?u:p,c*(s?.88:.97)-.5,s?-p:u),e.push(s?1-f:f,c),d===4||r===4)continue;const m=l+r*5+d;t.push(m,m+1,m+5,m+1,m+6,m+5)}}}const o=new Be;return o.setAttribute("position",new He(i,3)),o.setAttribute("uv",new He(e,2)),o.setIndex(t),o}const ys=`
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
`;function ws(i,e,t,o){const s=ve(53271+i*173+o*127+e.id*378),l=e.id;if(!(l===3&&o<0))for(let r=0;r<(l===3?2:4);r++){const c=i+5+r*11+s()*5,d=1.48+s()*3.6;if(o>0&&i/48%7===2&&Math.abs(c-i-24)<10)continue;const f=3+Math.floor(s()*5);for(let p=0;p<f;p++){const u=c+(s()-.5)*5,m=e.x(u)+o*(e.width+d+s()*1.55),n=e.y(u,m),h=.23+s()**2*.94;l===0?p%3===0?t.broken.add(m,n-.22,-u,1.6,h*.93,1.6,7431507,s()*6,0,(s()-.5)*.58):t.tree.add(m,n+h*.37,-u,h*.66,h,1,12045285,s()<.5?0:Math.PI):l===4?t.canopy.add(m,n+h*.39,-u,h*1.16,h,1,new Me(.25+s()*.49,1,.74),s()<.5?0:Math.PI):l===1?p%2===0&&t.broken.add(m,n-.11,-u,h,h*1.2,h,2103606,s()*6,0,(s()-.5)*1.43):t.foliage.add(m,n+h*.32,-u,h*1.66,h,1,s()>.5?12559481:16310961,s()<.5?0:Math.PI)}}}const At=2;class Ms{constructor(e){this.u=e,e.reflectionMap={value:null},e.reflectionVP={value:new ct},e.reflectionOn={value:0},this.camera=new vt,this.camera.layers.set(At),this.normal=new G,this.anchor=new G,this.direction=new G,this.last=-1/0}draw(e,t,o,s,l){const r=this.u,c=r.quality.value,{road:d,s:f}=s;if(r.reflectionOn.value=0,c<2||d.id===3){this.target&&(this.target.dispose(),this.target=null,r.reflectionMap.value=null);return}const p=c===3?512:320,u=Math.round(p/lo.clamp(o.aspect,.62,2.3)),m=r.clockT.value;if(!this.target)this.target=new ze(p,u,{colorSpace:wt}),r.reflectionMap.value=this.target.texture;else if(this.target.width===p&&this.target.height===u&&this.region===d.id&&this.time===r.tod.value&&this.beams===r.beams.value&&l>0&&m>=this.last&&m-this.last<(c===3?.032:.059)&&this.cameraPosition.distanceToSquared(o.position)<1){r.reflectionOn.value=1;return}this.target.setSize(p,u);const n=d.bank(f),h=this.normal.set(-n,1,d.grade(f)-n*d.slope(f)).normalize(),a=this.anchor.set(d.x(f),d.height(f),-f),v=this.camera;v.position.copy(o.position).sub(a).reflect(h).add(a),v.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(h),o.getWorldDirection(this.direction).reflect(h),v.lookAt(this.direction.add(v.position)),v.fov=Math.min(o.fov+14,125),v.aspect=o.aspect,v.near=.14,v.far=510,v.updateProjectionMatrix(),v.updateMatrixWorld();const g=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t.scene,v)}finally{e.setRenderTarget(g)}r.reflectionVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),r.reflectionOn.value=1,this.last=m,this.region=d.id,this.time=r.tod.value,this.beams=r.beams.value,this.cameraPosition??=new G,this.cameraPosition.copy(o.position)}}class ks{constructor(e,t){this.u=e,this.camera=new Ro(-48,48,48,-48,.5,280),this.camera.layers.set(1),this.solid=new mt({side:qe,colorWrite:!1}),this.leaves=new Map;for(const[,o]of[t.tree,t.canopy,t.crown,t.broadleaf].filter(Boolean))this.leaves.set(o,new X({uniforms:o.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{SUN_DEPTH:1},side:qe,colorWrite:!1}));this.center=new G,this.anchor=new G,this.dir=new G,this.valid=!1}draw(e,t){const{u:o,camera:s}=this,l=o.quality.value;if(l<2||o.tod.value===2){o.sunPixel.value=0,this.valid=!1,l<2&&this.target&&(this.target.dispose(),this.target=null,o.sunDepth.value=null);return}const r=l===3?1536:1024;if(this.center.copy(o.eye.value),this.center.x+=o.facing.value.x*16,this.center.z+=o.facing.value.y*16,this.valid&&this.anchor.distanceToSquared(this.center)<144&&this.dir.equals(o.sun.value)&&this.target.width===r)return;if(!this.target||this.target.width!==r){this.target?.dispose();const p=new co(r,r);p.compareFunction=Co,p.minFilter=p.magFilter=yt,this.target=new ze(r,r,{depthTexture:p,format:no})}this.dir.copy(o.sun.value),this.anchor.copy(this.center),s.position.copy(this.center).addScaledVector(this.dir,145),s.lookAt(this.center),s.updateProjectionMatrix(),s.updateMatrixWorld();const c=o.sunView.value;c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);for(const p of[12,13]){const u=c.elements[p]*r*.5;s.projectionMatrix.elements[p]+=(Math.round(u)-u)*2/r}c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const d=[];let f=!0;e.setRenderTarget(this.target);try{for(const p of t.parts.values())for(const u of p.children){if(!u.layers.test(s.layers))continue;const m=this.leaves.get(u.material);if(m){const n=m.uniforms;f&&=!!(n.atlas||n.plants).value.image?.width}d.push([u,u.material]),u.material=m||this.solid}e.render(t.scene,s)}finally{for(const[p,u]of d)p.material=u;e.setRenderTarget(null)}o.sunDepth.value=this.target.depthTexture,o.sunPixel.value=1/r,this.valid=f}}const _s=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,zs=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,Ss=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,Ts=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Ps=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,Ds=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,Rs=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,Cs=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,As=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,js=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,qs=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,Ls=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,Us=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,Is=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,Fs=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,Ns=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,Vs=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,Es=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,Gs=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,Bs=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Os=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,Ws=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,$s=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,Hs=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,Xs=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,Zs=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Ys=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,Ks=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,Qs=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,Js=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,ei=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,ti=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,oi="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",si=Object.assign({"./art/0.webp":_s,"./art/1.webp":zs,"./art/2.webp":Ss,"./art/3.webp":Ts,"./art/4.webp":Ps,"./art/asphalt_02-Diffuse.webp":Ds,"./art/asphalt_02-arm.webp":Rs,"./art/asphalt_02-nor_gl.webp":Cs,"./art/brown_mud_03-Diffuse.webp":As,"./art/brown_mud_03-arm.webp":js,"./art/brown_mud_03-nor_gl.webp":qs,"./art/canopy.webp":Ls,"./art/clean_asphalt-Diffuse.webp":Us,"./art/clean_asphalt-arm.webp":Is,"./art/clean_asphalt-nor_gl.webp":Fs,"./art/forest_floor-Diffuse.webp":Ns,"./art/forest_floor-arm.webp":Vs,"./art/forest_floor-nor_gl.webp":Es,"./art/grass.webp":Gs,"./art/house.webp":Bs,"./art/jungle.webp":Os,"./art/leather_red_02-nor_gl.webp":Ws,"./art/pine_bark-Diffuse.webp":$s,"./art/pine_bark-arm.webp":Hs,"./art/pine_bark-nor_gl.webp":Xs,"./art/routes.webp":Zs,"./art/snow_02-Diffuse.webp":Ys,"./art/snow_02-arm.webp":Ks,"./art/snow_02-nor_gl.webp":Qs,"./art/snow_floor-Diffuse.webp":Js,"./art/snow_floor-arm.webp":ei,"./art/snow_floor-nor_gl.webp":ti}),Fe=i=>si["./art/"+i+".webp"],ii=new $e;function Ne(i,e=!1){const t=ii.load(Fe(i));return t.colorSpace=e?wt:Ao,t.wrapS=t.wrapT=Lt,t.anisotropy=8,t}function Qt(i){return[Ne(i+"-Diffuse",!0),Ne(i+"-nor_gl"),Ne(i+"-arm")]}class ai{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const l of new Set(this.maps))l.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],o=Qt(t),s=e===0?Qt("snow_02"):o;this.maps=[...o,...s],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((l,r)=>this.u[l].value=this.maps[r])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function ni(i){const e=new $e().load(Fe("house"));e.anisotropy=4;const t=new X({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:qe,blending:po,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:Q+`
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
    }`}),o=new X({uniforms:i,transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0,vertexShader:t.vertexShader,fragmentShader:Q+`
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
      }`}),s=new X({uniforms:{...i,atlas:{value:e}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:Q+`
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
    }`});return{hut:[new je,s],fire:[new me,t],smoke:[new me,o],hay:[new jo(.5,.8,4,10),s],wheel:[new Ie(.435,.065,5,20),s]}}function ri(i,e,t,o,s){for(let l=0;l<11;l++){const r=i+o()*48,c=e.x(r)+s*(8+o()*18),d=2.8+o()**2*8.5,f=e.y(r,c);t.fire.add(c,f+d*.39,-r,5+o()*9,d,1,16777215),l%3===0&&t.smoke.add(c,f+d*1.45,-r,9+d*1.37,d*2.66,1,16777215),t.glow.add(c,f+d*.36,-r,16,11,1,11675395)}}function li(i,e,t,o,s,l){for(let r=-5;r<=5;r++){const c=r*1.6;if(s.box.add(i,e+.34,t+c,.145,1.48,.142,6832937,0,.24*(l()-.5),.2*(l()-.5)),!(r===5||r===0))for(const d of[.34,.74])s.box.add(i-o*.05,e+d,t+c+.8,.104,.116,1.71,9858370,0,.1*(l()-.5))}}function ci(i,e,t,o){for(let s=0;s<5;s++)o.box.add(i,e+s*.18,t,1.32,.16,1.32,7226915);for(const s of[-1,1])o.box.add(i,e+1.24,t+s*.54,.117,2.4,.117,7359275),o.hut.add(i+s*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-s*.51);o.box.add(i,e+1.52,t,.23,.22,1.58,11635292),o.box.add(i,e+1.14,t,.03,.77,.03,2429960)}function hi(i,e,t,o){o.box.add(i,e+.58,t,1.38,.22,2.5,8868658);for(const s of[-1,1]){for(let l=0;l<3;l++)o.box.add(i+s*(.66+l*.05),e+.77+l*.16,t,.09,.13,2.41,10710850);o.box.add(i+.38*s,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const l of[-.85,.85]){o.wheel.add(i+s*.85,e+.43,t+l,1,1,1,65280,1.57);for(let r=0;r<5;r++)o.box.add(i+s*.85,e+.43,t+l,.063,.87,.04,7952194,0,r*.63)}}}function di(i,e,t,o,s,l,r){const c=(f,p)=>{const u=e.x(p)+f*s;return[u,e.y(p,u),-p]},d=Math.abs(i/48+(s===1?0:3))%6;if(d<3){const f=i+19+o()*6,[p,u,m]=c(13,f),n=-Math.atan(e.slope(f)),h=6.9,a=7.2+d*.85;r(p,f,3.65,"wood");const[v,g,x]=c(6.35,f+4);t.trunk.add(v,g+1.16,x,.14,2.47,.14,5849640),t.box.add(v,g+2.4,x,.23,.41,.23,16760425),t.glow.add(v,g+2.4,x,5,5,1,16754517);for(let P=-6;P<=6;P++)r(e.x(f+P)+s*6.6,f+P,.1,"wood");t.hut.add(p,u+1.32,m,h,3.35,a,0,n),t.hut.add(p,u-.04,m,h+.14,.77,a+.14,65280,n);for(let P=0;P<11;P++)t.hut.add(p,u+3+P*.2,m,h*(1-P/11),.227,a,65280,n);for(const P of[-1,1])t.hut.add(p+P*1.91*Math.cos(n),u+3.99,m-P*1.91*Math.sin(n),4.67,.192,a+.94,16711680,n,0,-P*.555);t.box.add(p+1.2,u+5.1,m+.8,.66,1.76,.66,8938835),t.box.add(p+1.2,u+6,m+.8,.76,.16,.76,5848626);const b=Math.abs(Math.floor(i/48)+ +(s<0))%3,M=(P,Z,O,w,D,k,F,I=0,U=0)=>{t.box.add(p-s*P*Math.cos(n)+O*Math.sin(n),u+Z,m+s*P*Math.sin(n)+O*Math.cos(n),w,D,k,F,n,I,U*s)};for(const P of[-1,1])M(3.49,1.62,P*(a*.5-.16),.19,2.89,.24,6439207),M(3.86,2.89,P*(a*.5+.18),.19,.34,.2,5715237);if(M(3.91,2.81,0,.15,.18,a+.95,9527350),b===0){M(4.16,.27,0,1.55,.42,2.32,6963753),M(4.99,.11,0,.32,.23,2.31,9790527),M(4.14,2.41,0,1.97,.14,2.85,5781280,0,.2),M(3.47,1.36,0,.13,2.13,1.16,3811095);for(const P of[-1,1])M(4.69,1.39,P*.98,.105,2.05,.105,11895115),M(4.21,1.04,P*.98,1.37,.103,.14,10843977)}else if(b===1){M(1.3,.96,a*.5+1.13,3.95,2.84,2.36,6899506),M(1.26,2.63,a*.5+1.05,4.67,.19,3.14,4270618,0,.19);for(let P=0;P<7;P++)M(3.31,1.27,a*.5+.23+P*.31,.08,2.26,.24,P%2?8804665:9987908)}else{for(let P=-2;P<=2;P++)M(3.65,2.91,P*1.73,.89,.16,.16,6896929);M(3.66,.57,0,.46,.33,a+.35,9329203)}l.push([p,f,6,9]);const[T,A,j]=c(6.6,f);li(T,A,j,s,{box:{add:(P,Z,O,...w)=>t.box.add(P+e.x(-O)-e.x(f),Z+e.height(-O)-e.height(f),O,...w)}},o),ci(...c(8.7,f-7.5),t),hi(...c(7.7,f+10),t)}for(let f=0;f<4;f++){const p=i+o()*48,[u,m,n]=c(20+o()*16,p);t.hay.add(u,m+.74,n,3.55,1.87,3.4,255),t.box.add(u,m+2.33,n,.081,1.33,.081,5718823),l.push([u,p,3,4])}}function fi(i,e,t){const o=s=>new G(e.x(s)-e.width-.31,e.height(s)-e.bank(s)*e.width+.67,-s);for(let s=i;s<i+48;s+=3){const l=o(s),r=o(s+3),c=r.clone().sub(l);t.box.add(l.x,l.y-.32,l.z,.116,.92,.116,8222583);for(const d of[0,.13])t.box.add(l.x+c.x*.5,l.y+c.y*.5+d,l.z-1.5,.093,.13,c.length()+.045,11183260,-Math.atan(c.x/3),Math.atan(c.y/3))}}function pi(i,e,t,o,s){const l=i+24,r=e.x(l)+e.width+6,c=e.y(l,r),d=-l,f=e.id===3,p=e.id===1,u=Math.abs(Math.floor(i/336))%3,m=f?6.8:4.7;o(r,l,m*.49,f?"rock":"wood"),s.push([r,l,4,m]);const n=f?[15718062,14595728,15789017][u]:p?4535855:[9069883,6571051,7880756][u];if(f){t.box.add(r-m*.5-.77,c+.21,d,1.84,.19,6.63,14929849);for(let h=-3;h<=3;h++)t.box.add(r-m*.5-1.6,c+.79,d+h,.048,1.06,.048,4209463);if(t.box.add(r-m*.5-1.6,c+1.31,d,.07,.066,6.1,4405553),u!==2){t.box.add(r+.42,c+4.62,d+.56,m-.94,2.84,4.67,n),t.box.add(r+.42,c+6.03,d+.56,m-.19,.24,5.25,16777215);for(const h of[-.52,1.56])t.box.add(r-m*.5+.84,c+4.62,d+h,.18,1.75,1.91,4543587)}}else{const h=r-m*.5;t.box.add(h-.78,c+.28,d,1.75,.19,6.65,6374963);for(const a of[-1,0,1])t.box.add(h-1.47,c+1.47,d+2.94*a,.14,2.52,.14,n),e.id===4&&t.trunk.add(h-1.47,c-.28,d+2.94*a,.36,1.13,.36,4470058);t.box.add(h-.87,c+2.73,d,2.04,.14,6.8,e.id===0?14872058:5455402,0,0,.15),u!==1&&t.box.add(r+.62,c+4.21,d+1.56,.46,2.09,.51,7031096)}if(t.box.add(r,c+.83,d,m,4.6,6.2,n),t.box.add(r,c+3.18,d,m+1,.29,7,f?15590875:4470057),!f)for(const h of[-1,1])t.box.add(r+h*1.35,c+3.79,d,3.14,.16,7.2,p?2367522:6444358,0,0,-h*.42),e.id===0&&t.box.add(r+h*1.35,c+3.95,d,3.22,.16,7.3,14805749,0,0,-h*.42);for(let h=-1;h<=1;h++)t.box.add(r-m/2-.05,c+1.85,d+h*1.82,.13,1.27,1.54,2432794),t.box.add(r-m/2-.13,c+1.85,d+h*1.82,.05,1.09,1.35,p?1381143:16761975),t.box.add(r-m/2-.18,c+1.85,d+h*1.82,.09,1.14,.07,3286046)}function ui(i,e,t){const o=[],s=[],l=[],r=[],c=i.width,d=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(n=>c+n-.94),f=[...d.map(n=>-n).reverse(),...Array.from({length:25},(n,h)=>c*(h/12-1)),...d],p=f.length;for(let n=0;n<=t;n++){const h=e+n;for(const a of f){const v=i.x(h)+a,g=o.length/3;o.push(v,i.y(h,v),-h),s.push(a,h),l.push(i.water(h,a),i.ice(h,a),i.defect(h,a)),n&&a!==f[0]&&r.push(g-p-1,g-p,g,g-p-1,g,g-1)}}const u=new Be;u.setAttribute("position",new He(o,3)),u.setAttribute("uv",new He(s,2)),u.setAttribute("surfaceState",new He(l,3)),u.setIndex(r),u.computeVertexNormals();const m=u.attributes.normal;for(const n of[e,e+t])for(const[h,a]of f.entries()){const v=i.x(n)+a,g=i.y(n,v+.5)-i.y(n,v-.5),x=i.y(n+.5,v)-i.y(n-.5,v),b=Math.hypot(g,1,x);m.setXYZ((n-e)*p+h,-g/b,1/b,x/b)}return u}function mi(){const e=new Uint8Array(1048576),t=ve(214748),o=new Float32Array(512*512),s=(d,f)=>(d&511)+((f&511)<<9),l=d=>d*d*(3-2*d);for(const[d,f]of[[32,.3],[16,.24],[8,.17],[4,.15],[2,.09],[1,.05]]){const p=512/d,u=Float32Array.from({length:p*p},()=>t()*2-1),m=(n,h)=>u[n%p+h%p*p];for(let n=0;n<512;n++)for(let h=0;h<512;h++){const a=Math.floor(h/d),v=Math.floor(n/d),g=l(h%d/d),x=l(n%d/d),b=m(a,v)*(1-g)+m(a+1,v)*g,M=m(a,v+1)*(1-g)+m(a+1,v+1)*g;o[s(h,n)]+=f*(b*(1-x)+M*x)}}const r=d=>Math.max(0,Math.min(255,Math.round(128+d*127)));for(let d=0;d<512;d++)for(let f=0;f<512;f++){const p=s(f,d);e[4*p]=r((o[s(f+1,d)]-o[s(f-1,d)])*2.65),e[4*p+1]=r((o[s(f,d+1)]-o[s(f,d-1)])*2.65),e[4*p+2]=r(o[p]*1.5),e[4*p+3]=t()*255}const c=new ao(e,512,512);return c.wrapS=c.wrapT=Lt,c.generateMipmaps=!0,c.minFilter=ro,c.magFilter=yt,c.needsUpdate=!0,c}function vi(i){return new X({uniforms:{...i,grains:{value:mi()}},side:qe,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
    void main(){state=surfaceState;p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Q+`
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
    }`})}function Tt(i){const e=ve(i),t=[],o=new G(0,1,0);function s(d,f,p,u,m=4){const n=f.clone().sub(d),h=d.clone().lerp(f,.5),a=new Ge(u,p,n.length(),m,1,!0);a.applyQuaternion(new uo().setFromUnitVectors(o,n.normalize())),a.translate(h.x,h.y,h.z),t.push(a)}let l=new G,r=.023;for(let d=0;d<10;d++){const f=l.clone().add(new G((e()-.5)*.009,.1,(e()-.5)*.01)),p=.014-.00125*d;s(l,f,r,p,10),r=p;for(let u=0;u<(d<2?1:4);u++){const m=l.clone().lerp(f,e()),n=e()*Math.PI*2,h=(.025+e()*.097)*(d<3?.38:1),a=new G(Math.cos(n),e()*.77-.38,Math.sin(n)).multiplyScalar(h),v=m.clone().add(a);if(s(m,v,.0036,85e-5),h>.065){const g=m.clone().lerp(v,.58);a.applyAxisAngle(o,.68).multiplyScalar(.48),a.y+=.011,s(g,g.clone().add(a),.0015,3e-4)}}l=f}const c=go(t);return t.forEach(d=>d.dispose()),c}const Jt=new ct,eo=new uo,gi=new G,xi=new G;class bi{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,o,s,l,r,c,d=0,f=0,p=0){eo.setFromEuler(new Lo(f,d,p,"YXZ")),Jt.compose(xi.set(e,t,o),eo,gi.set(s,l,r)),this.items.push([Jt.clone(),new Me(c).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new mo(this.geo,this.mat,this.items.length);return this.items.forEach(([t,o],s)=>{e.setMatrixAt(s,t),e.setColorAt(s,o)}),e}}function yi(i){const e=new $e().load(Fe(4)),t=new X({uniforms:i,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:Q+`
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
    }`,s=new X({uniforms:{...i,wood:{value:Ne("pine_bark-Diffuse",!0)},bump:{value:Ne("pine_bark-nor_gl")},arm:{value:Ne("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=vec2(uv.x,p.y*.79);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:Q+`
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
    }`}),l=new X({uniforms:i,vertexShader:`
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
      }`,fragmentShader:Q+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*(1.+3.*pow(abs(dot(facing,normalize(p.xz-eye.xz))),12.))+.16),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),r=new X({uniforms:{...i,plants:{value:new $e().load(Fe("canopy"))}},vertexShader:o,fragmentShader:Q+`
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
    }`}),c=new X({uniforms:{...i,atlas:{value:e}},vertexShader:o,fragmentShader:Q+`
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
    }`}),d=new X({uniforms:{...i,atlas:{value:new $e().load(Fe("grass"))}},vertexShader:o,fragmentShader:Q+`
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
    }`}),f=new X({transparent:!0,blending:po,depthWrite:!1,uniforms:i,vertexShader:o,fragmentShader:Q+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),p=new je,u=new me,m=new qo(.5,1),n=m.attributes.position;for(let b=0;b<n.count;b++){const M=n.getX(b),T=n.getY(b),A=n.getZ(b),j=1+.14*Math.cos(M*13+A*6)+.085*Math.sin(16*T-A*11);n.setXYZ(b,M*j,T*j,A*j)}const h=m.attributes.normal,a=new G,v=new G;for(let b=0;b<n.count;b++){a.fromBufferAttribute(n,b).normalize();const M=.14*Math.sin(a.x*6.5+a.z*3),T=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*M,8*T,-3*M-5.5*T),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),h.setXYZ(b,a.x,a.y,a.z)}const g=bs(),x=b=>[g,new X({uniforms:b.uniforms,vertexShader:ys,fragmentShader:b.fragmentShader,side:qe})];return{crown:x(c),broadleaf:x(r),branches:[Tt(377),s],snag:[Tt(521),t],broken:[Tt(4534),t],foliage:[u,d],post:[p,l],box:[p,t],tree:[u,c],canopy:[u,r],trunk:[new Ge(.21,.5,1,9),s],rock:[m,t],glow:[u,f]}}function wi(i,e,t){const o=i+21,s=e.x(o)+5.4,l=e.y(o,s),r=-o;t.box.add(s,l+3.1,r,.123,7,.123,4470834),t.box.add(s-.72,l+6.53,r,1.6,.066,.085,4999494,0,0,-.17),t.box.add(s-1.39,l+6.58,r,.59,.15,.23,2366748),t.box.add(s-1.39,l+6.48,r,.47,.06,.2,16763761),t.glow.add(s-1.39,l+6.44,r,6,6,1,16749120),t.glow.add(s-1.39,l+6.45,r,1.35,1,1,16768656)}const we=48;class Mi{constructor(e){this.u=e,this.scene=new vo;const t=Yo(e,Fe("routes"));t.layers.enable(At),this.scene.add(t),this.reflections=new Ms(e),this.silhouettes=new Map,this.maps=new ai(e),this.types={...yi(e),...ni(e)},this.sunDepth=new ks(e,this.types),this.surface=vi(e),this.parts=new Map;const o=document.createElement("canvas");o.width=o.height=768,this.ctx=o.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new It(o),this.shadowFrom=1/0}clear(){this.sunDepth.valid=!1;for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const o of t.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const o=e*we,s=ve(e*37548271+13656+332*t.id),l=new le;l.add(new Oe(ui(t,o,we),this.surface)),l.road=t;const r=[];t.obstacles.set(e,r);const c=(u,m,n,h)=>r.push({x:u,s:m,radius:n,material:h}),d=l.lamps=[];if(t.id===0)for(let u=Math.ceil((o-21)/32);u*32+21<o+we;u++){const m=(u%12+12)%12;m!==4&&m!==9&&m!==10&&d.push(21+u*32)}else t.id!==2&&e%4===0&&d.push(o+21);l.sources=[];for(const u of d){const m=t.x(u)+5.4;c(m,u,.11,"metal"),l.sources.push(new G(m-1.39,t.y(u,m)+6.44,-u))}const f={};for(const[u,m]of Object.entries(this.types))f[u]=new bi(...m);const p=l.shadows=[];for(const u of d)wi(u-21,t,f);if(t.id!==2&&e%7===2&&pi(o,t,f,c,p),t.id===3)for(let u=o;u<o+48;u+=.42)c(t.x(u)-t.width-.31,u,.065,"rail");t.id===3&&fi(o,t,f);for(const u of[-1,1]){const m=ve(o*71+u*233+415);ws(o,t,f,u),t.id===1&&ri(o,t,f,s,u),t.id===2&&di(o,t,f,s,u,p,c);const n=t.profile.count;for(let h=0;h<n;h++){const a=o+s()*we;let v=1.86+s()**1.32*32;if(t.id===3&&u===-1){if(h>1)continue;v=1.25}t.id===2&&v<15&&Math.abs(e+(u===1?0:3))%6<3&&(v+=15),t.id===0&&(v+=1.38+(u<0&&e%11===5?18:0)),u>0&&e%7===2&&t.id!==2&&Math.abs(a-o-24)<10&&v<12&&(v+=12),t.id===4&&e%6===3&&(v+=8);const g=t.x(a)+u*(t.width+v),x=t.profile.height+s()*t.profile.range,b=t.id===1&&h%3===1,M=t.id===3&&u>0&&h%3===1,T=x*(M?.135:b?.34:t.profile.crown)*(.74+s()*.45),A=t.y(a,g)-.22;c(g,a,x*.013,"wood");const j=.64+s()*.36;if(t.id===1&&v<10&&!b){const V=h%2?f.snag:f.broken,P=h%5===0?x*.46:x;V.add(g,A,-a,x,P,x,2235190,s()*6.28,0,(j-.81)*.44),p.push([g,a,P,.8]);continue}if(t.id===0&&v<13&&h%6===2){f.broken.add(g,A,-a,x*1.08,x*.76,x*1.08,14078922,s()*6,0,(j-.78)*.38),p.push([g,a,x*.76,.51]);continue}if(v<12&&t.id!==3&&(f.branches.add(g,A,-a,x*.61,x*(t.id===4?.77:.69),x*.61,4401441,m()*6),f.trunk.add(g,A+x*.157,-a,x*.027,x*.36,x*.027,3680542)),v<17&&(t.id!==1||b)&&(t.id!==3||M)){const V=t.id===4&&h%7!==0,P=V?new Me(j,1,h%2?.01:.12):new Me(j,j*(t.id===2?.55+.45*m():1),b||M?.05:j);(V?f.broadleaf:f.crown).add(g,A+x*.5,-a,T*(.96+.22*m()),x,T,P,m()*Math.PI)}if(t.id===4&&h%7!==0){f.canopy.add(g,A+x*.48,-a,T,x,1,new Me(j,1,h%2?.01:.12),s()<.5?0:Math.PI),p.push([g,a,x,T]);continue}f.tree.add(g,A+x/2,-a,T,x,1,new Me(j,j*(t.id===2?.55+s()*.45:1),b||M?.05:j),s()>.5?0:Math.PI),p.push([g,a,x,T])}for(let h=0;h<(t.id===2?0:t.id===3?15:36);h++){const a=o+s()*we,v=t.x(a)+u*(t.width+1.23+s()**2*9),g=.3+s()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(g>1&&t.id!==0&&c(v,a,.41*g,"rock"),t.id===0){s();continue}f.rock.add(v,t.y(a,v)-.21,-a,g,g*(t.id===4?.68:.91),g*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],s()*3)}if(t.id===4||t.id===0){const h=ve(8371*e+u*5363);for(let a=0;a<(t.id===4?81:17);a++){const v=o+48*h(),g=t.x(v)+u*(t.width+1.13+h()**2*7),x=t.id===4?.63+h()**2*3.8:1.05+h()**2*3.42,b=t.y(v,g)+x*(t.id===4?.36:.41);t.id===4?f.canopy.add(g,b,-v,x*(.54+h()*.33),x,1,new Me(.26+h()*.54,1,a%4?.8:.31),h()<.5?0:Math.PI):f.tree.add(g,b,-v,x*.58,x,1,13359854,h()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const h=ve((e*33+u)*735859),a=t.id===2;for(let v=0;v<(a?114:t.id===1?62:u>0?34:5);v++){const g=o+h()*we,x=a?h()**2*5+.42:t.id===1?.91+h()*6:u>0?h()**2*16+1.4:1.55,b=t.x(g)+u*(t.width+x),M=a?.29+h()*.49:t.id===1?.4+h()*.98:.84+h()*1.85,T=t.y(g,b)+M*(a?.27:.115);f.foliage.add(b,T,-g,M*(a?1.52:1.32),M,1,h()>.5?16772825:13548698,h()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&u===-1))for(let h=0;h<we;h+=12){const a=o+h,v=t.x(a)+u*(t.width+.37),g=t.y(a,v);c(v,a,.056,"post"),f.post.add(v,g+.25,-a,.133,1.32,.133,u===1?16733216:16769925,-Math.atan(t.slope(a)))}}for(const[u,m]of Object.entries(f)){const n=m.mesh();n&&(n.userData.near=["crown","broadleaf","branches"].includes(u),n.layers.enable(At),!n.material.transparent&&u!=="foliage"&&n.layers.enable(1),l.add(n))}this.scene.add(l),this.parts.set(e,l)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const o=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!o?.width)return;const[s,l]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],r=document.createElement("canvas");r.width=94,r.height=188;const c=r.getContext("2d");return c.drawImage(o,s,0,l,o.height,0,0,94,188),c.globalCompositeOperation="source-in",c.fillStyle="#121a28b4",c.fillRect(0,0,94,188),this.silhouettes.set(e,r),r}shadows(e){const{ctx:t,u:o}=this,s=o.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const l=o.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=l||o.quality.value<2?e.s:1/0,o.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const r=-s.x/(s.y+.24),c=s.z/(s.y+.24);for(const d of this.parts.values())for(const[f,p,u,m]of d.shadows){if(Math.abs(p-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(f,p,m*.32,m*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(f,p),t.rotate(Math.atan2(c,r));const n=u*Math.hypot(r,c);if(l&&m>1.5&&u>6){t.rotate(Math.PI*.5),t.drawImage(l,-m*.54,-n,m*1.08,n),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(n*.59,0,n*.41,m*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,n*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,o.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const o=Math.floor(e.s/we),s=[4,6,8,9][t];this.u.rangeLimit.value=[174,257,342,390][t];const l=Math.cos(e.yaw)<-.3?4:s,r=Math.cos(e.yaw)<.3?s:4;for(const m of this.parts.keys())(m<o-r||m>o+l)&&this.remove(m);for(let m=o-r;m<=o+l;m++)this.parts.has(m)||this.generate(m,e.road);for(const[m,n]of this.parts)for(const h of n.children)h.userData.near&&(h.visible=t>=2&&Math.abs((m+.5)*we-e.s)<(t===3?102:83));const c=this.u.street.value;let d=0,f=0;for(let m=o-2;m<=o+2;m++)for(const n of this.parts.get(m).sources){const h=n.z+e.s;Math.abs(h)>66||d>=c.length||(c[d++].copy(n),f+=Math.exp(-.019*(h*h+(n.x-e.x)**2)))}for(;d<c.length;)c[d++].set(0,-1e3,0);this.u.lampWarmth.value=f,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const p=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),u=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(u*768+p)*4]/255}}function ki(i){const e=ve(132),t=new Be;t.setAttribute("position",new lt(Float32Array.from({length:3*4500},e),3));const o=new X({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:Q+`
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
    }`}),s=new fo(t,o);return s.frustumCulled=!1,s.renderOrder=10,s}class _i{constructor(e){const t=this.scene=new vo;this.camera=new vt(61,1,.018,10),this.rear=new vt(38,3,.1,520),this.target=new ze(480,160),this.sides=[new ze(240,135),new ze(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const o=this.light=new Uo(16772575,5461088,1.8),s=this.rim=new Io(16761497,2);t.add(o,s,s.target),s.target.position.set(.15,.92,-.61),Object.assign(s.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.002,s.shadow.bias=-24e-5;const l=(y,_=null,S=1973790)=>new Ot({color:y,map:_,specular:S,shininess:24}),r=(y,_=null)=>new mt({color:y,map:_}),c=Ne("leather_red_02-nor_gl");c.repeat.set(3,1.2);const d=new Bt({map:Ht(),normalMap:c,normalScale:new Xe(.58,.58),roughness:.67}),f=l(2369066),p=l(526602),u=new Bt({color:14342351,metalness:.54,roughness:.23});d.bumpMap=d.map,d.bumpScale=48e-5;const m=new Fo({map:Ht(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),n=new Ot({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),h=(y,_,S,R,q,L=t)=>{const N=new Oe(y,_);return N.position.set(S,R,q),L.add(N),N},a=(y,_,S,R,q,L,N,$=0,J)=>h($?new ht(R,q,L,2,$):new je(R,q,L),N,y,_,S,J),v=(y,_,S,R,q)=>{const L=new G(...y),N=new G(..._),$=L.clone().lerp(N,.5),J=h(new Ge(S,S,L.distanceTo(N),10),R,...$.toArray(),q);return J.quaternion.setFromUnitVectors(new G(0,1,0),N.sub(L).normalize()),J};function g(y,_,S,R,q,L){const N=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let $=1;$<N.length;$++){const J=([se,Te])=>[y+R*se,_+R*Te,S];v(J(N[$-1]),J(N[$]),.072*R,q,L)}v([y-R,_-.44*R,S],[y+R,_-.44*R,S],.066*R,q,L),h(new pt(.293*R,32),l(15970131),y+R*.265,_+R*.386,S-5e-4,L)}const x=this.bonnet=new X({uniforms:{...e,forwardScene:{value:null},viewScale:{value:new Xe}},vertexShader:`
      varying vec3 p,hoodNormal;
      void main(){hoodNormal=normal;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Q+`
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
      }`}),b=new me(2,1,84,32).rotateX(-Math.PI/2),M=b.attributes.position;for(let y=0;y<M.count;y++){const _=M.getZ(y)+.5,S=M.getX(y),R=S*(.83+.14*_),q=-2.435+1.63*_+.25*S**6*(1-_),L=.782+_*.092-.049*S**2-.107*S**10,N=.014*Math.exp(-Math.abs(Math.abs(R)-.57-.071*q)*38);M.setXYZ(y,R,L+N,q)}b.computeVertexNormals(),h(b,x,.33,0,0),g(.33,.831,-2.36,.033,u),a(.33,.796,-2.36,.042,.022,.04,u);const T=-.57,A=1.095,j=(T+A)/2,V=A-T,P=(y,_,S,R,q,L=0,N=.055)=>a(j,y,_,V-2*N,S,R,q,L);P(.777,-.825,.328,.476,d,.056,.019),P(.793,-.583,.106,.067,m,.008),P(.849,-.581,.012,.074,f),P(.733,-.58,.013,.072,p),P(.668,-.593,.132,.066,d,.022);const Z=l(8486e3);P(.849,-.542,.003,.005,Z,.001),P(.734,-.543,.002,.004,Z,.001),a(.68,.788,-.542,.112,.026,.014,f,.005);for(const[y,_]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){a(y,.88,-.586,_+.017,.094,.035,f,.012),a(y,.88,-.565,_,.076,.013,p,.006);for(let S=-3;S<=3;S++)a(y,.88+S*.0094,-.557,_-.005,.004,.009,f,.001);for(let S=-2;S<=2;S++)a(y+_*.16*S,.88,-.556,.003,.073,.006,f);a(y,.88,-.548,.024,.009,.012,f,.002),a(y,.882,-.541,.019,.002,.002,Z),a(y,.922,-.565,_-.003,.002,.012,Z),a(y,.845,-.542,_*.45,.008,.009,p,.003),a(y,.845,-.536,.013,.004,.003,Z,.001)}for(let y=-2;y<=2;y++){a(.311+y*.042,.793,-.543,.033,.059,.022,y===0?l(9774613):f,.006);const _=Ze(64,64,R=>{R.fillStyle="#fff",R.font="42px Arial",R.textAlign="center",R.fillText(["▤","↟","△","▱","▥"][y+2],32,48)}),S=r(14667707,_);S.transparent=!0,h(new me(.021,.022),S,.311+y*.042,.793,-.531)}const O=-.066;a(O,.935,-.669,.456,.247,.242,d,.093),a(O,.94,-.577,.412,.192,.088,p,.044),this.trip=Qo(),h(new me(.059,.01475),r(16777215,this.trip.map),O,.927,-.5269),this.dials=[],this.needles=[];for(const[y,_,S]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const R=O+_,q=y===0?.957:.943,L=-.528,N=r(16777215,Ko(y));this.dials.push(N),h(new pt(S,64),N,R,q,L),h(new Ie(S+.001,.0017,8,64),l(6643541),R,q,L);const $=h(new Ut(S,36,9,0,Math.PI*2,0,Math.PI*.5),n,R,q,L+.005);if($.rotation.x=Math.PI*.5,$.scale.y=.052,y===2)continue;const J=new le;t.add(J),J.position.set(R,q,L+.002),this.needles.push(J);const se=new Wt;se.moveTo(-.00155,-S*.17),se.lineTo(.00155,-S*.17),se.lineTo(6e-4,S*.905),se.lineTo(-6e-4,S*.905),se.closePath(),h(new No(se),r(16751140),0,0,0,J),h(new Ie(.0076,95e-5,6,24),u,R,q,L+.0031),h(new pt(.008,24),f,R,q,L+.003)}for(let y=-7;y<=7;y++)a(O+.021*y,.874,-.529,.018,.012,.009,f,.001);for(const y of[-1,1]){const _=O+y*.172;a(_,.88,-.522,.015,.015,.034,p,.006),a(_,.88,-.504,.013,.013,.003,u,.001)}a(O-.157,.856,-.44,.138,.018,.022,f,.006).rotation.z=.15,a(O-.226,.846,-.44,.052,.025,.027,p,.008);const w=new le;t.add(w),w.position.set(O*.84,.912,-.419),w.rotation.x=-.358;const D=this.wheel=new le;w.add(D);const k=new Ie(.179,.017,20,144),F=k.attributes.position;for(let y=0;y<F.count;y++){const _=F.getX(y),S=F.getY(y),R=Math.hypot(_,S),q=Math.atan2(S,Math.abs(_)),L=Math.exp(-((q-.33)**2)/.038),N=Math.exp(-((q-.66)**2)/76e-5),$=(R-.179)*(.28*L-.07*N);F.setXYZ(y,_*(1+$/R),S*(1+$/R),F.getZ(y)*(1+.16*L-.11*N))}k.computeVertexNormals(),h(k,d,0,0,0,D),h(new Ie(.17,.0014,7,112),p,0,0,.014,D);const I=new mo(new je(.0015,.004,.0016),l(10061945),152),U=new Vo;for(let y=0;y<152;y++){const _=y*Math.PI/76;U.position.set(.171*Math.cos(_),.171*Math.sin(_),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(_),Math.abs(Math.cos(_)))-.33)**2)/.038)),U.rotation.z=_+.32,U.updateMatrix(),I.setMatrixAt(y,U.matrix)}D.add(I);for(const y of[-1,1])a(y*.122,-.004,0,.113,.048,.03,d,.013,D).rotation.z=.18*y,a(y*.079,-.102,0,.042,.126,.032,d,.012,D).rotation.z=y*.51;const B=(y,_,S)=>{const R=new ht(.202,.122,.078,6,.036),q=R.attributes.position;for(let L=0;L<q.count;L++){const N=q.getX(L),$=q.getY(L);q.setXYZ(L,N*(1+1.83*$),$-.009*(N/.1)**2,q.getZ(L)-.012*(N/.1)**2)}R.computeVertexNormals(),h(R,y,0,-.025,S,D).scale.set(_,_,.65)};B(d,1.08,.009),B(p,1.02,.013),B(d,.989,.015);for(const y of[-1,1]){const _=a(y*.134,-.001,.015,.053,.025,.008,f,.004,D);_.rotation.z=y*.18;for(let S=-1;S<=1;S++)a(y*.134,-.001+S*.005,.019,.026,.0013,.001,p,0,D).rotation.z=y*.18}g(0,-.001,.041,.023,u,D);const ie=new X({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Q+`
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
        }`});h(new me(1.69,.91),ie,.257,1.212,-.667).rotation.x=.64;for(const y of[-1,1]){const _=y<0?T:A;v([_,.863,-.91],[_*.86,1.63,-.32],.051,d),v([_*1.055,.863,-.91],[_*.92,1.63,-.32],.028,p),a(_,.536,-.25,.134,.772,1.1,d,.024),a(_,.927,-.277,.043,.019,1.16,p,.008),a(_,.915,-.277,.088,.015,1.16,f,.007);const S=new Wt;S.moveTo(-.9,.916),S.lineTo(-.717,1.121),S.lineTo(-.622,.941),S.lineTo(-.622,.916),S.closePath();const R=new Eo(S,{depth:.035,bevelEnabled:!1});R.rotateY(-Math.PI/2),h(R,f,_+.0175,0,0),a(_,.842,-.28,.14,.03,1,m)}const ye=new je(V+.08,.097,.82,32),Se=ye.attributes.position;for(let y=0;y<Se.count;y++){const _=Se.getZ(y);if(_>=0)continue;const S=Se.getX(y),R=Math.min(1,Math.abs(S)/(S<0?.78:.71));Se.setZ(y,_*(1.73-.63*R**3))}ye.computeVertexNormals(),h(ye,d,j,1.546,0),P(.387,-.75,.576,.35,p,.012),P(.14,-.24,.09,1.47,p),a(.31,.603,-.548,.264,.14,.088,p,.012),a(.31,.644,-.497,.214,.032,.016,l(5714201),.003),a(.31,.581,-.494,.178,.017,.023,f,.002);const Ke=(y,_,S,R,q,L)=>{const N=new le;t.add(N),N.position.set(y,_,S),N.rotation.y=L,a(0,0,0,R+.022,q+.023,.042,f,.016,N);const $=(L===0?this.target:this.sides[L>0?0:1]).texture,J=new pt(1,64,Math.PI/64),{position:se,uv:Te}=J.attributes,We=q*.16;for(let fe=0;fe<Te.count;fe++){const Qe=se.getX(fe),Je=se.getY(fe),et=Math.sign(Qe)*(R/2-We)+We*Qe,Mt=Math.sign(Je)*(q/2-We)+We*Je;se.setXY(fe,et,Mt);const tt=et/R+.5;Te.setXY(fe,1-tt,Mt/q+.5)}const ft=r(12175830,$);h(J,ft,0,0,.0215,N)};v([.276,1.522,-.59],[.276,1.397,-.61],.017,p),Ke(.276,1.399,-.61,.236,.065,0);for(const y of[-1,1]){const _=y<0?T:A,S=_+y*.19,R=y<0?-.794:-.704;v([_,.967,-.704],[S,1.008,R-.01],.021,f),Ke(S,1.078,R,.191,.107,y<0?.52:-.64)}t.traverse(y=>{!y.material?.isMeshPhongMaterial&&!y.material?.isMeshStandardMaterial||(y.receiveShadow=!0,y.castShadow=y.geometry.type==="CylinderGeometry"||y.parent===D)})}draw(e,t,o,s,l,r,c,d,f,p,u){const{camera:m,rear:n}=this,h=[300,480,660,864][c];if(this.target.width!==h&&(this.target.setSize(h,h/3),this.nextMirror=0),l.clockT.value>=this.nextMirror){this.nextMirror=l.clockT.value+1/[10,18,30,40][c];const x=s.road.grade(s.s)*Math.cos(s.yaw)+s.pitch;n.aspect=3,n.updateProjectionMatrix(),n.position.copy(o.position),n.rotation.set(-Math.atan(x)-.05,Math.PI-s.yaw,-s.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,n);const b=this.turn===0;for(let M=0;M<2;M++){if(!b&&M!==this.turn%2)continue;const T=M===0?-1:1,A=this.sides[M],j=[144,216,304,432][c];A.setSize(j,j*9/16),n.aspect=16/9,n.updateProjectionMatrix(),n.position.copy(o.position),n.position.x+=T*.94*Math.cos(s.yaw),n.position.z+=T*.94*Math.sin(s.yaw),n.position.y-=.18,n.rotation.set(-Math.atan(x)-.092,Math.PI-s.yaw+T*.31,-s.roll,"YXZ"),e.setRenderTarget(A),e.render(t.scene,n)}this.turn++,e.setRenderTarget(null)}this.lean=ke(this.lean,s.roll*d,5,r),m.position.set(-this.lean*.59,1.23+s.bump*.007*d,s.pitch*.5*d),m.rotation.set(-.136-s.pitch*.29*d,-this.lean*1.35-f,-this.lean*.7,"YXZ"),m.aspect=o.aspect,m.fov=o.fov,m.updateProjectionMatrix(),this.bonnet.uniforms.forwardScene.value=u,this.bonnet.uniforms.viewScale.value.set(m.projectionMatrix.elements[0],m.projectionMatrix.elements[5]),this.wheel.rotation.z=-s.angle*14.2,this.needles[0].rotation.z=2.29-4.58*s.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*s.rpm/7e3,this.trip.update(s,l.beams.value,l.tod.value!==0),this.light.intensity=[2.6,1.6,.48][l.tod.value];const a=s.road.id===1?.6+.27*Math.sin(s.s*.36+l.clockT.value*3.1)+.1*Math.sin(13*l.clockT.value):0,v=l.tod.value!==0?l.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*a-.4*v,.74-.57*a-.39*v),this.light.intensity+=1.4*v+1.13*a;for(const x of this.dials)x.color.set(l.tod.value===2?16755560:l.beams.value?16768434:16777215);this.rim.position.copy(l.sun.value).applyAxisAngle(this.scene.up,s.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=c===3,e.shadowMap.enabled=c===3,this.rim.intensity=[2.8,1.5,.4][l.tod.value]*(1-l.shade.value*.62),this.rim.color.setRGB(...l.sunlight.value.toArray()),e.setRenderTarget(p);const g=e.getClearAlpha();e.setClearAlpha(0),e.render(this.scene,m),e.setClearAlpha(g),e.setRenderTarget(null)}}class zi{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const o=e.createDynamicsCompressor();t.connect(o).connect(e.destination);const s={};function l(u,m,n,h,a="motor"){const v=e.createGain(),g=e.createBiquadFilter();return v.gain.value=0,g.type=m,g.frequency.value=n,g.Q.value=h,u.connect(g).connect(v).connect(s[a]),u.start(),{gain:v.gain,freq:g.frequency,pitch:u.frequency}}this.bus=s;for(const u of["motor","road","wind","environment","impact"]){const m=e.createGain();m.connect(t),this.bus[u]=m}const r=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=l(r,"lowpass",420,.75);const c=e.createOscillator();c.type="triangle",this.low=l(c,"lowpass",180,.5);const d=e.createBuffer(1,e.sampleRate*3,e.sampleRate),f=d.getChannelData(0);for(let u=0;u<f.length;u++)f[u]=Math.random()*2-1;function p(u,m=1,n="environment"){const h=e.createBufferSource();return h.buffer=d,h.loop=!0,h.playbackRate.value=.93+Math.random()*.14,l(h,"bandpass",u,m,n)}this.wind=p(230,1.15,"wind"),this.tires=p(390,.94,"road"),this.skid=p(690,6,"road"),this.env=p(300,.8),this.boost=p(120,.85,"motor"),this.noise=d,this.air=p(3300,1.3)}mix(e){if(this.ctx)for(const[t,o]of Object.entries(this.bus))o.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,o=t.createBufferSource(),s=t.createGain(),l=t.createBiquadFilter();o.buffer=this.noise,l.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,l.Q.value=2,o.connect(l).connect(s).connect(this.bus.impact),s.gain.setValueAtTime(C(e.speed/12),t.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),o.start(),o.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const o=(m,n)=>m.setTargetAtTime(n,this.ctx.currentTime,.051),s=C(e.speed/38),l=e.rpm/60,r=e.throttle,c=e.road,d=Math.max(...e.wheels.map(m=>Math.abs(m.slip||0))),f=C((d-.066)*3.6+e.slide)*C(s*5);o(this.engine.pitch,l*(1+.004*Math.sin(13*t))),o(this.engine.gain,.102+.178*r+.105*s),o(this.engine.freq,115+l*(3+r*4.5)),o(this.low.pitch,l*1.5),o(this.low.gain,.08+.086*r),o(this.boost.freq,l*3.1),o(this.boost.gain,.095*r),o(this.wind.gain,s**1.45*.185),o(this.wind.freq,142+s*155);const p=e.wheels[0].material,u={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[p]??165;o(this.tires.freq,u+s*196+c.rough*135),o(this.tires.gain,(.08+.098*c.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(s)),o(this.skid.gain,f*(c.id===0?.16:.265)),o(this.skid.freq,c.id===0?405:880+Math.sin(19*t)*34),o(this.env.freq,[360,130,670,244,690][c.id]+27*Math.sin(t*.61)),o(this.env.gain,[.062,.31,.043,.125,.105][c.id]*(.72+.24*Math.cos(t*1.47))),o(this.air.freq,c.id===4?3700+450*Math.sin(t*21):2750),o(this.air.gain,c.id===4?.032*Math.max(0,Math.sin(t*12)):c.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const Si={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function Y(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+Si[i]+"</svg>"}const it=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],to={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},Pt=["День","Вечер","Ночь"],Ti=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Омыватель","Shift + V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],z=i=>document.getElementById(i),ue=(i,e,t,o=!1)=>`<button id="${i}" title="${t}" aria-label="${t}" class="tool">${Y(e)}${o?"<span>"+t+"</span>":""}</button>`,Dt=(i,e)=>`<button data-index="${i}">${e}</button>`;function Pi(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${oi}" alt="">Ponyatnenko</div>
        <nav>${ue("help","keyboard","Управление",!0)}${ue("audio","audio","Звук")}${ue("settings","settings","Настройки")}${ue("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${Y("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${Y("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Pt.map((a,v)=>Dt(v,Y(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${Y("right")}</button>${ue("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${it.map(([a],v)=>Dt(v,`<div class="pic" style="background-position:${v%2*100}% ${Math.floor(v/2)*100}%"></div><span>${a}</span><b>${Y("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${ue("pause","pause","Пауза")}${ue("lamp","lights","Фары")}${ue("wipe","wipe","Дворник · V")}${ue("camera","camera","Сменить камеру · C")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${Y("left")}</button><button data-code="KeyD" aria-label="Вправо">${Y("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <section id="photoBar" hidden><button id="leavePhoto">Назад</button><span>Потяните для обзора</span><button id="savePhoto">Сохранить PNG</button></section>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${Y("right")}</button>
      <button id="photo">Фоторежим ${Y("camera")}</button>
      <button id="adjust">Настройки ${Y("settings")}</button>
      <button id="keys">Управление ${Y("keyboard")}</button>
      <button id="again">Начать заново ${Y("refresh")}</button>
      <button id="rescue">Эвакуация ${Y("road")}</button>
      <button id="home">В главное меню ${Y("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${ue("close","close","Закрыть")}</div>
      <section id="controls">
        ${Ti.map(([a,...v])=>"<div>"+a+"<span>"+v.map(g=>"<kbd>"+g+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>Dt(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(to).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:a,playing:v,current:g,route:x,time:b,update:M,...T}=e;try{localStorage.setItem("horizon.options",JSON.stringify(T))}catch{}i.settings(e)},o=(a,v)=>{for(const[g,x]of[...z(a).children].entries())x.setAttribute("aria-pressed",String(g===v))},s=()=>{const[a,v,g,x,b]=it[e.route];z("route").textContent=a,z("place").textContent=v,z("surface").textContent=g;const M=b[e.time];z("temp").innerHTML=Y(e.route===3&&e.time===2?"moon":x)+(M<0?"−":"+")+Math.abs(M)+" °C",z("cover").style.backgroundImage="url("+Fe(e.route===4?"jungle":e.route)+")",z("cover").className=["day","","night"][e.time],z("degrees").value=e.fov+"°",o("routes",e.route),o("times",e.time),o("graphics",e.quality);const T=e.current===e.route;z("start").firstChild.textContent=T?"Продолжить":"Начать поездку",z("reset").hidden=!T,z("audio").innerHTML=Y(e.muted||!e.volume?"muted":"audio")};function l(a){z("modalTitle").textContent=a?"Управление":"Настройки",z("controls").hidden=!a,z("options").hidden=a,z("modal").showModal()}z("modal").onclick=a=>{a.target===z("modal")&&z("modal").close()},z("close").onclick=()=>z("modal").close(),z("help").onclick=()=>l(!0),z("settings").onclick=()=>l(!1);for(const a of["assist","lens"])z(a).selectedIndex=e[a],z(a).onchange=()=>{e[a]=z(a).selectedIndex,t()};for(const a of["volume","fov","shake",...Object.keys(to)])z(a).value=e[a],z(a).oninput=v=>{e[a]=Number(v.target.value),a==="volume"&&(e.muted=!1),t(),s()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const g of z(a).children)g.onclick=()=>{e[v]=Number(g.dataset.index),s(),a==="graphics"&&t()};const r=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,z("volume").value=65),e.playing&&i.volume(e.muted?0:e.volume/100),t(),s(),e.playing&&d(e.muted?"Звук выключен":"Звук включён")};let c;function d(a){z("notice").textContent=a,clearTimeout(c),c=setTimeout(()=>z("notice").textContent="",1650)}async function f(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{d("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=Y(document.fullscreenElement?"collapse":"expand")}),z("full").onclick=f,z("audio").onclick=r;function p(a=!1){z("paused").close(),i.play(e,a||e.current!==e.route),e.playing=!0,e.current=e.route,z("menu").hidden=!0,z("hud").hidden=!1,document.activeElement?.blur()}function u(){e.playing&&(e.playing=!1,i.pause(),s(),z("journey").textContent=it[e.route][0]+"  ·  "+Pt[e.time]+"  ·  "+z("kmh").textContent+" км/ч",z("hud").hidden=!0,z("paused").showModal())}function m(a){e.photo=a,z("photoBar").hidden=!a,a&&z("paused").close(),i.photo(a),a||z("paused").showModal()}z("photo").onclick=()=>m(!0),z("leavePhoto").onclick=()=>m(!1),z("savePhoto").onclick=i.capture,z("resume").onclick=()=>p(),z("adjust").onclick=()=>l(!1),z("keys").onclick=()=>l(!0),z("again").onclick=()=>p(!0),z("rescue").onclick=()=>{i.recover(),p(),d("Машина на дороге")},z("home").onclick=()=>{z("paused").close(),z("menu").hidden=!1},z("paused").oncancel=a=>{a.preventDefault(),p()},z("pause").onclick=u,z("wipe").onclick=a=>i.wipe(a.shiftKey);const n=()=>{const a=i.view();z("camera").classList.toggle("on",a),z("wipe").hidden=a,d(a?"Вид снаружи · потяните для обзора":"Вид из салона")};z("camera").onclick=n;const h=()=>d(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);z("lamp").onclick=h,z("start").onclick=()=>p(),z("reset").onclick=()=>p(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(z("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||z("paused").open)){if(e.photo){a.code==="Escape"&&(a.preventDefault(),m(!1));return}a.code==="KeyF"?f():a.code==="KeyM"?r():e.playing?(a.code==="Escape"?u():a.code==="KeyC"?n():a.code==="KeyV"?(i.wipe(a.shiftKey),a.shiftKey&&d("Омыватель")):a.code==="KeyR"?(i.restart(),d("С начала маршрута")):a.code==="KeyH"?z("hud").hidden=!z("hud").hidden:a.code==="KeyL"?h():a.code==="KeyT"?(e.time=(e.time+1)%3,i.time(e.time),d(Pt[e.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?p():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(e.route=(e.route+(a.code==="ArrowRight"?1:it.length-1))%it.length,s())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),s(),t(),e.update=(a,v)=>{const g=String(Math.round(a.speed*3.6)),x=a.reverse?"R":"D"+a.gear;z("kmh").textContent!==g&&(z("kmh").textContent=g),z("gear").textContent!==x&&(z("gear").textContent=x),z("lamp").classList.toggle("on",!!v)},e}const de=new Go({antialias:!0,powerPreference:"high-performance"});de.shadowMap.type=Bo;document.body.prepend(de.domElement);const W=Xo(),K=new Mi(W),Ft=ki(W);K.weather=Ft;K.scene.add(Ft);const he=new fs(de,W),Nt=new ps(K.scene,W),Vt=new us(K.scene),oe=new vt(61,1,.15,520),be=new _i(W),E=new xs(new xo),Ce=new zi;let xt={},Ue=0,jt=0,ut=0,Ae=1,rt=0,oo=1;const Ye=de.domElement;let at=null,pe=!1,ge,xe=.58,Ve=.28,Ee=6.25;function Rt(){return pe=!pe,he.lens.valid=!1,ge||(ge=new as(K,W)),ge.root.visible=!1,ge.next=0,be.nextMirror=0,be.turn=0,dt(),_e=0,xe=.58,pe}Ye.onwheel=i=>{(ae.playing||ae.photo)&&pe&&(Ee=C(Ee+i.deltaY*.007,4.4,9))};let re=null,_e=0,Et=0;Ye.onpointerdown=i=>{!ae.playing&&!ae.photo||re||(Ye.setPointerCapture(i.pointerId),re={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:xe,elevation:Ve,pan:_e})};Ye.onpointermove=i=>{if(re?.id===i.pointerId&&pe){xe=re.orbit+(i.clientX-re.x)*6/innerWidth,Ve=C(re.elevation+(i.clientY-re.y)*2/innerHeight,.034,1.27);return}re?.id===i.pointerId&&(Et=C(re.pan+(i.clientX-re.x)*1.45/innerWidth,-.69,.67))};function dt(){re=null,Et=0}Ye.onlostpointercapture=dt;function qt(){oe.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;oo=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Ae]/i),[.83,1.15,1.6,2][Ae]),de.setPixelRatio(oo),de.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(ae.playing||ae.photo)&&qt()});function so(i){ge&&(ge.next=0),Zo(W,E.road,i),W.beams.value=+(i!==0),K.shadowFrom=1/0,be.turn=0,be.nextMirror=0}function io(){dt(),_e=0,Vt.reset(),he.reset(),Nt.reset(),E.reset(),Ue=0,ge&&(ge.next=0),ut=0,rt=0,xt={},be.turn=0,be.nextMirror=0,be.lean=0}const ae=Pi({view:Rt,photo(i){i?(at={exterior:pe,orbit:xe,elevation:Ve,distance:Ee},pe||Rt(),qt(),xe=.72,Ve=.21,Ee=5.95):at&&(at.exterior||Rt(),{orbit:xe,elevation:Ve,distance:Ee}=at,at=null,dt(),bt(0))},capture(){bt(0),Ye.toBlob(i=>{if(!i)return;const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Horizon-"+E.road.id+"-"+Math.round(E.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(i=!1){he.wipe(i)},recover(){Vt.reset(),he.lens.valid=!1,E.recover(),Nt.reset(),rt=_e=be.nextMirror=be.lean=0},play(i,e){e&&(K.clear(),E.road=new xo(i.route),io()),(e||i.time!==W.tod.value)&&so(i.time),qt(),Ft.geometry.setDrawRange(0,Math.floor(E.road.profile.particles*[.32,.64,.86,1][Ae])),K.update(E,Ae),Ce.play(),Ce.mix(i),Ce.volume(i.muted?0:i.volume/100),jt=performance.now()},pause(){dt(),xt={},Ce.volume(0)},volume(i){Ce.volume(i)},lights(){return W.beams.value=(W.beams.value+1)%3,W.beams.value},settings(i){E.assist=i.assist,Ae!==i.quality&&(K.shadowFrom=1/0),Ae=W.quality.value=i.quality,Ce.mix(i)},key(i,e){xt[i]=e},time:so,restart:io});function bt(i){const{x:e,s:t,yaw:o,road:s}=E,l=ae.shake/100*(ae.lens===2?1.23:1),r=l*((s.rough+.8*E.off)*C(E.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+E.bump*.024*Math.sin(58*Ue));oe.position.set(e,s.y(t,e)+1.31+r+E.heave*.32*l,-t),rt=ke(rt,E.roll*1.35+.24*Math.atan2(E.v,Math.max(3,Math.abs(E.u))),5,i),_e=ke(_e,Et,re?15:6,i),oe.rotation.set(Math.atan(s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o))-.136+(E.pitch+r*.33)*l,-o-rt*l-_e,E.roll*l+s.bank(t),"YXZ"),oe.fov=ae.fov+C((E.speed-14)/27)*6+C(1.38-oe.aspect)*14,oe.updateProjectionMatrix(),W.eye.value.copy(oe.position),W.facing.value.set(Math.sin(o),-Math.cos(o)),W.grade.value=s.grade(t)*Math.cos(o)+s.bank(t)*Math.sin(o)+E.pitch,W.roll.value=E.roll+s.bank(t),W.clockT.value=Ue,K.update(E,Ae),K.maps.update(i),K.sunDepth.draw(de,K),Vt.update(E,Ue);const c=E.events;for(const d of c)d.type==="hit"&&Ce.impact(d);if(Nt.update(i,c),he.update(i,ae,E,W,c),c.length=0,he.u.outside.value=Number(pe),pe){!ae.photo&&E.speed>1&&!re&&(xe=ke(xe,Math.round(xe/(2*Math.PI))*2*Math.PI,1.6,i)),ge.update(de,K,E,W,Ue,he.u.blade.value);const d=xe-o,f=ge.root.position,p=Ee*Math.cos(Ve),u=f.x+Math.sin(d)*p,m=f.z+Math.cos(d)*p;oe.position.set(u,Math.max(s.y(-m,u)+.38,f.y+.81+Math.sin(Ve)*Ee),m),oe.lookAt(f.x,f.y+.79,f.z),oe.fov=C(40+Math.max(0,1.47-oe.aspect)*47+E.speed*.32,40,100),oe.updateProjectionMatrix()}he.u.pan.value=_e,W.chase.value=Number(pe),K.reflections.draw(de,K,oe,E,i),he.draw(de,K,oe,i),W.reflectionOn.value=0,W.chase.value=0,pe||be.draw(de,K,oe,E,W,i,Ae,l,_e,he.lens.cabin,he.lens.world.texture),he.lens.compose(de,oe),ae.update(E,W.beams.value),i>0&&Ce.update(E,Ue)}function yo(i){if(ae.playing){const e=C((i-jt)/1e3,0,.1);for(jt=i,ut+=e,Ue+=e;ut>=1/120;)E.step(1/120,xt),ut-=1/120;bt(e)}ae.photo&&bt(0),requestAnimationFrame(yo)}requestAnimationFrame(yo);
