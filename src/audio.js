import { clamp } from './road.js'
// A six-cylinder four-stroke fires three times per crank revolution.
export class AudioMix {
  create() {
    const ctx = (this.ctx = new AudioContext())
    const master = (this.master = ctx.createGain())
    master.gain.value = 0
    const limiter = ctx.createDynamicsCompressor()
    master.connect(limiter).connect(ctx.destination)
    const thisBus = {}
    function channel(source, type, freq, q, id = 'motor') {
      const gain = ctx.createGain(),
        filter = ctx.createBiquadFilter()
      gain.gain.value = 0
      filter.type = type
      filter.frequency.value = freq
      filter.Q.value = q
      source.connect(filter).connect(gain).connect(thisBus[id])
      source.start()
      return { gain: gain.gain, freq: filter.frequency, pitch: source.frequency }
    }
    this.bus = thisBus
    for (const id of ['motor', 'road', 'wind', 'environment', 'impact']) {
      const bus = ctx.createGain()
      bus.connect(master)
      this.bus[id] = bus
    }
    const engine = ctx.createOscillator()
    engine.setPeriodicWave(
      ctx.createPeriodicWave(
        new Float32Array(14),
        Float32Array.from([0, 0.44, 0.17, 1, 0.12, 0.08, 0.51, 0.07, 0.07, 0.29, 0.04, 0.05, 0.22, 0.07]),
      ),
    )
    this.engine = channel(engine, 'lowpass', 420, 0.75)
    const low = ctx.createOscillator()
    low.type = 'triangle'
    this.low = channel(low, 'lowpass', 180, 0.5)
    const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    function hiss(hz, q = 1, id = 'environment') {
      const src = ctx.createBufferSource()
      src.buffer = noise
      src.loop = true
      src.playbackRate.value = 0.93 + Math.random() * 0.14
      return channel(src, 'bandpass', hz, q, id)
    }
    this.wind = hiss(230, 1.15, 'wind')
    this.tires = hiss(390, 0.94, 'road')
    this.skid = hiss(690, 6, 'road')
    this.env = hiss(300, 0.8)
    this.boost = hiss(120, 0.85, 'motor')
    this.noise = noise
    this.air = hiss(3300, 1.3)
  }
  mix(opt) {
    if (!this.ctx) return
    for (const [id, bus] of Object.entries(this.bus))
      bus.gain.setTargetAtTime(opt[id] / 100, this.ctx.currentTime, 0.045)
  }
  impact(e) {
    if (!this.ctx) return
    const ctx = this.ctx,
      src = ctx.createBufferSource(),
      gain = ctx.createGain(),
      filter = ctx.createBiquadFilter()
    src.buffer = this.noise
    filter.frequency.value = { metal: 1700, rail: 1200, wood: 430, post: 830 }[e.material] || 240
    filter.Q.value = 2
    src.connect(filter).connect(gain).connect(this.bus.impact)
    gain.gain.setValueAtTime(clamp(e.speed / 12), ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45)
    src.start()
    src.stop(ctx.currentTime + 0.46)
  }
  play() {
    if (!window.AudioContext) return
    if (!this.ctx) this.create()
    if (this.ctx.state === 'suspended') this.ctx.resume()
  }
  volume(amount) {
    this.master?.gain.setTargetAtTime(amount * 0.68, this.ctx.currentTime, 0.065)
  }
  update(car, t) {
    if (!this.ctx) return
    const set = (p, v) => p.setTargetAtTime(v, this.ctx.currentTime, 0.051)
    const speed = clamp(car.speed / 38),
      rev = car.rpm / 60,
      gas = car.throttle,
      road = car.road
    const slideAngle = Math.max(...car.wheels.map((w) => Math.abs(w.slip || 0)))
    const spin = car.wheelspin * (road.id === 1 || road.id === 3 ? 0.75 : 0.26)
    const slip = Math.max(spin, clamp((slideAngle - 0.066) * 3.6 + car.slide)) * clamp(speed * 5)
    set(this.engine.pitch, rev * (1 + 0.004 * Math.sin(13 * t)))
    set(this.engine.gain, 0.102 + 0.178 * gas + 0.105 * speed)
    set(this.engine.freq, 115 + rev * (3 + gas * 4.5))
    set(this.low.pitch, rev * 1.5)
    set(this.low.gain, 0.08 + 0.086 * gas)
    set(this.boost.freq, rev * 3.1)
    set(this.boost.gain, 0.095 * gas)
    set(this.wind.gain, speed ** 1.45 * 0.185)
    set(this.wind.freq, 142 + speed * 155)
    const surface = car.wheels[0].material
    const tone =
      { snow: 210, ice: 330, ash: 143, water: 440, gravel: 370, powder: 117, mud: 127, dirt: 221 }[surface] ??
      165
    set(this.tires.freq, tone + speed * 196 + road.rough * 135)
    set(
      this.tires.gain,
      (0.08 + 0.098 * road.rough + car.off * 0.14 + (car.wheels[0].water ?? 0) * 0.09) * Math.sqrt(speed),
    )
    set(this.skid.gain, slip * (road.id === 0 ? 0.16 : 0.265))
    set(this.skid.freq, road.id === 0 ? 405 : 880 + Math.sin(19 * t) * 34)
    set(this.env.freq, [360, 130, 670, 244, 690][road.id] + 27 * Math.sin(t * 0.61))
    set(this.env.gain, [0.062, 0.31, 0.043, 0.125, 0.105][road.id] * (0.72 + 0.24 * Math.cos(t * 1.47)))
    set(this.air.freq, road.id === 4 ? 3700 + 450 * Math.sin(t * 21) : 2750)
    set(
      this.air.gain,
      road.id === 4
        ? 0.032 * Math.max(0, Math.sin(t * 12))
        : road.id === 1
          ? Math.random() ** 4 * 0.08
          : 0.007 + 0.004 * Math.cos(t),
    )
  }
}
