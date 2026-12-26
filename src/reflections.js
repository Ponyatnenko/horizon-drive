import * as T from 'three'

// Layer 2 contains scenery and sky, never the road sampling this target.
export const reflectionLayer = 2
export class RoadReflection {
  constructor(u) {
    this.u = u
    u.reflectionMap = { value: null }
    u.reflectionDepth = { value: null }
    u.reflectionClip = { value: new T.Vector2() }
    u.reflectionVP = { value: new T.Matrix4() }
    u.reflectionOn = { value: 0 }
    this.camera = new T.PerspectiveCamera()
    this.camera.layers.set(reflectionLayer)
    this.normal = new T.Vector3()
    this.anchor = new T.Vector3()
    this.direction = new T.Vector3()
    this.last = -Infinity
  }
  draw(renderer, world, camera, car, dt) {
    const u = this.u,
      q = u.quality.value,
      { road, s } = car
    u.reflectionOn.value = 0
    if (q < 2 || road.id === 3) {
      if (this.target) {
        this.target.dispose()
        this.target = null
        u.reflectionMap.value = null
        u.reflectionDepth.value = null
      }
      return
    }
    const width = q === 3 ? 512 : 320
    const height = Math.round(width / T.MathUtils.clamp(camera.aspect, 0.62, 2.3))
    const now = u.clockT.value
    if (!this.target) {
      this.target = new T.WebGLRenderTarget(width, height, {
        colorSpace: T.SRGBColorSpace,
        depthTexture: new T.DepthTexture(width, height),
      })
      u.reflectionDepth.value = this.target.depthTexture
      u.reflectionMap.value = this.target.texture
    } else if (
      this.target.width === width &&
      this.target.height === height &&
      this.region === road.id &&
      this.time === u.tod.value &&
      this.beams === u.beams.value &&
      dt > 0 &&
      now >= this.last &&
      now - this.last < (q === 3 ? 0.032 : 0.059) &&
      this.cameraPosition.distanceToSquared(camera.position) < 1
    ) {
      u.reflectionOn.value = 1
      return
    }
    this.target.setSize(width, height)
    // Reflect the view in the local tangent plane. Store projection with its
    // image, so a reused frame stays attached to the road as the car moves.
    const bank = road.bank(s)
    const n = this.normal.set(-bank, 1, road.grade(s) - bank * road.slope(s)).normalize()
    const pivot = this.anchor.set(road.x(s), road.height(s), -s)
    const mirror = this.camera
    mirror.position.copy(camera.position).sub(pivot).reflect(n).add(pivot)
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(n)
    camera.getWorldDirection(this.direction).reflect(n)
    mirror.lookAt(this.direction.add(mirror.position))
    mirror.fov = Math.min(camera.fov + 14, 125)
    mirror.aspect = camera.aspect
    mirror.near = 0.14
    mirror.far = 510
    u.reflectionClip.value.set(mirror.near, mirror.far)
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld()
    const previous = renderer.getRenderTarget()
    renderer.setRenderTarget(this.target)
    try {
      renderer.render(world.scene, mirror)
    } finally {
      renderer.setRenderTarget(previous)
    }
    u.reflectionVP.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    u.reflectionOn.value = 1
    this.last = now
    this.region = road.id
    this.time = u.tod.value
    this.beams = u.beams.value
    this.cameraPosition ??= new T.Vector3()
    this.cameraPosition.copy(camera.position)
  }
}
