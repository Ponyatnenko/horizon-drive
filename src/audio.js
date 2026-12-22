import { clamp } from './road.js'
// A six-cylinder four-stroke fires three times per crank revolution.
export class AudioMix {
  create() {
    const ctx = (this.ctx = new AudioContext())
    const master = (this.master = ctx.createGain())
    master.gain.value = 0
    const limiter = ctx.createDynamicsCompressor()
    master.connect(limiter).connect(ctx.destination)
    function channel(source, type, freq, q) {
      const gain = ctx.createGain(),
        filter = ctx.createBiquadFilter()
      gain.gain.value = 0
      filter.type = type
      filter.frequency.value = freq
      filter.Q.value = q
      source.connect(filter).connect(gain).connect(master)
      source.start()
      return { gain: gain.gain, freq: filter.frequency, pitch: source.frequency }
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
    function hiss(hz, q = 1) {
      const src = ctx.createBufferSource()
      src.buffer = noise
      src.loop = true
      src.playbackRate.value = 0.93 + Math.random() * 0.14
      return channel(src, 'bandpass', hz, q)
    }
    this.wind = hiss(230, 0.44)
    this.tires = hiss(1050, 0.57)
    this.skid = hiss(690, 6)
    this.env = hiss(300, 0.8)
    this.boost = hiss(120, 0.75)
    this.air = hiss(3300, 1.3)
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
    const slip = clamp(Math.abs(car.v) * 0.15 + car.slide) * clamp(speed * 5)
    set(this.engine.pitch, rev * (1 + 0.004 * Math.sin(13 * t)))
    set(this.engine.gain, 0.08 + 0.14 * gas + 0.08 * speed)
    set(this.engine.freq, 115 + rev * (3 + gas * 4.5))
    set(this.low.pitch, rev * 1.5)
    set(this.low.gain, 0.08 + 0.086 * gas)
    set(this.boost.freq, rev * 3.1)
    set(this.boost.gain, 0.24 * gas)
    set(this.wind.gain, speed ** 2 * 0.54)
    set(this.wind.freq, 220 + speed * 270)
    set(this.tires.freq, 320 + speed * 510 + road.rough * 290)
    set(this.tires.gain, (0.11 + 0.18 * road.rough + car.off * 0.35) * Math.sqrt(speed))
    set(this.skid.gain, slip * (road.id === 0 ? 0.34 : 0.53))
    set(this.skid.freq, road.id === 0 ? 405 : 880 + Math.sin(19 * t) * 34)
    set(this.env.freq, [360, 130, 670, 244][road.id] + 27 * Math.sin(t * 0.61))
    set(this.env.gain, [0.062, 0.31, 0.043, 0.125][road.id] * (0.72 + 0.24 * Math.cos(t * 1.47)))
    set(this.air.gain, road.id === 1 ? Math.random() ** 4 * 0.08 : 0.007 + 0.004 * Math.cos(t))
  }
}
