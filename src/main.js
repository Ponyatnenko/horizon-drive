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
document.body.prepend(renderer.domElement)
const u = light(),
  world = new World(u),
  particles = weather(u)
world.scene.add(particles)
const tracks = new Tracks(world.scene)
const camera = new T.PerspectiveCamera(61, 1, 0.05, 520)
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
    Math.sqrt([980000, 1800000, 3300000][quality] / pixels),
    [0.83, 1.15, 1.6][quality],
  )
  renderer.setPixelRatio(ratio)
  renderer.setSize(innerWidth, innerHeight)
}
addEventListener('resize', resize)
function time(value) {
  setLight(u, car.road, value)
  u.beams.value = Number(value !== 0)
  world.shadowFrom = Infinity
  cabin.nextMirror = 0
}
function restart() {
  releaseLook()
  pan = 0
  tracks.reset()
  car.reset()
  look = 0
  keys = {}
  cabin.nextMirror = 0
  cabin.lean = 0
}
const ui = createUI({
  play(opt, reset) {
    if (reset) {
      world.clear()
      car.road = new Road(opt.route)
      restart()
    }
    if (reset || opt.time !== u.tod.value) time(opt.time)
    particles.geometry.setDrawRange(0, [4500, 3900, 330, 0][opt.route])
    audio.play()
    audio.volume(opt.muted ? 0 : opt.volume / 100)
    last = performance.now()
    sum = 0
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
    quality = opt.quality
    resize()
  },
  key(code, down) {
    keys[code] = down
  },
  time,
  restart,
})
function render(dt) {
  const { x, s, yaw, road: r } = car
  const shake = ui.shake / 100
  const bounce =
    shake *
    ((r.rough + 0.8 * car.off) *
      clamp(car.speed / 12) *
      (0.004 * Math.sin(2 * s) + 0.007 * Math.sin(0.82 * s)) +
      car.bump * 0.024 * Math.sin(58 * t))
  camera.position.set(x, r.y(s, x) + 1.31 + bounce, -s)
  look = damp(look, car.roll * 1.35 + 0.24 * Math.atan2(car.v, Math.max(3, Math.abs(car.u))), 5, dt)
  pan = damp(pan, targetPan, drag ? 15 : 6, dt)
  camera.rotation.set(
    Math.atan(r.grade(s)) - 0.136 + (car.pitch + bounce * 0.33) * shake,
    -yaw - look * shake - pan,
    car.roll * shake + r.bank(s),
    'YXZ',
  )
  camera.fov = 61 + clamp((car.speed - 14) / 27) * 6 + clamp(1.38 - camera.aspect) * 14
  camera.updateProjectionMatrix()
  u.eye.value.copy(camera.position)
  u.facing.value.set(Math.sin(yaw), -Math.cos(yaw))
  u.clockT.value = t
  world.update(car, quality)
  tracks.update(car)
  renderer.render(world.scene, camera)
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
