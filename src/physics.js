import { clamp, damp, mix } from './road.js'
const { abs, sign, cos, sin, atan2, tanh } = Math
const ratios = [490, 300, 208, 157, 122]
export class Car {
  constructor(road) {
    this.road = road
    this.reset()
  }
  reset() {
    Object.assign(this, {
      s: 0,
      x: this.road.x(0) + 1.18,
      yaw: Math.atan((this.road.x(11) - this.road.x(0)) / 11),
      u: 0,
      v: 0,
      omega: 0,
      steer: 0,
      slide: 0,
      distance: 0,
      roll: 0,
      pitch: 0,
      bump: 0,
      gear: 1,
      rpm: 850,
      throttle: 0,
      reverse: false,
      braking: 0,
      off: 0,
    })
  }
  get speed() {
    return Math.hypot(this.u, this.v)
  }
  // Body-frame velocities in m/s. Positive yaw turns towards world +X.
  step(dt, key) {
    const r = this.road,
      speed = abs(this.u),
      hand = key.Space
    const left = key.KeyA || key.ArrowLeft,
      right = key.KeyD || key.ArrowRight
    const gas = key.KeyW || key.ArrowUp,
      back = key.KeyS || key.ArrowDown
    const input = Number(!!right) - Number(!!left)
    if (back && !gas && this.u < 0.18) this.reverse = true
    if (gas && this.u > -0.18) this.reverse = false
    const brake = (this.reverse ? gas : back) || (gas && back)
    const power = (this.reverse ? back : gas) && !brake
    this.braking = brake || hand ? 1 : 0
    this.throttle = damp(this.throttle, power ? 1 : 0, 10, dt)
    this.steer = damp(this.steer, input, input ? 5.8 : 9, dt)
    const wheel = this.steer * (0.46 / (1 + 0.012 * speed * speed) + 0.047)
    this.off = clamp((abs(this.x - r.x(this.s)) - r.width + 1.14) * 1.5)
    const grip = r.grip * (1 - 0.42 * this.off)
    // Slip at each contact patch and saturated lateral forces at the two axles.
    const ref = Math.max(speed, 3.2)
    const frontSlip = atan2(this.v + 1.29 * this.omega, ref) - wheel * clamp(this.u / 3, -1, 1)
    const rearSlip = atan2(this.v - 1.51 * this.omega, ref)
    this.slide = damp(this.slide, hand ? 1 : 0, hand ? 12 : 3.6, dt)
    const front = -grip * 6.3 * tanh((10 * frontSlip) / grip)
    const traction = 1 - 0.81 * this.slide - 0.18 * this.throttle * clamp(abs(rearSlip) * 6)
    const rear = -grip * 5.9 * traction * tanh((11 * rearSlip) / grip)
    const lateral = front + rear
    const spin = (1.29 * front - 1.51 * rear) / 1.52
    let yawRate = this.omega + (spin - this.omega * (1.38 + 2 * this.off)) * dt
    yawRate = mix((this.u * wheel) / 2.8, yawRate, clamp((speed - 1) / 3))
    // Progressive stability assist beyond a large slip angle.
    const slip = atan2(this.v, ref)
    yawRate += slip * clamp((abs(slip) - 0.075) * 5) * dt * (hand ? 2 : 10) * sign(this.u)
    this.omega = clamp(yawRate, -1.65, 1.65)
    const accel =
      this.throttle *
      (this.reverse ? -3.3 : Math.min(7 * grip, 6.6 / (1 + 0.035 * speed))) *
      (1 - 0.9 * this.slide)
    const drag =
      0.23 +
      0.00125 * speed * speed +
      this.off * (0.85 + 0.017 * speed * speed) +
      (brake ? 10 * grip : 0) +
      (hand ? 4.7 : 0)
    this.u += (accel + this.omega * this.v - r.grade(this.s) * clamp(speed) * 8) * dt
    this.u = sign(this.u) * Math.max(0, abs(this.u) - dt * drag)
    this.u = clamp(this.u, -8.5, 50)
    this.v += (lateral - this.u * this.omega - this.v * (0.21 + this.off)) * dt
    this.v *= Math.min(1, speed * 0.3 + 0.1)
    this.yaw += this.omega * dt
    this.x += (sin(this.yaw) * this.u + cos(this.yaw) * this.v) * dt
    this.s += (cos(this.yaw) * this.u - sin(this.yaw) * this.v) * dt
    this.distance += this.speed * dt
    this.bump = damp(this.bump, 0, 5, dt)
    // Soft shoulder keeps a leisurely drive recoverable even after a spin.
    const off = this.x - r.x(this.s),
      limit = r.width - 0.46
    if (abs(off) > limit) {
      this.x = r.x(this.s) + sign(off) * limit
      const recovery = Math.atan(r.slope(this.s)) - sign(off) * sign(this.u) * 0.32
      this.yaw = damp(this.yaw, recovery, 7, dt)
      this.v *= Math.exp(-14 * dt)
      this.omega *= Math.exp(-10 * dt)
      this.u *= Math.exp(-1.5 * dt * clamp((speed - 6) / 6))
      this.bump = clamp(speed * 0.07)
    }
    this.roll = damp(this.roll, clamp(lateral * 0.005, -0.05, 0.05), 5, dt)
    this.pitch = damp(this.pitch, (accel - (brake ? 7 : 0)) * clamp(speed / 2) * 0.003, 6, dt)
    if (this.gear < 5 && ratios[this.gear - 1] * speed > 5550) this.gear++
    if (this.gear > 1 && ratios[this.gear - 1] * speed < 2260) this.gear--
    this.rpm = damp(
      this.rpm,
      clamp(
        speed * ratios[this.gear - 1] + this.throttle * (400 + 2300 * this.slide),
        840 + this.throttle * 480,
        6500,
      ),
      9,
      dt,
    )
  }
}
