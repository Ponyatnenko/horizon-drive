import * as T from 'three'
import { axles } from './running-gear.js'

// Each row is a transverse section of the stamping, in metres.
export function skin(rows) {
  const index = [],
    n = rows[0].length
  for (let i = 1; i < rows.length; i++)
    for (let j = 1; j < n; j++) {
      const k = i * n + j
      index.push(k - n - 1, k - 1, k, k - n - 1, k, k - n)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(rows.flat(2), 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
const width = (z) => 0.896 - 0.052 * (z / 2.31) ** 6 - 0.073 * (z / 2.31) ** 38
const belt = (z) => 0.907 + 0.026 * z - 0.051 * (z / 2.31) ** 8
const mid = (z) => 0.749 + 0.019 * z
const fold = (z) => 0.534 + 0.011 * z
const mirror = (points) =>
  points
    .slice()
    .reverse()
    .map(([x, y, z]) => [-x, y, z])
const reflect = (points, side) => points.map(([x, y, z]) => [x * side, y, z])
export function shell({ add, bead, box, paint, seal, chrome, grey, cladding, gold }) {
  const rows = [],
    lip = [],
    groove = [],
    hood = []
  for (let i = 0; i <= 210; i++) {
    const z = -2.31 + i * 0.022,
      w = width(z),
      y = belt(z)
    const d = Math.min(...axles.map((a) => Math.abs(z + a)))
    const h =
      z < -axles[0] - 0.39 || z > -axles[1] + 0.39
        ? 0.42
        : 0.202 + 0.507 * Math.sqrt(Math.max(0, 1 - (d / 0.393) ** 2))
    const flare = 0.025 * Math.max(0, 1 - (d / 0.59) ** 2)
    const shoulder = mid(z) + 0.033
    const right = [
      [w - 0.078, h, z],
      [w - 0.009, h + 0.005, z],
      [w + flare, h + 0.019, z],
      [w + flare, Math.max(h + 0.021, 0.577 + 0.017 * z), z],
      [w + flare * 0.76, mid(z) - 0.012, z],
      [w + 0.006 + flare * 0.63, mid(z), z],
      [w + 0.004 + flare * 0.54, mid(z) + 0.012, z],
      [w - 0.006, shoulder, z],
      [w - 0.019, y - 0.042, z],
      [w - 0.042, y - 0.018, z],
      [w - 0.082, y - 0.008, z],
      [w - 0.15, y - 0.006, z],
      [w - 0.177, y - 0.001, z],
      [w - 0.235, y + 0.002, z],
      [0.427, y + 0.011, z],
      [0.396, y + 0.011, z],
      [0.361, y + 0.008, z],
    ]
    rows.push([...right, [0, y + 0.014, z], ...mirror(right)])
    if (i % 3 === 0) {
      lip.push([w - 0.032, y - 0.026, z])
      groove.push([w + 0.006 + flare * 0.63, mid(z), z])
      if (z < -0.97 || z > 1.64) hood.push([w - 0.152, y - 0.005, z])
    }
  }
  add(skin(rows), paint)
  for (const row of [rows[0], rows.at(-1)]) {
    const crown = row.slice(7, -7)
    add(skin([crown, crown.map(([x, , z]) => [x, 0.48, z])]), paint)
  }
  box(0, 0.425, 0, 1.25, 0.49, 4.47, seal, 0.067)
  for (const side of [-1, 1]) {
    const flip = (points) => reflect(points, side)
    bead(flip(lip), 0.0035, chrome)
    bead(flip(groove), 0.0029, seal)
    for (const dir of [-1, 1]) bead(flip(hood.filter((p) => p[2] * dir > 0)), 0.0036, seal)
    for (const a of axles) {
      const rim = [],
        liner = []
      for (let k = 0; k <= 52; k++) {
        const ang = (Math.PI * k) / 52
        const at = (dx, dy, offset) => {
          const z = -a + dx * Math.cos(ang)
          const height = 0.219 + dy * Math.sin(ang)
          const tuck = Math.max(0, 0.36 - height) * 0.26
          return [side * (width(z) + offset - tuck), height, z]
        }
        // The rolled outer edge meets a recessed, dark wheel well.
        rim.push([
          at(0.392, 0.504, 0.019),
          at(0.399, 0.518, 0.028),
          at(0.417, 0.533, 0.023),
          at(0.445, 0.546, 0.009),
        ])
        liner.push([at(0.389, 0.501, 0.017), at(0.389, 0.501, -0.31), at(0, 0, -0.31)])
      }
      add(skin(rim.slice(10, -10)), paint)
      add(skin(rim.slice(0, 11)), cladding)
      add(skin(rim.slice(-11)), cladding)
      add(skin(liner), seal)
    }
    // Lower door skins follow the sides of the wheel arches.
    const skirt = [],
      band = [],
      border = []
    for (let k = 0; k <= 38; k++) {
      const t = k / 38
      const p = (height, dx) => {
        const dz = 0.405 * Math.sqrt(1 - ((height - 0.208) / 0.53) ** 2)
        const z = -axles[0] + dz + (axles[0] - axles[1] - 2 * dz) * t
        return [side * (width(z) + dx), height + 0.011 * z, z]
      }
      skirt.push([
        p(0.208, -0.033),
        p(0.22, 0.001),
        p(0.26, 0.014),
        p(0.38, 0.021),
        p(0.51, 0.018),
        p(0.54, 0.01),
        p(0.55, 0),
      ])
      band.push([p(0.486, 0.018), p(0.49, 0.025), p(0.522, 0.025), p(0.526, 0.018)])
      border.push([p(0.526, 0.017), p(0.531, 0.026), p(0.539, 0.026), p(0.543, 0.012)])
    }
    add(skin(skirt), cladding)
    add(skin(band), seal)
    add(skin(border), chrome)
    for (const z of [-0.813, 0.209, 1.086]) {
      const rear = z > 1
      const path = [
        [0.821, belt(z) + 0.004, z + 0.03],
        [0.87, belt(z) - 0.021, z + 0.018],
        [0.895, mid(z) + 0.035, z],
        [0.908, mid(z), z],
        [0.909, 0.61, z - 0.011],
        [0.915, fold(z) + 0.02, z - 0.018],
        [0.924, fold(z) - 0.001, z - 0.021],
        [0.925, fold(z) - 0.045, z - 0.025],
        [0.923, 0.454, z - 0.032],
        [0.919, 0.373, z - (rear ? 0.061 : 0.034)],
        [0.907, 0.262, z - (rear ? 0.086 : 0.038)],
        [0.883, 0.225, z - (rear ? 0.092 : 0.043)],
      ]
      bead(flip(path), 0.0042, seal)
    }
    for (const z of [0.039, 0.914]) {
      const y = mid(z) + 0.033
      box(0.906 * side, y, z, 0.032, 0.053, 0.19, seal, 0.014)
      box(0.922 * side, y + 0.008, z, 0.024, 0.022, 0.159, grey, 0.01)
      box(0.935 * side, y + 0.014, z, 0.006, 0.006, 0.132, chrome, 0.003)
      box(0.936 * side, y + 0.002, z + 0.063, 0.007, 0.011, 0.01, chrome, 0.003)
    }
    // Amber side repeater between the front arch and the lamp.
    box(side * width(-1.894), 0.679, -1.894, 0.026, 0.035, 0.096, seal, 0.011)
    box(side * (width(-1.894) + 0.011), 0.679, -1.894, 0.021, 0.027, 0.085, gold, 0.009)
    box(side * 0.793, 0.95, -0.715, 0.098, 0.15, 0.12, seal, 0.04).rotation.x = -0.38
    box(side * 0.906, 0.976, -0.713, 0.219, 0.065, 0.126, seal, 0.032)
    const housing = box(side * 0.993, 1.018, -0.72, 0.208, 0.132, 0.177, paint, 0.055)
    housing.rotation.y = side * 0.19
    box(side * 1.001, 1.019, -0.641, 0.197, 0.121, 0.044, seal, 0.02).rotation.y = side * 0.19
    box(side * 1.006, 1.02, -0.618, 0.172, 0.095, 0.012, chrome, 0.006).rotation.y = side * 0.19
  }
  for (const dir of [-1, 1]) {
    // Continuous bumpers return around both corners and stop at the arch lip.
    const arc = []
    for (let i = 0; i <= 12; i++) {
      const a = (i * Math.PI) / 24
      arc.push([0.708 + 0.184 * Math.sin(a), 2.181 + 0.216 * Math.cos(a), Math.sin(a), Math.cos(a)])
    }
    arc.push([0.89, 2.115, 1, 0], [0.887, 2.08, 1, 0], [0.889, dir === 1 ? 1.91 : 1.69, 1, 0])
    const wrap = (profile, m) => {
      const sections = arc.map(([x, z, nx, nz], k) =>
        profile.map(([y, f]) => {
          const end = dir === 1 ? -axles[1] : axles[0]
          const length = k === arc.length - 1 ? end + 0.392 * Math.sqrt(1 - ((y - 0.208) / 0.53) ** 2) : z
          const height = y + 0.011 * length * dir
          return [x + nx * f, height, dir * (length + nz * f)]
        }),
      )
      add(
        skin([
          ...sections
            .slice(1)
            .reverse()
            .map((row) => reflect(row, -1)),
          ...sections,
        ]),
        m,
      )
    }
    wrap(
      [
        [0.235, -0.115],
        [0.229, -0.052],
        [0.258, -0.017],
        [0.314, 0.005],
        [0.413, 0.015],
        [0.519, 0.014],
        [0.542, 0.004],
        [0.552, -0.012],
        [0.557, -0.176],
      ],
      cladding,
    )
    wrap(
      [
        [0.394, 0.009],
        [0.409, 0.026],
        [0.424, 0.036],
        [0.473, 0.037],
        [0.486, 0.027],
        [0.49, 0.012],
      ],
      seal,
    )
    wrap(
      [
        [0.49, 0.012],
        [0.495, 0.026],
        [0.505, 0.026],
        [0.509, 0.012],
      ],
      chrome,
    )
    wrap(
      [
        [0.217, -0.09],
        [0.218, -0.035],
        [0.235, -0.026],
        [0.251, -0.017],
      ],
      seal,
    )
  }
}

// Profiled lenses wrap from the face of the car onto the fenders.
export function lamps({ box, add, seal, chrome, grey, gold }, head, red, reverse) {
  for (const side of [-1, 1]) {
    const corners = [
      [0.718, 2.354],
      [0.769, 2.354],
      [0.805, 2.341],
      [0.831, 2.311],
      [0.846, 2.267],
      [0.859, 2.2],
      [0.867, 2.143],
    ]
    const strip = (path, y, h, m, direction, depth = 0) => {
      const sections = path.map(([x, z]) => {
        const f = Math.max(0, Math.min(1, (x - 0.765) * 11))
        const at = (inset, dy) => [side * (x + inset * f), y + dy, direction * (z + inset * (1 - f))]
        return [
          at(depth - 0.018, -h * 0.5),
          at(depth - 0.004, -h * 0.496),
          at(depth, -h * 0.33),
          at(depth + 0.003, 0),
          at(depth - 0.001, h * 0.37),
          at(depth - 0.008, h * 0.5),
          at(depth - 0.033, h * 0.5),
        ]
      })
      add(skin(sections), m)
    }
    strip(corners, 0.641, 0.207, seal, -1, -0.004)
    strip(corners, 0.642, 0.161, gold, -1, 0.009)
    for (let k = 0; k < 3; k++) strip(corners, 0.603 + 0.037 * k, 0.004, grey, -1, 0.013)
    box(side * 0.53, 0.641, -2.314, 0.402, 0.226, 0.088, seal, 0.024)
    box(side * 0.533, 0.64, -2.356, 0.381, 0.206, 0.027, chrome, 0.012)
    for (const [x, w] of [
      [0.426, 0.143],
      [0.611, 0.211],
    ]) {
      box(side * x, 0.643, -2.373, w, 0.181, 0.021, head, 0.01)
    }
    box(side * 0.503, 0.643, -2.386, 0.006, 0.178, 0.005, grey)
    const rear = [[0.347, 2.336], [0.364, 2.36], [0.502, 2.36], ...corners]
    strip(rear, 0.69, 0.232, seal, 1)
    for (let j = 0; j < 5; j++) {
      strip(rear, 0.607 + j * 0.043, 0.039, j === 4 ? gold : red, 1, 0.013)
    }
    box(0.426 * side, 0.736, 2.378, 0.128, 0.033, 0.015, reverse, 0.007)
    box(0.67 * side, 0.451, 2.436, 0.14, 0.027, 0.01, red, 0.004)
    box(0.537 * side, 0.535, 2.401, 0.094, 0.014, 0.025, grey, 0.005)
  }
}
