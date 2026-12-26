import{B as je,V as N,a as We,b as rt,D as xo,R as bo,c as Et,L as _t,d as Fo,e as Ke,M as lt,f as $e,S as Gt,g as X,h as No,T as Xe,C as Bt,i as zt,F as Ze,G as le,j as Oe,k as Vo,W as Eo,l as wo,m as Go,n as Ne,o as bt,P as xe,p as yo,q as qe,r as Te,s as Bo,t as Oo,u as Wo,v as De,H as eo,U as $o,w as Ut,x as Mo,y as ko,z as wt,A as to,O as Ho,N as Xo,E as _o,I as Zo,Q as zo,J as Yo,K as Ko,X as So,Y as To,Z as Qo,_ as Jo,$ as oo,a0 as es,a1 as so,a2 as vt,a3 as io,a4 as ts,a5 as os,a6 as ss,a7 as is,a8 as as}from"./three-CqZgFdJ2.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();const tt=new N;function ce(i,e,t,s,o,l){const n=2*Math.PI*o/4,c=Math.max(l-2*o,0),d=Math.PI/4;tt.copy(e),tt[s]=0,tt.normalize();const f=.5*n/(n+c),p=1-tt.angleTo(i)/d;return Math.sign(tt[t])===1?p*f:c/(n+c)+f+f*(1-p)}class ct extends je{constructor(e=1,t=1,s=1,o=2,l=.1){const n=o*2+1;if(l=Math.min(e/2,t/2,s/2,l),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:s,segments:o,radius:l},n===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const d=new N,f=new N,p=new N(e,t,s).divideScalar(2).subScalar(l),u=this.attributes.position.array,m=this.attributes.normal.array,r=this.attributes.uv.array,h=u.length/6,a=new N,v=.5/n;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(d.fromArray(u,g),f.copy(d),f.x-=Math.sign(f.x)*v,f.y-=Math.sign(f.y)*v,f.z-=Math.sign(f.z)*v,f.normalize(),u[g+0]=p.x*Math.sign(d.x)+f.x*l,u[g+1]=p.y*Math.sign(d.y)+f.y*l,u[g+2]=p.z*Math.sign(d.z)+f.z*l,m[g+0]=f.x,m[g+1]=f.y,m[g+2]=f.z,Math.floor(g/h)){case 0:a.set(1,0,0),r[x+0]=ce(a,f,"z","y",l,s),r[x+1]=1-ce(a,f,"y","z",l,t);break;case 1:a.set(-1,0,0),r[x+0]=1-ce(a,f,"z","y",l,s),r[x+1]=1-ce(a,f,"y","z",l,t);break;case 2:a.set(0,1,0),r[x+0]=1-ce(a,f,"x","z",l,e),r[x+1]=ce(a,f,"z","x",l,s);break;case 3:a.set(0,-1,0),r[x+0]=1-ce(a,f,"x","z",l,e),r[x+1]=1-ce(a,f,"z","x",l,s);break;case 4:a.set(0,0,1),r[x+0]=1-ce(a,f,"x","y",l,e),r[x+1]=1-ce(a,f,"y","x",l,t);break;case 5:a.set(0,0,-1),r[x+0]=ce(a,f,"x","y",l,e),r[x+1]=1-ce(a,f,"y","x",l,t);break}}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.segments,e.radius)}}function Po(i,e=!1){const t=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),l={},n={},c=i[0].morphTargetsRelative,d=new We;let f=0;for(let p=0;p<i.length;++p){const u=i[p];let m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const r in u.attributes){if(!s.has(r))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+r+'" attribute exists among all geometries, or in none of them.'),null;l[r]===void 0&&(l[r]=[]),l[r].push(u.attributes[r]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const r in u.morphAttributes){if(!o.has(r))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;n[r]===void 0&&(n[r]=[]),n[r].push(u.morphAttributes[r])}if(e){let r;if(t)r=u.index.count;else if(u.attributes.position!==void 0)r=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;d.addGroup(f,r,p),f+=r}}if(t){let p=0;const u=[];for(let m=0;m<i.length;++m){const r=i[m].index;for(let h=0;h<r.count;++h)u.push(r.getX(h)+p);p+=i[m].attributes.position.count}d.setIndex(u)}for(const p in l){const u=ao(l[p]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;d.setAttribute(p,u)}for(const p in n){const u=n[p][0].length;if(u===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[p]=[];for(let m=0;m<u;++m){const r=[];for(let a=0;a<n[p].length;++a)r.push(n[p][a][m]);const h=ao(r);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;d.morphAttributes[p].push(h)}}return d}function ao(i){let e,t,s,o=-1,l=0;for(let f=0;f<i.length;++f){const p=i[f];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=p.normalized),s!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=p.gpuType),o!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=p.count*t}const n=new e(l),c=new rt(n,t,s);let d=0;for(let f=0;f<i.length;++f){const p=i[f];if(p.isInterleavedBufferAttribute){const u=d/t;for(let m=0,r=p.count;m<r;m++)for(let h=0;h<t;h++){const a=p.getComponent(m,h);c.setComponent(m+u,h,a)}}else n.set(p.array,d);d+=p.count*t}return o!==void 0&&(c.gpuType=o),c}const R=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ns=(i,e,t)=>i+(e-i)*t,ge=(i,e,t,s)=>ns(i,e,1-Math.exp(-t*s)),be=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),{sin:H,cos:Re,abs:Ie}=Math,rs=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([i,e,t,s,o,l,n,c,d,f,p])=>({grip:i,width:e,rough:t,scale:s,particles:o,count:l,height:n,range:c,crown:d,fog:f,sunset:p}));class Do{constructor(e=0){this.id=e,this.profile=rs[e];const{grip:t,width:s,rough:o,scale:l}=this.profile;Object.assign(this,{grip:t,width:s,rough:o,scale:l}),this.obstacles=new Map}defect(e,t){if(this.id===0)return R((Ie(e)-10)*.33)*R((H(e*.039+H(e*.097)+t*.22)+.32*Re(e*.27-t*.5)-1.02)*3);const s=Math.floor((e+10)/20),o=H(s*57.74+this.id*83.9),l=(e-s*20-o*5)/(1.03+.64*Re(s*13)),n=(t-2.55*H(s*3.54+this.id)-.18*l)/(.61+.24*o);return R(1-l*l-n*n)*(.58+.4*H(s*17.13))}ice(e,t){return this.id===0?R((Ie(e)-10)*.33)*R((H(e*.096+H(.27*e)*.28)-.72+.16*Re(1.7*t+e*.7))*4):0}water(e,t){const s=R((H(.43*e+1.6*t+.57*H(e*.15))+Re(.23*e-2.1*t)-1.12)*1.6);return this.id===4?Math.max(s,this.defect(e,t)):this.id===1||this.id===2?this.defect(e,t)*.76:0}contact(e,t,s){const o=t-this.x(e),l=Ie(o)-this.width,n=R((l+.36)*1.25),c=this.ice(e,o)*(1-n),d=this.water(e,o),f=this.id===0?Math.max(this.defect(e,o)*.12,R((l+.17)*.86)*(.8+.18*H(e*.2))):n*.21+d*.14;s.height=this.y(e,t),s.material=["snow","asphalt","dirt","asphalt","mud"][this.id],c>.5&&(s.material="ice"),d>.3&&(s.material="water"),n>.3&&(s.material=["powder","ash","grass","gravel","mud"][this.id]),s.mu=this.grip*(1-.5*n-.47*c-.31*d),Object.assign(s,{depth:f,water:d,loose:n,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*Re(t*.019)+6.5*Re(t*.036+this.id)+32*H(t*.008+this.id)+2.4*H(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*Re(e*.014+this.id)+.72*H(e*.037)+1.2*Re(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*H(e*.033+this.id)}y(e,t){const s=t-this.x(e),o=Ie(s),l=Math.max(0,o-this.width);let n=this.height(e)+this.bank(e)*R(s,-6,6);if(!l){const p=Ie(Ie(Ie(s+.12*H(e*.19))-this.width*.47)-.78),u=Math.exp(-p*p*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),m=this.id===0?.089*this.defect(e,s):0,r=this.id===0?0:this.defect(e,s)*(this.id===3?.021:.051);return n+R((this.width-o)*2)*(this.rough*.009*(H(1.7*e+s)+H(.78*e-s))-.052*this.water(e,s)-u+m-r)}if(this.id===3&&s<0)return n-Math.max(0,l-1)*1.5;const c=H(e*.46+o)*.13+H(.11*e-o*.63)*.28+H(.026*e+o*.31)*.46,d=this.id===3?.6:this.id===2?.012:.13,f=this.id===0?.68+.21*H(.2*e):.06;return n+R(l*.9)*(c*(this.id===2?.34:1)+f)+Math.max(0,l-3)*d*(1+H(e*.05+s*.1)*.44)}}const ls=i=>new N(...i.match(/../g).map(e=>parseInt(e,16)/255)),cs=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function hs(){const i=be(5482),e=new xo(Uint8Array.from({length:256*256},()=>i()*255),256,256,bo);e.wrapS=e.wrapT=Et,e.generateMipmaps=!0,e.magFilter=_t,e.minFilter=Fo,e.needsUpdate=!0;const t={};for(const[s,o]of Object.entries({shade:0,sunPixel:0,sunDepth:null,sunView:new lt,roll:0,rangeLimit:255,chase:0,noiseTex:e,grade:0,quality:1,street:Array.from({length:5},()=>new N(0,-1e3,0)),lampWarmth:0,sun:new N,eye:new N,facing:new Ke,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Ke}))t[s]={value:o};return t}function ds(i,e,t){const s=e.id,[o,l,n,c]=cs[s][t].split(" ").map(ls),d=[.77,e.profile.sunset,-.31][t];i.sun.value.set(d,[.69,.105,.32][t],-1).normalize(),i.zenith.value=o,i.mist.value=l,i.ambient.value=n,i.sunlight.value=c,i.density.value=e.profile.fog*[.78,1,1.21][t],i.region.value=s,i.tod.value=t,i.halfWidth.value=e.width}const J=`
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

`;function fs(i,e){const t=new $e(new Gt(440,32,20),new X({uniforms:{...i,horizon:{value:new Xe().load(e)}},side:No,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:J+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}function Qe(i,e,t){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);const o=new Bt(s);return o.colorSpace=zt,o.anisotropy=4,o}function no(i=!1){return Qe(512,256,(e,t,s)=>{const o=be(8559),{sin:l}=Math,n=e.createImageData(t,s);for(let c=0;c<t*s;c++){const d=c%t,f=c/t|0,p=f+5*l(d*.023+f*.07)+3*l(d*.02)+4*l(.034*f),u=i?74+5*l(p*.94)+7*l(p*.48+1.5*l(.034*d))+17*l(p*.124)+o()*10:29+o()**3*24;n.data.set(i?[u*1.28,u*.68,u*.36,255]:[u,u*1.03,u*1.11,255],c*4)}if(e.putImageData(n,0,0),i){const c=e.createLinearGradient(0,0,0,s);c.addColorStop(0,"#0009"),c.addColorStop(.2,"#fff2"),c.addColorStop(.63,"#0001"),c.addColorStop(1,"#000a"),e.fillStyle=c,e.fillRect(0,0,t,s)}})}function ps(i){return Qe(512,512,(e,t,s)=>{e.translate(256,256);const o=(c,d)=>{e.fillStyle=d,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill()},l=(c,d,f,p,u="#ffedcd")=>{e.font="500 "+p+"px Arial",e.fillStyle=u,e.textAlign="center",e.textBaseline="middle",e.fillText(c,d,f)};o(255,"#3b3d42"),o(248,"#080909");const n=e.createLinearGradient(0,-242,0,242);if(n.addColorStop(0,"#0c0b0a"),n.addColorStop(.52,"#242325"),n.addColorStop(1,"#141315"),o(238,n),i<2){const c=i?35:48;for(let d=0;d<=c;d++){const f=-2.29+4.58*d/c,p=d%(i?5:4)===0;e.save(),e.rotate(f),e.fillStyle=i&&d>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,p?6:3,p?25:13),e.restore(),p&&l(i?d/5:d*5,Math.sin(f)*163,-Math.cos(f)*163,31)}if(l(i?"1/min × 1000":"km/h",0,57,20),!i)l("H O R I Z O N",0,-86,16);else{e.save(),e.translate(0,125),o(62,"#55504b"),o(58,"#100e0e");for(let d=0;d<12;d++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}}else{for(let c=0;c<3;c++){const d=c*2.094;e.save(),e.rotate(d),e.translate(0,-80);for(let f=-5;f<=5;f++)e.save(),e.rotate(f*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,f%5?3:6,f%5?9:22),e.restore();e.rotate([.48,.78,-.15][c]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),o(15,"#0c0c0d"),e.restore()}l("E    1/2    F",0,-161,22),l("°C",-81,14,24),l("OIL",91,13,22)}})}function us(){const i=Qe(384,96,()=>{}),e=i.image.getContext("2d");let t="";function s(o,l,n){const c=o.reverse?"R":"D"+o.gear,d=(Math.floor(o.distance/100)/10).toFixed(1).padStart(5,"0"),f=c+d+l+n;if(t===f)return;t=f;const p=e;p.fillStyle="#070808",p.fillRect(0,0,384,96),p.fillStyle=n?"#ffba62":"#f9edcf",p.font="bold 66px Arial",p.textAlign="center",p.fillText(c,51,71),p.fillStyle="#393735",p.fillRect(101,9,4,78);let u=131;p.font="bold 59px monospace";for(const m of d)p.fillStyle=n?"#ffaa52":"#f6e7c9",p.fillText(m,u,69),u+=m==="."?16:37;if(l){p.lineWidth=5,p.strokeStyle=l===2?"#56aeff":"#59e493",p.beginPath(),p.moveTo(347,27),p.bezierCurveTo(383,25,383,72,347,70),p.closePath();for(let m=0;m<4;m++)p.moveTo(341,29+12*m),p.lineTo(317,(l===2?29:37)+12*m);p.stroke()}i.needsUpdate=!0}return{map:i,update:s}}const at=.323,ae=[1.29,-1.51],yt=.77,ro=ae[0]-ae[1];function ms(i,e,t){if(e<0)return 0;const s=Math.tan(i)/ro;return Math.atan(ro*s/(1-t*s))}function ee(i){const e=[],t=i[0].length;for(let o=1;o<i.length;o++)for(let l=1;l<t;l++){const n=o*t+l;e.push(n-t-1,n-1,n,n-t-1,n,n-t)}const s=new We;return s.setAttribute("position",new Ze(i.flat(2),3)),s.setIndex(e),s.computeVertexNormals(),s}const ot=i=>.896-.052*(i/2.31)**6-.073*(i/2.31)**38,Pt=i=>.907+.026*i-.051*(i/2.31)**8,Ce=i=>.749+.019*i,Dt=i=>.534+.011*i,vs=i=>i.slice().reverse().map(([e,t,s])=>[-e,t,s]),lo=(i,e)=>i.map(([t,s,o])=>[t*e,s,o]);function gs({add:i,bead:e,box:t,paint:s,seal:o,chrome:l,grey:n,cladding:c,gold:d}){const f=[],p=[],u=[],m=[];for(let r=0;r<=210;r++){const h=-2.31+r*.022,a=ot(h),v=Pt(h),g=Math.min(...ae.map(A=>Math.abs(h+A))),x=h<-ae[0]-.39||h>-ae[1]+.39?.42:.202+.507*Math.sqrt(Math.max(0,1-(g/.393)**2)),w=.025*Math.max(0,1-(g/.59)**2),k=Ce(h)+.033,T=[[a-.078,x,h],[a-.009,x+.005,h],[a+w,x+.019,h],[a+w,Math.max(x+.021,.577+.017*h),h],[a+w*.76,Ce(h)-.012,h],[a+.006+w*.63,Ce(h),h],[a+.004+w*.54,Ce(h)+.012,h],[a-.006,k,h],[a-.019,v-.042,h],[a-.042,v-.018,h],[a-.082,v-.008,h],[a-.15,v-.006,h],[a-.177,v-.001,h],[a-.235,v+.002,h],[.427,v+.011,h],[.396,v+.011,h],[.361,v+.008,h]];f.push([...T,[0,v+.014,h],...vs(T)]),r%3===0&&(p.push([a-.032,v-.026,h]),u.push([a+.006+w*.63,Ce(h),h]),(h<-.97||h>1.64)&&m.push([a-.152,v-.005,h]))}i(ee(f),s);for(const r of[f[0],f.at(-1)]){const h=r.slice(7,-7);i(ee([h,h.map(([a,,v])=>[a,.48,v])]),s)}t(0,.425,0,1.25,.49,4.47,o,.067);for(const r of[-1,1]){const h=w=>lo(w,r);e(h(p),.0035,l),e(h(u),.0029,o);for(const w of[-1,1])e(h(m.filter(k=>k[2]*w>0)),.0036,o);for(const w of ae){const k=[],T=[];for(let A=0;A<=52;A++){const j=Math.PI*A/52,U=(P,Z,E)=>{const M=-w+P*Math.cos(j),D=.219+Z*Math.sin(j),V=Math.max(0,.36-D)*.26;return[r*(ot(M)+E-V),D,M]};k.push([U(.392,.504,.019),U(.399,.518,.028),U(.417,.533,.023),U(.445,.546,.009)]),T.push([U(.389,.501,.017),U(.389,.501,-.31),U(0,0,-.31)])}i(ee(k.slice(10,-10)),s),i(ee(k.slice(0,11)),c),i(ee(k.slice(-11)),c),i(ee(T),o)}const a=[],v=[],g=[];for(let w=0;w<=38;w++){const k=w/38,T=(A,j)=>{const U=.405*Math.sqrt(1-((A-.208)/.53)**2),P=-ae[0]+U+(ae[0]-ae[1]-2*U)*k;return[r*(ot(P)+j),A+.011*P,P]};a.push([T(.208,-.033),T(.22,.001),T(.26,.014),T(.38,.021),T(.51,.018),T(.54,.01),T(.55,0)]),v.push([T(.486,.018),T(.49,.025),T(.522,.025),T(.526,.018)]),g.push([T(.526,.017),T(.531,.026),T(.539,.026),T(.543,.012)])}i(ee(a),c),i(ee(v),o),i(ee(g),l);for(const w of[-.813,.209,1.086]){const k=w>1,T=[[.821,Pt(w)+.004,w+.03],[.87,Pt(w)-.021,w+.018],[.895,Ce(w)+.035,w],[.908,Ce(w),w],[.909,.61,w-.011],[.915,Dt(w)+.02,w-.018],[.924,Dt(w)-.001,w-.021],[.925,Dt(w)-.045,w-.025],[.923,.454,w-.032],[.919,.373,w-(k?.061:.034)],[.907,.262,w-(k?.086:.038)],[.883,.225,w-(k?.092:.043)]];e(h(T),.0042,o)}for(const w of[.039,.914]){const k=Ce(w)+.033;t(.906*r,k,w,.032,.053,.19,o,.014),t(.922*r,k+.008,w,.024,.022,.159,n,.01),t(.935*r,k+.014,w,.006,.006,.132,l,.003),t(.936*r,k+.002,w+.063,.007,.011,.01,l,.003)}t(r*ot(-1.894),.679,-1.894,.026,.035,.096,o,.011),t(r*(ot(-1.894)+.011),.679,-1.894,.021,.027,.085,d,.009),t(r*.793,.95,-.715,.098,.15,.12,o,.04).rotation.x=-.38,t(r*.906,.976,-.713,.219,.065,.126,o,.032);const x=t(r*.993,1.018,-.72,.208,.132,.177,s,.055);x.rotation.y=r*.19,t(r*1.001,1.019,-.641,.197,.121,.044,o,.02).rotation.y=r*.19,t(r*1.006,1.02,-.618,.172,.095,.012,l,.006).rotation.y=r*.19}for(const r of[-1,1]){const h=[];for(let v=0;v<=12;v++){const g=v*Math.PI/24;h.push([.708+.184*Math.sin(g),2.181+.216*Math.cos(g),Math.sin(g),Math.cos(g)])}h.push([.89,2.115,1,0],[.887,2.08,1,0],[.889,r===1?1.91:1.69,1,0]);const a=(v,g)=>{const x=h.map(([w,k,T,A],j)=>v.map(([U,P])=>{const Z=r===1?-ae[1]:ae[0],E=j===h.length-1?Z+.392*Math.sqrt(1-((U-.208)/.53)**2):k,M=U+.011*E*r;return[w+T*P,M,r*(E+A*P)]}));i(ee([...x.slice(1).reverse().map(w=>lo(w,-1)),...x]),g)};a([[.235,-.115],[.229,-.052],[.258,-.017],[.314,.005],[.413,.015],[.519,.014],[.542,.004],[.552,-.012],[.557,-.176]],c),a([[.394,.009],[.409,.026],[.424,.036],[.473,.037],[.486,.027],[.49,.012]],o),a([[.49,.012],[.495,.026],[.505,.026],[.509,.012]],l),a([[.217,-.09],[.218,-.035],[.235,-.026],[.251,-.017]],o)}}function xs({box:i,add:e,seal:t,chrome:s,grey:o,gold:l},n,c,d){for(const f of[-1,1]){const p=[[.718,2.354],[.769,2.354],[.805,2.341],[.831,2.311],[.846,2.267],[.859,2.2],[.867,2.143]],u=(r,h,a,v,g,x=0)=>{const w=r.map(([k,T])=>{const A=Math.max(0,Math.min(1,(k-.765)*11)),j=(U,P)=>[f*(k+U*A),h+P,g*(T+U*(1-A))];return[j(x-.018,-a*.5),j(x-.004,-a*.496),j(x,-a*.33),j(x+.003,0),j(x-.001,a*.37),j(x-.008,a*.5),j(x-.033,a*.5)]});e(ee(w),v)};u(p,.641,.207,t,-1,-.004),u(p,.642,.161,l,-1,.009);for(let r=0;r<3;r++)u(p,.603+.037*r,.004,o,-1,.013);i(f*.53,.641,-2.314,.402,.226,.088,t,.024),i(f*.533,.64,-2.356,.381,.206,.027,s,.012);for(const[r,h]of[[.426,.143],[.611,.211]])i(f*r,.643,-2.373,h,.181,.021,n,.01);i(f*.503,.643,-2.386,.006,.178,.005,o);const m=[[.347,2.336],[.364,2.36],[.502,2.36],...p];u(m,.69,.232,t,1);for(let r=0;r<5;r++)u(m,.607+r*.043,.039,r===4?l:c,1,.013);i(.426*f,.736,2.378,.128,.033,.015,d,.007),i(.67*f,.451,2.436,.14,.027,.01,c,.004),i(.537*f,.535,2.401,.094,.014,.025,o,.005)}}function bs(i,{add:e,box:t,finish:s,finishMat:o,tyre:l,grey:n,seal:c,chrome:d}){const f=new le,p=o(10330789,.28),u=o(2237222,.023);function m(r,h){const a=r.map(([v,g])=>new Ke(g,v));e(new Vo(a,64),h,[0,0,0],f).rotation.z=-Math.PI/2}m([[-.102,.189],[-.107,.252],[-.1,.296],[-.09,.314],[-.076,.321],[-.064,.322],...[-.056,-.019,.019,.056].flatMap(r=>[[r-.004,at],[r-.003,.315],[r+.003,.315],[r+.004,at]]),[.077,.321],[.09,.314],[.099,.302],[.108,.271],[.111,.24],[.109,.218],[.1,.204],[.096,.188]],l);for(const r of[.224,.229,.271,.288])m([[.106,r-.002],[.111,r],[.107,r+.002]],u);m([[-.1,.2],[-.097,.19],[.097,.19],[.099,.204]],c),m([[.1,.211],[.114,.21],[.117,.204],[.117,.197],[.105,.194],[.097,.187]],d),m([[.1,.195],[.108,.19],[.096,.18],[.077,.175],[.068,.185]],p),m([[.033,.051],[.043,.159],[.049,.157],[.048,.055]],n),m([[.045,0],[.05,.106],[.078,.123],[.092,.125],[.103,.11],[.104,.092],[.092,.078],[.098,.056],[.103,0]],p),m([[.105,0],[.105,.041],[.1,.044]],n),m([[.106,0],[.106,.032],[.109,.035],[.106,.039],[.1,.04]],d);for(let r=0;r<15;r++){const h=r*2*Math.PI/15,a=(x,w)=>[x,w*Math.cos(h),w*Math.sin(h)],v=new je(.023,.084,.042,1,4,1),g=v.attributes.position;for(let x=0;x<g.count;x++){const w=g.getY(x),k=g.getZ(x);g.setXYZ(x,g.getX(x)-.008*Math.cos(66*w),w,k*(.82+Math.pow(w/.043,2)*.41))}v.computeVertexNormals(),e(v,p,a(.086,.15),f).rotation.x=h,r%3===0&&(e(new Oe(.014,.014,.004,14),c,a(.104,.074),f).rotation.z=Math.PI/2,e(new Oe(.009,.009,.008,6),d,a(.107,.074),f).rotation.z=Math.PI/2)}for(let r=0;r<56;r++)for(const h of[-1,1]){const a=r*Math.PI/28;t(h*.077,.321*Math.cos(a),.321*Math.sin(a),.043,.003,.006,c,0,f).rotation.set(a,h*.34,0,"XYZ")}return s(f),ae.flatMap((r,h)=>[-yt,yt].map((a,v)=>{const g=new le,x=f.clone();return g.position.set(a,at,-r),x.scale.x=Math.sign(a),g.add(x),i.add(g),{pivot:g,rim:x,index:h*2+v}}))}const ws=(...i)=>new N(...i);function Rt(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh||t.material.map)continue;t.updateMatrix();const s=t.geometry.index?t.geometry.toNonIndexed():t.geometry;s.deleteAttribute("uv"),s.applyMatrix4(t.matrix),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(s),i.remove(t)}for(const[t,s]of e){const o=Po(s);i.add(new $e(o,t)),s.forEach(l=>l.dispose())}}class ys{constructor(e,t){this.root=new le,this.root.visible=!1,e.scene.add(this.root);const s=this.body=new le;this.root.add(s),this.capture=new Eo(256,{generateMipmaps:!0,minFilter:wo}),this.probe=new Go(.18,520,this.capture),this.next=0;const o=(M,D=.04,V=0)=>new X({uniforms:{...t,paint:{value:new Te(M).convertLinearToSRGB()},shine:{value:V},gloss:{value:D},surround:{value:this.capture.texture}},side:qe,vertexShader:`varying vec3 P,N,localPos;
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
    }`}),l=o(4413801,.53),n=o(462613,.73),c=o(461067,.055),d=o(6514542,.91),f=o(3356989,.17),p=o(1513241,.014),u=o(3490634,.26),m=o(14444820,.15,.08),r=o(14278874,.31,.06),h=this.red=o(10096907,.16,.37),a=this.head=o(13289647,.29),v=this.reverse=o(12101007,.21),g=(M,D,V=[0,0,0],G=s)=>{const B=new $e(M,D);return B.position.set(...V),G.add(B),B},x=(M,D,V,G,B,F,W,ne=0,fe)=>g(ne?new ct(G,B,F,2,ne):new je(G,B,F),W,[M,D,V],fe);function w(M,D,V){const G=M.map(B=>ws(...B));g(new Bo(new Oo(G),Math.max(8,G.length*3),D,7,!1),V)}const k={add:g,box:x,bead:w,finish:Rt,finishMat:o,paint:l,chrome:d,grey:f,seal:c,gold:m,cladding:u,tyre:p};gs(k),this.wheels=bs(this.root,k),n.transparent=!0,n.depthWrite=!1,n.forceSinglePass=!0;const T=o(4798772,.045);x(0,.92,.23,1.535,.069,2.13,c,.03),x(0,.971,-.696,1.411,.104,.408,f,.046),x(0,.991,1.135,1.384,.147,.405,T,.056);for(const M of[-1,1])x(M*.394,1.026,.319,.538,.327,.15,T,.063).rotation.x=.16,x(M*.394,1.222,.372,.341,.17,.139,T,.056),x(M*.394,1.113,1.18,.321,.139,.143,T,.047);const A=new le;s.add(A),A.position.set(-.378,.967,-.42),A.rotation.x=-.34,this.steering=new le,A.add(this.steering),g(new Ne(.172,.017,12,56),c,[0,0,0],this.steering),x(0,0,0,.325,.046,.034,c,.015,this.steering),x(0,-.016,0,.151,.111,.046,f,.022,this.steering);for(const M of[-1,1])x(M*.078,-.091,0,.03,.139,.031,c,.012,this.steering).rotation.z=M*.51;Rt(this.steering),x(0,1.29,-.437,.252,.079,.036,c,.012),x(0,1.028,1.33,.238,.046,.076,c,.018),x(0,1.036,1.369,.212,.021,.013,h,.005);const U=[[-1.05,.879,.816],[-.989,.944,.809],[-.404,1.335,.714],[-.32,1.39,.687],[-.19,1.411,.682],[.235,1.433,.68],[.78,1.412,.687],[.91,1.39,.695],[1.02,1.345,.71],[1.57,.985,.806],[1.652,.952,.819]].map(([M,D,V])=>Array.from({length:25},(G,B)=>{const F=B/12-1;return[V*F,D+.031*(1-F*F),M+(M<0?1:-1)*.052*F*F]}));g(ee(U.slice(0,3)),n),g(ee(U.slice(-3)),n),g(ee(U.slice(2,-2).map(M=>M.map(([D,V,G])=>[D,V+.012,G]))),l);for(let M=0;M<10;M++){const D=(M+.6)/10,V=U.at(-3).map((G,B)=>G.map((F,W)=>F+(U.at(-2)[B][W]-F)*D+(W===1?.005:0)));w(V,.0013,f)}for(const M of[-1,1]){const D=F=>F.map(([W,ne,fe])=>[W*M,ne,fe]),V=U.map(F=>F[24]),G=V.map(([,F,W])=>[.816,.912+.026*W,W]);g(ee(V.map((F,W)=>D([F,G[W]]))),n),w(D(V),.028,l),w(D(V.map(([F,W,ne])=>[F+.018,W-.015,ne])),.008,d),w(D(G),.019,c),w(D(G.map(([F,W,ne])=>[F+.023,W,ne])),.007,d);const B=[[[.826,.929,1.065],[.716,1.366,.868]],[[.83,.941,1.238],[.736,1.342,1.009]],[[.821,.948,1.6],[.824,.986,1.53]]];g(ee(B.map(D)),l),w(D(B[0]),.012,c),w(D(B[1]),.015,l);for(const F of[.183,.244]){const W=[.827,.917,F],ne=[.699,1.406,F+.035];w(D([W,ne]),.009,c)}g(ee([D([[.827,.917,.183],[.699,1.406,.218]]),D([[.827,.917,.244],[.699,1.406,.279]])]),c),w(D([[.831,.931,.844],[.721,1.368,.73]]),.01,c),w(D([[.827,.945,1.054],[.724,1.364,.854]]),.004,d),w(D([[0,.92,-1.044],[.421,.915,-1.039],[.814,.89,-.996]]),.014,c)}xs(k,a,h,v),this.wiper=new le,s.add(this.wiper),this.wiper.position.set(0,.926,-1.051),this.wiper.rotation.x=.974,this.arm=new le,this.wiper.add(this.arm),x(-.387,0,.003,.773,.014,.018,c,.006,this.arm),x(-.465,.009,0,.581,.007,.009,f,0,this.arm),x(0,.38,-2.444,.525,.135,.013,c,.006),x(0,.294,-2.405,.739,.068,.021,c,.009);for(let M=-1;M<=1;M++)x(0,.287+M*.017,-2.419,.67,.005,.009,f);for(const M of[-1,1])x(M*.574,.308,-2.407,.268,.069,.02,c,.009),x(M*.574,.308,-2.418,.241,.048,.012,r,.006);x(0,.654,-2.335,.684,.336,.094,d,.039),x(0,.656,-2.387,.623,.282,.017,c,.008);for(let M=0;M<8;M++)x(0,.534+M*.034,-2.398,.606,.009,.008,d);x(0,.654,-2.404,.017,.274,.011,d),x(0,.686,2.334,.65,.205,.051,f,.018),x(0,.807,2.345,.668,.022,.036,d,.01);const P=Qe(512,112,M=>{M.fillStyle="#e5e1d5",M.fillRect(0,0,512,112),M.font="bold 72px Arial",M.fillStyle="#1b2631",M.textAlign="center",M.fillText("HORIZON",256,82)}),Z=new bt({map:P});for(const M of[-1,1])g(new xe(.492,.109),Z,[0,M>0?.68:.38,M>0?2.365:-2.452]).rotation.y=M>0?0:Math.PI;for(const M of[-.602,-.518])g(new Oe(.038,.038,.25,32,1,!0),d,[M,.197,2.289]).rotation.x=Math.PI/2,g(new Oe(.033,.033,.22,32),c,[M,.197,2.297]).rotation.x=Math.PI/2,g(new Ne(.035,.003,8,28),d,[M,.197,2.415]);x(0,.831,-2.329,.046,.03,.052,d,.009);for(const[M,D]of[[-2.335,.87],[2.322,.875]])w([[-.048,D,M],[-.016,D+.04,M],[.002,D+.011,M],[.017,D+.024,M],[.047,D,M]],.005,d),w([[-.048,D,M],[.047,D,M]],.004,d),g(new Gt(.011,12,8),m,[.011,D+.031,M]);Rt(s);const E=Qe(128,256,M=>{M.filter="blur(9px)",M.fillStyle="#000e",M.fillRect(17,18,94,220)});g(new xe(2.63,5.42),new bt({map:E,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),[0,.026,0],this.root).rotation.x=-Math.PI/2}update(e,t,s,o,l,n){const c=s.road,d=Math.cos(s.yaw),f=Math.sin(s.yaw);this.root.position.set(s.x,c.y(s.s,s.x),-s.s),this.root.rotation.set(c.grade(s.s)*d+c.bank(s.s)*f,-s.yaw,c.bank(s.s)*d-c.grade(s.s)*f,"YXZ"),this.steering.rotation.z=-s.angle*14.2,this.arm.rotation.z=-n,this.body.position.y=s.heave*.42,this.body.rotation.set(s.pitch,0,s.roll);for(const{pivot:p,rim:u,index:m}of this.wheels){const r=s.wheels[m];p.rotation.y=-r.steering,u.rotation.x=r.rotation;const h=s.s+r.a*d-r.b*f,a=s.x+r.a*f+r.b*d,v=this.root.position.y+this.root.rotation.x*r.a+this.root.rotation.z*r.b;p.position.y=at-.004+yo.clamp(c.y(h,a)-v,-.105,.095)}this.red.uniforms.shine.value=s.braking?1.54:o.beams.value?.46:.09,this.reverse.uniforms.shine.value=s.reverse?1.6:0,this.head.uniforms.shine.value=o.beams.value*1.07,l>=this.next&&(this.root.visible=!1,this.probe.position.copy(this.root.position),this.probe.position.y+=1.54,t.weather.visible=!1,this.probe.update(e,t.scene),t.weather.visible=!0,this.next=l+[.72,.49,.32,.21][o.quality.value]),this.root.visible=!0}}function Ms(i,e,t,s){const o=Math.hypot(487-i,338-e),l=Math.atan2(338-e,487-i);return o>=74&&o<=384&&l>=.09+Math.min(t,s)&&l<=.11+Math.max(t,s)}function ks(i,e=Math.random){if(i.type!=="hit"&&(i.wheel>=2||i.depth<.045||i.speed<3))return;const t=i.wheel==null?Math.sign(-i.nx):i.wheel%2?1:-1,s=R(i.speed*(i.type==="hit"?.061:i.depth*.35));if(!(s<.09))return{x:480+t*(173+e()*163),y:318-s*(53+e()*178),count:Math.ceil(3+s*13),radius:1.15+s*4.4}}const _s=`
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
  }`,Ro=`
  varying vec2 v;
  uniform mat4 inverseVP;
  uniform vec3 origin;
  uniform sampler2D frame,depthMap;
  uniform vec2 px;
  vec3 unproject(vec2 uv,float depth){
    vec4 p=inverseVP*vec4(uv*2.-1.,depth*2.-1.,1.);
    return p.xyz/p.w;
  }`,zs=J+Ro+`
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
  }`,Ss=Ro+`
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
  }`;class Ts{constructor(e,t,s){this.hdr=e.extensions.has("EXT_color_buffer_float"),this.camera=new Wo,this.u={...t,...s};for(const[n,c]of Object.entries({frame:null,depthMap:null,cabinImage:null,flare:null,history:null,dt:0,resetMeter:1,shutter:0,origin:new N,inverseVP:new lt,previousVP:new lt}))this.u[n]={value:c};const o=new xe(2,2),l=n=>{const c=new $e(o,new X({uniforms:this.u,fragmentShader:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}"}));return c.frustumCulled=!1,c};this.meter=l(_s),this.shafts=l(zs),this.finish=l(Ss),this.history=[0,1].map(()=>new De(1,1,{depthBuffer:!1,type:this.hdr?eo:$o})),this.u.history.value=this.history[0].texture,this.valid=!1}prepare(e,t,s){const o=this.u;e.getDrawingBufferSize(o.px.value);const{x:l,y:n}=o.px.value,c=o.quality.value,d=this.hdr&&c>=2,f=c===3&&l*n<24e5?2:0,p=[l,n,c,f].join(":");if(this.key!==p){for(const r of[this.world,this.cabin,this.air])r?.dispose();this.key=p;const u=d?{type:eo}:{colorSpace:zt};this.world=new De(l,n,{...u,depthTexture:new Ut(l,n)}),this.cabin=new De(l,n,{...u,samples:f});const m=c===3?3:4;this.air=new De(Math.ceil(l/m),Math.ceil(n/m),{...u,depthBuffer:!1}),o.frame.value=this.world.texture,o.depthMap.value=this.world.depthTexture,o.cabinImage.value=this.cabin.texture,o.flare.value=this.air.texture,this.valid=!1}o.px.value.set(1/l,1/n),o.origin.value.copy(t.position),t.updateMatrixWorld(),o.inverseVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),o.dt.value=s,o.resetMeter.value=+!this.valid,o.shutter.value=this.valid&&s>0&&s<.08?Math.min(.52,.006/s):0,this.valid||o.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}compose(e,t){const s=this.u;(s.dt.value>0||!this.valid)&&(e.setRenderTarget(this.history[1]),e.render(this.meter,this.camera),this.history.reverse(),s.history.value=this.history[0].texture),s.quality.value>=2&&(e.setRenderTarget(this.air),e.render(this.shafts,this.camera)),e.setRenderTarget(null),e.render(this.finish,this.camera),s.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.valid=!0}}class Ps{constructor(e,t){const s=document.createElement("canvas");s.width=960,s.height=540,this.ctx=s.getContext("2d");const o=new Bt(s);o.generateMipmaps=!1,o.minFilter=_t,this.u={outside:{value:0},pan:{value:0},blade:{value:0},speed:{value:0},film:{value:o},px:{value:new Ke},mode:{value:0},gain:{value:1},t:{value:0}},this.lens=new Ts(e,t,this.u),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.repeat=!1,this.wash=0,this.decay=0,this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.lens.valid=!1}wipe(e=!1){e&&(this.wash=.43,this.repeat=!0),this.wiping=!0}update(e,t,s,o,l){if(e===0)return;const n=this.ctx,c=s.road.id,d=t.glass/100,f=[14,8,2,.75,73][c]*(1+Math.min(s.speed/50,.72));let p=!1;const u=this.wiping?Math.sin(Math.PI*Math.min(1,this.phase+e*1.14))*2.91:this.angle;if(this.decay+=e,this.decay>1&&(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle=c===4?"#ffffff12":"#ffffff04",n.fillRect(0,0,960,540),n.restore(),this.decay=0,p=!0),d)for(const m of l){const r=ks(m);if(r){n.fillStyle=c===0?"#d7e8faa6":m.material==="water"?"#a5c7e452":c===1?"#41322a80":"#62412989";for(let h=0;h<r.count;h++){const a=.5+Math.random()**2*r.radius,v=(Math.random()-.5)*123;n.beginPath(),n.ellipse(r.x+v,r.y+78*Math.random()-.5*Math.abs(v),a,a*(1.1+Math.random()),v*.007,0,7),n.fill()}p=!0}}if(this.wash>0&&(this.wash=Math.max(0,this.wash-e),d))for(let m=Math.random();m<e*470;m++){const r=485+(Math.random()-.5)*578,h=100+Math.random()*170;n.fillStyle="#d3edff66",n.beginPath(),n.ellipse(r,h,1+Math.random()*3,3+Math.random()*7,(r-485)*.0016,0,7),n.fill(),this.drops.length<62&&this.drops.push({x:r,y:h,r:2+Math.random()*3}),p=!0}if(this.drops.length&&d)for(let m=this.drops.length-1;m>=0;m--){const r=this.drops[m];if(n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#ffffffda",n.beginPath(),n.arc(r.x,r.y,r.r+1.5,0,7),n.fill(),n.restore(),r.y+=e*(r.r*8-s.speed*.44),r.x+=e*(Math.sin(r.y*.08)*4-s.v),p=!0,r.y>355||r.y<0||r.x<0||r.x>960||this.wiping&&Ms(r.x,r.y,this.angle,u)){this.drops.splice(m,1);continue}for(let h=0;h<m;h++){const a=this.drops[h];if((r.x-a.x)**2+(r.y-a.y)**2<(r.r+a.r)**2){r.r=Math.min(7,Math.hypot(r.r,a.r)),this.drops.splice(h,1),m--;break}}n.fillStyle="#cceeff59",n.strokeStyle="#edfaff85",n.lineWidth=.8,n.beginPath(),n.ellipse(r.x,r.y,r.r,r.r*1.2,0,0,7),n.fill(),n.stroke(),p=!0}if(d)for(let m=Math.random();m<e*f;m++){const r=Math.random()*960,h=Math.random()*340,a=.65+Math.random()**3*2.4;if(c===4&&a>1.8&&this.drops.length<62){this.drops.push({x:r,y:h,r:a});continue}n.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][c],n.beginPath(),n.ellipse(r,h,a,a*(c===4?1.6:.83),0,0,Math.PI*2),n.fill(),c===4&&(n.strokeStyle="#edfaff9a",n.lineWidth=.85,n.beginPath(),n.arc(r,h,a,.3,2.1),n.stroke()),p=!0}this.wiping&&(this.phase=Math.min(1,this.phase+e*1.14),n.save(),n.translate(487,338),n.globalCompositeOperation="destination-out",n.lineWidth=309,n.strokeStyle="#fffffffa",n.beginPath(),n.arc(0,0,229,Math.PI+.09+Math.min(u,this.angle),Math.PI+.11+Math.max(u,this.angle)),n.stroke(),n.restore(),this.angle=u,this.phase>=1&&(this.wiping=this.repeat,this.repeat=!1,this.phase=0),p=!0),p&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=R(s.speed/38),this.u.gain.value=d,this.u.mode.value=t.lens,this.u.t.value=o.clockT.value}draw(e,t,s,o){this.lens.prepare(e,s,o),e.setRenderTarget(this.lens.world),e.render(t.scene,s),e.setRenderTarget(null)}}const It={powder:[14083323,1.08,.165,5.3,2.5],snow:[13228781,.78,.102,7,1.9],ice:[12639722,.44,.036,10,.4],water:[11980766,.54,.043,10,.67],mud:[7491640,.58,.067,11,.97],dirt:[12554594,1.1,.154,4.4,3],grass:[10059843,.68,.068,7,1.6],ash:[6510932,1.2,.126,4,2.8],gravel:[12297610,.49,.052,12,.83],asphalt:[10330021,.83,.119,4.1,2.4],wood:[10052156,.53,.048,9.81,.9]};for(const i of Object.values(It))i[0]=new Te(i[0]);class Ds{constructor(e,t){const s=this.geo=new We;this.capacity=384;for(const l of["position","color","particle"])s.setAttribute(l,new rt(new Float32Array(this.capacity*3),3).setUsage(Mo));const o=new ko(s,new X({uniforms:t,vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:J+`attribute vec3 particle; varying vec3 shade;varying vec2 densityShape;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(particle.x*715./max(.2,-mv.z),1.,50.);
        densityShape=particle.yz;
        shade=color*radiance(ambient*.83+illuminate(position)+sunlight*.23);}`,fragmentShader:`varying vec3 shade; varying vec2 densityShape;
        void main(){
          float r=length((gl_PointCoord-.5)*vec2(1.+densityShape.y,1.));
          float soft=1.-smoothstep(.03,.5,r);
          gl_FragColor=vec4(shade,densityShape.x*soft);
        }`}));o.frustumCulled=!1,e.add(o),this.pool=Array.from({length:this.capacity},()=>({life:0})),this.reset()}reset(){for(const e of this.pool)e.life=0;this.index=0,this.geo.setDrawRange(0,0)}update(e,t){if(!e)return;for(const c of t){const d=It[c.material]||It.gravel,f=c.type==="hit"?25:1+Math.min(14,Math.floor(((c.depth||0)+.07)*c.speed+Math.min(4,c.slip||0)));for(let p=0;p<f;p++){const u=this.pool[this.index++%this.capacity],m=Math.min(8,c.speed*.28)*Math.random();u.x=c.x,u.s=c.s,u.y=c.y+.09,u.vx=c.nx*m+Math.random()-.5,u.vs=c.ns*m+Math.random()-.5,u.vy=.55+m*(.3+.57*Math.random()),u.profile=d,u.life=u.duration=d[1]*(.68+.46*Math.random()),u.size=d[2]*(.63+.72*Math.random())}}const{position:s,color:o,particle:l}=this.geo.attributes;let n=0;for(const c of this.pool){if(c.life<=0||(c.life-=e,c.life<=0))continue;const[d,,,f,p]=c.profile,u=Math.exp(-p*e);c.vx*=u,c.vs*=u,c.x+=c.vx*e,c.s+=c.vs*e,c.vy-=f*e,c.y+=c.vy*e;const m=c.life/c.duration,r=p>1.8;s.setXYZ(n,c.x,c.y,-c.s),o.setXYZ(n,d.r,d.g,d.b),l.setXYZ(n,c.size*(r?3.2-m*2.2:1),m*(r?.36:.88),r?0:Math.min(.95,Math.abs(c.vy)*.19)),n++}if(n)for(const c of[s,o,l])c.needsUpdate=!0;this.geo.setDrawRange(0,n)}}class Rs{constructor(e){this.count=260;const t=new We;this.points=new rt(new Float32Array(this.count*36),3),this.points.setUsage(Mo),t.setAttribute("position",this.points),this.params=new rt(new Float32Array(this.count*36),3),t.setAttribute("params",this.params),this.time={value:0},this.mesh=new $e(t,new X({uniforms:{seconds:this.time},vertexShader:`attribute vec3 params;varying vec3 values;
        void main(){values=params;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float seconds;varying vec3 values;
        void main(){
          float x=abs(values.x-.5)*2.;
          float zig=values.y*8.-x*.44;
          float block=smoothstep(.21,.35,abs(fract(zig)-.5));
          float aliased=smoothstep(.21,.58,fwidth(zig));
          float fade=1.-smoothstep(6.,26.,seconds-values.z);
          float alpha=(1.-smoothstep(.71,1.,x))*mix(.165+.124*block,.21,aliased);
          gl_FragColor=vec4(.0046,.0041,.0038,fade*alpha);
        }`,transparent:!0,side:qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e,t){if(this.time.value=t,e.distance-this.distance<.42)return;this.distance=e.distance;const{x:s,s:o,yaw:l,road:n}=e,c=Math.cos(l),d=Math.sin(l),f=n.id===0||n.id===2||n.id===4||e.off>.15,p=R(e.slide+Math.abs(e.v)*.25+e.wheelspin*.65);if(!f&&p<.38){this.previous=null;return}const u=[];for(const m of[-.89,-.67,.67,.89]){const r=s+c*m-d*1.38,h=o-d*m-c*1.38;u.push([r,n.y(h,r)+.012,-h])}if(this.previous){let m=this.index*12;for(const r of[0,2])for(const[h,a]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const v=(h?u:this.previous)[a+r];this.params.setXYZ(m,a,h?e.distance:this.previousDistance,t),this.points.setXYZ(m++,...v)}this.params.needsUpdate=!0,this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previousDistance=e.distance,this.previous=u}}function Cs(i){const e=Math.cos(i.yaw),t=Math.sin(i.yaw),s=Math.floor(i.s/48);for(let o=s-1;o<=s+1;o++){const l=i.road.obstacles.get(o);if(l){for(const n of l)if(!(Math.abs(n.s-i.s)>3+n.radius||Math.abs(n.x-i.x)>3+n.radius))for(const c of[1.32,-1.32,0]){const d=i.x+c*t-n.x,f=i.s+c*e-n.s,p=Math.hypot(d,f)||.001,u=.94+n.radius-p;if(u<=0)continue;const m=d/p,r=f/p,h=m*t+r*e,a=m*e-r*t;i.x+=m*u,i.s+=r*u;const v=-(i.u*h+(i.v+i.omega*c)*a);if(v<=0)continue;const g=v*(n.material==="post"?1.02:1.16)/(1+(c*a)**2/i.inertia);i.u+=g*h,i.v+=g*a,i.omega=R(i.omega+g*c*a/i.inertia,-4,4),v>1&&i.hitCooldown<=0&&(i.hitCooldown=.16,i.bump=R(v*.105),i.rollRate+=a*i.bump,i.pitchRate+=h*i.bump,i.emit({type:"hit",x:n.x,s:n.s,y:i.road.y(n.s,n.x),material:n.material,speed:v,nx:m,ns:r,wheel:null}))}}}}const{abs:me,sign:te,cos:co,sin:Ct,atan2:gt,tanh:As}=Math,Ls=[490,300,208,157,122];class js{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,wheelspin:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:ae.flatMap(e=>[-yt,yt].map(t=>({a:e,b:t,steering:0,rotation:0,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const s=this.road,o=me(this.u),l=t.Space,n=t.KeyA||t.ArrowLeft,c=t.KeyD||t.ArrowRight,d=t.KeyW||t.ArrowUp,f=t.KeyS||t.ArrowDown,p=+!!c-+!!n;f&&!d&&this.u<.18&&(this.reverse=!0),d&&this.u>-.18&&(this.reverse=!1);const u=(this.reverse?d:f)||d&&f,m=(this.reverse?f:d)&&!u;this.braking=u||l?1:0,this.throttle=ge(this.throttle,m?1:0,10,e);const r=gt(this.v+this.omega*ae[0],Math.max(4,o)),h=this.u>0&&p*r>.04;this.steer=ge(this.steer,p,p?h?9.4:6.4:9,e);const a=.46/(1+.012*o*o)+.047,v=this.u>0&&this.steer*r>0?Math.max(0,me(r)-.025):0;this.angle=this.steer*Math.min(.61,a+v*.89),this.slide=ge(this.slide,l?1:0,l?15:2.95,e);const g=co(this.yaw),x=Ct(this.yaw);let w=0,k=0,T=0,A=0,j=0,U=0,P=0,Z=0,E=0,M=0;const D=s.height(this.s);this.shift=Math.max(0,this.shift-e);const V=Ls[this.gear-1],G=gt(me(this.v+this.omega*ae[1]),Math.max(4,o)),B=R((G-.03)/.14),F=(this.reverse?-3.5:7.85/(1+.03*o))*this.throttle*(1-.62*Ct(Math.PI*this.shift/.26)),W=R(this.slide*3.6)*this.throttle,ne=1-this.assist*.28*(1-W);for(const[y,b]of this.wheels.entries()){const{a:_,b:S}=b,C=_>0;s.contact(this.s+_*g-S*x,this.x+_*x+S*g,b);const L=R(b.height-D-(_*g-S*x)*s.grade(this.s),-.18,.23),I=b.initial?(L-b.travel)/e:0;b.travel=L,b.compression=L-this.heave-this.pitch*_+this.roll*S,Z+=L*.25,E+=L*te(S)*.25,M+=L*te(_)*.25;const $=(C?-.5:.5)*this.ax*.51/2.8-te(S)*this.ay*.51/3.08;b.load=this.mass*R((C?2.645:2.26)+$+R(7*b.compression+I*.39,-.68,.68),.35,5);const Y=b.mu*b.load/this.mass,ie=b.steering=ms(this.angle,_,S),ke=co(ie),_e=Ct(ie),dt=this.u-this.omega*S,ze=this.v+this.omega*_,ue=dt*ke+ze*_e,He=ze*ke-dt*_e,ft=C?0:F*.5,pt=(u?C?3.5:2.4:0)+(!C&&l?6:0);b.initial||(b.spin=ue,b.initial=!0),b.spin+=ft*e*51,b.spin=te(b.spin)*Math.max(0,me(b.spin)-pt*e*51);const ut=b.spin-ue;b.slip=gt(He,Math.max(3,me(ue)));const Xt=C?0:this.slide,St=-Y*As(13*b.slip/b.mu)*(1-.86*Xt),Ao=ut/(e*52),Lo=R((ut-.75)/3.5),Zt=!C&&!l&&!u&&!this.reverse?this.throttle*ne*R(o/8):0,jo=R((b.mu-.63)/.42),qo=Zt*(.12+.15*Lo+.12*B+jo*.38*(1-this.assist*.44)),Yt=Math.sqrt(Math.max(0,Y**2-St**2*(.91-qo))),mt=R(Ao,-Yt,Yt),Kt=te(St)*Math.min(me(St),Math.sqrt(Math.max(0,Y**2-mt**2)));b.spin=R(b.spin-mt*e*51,-53,53);const Uo=Math.max(0,6150/V-ue),Io=C||this.reverse?5:Math.min(Uo,1.4+o*.11+Zt*4.8*B);b.spin=ue+R(b.spin-ue,-(u||Xt>.1?55:5),Io),!C&&!u&&!l&&!this.reverse&&(U+=.5*R((b.spin-ue-1.5)/6)),b.rotation=(b.rotation-e*b.spin/at)%(2*Math.PI),C||(j+=me(b.spin)*.5);const Qt=mt*ke-Kt*_e,Jt=Kt*ke+mt*_e;w+=Qt,k+=Jt,T+=_*Jt-S*Qt,P+=b.loose*.25;const Tt=(s.id===0&&this.reverse&&this.u<.2?.12:1)*(b.depth*(.66+.043*this.speed)+b.depth**2*(1.15+.022*this.speed**2));A+=Tt,T+=S*Tt*R(this.u,-1,1)-_*Tt*R(this.v,-1,1),b.depth>.45&&(b.lastDepth??b.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=R(b.depth*this.speed*.074),this.pitchRate-=this.bump*.45*te(_),this.rollRate-=this.bump*.65*te(S),this.emit({type:"hit",x:b.x,s:b.s,y:b.height,material:b.material,speed:this.speed*.53,nx:g*te(S),ns:-x*te(S),wheel:y}),this.hitCooldown=.22),b.lastDepth=b.depth,b.spray-=e,b.spray<=0&&this.speed>2&&(b.depth>.04||me(He)>1||l||s.id===0||s.id===2)&&(this.emit({type:"spray",material:b.material,x:b.x,s:b.s,y:b.height,speed:this.speed,nx:g*te(S)-x*te(this.u),ns:-x*te(S)-g*te(this.u),wheel:y,depth:b.depth,slip:me(He)}),b.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=P,this.wheelspin=U;const fe=s.grade(this.s),Ue=.19+.0012*o**2+.33*(1-this.throttle)*R(o/4)+A;this.ax=w-9.81*fe*g*R(o)-te(this.u)*Math.min(o/e,Ue),this.ay=k+9.81*fe*x*R(o),this.omega+=e*(T/this.inertia-.31*this.omega),this.assist&&!l&&(this.omega+=e*this.assist*(1-.59*W)*(2.5*gt(this.v,Math.max(o,3))*te(this.u)-.57*this.omega)),this.omega=R(this.omega,-4,4),this.u+=(w+this.omega*this.v-9.81*fe*g*R(o))*e,this.u=R(te(this.u)*Math.max(0,me(this.u)-e*Ue),-50,50),this.reverse&&m&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+A/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(x*this.u+g*this.v)*e,this.s+=(g*this.u-x*this.v)*e,this.distance+=this.speed*e,this.bump=ge(this.bump,0,6,e),Cs(this),this.rollRate+=e*(63*(R(.008*this.ay-E*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(R(.005*this.ax+M*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(Z-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const et=V*j;if(!this.shift&&!this.reverse){const y=V*o,b=y+(1-B)*R(et-y,0,650),_=this.gear+(b>5650&&this.gear<5?1:y<2190&&this.gear>1&&!l?-1:0);_!==this.gear&&(this.gear=_,this.shift=.26)}this.rpm=ge(this.rpm,R(et+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:s}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:s.x(e),yaw:Math.atan(s.slope(e))})}}function qs(){const i=[],e=[],t=[];for(let o=0;o<2;o++){const l=i.length/3;for(let n=0;n<=4;n++){const c=n/4;for(let d=0;d<=4;d++){const f=d/4,p=(f-.5)*(o?.91:1),u=.13*Math.sin(Math.PI*c)*Math.sin((f*1.8+o*.5)*Math.PI);if(i.push(o?u:p,c*(o?.88:.97)-.5,o?-p:u),e.push(o?1-f:f,c),d===4||n===4)continue;const m=l+n*5+d;t.push(m,m+1,m+5,m+1,m+6,m+5)}}}const s=new We;return s.setAttribute("position",new Ze(i,3)),s.setAttribute("uv",new Ze(e,2)),s.setIndex(t),s}const Us=`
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
`;function Is(i,e,t,s){const o=be(53271+i*173+s*127+e.id*378),l=e.id;if(!(l===3&&s<0))for(let n=0;n<(l===3?2:4);n++){const c=i+5+n*11+o()*5,d=1.48+o()*3.6;if(s>0&&i/48%7===2&&Math.abs(c-i-24)<10)continue;const f=3+Math.floor(o()*5);for(let p=0;p<f;p++){const u=c+(o()-.5)*5,m=e.x(u)+s*(e.width+d+o()*1.55),r=e.y(u,m),h=.23+o()**2*.94;l===0?p%3===0?t.broken.add(m,r-.22,-u,1.6,h*.93,1.6,7431507,o()*6,0,(o()-.5)*.58):t.tree.add(m,r+h*.37,-u,h*.66,h,1,12045285,o()<.5?0:Math.PI):l===4?t.canopy.add(m,r+h*.39,-u,h*1.16,h,1,new Te(.25+o()*.49,1,.74),o()<.5?0:Math.PI):l===1?p%2===0&&t.broken.add(m,r-.11,-u,h,h*1.2,h,2103606,o()*6,0,(o()-.5)*1.43):t.foliage.add(m,r+h*.32,-u,h*1.66,h,1,o()>.5?12559481:16310961,o()<.5?0:Math.PI)}}}const Ft=2;class Fs{constructor(e){this.u=e,e.reflectionMap={value:null},e.reflectionVP={value:new lt},e.reflectionOn={value:0},this.camera=new wt,this.camera.layers.set(Ft),this.normal=new N,this.anchor=new N,this.direction=new N,this.last=-1/0}draw(e,t,s,o,l){const n=this.u,c=n.quality.value,{road:d,s:f}=o;if(n.reflectionOn.value=0,c<2||d.id===3){this.target&&(this.target.dispose(),this.target=null,n.reflectionMap.value=null);return}const p=c===3?512:320,u=Math.round(p/yo.clamp(s.aspect,.62,2.3)),m=n.clockT.value;if(!this.target)this.target=new De(p,u,{colorSpace:zt}),n.reflectionMap.value=this.target.texture;else if(this.target.width===p&&this.target.height===u&&this.region===d.id&&this.time===n.tod.value&&this.beams===n.beams.value&&l>0&&m>=this.last&&m-this.last<(c===3?.032:.059)&&this.cameraPosition.distanceToSquared(s.position)<1){n.reflectionOn.value=1;return}this.target.setSize(p,u);const r=d.bank(f),h=this.normal.set(-r,1,d.grade(f)-r*d.slope(f)).normalize(),a=this.anchor.set(d.x(f),d.height(f),-f),v=this.camera;v.position.copy(s.position).sub(a).reflect(h).add(a),v.up.set(0,1,0).applyQuaternion(s.quaternion).reflect(h),s.getWorldDirection(this.direction).reflect(h),v.lookAt(this.direction.add(v.position)),v.fov=Math.min(s.fov+14,125),v.aspect=s.aspect,v.near=.14,v.far=510,v.updateProjectionMatrix(),v.updateMatrixWorld();const g=e.getRenderTarget();e.setRenderTarget(this.target);try{e.render(t.scene,v)}finally{e.setRenderTarget(g)}n.reflectionVP.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),n.reflectionOn.value=1,this.last=m,this.region=d.id,this.time=n.tod.value,this.beams=n.beams.value,this.cameraPosition??=new N,this.cameraPosition.copy(s.position)}}class Ns{constructor(e,t){this.u=e,this.inactive=new Ut(1,1),this.inactive.compareFunction=to,this.inactive.needsUpdate=!0,e.sunDepth.value=this.inactive,this.camera=new Ho(-48,48,48,-48,.5,280),this.camera.layers.set(1),this.solid=new bt({side:qe,colorWrite:!1}),this.leaves=new Map;for(const[,s]of[t.tree,t.canopy,t.crown,t.broadleaf].filter(Boolean))this.leaves.set(s,new X({uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{SUN_DEPTH:1},side:qe,colorWrite:!1}));this.center=new N,this.anchor=new N,this.dir=new N,this.valid=!1}draw(e,t){const{u:s,camera:o}=this,l=s.quality.value;if(l<2||s.tod.value===2){s.sunPixel.value=0,s.sunDepth.value=this.inactive,this.valid=!1,l<2&&this.target&&(this.target.dispose(),this.target=null);return}const n=l===3?1536:1024;if(this.center.copy(s.eye.value),this.center.x+=s.facing.value.x*16,this.center.z+=s.facing.value.y*16,this.valid&&this.anchor.distanceToSquared(this.center)<144&&this.dir.equals(s.sun.value)&&this.target.width===n)return;if(!this.target||this.target.width!==n){this.target?.dispose();const p=new Ut(n,n);p.compareFunction=to,p.minFilter=p.magFilter=_t,this.target=new De(n,n,{depthTexture:p,format:bo})}this.dir.copy(s.sun.value),this.anchor.copy(this.center),o.position.copy(this.center).addScaledVector(this.dir,145),o.lookAt(this.center),o.updateProjectionMatrix(),o.updateMatrixWorld();const c=s.sunView.value;c.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);for(const p of[12,13]){const u=c.elements[p]*n*.5;o.projectionMatrix.elements[p]+=(Math.round(u)-u)*2/n}c.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const d=[];let f=!0;e.setRenderTarget(this.target);try{for(const p of t.parts.values())for(const u of p.children){if(!u.layers.test(o.layers))continue;const m=this.leaves.get(u.material);if(m){const r=m.uniforms;f&&=!!(r.atlas||r.plants).value.image?.width}d.push([u,u.material]),u.material=m||this.solid}e.render(t.scene,o)}finally{for(const[p,u]of d)p.material=u;e.setRenderTarget(null)}s.sunDepth.value=this.target.depthTexture,s.sunPixel.value=1/n,this.valid=f}}const Vs=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,Es=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,Gs=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,Bs=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Os=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,Ws=""+new URL("asphalt_02-Diffuse-gpFXWxsP.webp",import.meta.url).href,$s=""+new URL("asphalt_02-arm-iuAohGOT.webp",import.meta.url).href,Hs=""+new URL("asphalt_02-nor_gl-DioOOdLd.webp",import.meta.url).href,Xs=""+new URL("brown_mud_03-Diffuse-BhiexKfO.webp",import.meta.url).href,Zs=""+new URL("brown_mud_03-arm-CA9hALlK.webp",import.meta.url).href,Ys=""+new URL("brown_mud_03-nor_gl-DdJdxl0l.webp",import.meta.url).href,Ks=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,Qs=""+new URL("clean_asphalt-Diffuse-DeQH0jMU.webp",import.meta.url).href,Js=""+new URL("clean_asphalt-arm-CAbMiIYn.webp",import.meta.url).href,ei=""+new URL("clean_asphalt-nor_gl-RCDJEbdg.webp",import.meta.url).href,ti=""+new URL("forest_floor-Diffuse-6uI_0ey1.webp",import.meta.url).href,oi=""+new URL("forest_floor-arm-BrSJptmb.webp",import.meta.url).href,si=""+new URL("forest_floor-nor_gl-C4zy2Ru7.webp",import.meta.url).href,ii=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,ai=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,ni=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,ri=""+new URL("leather_red_02-nor_gl-CQ0IdPQy.webp",import.meta.url).href,li=""+new URL("pine_bark-Diffuse-C-P3poft.webp",import.meta.url).href,ci=""+new URL("pine_bark-arm-BKZJS4T5.webp",import.meta.url).href,hi=""+new URL("pine_bark-nor_gl-9YDAh18j.webp",import.meta.url).href,di=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,fi=""+new URL("snow_02-Diffuse-C95_1AGq.webp",import.meta.url).href,pi=""+new URL("snow_02-arm-DPcRV5H7.webp",import.meta.url).href,ui=""+new URL("snow_02-nor_gl-tpExDzP0.webp",import.meta.url).href,mi=""+new URL("snow_floor-Diffuse-DaD8eJ8n.webp",import.meta.url).href,vi=""+new URL("snow_floor-arm-Ct4fMbBE.webp",import.meta.url).href,gi=""+new URL("snow_floor-nor_gl-CeED_Xrd.webp",import.meta.url).href,xi="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",bi=Object.assign({"./art/0.webp":Vs,"./art/1.webp":Es,"./art/2.webp":Gs,"./art/3.webp":Bs,"./art/4.webp":Os,"./art/asphalt_02-Diffuse.webp":Ws,"./art/asphalt_02-arm.webp":$s,"./art/asphalt_02-nor_gl.webp":Hs,"./art/brown_mud_03-Diffuse.webp":Xs,"./art/brown_mud_03-arm.webp":Zs,"./art/brown_mud_03-nor_gl.webp":Ys,"./art/canopy.webp":Ks,"./art/clean_asphalt-Diffuse.webp":Qs,"./art/clean_asphalt-arm.webp":Js,"./art/clean_asphalt-nor_gl.webp":ei,"./art/forest_floor-Diffuse.webp":ti,"./art/forest_floor-arm.webp":oi,"./art/forest_floor-nor_gl.webp":si,"./art/grass.webp":ii,"./art/house.webp":ai,"./art/jungle.webp":ni,"./art/leather_red_02-nor_gl.webp":ri,"./art/pine_bark-Diffuse.webp":li,"./art/pine_bark-arm.webp":ci,"./art/pine_bark-nor_gl.webp":hi,"./art/routes.webp":di,"./art/snow_02-Diffuse.webp":fi,"./art/snow_02-arm.webp":pi,"./art/snow_02-nor_gl.webp":ui,"./art/snow_floor-Diffuse.webp":mi,"./art/snow_floor-arm.webp":vi,"./art/snow_floor-nor_gl.webp":gi}),Ve=i=>bi["./art/"+i+".webp"],wi=new Xe;function Ee(i,e=!1){const t=wi.load(Ve(i));return t.colorSpace=e?zt:Xo,t.wrapS=t.wrapT=Et,t.anisotropy=8,t}function ho(i){return[Ee(i+"-Diffuse",!0),Ee(i+"-nor_gl"),Ee(i+"-arm")]}class yi{constructor(e){this.u=e;for(const t of["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"])e[t]={value:null};e.ready={value:0},this.maps=[]}use(e){if(e===this.id)return;this.id=e,this.u.ready.value=0;for(const l of new Set(this.maps))l.dispose();const t=["snow_floor","asphalt_02","forest_floor","clean_asphalt","brown_mud_03"][e],s=ho(t),o=e===0?ho("snow_02"):s;this.maps=[...s,...o],["albedoTex","normalTex","armTex","vergeColor","vergeNormal","vergeArm"].forEach((l,n)=>this.u[l].value=this.maps[n])}update(e){this.maps.every(t=>t.image?.width)&&(this.u.ready.value=Math.min(1,this.u.ready.value+e*4))}}function Mi(i){const e=new Xe().load(Ve("house"));e.anisotropy=4;const t=new X({uniforms:i,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:qe,blending:_o,vertexShader:`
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
    }`}),s=new X({uniforms:i,transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0,vertexShader:t.vertexShader,fragmentShader:J+`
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
      }`}),o=new X({uniforms:{...i,atlas:{value:e}},vertexShader:`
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
    }`});return{hut:[new je,o],fire:[new xe,t],smoke:[new xe,s],hay:[new Zo(.5,.8,4,10),o],wheel:[new Ne(.435,.065,5,20),o]}}function ki(i,e,t,s,o){for(let l=0;l<11;l++){const n=i+s()*48,c=e.x(n)+o*(8+s()*18),d=2.8+s()**2*8.5,f=e.y(n,c);t.fire.add(c,f+d*.39,-n,5+s()*9,d,1,16777215),l%3===0&&t.smoke.add(c,f+d*1.45,-n,9+d*1.37,d*2.66,1,16777215),t.glow.add(c,f+d*.36,-n,16,11,1,11675395)}}function _i(i,e,t,s,o,l){for(let n=-5;n<=5;n++){const c=n*1.6;if(o.box.add(i,e+.34,t+c,.145,1.48,.142,6832937,0,.24*(l()-.5),.2*(l()-.5)),!(n===5||n===0))for(const d of[.34,.74])o.box.add(i-s*.05,e+d,t+c+.8,.104,.116,1.71,9858370,0,.1*(l()-.5))}}function zi(i,e,t,s){for(let o=0;o<5;o++)s.box.add(i,e+o*.18,t,1.32,.16,1.32,7226915);for(const o of[-1,1])s.box.add(i,e+1.24,t+o*.54,.117,2.4,.117,7359275),s.hut.add(i+o*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-o*.51);s.box.add(i,e+1.52,t,.23,.22,1.58,11635292),s.box.add(i,e+1.14,t,.03,.77,.03,2429960)}function Si(i,e,t,s){s.box.add(i,e+.58,t,1.38,.22,2.5,8868658);for(const o of[-1,1]){for(let l=0;l<3;l++)s.box.add(i+o*(.66+l*.05),e+.77+l*.16,t,.09,.13,2.41,10710850);s.box.add(i+.38*o,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const l of[-.85,.85]){s.wheel.add(i+o*.85,e+.43,t+l,1,1,1,65280,1.57);for(let n=0;n<5;n++)s.box.add(i+o*.85,e+.43,t+l,.063,.87,.04,7952194,0,n*.63)}}}function Ti(i,e,t,s,o,l,n){const c=(f,p)=>{const u=e.x(p)+f*o;return[u,e.y(p,u),-p]},d=Math.abs(i/48+(o===1?0:3))%6;if(d<3){const f=i+19+s()*6,[p,u,m]=c(13,f),r=-Math.atan(e.slope(f)),h=6.9,a=7.2+d*.85;n(p,f,3.65,"wood");const[v,g,x]=c(6.35,f+4);t.trunk.add(v,g+1.16,x,.14,2.47,.14,5849640),t.box.add(v,g+2.4,x,.23,.41,.23,16760425),t.glow.add(v,g+2.4,x,5,5,1,16754517);for(let P=-6;P<=6;P++)n(e.x(f+P)+o*6.6,f+P,.1,"wood");t.hut.add(p,u+1.32,m,h,3.35,a,0,r),t.hut.add(p,u-.04,m,h+.14,.77,a+.14,65280,r);for(let P=0;P<11;P++)t.hut.add(p,u+3+P*.2,m,h*(1-P/11),.227,a,65280,r);for(const P of[-1,1])t.hut.add(p+P*1.91*Math.cos(r),u+3.99,m-P*1.91*Math.sin(r),4.67,.192,a+.94,16711680,r,0,-P*.555);t.box.add(p+1.2,u+5.1,m+.8,.66,1.76,.66,8938835),t.box.add(p+1.2,u+6,m+.8,.76,.16,.76,5848626);const w=Math.abs(Math.floor(i/48)+ +(o<0))%3,k=(P,Z,E,M,D,V,G,B=0,F=0)=>{t.box.add(p-o*P*Math.cos(r)+E*Math.sin(r),u+Z,m+o*P*Math.sin(r)+E*Math.cos(r),M,D,V,G,r,B,F*o)};for(const P of[-1,1])k(3.49,1.62,P*(a*.5-.16),.19,2.89,.24,6439207),k(3.86,2.89,P*(a*.5+.18),.19,.34,.2,5715237);if(k(3.91,2.81,0,.15,.18,a+.95,9527350),w===0){k(4.16,.27,0,1.55,.42,2.32,6963753),k(4.99,.11,0,.32,.23,2.31,9790527),k(4.14,2.41,0,1.97,.14,2.85,5781280,0,.2),k(3.47,1.36,0,.13,2.13,1.16,3811095);for(const P of[-1,1])k(4.69,1.39,P*.98,.105,2.05,.105,11895115),k(4.21,1.04,P*.98,1.37,.103,.14,10843977)}else if(w===1){k(1.3,.96,a*.5+1.13,3.95,2.84,2.36,6899506),k(1.26,2.63,a*.5+1.05,4.67,.19,3.14,4270618,0,.19);for(let P=0;P<7;P++)k(3.31,1.27,a*.5+.23+P*.31,.08,2.26,.24,P%2?8804665:9987908)}else{for(let P=-2;P<=2;P++)k(3.65,2.91,P*1.73,.89,.16,.16,6896929);k(3.66,.57,0,.46,.33,a+.35,9329203)}l.push([p,f,6,9]);const[T,A,j]=c(6.6,f);_i(T,A,j,o,{box:{add:(P,Z,E,...M)=>t.box.add(P+e.x(-E)-e.x(f),Z+e.height(-E)-e.height(f),E,...M)}},s),zi(...c(8.7,f-7.5),t),Si(...c(7.7,f+10),t)}for(let f=0;f<4;f++){const p=i+s()*48,[u,m,r]=c(20+s()*16,p);t.hay.add(u,m+.74,r,3.55,1.87,3.4,255),t.box.add(u,m+2.33,r,.081,1.33,.081,5718823),l.push([u,p,3,4])}}function Pi(i,e,t){const s=o=>new N(e.x(o)-e.width-.31,e.height(o)-e.bank(o)*e.width+.67,-o);for(let o=i;o<i+48;o+=3){const l=s(o),n=s(o+3),c=n.clone().sub(l);t.box.add(l.x,l.y-.32,l.z,.116,.92,.116,8222583);for(const d of[0,.13])t.box.add(l.x+c.x*.5,l.y+c.y*.5+d,l.z-1.5,.093,.13,c.length()+.045,11183260,-Math.atan(c.x/3),Math.atan(c.y/3))}}function Di(i,e,t,s,o){const l=i+24,n=e.x(l)+e.width+6,c=e.y(l,n),d=-l,f=e.id===3,p=e.id===1,u=Math.abs(Math.floor(i/336))%3,m=f?6.8:4.7;s(n,l,m*.49,f?"rock":"wood"),o.push([n,l,4,m]);const r=f?[15718062,14595728,15789017][u]:p?4535855:[9069883,6571051,7880756][u];if(f){t.box.add(n-m*.5-.77,c+.21,d,1.84,.19,6.63,14929849);for(let h=-3;h<=3;h++)t.box.add(n-m*.5-1.6,c+.79,d+h,.048,1.06,.048,4209463);if(t.box.add(n-m*.5-1.6,c+1.31,d,.07,.066,6.1,4405553),u!==2){t.box.add(n+.42,c+4.62,d+.56,m-.94,2.84,4.67,r),t.box.add(n+.42,c+6.03,d+.56,m-.19,.24,5.25,16777215);for(const h of[-.52,1.56])t.box.add(n-m*.5+.84,c+4.62,d+h,.18,1.75,1.91,4543587)}}else{const h=n-m*.5;t.box.add(h-.78,c+.28,d,1.75,.19,6.65,6374963);for(const a of[-1,0,1])t.box.add(h-1.47,c+1.47,d+2.94*a,.14,2.52,.14,r),e.id===4&&t.trunk.add(h-1.47,c-.28,d+2.94*a,.36,1.13,.36,4470058);t.box.add(h-.87,c+2.73,d,2.04,.14,6.8,e.id===0?14872058:5455402,0,0,.15),u!==1&&t.box.add(n+.62,c+4.21,d+1.56,.46,2.09,.51,7031096)}if(t.box.add(n,c+.83,d,m,4.6,6.2,r),t.box.add(n,c+3.18,d,m+1,.29,7,f?15590875:4470057),!f)for(const h of[-1,1])t.box.add(n+h*1.35,c+3.79,d,3.14,.16,7.2,p?2367522:6444358,0,0,-h*.42),e.id===0&&t.box.add(n+h*1.35,c+3.95,d,3.22,.16,7.3,14805749,0,0,-h*.42);for(let h=-1;h<=1;h++)t.box.add(n-m/2-.05,c+1.85,d+h*1.82,.13,1.27,1.54,2432794),t.box.add(n-m/2-.13,c+1.85,d+h*1.82,.05,1.09,1.35,p?1381143:16761975),t.box.add(n-m/2-.18,c+1.85,d+h*1.82,.09,1.14,.07,3286046)}function Ri(i,e,t){const s=[],o=[],l=[],n=[],c=i.width,d=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(r=>c+r-.94),f=[...d.map(r=>-r).reverse(),...Array.from({length:25},(r,h)=>c*(h/12-1)),...d],p=f.length;for(let r=0;r<=t;r++){const h=e+r;for(const a of f){const v=i.x(h)+a,g=s.length/3;s.push(v,i.y(h,v),-h),o.push(a,h),l.push(i.water(h,a),i.ice(h,a),i.defect(h,a)),r&&a!==f[0]&&n.push(g-p-1,g-p,g,g-p-1,g,g-1)}}const u=new We;u.setAttribute("position",new Ze(s,3)),u.setAttribute("uv",new Ze(o,2)),u.setAttribute("surfaceState",new Ze(l,3)),u.setIndex(n),u.computeVertexNormals();const m=u.attributes.normal;for(const r of[e,e+t])for(const[h,a]of f.entries()){const v=i.x(r)+a,g=i.y(r,v+.5)-i.y(r,v-.5),x=i.y(r+.5,v)-i.y(r-.5,v),w=Math.hypot(g,1,x);m.setXYZ((r-e)*p+h,-g/w,1/w,x/w)}return u}function Ci(){const e=new Uint8Array(1048576),t=be(214748),s=new Float32Array(512*512),o=(d,f)=>(d&511)+((f&511)<<9),l=d=>d*d*(3-2*d);for(const[d,f]of[[32,.3],[16,.24],[8,.17],[4,.15],[2,.09],[1,.05]]){const p=512/d,u=Float32Array.from({length:p*p},()=>t()*2-1),m=(r,h)=>u[r%p+h%p*p];for(let r=0;r<512;r++)for(let h=0;h<512;h++){const a=Math.floor(h/d),v=Math.floor(r/d),g=l(h%d/d),x=l(r%d/d),w=m(a,v)*(1-g)+m(a+1,v)*g,k=m(a,v+1)*(1-g)+m(a+1,v+1)*g;s[o(h,r)]+=f*(w*(1-x)+k*x)}}const n=d=>Math.max(0,Math.min(255,Math.round(128+d*127)));for(let d=0;d<512;d++)for(let f=0;f<512;f++){const p=o(f,d);e[4*p]=n((s[o(f+1,d)]-s[o(f-1,d)])*2.65),e[4*p+1]=n((s[o(f,d+1)]-s[o(f,d-1)])*2.65),e[4*p+2]=n(s[p]*1.5),e[4*p+3]=t()*255}const c=new xo(e,512,512);return c.wrapS=c.wrapT=Et,c.generateMipmaps=!0,c.minFilter=wo,c.magFilter=_t,c.needsUpdate=!0,c}function Ai(i){return new X({uniforms:{...i,grains:{value:Ci()}},side:qe,vertexShader:`attribute vec3 surfaceState;varying vec3 state; varying vec3 p,N;varying vec2 coord;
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
    }`})}function At(i){const e=be(i),t=[],s=new N(0,1,0);function o(d,f,p,u,m=4){const r=f.clone().sub(d),h=d.clone().lerp(f,.5),a=new Oe(u,p,r.length(),m,1,!0);a.applyQuaternion(new zo().setFromUnitVectors(s,r.normalize())),a.translate(h.x,h.y,h.z),t.push(a)}let l=new N,n=.023;for(let d=0;d<10;d++){const f=l.clone().add(new N((e()-.5)*.009,.1,(e()-.5)*.01)),p=.014-.00125*d;o(l,f,n,p,10),n=p;for(let u=0;u<(d<2?1:4);u++){const m=l.clone().lerp(f,e()),r=e()*Math.PI*2,h=(.025+e()*.097)*(d<3?.38:1),a=new N(Math.cos(r),e()*.77-.38,Math.sin(r)).multiplyScalar(h),v=m.clone().add(a);if(o(m,v,.0036,85e-5),h>.065){const g=m.clone().lerp(v,.58);a.applyAxisAngle(s,.68).multiplyScalar(.48),a.y+=.011,o(g,g.clone().add(a),.0015,3e-4)}}l=f}const c=Po(t);return t.forEach(d=>d.dispose()),c}const fo=new lt,po=new zo,Li=new N,ji=new N;class qi{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,s,o,l,n,c,d=0,f=0,p=0){po.setFromEuler(new Ko(f,d,p,"YXZ")),fo.compose(ji.set(e,t,s),po,Li.set(o,l,n)),this.items.push([fo.clone(),new Te(c).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new So(this.geo,this.mat,this.items.length);return this.items.forEach(([t,s],o)=>{e.setMatrixAt(o,t),e.setColorAt(o,s)}),e}}function Ui(i){const e=new Xe().load(Ve(4)),t=new X({uniforms:i,vertexShader:`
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
    }`}),s=`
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
    }`,o=new X({uniforms:{...i,wood:{value:Ee("pine_bark-Diffuse",!0)},bump:{value:Ee("pine_bark-nor_gl")},arm:{value:Ee("pine_bark-arm")}},vertexShader:`varying vec3 p,N; varying vec2 st;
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
      }`}),n=new X({uniforms:{...i,plants:{value:new Xe().load(Ve("canopy"))}},vertexShader:s,fragmentShader:J+`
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
    }`}),c=new X({uniforms:{...i,atlas:{value:e}},vertexShader:s,fragmentShader:J+`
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
    }`}),d=new X({uniforms:{...i,atlas:{value:new Xe().load(Ve("grass"))}},vertexShader:s,fragmentShader:J+`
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
    }`}),f=new X({transparent:!0,blending:_o,depthWrite:!1,uniforms:i,vertexShader:s,fragmentShader:J+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(radiance(base),power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),p=new je,u=new xe,m=new Yo(.5,1),r=m.attributes.position;for(let w=0;w<r.count;w++){const k=r.getX(w),T=r.getY(w),A=r.getZ(w),j=1+.14*Math.cos(k*13+A*6)+.085*Math.sin(16*T-A*11);r.setXYZ(w,k*j,T*j,A*j)}const h=m.attributes.normal,a=new N,v=new N;for(let w=0;w<r.count;w++){a.fromBufferAttribute(r,w).normalize();const k=.14*Math.sin(a.x*6.5+a.z*3),T=.085*Math.cos(a.y*8-a.z*5.5);v.set(-6.5*k,8*T,-3*k-5.5*T),v.addScaledVector(a,-a.dot(v)),a.addScaledVector(v,-.53).normalize(),h.setXYZ(w,a.x,a.y,a.z)}const g=qs(),x=w=>[g,new X({uniforms:w.uniforms,vertexShader:Us,fragmentShader:w.fragmentShader,side:qe})];return{crown:x(c),broadleaf:x(n),branches:[At(377),o],snag:[At(521),t],broken:[At(4534),t],foliage:[u,d],post:[p,l],box:[p,t],tree:[u,c],canopy:[u,n],trunk:[new Oe(.21,.5,1,9),o],rock:[m,t],glow:[u,f]}}function Ii(i,e,t){const s=i+21,o=e.x(s)+5.4,l=e.y(s,o),n=-s;t.box.add(o,l+3.1,n,.123,7,.123,4470834),t.box.add(o-.72,l+6.53,n,1.6,.066,.085,4999494,0,0,-.17),t.box.add(o-1.39,l+6.58,n,.59,.15,.23,2366748),t.box.add(o-1.39,l+6.48,n,.47,.06,.2,16763761),t.glow.add(o-1.39,l+6.44,n,6,6,1,16749120),t.glow.add(o-1.39,l+6.45,n,1.35,1,1,16768656)}const Se=48;class Fi{constructor(e){this.u=e,this.scene=new To;const t=fs(e,Ve("routes"));t.layers.enable(Ft),this.scene.add(t),this.reflections=new Fs(e),this.silhouettes=new Map,this.maps=new yi(e),this.types={...Ui(e),...Mi(e)},this.sunDepth=new Ns(e,this.types),this.surface=Ai(e),this.parts=new Map;const s=document.createElement("canvas");s.width=s.height=768,this.ctx=s.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new Bt(s),this.shadowFrom=1/0}clear(){this.sunDepth.valid=!1;for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const s of t.children)s.isInstancedMesh?s.dispose():s.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const s=e*Se,o=be(e*37548271+13656+332*t.id),l=new le;l.add(new $e(Ri(t,s,Se),this.surface)),l.road=t;const n=[];t.obstacles.set(e,n);const c=(u,m,r,h)=>n.push({x:u,s:m,radius:r,material:h}),d=l.lamps=[];if(t.id===0)for(let u=Math.ceil((s-21)/32);u*32+21<s+Se;u++){const m=(u%12+12)%12;m!==4&&m!==9&&m!==10&&d.push(21+u*32)}else t.id!==2&&e%4===0&&d.push(s+21);l.sources=[];for(const u of d){const m=t.x(u)+5.4;c(m,u,.11,"metal"),l.sources.push(new N(m-1.39,t.y(u,m)+6.44,-u))}const f={};for(const[u,m]of Object.entries(this.types))f[u]=new qi(...m);const p=l.shadows=[];for(const u of d)Ii(u-21,t,f);if(t.id!==2&&e%7===2&&Di(s,t,f,c,p),t.id===3)for(let u=s;u<s+48;u+=.42)c(t.x(u)-t.width-.31,u,.065,"rail");t.id===3&&Pi(s,t,f);for(const u of[-1,1]){const m=be(s*71+u*233+415);Is(s,t,f,u),t.id===1&&ki(s,t,f,o,u),t.id===2&&Ti(s,t,f,o,u,p,c);const r=t.profile.count;for(let h=0;h<r;h++){const a=s+o()*Se;let v=1.86+o()**1.32*32;if(t.id===3&&u===-1){if(h>1)continue;v=1.25}t.id===2&&v<15&&Math.abs(e+(u===1?0:3))%6<3&&(v+=15),t.id===0&&(v+=1.38+(u<0&&e%11===5?18:0)),u>0&&e%7===2&&t.id!==2&&Math.abs(a-s-24)<10&&v<12&&(v+=12),t.id===4&&e%6===3&&(v+=8);const g=t.x(a)+u*(t.width+v),x=t.profile.height+o()*t.profile.range,w=t.id===1&&h%3===1,k=t.id===3&&u>0&&h%3===1,T=x*(k?.135:w?.34:t.profile.crown)*(.74+o()*.45),A=t.y(a,g)-.22;c(g,a,x*.013,"wood");const j=.64+o()*.36;if(t.id===1&&v<10&&!w){const U=h%2?f.snag:f.broken,P=h%5===0?x*.46:x;U.add(g,A,-a,x,P,x,2235190,o()*6.28,0,(j-.81)*.44),p.push([g,a,P,.8]);continue}if(t.id===0&&v<13&&h%6===2){f.broken.add(g,A,-a,x*1.08,x*.76,x*1.08,14078922,o()*6,0,(j-.78)*.38),p.push([g,a,x*.76,.51]);continue}if(v<12&&t.id!==3&&(f.branches.add(g,A,-a,x*.61,x*(t.id===4?.77:.69),x*.61,4401441,m()*6),f.trunk.add(g,A+x*.157,-a,x*.027,x*.36,x*.027,3680542)),v<17&&(t.id!==1||w)&&(t.id!==3||k)){const U=t.id===4&&h%7!==0,P=U?new Te(j,1,h%2?.01:.12):new Te(j,j*(t.id===2?.55+.45*m():1),w||k?.05:j);(U?f.broadleaf:f.crown).add(g,A+x*.5,-a,T*(.96+.22*m()),x,T,P,m()*Math.PI)}if(t.id===4&&h%7!==0){f.canopy.add(g,A+x*.48,-a,T,x,1,new Te(j,1,h%2?.01:.12),o()<.5?0:Math.PI),p.push([g,a,x,T]);continue}f.tree.add(g,A+x/2,-a,T,x,1,new Te(j,j*(t.id===2?.55+o()*.45:1),w||k?.05:j),o()>.5?0:Math.PI),p.push([g,a,x,T])}for(let h=0;h<(t.id===2?0:t.id===3?15:36);h++){const a=s+o()*Se,v=t.x(a)+u*(t.width+1.23+o()**2*9),g=.3+o()**2*(t.id===3?1.6:t.id===1?1.35:2.6);if(g>1&&t.id!==0&&c(v,a,.41*g,"rock"),t.id===0){o();continue}f.rock.add(v,t.y(a,v)-.21,-a,g,g*(t.id===4?.68:.91),g*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],o()*3)}if(t.id===4||t.id===0){const h=be(8371*e+u*5363);for(let a=0;a<(t.id===4?81:17);a++){const v=s+48*h(),g=t.x(v)+u*(t.width+1.13+h()**2*7),x=t.id===4?.63+h()**2*3.8:1.05+h()**2*3.42,w=t.y(v,g)+x*(t.id===4?.36:.41);t.id===4?f.canopy.add(g,w,-v,x*(.54+h()*.33),x,1,new Te(.26+h()*.54,1,a%4?.8:.31),h()<.5?0:Math.PI):f.tree.add(g,w,-v,x*.58,x,1,13359854,h()<.5?0:Math.PI)}}if(t.id>=1&&t.id!==4){const h=be((e*33+u)*735859),a=t.id===2;for(let v=0;v<(a?114:t.id===1?62:u>0?34:5);v++){const g=s+h()*Se,x=a?h()**2*5+.42:t.id===1?.91+h()*6:u>0?h()**2*16+1.4:1.55,w=t.x(g)+u*(t.width+x),k=a?.29+h()*.49:t.id===1?.4+h()*.98:.84+h()*1.85,T=t.y(g,w)+k*(a?.27:.115);f.foliage.add(w,T,-g,k*(a?1.52:1.32),k,1,h()>.5?16772825:13548698,h()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&u===-1))for(let h=0;h<Se;h+=12){const a=s+h,v=t.x(a)+u*(t.width+.37),g=t.y(a,v);c(v,a,.056,"post"),f.post.add(v,g+.25,-a,.133,1.32,.133,u===1?16733216:16769925,-Math.atan(t.slope(a)))}}for(const[u,m]of Object.entries(f)){const r=m.mesh();r&&(r.userData.near=["crown","broadleaf","branches"].includes(u),r.layers.enable(Ft),!r.material.transparent&&u!=="foliage"&&r.layers.enable(1),l.add(r))}this.scene.add(l),this.parts.set(e,l)}silhouette(e){if(this.silhouettes.has(e))return this.silhouettes.get(e);const s=this.types[e===4?"canopy":"tree"][1].uniforms[e===4?"plants":"atlas"].value.image;if(!s?.width)return;const[o,l]=[[5,402],[421,294],[722,454],[1178,354],[1,440]][e],n=document.createElement("canvas");n.width=94,n.height=188;const c=n.getContext("2d");return c.drawImage(s,o,0,l,s.height,0,0,94,188),c.globalCompositeOperation="source-in",c.fillStyle="#121a28b4",c.fillRect(0,0,94,188),this.silhouettes.set(e,n),n}shadows(e){const{ctx:t,u:s}=this,o=s.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768);const l=s.quality.value>1?this.silhouette(e.road.id):null;this.shadowFrom=l||s.quality.value<2?e.s:1/0,s.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const n=-o.x/(o.y+.24),c=o.z/(o.y+.24);for(const d of this.parts.values())for(const[f,p,u,m]of d.shadows){if(Math.abs(p-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(f,p,m*.32,m*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(f,p),t.rotate(Math.atan2(c,n));const r=u*Math.hypot(n,c);if(l&&m>1.5&&u>6){t.rotate(Math.PI*.5),t.drawImage(l,-m*.54,-r,m*1.08,r),t.restore();continue}t.fillStyle="#10172782",t.beginPath(),t.ellipse(r*.59,0,r*.41,m*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,r*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,s.shadowTex.value.needsUpdate=!0}update(e,t){this.maps.use(e.road.id);const s=Math.floor(e.s/Se),o=[4,6,8,9][t];this.u.rangeLimit.value=[174,257,342,390][t];const l=Math.cos(e.yaw)<-.3?4:o,n=Math.cos(e.yaw)<.3?o:4;for(const m of this.parts.keys())(m<s-n||m>s+l)&&this.remove(m);for(let m=s-n;m<=s+l;m++)this.parts.has(m)||this.generate(m,e.road);for(const[m,r]of this.parts)for(const h of r.children)h.userData.near&&(h.visible=t>=2&&Math.abs((m+.5)*Se-e.s)<(t===3?102:83));const c=this.u.street.value;let d=0,f=0;for(let m=s-2;m<=s+2;m++)for(const r of this.parts.get(m).sources){const h=r.z+e.s;Math.abs(h)>66||d>=c.length||(c[d++].copy(r),f+=Math.exp(-.019*(h*h+(r.x-e.x)**2)))}for(;d<c.length;)c[d++].set(0,-1e3,0);this.u.lampWarmth.value=f,(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const p=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),u=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(u*768+p)*4]/255}}function Ni(i){const e=be(132),t=new We;t.setAttribute("position",new rt(Float32Array.from({length:3*4500},e),3));const s=new X({uniforms:i,depthWrite:!1,transparent:!0,vertexShader:J+`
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
    }`}),o=new ko(t,s);return o.frustumCulled=!1,o.renderOrder=10,o}class Vi{constructor(e){const t=this.scene=new To;this.camera=new wt(61,1,.018,10),this.rear=new wt(38,3,.1,520),this.target=new De(480,160),this.sides=[new De(240,135),new De(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const s=this.light=new Qo(16772575,5461088,1.8),o=this.rim=new Jo(16761497,2);t.add(s,o,o.target),o.target.position.set(.15,.92,-.61),Object.assign(o.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.002,o.shadow.bias=-24e-5;const l=(y,b=null,_=1973790)=>new so({color:y,map:b,specular:_,shininess:24}),n=(y,b=null)=>new bt({color:y,map:b}),c=Ee("leather_red_02-nor_gl");c.repeat.set(3,1.2);const d=new oo({map:no(),normalMap:c,normalScale:new Ke(.58,.58),roughness:.67}),f=l(2369066),p=l(526602),u=new oo({color:14342351,metalness:.54,roughness:.23});d.bumpMap=d.map,d.bumpScale=48e-5;const m=new es({map:no(!0),roughness:.44,clearcoat:.81,clearcoatRoughness:.22}),r=new so({color:2306892,transparent:!0,opacity:.082,specular:14215935,shininess:95,depthWrite:!1}),h=(y,b,_,S,C,L=t)=>{const I=new $e(y,b);return I.position.set(_,S,C),L.add(I),I},a=(y,b,_,S,C,L,I,$=0,Y)=>h($?new ct(S,C,L,2,$):new je(S,C,L),I,y,b,_,Y),v=(y,b,_,S,C)=>{const L=new N(...y),I=new N(...b),$=L.clone().lerp(I,.5),Y=h(new Oe(_,_,L.distanceTo(I),10),S,...$.toArray(),C);return Y.quaternion.setFromUnitVectors(new N(0,1,0),I.sub(L).normalize()),Y};function g(y,b,_,S,C,L){const I=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let $=1;$<I.length;$++){const Y=([ie,ke])=>[y+S*ie,b+S*ke,_];v(Y(I[$-1]),Y(I[$]),.072*S,C,L)}v([y-S,b-.44*S,_],[y+S,b-.44*S,_],.066*S,C,L),h(new vt(.293*S,32),l(15970131),y+S*.265,b+S*.386,_-5e-4,L)}const x=this.bonnet=new X({uniforms:{...e,forwardScene:{value:null},viewScale:{value:new Ke}},vertexShader:`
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
      }`}),w=new xe(2,1,84,32).rotateX(-Math.PI/2),k=w.attributes.position;for(let y=0;y<k.count;y++){const b=k.getZ(y)+.5,_=k.getX(y),S=_*(.83+.14*b),C=-2.435+1.63*b+.25*_**6*(1-b),L=.782+b*.092-.049*_**2-.107*_**10,I=.014*Math.exp(-Math.abs(Math.abs(S)-.57-.071*C)*38);k.setXYZ(y,S,L+I,C)}w.computeVertexNormals(),h(w,x,.33,0,0),g(.33,.831,-2.36,.033,u),a(.33,.796,-2.36,.042,.022,.04,u);const T=-.57,A=1.095,j=(T+A)/2,U=A-T,P=(y,b,_,S,C,L=0,I=.055)=>a(j,y,b,U-2*I,_,S,C,L);P(.777,-.825,.328,.476,d,.056,.019),P(.793,-.583,.106,.067,m,.008),P(.849,-.581,.012,.074,f),P(.733,-.58,.013,.072,p),P(.668,-.593,.132,.066,d,.022);const Z=l(8486e3);P(.849,-.542,.003,.005,Z,.001),P(.734,-.543,.002,.004,Z,.001),a(.68,.788,-.542,.112,.026,.014,f,.005);for(const[y,b]of[[-.36,.132],[.243,.133],[.386,.133],[.922,.156]]){a(y,.88,-.586,b+.017,.094,.035,f,.012),a(y,.88,-.565,b,.076,.013,p,.006);for(let _=-3;_<=3;_++)a(y,.88+_*.0094,-.557,b-.005,.004,.009,f,.001);for(let _=-2;_<=2;_++)a(y+b*.16*_,.88,-.556,.003,.073,.006,f);a(y,.88,-.548,.024,.009,.012,f,.002),a(y,.882,-.541,.019,.002,.002,Z),a(y,.922,-.565,b-.003,.002,.012,Z),a(y,.845,-.542,b*.45,.008,.009,p,.003),a(y,.845,-.536,.013,.004,.003,Z,.001)}for(let y=-2;y<=2;y++){a(.311+y*.042,.793,-.543,.033,.059,.022,y===0?l(9774613):f,.006);const b=Qe(64,64,S=>{S.fillStyle="#fff",S.font="42px Arial",S.textAlign="center",S.fillText(["▤","↟","△","▱","▥"][y+2],32,48)}),_=n(14667707,b);_.transparent=!0,h(new xe(.021,.022),_,.311+y*.042,.793,-.531)}const E=-.066;a(E,.935,-.669,.456,.247,.242,d,.093),a(E,.94,-.577,.412,.192,.088,p,.044),this.trip=us(),h(new xe(.059,.01475),n(16777215,this.trip.map),E,.927,-.5269),this.dials=[],this.needles=[];for(const[y,b,_]of[[0,0,.068],[1,.1235,.053],[2,-.1235,.053]]){const S=E+b,C=y===0?.957:.943,L=-.528,I=n(16777215,ps(y));this.dials.push(I),h(new vt(_,64),I,S,C,L),h(new Ne(_+.001,.0017,8,64),l(6643541),S,C,L);const $=h(new Gt(_,36,9,0,Math.PI*2,0,Math.PI*.5),r,S,C,L+.005);if($.rotation.x=Math.PI*.5,$.scale.y=.052,y===2)continue;const Y=new le;t.add(Y),Y.position.set(S,C,L+.002),this.needles.push(Y);const ie=new io;ie.moveTo(-.00155,-_*.17),ie.lineTo(.00155,-_*.17),ie.lineTo(6e-4,_*.905),ie.lineTo(-6e-4,_*.905),ie.closePath(),h(new ts(ie),n(16751140),0,0,0,Y),h(new Ne(.0076,95e-5,6,24),u,S,C,L+.0031),h(new vt(.008,24),f,S,C,L+.003)}for(let y=-7;y<=7;y++)a(E+.021*y,.874,-.529,.018,.012,.009,f,.001);for(const y of[-1,1]){const b=E+y*.172;a(b,.88,-.522,.015,.015,.034,p,.006),a(b,.88,-.504,.013,.013,.003,u,.001)}a(E-.157,.856,-.44,.138,.018,.022,f,.006).rotation.z=.15,a(E-.226,.846,-.44,.052,.025,.027,p,.008);const M=new le;t.add(M),M.position.set(E*.84,.912,-.419),M.rotation.x=-.358;const D=this.wheel=new le;M.add(D);const V=new Ne(.179,.017,20,144),G=V.attributes.position;for(let y=0;y<G.count;y++){const b=G.getX(y),_=G.getY(y),S=Math.hypot(b,_),C=Math.atan2(_,Math.abs(b)),L=Math.exp(-((C-.33)**2)/.038),I=Math.exp(-((C-.66)**2)/76e-5),$=(S-.179)*(.28*L-.07*I);G.setXYZ(y,b*(1+$/S),_*(1+$/S),G.getZ(y)*(1+.16*L-.11*I))}V.computeVertexNormals(),h(V,d,0,0,0,D),h(new Ne(.17,.0014,7,112),p,0,0,.014,D);const B=new So(new je(.0015,.004,.0016),l(10061945),152),F=new os;for(let y=0;y<152;y++){const b=y*Math.PI/76;F.position.set(.171*Math.cos(b),.171*Math.sin(b),.0157+.0026*Math.exp(-((Math.atan2(Math.sin(b),Math.abs(Math.cos(b)))-.33)**2)/.038)),F.rotation.z=b+.32,F.updateMatrix(),B.setMatrixAt(y,F.matrix)}D.add(B);for(const y of[-1,1])a(y*.122,-.004,0,.113,.048,.03,d,.013,D).rotation.z=.18*y,a(y*.079,-.102,0,.042,.126,.032,d,.012,D).rotation.z=y*.51;const W=(y,b,_)=>{const S=new ct(.202,.122,.078,6,.036),C=S.attributes.position;for(let L=0;L<C.count;L++){const I=C.getX(L),$=C.getY(L);C.setXYZ(L,I*(1+1.83*$),$-.009*(I/.1)**2,C.getZ(L)-.012*(I/.1)**2)}S.computeVertexNormals(),h(S,y,0,-.025,_,D).scale.set(b,b,.65)};W(d,1.08,.009),W(p,1.02,.013),W(d,.989,.015);for(const y of[-1,1]){const b=a(y*.134,-.001,.015,.053,.025,.008,f,.004,D);b.rotation.z=y*.18;for(let _=-1;_<=1;_++)a(y*.134,-.001+_*.005,.019,.026,.0013,.001,p,0,D).rotation.z=y*.18}g(0,-.001,.041,.023,u,D);const ne=new X({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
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
        }`});h(new xe(1.69,.91),ne,.257,1.212,-.667).rotation.x=.64;for(const y of[-1,1]){const b=y<0?T:A;v([b,.863,-.91],[b*.86,1.63,-.32],.051,d),v([b*1.055,.863,-.91],[b*.92,1.63,-.32],.028,p),a(b,.536,-.25,.134,.772,1.1,d,.024),a(b,.927,-.277,.043,.019,1.16,p,.008),a(b,.915,-.277,.088,.015,1.16,f,.007);const _=new io;_.moveTo(-.9,.916),_.lineTo(-.717,1.121),_.lineTo(-.622,.941),_.lineTo(-.622,.916),_.closePath();const S=new ss(_,{depth:.035,bevelEnabled:!1});S.rotateY(-Math.PI/2),h(S,f,b+.0175,0,0),a(b,.842,-.28,.14,.03,1,m)}const fe=new je(U+.08,.097,.82,32),Ue=fe.attributes.position;for(let y=0;y<Ue.count;y++){const b=Ue.getZ(y);if(b>=0)continue;const _=Ue.getX(y),S=Math.min(1,Math.abs(_)/(_<0?.78:.71));Ue.setZ(y,b*(1.73-.63*S**3))}fe.computeVertexNormals(),h(fe,d,j,1.546,0),P(.387,-.75,.576,.35,p,.012),P(.14,-.24,.09,1.47,p),a(.31,.603,-.548,.264,.14,.088,p,.012),a(.31,.644,-.497,.214,.032,.016,l(5714201),.003),a(.31,.581,-.494,.178,.017,.023,f,.002);const et=(y,b,_,S,C,L)=>{const I=new le;t.add(I),I.position.set(y,b,_),I.rotation.y=L,a(0,0,0,S+.022,C+.023,.042,f,.016,I);const $=(L===0?this.target:this.sides[L>0?0:1]).texture,Y=new vt(1,64,Math.PI/64),{position:ie,uv:ke}=Y.attributes,_e=C*.16;for(let ze=0;ze<ke.count;ze++){const ue=ie.getX(ze),He=ie.getY(ze),ft=Math.sign(ue)*(S/2-_e)+_e*ue,pt=Math.sign(He)*(C/2-_e)+_e*He;ie.setXY(ze,ft,pt);const ut=ft/S+.5;ke.setXY(ze,1-ut,pt/C+.5)}const dt=n(12175830,$);h(Y,dt,0,0,.0215,I)};v([.276,1.522,-.59],[.276,1.397,-.61],.017,p),et(.276,1.399,-.61,.236,.065,0);for(const y of[-1,1]){const b=y<0?T:A,_=b+y*.19,S=y<0?-.794:-.704;v([b,.967,-.704],[_,1.008,S-.01],.021,f),et(_,1.078,S,.191,.107,y<0?.52:-.64)}t.traverse(y=>{!y.material?.isMeshPhongMaterial&&!y.material?.isMeshStandardMaterial||(y.receiveShadow=!0,y.castShadow=y.geometry.type==="CylinderGeometry"||y.parent===D)})}draw(e,t,s,o,l,n,c,d,f,p,u){const{camera:m,rear:r}=this,h=[300,480,660,864][c];if(this.target.width!==h&&(this.target.setSize(h,h/3),this.nextMirror=0),l.clockT.value>=this.nextMirror){this.nextMirror=l.clockT.value+1/[10,18,30,40][c];const x=o.road.grade(o.s)*Math.cos(o.yaw)+o.pitch;r.aspect=3,r.updateProjectionMatrix(),r.position.copy(s.position),r.rotation.set(-Math.atan(x)-.05,Math.PI-o.yaw,-o.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,r);const w=this.turn===0;for(let k=0;k<2;k++){if(!w&&k!==this.turn%2)continue;const T=k===0?-1:1,A=this.sides[k],j=[144,216,304,432][c];A.setSize(j,j*9/16),r.aspect=16/9,r.updateProjectionMatrix(),r.position.copy(s.position),r.position.x+=T*.94*Math.cos(o.yaw),r.position.z+=T*.94*Math.sin(o.yaw),r.position.y-=.18,r.rotation.set(-Math.atan(x)-.092,Math.PI-o.yaw+T*.31,-o.roll,"YXZ"),e.setRenderTarget(A),e.render(t.scene,r)}this.turn++,e.setRenderTarget(null)}this.lean=ge(this.lean,o.roll*d,5,n),m.position.set(-this.lean*.59,1.23+o.bump*.007*d,o.pitch*.5*d),m.rotation.set(-.136-o.pitch*.29*d,-this.lean*1.35-f,-this.lean*.7,"YXZ"),m.aspect=s.aspect,m.fov=s.fov,m.updateProjectionMatrix(),this.bonnet.uniforms.forwardScene.value=u,this.bonnet.uniforms.viewScale.value.set(m.projectionMatrix.elements[0],m.projectionMatrix.elements[5]),this.wheel.rotation.z=-o.angle*14.2,this.needles[0].rotation.z=2.29-4.58*o.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*o.rpm/7e3,this.trip.update(o,l.beams.value,l.tod.value!==0),this.light.intensity=[2.6,1.6,.48][l.tod.value];const a=o.road.id===1?.6+.27*Math.sin(o.s*.36+l.clockT.value*3.1)+.1*Math.sin(13*l.clockT.value):0,v=l.tod.value!==0?l.lampWarmth.value:0;this.light.color.setRGB(1,.85-.48*a-.4*v,.74-.57*a-.39*v),this.light.intensity+=1.4*v+1.13*a;for(const x of this.dials)x.color.set(l.tod.value===2?16755560:l.beams.value?16768434:16777215);this.rim.position.copy(l.sun.value).applyAxisAngle(this.scene.up,o.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=c===3,e.shadowMap.enabled=c===3,this.rim.intensity=[2.8,1.5,.4][l.tod.value]*(1-l.shade.value*.62),this.rim.color.setRGB(...l.sunlight.value.toArray()),e.setRenderTarget(p);const g=e.getClearAlpha();e.setClearAlpha(0),e.render(this.scene,m),e.setClearAlpha(g),e.setRenderTarget(null)}}class Ei{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const s=e.createDynamicsCompressor();t.connect(s).connect(e.destination);const o={};function l(u,m,r,h,a="motor"){const v=e.createGain(),g=e.createBiquadFilter();return v.gain.value=0,g.type=m,g.frequency.value=r,g.Q.value=h,u.connect(g).connect(v).connect(o[a]),u.start(),{gain:v.gain,freq:g.frequency,pitch:u.frequency}}this.bus=o;for(const u of["motor","road","wind","environment","impact"]){const m=e.createGain();m.connect(t),this.bus[u]=m}const n=e.createOscillator();n.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=l(n,"lowpass",420,.75);const c=e.createOscillator();c.type="triangle",this.low=l(c,"lowpass",180,.5);const d=e.createBuffer(1,e.sampleRate*3,e.sampleRate),f=d.getChannelData(0);for(let u=0;u<f.length;u++)f[u]=Math.random()*2-1;function p(u,m=1,r="environment"){const h=e.createBufferSource();return h.buffer=d,h.loop=!0,h.playbackRate.value=.93+Math.random()*.14,l(h,"bandpass",u,m,r)}this.wind=p(230,1.15,"wind"),this.tires=p(390,.94,"road"),this.skid=p(690,6,"road"),this.env=p(300,.8),this.boost=p(120,.85,"motor"),this.noise=d,this.air=p(3300,1.3)}mix(e){if(this.ctx)for(const[t,s]of Object.entries(this.bus))s.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,s=t.createBufferSource(),o=t.createGain(),l=t.createBiquadFilter();s.buffer=this.noise,l.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,l.Q.value=2,s.connect(l).connect(o).connect(this.bus.impact),o.gain.setValueAtTime(R(e.speed/12),t.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),s.start(),s.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const s=(r,h)=>r.setTargetAtTime(h,this.ctx.currentTime,.051),o=R(e.speed/38),l=e.rpm/60,n=e.throttle,c=e.road,d=Math.max(...e.wheels.map(r=>Math.abs(r.slip||0))),f=e.wheelspin*(c.id===1||c.id===3?.75:.26),p=Math.max(f,R((d-.066)*3.6+e.slide))*R(o*5);s(this.engine.pitch,l*(1+.004*Math.sin(13*t))),s(this.engine.gain,.102+.178*n+.105*o),s(this.engine.freq,115+l*(3+n*4.5)),s(this.low.pitch,l*1.5),s(this.low.gain,.08+.086*n),s(this.boost.freq,l*3.1),s(this.boost.gain,.095*n),s(this.wind.gain,o**1.45*.185),s(this.wind.freq,142+o*155);const u=e.wheels[0].material,m={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[u]??165;s(this.tires.freq,m+o*196+c.rough*135),s(this.tires.gain,(.08+.098*c.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(o)),s(this.skid.gain,p*(c.id===0?.16:.265)),s(this.skid.freq,c.id===0?405:880+Math.sin(19*t)*34),s(this.env.freq,[360,130,670,244,690][c.id]+27*Math.sin(t*.61)),s(this.env.gain,[.062,.31,.043,.125,.105][c.id]*(.72+.24*Math.cos(t*1.47))),s(this.air.freq,c.id===4?3700+450*Math.sin(t*21):2750),s(this.air.gain,c.id===4?.032*Math.max(0,Math.sin(t*12)):c.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const Gi={camera:'<rect x="2" y="6" width="20" height="15" rx="4"/><circle cx="12" cy="13.5" r="4"/><path d="M8 6l1-3h6l1 3"/>',wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function K(i){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+Gi[i]+"</svg>"}const st=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],uo={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},Lt=["День","Вечер","Ночь"],Bi=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары · ближний, дальний, выкл.","L"],["Дворник","V"],["Омыватель","Shift + V"],["Камера из салона / снаружи","C"],["Снаружи · расстояние","Колесо мыши"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],z=i=>document.getElementById(i),ve=(i,e,t,s=!1)=>`<button id="${i}" title="${t}" aria-label="${t}" class="tool">${K(e)}${s?"<span>"+t+"</span>":""}</button>`,jt=(i,e)=>`<button data-index="${i}">${e}</button>`;function Oi(i){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${xi}" alt="">Ponyatnenko</div>
        <nav>${ve("help","keyboard","Управление",!0)}${ve("audio","audio","Звук")}${ve("settings","settings","Настройки")}${ve("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${K("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${K("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Lt.map((a,v)=>jt(v,K(["sun","sunset","moon"][v])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${K("right")}</button>${ve("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${st.map(([a],v)=>jt(v,`<div class="pic" style="background-position:${v%2*100}% ${Math.floor(v/2)*100}%"></div><span>${a}</span><b>${K("tick")}</b>`)).join("")}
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
        ${Bi.map(([a,...v])=>"<div>"+a+"<span>"+v.map(g=>"<kbd>"+g+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для дрифта выберите «Ралли» в настройках стабилизации. В повороте коротко нажмите ручник. Поддерживайте занос газом и поворачивайте руль в сторону заноса. Для выхода плавно сбросьте газ и выровняйте руль.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((a,v)=>jt(v,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(uo).map(([a,v])=>`<label for="${a}">${v}</label><input type="range" id="${a}" min="0" max="100">`).join("")}
        <label for="fov">Угол обзора <output id="degrees"></output></label>
        <input id="fov" type="range" min="54" max="84" step="1">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,fov:68,shake:80,muted:!1,photo:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{photo:a,playing:v,current:g,route:x,time:w,update:k,...T}=e;try{localStorage.setItem("horizon.options",JSON.stringify(T))}catch{}i.settings(e)},s=(a,v)=>{for(const[g,x]of[...z(a).children].entries())x.setAttribute("aria-pressed",String(g===v))},o=()=>{const[a,v,g,x,w]=st[e.route];z("route").textContent=a,z("place").textContent=v,z("surface").textContent=g;const k=w[e.time];z("temp").innerHTML=K(e.route===3&&e.time===2?"moon":x)+(k<0?"−":"+")+Math.abs(k)+" °C",z("cover").style.backgroundImage="url("+Ve(e.route===4?"jungle":e.route)+")",z("cover").className=["day","","night"][e.time],z("degrees").value=e.fov+"°",s("routes",e.route),s("times",e.time),s("graphics",e.quality);const T=e.current===e.route;z("start").firstChild.textContent=T?"Продолжить":"Начать поездку",z("reset").hidden=!T,z("audio").innerHTML=K(e.muted||!e.volume?"muted":"audio")};function l(a){z("modalTitle").textContent=a?"Управление":"Настройки",z("controls").hidden=!a,z("options").hidden=a,z("modal").showModal()}z("modal").onclick=a=>{a.target===z("modal")&&z("modal").close()},z("close").onclick=()=>z("modal").close(),z("help").onclick=()=>l(!0),z("settings").onclick=()=>l(!1);for(const a of["assist","lens"])z(a).selectedIndex=e[a],z(a).onchange=()=>{e[a]=z(a).selectedIndex,t()};for(const a of["volume","fov","shake",...Object.keys(uo)])z(a).value=e[a],z(a).oninput=v=>{e[a]=Number(v.target.value),a==="volume"&&(e.muted=!1),t(),o()};for(const[a,v]of[["routes","route"],["times","time"],["graphics","quality"]])for(const g of z(a).children)g.onclick=()=>{e[v]=Number(g.dataset.index),o(),a==="graphics"&&t()};const n=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,z("volume").value=65),e.playing&&i.volume(e.muted?0:e.volume/100),t(),o(),e.playing&&d(e.muted?"Звук выключен":"Звук включён")};let c;function d(a){z("notice").textContent=a,clearTimeout(c),c=setTimeout(()=>z("notice").textContent="",1650)}async function f(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{d("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=K(document.fullscreenElement?"collapse":"expand")}),z("full").onclick=f,z("audio").onclick=n;function p(a=!1){z("paused").close(),i.play(e,a||e.current!==e.route),e.playing=!0,e.current=e.route,z("menu").hidden=!0,z("hud").hidden=!1,document.activeElement?.blur()}function u(){e.playing&&(e.playing=!1,i.pause(),o(),z("journey").textContent=st[e.route][0]+"  ·  "+Lt[e.time]+"  ·  "+z("kmh").textContent+" км/ч",z("hud").hidden=!0,z("paused").showModal())}function m(a){e.photo=a,z("photoBar").hidden=!a,a&&z("paused").close(),i.photo(a),a||z("paused").showModal()}z("photo").onclick=()=>m(!0),z("leavePhoto").onclick=()=>m(!1),z("savePhoto").onclick=i.capture,z("resume").onclick=()=>p(),z("adjust").onclick=()=>l(!1),z("keys").onclick=()=>l(!0),z("again").onclick=()=>p(!0),z("rescue").onclick=()=>{i.recover(),p(),d("Машина на дороге")},z("home").onclick=()=>{z("paused").close(),z("menu").hidden=!1},z("paused").oncancel=a=>{a.preventDefault(),p()},z("pause").onclick=u,z("wipe").onclick=a=>i.wipe(a.shiftKey);const r=()=>{const a=i.view();z("camera").classList.toggle("on",a),z("wipe").hidden=a,d(a?"Вид снаружи · потяните для обзора":"Вид из салона")};z("camera").onclick=r;const h=()=>d(["Фары выключены","Ближний свет","Дальний свет"][i.lights()]);z("lamp").onclick=h,z("start").onclick=()=>p(),z("reset").onclick=()=>p(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=v=>{a.setPointerCapture(v.pointerId),i.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{i.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{if(!(z("modal").open||a.metaKey||a.altKey||a.ctrlKey)&&!(a.repeat||z("paused").open)){if(e.photo){a.code==="Escape"&&(a.preventDefault(),m(!1));return}a.code==="KeyF"?f():a.code==="KeyM"?n():e.playing?(a.code==="Escape"?u():a.code==="KeyC"?r():a.code==="KeyV"?(i.wipe(a.shiftKey),a.shiftKey&&d("Омыватель")):a.code==="KeyR"?(i.restart(),d("С начала маршрута")):a.code==="KeyH"?z("hud").hidden=!z("hud").hidden:a.code==="KeyL"?h():a.code==="KeyT"?(e.time=(e.time+1)%3,i.time(e.time),d(Lt[e.time])):i.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?p():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(e.route=(e.route+(a.code==="ArrowRight"?1:st.length-1))%st.length,o())}}),addEventListener("keyup",a=>i.key(a.code,!1)),addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),o(),t(),e.update=(a,v)=>{const g=String(Math.round(a.speed*3.6)),x=a.reverse?"R":"D"+a.gear;z("kmh").textContent!==g&&(z("kmh").textContent=g),z("gear").textContent!==x&&(z("gear").textContent=x),z("lamp").classList.toggle("on",!!v)},e}const de=new is({antialias:!0,powerPreference:"high-performance"});de.shadowMap.type=as;document.body.prepend(de.domElement);const O=hs(),Q=new Fi(O),Ot=Ni(O);Q.weather=Ot;Q.scene.add(Ot);const he=new Ps(de,O),Wt=new Ds(Q.scene,O),$t=new Rs(Q.scene),oe=new wt(61,1,.15,520),Me=new Vi(O),q=new js(new Do),Ae=new Ei;let Mt={},Fe=0,Nt=0,xt=0,Le=1,nt=0,mo=1;const Je=de.domElement;let it=null,pe=!1,we,Ye=0,ye=.58,Ge=.28,Be=6.25;function qt(){return Ye=0,pe=!pe,he.lens.valid=!1,we||(we=new ys(Q,O)),we.root.visible=!1,we.next=0,Me.nextMirror=0,Me.turn=0,ht(),Pe=0,ye=.58,pe}Je.onwheel=i=>{(se.playing||se.photo)&&pe&&(Be=R(Be+i.deltaY*.007,4.4,9))};let re=null,Pe=0,Ht=0;Je.onpointerdown=i=>{!se.playing&&!se.photo||re||(Je.setPointerCapture(i.pointerId),re={id:i.pointerId,x:i.clientX,y:i.clientY,orbit:ye,elevation:Ge,pan:Pe})};Je.onpointermove=i=>{if(re?.id===i.pointerId&&pe){ye=re.orbit+(i.clientX-re.x)*6/innerWidth,Ge=R(re.elevation+(i.clientY-re.y)*2/innerHeight,.034,1.27);return}re?.id===i.pointerId&&(Ht=R(re.pan+(i.clientX-re.x)*1.45/innerWidth,-.69,.67))};function ht(){re=null,Ht=0}Je.onlostpointercapture=ht;function Vt(){oe.aspect=innerWidth/innerHeight;const i=innerWidth*innerHeight;mo=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][Le]/i),[.83,1.15,1.6,2][Le]),de.setPixelRatio(mo),de.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{(se.playing||se.photo)&&Vt()});function vo(i){we&&(we.next=0),ds(O,q.road,i),O.beams.value=+(i!==0),Q.shadowFrom=1/0,Me.turn=0,Me.nextMirror=0}function go(){ht(),Pe=0,$t.reset(),he.reset(),Wt.reset(),q.reset(),Fe=0,we&&(we.next=0),xt=0,nt=Ye=0,Mt={},Me.turn=0,Me.nextMirror=0,Me.lean=0}const se=Oi({view:qt,photo(i){i?(it={exterior:pe,orbit:ye,elevation:Ge,distance:Be},pe||qt(),Vt(),ye=.72,Ge=.21,Be=5.95):it&&(it.exterior||qt(),{orbit:ye,elevation:Ge,distance:Be}=it,it=null,ht(),kt(0))},capture(){kt(0),Je.toBlob(i=>{if(!i)return;const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Horizon-"+q.road.id+"-"+Math.round(q.distance)+"m.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),15e3)})},wipe(i=!1){he.wipe(i)},recover(){$t.reset(),he.lens.valid=!1,q.recover(),Wt.reset(),nt=Ye=Pe=Me.nextMirror=Me.lean=0},play(i,e){e&&(Q.clear(),q.road=new Do(i.route),go()),(e||i.time!==O.tod.value)&&vo(i.time),Vt(),Ot.geometry.setDrawRange(0,Math.floor(q.road.profile.particles*[.32,.64,.86,1][Le])),Q.update(q,Le),Ae.play(),Ae.mix(i),Ae.volume(i.muted?0:i.volume/100),Nt=performance.now()},pause(){ht(),Mt={},Ae.volume(0)},volume(i){Ae.volume(i)},lights(){return O.beams.value=(O.beams.value+1)%3,O.beams.value},settings(i){q.assist=i.assist,Le!==i.quality&&(Q.shadowFrom=1/0),Le=O.quality.value=i.quality,Ae.mix(i)},key(i,e){Mt[i]=e},time:vo,restart:go});function kt(i){const{x:e,s:t,yaw:s,road:o}=q,l=se.shake/100*(se.lens===2?1.23:1),n=l*((o.rough+.8*q.off)*R(q.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+q.bump*.024*Math.sin(58*Fe));oe.position.set(e,o.y(t,e)+1.31+n+q.heave*.32*l,-t),nt=ge(nt,q.roll*1.35+.24*Math.atan2(q.v,Math.max(3,Math.abs(q.u))),5,i),Pe=ge(Pe,Ht,re?15:6,i),oe.rotation.set(Math.atan(o.grade(t)*Math.cos(s)+o.bank(t)*Math.sin(s))-.136+(q.pitch+n*.33)*l,-s-nt*l-Pe,q.roll*l+o.bank(t),"YXZ"),oe.fov=se.fov+R((q.speed-14)/27)*6+R(1.38-oe.aspect)*14,oe.updateProjectionMatrix(),O.eye.value.copy(oe.position),O.facing.value.set(Math.sin(s),-Math.cos(s)),O.grade.value=o.grade(t)*Math.cos(s)+o.bank(t)*Math.sin(s)+q.pitch,O.roll.value=q.roll+o.bank(t),O.clockT.value=Fe,Q.update(q,Le),Q.maps.update(i),Q.sunDepth.draw(de,Q),$t.update(q,Fe);const c=q.events;for(const d of c)d.type==="hit"&&Ae.impact(d);if(Wt.update(i,c),he.update(i,se,q,O,c),c.length=0,he.u.outside.value=Number(pe),pe){if(!se.photo&&q.speed>1&&!re&&(ye=ge(ye,Math.round(ye/(2*Math.PI))*2*Math.PI,1.6,i)),we.update(de,Q,q,O,Fe,he.u.blade.value),!se.photo){const r=Math.atan2(q.v,Math.max(4,q.u)),h=re?0:R((q.u-2)/6);Ye=ge(Ye,h*R(r*.88,-.55,.55),6.5,i)}const d=ye-s-(se.photo?0:Ye),f=we.root.position,p=Be*Math.cos(Ge),u=f.x+Math.sin(d)*p,m=f.z+Math.cos(d)*p;oe.position.set(u,Math.max(o.y(-m,u)+.38,f.y+.81+Math.sin(Ge)*Be),m),oe.lookAt(f.x,f.y+.79,f.z),oe.fov=R(40+Math.max(0,1.47-oe.aspect)*47+q.speed*.32,40,100),oe.updateProjectionMatrix()}he.u.pan.value=Pe,O.chase.value=Number(pe),Q.reflections.draw(de,Q,oe,q,i),he.draw(de,Q,oe,i),O.reflectionOn.value=0,O.chase.value=0,pe||Me.draw(de,Q,oe,q,O,i,Le,l,Pe,he.lens.cabin,he.lens.world.texture),he.lens.compose(de,oe),se.update(q,O.beams.value),i>0&&Ae.update(q,Fe)}function Co(i){if(se.playing){const e=R((i-Nt)/1e3,0,.1);for(Nt=i,xt+=e,Fe+=e;xt>=1/120;)q.step(1/120,Mt),xt-=1/120;kt(e)}se.photo&&kt(0),requestAnimationFrame(Co)}requestAnimationFrame(Co);
