export const clamp = (n, l = 0, h = 1) => Math.min(h, Math.max(l, n))
export const mix = (a, b, t) => a + (b - a) * t
export const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt))
export const random = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}

const { sin, cos, abs } = Math
export class Road {
  constructor(id = 0) {
    this.id = id
    this.grip = [0.58, 0.94, 0.74, 1.05][id]
    this.width = [4.3, 4.05, 3.8, 4.6][id]
    this.rough = [0.6, 0.24, 1, 0.15][id]
    this.scale = [1, 1.14, 0.91, 1.27][id]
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
    if (!m) return h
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
