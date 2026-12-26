import * as T from 'three'

// Static roadside meshes share a small, camera-independent sun projection.
// Only rebuild when the car leaves the inner region or the sun direction changes.
export class SunDepth {
  constructor(u, types) {
    this.u = u
    // WebGL validates every active sampler2DShadow before drawing, even if
    // sunPixel disables the lookup. A null texture can bind a colour fallback.
    this.inactive = new T.DepthTexture(1, 1)
    this.inactive.compareFunction = T.LessEqualCompare
    this.inactive.needsUpdate = true
    u.sunDepth.value = this.inactive
    this.camera = new T.OrthographicCamera(-48, 48, 48, -48, 0.5, 280)
    this.camera.layers.set(1)
    this.solid = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false })
    this.leaves = new Map()
    for (const [, material] of [types.tree, types.canopy, types.crown, types.broadleaf].filter(Boolean)) {
      this.leaves.set(
        material,
        new T.ShaderMaterial({
          uniforms: material.uniforms,
          vertexShader: material.vertexShader,
          fragmentShader: material.fragmentShader,
          defines: { SUN_DEPTH: 1 },
          side: T.DoubleSide,
          colorWrite: false,
        }),
      )
    }
    this.center = new T.Vector3()
    this.anchor = new T.Vector3()
    this.dir = new T.Vector3()
    this.valid = false
  }
  draw(renderer, world) {
    const { u, camera } = this
    const q = u.quality.value
    if (q < 2 || u.tod.value === 2) {
      u.sunPixel.value = 0
      u.sunDepth.value = this.inactive
      this.valid = false
      if (q < 2 && this.target) {
        this.target.dispose()
        this.target = null
      }
      return
    }
    const size = q === 3 ? 1536 : 1024
    this.center.copy(u.eye.value)
    this.center.x += u.facing.value.x * 16
    this.center.z += u.facing.value.y * 16
    if (
      this.valid &&
      this.anchor.distanceToSquared(this.center) < 144 &&
      this.dir.equals(u.sun.value) &&
      this.target.width === size
    )
      return
    if (!this.target || this.target.width !== size) {
      this.target?.dispose()
      const depth = new T.DepthTexture(size, size)
      depth.compareFunction = T.LessEqualCompare
      depth.minFilter = depth.magFilter = T.LinearFilter
      this.target = new T.WebGLRenderTarget(size, size, { depthTexture: depth, format: T.RedFormat })
    }
    this.dir.copy(u.sun.value)
    this.anchor.copy(this.center)
    camera.position.copy(this.center).addScaledVector(this.dir, 145)
    camera.lookAt(this.center)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const matrix = u.sunView.value
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    // Align world-space texels between refreshes.
    for (const index of [12, 13]) {
      const pixel = matrix.elements[index] * size * 0.5
      camera.projectionMatrix.elements[index] += ((Math.round(pixel) - pixel) * 2) / size
    }
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const touched = []
    let ready = true
    renderer.setRenderTarget(this.target)
    try {
      for (const part of world.parts.values())
        for (const m of part.children) {
          if (!m.layers.test(camera.layers)) continue
          const leaves = this.leaves.get(m.material)
          if (leaves) {
            const maps = leaves.uniforms
            ready &&= !!(maps.atlas || maps.plants).value.image?.width
          }
          touched.push([m, m.material])
          m.material = leaves || this.solid
        }
      renderer.render(world.scene, camera)
    } finally {
      for (const [mesh, material] of touched) mesh.material = material
      renderer.setRenderTarget(null)
    }
    u.sunDepth.value = this.target.depthTexture
    u.sunPixel.value = 1 / size
    this.valid = ready
  }
}
