export const clamp = (n, l = 0, h = 1) => Math.min(h, Math.max(l, n))
export const mix = (a, b, t) => a + (b - a) * t
export const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt))
export const random = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}

const { sin, cos, abs } = Math
export const biomes = [
  // grip, half width, roughness, bend scale, particles, tree count, base height, range, crown, fog, sunset
  [0.63, 4.3, 0.6, 1, 4500, 44, 9, 16, 0.39, 0.0085, -0.04],
  [0.94, 4.05, 0.24, 1.14, 3900, 36, 8, 13, 0.19, 0.016, -0.48],
  [0.74, 3.8, 1, 0.91, 330, 21, 7, 10, 0.49, 0.0056, -0.37],
  [1.05, 4.6, 0.15, 1.27, 90, 7, 10, 9, 0.35, 0.004, -0.63],
  [0.68, 3.65, 1.1, 0.84, 3400, 48, 8, 15, 0.68, 0.011, 0.25],
].map(([grip, width, rough, scale, particles, count, height, range, crown, fog, sunset]) => ({
  grip,
  width,
  rough,
  scale,
  particles,
  count,
  height,
  range,
  crown,
  fog,
  sunset,
}))

export class Road {
  constructor(id = 0) {
    this.id = id
    this.profile = biomes[id]
    const { grip, width, rough, scale } = this.profile
    Object.assign(this, { grip, width, rough, scale })
    this.obstacles = new Map()
  }
  water(s, o) {
    return this.id === 4 ? clamp((sin(0.43 * s + 1.6 * o) + cos(0.23 * s - 2.1 * o) - 1.12) * 1.6) : 0
  }
  contact(s, x, w) {
    const o = x - this.x(s),
      edge = abs(o) - this.width
    const loose = clamp((edge + 0.36) * 1.25)
    const ice = this.id === 0 ? clamp((sin(s * 0.096) - 0.72) * 4) * (1 - loose) : 0
    const water = this.water(s, o)
    const depth =
      this.id === 0 ? clamp((edge + 0.17) * 0.86) * (0.8 + 0.18 * sin(s * 0.2)) : loose * 0.21 + water * 0.14
    w.height = this.y(s, x)
    w.material = ['snow', 'asphalt', 'dirt', 'asphalt', 'mud'][this.id]
    if (ice > 0.5) w.material = 'ice'
    if (water > 0.3) w.material = 'water'
    if (loose > 0.3) w.material = ['powder', 'ash', 'grass', 'gravel', 'mud'][this.id]
    w.mu = this.grip * (1 - 0.5 * loose - 0.47 * ice - 0.31 * water)
    Object.assign(w, { depth, water, loose, x, s })
  }
  x(s) {
    const t = s / this.scale
    return (
      this.scale *
      (20 * cos(t * 0.019) +
        6.5 * cos(t * 0.036 + this.id) +
        32 * sin(t * 0.008 + this.id) +
        2.4 * sin(t * 0.053))
    )
  }
  slope(s) {
    return (this.x(s + 0.2) - this.x(s - 0.2)) * 2.5
  }
  height(s) {
    return 3.2 * cos(s * 0.014 + this.id) + 0.72 * sin(s * 0.037) + 1.2 * cos(s * 0.023)
  }
  grade(s) {
    return (this.height(s + 0.2) - this.height(s - 0.2)) * 2.5
  }
  bank(s) {
    return 0.022 * sin(s * 0.033 + this.id)
  }
  y(s, x) {
    const o = x - this.x(s),
      d = abs(o),
      m = Math.max(0, d - this.width)
    let h = this.height(s) + this.bank(s) * clamp(o, -6, 6)
    if (!m) {
      const rut = abs(abs(abs(o + 0.12 * sin(s * 0.19)) - this.width * 0.47) - 0.78)
      const groove =
        Math.exp(-rut * rut * 18) * (this.id === 0 ? 0.023 : this.id === 2 || this.id === 4 ? 0.043 : 0)
      const drift = this.id === 0 ? 0.072 * clamp(10 * (sin(s * 0.039) - 0.9)) : 0
      const pothole =
        this.id === 1 || this.id === 3 ? 0.046 * clamp((sin(0.27 * s + o) + cos(1.7 * o) - 1.74) * 4) : 0
      return (
        h +
        clamp((this.width - d) * 2) *
          (this.rough * 0.009 * (sin(1.7 * s + o) + sin(0.78 * s - o)) -
            0.052 * this.water(s, o) -
            groove +
            drift -
            pothole)
      )
    }
    if (this.id === 3 && o < 0) return h - Math.max(0, m - 1) * 1.5
    const noise =
      sin(s * 0.46 + d) * 0.13 + sin(0.11 * s - d * 0.63) * 0.28 + sin(0.026 * s + d * 0.31) * 0.46
    const wall = this.id === 3 ? 0.6 : this.id === 2 ? 0.012 : 0.13
    const bank = this.id === 0 ? 0.68 + 0.21 * sin(0.2 * s) : 0.06
    return (
      h +
      clamp(m * 0.9) * (noise * (this.id === 2 ? 0.34 : 1) + bank) +
      Math.max(0, m - 3) * wall * (1 + sin(s * 0.05 + o * 0.1) * 0.44)
    )
  }
}
