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
  defect(s, o) {
    if (this.id === 0)
      return (
        clamp((abs(s) - 10) * 0.33) *
        clamp((sin(s * 0.039 + sin(s * 0.097) + o * 0.22) + 0.32 * cos(s * 0.27 - o * 0.5) - 1.02) * 3)
      )
    const k = Math.floor((s + 10) / 20)
    const phase = sin(k * 57.74 + this.id * 83.9)
    const dz = (s - k * 20 - phase * 5) / (1.03 + 0.64 * cos(k * 13))
    const dx = (o - 2.55 * sin(k * 3.54 + this.id) - 0.18 * dz) / (0.61 + 0.24 * phase)
    return clamp(1 - dz * dz - dx * dx) * (0.58 + 0.4 * sin(k * 17.13))
  }
  ice(s, o) {
    return this.id === 0
      ? clamp((abs(s) - 10) * 0.33) *
          clamp((sin(s * 0.096 + sin(0.27 * s) * 0.28) - 0.72 + 0.16 * cos(1.7 * o + s * 0.7)) * 4)
      : 0
  }
  water(s, o) {
    const pool = clamp(
      (sin(0.43 * s + 1.6 * o + 0.57 * sin(s * 0.15)) + cos(0.23 * s - 2.1 * o) - 1.12) * 1.6,
    )
    if (this.id === 4) return Math.max(pool, this.defect(s, o))
    if (this.id === 1 || this.id === 2) return this.defect(s, o) * 0.76
    return 0
  }
  contact(s, x, w) {
    const o = x - this.x(s),
      edge = abs(o) - this.width
    const loose = clamp((edge + 0.36) * 1.25)
    const ice = this.ice(s, o) * (1 - loose)
    const water = this.water(s, o)
    const depth =
      this.id === 0
        ? Math.max(this.defect(s, o) * 0.12, clamp((edge + 0.17) * 0.86) * (0.8 + 0.18 * sin(s * 0.2)))
        : loose * 0.21 + water * 0.14
    w.height = this.y(s, x)
    w.material = ['snow', 'asphalt', 'dirt', 'asphalt', 'mud'][this.id]
    if (ice > 0.5) w.material = 'ice'
    if (water > 0.3) w.material = 'water'
    if (loose > 0.3) w.material = ['powder', 'ash', 'grass', 'gravel', 'mud'][this.id]
    // Deep powder covers the ice. Adding both penalties left almost no grip.
    w.mu = this.grip * (1 - 0.5 * loose - 0.47 * ice * (1 - loose) - 0.31 * water)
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
      const drift = this.id === 0 ? 0.089 * this.defect(s, o) : 0
      const pothole = this.id === 0 ? 0 : this.defect(s, o) * (this.id === 3 ? 0.021 : 0.051)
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
