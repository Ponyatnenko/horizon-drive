import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { common } from './light.js'
import { texture } from './instruments.js'

import { skin, shell, lamps } from './coachwork.js'
import { wheels } from './wheels.js'
import { tyreRadius } from './running-gear.js'
const V = (...p) => new T.Vector3(...p)

function finish(group) {
  // Batch static details by finish, leaving only the wheel pivots articulated.
  const bins = new Map()
  for (const mesh of [...group.children]) {
    if (!mesh.isMesh || mesh.material.map) continue
    mesh.updateMatrix()
    const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry
    g.deleteAttribute('uv')
    g.applyMatrix4(mesh.matrix)
    if (!bins.has(mesh.material)) bins.set(mesh.material, [])
    bins.get(mesh.material).push(g)
    group.remove(mesh)
  }
  for (const [material, parts] of bins) {
    const geo = mergeGeometries(parts)
    group.add(new T.Mesh(geo, material))
    parts.forEach((g) => g.dispose())
  }
}
export class Sedan {
  constructor(world, u) {
    this.root = new T.Group()
    this.root.visible = false
    world.scene.add(this.root)
    const body = (this.body = new T.Group())
    this.root.add(body)
    this.capture = new T.WebGLCubeRenderTarget(256, {
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.probe = new T.CubeCamera(0.18, 520, this.capture)
    this.next = 0
    const finishMat = (color, reflection = 0.04, shine = 0) =>
      new T.ShaderMaterial({
        uniforms: {
          ...u,
          paint: { value: new T.Color(color).convertLinearToSRGB() },
          shine: { value: shine },
          gloss: { value: reflection },
          surround: { value: this.capture.texture },
        },
        side: T.DoubleSide,
        vertexShader: `varying vec3 P,N,localPos;
    void main(){localPos=position;P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
        fragmentShader:
          common +
          `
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
    }`,
      })
    const paint = finishMat(0x435969, 0.53),
      glass = finishMat(0x070f15, 0.73),
      seal = finishMat(0x07090b, 0.055)
    const chrome = finishMat(0x63676e, 0.91),
      grey = finishMat(0x33393d, 0.17),
      tyre = finishMat(0x171719, 0.014)
    const cladding = finishMat(0x35434a, 0.26)
    const gold = finishMat(0xdc6914, 0.15, 0.08),
      white = finishMat(0xd9e0da, 0.31, 0.06)
    const red = (this.red = finishMat(0x9a110b, 0.16, 0.37)),
      head = (this.head = finishMat(0xcac8af, 0.29)),
      reverse = (this.reverse = finishMat(0xb8a58f, 0.21))
    const add = (geom, m, pos = [0, 0, 0], group = body) => {
      const mesh = new T.Mesh(geom, m)
      mesh.position.set(...pos)
      group.add(mesh)
      return mesh
    }
    const box = (x, y, z, w, h, d, m, r = 0, group) =>
      add(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, [x, y, z], group)
    function bead(path, r, m) {
      const pts = path.map((p) => V(...p))
      add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(8, pts.length * 3), r, 7, false), m)
    }
    const kit = { add, box, bead, finish, finishMat, paint, chrome, grey, seal, gold, cladding, tyre }
    shell(kit)
    this.wheels = wheels(this.root, kit)
    glass.transparent = true
    glass.depthWrite = false
    glass.forceSinglePass = true
    // The second, far side of the cabin remains tinted through the first pane.
    const upholstery = finishMat(0x493934, 0.045)
    box(0, 0.92, 0.23, 1.535, 0.069, 2.13, seal, 0.03)
    box(0, 0.971, -0.696, 1.411, 0.104, 0.408, grey, 0.046)
    box(0, 0.991, 1.135, 1.384, 0.147, 0.405, upholstery, 0.056)
    for (const side of [-1, 1]) {
      box(side * 0.394, 1.026, 0.319, 0.538, 0.327, 0.15, upholstery, 0.063).rotation.x = 0.16
      box(side * 0.394, 1.222, 0.372, 0.341, 0.17, 0.139, upholstery, 0.056)
      box(side * 0.394, 1.113, 1.18, 0.321, 0.139, 0.143, upholstery, 0.047)
    }
    const column = new T.Group()
    body.add(column)
    column.position.set(-0.378, 0.967, -0.42)
    column.rotation.x = -0.34
    this.steering = new T.Group()
    column.add(this.steering)
    add(new T.TorusGeometry(0.172, 0.017, 12, 56), seal, [0, 0, 0], this.steering)
    box(0, 0, 0, 0.325, 0.046, 0.034, seal, 0.015, this.steering)
    box(0, -0.016, 0, 0.151, 0.111, 0.046, grey, 0.022, this.steering)
    for (const side of [-1, 1])
      box(side * 0.078, -0.091, 0, 0.03, 0.139, 0.031, seal, 0.012, this.steering).rotation.z = side * 0.51
    finish(this.steering)
    box(0, 1.29, -0.437, 0.252, 0.079, 0.036, seal, 0.012)
    box(0, 1.028, 1.33, 0.238, 0.046, 0.076, seal, 0.018)
    box(0, 1.036, 1.369, 0.212, 0.021, 0.013, red, 0.005)
    const profiles = [
      [-1.05, 0.879, 0.816],
      [-0.989, 0.944, 0.809],
      [-0.404, 1.335, 0.714],
      [-0.32, 1.39, 0.687],
      [-0.19, 1.411, 0.682],
      [0.235, 1.433, 0.68],
      [0.78, 1.412, 0.687],
      [0.91, 1.39, 0.695],
      [1.02, 1.345, 0.71],
      [1.57, 0.985, 0.806],
      [1.652, 0.952, 0.819],
    ]
    const canopy = profiles.map(([z, y, w]) =>
      Array.from({ length: 25 }, (_, i) => {
        const t = i / 12 - 1
        return [w * t, y + 0.031 * (1 - t * t), z + (z < 0 ? 1 : -1) * 0.052 * t * t]
      }),
    )
    add(skin(canopy.slice(0, 3)), glass)
    add(skin(canopy.slice(-3)), glass)
    add(skin(canopy.slice(2, -2).map((row) => row.map(([x, y, z]) => [x, y + 0.012, z]))), paint)
    for (let j = 0; j < 10; j++) {
      const k = (j + 0.6) / 10
      const path = canopy
        .at(-3)
        .map((p, i) => p.map((v, a) => v + (canopy.at(-2)[i][a] - v) * k + (a === 1 ? 0.005 : 0)))
      bead(path, 0.0013, grey)
    }
    for (const side of [-1, 1]) {
      const reflect = (pts) => pts.map(([x, y, z]) => [x * side, y, z])
      const outline = canopy.map((row) => row[24])
      const sill = outline.map(([, y, z]) => [0.816, 0.912 + 0.026 * z, z])
      add(skin(outline.map((point, i) => reflect([point, sill[i]]))), glass)
      bead(reflect(outline), 0.028, paint)
      bead(reflect(outline.map(([x, y, z]) => [x + 0.018, y - 0.015, z])), 0.008, chrome)
      bead(reflect(sill), 0.019, seal)
      bead(reflect(sill.map(([x, y, z]) => [x + 0.023, y, z])), 0.007, chrome)
      const post = [
        [
          [0.826, 0.929, 1.065],
          [0.716, 1.366, 0.868],
        ],
        [
          [0.83, 0.941, 1.238],
          [0.736, 1.342, 1.009],
        ],
        [
          [0.821, 0.948, 1.6],
          [0.824, 0.986, 1.53],
        ],
      ]
      add(skin(post.map(reflect)), paint)
      bead(reflect(post[0]), 0.012, seal)
      bead(reflect(post[1]), 0.015, paint)
      for (const z of [0.183, 0.244]) {
        const near = [0.827, 0.917, z],
          far = [0.699, 1.406, z + 0.035]
        bead(reflect([near, far]), 0.009, seal)
      }
      add(
        skin([
          reflect([
            [0.827, 0.917, 0.183],
            [0.699, 1.406, 0.218],
          ]),
          reflect([
            [0.827, 0.917, 0.244],
            [0.699, 1.406, 0.279],
          ]),
        ]),
        seal,
      )
      bead(
        reflect([
          [0.831, 0.931, 0.844],
          [0.721, 1.368, 0.73],
        ]),
        0.01,
        seal,
      )
      bead(
        reflect([
          [0.827, 0.945, 1.054],
          [0.724, 1.364, 0.854],
        ]),
        0.004,
        chrome,
      )
      // Rubber surround and a folded wiper against the curved windshield.
      bead(
        reflect([
          [0, 0.92, -1.044],
          [0.421, 0.915, -1.039],
          [0.814, 0.89, -0.996],
        ]),
        0.014,
        seal,
      )
    }
    lamps(kit, head, red, reverse)
    this.wiper = new T.Group()
    body.add(this.wiper)
    this.wiper.position.set(0, 0.926, -1.051)
    this.wiper.rotation.x = 0.974
    this.arm = new T.Group()
    this.wiper.add(this.arm)
    box(-0.387, 0, 0.003, 0.773, 0.014, 0.018, seal, 0.006, this.arm)
    box(-0.465, 0.009, 0, 0.581, 0.007, 0.009, grey, 0, this.arm)
    box(0, 0.38, -2.444, 0.525, 0.135, 0.013, seal, 0.006)
    box(0, 0.294, -2.405, 0.739, 0.068, 0.021, seal, 0.009)
    for (let i = -1; i <= 1; i++) box(0, 0.287 + i * 0.017, -2.419, 0.67, 0.005, 0.009, grey)
    for (const side of [-1, 1]) {
      box(side * 0.574, 0.308, -2.407, 0.268, 0.069, 0.02, seal, 0.009)
      box(side * 0.574, 0.308, -2.418, 0.241, 0.048, 0.012, white, 0.006)
    }
    box(0, 0.654, -2.335, 0.684, 0.336, 0.094, chrome, 0.039)
    box(0, 0.656, -2.387, 0.623, 0.282, 0.017, seal, 0.008)
    for (let j = 0; j < 8; j++) box(0, 0.534 + j * 0.034, -2.398, 0.606, 0.009, 0.008, chrome)
    box(0, 0.654, -2.404, 0.017, 0.274, 0.011, chrome)
    box(0, 0.686, 2.334, 0.65, 0.205, 0.051, grey, 0.018)
    box(0, 0.807, 2.345, 0.668, 0.022, 0.036, chrome, 0.01)
    const plate = texture(512, 112, (c) => {
      c.fillStyle = '#e5e1d5'
      c.fillRect(0, 0, 512, 112)
      c.font = 'bold 72px Arial'
      c.fillStyle = '#1b2631'
      c.textAlign = 'center'
      c.fillText('HORIZON', 256, 82)
    })
    const plateMat = new T.MeshBasicMaterial({ map: plate })
    for (const dir of [-1, 1]) {
      add(new T.PlaneGeometry(0.492, 0.109), plateMat, [
        0,
        dir > 0 ? 0.68 : 0.38,
        dir > 0 ? 2.365 : -2.452,
      ]).rotation.y = dir > 0 ? 0 : Math.PI
    }
    for (const x of [-0.602, -0.518]) {
      add(new T.CylinderGeometry(0.038, 0.038, 0.25, 32, 1, true), chrome, [x, 0.197, 2.289]).rotation.x =
        Math.PI / 2
      add(new T.CylinderGeometry(0.033, 0.033, 0.22, 32), seal, [x, 0.197, 2.297]).rotation.x = Math.PI / 2
      add(new T.TorusGeometry(0.035, 0.003, 8, 28), chrome, [x, 0.197, 2.415])
    }
    box(0, 0.831, -2.329, 0.046, 0.03, 0.052, chrome, 0.009)
    for (const [z, y] of [
      [-2.335, 0.87],
      [2.322, 0.875],
    ]) {
      bead(
        [
          [-0.048, y, z],
          [-0.016, y + 0.04, z],
          [0.002, y + 0.011, z],
          [0.017, y + 0.024, z],
          [0.047, y, z],
        ],
        0.005,
        chrome,
      )
      bead(
        [
          [-0.048, y, z],
          [0.047, y, z],
        ],
        0.004,
        chrome,
      )
      add(new T.SphereGeometry(0.011, 12, 8), gold, [0.011, y + 0.031, z])
    }
    finish(body)
    const shadow = texture(128, 256, (c) => {
      c.filter = 'blur(9px)'
      c.fillStyle = '#000e'
      c.fillRect(17, 18, 94, 220)
    })
    add(
      new T.PlaneGeometry(2.63, 5.42),
      new T.MeshBasicMaterial({
        map: shadow,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
      [0, 0.026, 0],
      this.root,
    ).rotation.x = -Math.PI / 2
  }
  update(renderer, world, c, u, t, wipe) {
    const r = c.road,
      co = Math.cos(c.yaw),
      si = Math.sin(c.yaw)
    this.root.position.set(c.x, r.y(c.s, c.x), -c.s)
    this.root.rotation.set(
      r.grade(c.s) * co + r.bank(c.s) * si,
      -c.yaw,
      r.bank(c.s) * co - r.grade(c.s) * si,
      'YXZ',
    )
    this.steering.rotation.z = -c.angle * 14.2
    this.arm.rotation.z = -wipe
    this.body.position.y = c.heave * 0.42
    this.body.rotation.set(c.pitch, 0, c.roll)
    for (const { pivot, rim, index } of this.wheels) {
      const wheel = c.wheels[index]
      pivot.rotation.y = -wheel.steering
      rim.rotation.x = wheel.rotation
      const s = c.s + wheel.a * co - wheel.b * si,
        x = c.x + wheel.a * si + wheel.b * co
      const plane = this.root.position.y + this.root.rotation.x * wheel.a + this.root.rotation.z * wheel.b
      pivot.position.y = tyreRadius - 0.004 + T.MathUtils.clamp(r.y(s, x) - plane, -0.105, 0.095)
    }
    this.red.uniforms.shine.value = c.braking ? 1.54 : u.beams.value ? 0.46 : 0.09
    this.reverse.uniforms.shine.value = c.reverse ? 1.6 : 0
    this.head.uniforms.shine.value = u.beams.value * 1.07
    if (t >= this.next) {
      this.root.visible = false
      this.probe.position.copy(this.root.position)
      this.probe.position.y += 1.54
      world.weather.visible = false
      this.probe.update(renderer, world.scene)
      world.weather.visible = true
      this.next = t + [0.72, 0.49, 0.32, 0.21][u.quality.value]
    }
    this.root.visible = true
  }
}
