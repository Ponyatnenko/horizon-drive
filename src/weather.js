import * as T from 'three'
import { random } from './road.js'
import { common } from './light.js'

export function weather(u) {
  const rand = random(132)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from({ length: 3 * 4500 }, rand), 3))
  const m = new T.ShaderMaterial({
    uniforms: { ...u, travel: { value: new T.Vector3() } },
    depthWrite: false,
    transparent: true,
    vertexShader:
      common +
      /*glsl*/ `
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
    }`,
    fragmentShader: `uniform float region;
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
    }`,
  })
  const p = new T.Points(g, m)
  p.frustumCulled = false
  p.renderOrder = 10
  return p
}
