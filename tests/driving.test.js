import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Road } from '../src/road.js'
import { Car } from '../src/physics.js'
import { terrain } from '../src/surface.js'

function drive(car, seconds, keys) {
  for (let i = 0; i < seconds * 120; i++) car.step(1 / 120, keys)
}
test('Braking, reverse and restart', () => {
  const car = new Car(new Road(0))
  drive(car, 2, { KeyW: true })
  const fast = car.u
  assert.ok(fast > 5)
  drive(car, 0.5, { KeyS: true })
  assert.ok(car.u > 0 && car.u < fast)
  drive(car, 2, { ArrowDown: true })
  assert.ok(car.u < 0 && car.reverse)
  car.reset()
  assert.equal(car.speed, 0)
  assert.equal(car.s, 0)
  assert.equal(car.gear, 1)
  assert.ok(!car.reverse)
})
test('Steering is mirrored on a straight road', () => {
  const r = new Road(0)
  r.y = r.x = () => 0
  r.height = () => 0
  r.grade = () => 0
  const a = new Car(r),
    b = new Car(r)
  a.x = b.x = 0
  a.u = b.u = 12
  drive(a, 0.6, { KeyA: true })
  drive(b, 0.6, { ArrowRight: true })
  assert.ok(a.x < -0.2 && Math.abs(a.x + b.x) < 1e-8)
})
test('Reduced rear grip initiates a slide, countersteer brings it back', () => {
  for (let id = 0; id < 5; id++) {
    function turn(handbrake) {
      const car = new Car(new Road(id))
      car.road.x = car.road.height = car.road.grade = () => 0
      car.road.width = 200
      car.x = car.yaw = 0
      car.assist = 2
      car.u = 16
      let peak = 0
      for (let i = 0; i < 240; i++) {
        car.step(1 / 120, {
          KeyW: true,
          KeyA: i < 64,
          Space: handbrake && i > 8 && i < 54,
          KeyD: i >= 70 && i <= 95,
        })
        peak = Math.max(peak, Math.abs(Math.atan2(car.v, car.u)))
      }
      return { peak, end: Math.abs(car.v) }
    }
    const fast = turn(true),
      normal = turn(false)
    assert.ok(fast.peak > normal.peak + 0.12)
    assert.ok(fast.end < 0.8)
  }
})
test('Ice, dirt and asphalt have distinct traction', () => {
  const results = [0, 2, 3].map((id) => {
    const car = new Car(new Road(id))
    drive(car, 1, { KeyW: true })
    return car.u
  })
  assert.ok(results[0] < results[1] && results[1] < results[2])
})
test('Ten minutes of motion stay bounded on each road', () => {
  for (let id = 0; id < 5; id++) {
    const car = new Car(new Road(id))
    for (let i = 0; i < 600; i++) {
      drive(car, 1, { KeyW: true, KeyA: i % 19 === 2, KeyD: i % 13 === 5, Space: i % 37 === 12 })
      assert.ok(Number.isFinite(car.x + car.s + car.roll + car.pitch))
      assert.ok(Number.isFinite(car.yaw) && car.speed < 56)
    }
    assert.ok(car.distance > 5 && car.events.length <= 96)
  }
})
test('Neighbouring road segments share vertices in both travel directions', () => {
  for (let id = 0; id < 5; id++)
    for (const start of [-96, 0, 1056]) {
      const a = terrain(new Road(id), start, 48),
        b = terrain(new Road(id), start + 48, 48)
      const row = a.attributes.position.array.length / 49
      assert.deepEqual(a.attributes.position.array.slice(-row), b.attributes.position.array.slice(0, row))
      a.dispose()
      b.dispose()
    }
})
test('Split grip and recovery keep the station and odometer', () => {
  const r = new Road(),
    c = new Car(r)
  c.x = r.x(0) + r.width
  drive(c, 0.1, {})
  assert.ok(c.wheels[0].mu > c.wheels[1].mu)
  c.s = 101
  c.distance = 190
  c.recover()
  assert.deepEqual([c.s, c.distance, c.x, c.speed], [101, 190, r.x(101), 0])
})
test('High-speed tree impact stops the car before it crosses the trunk', () => {
  const r = new Road(3)
  r.x = r.grade = r.height = () => 0
  r.obstacles.set(0, [{ x: 0, s: 9, radius: 0.3, material: 'wood' }])
  const c = new Car(r)
  c.x = 0
  c.u = 45
  drive(c, 0.22, {})
  assert.ok(c.s < 6.6 && c.u < 0 && c.events.some((e) => e.type === 'hit'))
})
test('No hidden road alignment, fixed step at 30 and 60 Hz', () => {
  function run(rate) {
    const c = new Car(new Road(3))
    c.yaw = 1.3
    c.u = 12
    for (let f = 0; f < rate; f++) drive(c, 1 / rate, { KeyW: true })
    assert.ok(c.x - c.road.x(c.s) > 6)
    return [c.x, c.s, c.yaw]
  }
  assert.deepEqual(run(30), run(60))
})

function flat(id = 0) {
  const road = new Road(id)
  road.height = road.grade = road.x = road.bank = () => 0
  return new Car(road)
}

test('Throttle alone cannot force a stuck vehicle through deep snow, reverse backs out', () => {
  const car = flat()
  car.yaw = Math.PI / 2
  car.u = 3
  drive(car, 4, { KeyW: true })
  assert.ok(car.x > car.road.width && car.speed < 0.12)
  assert.ok(car.events.some((e) => e.type === 'hit' && e.material === 'powder'))
  drive(car, 5, { KeyS: true })
  assert.ok(car.x < car.road.width)
})
test('Realistic profile preserves the slide after release, comfort damps it', () => {
  function drift(level) {
    const car = flat()
    car.road.width = 100
    car.assist = level
    car.u = 16
    drive(car, 0.45, { KeyA: true, Space: true })
    drive(car, 0.6, {})
    return Math.abs(car.v)
  }
  assert.ok(drift(0) > drift(2) + 1)
  const c = flat()
  drive(c, 1, { KeyA: true, Space: true })
  assert.equal(c.omega, 0)
})
test('Springs settle after acceleration and braking', () => {
  const car = flat(3)
  drive(car, 1.5, { KeyW: true })
  assert.ok(car.pitch > 0.007)
  drive(car, 0.5, { KeyS: true })
  assert.ok(car.pitch < -0.01)
  drive(car, 3, {})
  assert.ok(Math.abs(car.pitch) < 0.01 && Math.abs(car.roll) < 0.01)
})
test('Offset collision spins the body without repeated impact sounds', () => {
  const c = flat(1)
  c.x = 0
  c.u = 28
  c.road.obstacles.set(0, [{ s: 5, x: 0.71, material: 'metal', radius: 0.12 }])
  drive(c, 0.15, {})
  assert.ok(Math.abs(c.omega) > 0.2 && c.speed < 28)
  assert.equal(c.events.filter((e) => e.type === 'hit').length, 1)
})
test('Wet patches lower the contact height and friction', () => {
  const r = new Road(4),
    wet = {},
    dry = {}
  r.contact(0, r.x(0) + 0.38, wet)
  r.contact(0, r.x(0) - 0.38, dry)
  assert.ok(wet.water > dry.water && wet.mu < dry.mu)
  assert.ok(wet.height < dry.height)
})

test('A driver using only steering and throttle can cover the first kilometre of every route', () => {
  for (let id = 0; id < 5; id++) {
    const road = new Road(id)
    const car = new Car(road)
    car.assist = 2
    for (let frame = 0; frame < 2400 && car.s < 1000; frame++) {
      const target = Math.atan2(road.x(car.s + 11) - car.x, 11)
      const error = target - car.yaw - car.omega * 0.22
      drive(car, 0.05, { KeyA: error < -0.035, KeyD: error > 0.035, KeyW: car.speed < 13 })
      car.events.length = 0
      assert.ok(Math.abs(car.x - road.x(car.s)) < road.width - 1)
    }
    assert.ok(car.s >= 1000)
  }
})

test('Rendered water, ice, bumps and elevations match wheel contact on every route', () => {
  for (let id = 0; id < 5; id++) {
    const r = new Road(id)
    const { position, uv, surfaceState } = terrain(r, -20, 80).attributes
    const wheel = {}
    for (let i = 0; i < position.count; i++) {
      const s = uv.getY(i),
        o = uv.getX(i)
      if (Math.abs(o) > r.width - 0.4) continue
      r.contact(s, r.x(s) + o, wheel)
      assert.ok(Math.abs(wheel.height - position.getY(i)) < 1e-5)
      assert.ok(Math.abs(wheel.water - surfaceState.getX(i)) < 1e-5)
      assert.ok(Math.abs(r.ice(s, o) - surfaceState.getY(i)) < 1e-5)
      assert.ok(Math.abs(r.defect(s, o) - surfaceState.getZ(i)) < 1e-5)
    }
  }
})
test('Ice reduces grip while accumulated snow separately increases wheel depth', () => {
  const r = new Road(0)
  const wheel = {}
  let frozen = false,
    deep = false
  for (let s = 0; s < 500; s++) {
    r.contact(s, r.x(s), wheel)
    if (r.ice(s, 0) > 0.9) {
      assert.equal(wheel.material, 'ice')
      assert.ok(wheel.mu < 0.6 * r.grip)
      frozen = true
    }
    if (r.defect(s, 0) > 0.75) {
      assert.ok(wheel.depth > 0.09)
      deep = true
    }
  }
  assert.ok(frozen && deep)
})

test('Front wheel angles share a turning centre and the rear axle stays straight', () => {
  const car = flat()
  drive(car, 0.65, { KeyD: true })
  const [left, right, ...rear] = car.wheels
  const radius = (w) => w.b + (w.a - rear[0].a) / Math.tan(w.steering)
  assert.ok(left.steering > 0 && right.steering > left.steering)
  assert.ok(Math.abs(radius(left) - radius(right)) < 1e-9)
  assert.ok(rear.every((w) => w.steering === 0))
  drive(car, 1, { KeyA: true })
  assert.ok(left.steering < right.steering && right.steering < 0)
  assert.ok(Math.abs(radius(left) - radius(right)) < 1e-9)
})
test('Wheel rotation follows signed tread speed at each physics step and resets on restart', () => {
  const car = flat()
  for (const keys of [{ KeyW: true }, { KeyS: true }]) {
    car.reset()
    drive(car, 0.65, keys)
    const before = car.wheels.map((w) => w.rotation)
    car.step(1 / 120, keys)
    for (const [i, w] of car.wheels.entries()) {
      assert.equal(Math.sign(w.spin), keys.KeyW ? 1 : -1)
      assert.ok(Math.abs(Math.sin(w.rotation - before[i] + w.spin / (120 * 0.323))) < 1e-10)
    }
  }
  car.reset()
  assert.ok(car.wheels.every((w) => w.rotation === 0 && w.steering === 0))
})

test('A sedan buried in either bank can crawl out facing the road or steer out from parallel', () => {
  for (const side of [-1, 1]) {
    for (const angle of [0, 0.6, Math.PI / 2]) {
      const road = new Road(0)
      const car = new Car(road)
      car.s = 8
      car.x = road.x(car.s) + side * (road.width + 1.9)
      car.yaw = Math.atan(road.slope(car.s)) - side * angle
      const atRest = car.x
      drive(car, 1, {})
      assert.equal(car.x, atRest)
      const keys = { KeyW: true }
      if (!angle) keys[side > 0 ? 'KeyA' : 'KeyD'] = true
      let steps = 0
      while (Math.abs(car.x - road.x(car.s)) > road.width - 0.9 && steps++ < 720)
        car.step(1 / 120, keys)
      assert.ok(steps < 720, 'failed to leave bank ' + side + ' at angle ' + angle)
      assert.ok(car.u > 0)
    }
  }
})

test('Powder covering an ice patch retains enough rear grip to reverse', () => {
  const car = flat()
  car.road.ice = () => 1
  car.x = car.road.width + 2.5
  car.s = 8
  car.yaw = Math.PI / 2
  drive(car, 3, { KeyS: true })
  assert.ok(car.x < car.road.width && car.u < 0)
})
