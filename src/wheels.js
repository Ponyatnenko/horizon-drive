import * as T from 'three'
import { axles, halfTrack, tyreRadius } from './running-gear.js'

// All wheels share one set of buffers, mirrored about the hub.
export function wheels(root, { add, box, finish, finishMat, tyre, grey, seal, chrome }) {
  const template = new T.Group()
  const alloy = finishMat(0x9da2a5, 0.28),
    graphite = finishMat(0x222326, 0.023)
  function lathe(profile, m) {
    const path = profile.map(([x, r]) => new T.Vector2(r, x))
    add(new T.LatheGeometry(path, 64), m, [0, 0, 0], template).rotation.z = -Math.PI / 2
  }
  // Rounded shoulders, rain channels, bead and raised sidewall rings.
  lathe(
    [
      [-0.102, 0.189],
      [-0.107, 0.252],
      [-0.1, 0.296],
      [-0.09, 0.314],
      [-0.076, 0.321],
      [-0.064, 0.322],
      ...[-0.056, -0.019, 0.019, 0.056].flatMap((x) => [
        [x - 0.004, tyreRadius],
        [x - 0.003, 0.315],
        [x + 0.003, 0.315],
        [x + 0.004, tyreRadius],
      ]),
      [0.077, 0.321],
      [0.09, 0.314],
      [0.099, 0.302],
      [0.108, 0.271],
      [0.111, 0.24],
      [0.109, 0.218],
      [0.1, 0.204],
      [0.096, 0.188],
    ],
    tyre,
  )
  for (const r of [0.224, 0.229, 0.271, 0.288])
    lathe(
      [
        [0.106, r - 0.002],
        [0.111, r],
        [0.107, r + 0.002],
      ],
      graphite,
    )
  lathe(
    [
      [-0.1, 0.2],
      [-0.097, 0.19],
      [0.097, 0.19],
      [0.099, 0.204],
    ],
    seal,
  )
  lathe(
    [
      [0.1, 0.211],
      [0.114, 0.21],
      [0.117, 0.204],
      [0.117, 0.197],
      [0.105, 0.194],
      [0.097, 0.187],
    ],
    chrome,
  )
  lathe(
    [
      [0.1, 0.195],
      [0.108, 0.19],
      [0.096, 0.18],
      [0.077, 0.175],
      [0.068, 0.185],
    ],
    alloy,
  )
  lathe(
    [
      [0.033, 0.051],
      [0.043, 0.159],
      [0.049, 0.157],
      [0.048, 0.055],
    ],
    grey,
  )
  lathe(
    [
      [0.045, 0],
      [0.05, 0.106],
      [0.078, 0.123],
      [0.092, 0.125],
      [0.103, 0.11],
      [0.104, 0.092],
      [0.092, 0.078],
      [0.098, 0.056],
      [0.103, 0],
    ],
    alloy,
  )
  lathe(
    [
      [0.105, 0],
      [0.105, 0.041],
      [0.1, 0.044],
    ],
    grey,
  )
  lathe(
    [
      [0.106, 0],
      [0.106, 0.032],
      [0.109, 0.035],
      [0.106, 0.039],
      [0.1, 0.04],
    ],
    chrome,
  )
  for (let i = 0; i < 15; i++) {
    const a = (i * 2 * Math.PI) / 15
    const point = (x, r) => [x, r * Math.cos(a), r * Math.sin(a)]
    const spoke = new T.BoxGeometry(0.023, 0.084, 0.042, 1, 4, 1)
    const p = spoke.attributes.position
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k),
        z = p.getZ(k)
      p.setXYZ(k, p.getX(k) - 0.008 * Math.cos(66 * y), y, z * (0.82 + Math.pow(y / 0.043, 2) * 0.41))
    }
    spoke.computeVertexNormals()
    add(spoke, alloy, point(0.086, 0.15), template).rotation.x = a
    if (i % 3 === 0) {
      add(new T.CylinderGeometry(0.014, 0.014, 0.004, 14), seal, point(0.104, 0.074), template).rotation.z =
        Math.PI / 2
      add(new T.CylinderGeometry(0.009, 0.009, 0.008, 6), chrome, point(0.107, 0.074), template).rotation.z =
        Math.PI / 2
    }
  }
  for (let j = 0; j < 56; j++)
    for (const side of [-1, 1]) {
      const a = (j * Math.PI) / 28
      const tread = box(
        side * 0.077,
        0.321 * Math.cos(a),
        0.321 * Math.sin(a),
        0.043,
        0.003,
        0.006,
        seal,
        0,
        template,
      )
      tread.rotation.set(a, side * 0.34, 0, 'XYZ')
    }
  finish(template)
  return axles.flatMap((a, i) =>
    [-halfTrack, halfTrack].map((b, j) => {
      const pivot = new T.Group(),
        rim = template.clone()
      pivot.position.set(b, tyreRadius, -a)
      rim.scale.x = Math.sign(b)
      pivot.add(rim)
      root.add(pivot)
      return { pivot, rim, index: i * 2 + j }
    }),
  )
}
