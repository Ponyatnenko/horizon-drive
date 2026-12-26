import * as T from 'three'
import { damp, clamp } from './road.js'

export class Optics {
  constructor(renderer) {
    const c = document.createElement('canvas')
    c.width = 960
    c.height = 540
    this.ctx = c.getContext('2d')
    const film = new T.CanvasTexture(c)
    film.generateMipmaps = false
    film.minFilter = T.LinearFilter
    const hdr = renderer.extensions.has('EXT_color_buffer_float')
    this.target = new T.WebGLRenderTarget(1, 1, { type: hdr ? T.HalfFloatType : T.UnsignedByteType })
    this.hdr = hdr
    this.scene = new T.Scene()
    this.camera = new T.Camera()
    this.u = {
      outside: { value: 0 },
      pan: { value: 0 },
      blade: { value: 0 },
      speed: { value: 0 },
      film: { value: film },
      frame: { value: this.target.texture },
      px: { value: new T.Vector2() },
      exposure: { value: 1 },
      mode: { value: 0 },
      gain: { value: 1 },
      t: { value: 0 },
      quality: { value: 1 },
    }
    this.scene.add(
      new T.Mesh(
        new T.PlaneGeometry(2, 2),
        new T.ShaderMaterial({
          uniforms: this.u,
          depthTest: false,
          depthWrite: false,
          vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
          fragmentShader: `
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
      }`,
        }),
      ),
    )
    this.reset()
  }
  reset() {
    this.ctx.clearRect(0, 0, 960, 540)
    this.drops = []
    this.phase = 0
    this.wiping = false
    this.angle = 0
    this.u.film.value.needsUpdate = true
    this.u.exposure.value = 1
  }
  wipe() {
    this.wiping = true
  }
  update(dt, opt, car, u, events) {
    if (dt === 0) return
    const c = this.ctx,
      id = car.road.id
    const amount = opt.glass / 100
    const dirty = events.some((e) => e.type === 'hit' || (e.depth > 0.09 && e.wheel < 2))
    const rate = [14, 8, 2, 0.75, 73][id] + (dirty ? 170 : 0)
    let changed = false
    // Moving drops exchange volume on contact and leave a thin wet trail.
    if (id === 4 && amount) {
      for (let i = this.drops.length - 1; i >= 0; i--) {
        const d = this.drops[i]
        c.save()
        c.globalCompositeOperation = 'destination-out'
        c.fillStyle = '#ffffffda'
        c.beginPath()
        c.arc(d.x, d.y, d.r + 1.5, 0, 7)
        c.fill()
        c.restore()
        d.y += dt * (d.r * 8 - car.speed * 0.44)
        d.x += dt * (Math.sin(d.y * 0.08) * 4 - car.v)
        const a = Math.atan2(338 - d.y, 487 - d.x)
        const radius = Math.hypot(338 - d.y, 487 - d.x)
        if (
          d.y > 355 ||
          d.y < 0 ||
          d.x < 0 ||
          d.x > 960 ||
          (this.wiping && Math.abs(a - this.angle - 0.1) < dt * 11 && radius > 74 && radius < 384)
        ) {
          this.drops.splice(i, 1)
          continue
        }
        for (let j = 0; j < i; j++) {
          const other = this.drops[j]
          if ((d.x - other.x) ** 2 + (d.y - other.y) ** 2 < (d.r + other.r) ** 2) {
            d.r = Math.min(7, Math.hypot(d.r, other.r))
            this.drops.splice(j, 1)
            i--
            break
          }
        }
        c.fillStyle = '#cceeff59'
        c.strokeStyle = '#edfaff85'
        c.lineWidth = 0.8
        c.beginPath()
        c.ellipse(d.x, d.y, d.r, d.r * 1.2, 0, 0, 7)
        c.fill()
        c.stroke()
        changed = true
      }
    }
    if (amount)
      for (let k = Math.random(); k < dt * rate; k++) {
        const x = Math.random() * 960,
          y = Math.random() * 340
        const r = 0.65 + Math.random() ** 3 * (dirty ? 7 : 2.4)
        if (id === 4 && !dirty && r > 1.8 && this.drops.length < 62) {
          this.drops.push({ x, y, r })
          continue
        }
        c.fillStyle = ['#deedff95', '#43332899', '#86603680', '#fff7cd4a', '#a4d5ef52'][id]
        if (dirty && id === 4) c.fillStyle = '#522d1980'
        c.beginPath()
        c.ellipse(x, y, r, r * (id === 4 ? 1.6 : 0.83), 0, 0, Math.PI * 2)
        c.fill()
        if (id === 4) {
          c.strokeStyle = '#edfaff9a'
          c.lineWidth = 0.85
          c.beginPath()
          c.arc(x, y, r, 0.3, 2.1)
          c.stroke()
        }
        changed = true
      }
    if (this.wiping) {
      this.phase = Math.min(1, this.phase + dt * 1.14)
      const next = Math.sin(Math.PI * this.phase) * 2.91
      c.save()
      c.translate(487, 338)
      c.globalCompositeOperation = 'destination-out'
      c.lineWidth = 309
      c.strokeStyle = '#fffffffa'
      c.beginPath()
      c.arc(
        0,
        0,
        229,
        Math.PI + 0.09 + Math.min(next, this.angle),
        Math.PI + 0.11 + Math.max(next, this.angle),
      )
      c.stroke()
      c.restore()
      this.angle = next
      if (this.phase >= 1) {
        this.wiping = false
        this.phase = 0
      }
      changed = true
    }
    if (changed) this.u.film.value.needsUpdate = true
    this.u.blade.value = 0.1 + this.angle
    this.u.speed.value = clamp(car.speed / 38)
    this.u.gain.value = amount
    this.u.mode.value = opt.lens
    this.u.quality.value = opt.quality
    this.u.t.value = u.clockT.value
    const ambient = u.tod.value !== 0 ? 0.085 * u.lampWarmth.value : 0
    this.u.exposure.value = damp(
      this.u.exposure.value,
      clamp([0.98, 1.08, 1.21][u.tod.value] - ambient + u.shade.value * 0.07, 0.8, 1.35),
      1.7,
      dt,
    )
  }
  draw(renderer, world, camera) {
    renderer.getDrawingBufferSize(this.u.px.value)
    const { x, y } = this.u.px.value
    const type = this.hdr && this.u.quality.value >= 2 ? T.HalfFloatType : T.UnsignedByteType
    if (this.target.texture.type !== type) {
      this.target.dispose()
      this.target.texture.type = type
    }
    this.target.setSize(x, y)
    this.u.px.value.set(1 / x, 1 / y)
    renderer.setRenderTarget(this.target)
    renderer.render(world.scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(this.scene, this.camera)
  }
}
