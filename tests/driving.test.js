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
      car.road.x=car.road.height=car.road.grade=()=>0
      car.road.width=200
      car.x=car.yaw=0
      car.assist=2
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
      assert.ok(Number.isFinite(car.x+car.s+car.roll+car.pitch))
      assert.ok(Number.isFinite(car.yaw) && car.speed < 56)
    }
    assert.ok(car.distance>5 && car.events.length<=96)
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
test('Split grip and recovery keep the station and odometer',()=>{
 const r=new Road(),c=new Car(r)
 c.x=r.x(0)+r.width
 drive(c,.1,{})
 assert.ok(c.wheels[0].mu>c.wheels[1].mu)
 c.s=101;c.distance=190;c.recover()
 assert.deepEqual([c.s,c.distance,c.x,c.speed],[101,190,r.x(101),0])
})
test('High-speed tree impact stops the car before it crosses the trunk',()=>{
 const r=new Road(3)
 r.x=r.grade=r.height=()=>0
 r.obstacles.set(0,[{x:0,s:9,radius:.3,material:'wood'}])
 const c=new Car(r)
 c.x=0;c.u=45
 drive(c,.22,{})
 assert.ok(c.s<6.6 && c.u<0 && c.events.some(e=>e.type==='hit'))
})
test('No hidden road alignment, fixed step at 30 and 60 Hz',()=>{
 function run(rate) {
 const c=new Car(new Road(3))
 c.yaw=1.3;c.u=12
 for(let f=0;f<rate;f++)drive(c,1/rate,{KeyW:true})
 assert.ok(c.x-c.road.x(c.s)>6)
 return [c.x,c.s,c.yaw]
 }
 assert.deepEqual(run(30),run(60))
})
