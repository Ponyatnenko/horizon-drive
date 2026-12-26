import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Car } from '../src/physics.js'
import { Road } from '../src/road.js'

// Flat, obstacle-free test pad. Keep each surface's friction but remove ice patches.
function pad(id, assist) {
  const road = new Road(id)
  road.x = road.y = road.grade = road.height = road.ice = road.defect = road.water = () => 0
  road.width = 200
  const car = new Car(road)
  Object.assign(car, { assist, x: 0, u: 16, gear: 2 })
  return car
}
function manoeuvre(id, assist, counter, lift) {
  const car = pad(id, assist)
  let peak = 0,
    lock = 0,
    spin = 0
  for (let i = 0; i < 240; i++) {
    const steerOut = counter && i >= 52 && i < 83
    car.step(1 / 120, { KeyW: !lift || i < 48, KeyA: i < 48, Space: i >= 12 && i < 38, KeyD: steerOut })
    peak = Math.max(peak, Math.atan2(car.v, car.u))
    if (steerOut) lock = Math.max(lock, car.angle)
    if (i >= 48) spin = Math.max(spin, car.wheelspin)
  }
  return { peak, lock, spin, end: Math.abs(Math.atan2(car.v, car.u)) }
}
test('Comfort allows deliberate slides with throttle, but still settles on both surfaces', () => {
  for (const id of [0, 3]) {
    const held = manoeuvre(id, 2, false, false)
    const caught = manoeuvre(id, 2, true, false)
    assert.ok(held.peak > 0.2 && held.peak < 0.45)
    assert.ok(caught.lock > 0.2 && caught.peak < held.peak)
    assert.ok(held.end < 0.06 && caught.end < 0.04)
  }
})
test('Throttle sustains a rally slide after a short countersteer, lifting lets the rear grip', () => {
  for (const id of [0, 3]) {
    const held = manoeuvre(id, 0, true, false)
    const lifted = manoeuvre(id, 0, true, true)
    assert.ok(held.spin > 0.25 && held.end > 0.18 && held.end < 0.65)
    assert.ok(lifted.end < 0.065)
  }
})
test('Extra steering lock requires input and does not steer the car on its own', () => {
  const car = pad(3, 0)
  car.v = 7
  car.step(1 / 120, {})
  assert.equal(car.angle, 0)
  assert.ok(car.wheels.every((w) => w.steering === 0))
})
test('Asphalt launch reaches 60 km/h in under four seconds without exceeding redline', () => {
  const car = pad(3, 2)
  car.u = 0
  car.gear = 1
  for (let i = 0; i < 480; i++) {
    car.step(1 / 120, { KeyW: true })
    assert.ok(car.rpm <= 6500)
  }
  assert.ok(car.speed > 60 / 3.6 && car.gear >= 2)
  assert.equal(car.omega, 0)
})
