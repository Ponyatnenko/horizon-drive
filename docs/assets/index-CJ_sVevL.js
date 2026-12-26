import{C as Ze,L as Ke,W as je,H as ht,U as dt,S as Ye,a as It,V as We,M as Ce,P as me,b as I,B as _e,c as Ee,d as St,e as ke,D as Gt,f as Tt,g as Qe,h as At,R as Bt,i as Ct,j as Nt,k as L,l as $t,m as Ot,T as ze,A as _t,n as He,o as Wt,p as Ae,F as ft,q as Ht,r as Je,Q as Pt,s as Vt,E as Xt,t as Zt,I as Rt,G as Me,u as Kt,v as Ve,w as Yt,x as Qt,y as Re,O as Jt,z as es,J as ts,K as ss}from"./three-BsYemXaB.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const S=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),os=(n,e,t)=>n+(e-n)*t,V=(n,e,t,s)=>os(n,e,1-Math.exp(-t*s)),ce=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),{sin:D,cos:pe,abs:be}=Math,is=[[.63,4.3,.6,1,4500,44,9,16,.39,.0085,-.04],[.94,4.05,.24,1.14,3900,36,8,13,.19,.016,-.48],[.74,3.8,1,.91,330,21,7,10,.49,.0056,-.37],[1.05,4.6,.15,1.27,90,7,10,9,.35,.004,-.63],[.68,3.65,1.1,.84,3400,48,8,15,.68,.011,.25]].map(([n,e,t,s,o,a,l,d,f,c,u])=>({grip:n,width:e,rough:t,scale:s,particles:o,count:a,height:l,range:d,crown:f,fog:c,sunset:u}));class jt{constructor(e=0){this.id=e,this.profile=is[e];const{grip:t,width:s,rough:o,scale:a}=this.profile;Object.assign(this,{grip:t,width:s,rough:o,scale:a}),this.obstacles=new Map}water(e,t){return this.id===4?S((D(.43*e+1.6*t)+pe(.23*e-2.1*t)-1.12)*1.6):0}contact(e,t,s){const o=t-this.x(e),a=be(o)-this.width,l=S((a+.36)*1.25),d=this.id===0?S((D(e*.096)-.72)*4)*(1-l):0,f=this.water(e,o),c=this.id===0?S((a+.17)*.86)*(.8+.18*D(e*.2)):l*.21+f*.14;s.height=this.y(e,t),s.material=["snow","asphalt","dirt","asphalt","mud"][this.id],d>.5&&(s.material="ice"),f>.3&&(s.material="water"),l>.3&&(s.material=["powder","ash","grass","gravel","mud"][this.id]),s.mu=this.grip*(1-.5*l-.47*d-.31*f),Object.assign(s,{depth:c,water:f,loose:l,x:t,s:e})}x(e){const t=e/this.scale;return this.scale*(20*pe(t*.019)+6.5*pe(t*.036+this.id)+32*D(t*.008+this.id)+2.4*D(t*.053))}slope(e){return(this.x(e+.2)-this.x(e-.2))*2.5}height(e){return 3.2*pe(e*.014+this.id)+.72*D(e*.037)+1.2*pe(e*.023)}grade(e){return(this.height(e+.2)-this.height(e-.2))*2.5}bank(e){return .022*D(e*.033+this.id)}y(e,t){const s=t-this.x(e),o=be(s),a=Math.max(0,o-this.width);let l=this.height(e)+this.bank(e)*S(s,-6,6);if(!a){const u=be(be(be(s+.12*D(e*.19))-this.width*.47)-.78),h=Math.exp(-u*u*18)*(this.id===0?.023:this.id===2||this.id===4?.043:0),r=this.id===0?.072*S(10*(D(e*.039)-.9)):0,i=this.id===1||this.id===3?.046*S((D(.27*e+s)+pe(1.7*s)-1.74)*4):0;return l+S((this.width-o)*2)*(this.rough*.009*(D(1.7*e+s)+D(.78*e-s))-.052*this.water(e,s)-h+r-i)}if(this.id===3&&s<0)return l-Math.max(0,a-1)*1.5;const d=D(e*.46+o)*.13+D(.11*e-o*.63)*.28+D(.026*e+o*.31)*.46,f=this.id===3?.6:this.id===2?.012:.13,c=this.id===0?.68+.21*D(.2*e):.06;return l+S(a*.9)*(d*(this.id===2?.34:1)+c)+Math.max(0,a-3)*f*(1+D(e*.05+s*.1)*.44)}}class as{constructor(e){const t=document.createElement("canvas");t.width=960,t.height=540,this.ctx=t.getContext("2d");const s=new Ze(t);s.generateMipmaps=!1,s.minFilter=Ke;const o=e.extensions.has("EXT_color_buffer_float");this.target=new je(1,1,{type:o?ht:dt}),this.hdr=o,this.scene=new Ye,this.camera=new It,this.u={pan:{value:0},blade:{value:0},speed:{value:0},film:{value:s},frame:{value:this.target.texture},px:{value:new We},exposure:{value:1},mode:{value:0},gain:{value:1},t:{value:0},quality:{value:1}},this.scene.add(new Ce(new me(2,2),new I({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D frame,film;
      uniform float exposure,mode,gain,t,quality,blade,speed,pan;
      uniform vec2 px;
      varying vec2 v;
      vec3 linearAt(vec2 uv){vec3 a=texture2D(frame,uv).rgb;return a*a;}
      void main(){
        vec2 d=v-.5;
        float r=dot(d,d);
        vec2 uv=v-d*r*(mode==2.?.097:mode==1.?.031:0.);
        vec2 windowUV=vec2(v.x+tan(pan)*px.x/px.y*.74,v.y);
        vec4 glass=texture2D(film,clamp(windowUV,0.,1.));
        float mask=min(.63,glass.a)*gain*(1.-smoothstep(.46,.5,abs(windowUV.x-.5)));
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
        if(len>0. && len<383.)c=mix(c,vec3(.034+.12*smoothstep(1.,3.,side)),1.-smoothstep(-.6,.6,bladeDist));
        gl_FragColor=vec4(c*(1.-r*(.16+.15*mode)),1.);
      }`}))),this.reset()}reset(){this.ctx.clearRect(0,0,960,540),this.drops=[],this.phase=0,this.wiping=!1,this.angle=0,this.u.film.value.needsUpdate=!0,this.u.exposure.value=1}wipe(){this.wiping=!0}update(e,t,s,o,a){const l=this.ctx,d=s.road.id,f=t.glass/100,c=a.some(i=>i.type==="hit"||i.depth>.09&&i.wheel<2),u=[14,8,2,.75,73][d]+(c?170:0);let h=!1;if(d===4&&f)for(let i=this.drops.length-1;i>=0;i--){const p=this.drops[i];l.save(),l.globalCompositeOperation="destination-out",l.fillStyle="#ffffffda",l.beginPath(),l.arc(p.x,p.y,p.r+1.5,0,7),l.fill(),l.restore(),p.y+=e*(p.r*8-s.speed*.44),p.x+=e*(Math.sin(p.y*.08)*4-s.v);const m=Math.atan2(338-p.y,487-p.x),x=Math.hypot(338-p.y,487-p.x);if(p.y>355||p.y<0||p.x<0||p.x>960||this.wiping&&Math.abs(m-this.angle-.1)<e*11&&x>74&&x<384){this.drops.splice(i,1);continue}for(let v=0;v<i;v++){const w=this.drops[v];if((p.x-w.x)**2+(p.y-w.y)**2<(p.r+w.r)**2){p.r=Math.min(7,Math.hypot(p.r,w.r)),this.drops.splice(v,1),i--;break}}l.fillStyle="#cceeff59",l.strokeStyle="#edfaff85",l.lineWidth=.8,l.beginPath(),l.ellipse(p.x,p.y,p.r,p.r*1.2,0,0,7),l.fill(),l.stroke(),h=!0}if(f)for(let i=Math.random();i<e*u;i++){const p=Math.random()*960,m=Math.random()*340,x=.65+Math.random()**3*(c?7:2.4);if(d===4&&!c&&x>1.8&&this.drops.length<62){this.drops.push({x:p,y:m,r:x});continue}l.fillStyle=["#deedff95","#43332899","#86603680","#fff7cd4a","#a4d5ef52"][d],c&&d===4&&(l.fillStyle="#522d1980"),l.beginPath(),l.ellipse(p,m,x,x*(d===4?1.6:.83),0,0,Math.PI*2),l.fill(),d===4&&(l.strokeStyle="#edfaff9a",l.lineWidth=.85,l.beginPath(),l.arc(p,m,x,.3,2.1),l.stroke()),h=!0}if(this.wiping){this.phase=Math.min(1,this.phase+e*1.14);const i=Math.sin(Math.PI*this.phase)*2.91;l.save(),l.translate(487,338),l.globalCompositeOperation="destination-out",l.lineWidth=309,l.strokeStyle="#fffffffa",l.beginPath(),l.arc(0,0,229,Math.PI+.09+Math.min(i,this.angle),Math.PI+.11+Math.max(i,this.angle)),l.stroke(),l.restore(),this.angle=i,this.phase>=1&&(this.wiping=!1,this.phase=0),h=!0}h&&(this.u.film.value.needsUpdate=!0),this.u.blade.value=.1+this.angle,this.u.speed.value=S(s.speed/38),this.u.gain.value=f,this.u.mode.value=t.lens,this.u.quality.value=t.quality,this.u.t.value=o.clockT.value;const r=s.road.id===0&&o.tod.value!==0?.061*Math.cos((s.s-21)*Math.PI/12):0;this.u.exposure.value=V(this.u.exposure.value,S([.98,1.08,1.21][o.tod.value]-r+o.shade.value*.07,.8,1.35),1.7,e)}draw(e,t,s){e.getDrawingBufferSize(this.u.px.value);const{x:o,y:a}=this.u.px.value,l=this.hdr&&this.u.quality.value>=2?ht:dt;this.target.texture.type!==l&&(this.target.dispose(),this.target.texture.type=l),this.target.setSize(o,a),this.u.px.value.set(1/o,1/a),e.setRenderTarget(this.target),e.render(t.scene,s),e.setRenderTarget(null),e.render(this.scene,this.camera)}}const ns={powder:13229307,snow:12834026,ice:11123656,water:9873586,ash:5391422,gravel:12297610};class rs{constructor(e){const t=this.geo=new _e;for(const o of["position","color"])t.setAttribute(o,new Ee(new Float32Array(384*3),3));const s=new St(t,new I({vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 shade;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv; gl_PointSize=clamp(68./max(.1,-mv.z),1.,49.);
        shade=sqrt(color);}`,fragmentShader:`varying vec3 shade;
        void main(){float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(shade,.64*(1.-smoothstep(.06,.5,r)));}`}));s.frustumCulled=!1,e.add(s),this.reset()}reset(){this.items=[],this.index=0,this.geo.setDrawRange(0,0)}update(e,t){for(const s of t){const o=s.type==="hit"?25:1+Math.min(14,Math.floor((s.depth+.07)*s.speed));for(let a=0;a<o;a++){const l=this.index++%384,d=Math.min(8,s.speed*.28)*Math.random();this.items[l]={x:s.x,y:s.y+.09,s:s.s,vx:s.nx*d,vs:s.ns*d,vy:1+d*.79,life:.63},this.geo.attributes.color.setXYZ(l,...new ke(ns[s.material]||8544322).toArray())}}this.items.forEach((s,o)=>{s.life-=e,s.x+=s.vx*e,s.s+=s.vs*e,s.vy-=12*e,s.y+=s.vy*e,this.geo.attributes.position.setXYZ(o,s.x,s.life>0?s.y:-999,-s.s)});for(const s of Object.values(this.geo.attributes))s.needsUpdate=!0;this.geo.setDrawRange(0,this.items.length)}}class ls{constructor(e){this.count=260;const t=new _e;this.points=new Ee(new Float32Array(this.count*36),3),this.points.setUsage(Gt),t.setAttribute("position",this.points),this.mesh=new Ce(t,new Tt({color:1053213,transparent:!0,opacity:.28,side:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.reset()}reset(){this.mesh.geometry.setDrawRange(0,0),this.index=this.length=0,this.previous=null,this.distance=-1}update(e){if(e.distance-this.distance<.42)return;this.distance=e.distance;const{x:t,s,yaw:o,road:a}=e,l=Math.cos(o),d=Math.sin(o),f=a.id===0||a.id===2||a.id===4||e.off>.15,c=S(e.slide+Math.abs(e.v)*.25);if(!f&&c<.38){this.previous=null;return}const u=[];for(const h of[-.89,-.67,.67,.89]){const r=t+l*h-d*1.38,i=s-d*h-l*1.38;u.push([r,a.y(i,r)+.012,-i])}if(this.previous){let h=this.index*12;for(const r of[0,2])for(const[i,p]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){const m=(i?u:this.previous)[p+r];this.points.setXYZ(h++,...m)}this.points.needsUpdate=!0,this.index=(this.index+1)%this.count,this.length=Math.min(this.count,this.length+1),this.mesh.geometry.setDrawRange(0,this.length*12)}this.previous=u}}function cs(n){const e=Math.cos(n.yaw),t=Math.sin(n.yaw),s=Math.floor(n.s/48);for(let o=s-1;o<=s+1;o++){const a=n.road.obstacles.get(o);if(a){for(const l of a)if(!(Math.abs(l.s-n.s)>3+l.radius||Math.abs(l.x-n.x)>3+l.radius))for(const d of[1.32,-1.32,0]){const f=n.x+d*t-l.x,c=n.s+d*e-l.s,u=Math.hypot(f,c)||.001,h=.94+l.radius-u;if(h<=0)continue;const r=f/u,i=c/u,p=r*t+i*e,m=r*e-i*t;n.x+=r*h,n.s+=i*h;const x=-(n.u*p+(n.v+n.omega*d)*m);if(x<=0)continue;const v=x*(l.material==="post"?1.02:1.16)/(1+(d*m)**2/n.inertia);n.u+=v*p,n.v+=v*m,n.omega=S(n.omega+v*d*m/n.inertia,-4,4),x>1&&n.hitCooldown<=0&&(n.hitCooldown=.16,n.bump=S(x*.105),n.rollRate+=m*n.bump,n.pitchRate+=p*n.bump,n.emit({type:"hit",x:l.x,s:l.s,y:n.road.y(l.s,l.x),material:l.material,speed:x,nx:r,ns:i,wheel:null}))}}}}const{abs:Q,sign:E,cos:ut,sin:Ne,atan2:pt,tanh:hs}=Math,ds=[490,300,208,157,122];class fs{constructor(e){this.road=e,this.assist=0,this.reset()}reset(){Object.assign(this,{s:0,x:this.road.x(0)+1.18,yaw:Math.atan((this.road.x(11)-this.road.x(0))/11),u:0,v:0,omega:0,steer:0,slide:0,distance:0,roll:0,pitch:0,bump:0,gear:1,rpm:850,throttle:0,reverse:!1,braking:0,off:0,mass:1550,inertia:1.76,ax:0,ay:0,rollRate:0,pitchRate:0,heave:0,lift:0,angle:0,shift:0,hitCooldown:0,events:[],wheels:[1.29,-1.51].flatMap(e=>[-.77,.77].map(t=>({a:e,b:t,spin:0,compression:0,travel:0,spray:0})))})}get speed(){return Math.hypot(this.u,this.v)}step(e,t){const s=this.road,o=Q(this.u),a=t.Space,l=t.KeyA||t.ArrowLeft,d=t.KeyD||t.ArrowRight,f=t.KeyW||t.ArrowUp,c=t.KeyS||t.ArrowDown,u=+!!d-+!!l;c&&!f&&this.u<.18&&(this.reverse=!0),f&&this.u>-.18&&(this.reverse=!1);const h=(this.reverse?f:c)||f&&c,r=(this.reverse?c:f)&&!h;this.braking=h||a?1:0,this.throttle=V(this.throttle,r?1:0,10,e),this.steer=V(this.steer,u,u?5.8:9,e),this.angle=this.steer*(.46/(1+.012*o*o)+.047),this.slide=V(this.slide,a?1:0,a?15:2.95,e);const i=ut(this.yaw),p=Ne(this.yaw);let m=0,x=0,v=0,w=0,_=0,j=0,q=0,Z=0,P=0;const fe=s.height(this.s);this.shift=Math.max(0,this.shift-e);const oe=(this.reverse?-3.5:6.1/(1+.032*o))*this.throttle*(1-.82*Ne(Math.PI*this.shift/.26));for(const[z,g]of this.wheels.entries()){const{a:T,b:k}=g,A=T>0;s.contact(this.s+T*i-k*p,this.x+T*p+k*i,g);const R=S(g.height-fe-(T*i-k*p)*s.grade(this.s),-.18,.23),N=g.initial?(R-g.travel)/e:0;g.travel=R,g.compression=R-this.heave-this.pitch*T+this.roll*k,q+=R*.25,Z+=R*E(k)*.25,P+=R*E(T)*.25;const ie=(A?-.5:.5)*this.ax*.51/2.8-E(k)*this.ay*.51/3.08;g.load=this.mass*S((A?2.645:2.26)+ie+S(7*g.compression+N*.39,-.68,.68),.35,5);const K=g.mu*g.load/this.mass,ae=A?this.angle:0,ne=ut(ae),G=Ne(ae),ve=this.u-this.omega*k,xe=this.v+this.omega*T,Y=ve*ne+xe*G,ue=xe*ne-ve*G,Ie=A?0:oe*.5,Ft=(h?A?3.5:2.4:0)+(!A&&a?6:0);g.initial||(g.spin=Y,g.initial=!0),g.spin+=Ie*e*51,g.spin=E(g.spin)*Math.max(0,Q(g.spin)-Ft*e*51);const Ut=g.spin-Y;g.slip=pt(ue,Math.max(3,Q(Y)));const at=A?0:this.slide,Ge=-K*hs(13*g.slip/g.mu)*(1-.86*at),Et=Ut/(e*52),nt=Math.sqrt(Math.max(0,K**2-Ge**2*.91)),Pe=S(Et,-nt,nt),rt=E(Ge)*Math.min(Q(Ge),Math.sqrt(Math.max(0,K**2-Pe**2)));g.spin=S(g.spin-Pe*e*51,-53,53),g.spin=Y+S(g.spin-Y,-(h||at>.1?55:5),5),A||(_+=Q(g.spin)*.5);const lt=Pe*ne-rt*G,ct=rt*ne+Pe*G;m+=lt,x+=ct,v+=T*ct-k*lt,j+=g.loose*.25;const Be=(s.id===0&&this.reverse&&this.u<.2?.12:1)*(g.depth*(.66+.043*this.speed)+g.depth**2*(1.15+.022*this.speed**2));w+=Be,v+=k*Be*S(this.u,-1,1)-T*Be*S(this.v,-1,1),g.depth>.45&&(g.lastDepth??g.depth)<=.45&&this.speed>4&&this.hitCooldown<=0&&(this.bump=S(g.depth*this.speed*.074),this.pitchRate-=this.bump*.45*E(T),this.rollRate-=this.bump*.65*E(k),this.emit({type:"hit",x:g.x,s:g.s,y:g.height,material:g.material,speed:this.speed*.53,nx:i*E(k),ns:-p*E(k),wheel:z}),this.hitCooldown=.22),g.lastDepth=g.depth,g.spray-=e,g.spray<=0&&this.speed>2&&(g.depth>.04||Q(ue)>1||a||s.id===0||s.id===2)&&(this.emit({type:"spray",material:g.material,x:g.x,s:g.s,y:g.height,speed:this.speed,nx:i*E(k)-p*E(this.u),ns:-p*E(k)-i*E(this.u),wheel:z,depth:g.depth,slip:Q(ue)}),g.spray=.065)}this.hitCooldown=Math.max(0,this.hitCooldown-e),this.off=j;const O=s.grade(this.s),b=.19+.0012*o**2+.33*(1-this.throttle)*S(o/4)+w;this.ax=m-9.81*O*i*S(o)-E(this.u)*Math.min(o/e,b),this.ay=x+9.81*O*p*S(o),this.omega+=e*(v/this.inertia-.31*this.omega),this.assist&&!a&&(this.omega+=e*this.assist*(2.5*pt(this.v,Math.max(o,3))*E(this.u)-.57*this.omega)),this.omega=S(this.omega,-4,4),this.u+=(m+this.omega*this.v-9.81*O*i*S(o))*e,this.u=S(E(this.u)*Math.max(0,Q(this.u)-e*b),-50,50),this.reverse&&r&&this.u<-8.5&&(this.u=Math.min(-8.5,this.u+e*4)),this.v+=(this.ay-this.u*this.omega)*e,this.v*=Math.exp(-e*(.15+w/Math.max(1,this.speed))),this.yaw+=this.omega*e,this.x+=(p*this.u+i*this.v)*e,this.s+=(i*this.u-p*this.v)*e,this.distance+=this.speed*e,this.bump=V(this.bump,0,6,e),cs(this),this.rollRate+=e*(63*(S(.008*this.ay-Z*.46,-.13,.13)-this.roll)-9*this.rollRate),this.pitchRate+=e*(69*(S(.005*this.ax+P*.45,-.11,.11)-this.pitch)-10*this.pitchRate),this.lift+=e*(105*(q-this.heave)-13*this.lift),this.roll+=e*this.rollRate,this.pitch+=e*this.pitchRate,this.heave+=e*this.lift;const M=ds[this.gear-1]*_;if(!this.shift&&!this.reverse){const z=this.gear+(M>5650&&this.gear<5?1:M<2190&&this.gear>1?-1:0);z!==this.gear&&(this.gear=z,this.shift=.26)}this.rpm=V(this.rpm,S(M+this.throttle*(340+1800*this.slide),840+450*this.throttle,6500),9,e)}emit(e){this.events.length<96&&this.events.push(e)}recover(){const{s:e,distance:t,road:s}=this;this.reset(),Object.assign(this,{s:e,distance:t,x:s.x(e),yaw:Math.atan(s.slope(e))})}}const us=n=>new L(...n.match(/../g).map(e=>parseInt(e,16)/255)),ps=[["4183b6 bdd4df e0eefa fff6dc","162844 78879d 446492 feac79","060d22 253455 16243e 9bbaff"],["4a3733 e09b69 b58175 ffc078","22191f 9c4931 815153 ff843e","0c0a16 602025 331a25 ff4921"],["4388bd e9dcc1 fff1cf fff6c5","596e88 fcd19a e0ae76 ffaa52","080e20 353752 222943 afc9ff"],["1888ca bbe7f3 fffaf0 ffffc5","475a9b ffac91 e49b79 ff9d5a","070d26 433e60 21233e b1cafa"],["388aac cbe7d4 b4d5ba fff2be","335568 f4cd87 91ad97 ffb554","071628 254145 1a3540 7fbdff"]];function ms(){const n=ce(5482),e=new At(Uint8Array.from({length:256*256},()=>n()*255),256,256,Bt);e.wrapS=e.wrapT=Ct,e.generateMipmaps=!0,e.magFilter=Ke,e.minFilter=Nt,e.needsUpdate=!0;const t={};for(const[s,o]of Object.entries({shade:0,noiseTex:e,grade:0,quality:1,lamp:new L,sun:new L,eye:new L,facing:new We,zenith:null,mist:null,ambient:null,sunlight:null,region:0,tod:1,density:0,clockT:0,beams:1,halfWidth:4,shadowTex:null,shadowAt:new We}))t[s]={value:o};return t}function gs(n,e,t){const s=e.id,[o,a,l,d]=ps[s][t].split(" ").map(us),f=[.77,e.profile.sunset,-.31][t];n.sun.value.set(f,[.69,.105,.32][t],-1).normalize(),n.zenith.value=o,n.mist.value=a,n.ambient.value=l,n.sunlight.value=d,n.density.value=e.profile.fog*[.78,1,1.21][t],n.region.value=s,n.tod.value=t,n.halfWidth.value=e.width}const B=`
  uniform vec3 zenith,mist,ambient,sunlight,sun,eye;
  uniform vec2 facing,shadowAt;
  uniform sampler2D noiseTex,shadowTex;
  uniform vec3 lamp; uniform float grade,quality;uniform float region,tod,density,clockT,beams,halfWidth;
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
    float spread=.45+max(along,0.)*.226;
    vec2 lobes=(vec2(side)+vec2(-.69,.69))/spread;
    float dist=length(dp);
    float cut=smoothstep(-.38,.19,-dp.y-.53+grade*along+.009*along);
    float head=beams*cut*smoothstep(.5,3.,along)*dot(exp(-lobes*lobes),vec2(.59))*exp(-.037*dist);
    vec3 glow=head*vec3(1.,.92,.74)*(tod==0.?.32:tod==1.?.66:1.24);
    if(region!=2. && tod!=0.){
      float z=mod(-p.z-21.+12.,24.)-12.;
      float x=p.x-(20.*cos((p.z+z)*.019)+6.5*cos((p.z+z)*.036)-32.*sin((p.z+z)*.008)-2.4*sin((p.z+z)*.053));
      float d2=region==0.?z*z+(x-4.)*(x-4.):dot(p.xz-lamp.xz,p.xz-lamp.xz);
      glow+=vec3(.57,.307,.121)*exp(-.021*d2);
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
    float veil=1.-exp(-f*(.26+f*.55));
    return mix(c,fog,max(veil,smoothstep(155.,255.,d)));
  }
`;function vs(n,e){const t=new Ce(new $t(440,32,20),new I({uniforms:{...n,horizon:{value:new ze().load(e)}},side:Ot,depthWrite:!1,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:B+`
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
    }`}));return t.frustumCulled=!1,t.renderOrder=10,t}const xs=""+new URL("0-gWWv4c3t.webp",import.meta.url).href,bs=""+new URL("1-Bzh5GwQ5.webp",import.meta.url).href,ys=""+new URL("2-DzOIfl2W.webp",import.meta.url).href,ws=""+new URL("3-BWRj1UB9.webp",import.meta.url).href,Ms=""+new URL("4-Db3Qd0Z_.webp",import.meta.url).href,ks=""+new URL("canopy-CanGslHn.webp",import.meta.url).href,zs=""+new URL("grass-Cl_5T-Gh.webp",import.meta.url).href,Ss=""+new URL("house-DsdJp6ZF.webp",import.meta.url).href,Ts=""+new URL("jungle-UCWE9of0.webp",import.meta.url).href,As=""+new URL("routes-YlZpWz3C.webp",import.meta.url).href,Cs="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2056%2040'%3e%3cpath%20fill='%23ffc16c'%20d='M37%2024a11%2011%200%201%200-17-12l10%2012z'/%3e%3cpath%20d='M2%2032%2019%2010l10%2013%206-7%2018%2016H37L19%2018%209%2032ZM14%2032l6-8%209%208Z'%20fill='%23fff'/%3e%3c/svg%3e",_s=Object.assign({"./art/0.webp":xs,"./art/1.webp":bs,"./art/2.webp":ys,"./art/3.webp":ws,"./art/4.webp":Ms,"./art/canopy.webp":ks,"./art/grass.webp":zs,"./art/house.webp":Ss,"./art/jungle.webp":Ts,"./art/routes.webp":As}),ge=n=>_s["./art/"+n+".webp"];function Ps(n){const e=new ze().load(ge("house"));e.anisotropy=4;const t=new I({uniforms:n,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:Qe,blending:_t,vertexShader:`
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:B+`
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
    }`}),s=new I({uniforms:{...n,atlas:{value:e}},vertexShader:`
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:B+`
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
    }`});return{hut:[new Ae,s],fire:[new me,t],hay:[new Wt(.5,.8,4,10),s],wheel:[new He(.435,.065,5,20),s]}}function Rs(n,e,t,s,o){for(let a=0;a<11;a++){const l=n+s()*48,d=e.x(l)+o*(8+s()*18),f=2.8+s()**2*8.5,c=e.y(l,d);t.fire.add(d,c+f*.39,-l,5+s()*9,f,1,16777215),t.glow.add(d,c+f*.36,-l,16,11,1,11675395)}}function js(n,e,t,s,o,a){for(let l=-5;l<=5;l++){const d=l*1.6;if(o.box.add(n,e+.34,t+d,.145,1.48,.142,6832937,0,.24*(a()-.5),.2*(a()-.5)),!(l===5||l===0))for(const f of[.34,.74])o.box.add(n-s*.05,e+f,t+d+.8,.104,.116,1.71,9858370,0,.1*(a()-.5))}}function qs(n,e,t,s){for(let o=0;o<5;o++)s.box.add(n,e+o*.18,t,1.32,.16,1.32,7226915);for(const o of[-1,1])s.box.add(n,e+1.24,t+o*.54,.117,2.4,.117,7359275),s.hut.add(n+o*.42,e+2.17,t,1.02,.08,1.62,16711680,0,0,-o*.51);s.box.add(n,e+1.52,t,.23,.22,1.58,11635292),s.box.add(n,e+1.14,t,.03,.77,.03,2429960)}function Ls(n,e,t,s){s.box.add(n,e+.58,t,1.38,.22,2.5,8868658);for(const o of[-1,1]){for(let a=0;a<3;a++)s.box.add(n+o*(.66+a*.05),e+.77+a*.16,t,.09,.13,2.41,10710850);s.box.add(n+.38*o,e+.43,t+2,.083,.086,2.35,8409140,.28);for(const a of[-.85,.85]){s.wheel.add(n+o*.85,e+.43,t+a,1,1,1,65280,1.57);for(let l=0;l<5;l++)s.box.add(n+o*.85,e+.43,t+a,.063,.87,.04,7952194,0,l*.63)}}}function Ds(n,e,t,s,o,a,l){const d=(c,u)=>{const h=e.x(u)+c*o;return[h,e.y(u,h),-u]},f=Math.abs(n/48+(o===1?0:3))%6;if(f<3){const c=n+19+s()*6,[u,h,r]=d(13,c),i=-Math.atan(e.slope(c)),p=6.9,m=7.2+f*.85;l(u,c,3.65,"wood");const[x,v,w]=d(6.35,c+4);t.trunk.add(x,v+1.16,w,.14,2.47,.14,5849640),t.box.add(x,v+2.4,w,.23,.41,.23,16760425),t.glow.add(x,v+2.4,w,5,5,1,16754517);for(let P=-6;P<=6;P++)l(e.x(c+P)+o*6.6,c+P,.1,"wood");t.hut.add(u,h+1.32,r,p,3.35,m,0,i),t.hut.add(u,h-.04,r,p+.14,.77,m+.14,65280,i);for(let P=0;P<11;P++)t.hut.add(u,h+3+P*.2,r,p*(1-P/11),.227,m,65280,i);for(const P of[-1,1])t.hut.add(u+P*1.91*Math.cos(i),h+3.99,r-P*1.91*Math.sin(i),4.67,.192,m+.94,16711680,i,0,-P*.555);t.box.add(u+1.2,h+5.1,r+.8,.66,1.76,.66,8938835),t.box.add(u+1.2,h+6,r+.8,.76,.16,.76,5848626),a.push([u,c,6,9]);const[_,j,q]=d(6.6,c);js(_,j,q,o,{box:{add:(P,fe,oe,...O)=>t.box.add(P+e.x(-oe)-e.x(c),fe+e.height(-oe)-e.height(c),oe,...O)}},s),qs(...d(8.7,c-7.5),t),Ls(...d(7.7,c+10),t)}for(let c=0;c<4;c++){const u=n+s()*48,[h,r,i]=d(20+s()*16,u);t.hay.add(h,r+.74,i,3.55,1.87,3.4,255),t.box.add(h,r+2.33,i,.081,1.33,.081,5718823),a.push([h,u,3,4])}}function Fs(n,e,t){const s=o=>new L(e.x(o)-e.width-.31,e.height(o)-e.bank(o)*e.width+.67,-o);for(let o=n;o<n+48;o+=3){const a=s(o),l=s(o+3),d=l.clone().sub(a);t.box.add(a.x,a.y-.32,a.z,.116,.92,.116,8222583);for(const f of[0,.13])t.box.add(a.x+d.x*.5,a.y+d.y*.5+f,a.z-1.5,.093,.13,d.length()+.045,11183260,-Math.atan(d.x/3),Math.atan(d.y/3))}}function Us(n,e,t,s,o){const a=n+24,l=e.x(a)+e.width+6,d=e.y(a,l),f=-a,c=e.id===3,u=e.id===1,h=c?6.8:4.7;s(l,a,h*.49,c?"rock":"wood"),o.push([l,a,4,h]);const r=c?15718062:u?4535855:9069883;if(t.box.add(l,d+.83,f,h,4.6,6.2,r),t.box.add(l,d+3.18,f,h+1,.29,7,c?15590875:4470057),!c)for(const i of[-1,1])t.box.add(l+i*1.35,d+3.79,f,3.14,.16,7.2,u?2367522:6444358,0,0,-i*.42),e.id===0&&t.box.add(l+i*1.35,d+3.95,f,3.22,.16,7.3,14805749,0,0,-i*.42);for(let i=-1;i<=1;i++)t.box.add(l-h/2-.05,d+1.85,f+i*1.82,.13,1.27,1.54,2432794),t.box.add(l-h/2-.13,d+1.85,f+i*1.82,.05,1.09,1.35,u?1381143:16761975),t.box.add(l-h/2-.18,d+1.85,f+i*1.82,.09,1.14,.07,3286046)}function Es(n,e,t){const s=[],o=[],a=[],l=n.width,d=[1,1.3,1.7,2.4,3.3,4.6,6,8,11,15,20,28,40,58,87,135].map(r=>l+r-.94),f=[...d.map(r=>-r).reverse(),...Array.from({length:25},(r,i)=>l*(i/12-1)),...d],c=f.length;for(let r=0;r<=t;r++){const i=e+r;for(const p of f){const m=n.x(i)+p,x=s.length/3;s.push(m,n.y(i,m),-i),o.push(p,i),r&&p!==f[0]&&a.push(x-c-1,x-c,x,x-c-1,x,x-1)}}const u=new _e;u.setAttribute("position",new ft(s,3)),u.setAttribute("uv",new ft(o,2)),u.setIndex(a),u.computeVertexNormals();const h=u.attributes.normal;for(const r of[e,e+t])for(const[i,p]of f.entries()){const m=n.x(r)+p,x=n.y(r,m+.5)-n.y(r,m-.5),v=n.y(r+.5,m)-n.y(r-.5,m),w=Math.hypot(x,1,v);h.setXYZ((r-e)*c+i,-x/w,1/w,v/w)}return u}function Is(){const e=new Uint8Array(1048576),t=(o,a)=>Math.sin((o*33+a*7)*Math.PI/256)*.3+Math.cos((a*71-o*13)*Math.PI/256)*.26+Math.sin((o*171-a*84)*Math.PI/256)*.18;for(let o=0;o<512*512;o++){const a=o%512,l=Math.floor(o/512),d=t(a,l);e.set([127+92*(t(a+1,l)-d),127+92*(t(a,l+1)-d),127+134*d,255*Math.abs(Math.sin(o*133.77))],o*4)}const s=new At(e,512,512);return s.wrapS=s.wrapT=Ct,s.generateMipmaps=!0,s.minFilter=Ht,s.magFilter=Ke,s.needsUpdate=!0,s}function Gs(n){return new I({uniforms:{...n,grains:{value:Is()}},side:Qe,vertexShader:`varying vec3 p,N;varying vec2 coord;
    void main(){p=position;N=normal;coord=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:B+`
    uniform sampler2D grains;varying vec3 p,N; varying vec2 coord;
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
      float wet=region==4.?sat((sin(.43*q.y+1.6*q.x)+cos(.23*q.y-2.1*q.x)-1.12)*1.6):0.;
      float ice=region==0.?sat((sin(q.y*.096)-.72)*4.):0.;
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
    }`})}function Bs(n,e=!1){const t=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),a={},l={},d=n[0].morphTargetsRelative,f=new _e;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let r=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const i in h.attributes){if(!s.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.'),null;a[i]===void 0&&(a[i]=[]),a[i].push(h.attributes[i]),r++}if(r!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(d!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const i in h.morphAttributes){if(!o.has(i))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;l[i]===void 0&&(l[i]=[]),l[i].push(h.morphAttributes[i])}if(e){let i;if(t)i=h.index.count;else if(h.attributes.position!==void 0)i=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;f.addGroup(c,i,u),c+=i}}if(t){let u=0;const h=[];for(let r=0;r<n.length;++r){const i=n[r].index;for(let p=0;p<i.count;++p)h.push(i.getX(p)+u);u+=n[r].attributes.position.count}f.setIndex(h)}for(const u in a){const h=mt(a[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;f.setAttribute(u,h)}for(const u in l){const h=l[u][0].length;if(h===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[u]=[];for(let r=0;r<h;++r){const i=[];for(let m=0;m<l[u].length;++m)i.push(l[u][m][r]);const p=mt(i);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;f.morphAttributes[u].push(p)}}return f}function mt(n){let e,t,s,o=-1,a=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=u.normalized),s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}const l=new e(a),d=new Ee(l,t,s);let f=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=f/t;for(let r=0,i=u.count;r<i;r++)for(let p=0;p<t;p++){const m=u.getComponent(r,p);d.setComponent(r+h,p,m)}}else l.set(u.array,f);f+=u.count*t}return o!==void 0&&(d.gpuType=o),d}function gt(n){const e=ce(n),t=[],s=new L(0,1,0);function o(f,c,u,h,r=4){const i=c.clone().sub(f),p=f.clone().lerp(c,.5),m=new Je(h,u,i.length(),r,1,!0);m.applyQuaternion(new Pt().setFromUnitVectors(s,i.normalize())),m.translate(p.x,p.y,p.z),t.push(m)}let a=new L,l=.023;for(let f=0;f<10;f++){const c=a.clone().add(new L((e()-.5)*.009,.1,(e()-.5)*.01)),u=.014-.00125*f;o(a,c,l,u,10),l=u;for(let h=0;h<(f<2?1:4);h++){const r=a.clone().lerp(c,e()),i=e()*Math.PI*2,p=(.025+e()*.097)*(f<3?.38:1),m=new L(Math.cos(i),e()*.77-.38,Math.sin(i)).multiplyScalar(p),x=r.clone().add(m);if(o(r,x,.0036,85e-5),p>.065){const v=r.clone().lerp(x,.58);m.applyAxisAngle(s,.68).multiplyScalar(.48),m.y+=.011,o(v,v.clone().add(m),.0015,3e-4)}}a=c}const d=Bs(t);return t.forEach(f=>f.dispose()),d}const vt=new Zt,xt=new Pt,Ns=new L,$s=new L;class Os{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,s,o,a,l,d,f=0,c=0,u=0){xt.setFromEuler(new Xt(c,f,u,"YXZ")),vt.compose($s.set(e,t,s),xt,Ns.set(o,a,l)),this.items.push([vt.clone(),new ke(d).convertLinearToSRGB()])}mesh(){if(!this.items.length)return;const e=new Rt(this.geo,this.mat,this.items.length);return this.items.forEach(([t,s],o)=>{e.setMatrixAt(o,t),e.setColorAt(o,s)}),e}}function Ws(n){const e=new ze().load(ge(4)),t=new I({uniforms:n,vertexShader:`
    varying vec3 p,N,base;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:B+`
    varying vec3 p,N,base;
    void main(){
      float k=.63+.33*N.y+.33*max(dot(N,sun),0.);
      vec3 c=base*(k*ambient+illuminate(p)+.25*sunlight*max(dot(N,sun),0.));
      vec2 stone=vec2(p.x+p.y*.57,p.z-p.y*.91);
      c*=.66+.51*fb(stone*3.)+.19*n(stone*67.);
      if(region==0. && base.b>base.r && base.b>.8)c=mix(c,vec3(.87,.93,1.)*(ambient*.84+illuminate(p)+sunlight*.12),.62);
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
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 delta=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(delta.y,0.,-delta.x));
      p=center+side*position.x*abs(instanceMatrix[0].x)+vec3(0.,position.y*instanceMatrix[1].y,0.);
      base=instanceColor;
      st=vec2(instanceMatrix[0].x<0.?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,o=new I({uniforms:n,vertexShader:`
      varying vec3 p,base;varying vec2 st;
      void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        st=uv;
        base=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:B+`
      varying vec3 p,base;varying vec2 st;
      void main(){
        float band=smoothstep(.805,.82,st.y);
        float aa=max(.015,fwidth(st.y));
        float refl=(1.-smoothstep(.031,.05+aa,abs(st.y-.91)))*(1.-smoothstep(.29,.42,abs(st.x-.5)));
        vec3 lampLight=illuminate(p);
        vec3 c=mix(vec3(.81),vec3(.092),band)*(ambient+lampLight);
        c=mix(c,base*(ambient*.81+lampLight*3.+.23),refl);
        gl_FragColor=vec4(haze(c,p),1.);
      }`}),a=new I({uniforms:{...n,plants:{value:new ze().load(ge("canopy"))}},vertexShader:s,fragmentShader:B+`
    uniform sampler2D plants;
    varying vec3 p,base;varying vec2 st;
    void main(){
      float kind=floor(base.b*3.99);
      vec2 uv=vec2((kind+.007+st.x*.986)*.25,st.y);
      vec4 tex=texture2D(plants,uv);
      float fade=smoothstep(0.,.036,min(st.x,1.-st.x));
      if(tex.a*fade<.43)discard;
      vec3 sky=ambient*(.48+.62*st.y);
      float shafts=shadow(p)*.55+.45;
      vec3 key=(tod==2.?.04:.61)*sunlight*shafts*(.22+st.y);
      vec3 c=tex.rgb*vec3(.75,1.,.88)*(sky+key+illuminate(p))*base.r;
      gl_FragColor=vec4(haze(c,p),1.);
    }`}),l=new I({uniforms:{...n,atlas:{value:e}},vertexShader:s,fragmentShader:B+`
    uniform sampler2D atlas;
    varying vec3 p,base;
    varying vec2 st;
    void main(){
      vec2 range=region==0.?vec2(5.,407.):region==1.?vec2(421.,715.):region==2.?vec2(722.,1176.):vec2(1178.,1532.);
      if(region==4.&&base.b>.56)range=vec2(722.,1176.);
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
    }`}),d=new I({uniforms:{...n,atlas:{value:new ze().load(ge("grass"))}},vertexShader:s,fragmentShader:B+`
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
    }`}),f=new I({transparent:!0,blending:_t,depthWrite:!1,uniforms:n,vertexShader:s,fragmentShader:B+`
    varying vec3 p,base;varying vec2 st;
    void main(){
      float r=length(st-.5)*2.;
      float power=(exp(-r*5.)+.55*exp(-r*15.)+1.4*exp(-r*65.))*(1.-smoothstep(.55,1.,r));
      gl_FragColor=vec4(base,power*exp(-distance(p,cameraPosition)*density*.52)*(tod==0.?.0:1.));
    }`}),c=new Ae,u=new me,h=new Vt(.5,1),r=h.attributes.position;for(let i=0;i<r.count;i++){const p=r.getX(i),m=r.getY(i),x=r.getZ(i),v=1+.14*Math.cos(p*13+x*6)+.085*Math.sin(16*m-x*11);r.setXYZ(i,p*v,m*v,x*v)}return h.computeVertexNormals(),{snag:[gt(521),t],broken:[gt(4534),t],foliage:[u,d],post:[c,o],box:[c,t],tree:[u,l],canopy:[u,a],trunk:[new Je(.21,.5,1,9),t],rock:[h,t],glow:[u,f]}}function bt(n,e,t){const s=n+21,o=e.x(s)+5.4,a=e.y(s,o),l=-s;t.box.add(o,a+3.1,l,.123,7,.123,4470834),t.box.add(o-.72,a+6.53,l,1.6,.066,.085,4999494,0,0,-.17),t.box.add(o-1.39,a+6.58,l,.59,.15,.23,2366748),t.box.add(o-1.39,a+6.48,l,.47,.06,.2,16763761),t.glow.add(o-1.39,a+6.44,l,6,6,1,16749120),t.glow.add(o-1.39,a+6.45,l,1.35,1,1,16768656)}const re=48;class Hs{constructor(e){this.u=e,this.scene=new Ye,this.scene.add(vs(e,ge("routes"))),this.types={...Ws(e),...Ps(e)},this.surface=Gs(e),this.parts=new Map;const t=document.createElement("canvas");t.width=t.height=768,this.ctx=t.getContext("2d",{willReadFrequently:!0}),e.shadowTex.value=new Ze(t),this.shadowFrom=1/0}clear(){for(const e of this.parts.keys())this.remove(e);this.shadowFrom=1/0}remove(e){const t=this.parts.get(e);this.scene.remove(t);for(const s of t.children)s.isInstancedMesh?s.dispose():s.geometry.dispose();t.road.obstacles.delete(e),this.parts.delete(e)}generate(e,t){const s=e*re,o=ce(e*37548271+13656+332*t.id),a=new Me;a.add(new Ce(Es(t,s,re),this.surface)),a.road=t;const l=[];t.obstacles.set(e,l);const d=(h,r,i,p)=>l.push({x:h,s:r,radius:i,material:p}),f=t.id===0||t.id!==2&&e%4===0;if(f)for(const h of t.id===0?[s+21,s+45]:[s+21])d(t.x(h)+5.4,h,.11,"metal");const c={};for(const[h,r]of Object.entries(this.types))c[h]=new Os(...r);const u=a.shadows=[];if(f&&bt(s,t,c),t.id!==2&&e%7===2&&Us(s,t,c,d,u),t.id===0&&bt(s+24,t,c),t.id===3)for(let h=s;h<s+48;h+=.42)d(t.x(h)-t.width-.31,h,.065,"rail");t.id===3&&Fs(s,t,c);for(const h of[-1,1]){t.id===1&&Rs(s,t,c,o,h),t.id===2&&Ds(s,t,c,o,h,u,d);const r=t.profile.count;for(let i=0;i<r;i++){const p=s+o()*re;let m=1.86+o()**1.32*32;if(t.id===3&&h===-1){if(i>1)continue;m=1.25}t.id===2&&m<15&&Math.abs(e+(h===1?0:3))%6<3&&(m+=15),t.id===0&&(m+=1.38+(h<0&&e%11===5?18:0)),h>0&&e%7===2&&t.id!==2&&Math.abs(p-s-24)<10&&m<12&&(m+=12),t.id===4&&e%6===3&&(m+=8);const x=t.x(p)+h*(t.width+m),v=t.profile.height+o()*t.profile.range,w=t.id===1&&i%3===1,_=v*(w?.34:t.profile.crown)*(.74+o()*.45),j=t.y(p,x)-.22;d(x,p,v*.013,"wood");const q=.64+o()*.36;if(t.id===1&&m<10&&!w){const Z=i%2?c.snag:c.broken,P=i%5===0?v*.46:v;Z.add(x,j,-p,v,P,v,2235190,o()*6.28,0,(q-.81)*.44),u.push([x,p,P,.8]);continue}if(m<12&&t.id!==3&&c.trunk.add(x,j+v*.157,-p,v*.027,v*.36,v*.027,t.id===2?12826789:3680542),t.id===4&&i%7!==0){c.canopy.add(x,j+v*.48,-p,_,v,1,new ke(q,1,i%2?.01:.12),o()<.5?0:Math.PI),u.push([x,p,v,_]);continue}c.tree.add(x,j+v/2,-p,_,v,1,new ke(q,q*(t.id===2?.55+o()*.45:1),w?.05:q),o()>.5?0:Math.PI),u.push([x,p,v,_])}for(let i=0;i<(t.id===2?0:t.id===3?15:36);i++){const p=s+o()*re,m=t.x(p)+h*(t.width+1.23+o()**2*9),x=.3+o()**2*(t.id===3?1.6:t.id===1?1.35:2.6);x>1&&t.id!==0&&d(m,p,.41*x,"rock"),c.rock.add(m,t.y(p,m)-(t.id===0?.33:.21),-p,x,x*(t.id===0?.37:.91),x*1.06,[14477815,2301473,6906157,7954754,4215344][t.id],o()*3)}if(t.id===4||t.id===0){const i=ce(8371*e+h*5363);for(let p=0;p<(t.id===4?81:17);p++){const m=s+48*i(),x=t.x(m)+h*(t.width+1.13+i()**2*7),v=(t.id===4?.6:1.05)+i()**2*3.42,w=t.y(m,x)+v*.41;t.id===4?c.canopy.add(x,w,-m,v*(.68+i()*.46),v,1,new ke(.47+i()*.48,1,p%4?.8:.31),i()<.5?0:Math.PI):c.tree.add(x,w,-m,v*.58,v,1,13359854,i()<.5?0:Math.PI)}}if(t.id>=1){const i=ce((e*33+h)*735859),p=t.id===2;for(let m=0;m<(p?114:t.id===1?62:h>0?34:5);m++){const x=s+i()*re,v=p?i()**2*5+.42:t.id===1?.91+i()*6:h>0?i()**2*16+1.4:1.55,w=t.x(x)+h*(t.width+v),_=p?.29+i()*.49:t.id===1?.4+i()*.98:.84+i()*1.85,j=t.y(x,w)+_*(p?.27:.115);c.foliage.add(w,j,-x,_*(p?1.52:1.32),_,1,i()>.5?16772825:13548698,i()>.5?0:Math.PI)}}if(t.id!==2&&t.id!==4&&!(t.id===3&&h===-1))for(let i=0;i<re;i+=12){const p=s+i,m=t.x(p)+h*(t.width+.37),x=t.y(p,m);d(m,p,.056,"post"),c.post.add(m,x+.25,-p,.133,1.32,.133,h===1?16733216:16769925,-Math.atan(t.slope(p)))}}for(const h of Object.values(c)){const r=h.mesh();r&&a.add(r)}this.scene.add(a),this.parts.set(e,a)}shadows(e){const{ctx:t,u:s}=this,o=s.sun.value;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,768,768),this.shadowFrom=e.s,s.shadowAt.value.set(e.x,e.s+25),t.scale(4.8,4.8),t.translate(80-e.x,55-e.s);const a=-o.x/(o.y+.24),l=o.z/(o.y+.24);for(const d of this.parts.values())for(const[f,c,u,h]of d.shadows){if(Math.abs(c-e.s-35)>135)continue;t.fillStyle="#252535ad",t.beginPath(),t.ellipse(f,c,h*.32,h*.43,0,0,Math.PI*2),t.fill(),t.save(),t.translate(f,c),t.rotate(Math.atan2(l,a));const r=u*Math.hypot(a,l);t.fillStyle="#10172782",t.beginPath(),t.ellipse(r*.59,0,r*.41,h*.34,0,0,Math.PI*2),t.fill(),t.fillRect(0,-.17,r*.8,.34),t.restore()}this.shadowPixels=t.getImageData(0,0,768,768).data,s.shadowTex.value.needsUpdate=!0}update(e,t){const s=Math.floor(e.s/re),o=[4,6,8,9][t],a=Math.cos(e.yaw)<-.3?4:o,l=Math.cos(e.yaw)<.3?o:4;for(const c of this.parts.keys())(c<s-l||c>s+a)&&this.remove(c);for(let c=s-l;c<=s+a;c++)this.parts.has(c)||this.generate(c,e.road);(Math.abs(e.s-this.shadowFrom)>28||Math.abs(e.x-this.u.shadowAt.value.x)>54)&&this.shadows(e);const d=Math.floor(384+4.8*(e.x-this.u.shadowAt.value.x)),f=Math.floor(384+4.8*(e.s-this.u.shadowAt.value.y));this.u.shade.value=1-this.shadowPixels[(f*768+d)*4]/255}}function Vs(n){const e=ce(132),t=new _e;t.setAttribute("position",new Ee(Float32Array.from({length:3*4500},e),3));const s=new I({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:B+`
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
    void main(){gl_FragColor=tint;gl_FragColor.a*=1.-smoothstep(.1,.5,length((gl_PointCoord-.5)*(region==4.?vec2(4.7,1.):vec2(1.))));}`}),o=new St(t,s);return o.frustumCulled=!1,o.renderOrder=10,o}const ye=new L;function $(n,e,t,s,o,a){const l=2*Math.PI*o/4,d=Math.max(a-2*o,0),f=Math.PI/4;ye.copy(e),ye[s]=0,ye.normalize();const c=.5*l/(l+d),u=1-ye.angleTo(n)/f;return Math.sign(ye[t])===1?u*c:d/(l+d)+c+c*(1-u)}class De extends Ae{constructor(e=1,t=1,s=1,o=2,a=.1){const l=o*2+1;if(a=Math.min(e/2,t/2,s/2,a),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:s,segments:o,radius:a},l===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const f=new L,c=new L,u=new L(e,t,s).divideScalar(2).subScalar(a),h=this.attributes.position.array,r=this.attributes.normal.array,i=this.attributes.uv.array,p=h.length/6,m=new L,x=.5/l;for(let v=0,w=0;v<h.length;v+=3,w+=2)switch(f.fromArray(h,v),c.copy(f),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[v+0]=u.x*Math.sign(f.x)+c.x*a,h[v+1]=u.y*Math.sign(f.y)+c.y*a,h[v+2]=u.z*Math.sign(f.z)+c.z*a,r[v+0]=c.x,r[v+1]=c.y,r[v+2]=c.z,Math.floor(v/p)){case 0:m.set(1,0,0),i[w+0]=$(m,c,"z","y",a,s),i[w+1]=1-$(m,c,"y","z",a,t);break;case 1:m.set(-1,0,0),i[w+0]=1-$(m,c,"z","y",a,s),i[w+1]=1-$(m,c,"y","z",a,t);break;case 2:m.set(0,1,0),i[w+0]=1-$(m,c,"x","z",a,e),i[w+1]=$(m,c,"z","x",a,s);break;case 3:m.set(0,-1,0),i[w+0]=1-$(m,c,"x","z",a,e),i[w+1]=1-$(m,c,"z","x",a,s);break;case 4:m.set(0,0,1),i[w+0]=1-$(m,c,"x","y",a,e),i[w+1]=1-$(m,c,"y","x",a,t);break;case 5:m.set(0,0,-1),i[w+0]=$(m,c,"x","y",a,e),i[w+1]=1-$(m,c,"y","x",a,t);break}}static fromJSON(e){return new De(e.width,e.height,e.depth,e.segments,e.radius)}}function et(n,e,t){const s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);const o=new Ze(s);return o.colorSpace=Kt,o.anisotropy=4,o}function yt(n=!1){return et(512,256,(e,t,s)=>{const o=ce(8559),{sin:a}=Math,l=e.createImageData(t,s);for(let d=0;d<t*s;d++){const f=d%t,c=d/t|0,u=c+5*a(f*.023+c*.07)+3*a(f*.02)+4*a(.034*c),h=n?75+8*a(u)+11*a(u*.58)+17*a(u*.124)+o()*13:22+o()**3*16;l.data.set(n?[h*1.35,h*.69,h*.32,255]:[h,h*1.03,h*1.11,255],d*4)}if(e.putImageData(l,0,0),n){const d=e.createLinearGradient(0,0,0,s);d.addColorStop(0,"#0009"),d.addColorStop(.2,"#fff2"),d.addColorStop(.63,"#0001"),d.addColorStop(1,"#000a"),e.fillStyle=d,e.fillRect(0,0,t,s)}})}function Xs(n){return et(512,512,(e,t,s)=>{e.translate(256,256);const o=(d,f)=>{e.fillStyle=f,e.beginPath(),e.arc(0,0,d,0,Math.PI*2),e.fill()},a=(d,f,c,u,h="#ffedcd")=>{e.font="500 "+u+"px Arial",e.fillStyle=h,e.textAlign="center",e.textBaseline="middle",e.fillText(d,f,c)};o(255,"#3b3d42"),o(248,"#080909");const l=e.createLinearGradient(0,-242,0,242);if(l.addColorStop(0,"#0c0b0a"),l.addColorStop(.52,"#242325"),l.addColorStop(1,"#141315"),o(238,l),n<2){const d=n?35:48;for(let f=0;f<=d;f++){const c=-2.29+4.58*f/d,u=f%(n?5:4)===0;e.save(),e.rotate(c),e.fillStyle=n&&f>=30?"#ee4f2c":"#f9eed3",e.fillRect(-2,-220,u?6:3,u?25:13),e.restore(),u&&a(n?f/5:f*5,Math.sin(c)*163,-Math.cos(c)*163,31)}if(a(n?"1/min × 1000":"km/h",0,62,20),n){e.save(),e.translate(0,125),o(62,"#55504b"),o(58,"#100e0e");for(let f=0;f<12;f++)e.rotate(Math.PI/6),e.fillStyle="#ceb99c",e.fillRect(-2,-55,4,8);e.fillStyle="#ffae4e",e.fillRect(-2,-36,4,36),e.rotate(-1.3),e.fillRect(-3,-29,6,29),e.restore()}else{for(let f=0;f<6;f++)e.fillStyle="#070808",e.fillRect(-74+f*25,-88,23,36),a("128904"[f],-63+f*25,-69,25);a("0 0 0 0",0,122,22)}}else{for(let d=0;d<3;d++){const f=d*2.094;e.save(),e.rotate(f),e.translate(0,-80);for(let c=-5;c<=5;c++)e.save(),e.rotate(c*.18),e.fillStyle="#ffedce",e.fillRect(-2,-129,c%5?3:6,c%5?9:22),e.restore();e.rotate([.48,.78,-.15][d]),e.fillStyle="#ff9d26",e.fillRect(-3,-118,6,122),o(15,"#0c0c0d"),e.restore()}a("E    1/2    F",0,-161,22),a("°C",-81,14,24),a("OIL",91,13,22)}})}class Zs{constructor(e){const t=this.scene=new Ye;this.camera=new Ve(61,1,.018,10),this.rear=new Ve(38,3,.1,520),this.target=new je(480,160),this.sides=[new je(240,135),new je(240,135)],this.turn=0,this.nextMirror=0,this.lean=0;const s=this.light=new Yt(16772575,5461088,1.8),o=this.rim=new Qt(16761497,2);t.add(s,o,o.target),o.target.position.set(.15,.92,-.61),Object.assign(o.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.08,far:7}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.002,o.shadow.bias=-24e-5;const a=(b,M=null,z=1973790)=>new es({color:b,map:M,specular:z,shininess:24}),l=(b,M=null)=>new Tt({color:b,map:M}),d=a(16777215,yt()),f=a(1513500),c=a(526602),u=a(12039861,null,16777215);d.bumpMap=d.map,d.bumpScale=48e-5;const h=a(16777215,yt(!0),6965296),r=(b,M,z,g,T,k=t)=>{const A=new Ce(b,M);return A.position.set(z,g,T),k.add(A),A},i=(b,M,z,g,T,k,A,R=0,N)=>r(R?new De(g,T,k,2,R):new Ae(g,T,k),A,b,M,z,N),p=(b,M,z,g,T)=>{const k=new L(...b),A=new L(...M),R=k.clone().lerp(A,.5),N=r(new Je(z,z,k.distanceTo(A),10),g,...R.toArray(),T);return N.quaternion.setFromUnitVectors(new L(0,1,0),A.sub(k).normalize()),N};function m(b,M,z,g,T,k){const A=[[-.96,-.44],[-.35,.43],[.06,-.1],[.31,.22],[.96,-.44]];for(let R=1;R<A.length;R++){const N=([ie,K])=>[b+g*ie,M+g*K,z];p(N(A[R-1]),N(A[R]),.072*g,T,k)}p([b-g,M-.44*g,z],[b+g,M-.44*g,z],.066*g,T,k),r(new Re(.293*g,32),a(15970131),b+g*.265,M+g*.386,z-5e-4,k)}const x=new I({uniforms:{...e,rearView:{value:this.target.texture}},vertexShader:`
      varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:B+`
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
      }`}),v=new me(2,1,84,32).rotateX(-Math.PI/2),w=v.attributes.position;for(let b=0;b<w.count;b++){const M=w.getZ(b)+.5,z=w.getX(b),g=z*(.83+.14*M),T=-2.435+1.63*M+.25*z**6*(1-M),k=.782+M*.092-.049*z**2-.107*z**10,A=.014*Math.exp(-Math.abs(Math.abs(g)-.57-.071*T)*38);w.setXYZ(b,g,k+A,T)}r(v,x,.33,0,0),m(.33,.831,-2.36,.033,u),i(.33,.796,-2.36,.042,.022,.04,u),i(.29,.777,-.825,2.52,.328,.476,d,.056),i(.32,.793,-.583,2.54,.106,.067,h,.008),i(.31,.849,-.581,2.56,.012,.074,f),i(.31,.733,-.58,2.56,.013,.072,c),i(.31,.668,-.593,2.54,.132,.066,d,.022),i(.68,.788,-.542,.112,.026,.014,f,.005);for(const[b,M]of[[-.36,.132],[.243,.133],[.386,.133],[.948,.16]]){i(b,.88,-.586,M+.017,.094,.035,f,.012),i(b,.88,-.565,M,.076,.013,c,.006);for(let z=-3;z<=3;z++)i(b,.88+z*.0094,-.557,M-.005,.004,.009,f,.001);for(let z=-2;z<=2;z++)i(b+M*.16*z,.88,-.556,.003,.073,.006,f);i(b,.88,-.548,.024,.009,.012,f,.002)}for(let b=-2;b<=2;b++){i(.311+b*.042,.793,-.543,.033,.059,.022,b===0?a(9774613):f,.006);const M=et(64,64,g=>{g.fillStyle="#fff",g.font="42px Arial",g.textAlign="center",g.fillText(["▤","↟","△","▱","▥"][b+2],32,48)}),z=l(14667707,M);z.transparent=!0,r(new me(.021,.022),z,.311+b*.042,.793,-.531)}const _=-.073;i(_,.935,-.669,.456,.247,.242,d,.093),i(_,.94,-.577,.412,.192,.088,c,.044),this.dials=[],this.needles=[];for(const[b,M,z]of[[0,0,.068],[1,.127,.057],[2,-.127,.057]]){const g=_+M,T=.957,k=-.528,A=l(16777215,Xs(b));if(this.dials.push(A),r(new Re(z,64),A,g,T,k),r(new He(z+.001,.0017,8,64),a(6643541),g,T,k),b===2)continue;const R=new Me;t.add(R),R.position.set(g,T,k+.002),this.needles.push(R),i(0,z*.36,0,.0021,z*1.03,.001,l(16749847),0,R),r(new Re(.008,24),f,g,T,k+.003)}for(let b=-7;b<=7;b++)i(_+.021*b,.874,-.529,.018,.012,.009,b===-4?l(15434786):f,.001);this.indicator=i(_,.874,-.523,.012,.006,.003,l(7206032)),i(_-.157,.856,-.44,.138,.018,.022,f,.006).rotation.z=.15,i(_-.226,.846,-.44,.052,.025,.027,c,.008);const j=new Me;t.add(j),j.position.set(_,.922,-.457),j.rotation.x=-.31;const q=this.wheel=new Me;j.add(q),r(new He(.179,.0168,20,104),d,0,0,0,q);const Z=new Rt(new Ae(.0015,.004,.0016),a(6574917),152),P=new Jt;for(let b=0;b<152;b++){const M=b*Math.PI/76;P.position.set(.171*Math.cos(M),.171*Math.sin(M),.0145),P.rotation.z=M+.32,P.updateMatrix(),Z.setMatrixAt(b,P.matrix)}q.add(Z);for(const b of[-1,1])i(b*.122,-.004,0,.113,.048,.03,d,.013,q).rotation.z=.18*b,i(b*.079,-.102,0,.042,.126,.032,d,.012,q).rotation.z=b*.51;const fe=(b,M,z)=>{const g=new De(.202,.122,.078,6,.036),T=g.attributes.position;for(let k=0;k<T.count;k++){const A=T.getX(k),R=T.getY(k);T.setXYZ(k,A*(1+1.83*R),R-.009*(A/.1)**2,T.getZ(k)-.012*(A/.1)**2)}g.computeVertexNormals(),r(g,b,0,-.013,z,q).scale.set(M,M,.65)};fe(d,1.08,.009),fe(f,.99,.015),m(0,.001,.041,.023,u,q);const oe=new I({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 coord;
        void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:B+`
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
        }`});r(new me(1.69,.91),oe,.257,1.212,-.667).rotation.x=.64;for(const b of[-1,1]){const M=b<0?-.57:1.095;p([M,.863,-.91],[M*.86,1.63,-.32],.051,d),p([M*1.055,.863,-.91],[M*.92,1.63,-.32],.028,c),i(M,.701,-.25,.134,.442,1.1,d,.024),i(M,.842,-.28,.14,.03,1,h)}i(.234,1.546,-.416,1.95,.097,.736,d,.031),i(.28,.387,-.65,1.79,.576,.54,c,.012),i(.28,.14,-.24,1.78,.09,1.47,c),i(.31,.603,-.548,.264,.14,.088,c,.012),i(.31,.644,-.497,.214,.032,.016,a(5714201),.003),i(.31,.581,-.494,.178,.017,.023,f,.002);const O=(b,M,z,g,T,k)=>{const A=new Me;t.add(A),A.position.set(b,M,z),A.rotation.y=k,i(0,0,0,g+.022,T+.023,.042,f,.016,A);const R=(k===0?this.target:this.sides[k>0?0:1]).texture,N=new Re(1,64,Math.PI/64),{position:ie,uv:K}=N.attributes,ae=T*.16;for(let G=0;G<K.count;G++){const ve=ie.getX(G),xe=ie.getY(G),Y=Math.sign(ve)*(g/2-ae)+ae*ve,ue=Math.sign(xe)*(T/2-ae)+ae*xe;ie.setXY(G,Y,ue);const Ie=Y/g+.5;K.setXY(G,1-Ie,ue/T+.5)}const ne=l(12175830,R);ne.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <colorspace_fragment>","")},r(N,ne,0,0,.0215,A)};p([.276,1.522,-.66],[.276,1.397,-.61],.017,c),O(.276,1.399,-.61,.236,.065,0),O(-.78,1.091,-.837,.191,.107,.52),O(1.197,1.041,-.76,.191,.107,-.64),t.traverse(b=>{b.material?.isMeshPhongMaterial&&(b.receiveShadow=!0,b.castShadow=b.geometry.type==="CylinderGeometry"||b.parent===q)})}draw(e,t,s,o,a,l,d,f,c){const{camera:u,rear:h}=this,r=[300,480,660,864][d];if(this.target.width!==r&&(this.target.setSize(r,r/3),this.nextMirror=0),a.clockT.value>=this.nextMirror){this.nextMirror=a.clockT.value+1/[10,18,30,40][d];const m=o.road.grade(o.s)*Math.cos(o.yaw)+o.pitch;h.aspect=3,h.updateProjectionMatrix(),h.position.copy(s.position),h.rotation.set(-Math.atan(m)-.05,Math.PI-o.yaw,-o.roll,"YXZ"),e.setRenderTarget(this.target),e.render(t.scene,h);const x=this.turn===0;for(let v=0;v<2;v++){if(!x&&v!==this.turn%2)continue;const w=v===0?-1:1,_=this.sides[v],j=[144,216,304,432][d];_.setSize(j,j*9/16),h.aspect=16/9,h.updateProjectionMatrix(),h.position.copy(s.position),h.position.x+=w*.94*Math.cos(o.yaw),h.position.z+=w*.94*Math.sin(o.yaw),h.position.y-=.18,h.rotation.set(-Math.atan(m)-.092,Math.PI-o.yaw+w*.31,-o.roll,"YXZ"),e.setRenderTarget(_),e.render(t.scene,h)}this.turn++,e.setRenderTarget(null)}this.lean=V(this.lean,o.roll*f,5,l),u.position.set(-this.lean*.59,1.23+o.bump*.007*f,o.pitch*.5*f),u.rotation.set(-.136-o.pitch*.29*f,-this.lean*1.35-c,-this.lean*.7,"YXZ"),u.aspect=s.aspect,u.fov=s.fov,u.updateProjectionMatrix(),this.wheel.rotation.z=-o.angle*14.2,this.needles[0].rotation.z=2.29-4.58*o.speed*3.6/240,this.needles[1].rotation.z=2.29-4.58*o.rpm/7e3,this.indicator.visible=!!a.beams.value,this.light.intensity=[2.6,1.6,.48][a.tod.value];const i=o.road.id===1?.6+.27*Math.sin(o.s*.36+a.clockT.value*3.1)+.1*Math.sin(13*a.clockT.value):0,p=a.tod.value!==0&&o.road.id===0?Math.exp(-.025*(o.s-21-24*Math.round((o.s-21)/24))**2):0;this.light.color.setRGB(1,.85-.48*i-.4*p,.74-.57*i-.39*p),this.light.intensity+=1.4*p+1.13*i;for(const m of this.dials)m.color.set(a.tod.value===2?16755560:a.beams.value?16768434:16777215);this.rim.position.copy(a.sun.value).applyAxisAngle(this.scene.up,o.yaw).multiplyScalar(3).add(this.rim.target.position),this.rim.castShadow=d===3,e.shadowMap.enabled=d===3,this.rim.intensity=[2.8,1.5,.4][a.tod.value]*(1-a.shade.value*.62),this.rim.color.setRGB(...a.sunlight.value.toArray()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,u),e.autoClear=!0}}class Ks{create(){const e=this.ctx=new AudioContext,t=this.master=e.createGain();t.gain.value=0;const s=e.createDynamicsCompressor();t.connect(s).connect(e.destination);const o={};function a(h,r,i,p,m="motor"){const x=e.createGain(),v=e.createBiquadFilter();return x.gain.value=0,v.type=r,v.frequency.value=i,v.Q.value=p,h.connect(v).connect(x).connect(o[m]),h.start(),{gain:x.gain,freq:v.frequency,pitch:h.frequency}}this.bus=o;for(const h of["motor","road","wind","environment","impact"]){const r=e.createGain();r.connect(t),this.bus[h]=r}const l=e.createOscillator();l.setPeriodicWave(e.createPeriodicWave(new Float32Array(14),Float32Array.from([0,.44,.17,1,.12,.08,.51,.07,.07,.29,.04,.05,.22,.07]))),this.engine=a(l,"lowpass",420,.75);const d=e.createOscillator();d.type="triangle",this.low=a(d,"lowpass",180,.5);const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),c=f.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1;function u(h,r=1,i="environment"){const p=e.createBufferSource();return p.buffer=f,p.loop=!0,p.playbackRate.value=.93+Math.random()*.14,a(p,"bandpass",h,r,i)}this.wind=u(230,1.15,"wind"),this.tires=u(390,.94,"road"),this.skid=u(690,6,"road"),this.env=u(300,.8),this.boost=u(120,.85,"motor"),this.noise=f,this.air=u(3300,1.3)}mix(e){if(this.ctx)for(const[t,s]of Object.entries(this.bus))s.gain.setTargetAtTime(e[t]/100,this.ctx.currentTime,.045)}impact(e){if(!this.ctx)return;const t=this.ctx,s=t.createBufferSource(),o=t.createGain(),a=t.createBiquadFilter();s.buffer=this.noise,a.frequency.value={metal:1700,rail:1200,wood:430,post:830}[e.material]||240,a.Q.value=2,s.connect(a).connect(o).connect(this.bus.impact),o.gain.setValueAtTime(S(e.speed/12),t.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.45),s.start(),s.stop(t.currentTime+.46)}play(){window.AudioContext&&(this.ctx||this.create(),this.ctx.state==="suspended"&&this.ctx.resume())}volume(e){this.master?.gain.setTargetAtTime(e*.68,this.ctx.currentTime,.065)}update(e,t){if(!this.ctx)return;const s=(r,i)=>r.setTargetAtTime(i,this.ctx.currentTime,.051),o=S(e.speed/38),a=e.rpm/60,l=e.throttle,d=e.road,f=Math.max(...e.wheels.map(r=>Math.abs(r.slip||0))),c=S((f-.066)*3.6+e.slide)*S(o*5);s(this.engine.pitch,a*(1+.004*Math.sin(13*t))),s(this.engine.gain,.102+.178*l+.105*o),s(this.engine.freq,115+a*(3+l*4.5)),s(this.low.pitch,a*1.5),s(this.low.gain,.08+.086*l),s(this.boost.freq,a*3.1),s(this.boost.gain,.095*l),s(this.wind.gain,o**1.45*.185),s(this.wind.freq,142+o*155);const u=e.wheels[0].material,h={snow:210,ice:330,ash:143,water:440,gravel:370,powder:117,mud:127,dirt:221}[u]??165;s(this.tires.freq,h+o*196+d.rough*135),s(this.tires.gain,(.08+.098*d.rough+e.off*.14+(e.wheels[0].water??0)*.09)*Math.sqrt(o)),s(this.skid.gain,c*(d.id===0?.16:.265)),s(this.skid.freq,d.id===0?405:880+Math.sin(19*t)*34),s(this.env.freq,[360,130,670,244,690][d.id]+27*Math.sin(t*.61)),s(this.env.gain,[.062,.31,.043,.125,.105][d.id]*(.72+.24*Math.cos(t*1.47))),s(this.air.freq,d.id===4?3700+450*Math.sin(t*21):2750),s(this.air.gain,d.id===4?.032*Math.max(0,Math.sin(t*12)):d.id===1?Math.random()**4*.08:.007+.004*Math.cos(t))}}const Ys={wipe:'<path d="M2 6Q12 1 22 6l-4 12Q12 16 6 18Z M12 17l6-11 M10 21h4"/>',audio:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM15 8q4 4 0 8m3-11q7 7 0 14"/>',muted:'<path d="M11 4 5.5 9H2v6h3.5L11 20zM16 9l6 6m0-6-6 6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',collapse:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 3 .6-1h3.8l.6 2.4 2 .9 2.3-1 2.6 3.4-1.6 1.9.4 2.4 2 1.5-1.2 4-2.5.1-1.8 1.7-.5 2.4H8l-.6-2.4-1.9-1.7-2.5-.1-1.2-4 2-1.5.5-2.4-1.7-1.9 2.6-3.4 2.3 1 2-.9z" transform="translate(1 1) scale(.92)"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15.5h8"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-1 1-4"/>',road:'<path d="M3 21 7 3m14 18L17 3M12 3v3m0 4v3m0 4v4"/>',sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',sunset:'<path d="M2 17h20M6 21h12M6.5 16a5.5 5.5 0 0 1 11 0M12 3v4M3 8l2.4 2M21 8l-2.4 2M1 13h2m18 0h2"/>',moon:'<path d="M20.9 14.2A9.3 9.3 0 0 1 9.8 3.1a9.3 9.3 0 1 0 11.1 11.1Z"/>',fire:'<path d="M13 2q2 5-2 8-2-1-2-4c-9 10-2 16 3 16s13-6 1-20Z"/><path d="M12 22q-5-3 1-9 5 7-1 9"/>',leaf:'<path d="M4 18C-1 2 15 7 20 2q4 21-14 17M3 22 15 10"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>',tick:'<path d="m5 12 4 4L19 6" stroke-width="2.5"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',lights:'<path d="M11 5q-5 7 0 14 11 0 11-7T11 5ZM2 9l4-2m-5 7 5-2m-4 7 4-2"/>',refresh:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'};function F(n){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+Ys[n]+"</svg>"}const we=[["Зимний лес","Карелия, Россия","Снег","snow",[-12,-18,-24]],["Леса Канады","Британская Колумбия, Канада","Асфальт","fire",[38,34,27]],["Русская осень","Тверская область, Россия","Грунт","leaf",[14,9,5]],["Калифорния","Малибу, США","Асфальт","sun",[29,24,17]],["Джунгли","Монтеверде, Коста-Рика","Мокрый грунт","leaf",[26,23,19]]],wt={motor:"Двигатель",road:"Шины и дорога",wind:"Ветер",environment:"Окружение",impact:"Столкновения",glass:"Эффекты стекла"},$e=["День","Вечер","Ночь"],Qs=[["Газ","W","↑"],["Тормоз и задний ход","S","↓"],["Руль","A D","← →"],["Ручник","Space"],["Фары","L"],["Дворник","V"],["Сменить освещение","T"],["Начать заново","R"],["Скрыть интерфейс","H"],["Осмотреться","Потянуть мышью"],["Звук","M"],["Полный экран","F"],["Пауза","Esc"]],y=n=>document.getElementById(n),W=(n,e,t,s=!1)=>`<button id="${n}" title="${t}" aria-label="${t}" class="tool">${F(e)}${s?"<span>"+t+"</span>":""}</button>`,Oe=(n,e)=>`<button data-index="${n}">${e}</button>`;function Js(n){document.body.insertAdjacentHTML("beforeend",`
    <main id="menu">
      <div id="cover"></div><div class="veil"></div>
      <header>
        <div class="brand"><img src="${Cs}" alt="">Ponyatnenko</div>
        <nav>${W("help","keyboard","Управление",!0)}${W("audio","audio","Звук")}${W("settings","settings","Настройки")}${W("full","expand","На весь экран")}</nav>
      </header>
      <section id="main">
        <div class="place">${F("pin")}<span id="place"></span></div>
        <h1 id="route"></h1>
        <div class="meta"><span id="temp"></span><i></i>${F("road")}<span id="surface"></span></div>
        <div id="times" role="group" aria-label="Время суток">${$e.map((r,i)=>Oe(i,F(["sun","sunset","moon"][i])+r)).join("")}</div>
        <div class="startrow"><button id="start"><span></span>${F("right")}</button>${W("reset","refresh","Начать заново")}</div>
      </section>
      <section id="routes" aria-label="Выбор маршрута">
        ${we.map(([r],i)=>Oe(i,`<div class="pic" style="background-position:${i%2*100}% ${Math.floor(i/2)*100}%"></div><span>${r}</span><b>${F("tick")}</b>`)).join("")}
      </section>
    </main>
    <div id="hud" hidden>
      <div id="driveTools">${W("pause","pause","Пауза")}${W("lamp","lights","Фары")}${W("wipe","wipe","Дворник · V")}</div>
      <div id="speed"><small id="gear"></small><strong id="kmh">0</strong><span>км/ч</span></div>
      <div id="touch">
        <div><button data-code="KeyA" aria-label="Влево">${F("left")}</button><button data-code="KeyD" aria-label="Вправо">${F("next")}</button></div>
        <div><button data-code="Space">Ручник</button><button data-code="KeyS">Тормоз</button><button data-code="KeyW">Газ</button></div>
      </div>
    </div>
    <div id="notice" role="status"></div>
    <dialog id="paused" aria-labelledby="pauseHeading">
      <small id="journey"></small><h2 id="pauseHeading">Пауза</h2>
      <button id="resume">Продолжить ${F("right")}</button>
      <button id="adjust">Настройки ${F("settings")}</button>
      <button id="keys">Управление ${F("keyboard")}</button>
      <button id="again">Начать заново ${F("refresh")}</button>
      <button id="rescue">Эвакуация ${F("road")}</button>
      <button id="home">В главное меню ${F("left")}</button>
    </dialog>
    <dialog id="modal">
      <div class="heading"><h2 id="modalTitle"></h2>${W("close","close","Закрыть")}</div>
      <section id="controls">
        ${Qs.map(([r,...i])=>"<div>"+r+"<span>"+i.map(p=>"<kbd>"+p+"</kbd>").join(" / ")+"</span></div>").join("")}
        <p>Для заноса на входе в поворот коротко нажмите ручник. Отпустите его и поворачивайте руль в сторону заноса.</p>
      </section>
      <section id="options">
        <h3>Качество графики</h3>
        <div id="graphics">${["Низкое","Среднее","Высокое","Ultra"].map((r,i)=>Oe(i,r)).join("")}</div>
        <p>Влияет на разрешение, дальность прорисовки и частоту обновления зеркал.</p>
        <label for="assist">Стабилизация</label>
        <select id="assist"><option>Ралли · выключена</option><option>Слабая</option><option>Комфорт · обычная</option></select>
        <label for="lens">Оптика</label>
        <select id="lens"><option>Чистая</option><option>Старое ралли</option><option>Bodycam</option></select>
        <label for="volume">Громкость</label>
        <input id="volume" type="range" min="0" max="100">
        ${Object.entries(wt).map(([r,i])=>`<label for="${r}">${i}</label><input type="range" id="${r}" min="0" max="100">`).join("")}
        <label for="shake">Движение камеры</label>
        <input id="shake" type="range" min="0" max="100">
      </section>
    </dialog>
  `);const e={route:0,time:1,quality:1,volume:65,assist:2,lens:0,glass:74,motor:100,wind:64,environment:82,road:80,impact:80,shake:80,muted:!1,playing:!1,current:-1};try{Object.assign(e,JSON.parse(localStorage.getItem("horizon.options")||"{}"))}catch{}const t=()=>{const{playing:r,current:i,route:p,time:m,update:x,...v}=e;try{localStorage.setItem("horizon.options",JSON.stringify(v))}catch{}n.settings(e)},s=(r,i)=>{for(const[p,m]of[...y(r).children].entries())m.setAttribute("aria-pressed",String(p===i))},o=()=>{const[r,i,p,m,x]=we[e.route];y("route").textContent=r,y("place").textContent=i,y("surface").textContent=p;const v=x[e.time];y("temp").innerHTML=F(e.route===3&&e.time===2?"moon":m)+(v<0?"−":"+")+Math.abs(v)+" °C",y("cover").style.backgroundImage="url("+ge(e.route===4?"jungle":e.route)+")",y("cover").className=["day","","night"][e.time],s("routes",e.route),s("times",e.time),s("graphics",e.quality);const w=e.current===e.route;y("start").firstChild.textContent=w?"Продолжить":"Начать поездку",y("reset").hidden=!w,y("audio").innerHTML=F(e.muted||!e.volume?"muted":"audio")};function a(r){y("modalTitle").textContent=r?"Управление":"Настройки",y("controls").hidden=!r,y("options").hidden=r,y("modal").showModal()}y("modal").onclick=r=>{r.target===y("modal")&&y("modal").close()},y("close").onclick=()=>y("modal").close(),y("help").onclick=()=>a(!0),y("settings").onclick=()=>a(!1);for(const r of["assist","lens"])y(r).selectedIndex=e[r],y(r).onchange=()=>{e[r]=y(r).selectedIndex,t()};for(const r of["volume","shake",...Object.keys(wt)])y(r).value=e[r],y(r).oninput=i=>{e[r]=Number(i.target.value),r==="volume"&&(e.muted=!1),t(),o()};for(const[r,i]of[["routes","route"],["times","time"],["graphics","quality"]])for(const p of y(r).children)p.onclick=()=>{e[i]=Number(p.dataset.index),o(),r==="graphics"&&t()};const l=()=>{e.muted=!e.muted,e.volume||(e.muted=!1,e.volume=65,y("volume").value=65),e.playing&&n.volume(e.muted?0:e.volume/100),t(),o(),e.playing&&f(e.muted?"Звук выключен":"Звук включён")};let d;function f(r){y("notice").textContent=r,clearTimeout(d),d=setTimeout(()=>y("notice").textContent="",1650)}async function c(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{f("Полноэкранный режим недоступен в этом браузере")}}document.addEventListener("fullscreenchange",()=>{y("full").innerHTML=F(document.fullscreenElement?"collapse":"expand")}),y("full").onclick=c,y("audio").onclick=l;function u(r=!1){y("paused").close(),n.play(e,r||e.current!==e.route),e.playing=!0,e.current=e.route,y("menu").hidden=!0,y("hud").hidden=!1,document.activeElement?.blur()}function h(){e.playing&&(e.playing=!1,n.pause(),o(),y("journey").textContent=we[e.route][0]+"  ·  "+$e[e.time]+"  ·  "+y("kmh").textContent+" км/ч",y("hud").hidden=!0,y("paused").showModal())}y("resume").onclick=()=>u(),y("adjust").onclick=()=>a(!1),y("keys").onclick=()=>a(!0),y("again").onclick=()=>u(!0),y("rescue").onclick=()=>{n.recover(),u(),f("Машина на дороге")},y("home").onclick=()=>{y("paused").close(),y("menu").hidden=!1},y("paused").oncancel=r=>{r.preventDefault(),u()},y("pause").onclick=h,y("wipe").onclick=n.wipe,y("lamp").onclick=n.lights,y("start").onclick=()=>u(),y("reset").onclick=()=>u(!0);for(const r of document.querySelectorAll("[data-code]"))r.onpointerdown=i=>{r.setPointerCapture(i.pointerId),n.key(r.dataset.code,!0),r.classList.add("held")},r.onlostpointercapture=()=>{n.key(r.dataset.code,!1),r.classList.remove("held")};return addEventListener("keydown",r=>{y("modal").open||r.metaKey||r.altKey||r.ctrlKey||r.repeat||y("paused").open||(r.code==="KeyF"?c():r.code==="KeyM"?l():e.playing?(r.code==="Escape"?h():r.code==="KeyV"?n.wipe():r.code==="KeyR"?(n.restart(),f("С начала маршрута")):r.code==="KeyH"?y("hud").hidden=!y("hud").hidden:r.code==="KeyL"?n.lights():r.code==="KeyT"?(e.time=(e.time+1)%3,n.time(e.time),f($e[e.time])):n.key(r.code,!0),r.preventDefault()):r.code==="Enter"&&document.activeElement===document.body?u():(r.code==="ArrowRight"||r.code==="ArrowLeft")&&(e.route=(e.route+(r.code==="ArrowRight"?1:we.length-1))%we.length,o()))}),addEventListener("keyup",r=>n.key(r.code,!1)),addEventListener("blur",h),document.addEventListener("visibilitychange",()=>{document.hidden&&h()}),o(),t(),e.update=(r,i)=>{const p=String(Math.round(r.speed*3.6)),m=r.reverse?"R":"D"+r.gear;y("kmh").textContent!==p&&(y("kmh").textContent=p),y("gear").textContent!==m&&(y("gear").textContent=m),y("lamp").classList.toggle("on",!!i)},e}const se=new ts({antialias:!0,powerPreference:"high-performance"});se.shadowMap.type=ss;document.body.prepend(se.domElement);const U=ms(),X=new Hs(U),qt=Vs(U);X.scene.add(qt);const Se=new as(se),tt=new rs(X.scene),st=new ls(X.scene),H=new Ve(61,1,.15,520),te=new Zs(U),C=new fs(new jt),J=new Ks;let Fe={},qe=0,Xe=0,Le=0,he=1,Te=0,Mt=1;const Ue=se.domElement;let de=null,ee=0,ot=0;Ue.onpointerdown=n=>{!le.playing||de||(Ue.setPointerCapture(n.pointerId),de={id:n.pointerId,x:n.clientX,pan:ee})};Ue.onpointermove=n=>{de?.id===n.pointerId&&(ot=S(de.pan+(n.clientX-de.x)*1.45/innerWidth,-.69,.67))};function it(){de=null,ot=0}Ue.onlostpointercapture=it;function Lt(){H.aspect=innerWidth/innerHeight;const n=innerWidth*innerHeight;Mt=Math.min(window.devicePixelRatio,Math.sqrt([98e4,18e5,33e5,55e5][he]/n),[.83,1.15,1.6,2][he]),se.setPixelRatio(Mt),se.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{le.playing&&Lt()});function kt(n){gs(U,C.road,n),U.beams.value=+(n!==0),X.shadowFrom=1/0,te.turn=0,te.nextMirror=0}function zt(){it(),ee=0,st.reset(),Se.reset(),tt.reset(),C.reset(),Le=0,Te=0,Fe={},te.turn=0,te.nextMirror=0,te.lean=0}const le=Js({wipe(){Se.wipe()},recover(){st.reset(),C.recover(),tt.reset(),Te=ee=te.nextMirror=te.lean=0},play(n,e){e&&(X.clear(),C.road=new jt(n.route),zt()),(e||n.time!==U.tod.value)&&kt(n.time),Lt(),qt.geometry.setDrawRange(0,Math.floor(C.road.profile.particles*[.32,.64,.86,1][he])),X.update(C,he),J.play(),J.mix(n),J.volume(n.muted?0:n.volume/100),Xe=performance.now()},pause(){it(),Fe={},J.volume(0)},volume(n){J.volume(n)},lights(){U.beams.value=1-U.beams.value},settings(n){C.assist=n.assist,he=U.quality.value=n.quality,J.mix(n)},key(n,e){Fe[n]=e},time:kt,restart:zt});function eo(n){const{x:e,s:t,yaw:s,road:o}=C,a=le.shake/100*(le.lens===2?1.23:1),l=a*((o.rough+.8*C.off)*S(C.speed/12)*(.004*Math.sin(2*t)+.007*Math.sin(.82*t))+C.bump*.024*Math.sin(58*qe));H.position.set(e,o.y(t,e)+1.31+l+C.heave*.32*a,-t),Te=V(Te,C.roll*1.35+.24*Math.atan2(C.v,Math.max(3,Math.abs(C.u))),5,n),ee=V(ee,ot,de?15:6,n),H.rotation.set(Math.atan(o.grade(t)*Math.cos(s)+o.bank(t)*Math.sin(s))-.136+(C.pitch+l*.33)*a,-s-Te*a-ee,C.roll*a+o.bank(t),"YXZ"),H.fov=68+S((C.speed-14)/27)*6+S(1.38-H.aspect)*14,H.updateProjectionMatrix(),U.eye.value.copy(H.position),U.facing.value.set(Math.sin(s),-Math.cos(s)),U.grade.value=o.grade(t)*Math.cos(s)+o.bank(t)*Math.sin(s)+C.pitch;const d=21+192*Math.round((t-21)/192);U.lamp.value.set(o.x(d)+4,o.height(d)+6.5,-d),U.clockT.value=qe,X.update(C,he),st.update(C);const f=C.events;for(const c of f)c.type==="hit"&&J.impact(c);tt.update(n,f),Se.update(n,le,C,U,f),f.length=0,Se.u.pan.value=ee,Se.draw(se,X,H),te.draw(se,X,H,C,U,n,he,a,ee),le.update(C,U.beams.value),J.update(C,qe)}function Dt(n){if(le.playing){const e=S((n-Xe)/1e3,0,.1);for(Xe=n,Le+=e,qe+=e;Le>=1/120;)C.step(1/120,Fe),Le-=1/120;eo(e)}requestAnimationFrame(Dt)}requestAnimationFrame(Dt);
