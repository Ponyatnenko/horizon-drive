import { Optics } from './optics.js'
import { Spray } from './spray.js'
import { Tracks } from './tracks.js'
import * as T from 'three'
import { Car } from './physics.js'
import { Road, clamp, damp } from './road.js'
import { light, setLight } from './light.js'
import { World } from './world.js'
import { weather } from './weather.js'
import { Cabin } from './cabin.js'
import { AudioMix } from './audio.js'
import { createUI } from './ui.js'

const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
renderer.shadowMap.type = T.PCFShadowMap
document.body.prepend(renderer.domElement)
const u = light(),
  world = new World(u),
  particles = weather(u)
world.scene.add(particles)
const optics = new Optics(renderer),
  spray = new Spray(world.scene)
const tracks = new Tracks(world.scene)
const camera = new T.PerspectiveCamera(61, 1, 0.15, 520)
const cabin = new Cabin(u),
  car = new Car(new Road()),
  audio = new AudioMix()
let keys = {},
  t = 0,
  last = 0,
  sum = 0,
  quality = 1,
  look = 0,
  ratio = 1
const canvas = renderer.domElement
let drag = null,
  pan = 0,
  targetPan = 0
canvas.onpointerdown = (e) => {
  if (!ui.playing || drag) return
  canvas.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, pan }
}
canvas.onpointermove = (e) => {
  if (drag?.id === e.pointerId)
    targetPan = clamp(drag.pan + ((e.clientX - drag.x) * 1.45) / innerWidth, -0.69, 0.67)
}
function releaseLook() {
  drag = null
  targetPan = 0
}
canvas.onlostpointercapture = releaseLook
function resize() {
  camera.aspect = innerWidth / innerHeight
  const pixels = innerWidth * innerHeight
  ratio = Math.min(
    window.devicePixelRatio,
    Math.sqrt([980000, 1800000, 3300000, 5500000][quality] / pixels),
    [0.83, 1.15, 1.6, 2][quality],
  )
  renderer.setPixelRatio(ratio)
  renderer.setSize(innerWidth, innerHeight)
}
addEventListener('resize', () => {
  // Preserve the last presented frame while paused.
  if (ui.playing) resize()
})
function time(value) {
  setLight(u, car.road, value)
  u.beams.value = Number(value !== 0)
  world.shadowFrom = Infinity
  cabin.turn = 0
  cabin.nextMirror = 0
}
function restart() {
  releaseLook()
  pan = 0
  tracks.reset()
  optics.reset()
  spray.reset()
  car.reset()
  sum = 0
  look = 0
  keys = {}
  cabin.turn = 0
  cabin.nextMirror = 0
  cabin.lean = 0
}
const ui = createUI({
  wipe() {
    optics.wipe()
  },
  recover() {
    tracks.reset()
    car.recover()
    spray.reset()
    look = pan = cabin.nextMirror = cabin.lean = 0
  },
  play(opt, reset) {
    if (reset) {
      world.clear()
      car.road = new Road(opt.route)
      restart()
    }
    if (reset || opt.time !== u.tod.value) time(opt.time)
    resize()
    particles.geometry.setDrawRange(
      0,
      Math.floor(car.road.profile.particles * [0.32, 0.64, 0.86, 1][quality]),
    )
    world.update(car, quality)
    audio.play()
    audio.mix(opt)
    audio.volume(opt.muted ? 0 : opt.volume / 100)
    last = performance.now()
  },
  pause() {
    releaseLook()
    keys = {}
    audio.volume(0)
  },
  volume(amount) {
    audio.volume(amount)
  },
  lights() {
    u.beams.value = 1 - u.beams.value
  },
  settings(opt) {
    car.assist = opt.assist
    quality = u.quality.value = opt.quality
    audio.mix(opt)
  },
  key(code, down) {
    keys[code] = down
  },
  time,
  restart,
})
function render(dt) {
  const { x, s, yaw, road: r } = car
  const shake = (ui.shake / 100) * (ui.lens === 2 ? 1.23 : 1)
  const bounce =
    shake *
    ((r.rough + 0.8 * car.off) *
      clamp(car.speed / 12) *
      (0.004 * Math.sin(2 * s) + 0.007 * Math.sin(0.82 * s)) +
      car.bump * 0.024 * Math.sin(58 * t))
  camera.position.set(x, r.y(s, x) + 1.31 + bounce + car.heave * 0.32 * shake, -s)
  look = damp(look, car.roll * 1.35 + 0.24 * Math.atan2(car.v, Math.max(3, Math.abs(car.u))), 5, dt)
  pan = damp(pan, targetPan, drag ? 15 : 6, dt)
  camera.rotation.set(
    Math.atan(r.grade(s) * Math.cos(yaw) + r.bank(s) * Math.sin(yaw)) -
      0.136 +
      (car.pitch + bounce * 0.33) * shake,
    -yaw - look * shake - pan,
    car.roll * shake + r.bank(s),
    'YXZ',
  )
  camera.fov = 68 + clamp((car.speed - 14) / 27) * 6 + clamp(1.38 - camera.aspect) * 14
  camera.updateProjectionMatrix()
  u.eye.value.copy(camera.position)
  u.facing.value.set(Math.sin(yaw), -Math.cos(yaw))
  u.grade.value = r.grade(s) * Math.cos(yaw) + r.bank(s) * Math.sin(yaw) + car.pitch
  const lamp = 21 + 192 * Math.round((s - 21) / 192)
  u.lamp.value.set(r.x(lamp) + 4, r.height(lamp) + 6.5, -lamp)
  u.clockT.value = t
  world.update(car, quality)
  tracks.update(car)
  const events = car.events
  for (const e of events) if (e.type === 'hit') audio.impact(e)
  spray.update(dt, events)
  optics.update(dt, ui, car, u, events)
  events.length = 0
  optics.u.pan.value = pan
  optics.draw(renderer, world, camera)

  cabin.draw(renderer, world, camera, car, u, dt, quality, shake, pan)
  ui.update(car, u.beams.value)
  audio.update(car, t)
}
function loop(now) {
  if (ui.playing) {
    const dt = clamp((now - last) / 1000, 0, 0.1)
    last = now
    sum += dt
    t += dt
    while (sum >= 1 / 120) {
      car.step(1 / 120, keys)
      sum -= 1 / 120
    }
    render(dt)
  }
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
