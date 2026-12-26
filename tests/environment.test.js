import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { RoadReflection, reflectionLayer } from '../src/reflections.js'
import { crownGeometry, understory } from '../src/forest.js'
import { swept, impact, paneGeometry, pillar, pivotX, pivotY, paneWidth } from '../src/windshield.js'
import { Road } from '../src/road.js'
import { light } from '../src/light.js'
import { Spray } from '../src/spray.js'

test('Road mirror follows the tangent plane, reuses the frame and releases it at low quality', () => {
  const u = light(),
    mirror = new RoadReflection(u)
  const camera = new T.PerspectiveCamera(62, 1.6, 0.15, 520)
  const road = new Road(4),
    car = { s: 19, road }
  camera.position.set(road.x(car.s), road.height(car.s) + 1.4, -car.s)
  const pivot = new T.Vector3(road.x(car.s), road.height(car.s), -car.s)
  let calls = 0,
    target = 'previous'
  const renderer = {
    getRenderTarget: () => target,
    setRenderTarget: (t) => {
      target = t
    },
    render(scene, c) {
      assert.ok(c.layers.isEnabled(reflectionLayer))
      assert.ok(!c.layers.isEnabled(0))
      const d = mirror.normal.dot(c.position.clone().sub(pivot))
      assert.ok(Math.abs(d + mirror.normal.dot(camera.position.clone().sub(pivot))) < 1e-6)
      calls++
    },
  }
  u.quality.value = 3
  const draw = () => mirror.draw(renderer, {}, camera, car, 1 / 60)
  draw()
  assert.equal(target, 'previous')
  u.clockT.value += 0.016
  draw()
  assert.equal(calls, 1)
  u.tod.value = 2
  draw()
  assert.equal(calls, 2)
  let freed = false
  mirror.target.addEventListener('dispose', () => {
    freed = true
  })
  u.quality.value = 1
  draw()
  assert.ok(freed)
  assert.equal(u.reflectionMap.value, null)
  assert.equal(u.reflectionOn.value, 0)
})
test('Crown mesh has depth and all roadside clusters regenerate identically in reverse', () => {
  const crown = crownGeometry()
  crown.computeBoundingBox()
  assert.ok(crown.boundingBox.max.z > 0.4)
  assert.ok(Math.max(...crown.index.array) < crown.attributes.position.count)
  function patches(road, start) {
    const result = []
    const mesh = {
      add(...args) {
        result.push(args)
      },
    }
    for (const side of [-1, 1])
      understory(start, road, { canopy: mesh, tree: mesh, broken: mesh, foliage: mesh }, side)
    return result
  }
  for (let id = 0; id < 5; id++) {
    const road = new Road(id)
    const expected = patches(road, -48)
    assert.ok(expected.length)
    patches(road, 0)
    assert.deepEqual(patches(road, -48), expected)
  }
})
test('The windscreen follows both pillars and its texture is continuous across the diagonal', () => {
  const left = -0.57,
    right = 1.095
  const pane = paneGeometry(left, right)
  const { position, uv } = pane.attributes
  for (const [i, x] of [left, right].entries()) {
    for (const [j, point] of pillar(x).entries()) {
      const index = i + 2 * j
      assert.ok(
        new T.Vector3().fromBufferAttribute(position, index).distanceTo(new T.Vector3(...point)) < 1e-6,
      )
      assert.ok(Math.abs(left + (right - left) * uv.getX(index) - point[0]) < 1e-6)
      assert.equal(uv.getY(index), j)
    }
  }
  const mesh = new T.Mesh(pane)
  const ray = new T.Raycaster()
  ray.ray.origin.set(0, 1.23, 0)
  // Look across the glass at the same height, to either side of the pillars.
  for (const [x, visible] of [
    [-0.8, false],
    [-0.45, true],
    [0.9, true],
    [1.2, false],
  ]) {
    ray.ray.direction.set(x, 0, -0.628).normalize()
    assert.equal(ray.intersectObject(mesh).length > 0, visible)
  }
})
test('Front wheel splashes land on the appropriate side and wipers clear the same arc in reverse', () => {
  const e = { type: 'spray', wheel: 0, speed: 14, depth: 0.11 }
  assert.ok(impact(e).x < paneWidth / 2)
  assert.ok(impact({ ...e, wheel: 1 }).x > paneWidth / 2)
  assert.equal(impact({ ...e, wheel: 2 }), undefined)
  assert.equal(impact({ ...e, depth: 0.01 }), undefined)
  for (const [a, b] of [
    [0, 2.9],
    [2.9, 0],
  ]) {
    assert.equal(swept(pivotX, pivotY - 228, a, b), true)
    assert.equal(swept(pivotX, pivotY - 27, a, b), false)
    assert.equal(swept(pivotX, pivotY - 392, a, b), false)
    assert.equal(swept(20, 50, a, b), false)
  }
  assert.equal(swept(pivotX, pivotY - 228, 0, 0.8), false)
})
test('Tire spray reuses its particle pool, pauses and expires', () => {
  const spray = new Spray(new T.Scene(), light())
  spray.update(
    0.016,
    Array(32).fill({ type: 'hit', material: 'snow', x: 1, s: 3, y: 5, nx: 1, ns: 1, speed: 5 }),
  )
  assert.equal(spray.geo.drawRange.count, spray.capacity)
  const life = spray.pool[0].life
  spray.update(0, [])
  assert.equal(spray.pool[0].life, life)
  spray.update(2, [])
  assert.equal(spray.geo.drawRange.count, 0)
})
