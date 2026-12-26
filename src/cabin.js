import {
  paneGeometry,
  pillar,
  paneWidth,
  paneHeight,
  pivotX,
  pivotY,
  innerRadius,
  outerRadius,
} from './windshield.js'
import * as T from 'three'
import { tile } from './materials.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { texture, gauge, trim, tripDisplay } from './instruments.js'
import { clamp, damp } from './road.js'
import { common } from './light.js'

export class Cabin {
  constructor(u, optics) {
    const scene = (this.scene = new T.Scene())
    this.camera = new T.PerspectiveCamera(61, 1, 0.018, 10)
    this.rear = new T.PerspectiveCamera(38, 3, 0.1, 520)
    this.target = new T.WebGLRenderTarget(480, 160)
    this.sides = [new T.WebGLRenderTarget(240, 135), new T.WebGLRenderTarget(240, 135)]
    this.turn = 0
    this.nextMirror = 0
    this.lean = 0
    const lamp = (this.light = new T.HemisphereLight(0xffeddf, 0x535460, 1.8))
    const rim = (this.rim = new T.DirectionalLight(0xffc299, 2))
    scene.add(lamp, rim, rim.target)
    rim.target.position.set(0.15, 0.92, -0.61)
    Object.assign(rim.shadow.camera, {
      left: -1.35,
      right: 1.35,
      top: 1.35,
      bottom: -1.35,
      near: 0.08,
      far: 7,
    })
    rim.shadow.camera.updateProjectionMatrix()
    rim.shadow.mapSize.set(1024, 1024)
    rim.shadow.normalBias = 0.002
    rim.shadow.bias = -0.00024
    const mat = (color, map = null, specular = 0x1e1e1e) =>
      new T.MeshPhongMaterial({ color, map, specular, shininess: 24 })
    const basic = (color, map = null) => new T.MeshBasicMaterial({ color, map })
    const hide = tile('leather_red_02-nor_gl')
    hide.repeat.set(3, 1.2)
    const leather = new T.MeshStandardMaterial({
        map: trim(),
        normalMap: hide,
        normalScale: new T.Vector2(0.58, 0.58),
        roughness: 0.67,
      }),
      rubber = mat(0x24262a),
      black = mat(0x08090a),
      chrome = new T.MeshStandardMaterial({ color: 0xdad8cf, metalness: 0.54, roughness: 0.23 })
    leather.bumpMap = leather.map
    leather.bumpScale = 0.00048
    const wood = new T.MeshPhysicalMaterial({
      map: trim(true),
      roughness: 0.44,
      clearcoat: 0.81,
      clearcoatRoughness: 0.22,
    })
    const instrumentGlass = new T.MeshPhongMaterial({
      color: 0x23334c,
      transparent: true,
      opacity: 0.082,
      specular: 0xd8eaff,
      shininess: 95,
      depthWrite: false,
    })
    const add = (g, m, x, y, z, parent = scene) => {
      const mesh = new T.Mesh(g, m)
      mesh.position.set(x, y, z)
      parent.add(mesh)
      return mesh
    }
    const box = (x, y, z, w, h, d, m, r = 0, parent) =>
      add(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z, parent)
    const rod = (a, b, r, m, parent) => {
      const p = new T.Vector3(...a),
        q = new T.Vector3(...b),
        pos = p.clone().lerp(q, 0.5)
      const mesh = add(new T.CylinderGeometry(r, r, p.distanceTo(q), 10), m, ...pos.toArray(), parent)
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(p).normalize())
      return mesh
    }
    // The two peaks and the sun follow the project's own menu mark.
    function badge(x, y, z, r, m, parent) {
      const peak = [
        [-0.96, -0.44],
        [-0.35, 0.43],
        [0.06, -0.1],
        [0.31, 0.22],
        [0.96, -0.44],
      ]
      for (let i = 1; i < peak.length; i++) {
        const pos = ([a, b]) => [x + r * a, y + r * b, z]
        rod(pos(peak[i - 1]), pos(peak[i]), 0.072 * r, m, parent)
      }
      rod([x - r, y - 0.44 * r, z], [x + r, y - 0.44 * r, z], 0.066 * r, m, parent)
      add(
        new T.CircleGeometry(0.293 * r, 32),
        mat(0xf3af53),
        x + r * 0.265,
        y + r * 0.386,
        z - 0.0005,
        parent,
      )
    }
    // Bonnet, raised creases, ornament and single-arm wiper.
    const bonnet = (this.bonnet = new T.ShaderMaterial({
      uniforms: {
        ...u,
        forwardScene: { value: null },
        forwardDepth: { value: null },
        viewScale: { value: new T.Vector2() },
        forwardClip: { value: new T.Vector2() },
        viewToWorld: { value: new T.Matrix3() },
      },
      vertexShader: `
      varying vec3 p,hoodNormal;
      void main(){hoodNormal=normal;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader:
        common +
        `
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
      }`,
    }))
    // A crowned steel hood with rolled fenders, tapered nose and two pressed ribs.
    const hood = new T.PlaneGeometry(2, 1, 84, 32).rotateX(-Math.PI / 2)
    const grid = hood.attributes.position
    for (let i = 0; i < grid.count; i++) {
      const t = grid.getZ(i) + 0.5
      const side = grid.getX(i)
      const x = side * (0.83 + 0.14 * t)
      const z = -2.435 + 1.63 * t + 0.25 * side ** 6 * (1 - t)
      const crown = 0.782 + t * 0.092 - 0.049 * side ** 2 - 0.107 * side ** 10
      const crease = 0.014 * Math.exp(-Math.abs(Math.abs(x) - 0.57 - 0.071 * z) * 38)
      grid.setXYZ(i, x, crown + crease, z)
    }
    hood.computeVertexNormals()
    add(hood, bonnet, 0.33, 0, 0)
    badge(0.33, 0.831, -2.36, 0.033, chrome)
    box(0.33, 0.796, -2.36, 0.042, 0.022, 0.04, chrome)

    // Share the door centre lines with every full-width layer of the dash.
    // Recess the ends into the inner trim, leaving the outer door skin clear.
    const leftDoor = -0.57,
      rightDoor = 1.095
    const center = (leftDoor + rightDoor) / 2
    const span = rightDoor - leftDoor
    const dash = (y, z, height, depth, material, radius = 0, inset = 0.055) =>
      box(center, y, z, span - 2 * inset, height, depth, material, radius)
    dash(0.777, -0.825, 0.328, 0.476, leather, 0.056, 0.019)
    dash(0.793, -0.583, 0.106, 0.067, wood, 0.008)
    dash(0.849, -0.581, 0.012, 0.074, rubber)
    dash(0.733, -0.58, 0.013, 0.072, black)
    dash(0.668, -0.593, 0.132, 0.066, leather, 0.022)
    const satin = mat(0x817c70)
    dash(0.849, -0.542, 0.003, 0.005, satin, 0.001)
    dash(0.734, -0.543, 0.002, 0.004, satin, 0.001)
    box(0.68, 0.788, -0.542, 0.112, 0.026, 0.014, rubber, 0.005)
    for (const [x, w] of [
      [-0.36, 0.132],
      [0.243, 0.133],
      [0.386, 0.133],
      [0.922, 0.156],
    ]) {
      box(x, 0.88, -0.586, w + 0.017, 0.094, 0.035, rubber, 0.012)
      box(x, 0.88, -0.565, w, 0.076, 0.013, black, 0.006)
      for (let i = -3; i <= 3; i++) box(x, 0.88 + i * 0.0094, -0.557, w - 0.005, 0.004, 0.009, rubber, 0.001)
      for (let i = -2; i <= 2; i++) box(x + w * 0.16 * i, 0.88, -0.556, 0.003, 0.073, 0.006, rubber)
      box(x, 0.88, -0.548, 0.024, 0.009, 0.012, rubber, 0.002)
      box(x, 0.882, -0.541, 0.019, 0.002, 0.002, satin)
      box(x, 0.922, -0.565, w - 0.003, 0.002, 0.012, satin)
      box(x, 0.845, -0.542, w * 0.45, 0.008, 0.009, black, 0.003)
      box(x, 0.845, -0.536, 0.013, 0.004, 0.003, satin, 0.001)
    }

    for (let i = -2; i <= 2; i++) {
      box(0.311 + i * 0.042, 0.793, -0.543, 0.033, 0.059, 0.022, i === 0 ? mat(0x952615) : rubber, 0.006)
      const symbol = texture(64, 64, (c) => {
        c.fillStyle = '#fff'
        c.font = '42px Arial'
        c.textAlign = 'center'
        c.fillText(['▤', '↟', '△', '▱', '▥'][i + 2], 32, 48)
      })
      const m = basic(0xdfcfbb, symbol)
      m.transparent = true
      add(new T.PlaneGeometry(0.021, 0.022), m, 0.311 + i * 0.042, 0.793, -0.531)
    }
    const dx = -0.066
    box(dx, 0.935, -0.669, 0.456, 0.247, 0.242, leather, 0.093)
    box(dx, 0.94, -0.577, 0.412, 0.192, 0.088, black, 0.044)
    this.trip = tripDisplay()
    add(new T.PlaneGeometry(0.059, 0.01475), basic(0xffffff, this.trip.map), dx, 0.927, -0.5269)
    this.dials = []
    this.needles = []
    for (const [type, shift, r] of [
      [0, 0, 0.068],
      [1, 0.1235, 0.053],
      [2, -0.1235, 0.053],
    ]) {
      const x = dx + shift,
        y = type === 0 ? 0.957 : 0.943,
        z = -0.528
      const face = basic(0xffffff, gauge(type))
      this.dials.push(face)
      add(new T.CircleGeometry(r, 64), face, x, y, z)
      add(new T.TorusGeometry(r + 0.001, 0.0017, 8, 64), mat(0x655f55), x, y, z)
      const cap = add(
        new T.SphereGeometry(r, 36, 9, 0, Math.PI * 2, 0, Math.PI * 0.5),
        instrumentGlass,
        x,
        y,
        z + 0.005,
      )
      cap.rotation.x = Math.PI * 0.5
      cap.scale.y = 0.052
      if (type === 2) continue
      const pivot = new T.Group()
      scene.add(pivot)
      pivot.position.set(x, y, z + 0.002)
      this.needles.push(pivot)
      const needle = new T.Shape()
      needle.moveTo(-0.00155, -r * 0.17)
      needle.lineTo(0.00155, -r * 0.17)
      needle.lineTo(0.0006, r * 0.905)
      needle.lineTo(-0.0006, r * 0.905)
      needle.closePath()
      add(new T.ShapeGeometry(needle), basic(0xff9a24), 0, 0, 0, pivot)
      add(new T.TorusGeometry(0.0076, 0.00095, 6, 24), chrome, x, y, z + 0.0031)
      add(new T.CircleGeometry(0.008, 24), rubber, x, y, z + 0.003)
    }
    for (let i = -7; i <= 7; i++) box(dx + 0.021 * i, 0.874, -0.529, 0.018, 0.012, 0.009, rubber, 0.001)
    for (const side of [-1, 1]) {
      const x = dx + side * 0.172
      box(x, 0.88, -0.522, 0.015, 0.015, 0.034, black, 0.006)
      box(x, 0.88, -0.504, 0.013, 0.013, 0.003, chrome, 0.001)
    }
    // Tilted steering column, horn pad and four spokes.
    box(dx - 0.157, 0.856, -0.44, 0.138, 0.018, 0.022, rubber, 0.006).rotation.z = 0.15
    box(dx - 0.226, 0.846, -0.44, 0.052, 0.025, 0.027, black, 0.008)
    const column = new T.Group()
    scene.add(column)
    column.position.set(dx * 0.84, 0.912, -0.419)
    column.rotation.x = -0.358
    const wheel = (this.wheel = new T.Group())
    column.add(wheel)
    const wrap = new T.TorusGeometry(0.179, 0.017, 20, 144)
    const points = wrap.attributes.position
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i),
        y = points.getY(i)
      const radius = Math.hypot(x, y)
      const angle = Math.atan2(y, Math.abs(x))
      const grip = Math.exp(-((angle - 0.33) ** 2) / 0.038)
      const groove = Math.exp(-((angle - 0.66) ** 2) / 0.00076)
      const offset = (radius - 0.179) * (0.28 * grip - 0.07 * groove)
      points.setXYZ(
        i,
        x * (1 + offset / radius),
        y * (1 + offset / radius),
        points.getZ(i) * (1 + 0.16 * grip - 0.11 * groove),
      )
    }
    wrap.computeVertexNormals()
    add(wrap, leather, 0, 0, 0, wheel)
    add(new T.TorusGeometry(0.17, 0.0014, 7, 112), black, 0, 0, 0.014, wheel)
    const seam = new T.InstancedMesh(new T.BoxGeometry(0.0015, 0.004, 0.0016), mat(0x998879), 152)
    const stitch = new T.Object3D()
    for (let i = 0; i < 152; i++) {
      const a = (i * Math.PI) / 76
      stitch.position.set(
        0.171 * Math.cos(a),
        0.171 * Math.sin(a),
        0.0157 + 0.0026 * Math.exp(-((Math.atan2(Math.sin(a), Math.abs(Math.cos(a))) - 0.33) ** 2) / 0.038),
      )
      stitch.rotation.z = a + 0.32
      stitch.updateMatrix()
      seam.setMatrixAt(i, stitch.matrix)
    }
    wheel.add(seam)
    for (const side of [-1, 1]) {
      box(side * 0.122, -0.004, 0, 0.113, 0.048, 0.03, leather, 0.013, wheel).rotation.z = 0.18 * side
      box(side * 0.079, -0.102, 0, 0.042, 0.126, 0.032, leather, 0.012, wheel).rotation.z = side * 0.51
    }
    // A domed trapezoid rather than flat blocks for the padded horn switch.
    const pad = (material, scale, depth) => {
      const geo = new RoundedBoxGeometry(0.202, 0.122, 0.078, 6, 0.036)
      const pos = geo.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          y = pos.getY(i)
        pos.setXYZ(i, x * (1 + 1.83 * y), y - 0.009 * (x / 0.1) ** 2, pos.getZ(i) - 0.012 * (x / 0.1) ** 2)
      }
      geo.computeVertexNormals()
      add(geo, material, 0, -0.025, depth, wheel).scale.set(scale, scale, 0.65)
    }
    pad(leather, 1.08, 0.009)
    pad(black, 1.02, 0.013)
    pad(leather, 0.989, 0.015)
    for (const side of [-1, 1]) {
      const grip = box(side * 0.134, -0.001, 0.015, 0.053, 0.025, 0.008, rubber, 0.004, wheel)
      grip.rotation.z = side * 0.18
      for (let i = -1; i <= 1; i++)
        box(side * 0.134, -0.001 + i * 0.005, 0.019, 0.026, 0.0013, 0.001, black, 0, wheel).rotation.z =
          side * 0.18
    }
    badge(0, -0.001, 0.041, 0.023, chrome, wheel)
    // Render deposits and the wiper only on the actual pane. The cabin depth
    // buffer occludes them behind pillars, mirrors, instruments and trim.
    const glass = new T.ShaderMaterial({
      uniforms: {
        ...u,
        forwardScene: bonnet.uniforms.forwardScene,
        px: optics.px,
        film: optics.film,
        blade: optics.blade,
        gain: optics.gain,
        filmSize: { value: new T.Vector2(paneWidth, paneHeight) },
        pivot: { value: new T.Vector2(pivotX, pivotY) },
        sweep: { value: new T.Vector2(innerRadius, outerRadius) },
      },
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          // Only shade open pixels of the cockpit. The roof overhang and
          // inset rear-view mirror must occlude the pane at every head angle.
          gl_Position.z=gl_Position.w;
        }`,
      fragmentShader:
        common +
        `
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
        }`,
    })
    add(paneGeometry(leftDoor, rightDoor), glass, 0, 0, 0)
    // Windshield frame and door top.
    for (const side of [-1, 1]) {
      const x = side < 0 ? leftDoor : rightDoor
      rod(...pillar(x), 0.051, leather)
      rod([x * 1.055, 0.863, -0.91], [x * 0.92, 1.63, -0.32], 0.028, black)
      box(x, 0.536, -0.25, 0.134, 0.772, 1.1, leather, 0.024)
      box(x, 0.927, -0.277, 0.043, 0.019, 1.16, black, 0.008)
      box(x, 0.915, -0.277, 0.088, 0.015, 1.16, rubber, 0.007)
      // Mirror sail between the sill and the inclined A-pillar.
      const sail = new T.Shape()
      sail.moveTo(-0.9, 0.916)
      sail.lineTo(-0.717, 1.121)
      sail.lineTo(-0.622, 0.941)
      sail.lineTo(-0.622, 0.916)
      sail.closePath()
      const trim = new T.ExtrudeGeometry(sail, { depth: 0.035, bevelEnabled: false })
      trim.rotateY(-Math.PI / 2)
      add(trim, rubber, x + 0.0175, 0, 0)

      box(x, 0.842, -0.28, 0.14, 0.03, 1, wood)
    }
    // The leading roof corners meet the pillars at the upper edge of the glass.
    const roof = new T.BoxGeometry(span + 0.08, 0.097, 0.82, 32)
    const roofPoints = roof.attributes.position
    for (let i = 0; i < roofPoints.count; i++) {
      const z = roofPoints.getZ(i)
      if (z >= 0) continue
      const x = roofPoints.getX(i)
      const edge = Math.min(1, Math.abs(x) / (x < 0 ? 0.78 : 0.71))
      roofPoints.setZ(i, z * (1.73 - 0.63 * edge ** 3))
    }
    roof.computeVertexNormals()
    add(roof, leather, center, 1.546, 0)
    dash(0.387, -0.75, 0.576, 0.35, black, 0.012)
    dash(0.14, -0.24, 0.09, 1.47, black)
    box(0.31, 0.603, -0.548, 0.264, 0.14, 0.088, black, 0.012)
    box(0.31, 0.644, -0.497, 0.214, 0.032, 0.016, mat(0x573119), 0.003)
    box(0.31, 0.581, -0.494, 0.178, 0.017, 0.023, rubber, 0.002)
    const mirror = (x, y, z, w, h, ang) => {
      const parent = new T.Group()
      scene.add(parent)
      parent.position.set(x, y, z)
      parent.rotation.y = ang
      box(0, 0, 0, w + 0.022, h + 0.023, 0.042, rubber, 0.016, parent)
      const map = (ang === 0 ? this.target : this.sides[ang > 0 ? 0 : 1]).texture
      // Stretch a triangle fan over the rounded glass. Keep the UVs planar.
      const geo = new T.CircleGeometry(1, 64, Math.PI / 64)
      const { position, uv } = geo.attributes
      const radius = h * 0.16
      for (let i = 0; i < uv.count; i++) {
        const dx = position.getX(i)
        const dy = position.getY(i)
        const x = Math.sign(dx) * (w / 2 - radius) + radius * dx
        const y = Math.sign(dy) * (h / 2 - radius) + radius * dy
        position.setXY(i, x, y)
        const s = x / w + 0.5
        uv.setXY(i, 1 - s, y / h + 0.5)
      }
      const m = basic(0xb9c9d6, map)
      add(geo, m, 0, 0, 0.0215, parent)
    }
    rod([0.276, 1.522, -0.59], [0.276, 1.397, -0.61], 0.017, black)
    mirror(0.276, 1.399, -0.61, 0.236, 0.065, 0)
    for (const side of [-1, 1]) {
      const x = side < 0 ? leftDoor : rightDoor
      const mount = x + side * 0.19
      const z = side < 0 ? -0.794 : -0.704
      rod([x, 0.967, -0.704], [mount, 1.008, z - 0.01], 0.021, rubber)
      mirror(mount, 1.078, z, 0.191, 0.107, side < 0 ? 0.52 : -0.64)
    }
    scene.traverse((mesh) => {
      if (!mesh.material?.isMeshPhongMaterial && !mesh.material?.isMeshStandardMaterial) return
      mesh.receiveShadow = true
      mesh.castShadow = mesh.geometry.type === 'CylinderGeometry' || mesh.parent === wheel
    })
  }
  draw(renderer, world, camera, car, u, dt, quality, shake, pan, targetBuffer, forwardScene) {
    const { camera: cam, rear } = this
    const mirrorWidth = [300, 480, 660, 864][quality]
    if (this.target.width !== mirrorWidth) {
      this.target.setSize(mirrorWidth, mirrorWidth / 3)
      this.nextMirror = 0
    }
    if (u.clockT.value >= this.nextMirror) {
      this.nextMirror = u.clockT.value + 1 / [10, 18, 30, 40][quality]
      const grade = car.road.grade(car.s) * Math.cos(car.yaw) + car.pitch
      rear.aspect = 3
      rear.updateProjectionMatrix()
      rear.position.copy(camera.position)
      rear.rotation.set(-Math.atan(grade) - 0.05, Math.PI - car.yaw, -car.roll, 'YXZ')
      renderer.setRenderTarget(this.target)
      renderer.render(world.scene, rear)
      // Stagger side views, updating both immediately after a reset.
      const first = this.turn === 0
      for (let j = 0; j < 2; j++) {
        if (!first && j !== this.turn % 2) continue
        const side = j === 0 ? -1 : 1,
          target = this.sides[j]
        const width = [144, 216, 304, 432][quality]
        target.setSize(width, (width * 9) / 16)
        rear.aspect = 16 / 9
        rear.updateProjectionMatrix()
        rear.position.copy(camera.position)
        rear.position.x += side * 0.94 * Math.cos(car.yaw)
        rear.position.z += side * 0.94 * Math.sin(car.yaw)
        rear.position.y -= 0.18
        rear.rotation.set(-Math.atan(grade) - 0.092, Math.PI - car.yaw + side * 0.31, -car.roll, 'YXZ')
        renderer.setRenderTarget(target)
        renderer.render(world.scene, rear)
      }
      this.turn++
      renderer.setRenderTarget(null)
    }
    this.lean = damp(this.lean, car.roll * shake, 5, dt)
    cam.position.set(-this.lean * 0.59, 1.23 + car.bump * 0.007 * shake, car.pitch * 0.5 * shake)
    cam.rotation.set(-0.136 - car.pitch * 0.29 * shake, -this.lean * 1.35 - pan, -this.lean * 0.7, 'YXZ')
    cam.aspect = camera.aspect
    cam.fov = camera.fov
    cam.updateProjectionMatrix()
    this.bonnet.uniforms.forwardScene.value = forwardScene.texture
    this.bonnet.uniforms.forwardDepth.value = forwardScene.depthTexture
    this.bonnet.uniforms.forwardClip.value.set(camera.near, camera.far)
    this.bonnet.uniforms.viewToWorld.value.setFromMatrix4(camera.matrixWorld)
    this.bonnet.uniforms.viewScale.value.set(
      cam.projectionMatrix.elements[0],
      cam.projectionMatrix.elements[5],
    )
    this.wheel.rotation.z = -car.angle * 14.2
    this.needles[0].rotation.z = 2.29 - (4.58 * car.speed * 3.6) / 240
    this.needles[1].rotation.z = 2.29 - (4.58 * car.rpm) / 7000
    this.trip.update(car, u.beams.value, u.tod.value !== 0)
    this.light.intensity = [2.6, 1.6, 0.48][u.tod.value]
    const flame = u.fireWarmth.value
    const warm = u.tod.value !== 0 ? u.lampWarmth.value : 0
    this.light.color.setRGB(1, 0.85 - 0.48 * flame - 0.4 * warm, 0.74 - 0.57 * flame - 0.39 * warm)
    this.light.intensity += 1.4 * warm + 1.13 * flame
    for (const m of this.dials)
      m.color.set(u.tod.value === 2 ? 0xffab68 : u.beams.value ? 0xffddb2 : 0xffffff)
    this.rim.position
      .copy(u.sun.value)
      .applyAxisAngle(this.scene.up, car.yaw)
      .multiplyScalar(3)
      .add(this.rim.target.position)
    this.rim.castShadow = quality === 3
    renderer.shadowMap.enabled = quality === 3
    this.rim.intensity = [2.8, 1.5, 0.4][u.tod.value] * (1 - u.shade.value * 0.62)
    this.rim.color.setRGB(...u.sunlight.value.toArray())
    renderer.setRenderTarget(targetBuffer)
    const alpha = renderer.getClearAlpha()
    renderer.setClearAlpha(0)
    renderer.render(this.scene, cam)
    renderer.setClearAlpha(alpha)
    renderer.setRenderTarget(null)
  }
}
