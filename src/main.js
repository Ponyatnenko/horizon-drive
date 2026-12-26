import { Sedan } from './sedan.js'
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
world.weather = particles
world.scene.add(particles)
const optics = new Optics(renderer, u),
  spray = new Spray(world.scene, u)
const tracks = new Tracks(world.scene)
const camera = new T.PerspectiveCamera(61, 1, 0.15, 520)
const cabin = new Cabin(u, optics.u),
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
let savedView = null
let exterior = false,
  sedan,
  chaseSlip = 0,
  orbit = 0.58,
  elevation = 0.28,
  distance = 6.25
function view() {
  chaseSlip = 0
  exterior = !exterior
  optics.lens.valid = false
  if (!sedan) sedan = new Sedan(world, u)
  sedan.root.visible = false
  sedan.next = 0
  cabin.nextMirror = 0
  cabin.turn = 0
  releaseLook()
  pan = 0
  orbit = 0.58
  return exterior
}
canvas.onwheel = (e) => {
  if ((ui.playing || ui.photo) && exterior) distance = clamp(distance + e.deltaY * 0.007, 4.4, 9)
}
let drag = null,
  pan = 0,
  targetPan = 0
canvas.onpointerdown = (e) => {
  if ((!ui.playing && !ui.photo) || drag) return
  canvas.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, orbit, elevation, pan }
}
canvas.onpointermove = (e) => {
  if (drag?.id === e.pointerId && exterior) {
    orbit = drag.orbit + ((e.clientX - drag.x) * 6) / innerWidth
    elevation = clamp(drag.elevation + ((e.clientY - drag.y) * 2) / innerHeight, 0.034, 1.27)
    return
  }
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
  if (ui.playing || ui.photo) resize()
})
function time(value) {
  if (sedan) sedan.next = 0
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
  t = 0
  if (sedan) sedan.next = 0
  sum = 0
  look = chaseSlip = 0
  keys = {}
  cabin.turn = 0
  cabin.nextMirror = 0
  cabin.lean = 0
}
const ui = createUI({
  view,
  photo(start) {
    if (start) {
      savedView = { exterior, orbit, elevation, distance }
      if (!exterior) view()
      resize()
      orbit = 0.72
      elevation = 0.21
      distance = 5.95
    } else if (savedView) {
      if (!savedView.exterior) view()
      ;({ orbit, elevation, distance } = savedView)
      savedView = null
      releaseLook()
      render(0)
    }
  },
  capture() {
    render(0)
    canvas.toBlob((blob) => {
      if (!blob) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'Horizon-' + car.road.id + '-' + Math.round(car.distance) + 'm.png'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 15000)
    })
  },
  wipe(wash = false) {
    optics.wipe(wash)
  },
  recover() {
    tracks.reset()
    optics.lens.valid = false
    car.recover()
    spray.reset()
    look = chaseSlip = pan = cabin.nextMirror = cabin.lean = 0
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
    u.beams.value = (u.beams.value + 1) % 3
    return u.beams.value
  },
  settings(opt) {
    car.assist = opt.assist
    if (quality !== opt.quality) world.shadowFrom = Infinity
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
  camera.fov = ui.fov + clamp((car.speed - 14) / 27) * 6 + clamp(1.38 - camera.aspect) * 14
  camera.updateProjectionMatrix()
  u.eye.value.copy(camera.position)
  u.facing.value.set(Math.sin(yaw), -Math.cos(yaw))
  // Project precipitation relative to the car, including lateral slip.
  const { x: fx, y: fz } = u.facing.value
  particles.material.uniforms.travel.value.set(
    fx * car.u - fz * car.v,
    r.grade(s) * (-fz * car.u - fx * car.v),
    fz * car.u + fx * car.v,
  )
  u.grade.value = r.grade(s) * Math.cos(yaw) + r.bank(s) * Math.sin(yaw) + car.pitch
  u.roll.value = car.roll + r.bank(s)
  u.clockT.value = t
  world.update(car, quality)
  world.maps.update(dt)
  world.sunDepth.draw(renderer, world)
  tracks.update(car, t)
  const events = car.events
  for (const e of events) if (e.type === 'hit') audio.impact(e)
  spray.update(dt, events)
  optics.update(dt, ui, car, u, events)
  events.length = 0
  optics.u.outside.value = Number(exterior)
  if (exterior) {
    if (!ui.photo && car.speed > 1 && !drag)
      orbit = damp(orbit, Math.round(orbit / (2 * Math.PI)) * 2 * Math.PI, 1.6, dt)
    sedan.update(renderer, world, car, u, t, optics.u.blade.value)
    // Follow the travel direction through a slide so the body angle remains visible.
    if (!ui.photo) {
      const slip = Math.atan2(car.v, Math.max(4, car.u))
      const follow = drag ? 0 : clamp((car.u - 2) / 6)
      chaseSlip = damp(chaseSlip, follow * clamp(slip * 0.88, -0.55, 0.55), 6.5, dt)
    }
    const a = orbit - yaw - (ui.photo ? 0 : chaseSlip)
    const target = sedan.root.position
    const radius = distance * Math.cos(elevation)
    const x = target.x + Math.sin(a) * radius,
      z = target.z + Math.cos(a) * radius
    camera.position.set(x, Math.max(r.y(-z, x) + 0.38, target.y + 0.81 + Math.sin(elevation) * distance), z)
    camera.lookAt(target.x, target.y + 0.79, target.z)
    camera.fov = clamp(40 + Math.max(0, 1.47 - camera.aspect) * 47 + car.speed * 0.32, 40, 100)
    camera.updateProjectionMatrix()
  }
  u.chase.value = Number(exterior)
  world.reflections.draw(renderer, world, camera, car, dt)
  optics.draw(renderer, world, camera, dt)
  u.reflectionOn.value = 0
  u.chase.value = 0

  if (!exterior)
    cabin.draw(
      renderer,
      world,
      camera,
      car,
      u,
      dt,
      quality,
      shake,
      pan,
      optics.lens.cabin,
      optics.lens.world,
    )
  optics.lens.compose(renderer, camera)
  ui.update(car, u.beams.value)
  if (dt > 0) audio.update(car, t)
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
  if (ui.photo) render(0)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
