import{B as be,a as Re,D as gt,M as ye,b as st,c as Le,d as vt,R as xt,e as bt,L as yt,f as wt,V as Ie,g as R,S as Mt,h as N,i as kt,T as ue,A as it,j as Ae,C as zt,P as ne,k as we,F as $e,l as nt,Q as at,m as St,E as Tt,n as At,o as rt,I as Ct,p as ct,q as lt,G as se,r as _t,s as Rt,t as Ce,W as Lt,N as Pt,H as Et,u as qt,v as ke,w as Gt,x as Ft,y as jt}from"./three-C4Rc8ymE.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const h of s.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&i(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const A=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),dt=(n,e,t)=>n+(e-n)*t,j=(n,e,t,i)=>dt(n,e,1-Math.exp(-t*i)),J=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),{sin:I,cos:le,abs:Nt}=Math;class ht{constructor(e=0){this.id=e,this.grip=[.58,.94,.74,1.05][e],this.width=[4.3,4.05,3.8,4.6][e],this.rough=[.6,.24,1,.15][e],this.scale=[1,1.14,.91,1.27][e]}x(e){const t=e/this.scale;return this.scale*(20*le(t*.019)+6.5*le(t*.036+this.id)+32*I(t*.008+this.id)+2.4*I(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*le(e*.014+this.id)+.72*I(e*.037)+1.2*le(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*I(e*.033+this.id)}y(e,t){const i=t-this.x(e),o=Nt(i),s=Math.max(0,o-this.width);let h=this.height(e)+this.bank(e)*A(i,-6,6);if(!s)return h;if(this.id===3&&i<0)return h-Math.max(0,s-1)*1.5;const u=I(e*.46+o)*.13+I(.11*e-o*.63)*.28+I(.026*e+o*.31)*.46,r=this.id===3?.6:this.id===2?.012:.13,d=this.id===0?.68+.21*I(.2*e):.06;return h+A(s*.9)*(u*(this.id===2?.34:1)+d)+Math.max(0,s-3)*r*(1+I(e*.05+i*.1)*.44)}}class Ut{constructor(e){this.count=260;const t=new be;this.points=new Re(new Float32Array(this.count*36),3),this.points.setUsage(gt),t.setAttribute("position",this.points),this.mesh=new ye(t,new st({color:1053213,transparent:!0,opacity:.28,side:Le,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e){if(e.distance-this.distance<.42)return;this.distance=e.distance;const{x:t,s:i,yaw:o,road:s}=e,h=Math.cos(o),u=Math.sin(o),r=s.id===0||s.id===2,d=A(e.slide+Math.abs(e.v)*.25);if(!r&&d<.38){this.previous=null;return}const c=[];for(const f of[-.89,-.67,.67,.89]){const a=t+h*f-u*1.38,l=i-u*f-h*1.38;c.push([a,s.y(l,a)+.012,-l])}if(this.previous){let f=this.index*12;for(const a of[0,2])for(const[l,p]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const m=(l?c:this.previous)[p+a];this.points.setXYZ(f++,...m)}this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previous=c}}const{abs:Y,sign:te,cos:We,sin:He,atan2:ze,tanh:Oe}=Math,Se=[490,300,208,157,122];class Bt{constructor(e){this.road=e,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const i=this.road,o=Y(this.u),s=t.Space,h=t.KeyA||t.ArrowLeft,u=t.KeyD||t.ArrowRight,r=t.KeyW||t.ArrowUp,d=t.KeyS||t.ArrowDown,c=+!!u-+!!h;d&&!r&&this.u<.18&&(this.reverse=!0),r&&this.u>-.18&&(this.reverse=!1);const f=(this.reverse?r:d)||r&&d,a=(this.reverse?d:r)&&!f;this.braking=f||s?1:0,this.throttle=j(this.throttle,a?1:0,10,e),this.steer=j(this.steer,c,c?5.8:9,e);const l=this.steer*(.46/(1+.012*o*o)+.047);this.off=A((Y(this.x-i.x(this.s))-i.width+1.14)*1.5);const p=i.grip*(1-.42*this.off),m=Math.max(o,3.2),C=ze(this.v+1.29*this.omega,m)-l*A(this.u/3,-1,1),k=ze(this.v-1.51*this.omega,m);this.slide=j(this.slide,s?1:0,s?12:3.6,e);const w=-p*6.3*Oe(10*C/p),T=1-.81*this.slide-.18*this.throttle*A(Y(k)*6),q=-p*5.9*T*Oe(11*k/p),L=w+q,K=(1.29*w-1.51*q)/1.52;let X=this.omega+(K-this.omega*(1.38+2*this.off))*e;X=dt(this.u*l/2.8,X,A((o-1)/3));const Z=ze(this.v,m);X+=Z*A((Y(Z)-.075)*5)*e*(s?2:10)*te(this.u),this.omega=A(X,-1.65,1.65);const g=this.throttle*(this.reverse?-3.3:Math.min(7*p,6.6/(1+.035*o)))*(1-.9*this.slide),x=.23+.00125*o*o+this.off*(.85+.017*o*o)+(f?10*p:0)+(s?4.7:0);this.u+=(g+this.omega*this.v-i.grade(this.s)*A(o)*8)*e,this.u=te(this.u)*Math.max(0,Y(this.u)-e*x),this.u=A(this.u,-8.5,50),this.v+=(L-this.u*this.omega-this.v*(.21+this.off))*e,this.v*=Math.min(1,o*.3+.1),this.yaw+=this.omega*e,this.x+=(He(this.yaw)*this.u+We(this.yaw)*this.v)*e,this.s+=(We(this.yaw)*this.u-He(this.yaw)*this.v)*e,this.distance+=this.speed*e,this.bump=j(this.bump,0,5,e);const b=this.x-i.x(this.s),y=i.width-.46;if(Y(b)>y){this.x=i.x(this.s)+te(b)*y;const z=Math.atan(i.slope(this.s))-te(b)*te(this.u)*.32;this.yaw=j(this.yaw,z,7,e),this.v*=Math.exp(-14*e),this.omega*=Math.exp(-10*e),this.u*=Math.exp(-1.5*e*A((o-6)/6)),this.bump=A(o*.07)}this.roll=j(this.roll,A(L*.005,-.05,.05),5,e),this.pitch=j(this.pitch,(g-(f?7:0))*A(o/2)*.003,6,e),this.gear<5&&Se[this.gear-1]*o>5550&&this.gear++,this.gear>1&&Se[this.gear-1]*o<2260&&this.gear--,this.rpm=j(this.rpm,A(o*Se[this.gear-1]+this.throttle*(400+2300*this.slide),840+this.throttle*480,6500),9,e)}}const Dt=n=>new R(...n.match(/../g).map(e=>parseInt(e,16)/255)),It=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"]];function $t(){const n=J(5482),e=new vt(Uint8Array.from({length:256*256},()=>n()*255),256,256,xt);e.wrapS=e.wrapT=bt,e.generateMipmaps=!0,e.magFilter=yt,e.minFilter=wt,e.needsUpdate=!0;const t={};for(const[i,o]of Object.entries({noiseTex:e,sun:new R,eye:new R,facing:new Ie,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new Ie}))t[i]={value:o};return t}function Wt(n,e,t){const i=e.id,[o,s,h,u]=It[i][t].split(" ").map(Dt),r=[.77,[-.04,-.48,-.37,-.63][i],-.31][t];n.sun.value.set(r,[.69,.105,.32][t],-1).normalize(),n.zenith.value=o,n.mist.value=s,n.ambient.value=h,n.sunlight.value=u,n.density.value=[.0085,.016,.0056,.004][i]*[.78,1,1.21][t],n.region.value=i,n.tod.value=t,n.halfWidth.value=e.width}const U=`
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
    float veil=1.-exp(-f*(.26+f*.55));
    return mix(c,fog,max(veil,smoothstep(155.,255.,d)));
  }
`;function Ht(n,e){const t=new ye(new Mt(440,32,20),new N({uniforms:{...n,horizon:{value:new ue().load(e)}},side:kt,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:U+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}const Ot=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,Vt=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,Kt=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,Xt=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Zt=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,Yt=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,Qt=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Jt=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,eo="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",to=Object.assign({"./art/0.webp":Ot,"./art/1.webp":Vt,"./art/2.webp":Kt,"./art/3.webp":Xt,"./art/4.webp":Zt,"./art/grass.webp":Yt,"./art/house.webp":Qt,"./art/routes.webp":Jt}),ae=n=>to["./art/"+n+".webp"];function oo(n){const e=new ue().load(ae("house"));e.anisotropy=4;const t=new N({uniforms:n,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Le,blending:it,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:U+`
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
    }`}),i=new N({uniforms:{...n,atlas:{value:e}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:U+`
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
    }`});return{hut:[new we,i],fire:[new ne,t],hay:[new zt(.5,.8,4,10),i],wheel:[new Ae(.435,.065,5,20),i]}}function so(n,e,t,i,o){for(let s=0;s<11;s++){const h=n+i()*48,u=e.x(h)+o*(8+i()*18),r=2.8+i()**2*8.5,d=e.y(h,u);t.fire.add(u,d+r*.39,-h,5+i()*9,r,1,16777215),t.glow.add(u,d+r*.36,-h,16,11,1,11675395)}}function io(n,e,t,i,o,s){for(let h=-5;h<=5;h++){const u=h*1.6;if(o.box.add(n,e+.34,t+u,.145,1.48,.142,6832937,0,.24*(s()-.5),.2*(s()-.5)),!(h===5||h===0))for(const r of[.34,.74])o.box.add(n-i*.05,e+r,t+u+.8,.104,.116,1.71,9858370,0,.1*(s()-.5))}}function no(n,e,t,i){for(let o=0;o<5;o++)i.box.add(n,e+o*.18,t,1.32,.16,1.32,7226915);for(const o of[-1,1])i.box.add(n,e+1.24,t+o*.54,.117,2.4,.117,7359275),i.hut.add(n+o*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-o*.51);i.box.add(n,e+1.52,t,.23,.22,1.58,11635292),i.box.add(n,e+1.14,t,.03,.77,.03,2429960)}function ao(n,e,t,i){i.box.add(n,e+.58,t,1.38,.22,2.5,8868658);for(const o of[-1,1]){for(let s=0;s<3;s++)i.box.add(n+o*(.66+s*.05),e+.77+s*.16,t,.09,.13,2.41,10710850);i.box.add(n+.38*o,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const s of[-.85,.85]){i.wheel.add(n+o*.85,e+.43,t+s,1,1,1,65280,1.57);for(let h=0;h<5;h++)i.box.add(n+o*.85,e+.43,t+s,.063,.87,.04,7952194,0,h*.63)}}}function ro(n,e,t,i,o,s){const h=(r,d)=>{const c=e.x(d)+r*o;return[c,e.y(d,c),-d]};if(Math.abs(n/48+(o===1?0:3))%6<3){const r=n+19+i()*6,[d,c,f]=h(13,r),a=-Math.atan(e.slope(r)),l=6.9,p=8.5;t.hut.add(d,c+1.32,f,l,3.35,p,0,a),t.hut.add(d,c-.04,f,l+.14,.77,p+.14,65280,a);for(let T=0;T<11;T++)t.hut.add(d,c+3+T*.2,f,l*(1-T/11),.227,p,65280,a);for(const T of[-1,1])t.hut.add(d+T*1.91*Math.cos(a),c+3.99,f-T*1.91*Math.sin(a),4.67,.192,p+.94,16711680,a,0,-T*.555);t.box.add(d+1.2,c+5.1,f+.8,.66,1.76,.66,8938835),t.box.add(d+1.2,c+6,f+.8,.76,.16,.76,5848626),s.push([d,r,6,9]);const[m,C,k]=h(6.6,r);io(m,C,k,o,{box:{add:(T,q,L,...K)=>t.box.add(T+e.x(-L)-e.x(r),q+e.height(-L)-e.height(r),L,...K)}},i),no(...h(8.7,r-7.5),t),ao(...h(7.7,r+10),t)}for(let r=0;r<4;r++){const d=n+i()*48,[c,f,a]=h(20+i()*16,d);t.hay.add(c,f+.74,a,3.55,1.87,3.4,255),t.box.add(c,f+2.33,a,.081,1.33,.081,5718823),s.push([c,d,3,4])}}function co(n,e,t){const i=o=>new R(e.x(o)-e.width-.31,e.height(o)-e.bank(o)*e.width+.67,-o);for(let o=n;o<n+48;o+=3){const s=i(o),h=i(o+3),u=h.clone().sub(s);t.box.add(s.x,s.y-.32,s.z,.116,.92,.116,8222583);for(const r of[0,.13])t.box.add(s.x+u.x*.5,s.y+u.y*.5+r,s.z-1.5,.093,.13,u.length()+.045,11183260,-Math.atan(u.x/3),Math.atan(u.y/3))}}function lo(n,e,t){const i=[],o=[],s=[],h=n.width,u=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(f=>h+f-.94),r=[...u.map(f=>-f).reverse(),-h,-h+.3,-h*.5,0,h*.5,h-.3,h,...u],d=r.length;for(let f=0;f<=t;f++){const a=e+f;for(const l of r){const p=n.x(a)+l,m=i.length/3;i.push(p,n.y(a,p),-a),o.push(l,a),f&&l!==r[0]&&s.push(m-d-1,m-d,m,m-d-1,m,m-1)}}const c=new be;return c.setAttribute("position",new $e(i,3)),c.setAttribute("uv",new $e(o,2)),c.setIndex(s),c.computeVertexNormals(),c}function ho(n){return new N({uniforms:n,side:Le,vertexShader:`varying vec3 p,N;varying vec2 coord;
    void main(){p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:U+`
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
    }`})}function fo(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},h={},u=n[0].morphTargetsRelative,r=new be;let d=0;for(let c=0;c<n.length;++c){const f=n[c];let a=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in f.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;s[l]===void 0&&(s[l]=[]),s[l].push(f.attributes[l]),a++}if(a!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(u!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in f.morphAttributes){if(!o.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;h[l]===void 0&&(h[l]=[]),h[l].push(f.morphAttributes[l])}if(e){let l;if(t)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;r.addGroup(d,l,c),d+=l}}if(t){let c=0;const f=[];for(let a=0;a<n.length;++a){const l=n[a].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+c);c+=n[a].attributes.position.count}r.setIndex(f)}for(const c in s){const f=Ve(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;r.setAttribute(c,f)}for(const c in h){const f=h[c][0].length;if(f===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[c]=[];for(let a=0;a<f;++a){const l=[];for(let m=0;m<h[c].length;++m)l.push(h[c][m][a]);const p=Ve(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;r.morphAttributes[c].push(p)}}return r}function Ve(n){let e,t,i,o=-1,s=0;for(let d=0;d<n.length;++d){const c=n[d];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=c.gpuType),o!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const h=new e(s),u=new Re(h,t,i);let r=0;for(let d=0;d<n.length;++d){const c=n[d];if(c.isInterleavedBufferAttribute){const f=r/t;for(let a=0,l=c.count;a<l;a++)for(let p=0;p<t;p++){const m=c.getComponent(a,p);u.setComponent(a+f,p,m)}}else h.set(c.array,r);r+=c.count*t}return o!==void 0&&(u.gpuType=o),u}function Ke(n){const e=J(n),t=[],i=new R(0,1,0);function o(r,d,c,f,a=4){const l=d.clone().sub(r),p=r.clone().lerp(d,.5),m=new nt(f,c,l.length(),a,1,!0);m.applyQuaternion(new at().setFromUnitVectors(i,l.normalize())),m.translate(p.x,p.y,p.z),t.push(m)}let s=new R,h=.023;for(let r=0;r<10;r++){const d=s.clone().add(new R((e()-.5)*.009,.1,(e()-.5)*.01)),c=.014-.00125*r;o(s,d,h,c,10),h=c;for(let f=0;f<(r<2?1:4);f++){const a=s.clone().lerp(d,e()),l=e()*Math.PI*2,p=(.025+e()*.097)*(r<3?.38:1),m=new R(Math.cos(l),e()*.77-.38,Math.sin(l)).multiplyScalar(p),C=a.clone().add(m);if(o(a,C,.0036,85e-5),p>.065){const k=a.clone().lerp(C,.58);m.applyAxisAngle(i,.68).multiplyScalar(.48),m.y+=.011,o(k,k.clone().add(m),.0015,3e-4)}}s=d}const u=fo(t);return t.forEach(r=>r.dispose()),u}const Xe=new At,Ze=new at,uo=new R,mo=new R;class po{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,i,o,s,h,u,r=0,d=0,c=0){Ze.setFromEuler(new Tt(d,r,c,"YXZ")),Xe.compose(mo.set(e,t,i),Ze,uo.set(o,s,h)),this.items.push([Xe.clone(),new rt(u).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new Ct(this.geo,this.mat,this.items.length);return this.items.forEach(([t,i],o)=>{e.setMatrixAt(o,t),e.setColorAt(o,i)}),e}}function go(n){const e=new ue().load(ae(4)),t=new N({uniforms:n,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:U+`
    varying vec3 p,N,base;
    void main(){
      float k=.63+.33*N.y+.33*max(dot(N,sun),0.);
      vec3 c=base*(k*ambient+illuminate(p)+.25*sunlight*max(dot(N,sun),0.));
      c*=.81+.33*n(p.xz*4.+p.y*17.);
      if(region==1. && base.b>base.r*1.35){
        vec2 bark=vec2((p.x+p.z)*28.,p.y*2.);
        float grooves=fb(bark)+.32*n(bark*4.);
        float rim=pow(1.-abs(dot(normalize(N),normalize(p-cameraPosition))),3.);
        c=vec3(.11,.076,.064)*grooves*(ambient+.15+illuminate(p));
        c+=vec3(.72,.14,.018)*rim*smoothstep(.33,1.,grooves)*(.21+.79*n(p.xz*.19));
      }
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
    }`,o=new N({uniforms:{...n,atlas:{value:e}},vertexShader:i,fragmentShader:U+`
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
      if(evergreen){
        float needle=dot(pix.rgb,vec3(.28,.61,.11));
        c=vec3(.032,.023,.023)+pow(needle,2.)*light*vec3(.38,.16,.09);
      }
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),s=new N({uniforms:{...n,atlas:{value:new ue().load(ae("grass"))}},vertexShader:i,fragmentShader:U+`
    varying vec3 p,base;
    varying vec2 st;
    uniform sampler2D atlas;
    void main(){
      vec4 pix=texture2D(atlas,vec2(.48*st.x+(region==2.?.01:.51),st.y*.89+.084));
      float edge=min(min(st.x,1.-st.x),st.y);
      float rim=length((st-vec2(.5,.4))*vec2(1.,.82));
      if(pix.a*smoothstep(.0,.15,edge)*(1.-smoothstep(.31,.53,rim))<.24+.38*n(st*130.))discard;
      vec3 light=ambient*(.37+.7*st.y)+illuminate(p)+.17*sunlight*st.y;
      if(region==1.)light*=vec3(.45,.22,.21);
      gl_FragColor=vec4(haze(pix.rgb*light*base,p),1.);
    }`}),h=new N({transparent:!0,blending:it,depthWrite:!1,uniforms:n,vertexShader:i,fragmentShader:U+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),u=new we,r=new ne,d=new St(.5,1),c=d.attributes.position;for(let f=0;f<c.count;f++){const a=c.getX(f),l=c.getY(f),p=c.getZ(f),m=1+.14*Math.cos(a*13+p*6)+.085*Math.sin(16*l-p*11);c.setXYZ(f,a*m,l*m,p*m)}return{snag:[Ke(521),t],broken:[Ke(4534),t],foliage:[r,s],box:[u,t],tree:[r,o],rock:[d,t],glow:[r,h]}}function vo(n,e,t){const i=n+21,o=e.x(i)+5.4,s=e.y(i,o),h=-i;t.box.add(o,s+3.1,h,.123,7,.123,4470834),t.box.add(o-.72,s+6.53,h,1.6,.066,.085,4999494,0,0,-.17),t.box.add(o-1.39,s+6.58,h,.59,.15,.23,2366748),t.box.add(o-1.39,s+6.48,h,.47,.06,.2,16763761),t.glow.add(o-1.39,s+6.44,h,6,6,1,16749120),t.glow.add(o-1.39,s+6.45,h,1.35,1,1,16768656)}const H=48;class xo{constructor(e){this.u=e,this.scene=new ct,this.scene.add(Ht(e,ae("routes"))),this.types={...go(e),...oo(e)},this.surface=ho(e),this.parts=new Map;const t=document.createElement("canvas");t.width=t.height=768,this.ctx=t.getContext("2d"),e.shadowTex.value=new lt(t),this.shadowFrom=1/0}clear(){for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const i of t.children)i.isInstancedMesh?i.dispose():i.geometry.dispose();this.parts.delete(e)}generate(e,t){const i=e*H,o=J(e*37548271+13656+332*t.id),s=new se;s.add(new ye(lo(t,i,H),this.surface));const h={};for(const[r,d]of Object.entries(this.types))h[r]=new po(...d);const u=s.shadows=[];t.id===0&&vo(i,t,h),t.id===3&&co(i,t,h);for(const r of[-1,1]){t.id===1&&so(i,t,h,o,r),t.id===2&&ro(i,t,h,o,r,u);const d=[35,32,15,7][t.id];for(let c=0;c<d;c++){const f=i+o()*H;let a=1.86+o()**1.32*32;if(t.id===3&&r===-1){if(c>1)continue;a=1.25}t.id===2&&a<15&&Math.abs(e+(r===1?0:3))%6<3&&(a+=15),t.id===0&&(a+=1.38);const l=t.x(f)+r*(t.width+a),p=[9,8,7,10][t.id]+o()*[16,13,10,9][t.id],m=t.id===1&&c%3===1,C=p*[.39,m?.34:.19,.49,.35][t.id]*(.74+o()*.45),k=t.y(f,l)-.22,w=.64+o()*.36;if(t.id===1&&a<10&&!m){const T=c%2?h.snag:h.broken,q=c%5===0?p*.46:p;T.add(l,k,-f,p,q,p,2235190,o()*6.28,0,(w-.81)*.44),u.push([l,f,q,.8]);continue}h.tree.add(l,k+p/2,-f,C,p,1,new rt(w,w*(t.id===2?.55+o()*.45:1),m?.05:w),o()>.5?0:Math.PI),u.push([l,f,p,C])}for(let c=0;c<(t.id===2?0:t.id===3?15:36);c++){const f=i+o()*H,a=t.x(f)+r*(t.width+1.23+o()**2*9),l=.3+o()**2*(t.id===3?1.6:t.id===1?1.35:2.6);h.rock.add(a,t.y(f,a)-.21,-f,l,l*(t.id===0?.37:.91),l*1.06,[14477815,2301473,6906157,7954754][t.id],o()*3)}if(t.id>=1){const c=J((e*33+r)*735859),f=t.id===2;for(let a=0;a<(f?114:t.id===1?62:r>0?34:5);a++){const l=i+c()*H,p=f?c()**2*5+.42:t.id===1?.91+c()*6:r>0?c()**2*16+1.4:1.55,m=t.x(l)+r*(t.width+p),C=f?.29+c()*.49:t.id===1?.4+c()*.98:.84+c()*1.85,k=t.y(l,m)+C*(f?.27:.115);h.foliage.add(m,k,-l,C*(f?1.52:1.32),C,1,c()>.5?16772825:13548698,c()>.5?0:Math.PI)}}if(t.id!==2&&!(t.id===3&&r===-1))for(let c=0;c<H;c+=12){const f=i+c,a=t.x(f)+r*(t.width+.37),l=t.y(f,a);h.box.add(a,l+.24,-f,.106,1.3,.106,13290960),h.box.add(a,l+.69,-f,.11,.24,.112,1513499),h.box.add(a,l+.69,-f,.08,.105,.115,r===1?16733216:16769925)}}for(const r of Object.values(h)){const d=r.mesh();d&&s.add(d)}this.scene.add(s),this.parts.set(e,s)}shadows(e){const{ctx:t,u:i}=this,o=i.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768),this.shadowFrom=e.s,i.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const s=-o.x/(o.y+.24),h=o.z/(o.y+.24);for(const u of this.parts.values())for(const[r,d,c,f]of u.shadows){if(Math.abs(d-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(r,d,f*.32,f*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(r,d),t.rotate(Math.atan2(h,s));const a=c*Math.hypot(s,h);t.fillStyle="#10172782",t.beginPath(),t.ellipse(a*.59,0,a*.41,f*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,a*.8,.34),t.restore()}i.shadowTex.value.needsUpdate=!0}update(e,t){const i=Math.floor(e.s/H),o=t===0?4:t===1?6:8;for(const s of this.parts.keys())(s<i-3||s>i+o)&&this.remove(s);for(let s=i-3;s<=i+o;s++)this.parts.has(s)||this.generate(s,e.road);Math.abs(e.s-this.shadowFrom)>28&&this.shadows(e)}}function bo(n){const e=J(132),t=new be;t.setAttribute("position",new Re(Float32Array.from({length:3*4500},e),3));const i=new N({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:U+`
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
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));}`}),o=new _t(t,i);return o.frustumCulled=!1,o.renderOrder=10,o}const oe=new R;function G(n,e,t,i,o,s){const h=2*Math.PI*o/4,u=Math.max(s-2*o,0),r=Math.PI/4;oe.copy(e),oe[i]=0,oe.normalize();const d=.5*h/(h+u),c=1-oe.angleTo(n)/r;return Math.sign(oe[t])===1?c*d:u/(h+u)+d+d*(1-c)}class me extends we{constructor(e=1,t=1,i=1,o=2,s=.1){const h=o*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,h,h,h),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:o,radius:s},h===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const r=new R,d=new R,c=new R(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,a=this.attributes.normal.array,l=this.attributes.uv.array,p=f.length/6,m=new R,C=.5/h;for(let k=0,w=0;k<f.length;k+=3,w+=2)switch(r.fromArray(f,k),d.copy(r),d.x-=Math.sign(d.x)*C,d.y-=Math.sign(d.y)*C,d.z-=Math.sign(d.z)*C,d.normalize(),f[k+0]=c.x*Math.sign(r.x)+d.x*s,f[k+1]=c.y*Math.sign(r.y)+d.y*s,f[k+2]=c.z*Math.sign(r.z)+d.z*s,a[k+0]=d.x,a[k+1]=d.y,a[k+2]=d.z,Math.floor(k/p)){case 0:m.set(1,0,0),l[w+0]=G(m,d,"z","y",s,i),l[w+1]=1-G(m,d,"y","z",s,t);break;case 1:m.set(-1,0,0),l[w+0]=1-G(m,d,"z","y",s,i),l[w+1]=1-G(m,d,"y","z",s,t);break;case 2:m.set(0,1,0),l[w+0]=1-G(m,d,"x","z",s,e),l[w+1]=G(m,d,"z","x",s,i);break;case 3:m.set(0,-1,0),l[w+0]=1-G(m,d,"x","z",s,e),l[w+1]=1-G(m,d,"z","x",s,i);break;case 4:m.set(0,0,1),l[w+0]=1-G(m,d,"x","y",s,e),l[w+1]=1-G(m,d,"y","x",s,t);break;case 5:m.set(0,0,-1),l[w+0]=G(m,d,"x","y",s,e),l[w+1]=1-G(m,d,"y","x",s,t);break}}static fromJSON(e){return new me(e.width,e.height,e.depth,e.segments,e.radius)}}function Pe(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const o=new lt(i);return o.colorSpace=Rt,o.anisotropy=4,o}function Ye(n=!1){return Pe(512,256,(e,t,i)=>{const o=J(8559),{sin:s}=Math,h=e.createImageData(t,i);for(let u=0;u<t*i;u++){const r=u%t,d=u/t|0,c=d+5*s(r*.023+d*.07)+3*s(r*.02)+4*s(.034*d),f=n?75+8*s(c)+11*s(c*.58)+17*s(c*.124)+o()*13:22+o()**3*16;h.data.set(n?[f*1.35,f*.69,f*.32,255]:[f,f*1.03,f*1.11,255],u*4)}if(e.putImageData(h,0,0),n){const u=e.createLinearGradient(0,0,0,i);u.addColorStop(0,"#0009"),u.addColorStop(.2,"#fff2"),u.addColorStop(.63,"#0001"),u.addColorStop(1,"#000a"),e.fillStyle=u,e.fillRect(0,0,t,i)}})}function yo(n){return Pe(512,512,(e,t,i)=>{e.translate(256,256);const o=(u,r)=>{e.fillStyle=r,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill()},s=(u,r,d,c,f="#ffedcd")=>{e.font="500 "+c+"px Arial",e.fillStyle=f,e.textAlign="center",e.textBaseline="middle",e.fillText(u,r,d)};o(255,"#3b3d42"),o(248,"#080909");const h=e.createLinearGradient(0,-242,0,242);if(h.addColorStop(0,"#0c0b0a"),h.addColorStop(.52,"#242325"),h.addColorStop(1,"#141315"),o(238,h),n<2){const u=n?35:48;for(let r=0;r<=u;r++){const d=-2.29+4.58*r/u,c=r%(n?5:4)===0;e.save(),e.rotate(d),e.fillStyle=n&&r>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,c?6:3,c?25:13),e.restore(),c&&s(n?r/5:r*5,Math.sin(d)*163,-Math.cos(d)*163,31)}if(s(n?"1/min × 1000":"km/h",0,62,20),n){e.save(),e.translate(0,125),o(62,"#55504b"),o(58,"#100e0e");for(let r=0;r<12;r++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}else{for(let r=0;r<6;r++)e.fillStyle="#070808",e.fillRect(-74+r*25,-88,23,36),s("128904"[r],-63+r*25,-69,25);s("0 0 0 0",0,122,22)}}else{for(let u=0;u<3;u++){const r=u*2.094;e.save(),e.rotate(r),e.translate(0,-80);for(let d=-5;d<=5;d++)e.save(),e.rotate(d*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,d%5?3:6,d%5?9:22),e.restore();e.rotate([.48,.78,-.15][u]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),o(15,"#0c0c0d"),e.restore()}s("E    1/2    F",0,-161,22),s("°C",-81,14,24),s("OIL",91,13,22)}})}class wo{constructor(e){const t=this.scene=new ct;this.camera=new Ce(61,1,.018,10),this.rear=new Ce(38,3,.1,520),this.target=new Lt(480,160),this.target.texture.colorSpace=Pt,this.nextMirror=0,this.lean=0;const i=this.light=new Et(16772575,5461088,1.8),o=this.rim=new qt(16761497,2);t.add(i,o);const s=(g,x=null,b=1973790)=>new Gt({color:g,map:x,specular:b,shininess:24}),h=(g,x=null)=>new st({color:g,map:x}),u=s(16777215,Ye()),r=s(1513500),d=s(526602),c=s(12039861,null,16777215),f=s(16777215,Ye(!0),6965296),a=(g,x,b,y,z,S=t)=>{const M=new ye(g,x);return M.position.set(b,y,z),S.add(M),M},l=(g,x,b,y,z,S,M,P=0,B)=>a(P?new me(y,z,S,2,P):new we(y,z,S),M,g,x,b,B),p=(g,x,b,y,z)=>{const S=new R(...g),M=new R(...x),P=S.clone().lerp(M,.5),B=a(new nt(b,b,S.distanceTo(M),10),y,...P.toArray(),z);return B.quaternion.setFromUnitVectors(new R(0,1,0),M.sub(S).normalize()),B};function m(g,x,b,y,z,S){a(new Ae(y,y*.067,6,48),z,g,x,b,S);for(let M=0;M<3;M++){const P=M*Math.PI*2/3,B=a(new Ft(y*.112,y*1.1,5),z,g-Math.sin(P)*y*.45,x+Math.cos(P)*y*.45,b,S);B.rotation.z=P}}const C=new N({uniforms:{...e,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:U+`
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
        c*=1.-.7*smoothstep(.70,.96,edge);
        c+=ambient*.22*exp(-abs(edge-.714-.018*p.z)*150.);
        c*=1.-.77*exp(-abs(edge-.729-.018*p.z)*180.);
        gl_FragColor=vec4(c,1.);
      }`}),k=new ne(2,1,84,32).rotateX(-Math.PI/2),w=k.attributes.position;for(let g=0;g<w.count;g++){const x=w.getZ(g)+.5,b=w.getX(g),y=b*(.83+.14*x),z=-2.435+1.63*x+.25*b**6*(1-x),S=.782+x*.092-.049*b**2-.107*b**10,M=.014*Math.exp(-Math.abs(Math.abs(y)-.57-.071*z)*38);w.setXYZ(g,y,S+M,z)}a(k,C,.33,0,0),m(.33,.831,-2.36,.033,c),l(.33,.796,-2.36,.042,.022,.04,c),p([-.57,.928,-1.052],[.29,.925,-1.045],.008,d),p([.32,.921,-.977],[-.12,.929,-1.048],.012,r),l(.29,.777,-.825,2.52,.328,.476,u,.056),l(.32,.793,-.583,2.54,.106,.067,f,.008),l(.31,.849,-.581,2.56,.012,.074,r),l(.31,.733,-.58,2.56,.013,.072,d),l(.31,.668,-.593,2.54,.132,.066,u,.022),l(.68,.788,-.542,.112,.026,.014,r,.005);for(const[g,x]of[[-.36,.132],[.243,.133],[.386,.133],[.948,.16]]){l(g,.88,-.586,x+.017,.094,.035,r,.012),l(g,.88,-.565,x,.076,.013,d,.006);for(let b=-3;b<=3;b++)l(g,.88+b*.0094,-.557,x-.005,.004,.009,r,.001);for(let b=-2;b<=2;b++)l(g+x*.16*b,.88,-.556,.003,.073,.006,r);l(g,.88,-.548,.024,.009,.012,r,.002)}for(let g=-2;g<=2;g++){l(.311+g*.042,.793,-.543,.033,.059,.022,g===0?s(9774613):r,.006);const x=Pe(64,64,y=>{y.fillStyle="#fff",y.font="42px Arial",y.textAlign="center",y.fillText(["▤","↟","△","▱","▥"][g+2],32,48)}),b=h(14667707,x);b.transparent=!0,a(new ne(.021,.022),b,.311+g*.042,.793,-.531)}const T=-.073;l(T,.935,-.669,.456,.247,.242,u,.093),l(T,.94,-.577,.412,.192,.088,d,.044),this.needles=[];for(const[g,x,b]of[[0,0,.068],[1,.127,.057],[2,-.127,.057]]){const y=T+x,z=.957,S=-.528;if(a(new ke(b,64),h(16777215,yo(g)),y,z,S),g===2)continue;const M=new se;t.add(M),M.position.set(y,z,S+.002),this.needles.push(M),l(0,b*.36,0,.0021,b*1.03,.001,h(16749847),0,M),a(new ke(.008,24),r,y,z,S+.003)}for(let g=-7;g<=7;g++)l(T+.021*g,.874,-.529,.018,.012,.009,g===-4?h(15434786):r,.001);this.indicator=l(T,.874,-.523,.012,.006,.003,h(7206032)),l(T-.157,.856,-.44,.138,.018,.022,r,.006).rotation.z=.15,l(T-.226,.846,-.44,.052,.025,.027,d,.008);const q=new se;t.add(q),q.position.set(T,.922,-.457),q.rotation.x=-.31;const L=this.wheel=new se;q.add(L),a(new Ae(.179,.0168,20,104),u,0,0,0,L);for(const g of[-1,1])l(g*.122,-.004,0,.113,.048,.03,u,.013,L).rotation.z=.18*g,l(g*.079,-.102,0,.042,.126,.032,u,.012,L).rotation.z=g*.51;const K=(g,x,b)=>{const y=new me(.202,.122,.078,6,.036),z=y.attributes.position;for(let S=0;S<z.count;S++){const M=z.getX(S),P=z.getY(S);z.setXYZ(S,M*(1+1.83*P),P-.009*(M/.1)**2,z.getZ(S)-.012*(M/.1)**2)}y.computeVertexNormals(),a(y,g,0,-.013,b,L).scale.set(x,x,.65)};K(u,1.08,.009),K(r,.99,.015),m(0,.001,.041,.023,c,L);const X=new N({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:U+`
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
        }`});a(new ne(1.69,.91),X,.257,1.212,-.667).rotation.x=.64;for(const g of[-1,1]){const x=g<0?-.57:1.095;p([x,.863,-.91],[x*.86,1.63,-.32],.051,u),p([x*1.055,.863,-.91],[x*.92,1.63,-.32],.028,d),l(x,.701,-.25,.134,.442,1.1,u,.024),l(x,.842,-.28,.14,.03,1,f)}l(.234,1.546,-.416,1.95,.097,.736,u,.031),l(.28,.387,-.65,1.79,.576,.54,d,.012),l(.28,.14,-.24,1.78,.09,1.47,d),l(.31,.603,-.548,.264,.14,.088,d,.012),l(.31,.644,-.497,.214,.032,.016,s(5714201),.003),l(.31,.581,-.494,.178,.017,.023,r,.002);const Z=(g,x,b,y,z,S)=>{const M=new se;t.add(M),M.position.set(g,x,b),M.rotation.y=S,l(0,0,0,y+.022,z+.023,.042,r,.016,M);const P=this.target.texture,B=new ke(1,64,Math.PI/64),{position:Me,uv:Ge}=B.attributes,ce=z*.16;for(let D=0;D<Ge.count;D++){const je=Me.getX(D),Ne=Me.getY(D),Ue=Math.sign(je)*(y/2-ce)+ce*je,Be=Math.sign(Ne)*(z/2-ce)+ce*Ne;Me.setXY(D,Ue,Be);const De=Ue/y+.5;Ge.setXY(D,S===0?1-De:(S>0?1:.52)-.52*De,Be/z+.5)}const Fe=h(12175830,P);Fe.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <colorspace_fragment>","")},a(B,Fe,0,0,.0215,M)};p([.276,1.522,-.66],[.276,1.397,-.61],.017,d),Z(.276,1.399,-.61,.236,.065,0),Z(-.78,1.091,-.837,.191,.107,.52),Z(1.197,1.041,-.76,.191,.107,-.64)}draw(e,t,i,o,s,h,u,r,d){const{camera:c,rear:f}=this;s.clockT.value>=this.nextMirror&&(this.nextMirror=s.clockT.value+1/[10,18,30][u],f.position.copy(i.position),f.rotation.set(-Math.atan(o.road.grade(o.s))-.05,Math.PI-o.yaw,0,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,f),e.setRenderTarget(null)),this.lean=j(this.lean,o.roll*r,5,h),c.position.set(-this.lean*.59,1.23+o.bump*.007*r,o.pitch*.5*r),c.rotation.set(-.136-o.pitch*.29*r,-this.lean*1.35-d,-this.lean*.7,"YXZ"),c.aspect=i.aspect,c.fov=i.fov,c.updateProjectionMatrix(),this.wheel.rotation.z=-o.steer*2.02,this.needles[0].rotation.z=2.29-4.58*o.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*o.rpm/7e3,this.indicator.visible=!!s.beams.value,this.light.intensity=[2.6,1.6,.48][s.tod.value],this.rim.position.copy(s.sun.value),this.rim.intensity=[2.8,1.5,.4][s.tod.value],this.rim.color.setRGB(...s.sunlight.value.toArray()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,c),e.autoClear=!0}}class Mo{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const i=e.createDynamicsCompressor();t.connect(i).connect(e.destination);function o(c,f,a,l){const p=e.createGain(),m=e.createBiquadFilter();return p.gain.value=0,m.type=f,m.frequency.value=a,m.Q.value=l,c.connect(m).connect(p).connect(t),c.start(),{gain:p.gain,freq:m.frequency,pitch:c.frequency}}const s=e.createOscillator();s.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=o(s,"lowpass",420,.75);const h=e.createOscillator();h.type="triangle",this.low=o(h,"lowpass",180,.5);const u=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=u.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;function d(c,f=1){const a=e.createBufferSource();return a.buffer=u,a.loop=!0,a.playbackRate.value=.93+Math.random()*.14,o(a,"bandpass",c,f)}this.wind=d(230,.44),this.tires=d(1050,.57),this.skid=d(690,6),this.env=d(300,.8),this.boost=d(120,.75),this.air=d(3300,1.3)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const i=(d,c)=>d.setTargetAtTime(c,this.ctx.currentTime,.051),o=A(e.speed/38),s=e.rpm/60,h=e.throttle,u=e.road,r=A(Math.abs(e.v)*.15+e.slide)*A(o*5);i(this.engine.pitch,s*(1+.004*Math.sin(13*t))),i(this.engine.gain,.08+.14*h+.08*o),i(this.engine.freq,115+s*(3+h*4.5)),i(this.low.pitch,s*1.5),i(this.low.gain,.08+.086*h),i(this.boost.freq,s*3.1),i(this.boost.gain,.24*h),i(this.wind.gain,o**2*.54),i(this.wind.freq,220+o*270),i(this.tires.freq,320+o*510+u.rough*290),i(this.tires.gain,(.11+.18*u.rough+e.off*.35)*Math.sqrt(o)),i(this.skid.gain,r*(u.id===0?.34:.53)),i(this.skid.freq,u.id===0?405:880+Math.sin(19*t)*34),i(this.env.freq,[360,130,670,244][u.id]+27*Math.sin(t*.61)),i(this.env.gain,[.062,.31,.043,.125][u.id]*(.72+.24*Math.cos(t*1.47))),i(this.air.gain,u.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const ko={audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function F(n){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+ko[n]+"</svg>"}const Qe=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]]],Je=["День","Вечер","Ночь"],zo=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары","L"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза и выбор маршрута","Esc"]],v=n=>document.getElementById(n),W=(n,e,t,i=!1)=>`<button id="${n}" title="${t}" aria-label="${t}" class="tool">${F(e)}${i?"<span>"+t+"</span>":""}</button>`,Te=(n,e)=>`<button data-index="${n}">${e}</button>`;function So(n){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${eo}" alt="">Ponyatnenko</div>
        <nav>${W("help","keyboard","Управление",!0)}${W("audio","audio","Звук")}${W("settings","settings","Настройки")}${W("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${F("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${F("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${Je.map((a,l)=>Te(l,F(["sun","sunset","moon"][l])+a)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${F("right")}</button>${W("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${Qe.map(([a],l)=>Te(l,`<div class="pic" style="background-position:${l%2*100}% ${Math.floor(l/2)*100}%"></div><span>${a}</span><b>${F("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${W("pause","pause","Пауза")}${W("lamp","lights","Фары")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${F("left")}</button><button data-code="KeyD" aria-label="Вправо">${F("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${W("close","close","Закрыть")}</div>
      <section id="controls">
        ${zo.map(([a,...l])=>"<div>"+a+"<span>"+l.map(p=>"<kbd>"+p+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое"].map((a,l)=>Te(l,a)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,shake:80,muted:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{quality:a,volume:l,shake:p,muted:m}=e;try{localStorage.setItem("horizon.options",JSON.stringify({quality:a,volume:l,shake:p,muted:m}))}catch{}n.settings(e)},i=(a,l)=>{for(const[p,m]of[...v(a).children].entries())m.setAttribute("aria-pressed",String(p===l))},o=()=>{const[a,l,p,m,C]=Qe[e.route];v("route").textContent=a,v("place").textContent=l,v("surface").textContent=p;const k=C[e.time];v("temp").innerHTML=F(e.route===3&&e.time===2?"moon":m)+(k<0?"−":"+")+Math.abs(k)+" °C",v("cover").style.backgroundImage="url("+ae(e.route)+")",v("cover").className=["day","","night"][e.time],i("routes",e.route),i("times",e.time),i("graphics",e.quality);const w=e.current===e.route;v("start").firstChild.textContent=w?"Продолжить":"Начать поездку",v("reset").hidden=!w,v("audio").innerHTML=F(e.muted||!e.volume?"muted":"audio")};function s(a){v("modalTitle").textContent=a?"Управление":"Настройки",v("controls").hidden=!a,v("options").hidden=a,v("modal").showModal()}v("modal").onclick=a=>{a.target===v("modal")&&v("modal").close()},v("close").onclick=()=>v("modal").close(),v("help").onclick=()=>s(!0),v("settings").onclick=()=>s(!1);for(const a of["volume","shake"])v(a).value=e[a],v(a).oninput=l=>{e[a]=Number(l.target.value),a==="volume"&&(e.muted=!1),t(),o()};for(const[a,l]of[["routes","route"],["times","time"],["graphics","quality"]])for(const p of v(a).children)p.onclick=()=>{e[l]=Number(p.dataset.index),o(),a==="graphics"&&t()};const h=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,v("volume").value=65),e.playing&&n.volume(e.muted?0:e.volume/100),t(),o(),e.playing&&r(e.muted?"Звук выключен":"Звук включён")};let u;function r(a){v("notice").textContent=a,clearTimeout(u),u=setTimeout(()=>v("notice").textContent="",1650)}async function d(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{r("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{v("full").innerHTML=F(document.fullscreenElement?"collapse":"expand")}),v("full").onclick=d,v("audio").onclick=h;function c(a=!1){n.play(e,a||e.current!==e.route),e.playing=!0,e.current=e.route,v("menu").hidden=!0,v("hud").hidden=!1,document.activeElement?.blur()}function f(){e.playing&&(e.playing=!1,n.pause(),o(),v("menu").hidden=!1,v("hud").hidden=!0)}v("pause").onclick=f,v("lamp").onclick=n.lights,v("start").onclick=()=>c(),v("reset").onclick=()=>c(!0);for(const a of document.querySelectorAll("[data-code]"))a.onpointerdown=l=>{a.setPointerCapture(l.pointerId),n.key(a.dataset.code,!0),a.classList.add("held")},a.onlostpointercapture=()=>{n.key(a.dataset.code,!1),a.classList.remove("held")};return addEventListener("keydown",a=>{v("modal").open||a.metaKey||a.altKey||a.ctrlKey||a.repeat||(a.code==="KeyF"?d():a.code==="KeyM"?h():e.playing?(a.code==="Escape"?f():a.code==="KeyR"?(n.restart(),r("С начала маршрута")):a.code==="KeyH"?v("hud").hidden=!v("hud").hidden:a.code==="KeyL"?n.lights():a.code==="KeyT"?(e.time=(e.time+1)%3,n.time(e.time),r(Je[e.time])):n.key(a.code,!0),a.preventDefault()):a.code==="Enter"&&document.activeElement===document.body?c():(a.code==="ArrowRight"||a.code==="ArrowLeft")&&(e.route=(e.route+(a.code==="ArrowRight"?1:3))%4,o()))}),addEventListener("keyup",a=>n.key(a.code,!1)),addEventListener("blur",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),o(),t(),e.update=(a,l)=>{const p=String(Math.round(a.speed*3.6)),m=a.reverse?"R":"D"+a.gear;v("kmh").textContent!==p&&(v("kmh").textContent=p),v("gear").textContent!==m&&(v("gear").textContent=m),v("lamp").classList.toggle("on",!!l)},e}const ee=new jt({antialias:!0,powerPreference:"high-performance"});document.body.prepend(ee.domElement);const E=$t(),O=new xo(E),ft=bo(E);O.scene.add(ft);const ut=new Ut(O.scene),$=new Ce(61,1,.05,520),pe=new wo(E),_=new Bt(new ht),ie=new Mo;let ge={},de=0,_e=0,he=0,re=1,fe=0,et=1;const ve=ee.domElement;let V=null,Q=0,Ee=0;ve.onpointerdown=n=>{!xe.playing||V||(ve.setPointerCapture(n.pointerId),V={id:n.pointerId,x:n.clientX,pan:Q})};ve.onpointermove=n=>{V?.id===n.pointerId&&(Ee=A(V.pan+(n.clientX-V.x)*1.45/innerWidth,-.69,.67))};function qe(){V=null,Ee=0}ve.onlostpointercapture=qe;function mt(){$.aspect=innerWidth/innerHeight;const n=innerWidth*innerHeight;et=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5][re]/n),[.83,1.15,1.6][re]),ee.setPixelRatio(et),ee.setSize(innerWidth,innerHeight)}addEventListener("resize",mt);function tt(n){Wt(E,_.road,n),E.beams.value=+(n!==0),O.shadowFrom=1/0,pe.nextMirror=0}function ot(){qe(),Q=0,ut.reset(),_.reset(),fe=0,ge={},pe.nextMirror=0,pe.lean=0}const xe=So({play(n,e){e&&(O.clear(),_.road=new ht(n.route),ot()),(e||n.time!==E.tod.value)&&tt(n.time),ft.geometry.setDrawRange(0,[4500,3900,330,0][n.route]),ie.play(),ie.volume(n.muted?0:n.volume/100),_e=performance.now(),he=0},pause(){qe(),ge={},ie.volume(0)},volume(n){ie.volume(n)},lights(){E.beams.value=1-E.beams.value},settings(n){re=n.quality,mt()},key(n,e){ge[n]=e},time:tt,restart:ot});function To(n){const{x:e,s:t,yaw:i,road:o}=_,s=xe.shake/100,h=s*((o.rough+.8*_.off)*A(_.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+_.bump*.024*Math.sin(58*de));$.position.set(e,o.y(t,e)+1.31+h,-t),fe=j(fe,_.roll*1.35+.24*Math.atan2(_.v,Math.max(3,Math.abs(_.u))),5,n),Q=j(Q,Ee,V?15:6,n),$.rotation.set(Math.atan(o.grade(t))-.136+(_.pitch+h*.33)*s,-i-fe*s-Q,_.roll*s+o.bank(t),"YXZ"),$.fov=61+A((_.speed-14)/27)*6+A(1.38-$.aspect)*14,$.updateProjectionMatrix(),E.eye.value.copy($.position),E.facing.value.set(Math.sin(i),-Math.cos(i)),E.clockT.value=de,O.update(_,re),ut.update(_),ee.render(O.scene,$),pe.draw(ee,O,$,_,E,n,re,s,Q),xe.update(_,E.beams.value),ie.update(_,de)}function pt(n){if(xe.playing){const e=A((n-_e)/1e3,0,.1);for(_e=n,he+=e,de+=e;he>=1/120;)_.step(1/120,ge),he-=1/120;To(e)}requestAnimationFrame(pt)}requestAnimationFrame(pt);
