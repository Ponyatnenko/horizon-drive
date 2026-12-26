import { axles, halfTrack, steerAt, tyreRadius } from './running-gear.js'
import { collide } from './contacts.js'
import { clamp, damp } from './road.js'
const { abs, sign, cos, sin, atan2, tanh } = Math
const ratios = [490, 300, 208, 157, 122]
export class Car {
  constructor(road) {
    this.road = road
    this.assist = 0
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
      wheelspin: 0,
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
      mass: 1550,
      inertia: 1.76,
      ax: 0,
      ay: 0,
      rollRate: 0,
      pitchRate: 0,
      heave: 0,
      lift: 0,
      angle: 0,
      shift: 0,
      hitCooldown: 0,
      events: [],
      wheels: axles.flatMap((a) =>
        [-halfTrack, halfTrack].map((b) => ({
          a,
          b,
          steering: 0,
          rotation: 0,
          spin: 0,
          compression: 0,
          travel: 0,
          spray: 0,
        })),
      ),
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
    // Keep fine control at speed, but leave enough lock to point the fronts
    // along the actual travel direction. Only the driver can turn the wheel.
    const frontDrift = atan2(this.v + this.omega * axles[0], Math.max(4, speed))
    const counter = this.u > 0 && input * frontDrift > 0.04
    this.steer = damp(this.steer, input, input ? (counter ? 9.4 : 6.4) : 9, dt)
    const roadLock = 0.46 / (1 + 0.012 * speed * speed) + 0.047
    const extra = this.u > 0 && this.steer * frontDrift > 0 ? Math.max(0, abs(frontDrift) - 0.025) : 0
    this.angle = this.steer * Math.min(0.61, roadLock + extra * 0.89)
    this.slide = damp(this.slide, hand ? 1 : 0, hand ? 15 : 2.95, dt)
    const co = cos(this.yaw),
      si = sin(this.yaw)
    let fx = 0,
      fy = 0,
      moment = 0,
      resist = 0,
      rear = 0,
      spin = 0,
      off = 0,
      heave = 0,
      cross = 0,
      fore = 0
    const base = r.height(this.s)
    this.shift = Math.max(0, this.shift - dt)
    const gearRatio = ratios[this.gear - 1]
    const rearSlip = atan2(abs(this.v + this.omega * axles[1]), Math.max(4, speed))
    const cornering = clamp((rearSlip - 0.03) / 0.14)
    const drive =
      (this.reverse ? -3.5 : 7.85 / (1 + 0.03 * speed)) *
      this.throttle *
      (1 - 0.62 * sin((Math.PI * this.shift) / 0.26))
    const handbrakeExit = clamp(this.slide * 3.6) * this.throttle
    // Relax stability control briefly when the driver powers out of a handbrake turn.
    const driveShare = 1 - this.assist * 0.28 * (1 - handbrakeExit)
    // A bank resists pushing deeper. At crawling speed the wheels can
    // compact loose snow when travelling along the bank or out of it.
    let relief = 0
    if (r.id === 0 && this.reverse && this.u < 0.2) {
      // Reverse retraces the compacted track, with extra relief at launch.
      relief = 0.88 + 0.06 * clamp((4 - speed) / 2)
    } else if (r.id === 0 && speed < 4 && abs(this.x - r.x(this.s)) > r.width - 2) {
      const slope = r.slope(this.s)
      const outward = (sign(this.x - r.x(this.s)) * (si - slope * co)) / Math.hypot(1, slope)
      const deeper = clamp((outward - 0.025) / 0.27)
      const crawl = clamp((4 - speed) / 2)
      relief = 0.94 * (1 - deeper) * crawl
    }
    for (const [index, w] of this.wheels.entries()) {
      const { a, b } = w,
        front = a > 0
      r.contact(this.s + a * co - b * si, this.x + a * si + b * co, w)
      const delta = clamp(w.height - base - (a * co - b * si) * r.grade(this.s), -0.18, 0.23)
      const velocity = w.initial ? (delta - w.travel) / dt : 0
      w.travel = delta
      w.compression = delta - this.heave - this.pitch * a + this.roll * b
      heave += delta * 0.25
      cross += delta * sign(b) * 0.25
      fore += delta * sign(a) * 0.25
      const transfer = ((front ? -0.5 : 0.5) * this.ax * 0.51) / 2.8 - (sign(b) * this.ay * 0.51) / 3.08
      w.load =
        this.mass *
        clamp(
          (front ? 2.645 : 2.26) + transfer + clamp(7 * w.compression + velocity * 0.39, -0.68, 0.68),
          0.35,
          5,
        )
      const limit = (w.mu * w.load) / this.mass
      const angle = (w.steering = steerAt(this.angle, a, b)),
        C = cos(angle),
        S = sin(angle)
      const u = this.u - this.omega * b,
        v = this.v + this.omega * a
      const forward = u * C + v * S,
        side = v * C - u * S
      const torque = front ? 0 : drive * 0.5
      const stop = (brake ? (front ? 3.5 : 2.4) : 0) + (!front && hand ? 6 : 0)
      // Integrate rim velocity with a relaxed contact patch and saturate the combined force.
      if (!w.initial) {
        w.spin = forward
        w.initial = true
      }
      w.spin += torque * dt * 51
      w.spin = sign(w.spin) * Math.max(0, abs(w.spin) - stop * dt * 51)
      const slip = w.spin - forward
      w.slip = atan2(side, Math.max(3, abs(forward)))
      const rearLock = front ? 0 : this.slide
      const lat = -limit * tanh((13 * w.slip) / w.mu) * (1 - 0.86 * rearLock)
      const longitudinal = slip / (dt * 52)
      // The driven axle shares available grip between thrust and cornering.
      // A spinning wheel can spend more of the friction circle on propulsion.
      const overrun = clamp((slip - 0.75) / 3.5)
      const powering =
        !front && !hand && !brake && !this.reverse ? this.throttle * driveShare * clamp(speed / 8) : 0
      const grip = clamp((w.mu - 0.63) / 0.42)
      const priority =
        powering * (0.12 + 0.15 * overrun + 0.12 * cornering + grip * 0.38 * (1 - this.assist * 0.44))
      const budget = Math.sqrt(Math.max(0, limit ** 2 - lat ** 2 * (0.91 - priority)))
      const pull = clamp(longitudinal, -budget, budget)
      const lateral = sign(lat) * Math.min(abs(lat), Math.sqrt(Math.max(0, limit ** 2 - pull ** 2)))
      w.spin = clamp(w.spin - pull * dt * 51, -53, 53)
      // Let the driven wheels run ahead under load without holding the engine
      // on its limiter for an entire gear on snow.
      const headroom = Math.max(0, 6150 / gearRatio - forward)
      const maxSpin =
        front || this.reverse ? 5 : Math.min(headroom, 1.4 + speed * 0.11 + powering * 4.8 * cornering)
      w.spin = forward + clamp(w.spin - forward, -(brake || rearLock > 0.1 ? 55 : 5), maxSpin)
      if (!front && !brake && !hand && !this.reverse) spin += 0.5 * clamp((w.spin - forward - 1.5) / 6)
      w.rotation = (w.rotation - (dt * w.spin) / tyreRadius) % (2 * Math.PI)
      if (!front) rear += abs(w.spin) * 0.5
      const X = pull * C - lateral * S,
        Y = lateral * C + pull * S
      fx += X
      fy += Y
      moment += a * Y - b * X
      off += w.loose * 0.25
      const packing = 1 - relief * clamp((w.depth - 0.12) / 0.23)
      const drag =
        packing * (w.depth * (0.66 + 0.043 * this.speed) + w.depth ** 2 * (1.15 + 0.022 * this.speed ** 2))
      resist += drag
      moment += b * drag * clamp(this.u, -1, 1) - a * drag * clamp(this.v, -1, 1)
      if (w.depth > 0.45 && (w.lastDepth ?? w.depth) <= 0.45 && this.speed > 4 && this.hitCooldown <= 0) {
        this.bump = clamp(w.depth * this.speed * 0.074)
        this.pitchRate -= this.bump * 0.45 * sign(a)
        this.rollRate -= this.bump * 0.65 * sign(b)
        this.emit({
          type: 'hit',
          x: w.x,
          s: w.s,
          y: w.height,
          material: w.material,
          speed: this.speed * 0.53,
          nx: co * sign(b),
          ns: -si * sign(b),
          wheel: index,
        })
        this.hitCooldown = 0.22
      }
      w.lastDepth = w.depth
      w.spray -= dt
      if (
        w.spray <= 0 &&
        this.speed > 2 &&
        (w.depth > 0.04 || abs(side) > 1 || hand || r.id === 0 || r.id === 2)
      ) {
        this.emit({
          type: 'spray',
          material: w.material,
          x: w.x,
          s: w.s,
          y: w.height,
          speed: this.speed,
          nx: co * sign(b) - si * sign(this.u),
          ns: -si * sign(b) - co * sign(this.u),
          wheel: index,
          depth: w.depth,
          slip: abs(side),
        })
        w.spray = 0.065
      }
    }
    this.hitCooldown = Math.max(0, this.hitCooldown - dt)
    this.off = off
    this.wheelspin = spin
    const slope = r.grade(this.s)
    const drag = 0.19 + 0.0012 * speed ** 2 + 0.33 * (1 - this.throttle) * clamp(speed / 4) + resist
    this.ax = fx - 9.81 * slope * co * clamp(speed) - sign(this.u) * Math.min(speed / dt, drag)
    this.ay = fy + 9.81 * slope * si * clamp(speed)
    this.omega += dt * (moment / this.inertia - 0.31 * this.omega)
    if (this.assist && !hand)
      this.omega +=
        dt *
        this.assist *
        (1 - 0.59 * handbrakeExit) *
        (2.5 * atan2(this.v, Math.max(speed, 3)) * sign(this.u) - 0.57 * this.omega)
    this.omega = clamp(this.omega, -4, 4)
    this.u += (fx + this.omega * this.v - 9.81 * slope * co * clamp(speed)) * dt
    this.u = clamp(sign(this.u) * Math.max(0, abs(this.u) - dt * drag), -50, 50)
    if (this.reverse && power && this.u < -8.5) this.u = Math.min(-8.5, this.u + dt * 4)
    this.v += (this.ay - this.u * this.omega) * dt
    this.v *= Math.exp(-dt * (0.15 + resist / Math.max(1, this.speed)))
    this.yaw += this.omega * dt
    this.x += (si * this.u + co * this.v) * dt
    this.s += (co * this.u - si * this.v) * dt
    this.distance += this.speed * dt
    this.bump = damp(this.bump, 0, 6, dt)
    collide(this)
    this.rollRate +=
      dt * (63 * (clamp(0.008 * this.ay - cross * 0.46, -0.13, 0.13) - this.roll) - 9 * this.rollRate)
    this.pitchRate +=
      dt * (69 * (clamp(0.005 * this.ax + fore * 0.45, -0.11, 0.11) - this.pitch) - 10 * this.pitchRate)
    this.lift += dt * (105 * (heave - this.heave) - 13 * this.lift)
    this.roll += dt * this.rollRate
    this.pitch += dt * this.pitchRate
    this.heave += dt * this.lift
    const rev = gearRatio * rear
    if (!this.shift && !this.reverse) {
      // Blend out wheelspin from the shift schedule as the rear starts sliding.
      const rollingRPM = gearRatio * speed
      const upshiftRPM = rollingRPM + (1 - cornering) * clamp(rev - rollingRPM, 0, 650)
      const next =
        this.gear +
        (upshiftRPM > 5650 && this.gear < 5 ? 1 : rollingRPM < 2190 && this.gear > 1 && !hand ? -1 : 0)
      if (next !== this.gear) {
        this.gear = next
        this.shift = 0.26
      }
    }
    this.rpm = damp(
      this.rpm,
      clamp(rev + this.throttle * (340 + 1800 * this.slide), 840 + 450 * this.throttle, 6500),
      9,
      dt,
    )
  }
  emit(e) {
    if (this.events.length < 96) this.events.push(e)
  }
  recover() {
    const { s, distance, road } = this
    this.reset()
    Object.assign(this, { s, distance, x: road.x(s), yaw: Math.atan(road.slope(s)) })
  }
}
