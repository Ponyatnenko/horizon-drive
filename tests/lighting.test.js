import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { Lens } from '../src/lens.js'
import { light } from '../src/light.js'
import { SunDepth } from '../src/sun-depth.js'

test('World and cabin share a format and reset exposure only on frame changes', () => {
  const u = light()
  const camera = new T.PerspectiveCamera(65, 1.6, 0.1, 520)
  const renderer = {
    extensions: { has: () => true },
    getDrawingBufferSize: (v) => v.set(1440, 900),
    setRenderTarget() {},
    render() {},
  }
  const lens = new Lens(renderer, u, { px: { value: new T.Vector2() } })
  u.quality.value = 3
  lens.prepare(renderer, camera, 1 / 60)
  const first = lens.world
  assert.equal(first.texture.type, T.HalfFloatType)
  assert.equal(lens.cabin.texture.type, first.texture.type)
  assert.equal(lens.u.depthMap.value, first.depthTexture)
  assert.equal(lens.air.width, 480)
  lens.compose(renderer, camera)
  const history = lens.u.history.value
  lens.prepare(renderer, camera, 0)
  assert.equal(lens.u.resetMeter.value, 0)
  assert.equal(lens.u.shutter.value, 0)
  lens.compose(renderer, camera)
  assert.equal(lens.u.history.value, history)
  assert.equal(lens.world, first)
  let disposed = false
  first.addEventListener('dispose', () => {
    disposed = true
  })
  u.quality.value = 1
  lens.prepare(renderer, camera, 0)
  assert.ok(disposed)
  assert.equal(lens.u.resetMeter.value, 1)
  assert.equal(lens.world.texture.type, T.UnsignedByteType)
  assert.equal(lens.cabin.samples, 0)
  renderer.extensions.has = () => false
  u.quality.value = 3
  const fallback = new Lens(renderer, u, { px: { value: new T.Vector2() } })
  fallback.prepare(renderer, camera, 1 / 60)
  assert.equal(fallback.world.texture.colorSpace, T.SRGBColorSpace)
  assert.equal(fallback.cabin.texture.type, T.UnsignedByteType)
})

test('Cold starts on Low, Medium and at night bind a valid shadow sampler without drawing shadows', () => {
  for (const [quality, time] of [[0, 0], [1, 1], [2, 2], [3, 2]]) {
    const u = light()
    u.quality.value = quality
    u.tod.value = time
    const depth = new SunDepth(u, {})
    depth.draw({}, {})
    const map = u.sunDepth.value
    assert.equal(u.sunPixel.value, 0)
    assert.equal(map.format, T.DepthFormat)
    assert.equal(map.compareFunction, T.LessEqualCompare)
    assert.ok(map.version > 0, 'The GPU must allocate the fallback before its first draw')
  }
})

test('Sun depth is cached near the car, refreshed on movement and disabled at night', () => {
  const u = light()
  u.sun.value.set(0.4, 0.7, 0.1).normalize()
  u.quality.value = 3
  u.tod.value = 1
  const material = new T.ShaderMaterial({ uniforms: { atlas: { value: { image: { width: 16 } } } } })
  const depth = new SunDepth(u, { tree: [null, material], canopy: [null, material] })
  const inactive = u.sunDepth.value
  assert.ok(inactive.isDepthTexture && inactive.version > 0)
  assert.equal(inactive.compareFunction, T.LessEqualCompare)
  const mesh = new T.Mesh(undefined, material)
  mesh.layers.enable(1)
  const world = { parts: new Map([[0, { children: [mesh] }]]) }
  let count = 0
  const renderer = {
    setRenderTarget() {},
    render() {
      count++
      assert.equal(mesh.material.defines.SUN_DEPTH, 1)
    },
  }
  depth.draw(renderer, world)
  assert.equal(mesh.material, material)
  assert.equal(u.sunPixel.value, 1 / 1536)
  assert.notEqual(u.sunDepth.value, inactive)
  u.eye.value.z -= 3
  depth.draw(renderer, world)
  assert.equal(count, 1)
  u.eye.value.z -= 15
  depth.draw(renderer, world)
  assert.equal(count, 2)
  u.tod.value = 2
  depth.draw(renderer, world)
  assert.equal(u.sunPixel.value, 0)
  assert.equal(u.sunDepth.value, inactive)
  u.quality.value = 1
  depth.draw(renderer, world)
  assert.equal(u.sunDepth.value, inactive)
  assert.equal(depth.target, null)
})
