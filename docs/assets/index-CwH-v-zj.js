import{B as kt,a as Ot,D as se,M as ut,b as Kt,c as zt,d as ie,R as ae,e as ne,L as re,f as ce,V as At,g as q,S as le,h as D,i as de,T as bt,A as Ht,j as yt,C as he,P as et,k as pt,F as Pt,l as fe,Q as ue,E as pe,m as me,n as Vt,I as ve,o as Zt,p as Xt,G as J,q as ge,r as xe,s as wt,W as be,N as ye,H as we,t as Me,u as Rt,v as ke,w as ze,x as Se,y as Ce}from"./three-BcV_qQdw.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const z=(a,t=0,e=1)=>Math.min(e,Math.max(t,a)),Yt=(a,t,e)=>a+(t-a)*e,N=(a,t,e,i)=>Yt(a,t,1-Math.exp(-e*i)),ot=a=>()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),{sin:W,cos:it,abs:_e}=Math;class Qt{constructor(t=0){this.id=t,this.grip=[.58,.94,.74,1.05][t],this.width=[4.3,4.05,3.8,4.6][t],this.rough=[.6,.24,1,.15][t],this.scale=[1,1.14,.91,1.27][t]}x(t){const e=t/this.scale;return this.scale*(20*it(e*.019)+6.5*it(e*.036+this.id)+32*W(e*.008+this.id)+2.4*W(e*.053))}slope(t){return(this.x(t+.2)-this.x(t-.2))*2.5}height(t){return 3.2*it(t*.014+this.id)+.72*W(t*.037)+1.2*it(t*.023)}grade(t){return(this.height(t+.2)-this.height(t-.2))*2.5}bank(t){return .022*W(t*.033+this.id)}y(t,e){const i=e-this.x(t),o=_e(i),s=Math.max(0,o-this.width);let l=this.height(t)+this.bank(t)*z(i,-6,6);if(!s)return l;if(this.id===3&&i<0)return l-Math.max(0,s-1)*1.5;const h=W(t*.46+o)*.13+W(.11*t-o*.63)*.28+W(.026*t+o*.31)*.46,r=this.id===3?.6:this.id===2?.012:.13,c=this.id===0?.68+.21*W(.2*t):.06;return l+z(s*.9)*(h*(this.id===2?.34:1)+c)+Math.max(0,s-3)*r*(1+W(t*.05+i*.1)*.44)}}class Te{constructor(t){this.count=260;const e=new kt;this.points=new Ot(new Float32Array(this.count*36),3),this.points.setUsage(se),e.setAttribute("position",this.points),this.mesh=new ut(e,new Kt({color:1053213,transparent:!0,opacity:.28,side:zt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,t.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(t){if(t.distance-this.distance<.42)return;this.distance=t.distance;const{x:e,s:i,yaw:o,road:s}=t,l=Math.cos(o),h=Math.sin(o),r=s.id===0||s.id===2,c=z(t.slide+Math.abs(t.v)*.25);if(!r&&c<.38){this.previous=null;return}const f=[];for(const u of[-.89,-.67,.67,.89]){const n=e+l*u-h*1.38,d=i-h*u-l*1.38;f.push([n,s.y(d,n)+.012,-d])}if(this.previous){let u=this.index*12;for(const n of[0,2])for(const[d,m]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const p=(d?f:this.previous)[m+n];this.points.setXYZ(u++,...p)}this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previous=f}}const{abs:V,sign:Y,cos:Ft,sin:Nt,atan2:vt,tanh:Dt}=Math,gt=[490,300,208,157,122];class Le{constructor(t){this.road=t,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0})}get speed(){return Math.hypot(this.u,this.v)}step(t,e){const i=this.road,o=V(this.u),s=e.Space,l=e.KeyA||e.ArrowLeft,h=e.KeyD||e.ArrowRight,r=e.KeyW||e.ArrowUp,c=e.KeyS||e.ArrowDown,f=+!!h-+!!l;c&&!r&&this.u<.18&&(this.reverse=!0),r&&this.u>-.18&&(this.reverse=!1);const u=(this.reverse?r:c)||r&&c,n=(this.reverse?c:r)&&!u;this.braking=u||s?1:0,this.throttle=N(this.throttle,n?1:0,10,t),this.steer=N(this.steer,f,f?5.8:9,t);const d=this.steer*(.46/(1+.012*o*o)+.047);this.off=z((V(this.x-i.x(this.s))-i.width+1.14)*1.5);const m=i.grip*(1-.42*this.off),p=Math.max(o,3.2),L=vt(this.v+1.29*this.omega,p)-d*z(this.u/3,-1,1),b=vt(this.v-1.51*this.omega,p);this.slide=N(this.slide,s?1:0,s?12:3.6,t);const k=-m*6.3*Dt(10*L/m),C=1-.81*this.slide-.18*this.throttle*z(V(b)*6),H=-m*5.9*C*Dt(11*b/m),$=k+H,v=(1.29*k-1.51*H)/1.52;let x=this.omega+(v-this.omega*(1.38+2*this.off))*t;x=Yt(this.u*d/2.8,x,z((o-1)/3));const y=vt(this.v,p);x+=y*z((V(y)-.075)*5)*t*(s?2:10)*Y(this.u),this.omega=z(x,-1.65,1.65);const w=this.throttle*(this.reverse?-3.3:Math.min(7*m,6.6/(1+.035*o)))*(1-.9*this.slide),T=.23+.00125*o*o+this.off*(.85+.017*o*o)+(u?10*m:0)+(s?4.7:0);this.u+=(w+this.omega*this.v-i.grade(this.s)*z(o)*8)*t,this.u=Y(this.u)*Math.max(0,V(this.u)-t*T),this.u=z(this.u,-8.5,50),this.v+=($-this.u*this.omega-this.v*(.21+this.off))*t,this.v*=Math.min(1,o*.3+.1),this.yaw+=this.omega*t,this.x+=(Nt(this.yaw)*this.u+Ft(this.yaw)*this.v)*t,this.s+=(Ft(this.yaw)*this.u-Nt(this.yaw)*this.v)*t,this.distance+=this.speed*t,this.bump=N(this.bump,0,5,t);const S=this.x-i.x(this.s),M=i.width-.46;if(V(S)>M){this.x=i.x(this.s)+Y(S)*M;const P=Math.atan(i.slope(this.s))-Y(S)*Y(this.u)*.32;this.yaw=N(this.yaw,P,7,t),this.v*=Math.exp(-14*t),this.omega*=Math.exp(-10*t),this.u*=Math.exp(-1.5*t*z((o-6)/6)),this.bump=z(o*.07)}this.roll=N(this.roll,z($*.005,-.05,.05),5,t),this.pitch=N(this.pitch,(w-(u?7:0))*z(o/2)*.003,6,t),this.gear<5&&gt[this.gear-1]*o>5550&&this.gear++,this.gear>1&&gt[this.gear-1]*o<2260&&this.gear--,this.rpm=N(this.rpm,z(o*gt[this.gear-1]+this.throttle*(400+2300*this.slide),840+this.throttle*480,6500),9,t)}}const qe=a=>new q(...a.match(/../g).map(t=>parseInt(t,16)/255)),Ae=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","291d23 c85d38 81433b ff6829","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"]];function Pe(){const a=ot(5482),t=new ie(Uint8Array.from({length:256*256},()=>a()*255),256,256,ae);t.wrapS=t.wrapT=ne,t.generateMipmaps=!0,t.magFilter=re,t.minFilter=ce,t.needsUpdate=!0;const e={};for(const[i,o]of Object.entries({noiseTex:t,sun:new q,eye:new q,facing:new At,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new At}))e[i]={value:o};return e}function Re(a,t,e){const i=t.id,[o,s,l,h]=Ae[i][e].split(" ").map(qe),r=[.77,[-.04,-.48,-.37,-.63][i],-.31][e];a.sun.value.set(r,[.69,.105,.32][e],-1).normalize(),a.zenith.value=o,a.mist.value=s,a.ambient.value=l,a.sunlight.value=h,a.density.value=[.01,.023,.0075,.0052][i]*[.78,1,1.21][e],a.region.value=i,a.tod.value=e,a.halfWidth.value=t.width}const j=`
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
  uniform float region,tod,density,clockT,beams,halfWidth;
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
    float spread=side/(1.1+max(along,0.)*.39);
    float dist=length(dp);
    float cut=smoothstep(-.4,.15,-dp.y+.025*along+.15);
    float head=beams*cut*smoothstep(.5,3.,along)*exp(-spread*spread*2.)*exp(-.037*dist);
    vec3 glow=head*vec3(1.,.92,.74)*(tod==0.?.32:tod==1.?.66:1.24);
    if(region==0. && tod!=0.){
      float z=mod(-p.z-21.+24.,48.)-24.;
      float x=p.x-(20.*cos((p.z+z)*.019)+6.5*cos((p.z+z)*.036)-32.*sin((p.z+z)*.008)-2.4*sin((p.z+z)*.053));
      glow+=vec3(.43,.23,.095)*exp(-.026*(z*z+(x-4.)*(x-4.)));
    }
    if(region==1.)glow+=vec3(.76,.19,.02)*smoothstep(.22,.88,n(p.xz*.08+clockT*.028));
    return glow;
  }
  vec3 haze(vec3 c,vec3 p){
    vec3 dp=p-cameraPosition;
    float d=length(dp);
    vec3 dir=dp/d;
    float f=d*density;
    vec3 fog=air(dir);
    if(region==1.){
      float smoke=fb(p.xy*.055+p.z*.038+vec2(-.18,-.34)*clockT);
      fog*=.59+.87*smoke;
      f*=.58+smoke;
    }
    return mix(c,fog,1.-exp(-f*(.57+f*.42)));
  }
`;function Fe(a){const t=new ut(new le(440,32,20),new D({uniforms:a,side:de,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:j+`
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
        cloud=fb(d.xy*6.+d.z*3.+vec2(-.044,-.1)*clockT+cloud*1.6);
        c=mix(air(d)*1.45,zenith*.46,smoothstep(.18,.73,cloud+y*.35));
      }else{
        c=mix(c,tint,smoothstep(.42,.77,cloud)*smoothstep(.0,.24,y));
        if(tod==2.)c+=smoothstep(.998,1.,hash(floor(d.xy*620.)))*smoothstep(.0,.4,y)*.75;
      }
      float disc=tod==1.?.031:.021;
      c+=sunlight*(.34*exp(-s*6.)+.47*exp(-s*24.)+1.9*(1.-smoothstep(disc,disc+.002,s)))*(tod==2.?.48:1.);
      float a=atan(d.x,-d.z);
      for(int i=0;i<3;i++){
        float k=float(i);
        float h=fb(vec2(a*6.,8.+3.*k))*.29+fb(vec2(a*48.,k*2.))*.035-.08-.038*k;
        if(region==3.)h*=smoothstep(-1.3,-.05,d.x);
        if(region==2.)h*=.43;
        if(region==1.)h*=.33;
        vec3 hills=mix(air(d),zenith,.18+k*.14)+sunlight*.15*halo(d);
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}const Ne=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,De=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,je=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,$e=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Ie=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,We=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,Ue=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Ee=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Be="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",Ge=Object.assign({"./art/0.webp":Ne,"./art/1.webp":De,"./art/2.webp":je,"./art/3.webp":$e,"./art/4.webp":Ie,"./art/grass.webp":We,"./art/house.webp":Ue,"./art/routes.webp":Ee}),ct=a=>Ge["./art/"+a+".webp"];function Oe(a){const t=new bt().load(ct("house"));t.anisotropy=4;const e=new D({uniforms:a,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:zt,blending:Ht,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){p=(instanceMatrix*vec4(position,1.)).xyz;coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:j+`
    varying vec3 p;varying vec2 coord;
    void main(){
      float t=clockT;
      vec2 q=vec2(p.x*.61+p.z,p.y);
      float billow=fb(q*.43-vec2(.36,t*.87));
      vec2 adv=vec2(q.x-.28*q.y+billow*2.,p.y*.65-t*1.6);
      float plasma=fb(adv*1.7)+.33*fb(adv*4.+billow*2.);
      float h=coord.y;
      float shape=1.-smoothstep(.2,.52,abs(coord.x-.5));
      float flame=max(0.,plasma+billow*.54-h*1.4-.35)*shape;
      float haze=shape*(1.-h)*(.32+billow*.7);
      float hot=smoothstep(.15,.55,flame);
      vec3 c=vec3(1.,.142,.012)*haze+vec3(1.,.4,.05)*hot+vec3(1.,.93,.35)*smoothstep(.42,.78,flame);
      gl_FragColor=vec4(c,.86*exp(-distance(cameraPosition,p)*.018));
    }`}),i=new D({uniforms:{...a,atlas:{value:t}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:j+`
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
    }`});return{hut:[new pt,i],fire:[new et,e],hay:[new he(.5,.8,4,10),i],wheel:[new yt(.435,.065,5,20),i]}}function Ke(a,t,e,i,o){for(let s=0;s<14;s++){const l=a+i()*48,h=t.x(l)+o*(8+i()*18),r=4+i()**2*14,c=t.y(l,h);e.fire.add(h,c+r*.39,-l,9+i()*12,r,1,16777215,o*.95),e.glow.add(h,c+r*.36,-l,24,17,1,16727816)}}function He(a,t,e,i,o,s){for(let l=-5;l<=5;l++){const h=l*1.6;if(o.box.add(a,t+.34,e+h,.145,1.48,.142,6832937,0,.24*(s()-.5),.2*(s()-.5)),!(l===5||l===0))for(const r of[.34,.74])o.box.add(a-i*.05,t+r,e+h+.8,.104,.116,1.71,9858370,0,.1*(s()-.5))}}function Ve(a,t,e,i){for(let o=0;o<5;o++)i.box.add(a,t+o*.18,e,1.32,.16,1.32,7226915);for(const o of[-1,1])i.box.add(a,t+1.24,e+o*.54,.117,2.4,.117,7359275),i.hut.add(a+o*.42,t+2.17,e,1.02,.08,1.62,16711680,0,0,-o*.51);i.box.add(a,t+1.52,e,.23,.22,1.58,11635292),i.box.add(a,t+1.14,e,.03,.77,.03,2429960)}function Ze(a,t,e,i){i.box.add(a,t+.58,e,1.38,.22,2.5,8868658);for(const o of[-1,1]){for(let s=0;s<3;s++)i.box.add(a+o*(.66+s*.05),t+.77+s*.16,e,.09,.13,2.41,10710850);i.box.add(a+.38*o,t+.43,e+2,.083,.086,2.35,8409140,.28);for(const s of[-.85,.85]){i.wheel.add(a+o*.85,t+.43,e+s,1,1,1,65280,1.57);for(let l=0;l<5;l++)i.box.add(a+o*.85,t+.43,e+s,.063,.87,.04,7952194,0,l*.63)}}}function Xe(a,t,e,i,o,s){const l=(r,c)=>{const f=t.x(c)+r*o;return[f,t.y(c,f),-c]};if(Math.abs(a/48+(o===1?0:3))%6<3){const r=a+19+i()*6,[c,f,u]=l(13,r),n=-Math.atan(t.slope(r)),d=6.9,m=8.5;e.hut.add(c,f+1.32,u,d,3.35,m,0,n),e.hut.add(c,f-.04,u,d+.14,.77,m+.14,65280,n);for(let C=0;C<11;C++)e.hut.add(c,f+3+C*.2,u,d*(1-C/11),.227,m,65280,n);for(const C of[-1,1])e.hut.add(c+C*1.91*Math.cos(n),f+3.99,u-C*1.91*Math.sin(n),4.67,.192,m+.94,16711680,n,0,-C*.555);e.box.add(c+1.2,f+5.1,u+.8,.66,1.76,.66,8938835),e.box.add(c+1.2,f+6,u+.8,.76,.16,.76,5848626),s.push([c,r,6,9]);const[p,L,b]=l(6.6,r);He(p,L,b,o,{box:{add:(C,H,$,...v)=>e.box.add(C+t.x(-$)-t.x(r),H+t.height(-$)-t.height(r),$,...v)}},i),Ve(...l(8.7,r-7.5),e),Ze(...l(7.7,r+10),e)}for(let r=0;r<4;r++){const c=a+i()*48,[f,u,n]=l(20+i()*16,c);e.hay.add(f,u+.74,n,3.55,1.87,3.4,255),e.box.add(f,u+2.33,n,.081,1.33,.081,5718823),s.push([f,c,3,4])}}function Ye(a,t,e){const i=o=>new q(t.x(o)-t.width-.31,t.height(o)-t.bank(o)*t.width+.67,-o);for(let o=a;o<a+48;o+=3){const s=i(o),l=i(o+3),h=l.clone().sub(s);e.box.add(s.x,s.y-.32,s.z,.116,.92,.116,8222583);for(const r of[0,.13])e.box.add(s.x+h.x*.5,s.y+h.y*.5+r,s.z-1.5,.093,.13,h.length()+.045,11183260,-Math.atan(h.x/3),Math.atan(h.y/3))}}function Qe(a,t,e){const i=[],o=[],s=[],l=a.width,h=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(u=>l+u-.94),r=[...h.map(u=>-u).reverse(),-l,-l+.3,-l*.5,0,l*.5,l-.3,l,...h],c=r.length;for(let u=0;u<=e;u++){const n=t+u;for(const d of r){const m=a.x(n)+d,p=i.length/3;i.push(m,a.y(n,m),-n),o.push(d,n),u&&d!==r[0]&&s.push(p-c-1,p-c,p,p-c-1,p,p-1)}}const f=new kt;return f.setAttribute("position",new Pt(i,3)),f.setAttribute("uv",new Pt(o,2)),f.setIndex(s),f.computeVertexNormals(),f}function Je(a){return new D({uniforms:a,side:zt,vertexShader:`varying vec3 p,N;varying vec2 coord;
    void main(){p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:j+`
    varying vec3 p,N; varying vec2 coord;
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
      vec3 color;
      vec3 viewDir=normalize(p-cameraPosition);
      if(region==0.){
        float snow=.82+roadNoise+.28*(streak-.5)+.095*(stripes-.5)-.24*tracks-.1*(1.-smoothstep(.0,.54,rut));
        snow+=.12*smoothstep(-.86,.28,edge);
        snow=mix(snow,.82+roadNoise*.53,smoothstep(.03,.38,edge));
        color=vec3(snow)*vec3(.92,.97,1.);
      }else if(region==2.){
        color=mix(vec3(.32,.23,.12),vec3(.86,.64,.41),dirt)+roadNoise-.18*tracks+.23*(streak-.5);
        float grass=smoothstep(-.78,.57,edge+(rough-.5)*1.8);
        color=mix(color,mix(vec3(.25,.23,.07),vec3(.88,.68,.26),dirt)+roadNoise*1.7,grass);
        vec2 leaf=q*vec2(14.,17.)+vec2(rough,grain*.27+dirt*4.);
        if(n(floor(leaf))>.79-.28*grass && rough>.62-.18*grass && length(fract(leaf)-.5)<.38 && distance(p,eye)<30.)
          color=vec3(.99,.48+grain*.31,.07);
      }else{
        color=vec3(.284,.282,.294)+roadNoise*.73+.05*(stripes-.5)-tracks*.03;
        float line=1.-smoothstep(.047,.075,abs(a-.115));
        color=mix(color,vec3(1.,.75,.15),line*(.55+rough*.5));
        color=mix(color,vec3(.91,.89,.82),1.-smoothstep(.07,.1,abs(edge+.42)));
        vec3 earth=region==1.?vec3(.21,.17,.16):vec3(.68,.53,.34);
        color=mix(color,earth+roadNoise*1.5+(dirt-.5)*.32,smoothstep(-.25,.25,edge+.28*(rough-.5)));
      }
      vec3 norm=normalize(N);
      float sh=shadow(p);
      vec3 light=ambient*(.5+.34*sh+.22*dot(norm,sun)) + illuminate(p);
      if(tod!=2.)light+=sunlight*sh*.15*(1.+dot(norm,sun));
      vec3 c=color*light;
      float glare=pow(max(0.,dot(reflect(viewDir,norm),sun)),22.);
      c+=sunlight*glare*sh*(grain*.06+.05+tracks*.12)*(tod==2.?.14:1.);
      if(region==0.)c+=max(0.,grain-.9)*light;
      gl_FragColor=vec4(haze(c,p),1.);
    }`})}const jt=new me,$t=new ue,to=new q,eo=new q;class oo{constructor(t,e){this.geo=t,this.mat=e,this.items=[]}add(t,e,i,o,s,l,h,r=0,c=0,f=0){$t.setFromEuler(new pe(c,r,f,"YXZ")),jt.compose(eo.set(t,e,i),$t,to.set(o,s,l)),this.items.push([jt.clone(),new Vt(h).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const t=new ve(this.geo,this.mat,this.items.length);return this.items.forEach(([e,i],o)=>{t.setMatrixAt(o,e),t.setColorAt(o,i)}),t}}function so(a){const t=new bt().load(ct(4)),e=new D({uniforms:a,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:j+`
    varying vec3 p,N,base;
    void main(){
      float k=.63+.33*N.y+.33*max(dot(N,sun),0.);
      vec3 c=base*(k*ambient+illuminate(p)+.25*sunlight*max(dot(N,sun),0.));
      c*=.81+.33*n(p.xz*4.+p.y*17.);
      if(base.r>.98 && base.b<.53 && tod!=0.)c+=base*1.3;
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),i=`
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 delta=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,o=new D({uniforms:{...a,atlas:{value:t}},vertexShader:i,fragmentShader:j+`
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);
      vec4 pix=texture2D(atlas,vec2(mix(range.x,range.y,st.x)/1536.,st.y));
      if(pix.a<.32)discard;
      float shade=.45+.45*st.y+.24*abs(st.x-.5);
      vec3 light=ambient*shade+illuminate(p);
      if(tod!=2.)light+=sunlight*(.07+.42*st.y*st.y);
      if(region==1.)light*=.46;
      vec3 c=pix.rgb*base*light;
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),s=new D({uniforms:{...a,atlas:{value:new bt().load(ct("grass"))}},vertexShader:i,fragmentShader:j+`
    varying vec3 p,base;
    varying vec2 st;
    uniform sampler2D atlas;
    void main(){
      vec4 pix=texture2D(atlas,vec2(.48*st.x+(region==2.?.01:.51),st.y*.89+.084));
      float edge=min(min(st.x,1.-st.x),st.y);
      float rim=length((st-vec2(.5,.4))*vec2(1.,.82));
      if(pix.a*smoothstep(.0,.15,edge)*(1.-smoothstep(.31,.53,rim))<.24+.38*n(st*130.))discard;
      vec3 light=ambient*(.37+.7*st.y)+illuminate(p)+.17*sunlight*st.y;
      gl_FragColor=vec4(haze(pix.rgb*light*base,p),1.);
    }`}),l=new D({transparent:!0,blending:Ht,depthWrite:!1,uniforms:a,vertexShader:i,fragmentShader:j+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),h=new pt,r=new et,c=new fe(.5,1);return{foliage:[r,s],box:[h,e],tree:[r,o],rock:[c,e],glow:[r,l]}}function io(a,t,e){const i=a+21,o=t.x(i)+5.4,s=t.y(i,o),l=-i;e.box.add(o,s+3.1,l,.123,7,.123,4470834),e.box.add(o-.72,s+6.53,l,1.6,.066,.085,4999494,0,0,-.17),e.box.add(o-1.39,s+6.58,l,.59,.15,.23,2366748),e.box.add(o-1.39,s+6.48,l,.47,.06,.2,16763761),e.glow.add(o-1.39,s+6.44,l,6,6,1,16749120),e.glow.add(o-1.39,s+6.45,l,1.35,1,1,16768656)}const G=48;class ao{constructor(t){this.u=t,this.scene=new Zt,this.scene.add(Fe(t)),this.types={...so(t),...Oe(t)},this.surface=Je(t),this.parts=new Map;const e=document.createElement("canvas");e.width=e.height=768,this.ctx=e.getContext("2d"),t.shadowTex.value=new Xt(e),this.shadowFrom=1/0}clear(){for(const t of this.parts.keys())this.remove(t);this.shadowFrom=1/0}remove(t){const e=this.parts.get(t);this.scene.remove(e);for(const i of e.children)i.isInstancedMesh?i.dispose():i.geometry.dispose();this.parts.delete(t)}generate(t,e){const i=t*G,o=ot(t*37548271+13656+332*e.id),s=new J;s.add(new ut(Qe(e,i,G),this.surface));const l={};for(const[r,c]of Object.entries(this.types))l[r]=new oo(...c);const h=s.shadows=[];e.id===0&&io(i,e,l),e.id===3&&Ye(i,e,l);for(const r of[-1,1]){e.id===1&&Ke(i,e,l,o,r),e.id===2&&Xe(i,e,l,o,r,h);const c=[35,45,15,7][e.id];for(let f=0;f<c;f++){const u=i+o()*G;let n=1.86+o()**1.32*32;if(e.id===3&&r===-1){if(f>1)continue;n=1.25}e.id===2&&n<15&&Math.abs(t+(r===1?0:3))%6<3&&(n+=15),e.id===0&&(n+=1.38);const d=e.x(u)+r*(e.width+n),m=[9,8,7,10][e.id]+o()*[16,13,10,9][e.id],p=m*[.39,.26,.49,.35][e.id]*(.74+o()*.45),L=e.y(u,d)-.22,b=.64+o()*.36;l.tree.add(d,L+m/2,-u,p,m,1,new Vt(b,b*(e.id===2?.55+o()*.45:1),b),o()>.5?0:Math.PI),h.push([d,u,m,p])}for(let f=0;f<(e.id===2?0:e.id===3?15:36);f++){const u=i+o()*G,n=e.x(u)+r*(e.width+1.23+o()**2*9),d=.3+o()**2*(e.id===3?1.6:2.6);l.rock.add(n,e.y(u,n)-.21,-u,d,d*(e.id===0?.37:.91),d*1.06,[14477815,2301473,6906157,7954754][e.id],o()*3)}if(e.id>=2){const f=ot((t*33+r)*735859),u=e.id===2;for(let n=0;n<(u?114:r>0?34:5);n++){const d=i+f()*G,m=u?f()**2*5+.42:r>0?f()**2*16+1.4:1.55,p=e.x(d)+r*(e.width+m),L=u?.29+f()*.49:.84+f()*1.85,b=e.y(d,p)+L*(u?.27:.115);l.foliage.add(p,b,-d,L*(u?1.52:1.32),L,1,f()>.5?16772825:13548698,f()>.5?0:Math.PI)}}if(e.id!==2&&!(e.id===3&&r===-1))for(let f=0;f<G;f+=12){const u=i+f,n=e.x(u)+r*(e.width+.37),d=e.y(u,n);l.box.add(n,d+.24,-u,.106,1.3,.106,13290960),l.box.add(n,d+.69,-u,.11,.24,.112,1513499),l.box.add(n,d+.69,-u,.08,.105,.115,r===1?16733216:16769925)}}for(const r of Object.values(l)){const c=r.mesh();c&&s.add(c)}this.scene.add(s),this.parts.set(t,s)}shadows(t){const{ctx:e,u:i}=this,o=i.sun.value;e.setTransform(1,0,0,1,0,0),e.fillStyle="white",e.fillRect(0,0,768,768),this.shadowFrom=t.s,i.shadowAt.value.set(t.x,t.s+25),e.scale(4.8,4.8),e.translate(80-t.x,55-t.s);const s=-o.x/(o.y+.24),l=o.z/(o.y+.24);for(const h of this.parts.values())for(const[r,c,f,u]of h.shadows){if(Math.abs(c-t.s-35)>135)continue;e.fillStyle="#252535ad",e.beginPath(),e.ellipse(r,c,u*.32,u*.43,0,0,Math.PI*2),e.fill(),e.save(),e.translate(r,c),e.rotate(Math.atan2(l,s));const n=f*Math.hypot(s,l);e.fillStyle="#10172782",e.beginPath(),e.ellipse(n*.59,0,n*.41,u*.34,0,0,Math.PI*2),e.fill(),e.fillRect(0,-.17,n*.8,.34),e.restore()}i.shadowTex.value.needsUpdate=!0}update(t,e){const i=Math.floor(t.s/G),o=e===0?4:e===1?6:8;for(const s of this.parts.keys())(s<i-3||s>i+o)&&this.remove(s);for(let s=i-3;s<=i+o;s++)this.parts.has(s)||this.generate(s,t.road);Math.abs(t.s-this.shadowFrom)>28&&this.shadows(t)}}function no(a){const t=ot(132),e=new kt;e.setAttribute("position",new Ot(Float32Array.from({length:3*4500},t),3));const i=new D({uniforms:a,depthWrite:!1,transparent:!0,vertexShader:j+`
    varying vec4 tint;
    void main(){
      vec3 size=vec3(31.,14.,40.);
      vec3 pos=position*size;
      bool fire=region==1.;
      bool spark=fire&&position.y<.38;
      pos+=vec3(.78*clockT+sin(pos.z+clockT),-clockT*(spark?-2.3:1.55),.3*clockT);
      vec3 q=mod(pos-eye+size*.5,size)-size*.5;
      q.z-=8.;
      vec4 mv=viewMatrix*vec4(q+eye,1.);
      gl_Position=projectionMatrix*mv;
      float sz=(region==2.?63.:27.)*(.46+position.y);
      gl_PointSize=clamp(sz/(-mv.z),1.,12.);
      float alpha=smoothstep(.35,2.4,-mv.z)*(.37+.59*position.x);
      vec3 col=region==2.?vec3(.97,.54,.06):fire?vec3(.64,.58,.52):vec3(.91,.97,1.);
      tint=vec4(spark?vec3(1.45,.54,.045):col*(ambient+.32+illuminate(q+eye)),alpha);
    }`,fragmentShader:`varying vec4 tint;
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));}`}),o=new ge(e,i);return o.frustumCulled=!1,o.renderOrder=10,o}const Q=new q;function R(a,t,e,i,o,s){const l=2*Math.PI*o/4,h=Math.max(s-2*o,0),r=Math.PI/4;Q.copy(t),Q[i]=0,Q.normalize();const c=.5*l/(l+h),f=1-Q.angleTo(a)/r;return Math.sign(Q[e])===1?f*c:h/(l+h)+c+c*(1-f)}class St extends pt{constructor(t=1,e=1,i=1,o=2,s=.1){const l=o*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:o,radius:s},l===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const r=new q,c=new q,f=new q(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,n=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,p=new q,L=.5/l;for(let b=0,k=0;b<u.length;b+=3,k+=2)switch(r.fromArray(u,b),c.copy(r),c.x-=Math.sign(c.x)*L,c.y-=Math.sign(c.y)*L,c.z-=Math.sign(c.z)*L,c.normalize(),u[b+0]=f.x*Math.sign(r.x)+c.x*s,u[b+1]=f.y*Math.sign(r.y)+c.y*s,u[b+2]=f.z*Math.sign(r.z)+c.z*s,n[b+0]=c.x,n[b+1]=c.y,n[b+2]=c.z,Math.floor(b/m)){case 0:p.set(1,0,0),d[k+0]=R(p,c,"z","y",s,i),d[k+1]=1-R(p,c,"y","z",s,e);break;case 1:p.set(-1,0,0),d[k+0]=1-R(p,c,"z","y",s,i),d[k+1]=1-R(p,c,"y","z",s,e);break;case 2:p.set(0,1,0),d[k+0]=1-R(p,c,"x","z",s,t),d[k+1]=R(p,c,"z","x",s,i);break;case 3:p.set(0,-1,0),d[k+0]=1-R(p,c,"x","z",s,t),d[k+1]=1-R(p,c,"z","x",s,i);break;case 4:p.set(0,0,1),d[k+0]=1-R(p,c,"x","y",s,t),d[k+1]=1-R(p,c,"y","x",s,e);break;case 5:p.set(0,0,-1),d[k+0]=R(p,c,"x","y",s,t),d[k+1]=1-R(p,c,"y","x",s,e);break}}static fromJSON(t){return new St(t.width,t.height,t.depth,t.segments,t.radius)}}function Ct(a,t,e){const i=document.createElement("canvas");i.width=a,i.height=t,e(i.getContext("2d"),a,t);const o=new Xt(i);return o.colorSpace=xe,o.anisotropy=4,o}function It(a=!1){return Ct(512,256,(t,e,i)=>{const o=ot(8559),{sin:s}=Math,l=t.createImageData(e,i);for(let h=0;h<e*i;h++){const r=h%e,c=h/e|0,f=c+5*s(r*.023+c*.07)+3*s(r*.02)+4*s(.034*c),u=a?75+8*s(f)+11*s(f*.58)+17*s(f*.124)+o()*13:22+o()**3*16;l.data.set(a?[u*1.35,u*.69,u*.32,255]:[u,u*1.03,u*1.11,255],h*4)}if(t.putImageData(l,0,0),a){const h=t.createLinearGradient(0,0,0,i);h.addColorStop(0,"#0009"),h.addColorStop(.2,"#fff2"),h.addColorStop(.63,"#0001"),h.addColorStop(1,"#000a"),t.fillStyle=h,t.fillRect(0,0,e,i)}})}function ro(a){return Ct(512,512,(t,e,i)=>{t.translate(256,256);const o=(h,r)=>{t.fillStyle=r,t.beginPath(),t.arc(0,0,h,0,Math.PI*2),t.fill()},s=(h,r,c,f,u="#ffedcd")=>{t.font="500 "+f+"px Arial",t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.fillText(h,r,c)};o(255,"#3b3d42"),o(248,"#080909");const l=t.createLinearGradient(0,-242,0,242);if(l.addColorStop(0,"#0c0b0a"),l.addColorStop(.52,"#242325"),l.addColorStop(1,"#141315"),o(238,l),a<2){const h=a?35:48;for(let r=0;r<=h;r++){const c=-2.29+4.58*r/h,f=r%(a?5:4)===0;t.save(),t.rotate(c),t.fillStyle=a&&r>=30?"#ee4f2c":"#f9eed3",t.fillRect(-2,-220,f?6:3,f?25:13),t.restore(),f&&s(a?r/5:r*5,Math.sin(c)*163,-Math.cos(c)*163,31)}if(s(a?"1/min × 1000":"km/h",0,62,20),a){t.save(),t.translate(0,125),o(62,"#55504b"),o(58,"#100e0e");for(let r=0;r<12;r++)t.rotate(Math.PI/6),t.fillStyle="#ceb99c",t.fillRect(-2,-55,4,8);t.fillStyle="#ffae4e",t.fillRect(-2,-36,4,36),t.rotate(-1.3),t.fillRect(-3,-29,6,29),t.restore()}else{for(let r=0;r<6;r++)t.fillStyle="#070808",t.fillRect(-74+r*25,-88,23,36),s("128904"[r],-63+r*25,-69,25);s("0 0 0 0",0,122,22)}}else{for(let h=0;h<3;h++){const r=h*2.094;t.save(),t.rotate(r),t.translate(0,-80);for(let c=-5;c<=5;c++)t.save(),t.rotate(c*.18),t.fillStyle="#ffedce",t.fillRect(-2,-129,c%5?3:6,c%5?9:22),t.restore();t.rotate([.48,.78,-.15][h]),t.fillStyle="#ff9d26",t.fillRect(-3,-118,6,122),o(15,"#0c0c0d"),t.restore()}s("E    1/2    F",0,-161,22),s("°C",-81,14,24),s("OIL",91,13,22)}})}class co{constructor(t){const e=this.scene=new Zt;this.camera=new wt(61,1,.018,10),this.rear=new wt(38,3,.1,520),this.target=new be(480,160),this.target.texture.colorSpace=ye,this.nextMirror=0,this.lean=0;const i=this.light=new we(16772575,5461088,1.8),o=this.rim=new Me(16761497,2);e.add(i,o);const s=(v,x=null,y=1973790)=>new ke({color:v,map:x,specular:y,shininess:24}),l=(v,x=null)=>new Kt({color:v,map:x}),h=s(16777215,It()),r=s(1513500),c=s(526602),f=s(12039861,null,16777215),u=s(16777215,It(!0),6965296),n=(v,x,y,w,T,S=e)=>{const M=new ut(v,x);return M.position.set(y,w,T),S.add(M),M},d=(v,x,y,w,T,S,M,P=0,I)=>n(P?new St(w,T,S,2,P):new pt(w,T,S),M,v,x,y,I),m=(v,x,y,w,T)=>{const S=new q(...v),M=new q(...x),P=S.clone().lerp(M,.5),I=n(new ze(y,y,S.distanceTo(M),10),w,...P.toArray(),T);return I.quaternion.setFromUnitVectors(new q(0,1,0),M.sub(S).normalize()),I};function p(v,x,y,w,T,S){n(new yt(w,w*.067,6,48),T,v,x,y,S);for(let M=0;M<3;M++){const P=M*Math.PI*2/3,I=n(new Se(w*.112,w*1.1,5),T,v-Math.sin(P)*w*.45,x+Math.cos(P)*w*.45,y,S);I.rotation.z=P}}const L=new D({uniforms:{...t,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:j+`
      uniform sampler2D rearView;varying vec3 p;
      void main(){
        float x=p.x-.33;
        vec2 uv=vec2(.5+x*.45,clamp(-p.z*.51-.15,.05,.97));
        vec3 refl=texture2D(rearView,uv).rgb;
        vec3 c=ambient*.115+mix(mist,refl,.74)*(.48-.25*(p.z+2.));
        c+=sunlight*pow(max(0.,1.-abs(x-sun.x)*1.6),9.)*.14;
        c+=.11*ambient*exp(-abs(abs(x)-.54-.09*p.z)*85.);
        gl_FragColor=vec4(c,1.);
      }`});d(.33,.79,-1.62,2.01,.073,1.63,L,.035).rotation.x=-.056,p(.33,.831,-2.36,.033,f),d(.33,.796,-2.36,.042,.022,.04,f),m([-.57,.928,-1.052],[.29,.925,-1.045],.008,c),m([.32,.921,-.977],[-.12,.929,-1.048],.012,r),d(.29,.777,-.825,2.52,.328,.476,h,.056),d(.32,.793,-.583,2.54,.106,.067,u,.008),d(.31,.849,-.581,2.56,.012,.074,r),d(.31,.733,-.58,2.56,.013,.072,c),d(.31,.668,-.593,2.54,.132,.066,h,.022),d(.68,.788,-.542,.112,.026,.014,r,.005);for(const[v,x]of[[-.36,.132],[.243,.133],[.386,.133],[.948,.16]]){d(v,.88,-.586,x+.017,.094,.035,r,.012),d(v,.88,-.565,x,.076,.013,c,.006);for(let y=-3;y<=3;y++)d(v,.88+y*.0094,-.557,x-.005,.004,.009,r,.001);for(let y=-2;y<=2;y++)d(v+x*.16*y,.88,-.556,.003,.073,.006,r);d(v,.88,-.548,.024,.009,.012,r,.002)}for(let v=-2;v<=2;v++){d(.311+v*.042,.793,-.543,.033,.059,.022,v===0?s(9774613):r,.006);const x=Ct(64,64,w=>{w.fillStyle="#fff",w.font="42px Arial",w.textAlign="center",w.fillText(["▤","↟","△","▱","▥"][v+2],32,48)}),y=l(14667707,x);y.transparent=!0,n(new et(.021,.022),y,.311+v*.042,.793,-.531)}const b=-.073;d(b,.935,-.669,.449,.237,.242,h,.068),d(b,.94,-.554,.412,.192,.042,c,.021),this.needles=[];for(const[v,x,y]of[[0,0,.068],[1,.127,.057],[2,-.127,.057]]){const w=b+x,T=.957,S=-.528;if(n(new Rt(y,64),l(16777215,ro(v)),w,T,S),v===2)continue;const M=new J;e.add(M),M.position.set(w,T,S+.002),this.needles.push(M),d(0,y*.36,0,.0021,y*1.03,.001,l(16749847),0,M),n(new Rt(.008,24),r,w,T,S+.003)}for(let v=-7;v<=7;v++)d(b+.021*v,.874,-.529,.018,.012,.009,v===-4?l(15434786):r,.001);this.indicator=d(b,.874,-.523,.012,.006,.003,l(7206032)),d(b-.157,.856,-.44,.138,.018,.022,r,.006).rotation.z=.15,d(b-.226,.846,-.44,.052,.025,.027,c,.008);const k=new J;e.add(k),k.position.set(b,.922,-.457),k.rotation.x=-.31;const C=this.wheel=new J;k.add(C),n(new yt(.179,.0168,20,104),h,0,0,0,C);for(const v of[-1,1])d(v*.122,-.004,0,.113,.048,.03,h,.013,C).rotation.z=.18*v,d(v*.079,-.102,0,.042,.126,.032,h,.012,C).rotation.z=v*.51;d(0,-.015,.009,.213,.126,.052,h,.025,C),d(0,-.011,.029,.193,.111,.022,r,.01,C),p(0,.001,.041,.023,f,C);const H=new D({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:j+`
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
        }`});n(new et(1.69,.91),H,.257,1.212,-.667).rotation.x=.64;for(const v of[-1,1]){const x=v<0?-.57:1.095;m([x,.863,-.91],[x*.86,1.63,-.32],.051,h),m([x*1.055,.863,-.91],[x*.92,1.63,-.32],.028,c),d(x,.701,-.25,.134,.442,1.1,h,.024),d(x,.842,-.28,.14,.03,1,u)}d(.234,1.546,-.416,1.95,.097,.736,h,.031),d(.28,.387,-.65,1.79,.576,.54,c,.012),d(.28,.14,-.24,1.78,.09,1.47,c),d(.31,.603,-.548,.264,.14,.088,c,.012),d(.31,.644,-.497,.214,.032,.016,s(5714201),.003),d(.31,.581,-.494,.178,.017,.023,r,.002);const $=(v,x,y,w,T,S)=>{const M=new J;e.add(M),M.position.set(v,x,y),M.rotation.y=S,d(0,0,0,w+.022,T+.023,.042,r,.016,M);const P=this.target.texture,I=new et(w,T),mt=I.attributes.uv;for(let B=0;B<mt.count;B++){const qt=mt.getX(B);mt.setX(B,S===0?1-qt:(S>0?1:.52)-.52*qt)}const Lt=l(12175830,P);Lt.onBeforeCompile=B=>{B.fragmentShader=B.fragmentShader.replace("#include <colorspace_fragment>","")},n(I,Lt,0,0,.0215,M)};m([.276,1.522,-.66],[.276,1.397,-.61],.017,c),$(.276,1.399,-.61,.236,.065,0),$(-.78,1.091,-.837,.191,.107,.52),$(1.197,1.041,-.76,.191,.107,-.64)}draw(t,e,i,o,s,l,h,r,c){const{camera:f,rear:u}=this;s.clockT.value>=this.nextMirror&&(this.nextMirror=s.clockT.value+1/[10,18,30][h],u.position.copy(i.position),u.rotation.set(-Math.atan(o.road.grade(o.s))-.05,Math.PI-o.yaw,0,"YXZ"),t.setRenderTarget(this.target),t.render(e.scene,u),t.setRenderTarget(null)),this.lean=N(this.lean,o.roll*r,5,l),f.position.set(-this.lean*.59,1.23+o.bump*.007*r,o.pitch*.5*r),f.rotation.set(-.136-o.pitch*.29*r,-this.lean*1.35-c,-this.lean*.7,"YXZ"),f.aspect=i.aspect,f.fov=i.fov,f.updateProjectionMatrix(),this.wheel.rotation.z=-o.steer*2.02,this.needles[0].rotation.z=2.29-4.58*o.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*o.rpm/7e3,this.indicator.visible=!!s.beams.value,this.light.intensity=[2.6,1.6,.48][s.tod.value],this.rim.position.copy(s.sun.value),this.rim.intensity=[2.8,1.5,.4][s.tod.value],this.rim.color.setRGB(...s.sunlight.value.toArray()),t.autoClear=!1,t.clearDepth(),t.render(this.scene,f),t.autoClear=!0}}class lo{create(){const t=this.ctx=new AudioContext,e=this.master=t.createGain();e.gain.value=0;const i=t.createDynamicsCompressor();e.connect(i).connect(t.destination);function o(f,u,n,d){const m=t.createGain(),p=t.createBiquadFilter();return m.gain.value=0,p.type=u,p.frequency.value=n,p.Q.value=d,f.connect(p).connect(m).connect(e),f.start(),{gain:m.gain,freq:p.frequency,pitch:f.frequency}}const s=t.createOscillator();s.setPeriodicWave(t.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=o(s,"lowpass",420,.75);const l=t.createOscillator();l.type="triangle",this.low=o(l,"lowpass",180,.5);const h=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=h.getChannelData(0);for(let f=0;f<r.length;f++)r[f]=Math.random()*2-1;function c(f,u=1){const n=t.createBufferSource();return n.buffer=h,n.loop=!0,n.playbackRate.value=.93+Math.random()*.14,o(n,"bandpass",f,u)}this.wind=c(230,.44),this.tires=c(1050,.57),this.skid=c(690,6),this.env=c(300,.8),this.boost=c(120,.75),this.air=c(3300,1.3)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(t){this.master?.gain.setTargetAtTime(t*.68,this.ctx.currentTime,.065)}update(t,e){if(!this.ctx)return;const i=(c,f)=>c.setTargetAtTime(f,this.ctx.currentTime,.051),o=z(t.speed/38),s=t.rpm/60,l=t.throttle,h=t.road,r=z(Math.abs(t.v)*.15+t.slide)*z(o*5);i(this.engine.pitch,s*(1+.004*Math.sin(13*e))),i(this.engine.gain,.08+.14*l+.08*o),i(this.engine.freq,115+s*(3+l*4.5)),i(this.low.pitch,s*1.5),i(this.low.gain,.08+.086*l),i(this.boost.freq,s*3.1),i(this.boost.gain,.24*l),i(this.wind.gain,o**2*.54),i(this.wind.freq,220+o*270),i(this.tires.freq,320+o*510+h.rough*290),i(this.tires.gain,(.11+.18*h.rough+t.off*.35)*Math.sqrt(o)),i(this.skid.gain,r*(h.id===0?.34:.53)),i(this.skid.freq,h.id===0?405:880+Math.sin(19*e)*34),i(this.env.freq,[360,130,670,244][h.id]+27*Math.sin(e*.61)),i(this.env.gain,[.062,.31,.043,.125][h.id]*(.72+.24*Math.cos(e*1.47))),i(this.air.gain,h.id===1?Math.random()**4*.08:.007+.004*Math.cos(e))}}const ho={audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function F(a){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+ho[a]+"</svg>"}const Wt=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]]],Ut=["День","Вечер","Ночь"],fo=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары","L"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза и выбор маршрута","Esc"]],g=a=>document.getElementById(a),E=(a,t,e,i=!1)=>`<button id="${a}" title="${e}" aria-label="${e}" class="tool">${F(t)}${i?"<span>"+e+"</span>":""}</button>`,xt=(a,t)=>`<button data-index="${a}">${t}</button>`;function uo(a){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Be}" alt="">ГОРИЗОНТ</div>
        <nav>${E("help","keyboard","Управление",!0)}${E("audio","audio","Звук")}${E("settings","settings","Настройки")}${E("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${F("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${F("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Ut.map((n,d)=>xt(d,F(["sun","sunset","moon"][d])+n)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${F("right")}</button>${E("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${Wt.map(([n],d)=>xt(d,`<div class="pic" style="background-position:${d%2*100}% ${Math.floor(d/2)*100}%"></div><span>${n}</span><b>${F("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${E("pause","pause","Пауза")}${E("lamp","lights","Фары")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${F("left")}</button><button data-code="KeyD" aria-label="Вправо">${F("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${E("close","close","Закрыть")}</div>
      <section id="controls">
        ${fo.map(([n,...d])=>"<div>"+n+"<span>"+d.map(m=>"<kbd>"+m+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое"].map((n,d)=>xt(d,n)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const t={route:0,time:1,quality:1,volume:65,shake:80,muted:!1,playing:!1,current:-1};try{Object.assign(t,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const e=()=>{const{quality:n,volume:d,shake:m,muted:p}=t;try{localStorage.setItem("horizon.options",JSON.stringify({quality:n,volume:d,shake:m,muted:p}))}catch{}a.settings(t)},i=(n,d)=>{for(const[m,p]of[...g(n).children].entries())p.setAttribute("aria-pressed",String(m===d))},o=()=>{const[n,d,m,p,L]=Wt[t.route];g("route").textContent=n,g("place").textContent=d,g("surface").textContent=m;const b=L[t.time];g("temp").innerHTML=F(t.route===3&&t.time===2?"moon":p)+(b<0?"−":"+")+Math.abs(b)+" °C",g("cover").style.backgroundImage="url("+ct(t.route)+")",g("cover").className=["day","","night"][t.time],i("routes",t.route),i("times",t.time),i("graphics",t.quality);const k=t.current===t.route;g("start").firstChild.textContent=k?"Продолжить":"Начать поездку",g("reset").hidden=!k,g("audio").innerHTML=F(t.muted||!t.volume?"muted":"audio")};function s(n){g("modalTitle").textContent=n?"Управление":"Настройки",g("controls").hidden=!n,g("options").hidden=n,g("modal").showModal()}g("modal").onclick=n=>{n.target===g("modal")&&g("modal").close()},g("close").onclick=()=>g("modal").close(),g("help").onclick=()=>s(!0),g("settings").onclick=()=>s(!1);for(const n of["volume","shake"])g(n).value=t[n],g(n).oninput=d=>{t[n]=Number(d.target.value),n==="volume"&&(t.muted=!1),e(),o()};for(const[n,d]of[["routes","route"],["times","time"],["graphics","quality"]])for(const m of g(n).children)m.onclick=()=>{t[d]=Number(m.dataset.index),o(),n==="graphics"&&e()};const l=()=>{t.muted=!t.muted,t.volume||(t.muted=!1,t.volume=65,g("volume").value=65),t.playing&&a.volume(t.muted?0:t.volume/100),e(),o(),t.playing&&r(t.muted?"Звук выключен":"Звук включён")};let h;function r(n){g("notice").textContent=n,clearTimeout(h),h=setTimeout(()=>g("notice").textContent="",1650)}async function c(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{r("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{g("full").innerHTML=F(document.fullscreenElement?"collapse":"expand")}),g("full").onclick=c,g("audio").onclick=l;function f(n=!1){a.play(t,n||t.current!==t.route),t.playing=!0,t.current=t.route,g("menu").hidden=!0,g("hud").hidden=!1,document.activeElement?.blur()}function u(){t.playing&&(t.playing=!1,a.pause(),o(),g("menu").hidden=!1,g("hud").hidden=!0)}g("pause").onclick=u,g("lamp").onclick=a.lights,g("start").onclick=()=>f(),g("reset").onclick=()=>f(!0);for(const n of document.querySelectorAll("[data-code]"))n.onpointerdown=d=>{n.setPointerCapture(d.pointerId),a.key(n.dataset.code,!0),n.classList.add("held")},n.onlostpointercapture=()=>{a.key(n.dataset.code,!1),n.classList.remove("held")};return addEventListener("keydown",n=>{g("modal").open||n.metaKey||n.altKey||n.ctrlKey||n.repeat||(n.code==="KeyF"?c():n.code==="KeyM"?l():t.playing?(n.code==="Escape"?u():n.code==="KeyR"?(a.restart(),r("С начала маршрута")):n.code==="KeyH"?g("hud").hidden=!g("hud").hidden:n.code==="KeyL"?a.lights():n.code==="KeyT"?(t.time=(t.time+1)%3,a.time(t.time),r(Ut[t.time])):a.key(n.code,!0),n.preventDefault()):n.code==="Enter"&&document.activeElement===document.body?f():(n.code==="ArrowRight"||n.code==="ArrowLeft")&&(t.route=(t.route+(n.code==="ArrowRight"?1:3))%4,o()))}),addEventListener("keyup",n=>a.key(n.code,!1)),addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),o(),e(),t.update=(n,d)=>{const m=String(Math.round(n.speed*3.6)),p=n.reverse?"R":"D"+n.gear;g("kmh").textContent!==m&&(g("kmh").textContent=m),g("gear").textContent!==p&&(g("gear").textContent=p),g("lamp").classList.toggle("on",!!d)},t}const X=new Ce({antialias:!0,powerPreference:"high-performance"});document.body.prepend(X.domElement);const A=Pe(),O=new ao(A),Jt=no(A);O.scene.add(Jt);const te=new Te(O.scene),U=new wt(61,1,.05,520),lt=new co(A),_=new Le(new Qt),tt=new lo;let dt={},at=0,Mt=0,nt=0,st=1,rt=0,Et=1;const ht=X.domElement;let K=null,Z=0,_t=0;ht.onpointerdown=a=>{!ft.playing||K||(ht.setPointerCapture(a.pointerId),K={id:a.pointerId,x:a.clientX,pan:Z})};ht.onpointermove=a=>{K?.id===a.pointerId&&(_t=z(K.pan+(a.clientX-K.x)*1.45/innerWidth,-.69,.67))};function Tt(){K=null,_t=0}ht.onlostpointercapture=Tt;function ee(){U.aspect=innerWidth/innerHeight;const a=innerWidth*innerHeight;Et=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5][st]/a),[.83,1.15,1.6][st]),X.setPixelRatio(Et),X.setSize(innerWidth,innerHeight)}addEventListener("resize",ee);function Bt(a){Re(A,_.road,a),A.beams.value=+(a!==0),O.shadowFrom=1/0,lt.nextMirror=0}function Gt(){Tt(),Z=0,te.reset(),_.reset(),rt=0,dt={},lt.nextMirror=0,lt.lean=0}const ft=uo({play(a,t){t&&(O.clear(),_.road=new Qt(a.route),Gt()),(t||a.time!==A.tod.value)&&Bt(a.time),Jt.geometry.setDrawRange(0,[4500,3900,330,0][a.route]),tt.play(),tt.volume(a.muted?0:a.volume/100),Mt=performance.now(),nt=0},pause(){Tt(),dt={},tt.volume(0)},volume(a){tt.volume(a)},lights(){A.beams.value=1-A.beams.value},settings(a){st=a.quality,ee()},key(a,t){dt[a]=t},time:Bt,restart:Gt});function po(a){const{x:t,s:e,yaw:i,road:o}=_,s=ft.shake/100,l=s*((o.rough+.8*_.off)*z(_.speed/12)*(.004*Math.sin(2*e)+.007*Math.sin(.82*e))+_.bump*.024*Math.sin(58*at));U.position.set(t,o.y(e,t)+1.31+l,-e),rt=N(rt,_.roll*1.35+.24*Math.atan2(_.v,Math.max(3,Math.abs(_.u))),5,a),Z=N(Z,_t,K?15:6,a),U.rotation.set(Math.atan(o.grade(e))-.136+(_.pitch+l*.33)*s,-i-rt*s-Z,_.roll*s+o.bank(e),"YXZ"),U.fov=61+z((_.speed-14)/27)*6+z(1.38-U.aspect)*14,U.updateProjectionMatrix(),A.eye.value.copy(U.position),A.facing.value.set(Math.sin(i),-Math.cos(i)),A.clockT.value=at,O.update(_,st),te.update(_),X.render(O.scene,U),lt.draw(X,O,U,_,A,a,st,s,Z),ft.update(_,A.beams.value),tt.update(_,at)}function oe(a){if(ft.playing){const t=z((a-Mt)/1e3,0,.1);for(Mt=a,nt+=t,at+=t;nt>=1/120;)_.step(1/120,dt),nt-=1/120;po(t)}requestAnimationFrame(oe)}requestAnimationFrame(oe);
