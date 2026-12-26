import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { common } from './light.js'
import { texture } from './instruments.js'

const V = (...p) => new T.Vector3(...p)
const tau = Math.PI * 2

// A skin through cross sections. The rows follow the pressed metal folds.
function skin(rows) {
  const pts = rows.flat(2),
    index = [],
    n = rows[0].length
  for (let i = 1; i < rows.length; i++)
    for (let j = 1; j < n; j++) {
      const k = i * n + j
      index.push(k - n - 1, k - 1, k, k - n - 1, k, k - n)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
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
        vertexShader: `varying vec3 P,N;
    void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
        fragmentShader:
          common +
          `
    uniform samplerCube surround;
    uniform vec3 paint;
    uniform float gloss,shine;
    varying vec3 P,N;
    void main(){
      vec3 norm=normalize(N),V=normalize(cameraPosition-P);
      if(dot(norm,V)<0.)norm=-norm;
      vec3 R=reflect(-V,norm);
      float f=pow(1.-sat(dot(V,norm)),4.);
      vec3 env=textureCube(surround,R).rgb;
      float spec=pow(sat(dot(R,sun)),190.);
      vec3 light=ambient*(.48+.36*norm.y)+sunlight*sat(dot(norm,sun))*.57;
      vec3 local=vec3(0.);
      if(tod!=0.)for(int i=0;i<5;i++){
        vec3 d=street[i]-P;
        local+=vec3(1.,.54,.21)*exp(-.012*dot(d,d))*(.56+pow(sat(dot(R,normalize(d))),67.)*4.);
      }
      vec3 c=paint*(light+local)+paint*shine;
      float fluting=.78+.22*cos(P.y*294.);
      if(paint.r>paint.g*2.6)c*=fluting;
      if(shine>.6 && paint.b>.55)c+=vec3(.28,.21,.14)*fluting;
      c+=gloss*(env*(.72+f*.92)+spec*sunlight+local*.37);
      float transmission=abs(gloss-.73)<.002?(.61+.32*f):1.;
      gl_FragColor=vec4(c,transmission);
    }`,
      })
    const paint = finishMat(0x243241, 0.49),
      glass = finishMat(0x070f15, 0.73),
      seal = finishMat(0x07090b, 0.055)
    const chrome = finishMat(0x72787e, 0.93),
      grey = finishMat(0x33393d, 0.17),
      tyre = finishMat(0x171719, 0.014)
    const gold = finishMat(0xf9851b, 0.15, 0.22),
      white = finishMat(0xd9e0da, 0.31, 0.06)
    const red = (this.red = finishMat(0xe61309, 0.16, 0.37)),
      head = (this.head = finishMat(0xffe2ab, 0.29)),
      reverse = (this.reverse = finishMat(0xb8a58f, 0.21))
    const add = (geom, m, pos = [0, 0, 0], group = body) => {
      const mesh = new T.Mesh(geom, m)
      mesh.position.set(...pos)
      group.add(mesh)
      return mesh
    }
    const box = (x, y, z, w, h, d, m, r = 0, group) =>
      add(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), m, [x, y, z], group)
    function bead(path, r, m) {
      const pts = path.map((p) => V(...p))
      add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(8, pts.length * 3), r, 7, false), m)
    }
    // Body cross-section tapers and rounds into the bumpers. Wheel wells open
    // into the rocker panel instead of hiding wheels behind solid bodywork.
    const rows = [],
      rail = [],
      seam = []
    for (let i = 0; i <= 184; i++) {
      const z = -2.31 + (i * 4.62) / 184,
        edge = Math.abs(z) / 2.31
      const width = 0.897 - 0.052 * edge ** 6 - 0.064 * edge ** 42
      const roof = 0.918 + 0.032 * z - 0.045 * edge ** 7
      const arch = Math.min(Math.abs(z - 1.51), Math.abs(z + 1.29))
      const cut = 0.214 + 0.488 * Math.sqrt(Math.max(0, 1 - (arch / 0.397) ** 4))
      const bulge = 0.019 * Math.max(0, 1 - arch ** 2 / 0.275)
      const right = [
        [width - 0.048, cut, z],
        [width - 0.018, cut + 0.011, z],
        [width + bulge, Math.max(0.54, cut + 0.026), z],
        [width + bulge, 0.759 + 0.01 * z, z],
        [width - 0.006, roof - 0.094, z],
        [width - 0.028, roof - 0.043, z],
        [width - 0.079, roof - 0.02, z],
        [width - 0.173, roof - 0.016, z],
        [width - 0.198, roof - 0.009, z],
        [0.34, roof, z],
      ]
      rows.push([
        ...right,
        [0, roof + 0.004, z],
        ...right
          .slice()
          .reverse()
          .map(([x, y, z]) => [-x, y, z]),
      ])
      if (i % 4 === 0) {
        rail.push([width - 0.023, roof - 0.044, z])
        seam.push([width + bulge, 0.744 + 0.01 * z, z])
      }
    }
    add(skin(rows), paint)
    box(0, 0.46, 0, 1.245, 0.54, 4.51, seal, 0.06)
    box(0, 0.592, -2.27, 1.58, 0.39, 0.101, paint, 0.05)
    box(0, 0.647, 2.26, 1.615, 0.52, 0.116, paint, 0.046)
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
    add(new T.TorusGeometry(0.164, 0.017, 12, 48), seal, [-0.378, 0.964, -0.42]).rotation.x = -0.34
    box(-0.378, 0.974, -0.431, 0.301, 0.073, 0.081, seal, 0.021)
    box(0, 1.29, -0.437, 0.252, 0.079, 0.036, seal, 0.012)
    const profiles = [
      [-1.045, 0.9, 0.82],
      [-0.98, 0.95, 0.821],
      [-0.41, 1.345, 0.706],
      [-0.32, 1.39, 0.687],
      [-0.19, 1.411, 0.682],
      [0.78, 1.415, 0.684],
      [0.91, 1.39, 0.695],
      [1.02, 1.345, 0.71],
      [1.62, 0.985, 0.816],
      [1.69, 0.926, 0.822],
    ]
    const canopy = profiles.map(([z, y, w]) =>
      Array.from({ length: 25 }, (_, i) => {
        const t = i / 12 - 1
        return [w * t, y + 0.031 * (1 - t * t), z + (z < 0 ? 1 : -1) * 0.052 * t * t]
      }),
    )
    add(skin(canopy), glass)
    add(skin(canopy.slice(2, 8).map((row) => row.map(([x, y, z]) => [x, y + 0.012, z]))), paint)
    for (let j = 0; j < 10; j++) {
      const k = (j + 0.6) / 10
      const path = canopy[7].map((p, i) =>
        p.map((v, a) => v + (canopy[8][i][a] - v) * k + (a === 1 ? 0.005 : 0)),
      )
      bead(path, 0.002, grey)
    }
    this.wheels = []
    for (const side of [-1, 1]) {
      const reflect = (pts) => pts.map(([x, y, z]) => [side * x, y, z])
      bead(reflect(rail), 0.007, chrome)
      bead(reflect(seam), 0.006, seal)
      const outline = canopy.map((row) => row[24])
      const sill = outline.map(([, y, z]) => [0.818, 0.895 + 0.024 * z, z])
      add(skin(outline.map((point, i) => reflect([point, sill[i]]))), glass)
      bead(reflect(outline), 0.023, paint)
      bead(reflect(outline.map(([x, y, z]) => [x + 0.015, y - 0.009, z])), 0.009, chrome)
      bead(reflect(sill), 0.021, seal)
      bead(reflect(sill.map(([x, y, z]) => [x + 0.027, y, z])), 0.01, chrome)
      for (const [z, w] of [
        [0.242, 0.094],
        [1.16, 0.031],
      ]) {
        const h = z > 1 ? 0.295 : 0.489
        box(side * (z > 1 ? 0.786 : 0.757), 0.91 + h * 0.5, z, 0.048, h + 0.02, w, seal, 0.011).rotation.z =
          0.26 * side
      }
      add(
        skin([
          reflect([
            [0.824, 0.946, 1.17],
            [0.741, 1.306, 1.1],
          ]),
          reflect([
            [0.825, 0.946, 1.664],
            [0.816, 0.986, 1.61],
          ]),
        ]),
        paint,
      )
      for (const z of [-0.84, 0.24, 1.09]) {
        bead(
          reflect([
            [0.846, 0.88 + 0.025 * z, z],
            [0.9, 0.75, z],
            [0.899, 0.49, z - 0.015],
            [0.879, 0.245, z - 0.04],
          ]),
          0.006,
          seal,
        )
      }
      for (const z of [0.066, 0.93]) {
        box(0.904 * side, 0.757, z, 0.034, 0.052, 0.183, seal, 0.015)
        box(0.925 * side, 0.765, z, 0.017, 0.018, 0.154, chrome, 0.008)
      }
      for (const [z, l] of [
        [-2.01, 0.55],
        [0.1, 1.97],
        [2.085, 0.29],
      ]) {
        box(0.887 * side, 0.404, z, 0.037, 0.291, l, grey, 0.018)
        box(0.907 * side, 0.551, z, 0.015, 0.022, l, chrome, 0.006)
        box(0.907 * side, 0.504, z, 0.016, 0.045, l, seal, 0.007)
      }
      box(0.914 * side, 0.96, -0.733, 0.25, 0.057, 0.12, seal, 0.026)
      box(1.012 * side, 1.011, -0.73, 0.193, 0.116, 0.141, paint, 0.046)
      box(1.014 * side, 1.011, -0.658, 0.162, 0.086, 0.012, chrome, 0.006)
      for (const z of [-1.29, 1.51]) {
        const pivot = new T.Group()
        this.root.add(pivot)
        pivot.position.set(side * 0.78, 0.321, z)
        const rim = new T.Group()
        pivot.add(rim)
        this.wheels.push({ pivot, rim, z, side, index: (z > 0 ? 2 : 0) + (side > 0 ? 1 : 0) })
        const disk = (r, d, x, m) => {
          add(new T.CylinderGeometry(r, r, d, 56), m, [side * x, 0, 0], rim).rotation.z = Math.PI / 2
        }
        disk(0.323, 0.19, 0, tyre)
        disk(0.293, 0.216, 0, tyre)
        disk(0.215, 0.222, 0, chrome)
        disk(0.191, 0.224, 0, seal)
        disk(0.122, 0.234, 0, chrome)
        disk(0.066, 0.239, 0, grey)
        disk(0.042, 0.245, 0, chrome)
        for (const [r, width, m] of [
          [0.297, 0.025, tyre],
          [0.208, 0.008, chrome],
          [0.184, 0.009, chrome],
          [0.121, 0.005, grey],
        ]) {
          add(
            new T.TorusGeometry(r, width, 9, 54),
            m,
            [side * (r > 0.28 ? 0.082 : 0.114), 0, 0],
            rim,
          ).rotation.y = Math.PI / 2
        }
        for (let j = 0; j < 15; j++) {
          const a = (j * tau) / 15
          box(
            0.113 * side,
            0.151 * Math.cos(a),
            0.151 * Math.sin(a),
            0.013,
            0.078,
            0.034,
            chrome,
            0.004,
            rim,
          ).rotation.x = a
          if (j % 3 === 0)
            box(0.122 * side, 0.079 * Math.cos(a), 0.079 * Math.sin(a), 0.011, 0.016, 0.016, grey, 0.004, rim)
        }
        finish(rim)
      }
      box(0.581 * side, 0.641, -2.318, 0.49, 0.211, 0.065, chrome, 0.022)
      box(0.553 * side, 0.644, -2.355, 0.399, 0.173, 0.021, head, 0.009)
      box(0.789 * side, 0.64, -2.343, 0.077, 0.164, 0.044, gold, 0.012)
      for (let j = 0; j < 17; j++) box((0.37 + j * 0.022) * side, 0.645, -2.368, 0.003, 0.163, 0.003, white)
      box(0.591 * side, 0.68, 2.32, 0.492, 0.227, 0.077, seal, 0.023)
      for (let j = 0; j < 5; j++) {
        box(0.583 * side, 0.6 + j * 0.041, 2.361, 0.452, 0.036, 0.022, j === 4 ? gold : red, 0.009)
      }
      box(0.414 * side, 0.724, 2.374, 0.105, 0.028, 0.009, reverse, 0.004)
      box(0.832 * side, 0.682, 2.233, 0.044, 0.179, 0.201, seal, 0.018)
    }
    for (const side of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        bead(
          [
            [side * 0.8, 0.6 + j * 0.041, 2.365],
            [side * 0.827, 0.6 + j * 0.041, 2.358],
            [side * 0.851, 0.6 + j * 0.041, 2.319],
          ],
          0.016,
          j === 4 ? gold : red,
        )
      }
    }
    for (const dir of [-1, 1]) {
      box(0, 0.37, dir * 2.265, 1.784, 0.254, 0.29, grey, 0.077)
      box(0, 0.428, dir * 2.284, 1.797, 0.094, 0.287, seal, 0.042)
      box(0, 0.488, dir * 2.276, 1.781, 0.022, 0.281, chrome, 0.01)
      box(0, 0.38, dir * 2.434, 0.509, 0.126, 0.016, seal, 0.006)
    }
    for (const side of [-1, 1]) {
      box(side * 0.574, 0.324, -2.415, 0.268, 0.069, 0.02, seal, 0.009)
      box(side * 0.574, 0.324, -2.428, 0.241, 0.048, 0.012, white, 0.006)
      box(side * 0.82, 0.67, 2.282, 0.047, 0.202, 0.126, seal, 0.021)
      for (let i = 0; i < 5; i++)
        box(side * 0.852, 0.6 + i * 0.041, 2.248, 0.014, 0.034, 0.168, i === 4 ? gold : red, 0.005)
      box(side * 0.697, 0.411, 2.438, 0.12, 0.034, 0.011, red, 0.005)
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
        dir > 0 ? 2.365 : -2.445,
      ]).rotation.y = dir > 0 ? 0 : Math.PI
    }
    add(new T.CylinderGeometry(0.048, 0.044, 0.24, 24), grey, [-0.61, 0.22, 2.327]).rotation.x = Math.PI / 2
    for (const [z, y] of [
      [-2.318, 0.784],
      [2.325, 0.864],
    ]) {
      bead(
        [
          [-0.048, y, z],
          [-0.016, y + 0.04, z],
          [0.002, y + 0.011, z],
          [0.017, y + 0.024, z],
          [0.047, y, z],
        ],
        0.006,
        chrome,
      )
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
  update(renderer, world, c, u, t, dt) {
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
    this.body.position.y = c.heave * 0.42
    this.body.rotation.set(c.pitch, 0, c.roll)
    for (const { pivot, rim, z, index } of this.wheels) {
      pivot.rotation.y = z < 0 ? -c.angle : 0
      rim.rotation.x -= (dt * c.wheels[index].spin) / 0.323
      pivot.position.y = 0.321 + T.MathUtils.clamp(c.wheels[index].travel || 0, -0.085, 0.085)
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
