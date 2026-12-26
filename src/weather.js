import * as T from 'three'
import { random } from './road.js'
import { common } from './light.js'

export function weather(u) {
  const rand = random(132)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from({ length: 3 * 4500 }, rand), 3))
  const m = new T.ShaderMaterial({
    uniforms: u,
    depthWrite: false,
    transparent: true,
    vertexShader:
      common +
      /*glsl*/ `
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
    }`,
    fragmentShader: `uniform float region;varying vec4 tint;varying vec2 turn;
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
    }`,
  })
  const p = new T.Points(g, m)
  p.frustumCulled = false
  p.renderOrder = 10
  return p
}
