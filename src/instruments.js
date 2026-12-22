import * as T from 'three'
import { random } from './road.js'
export function texture(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
export function trim(wood = false) {
  return texture(512, 256, (c, w, h) => {
    const rand = random(8559)
    const { sin } = Math
    const data = c.createImageData(w, h)
    for (let i = 0; i < w * h; i++) {
      const x = i % w,
        y = (i / w) | 0
      const line = y + 5 * sin(x * 0.023 + y * 0.07) + 3 * sin(x * 0.02) + 4 * sin(0.034 * y)
      const v = wood
        ? 75 + 8 * sin(line) + 11 * sin(line * 0.58) + 17 * sin(line * 0.124) + rand() * 13
        : 22 + rand() ** 3 * 16
      data.data.set(wood ? [v * 1.35, v * 0.69, v * 0.32, 255] : [v, v * 1.03, v * 1.11, 255], i * 4)
    }
    c.putImageData(data, 0, 0)
    if (wood) {
      const gr = c.createLinearGradient(0, 0, 0, h)
      gr.addColorStop(0, '#0009')
      gr.addColorStop(0.2, '#fff2')
      gr.addColorStop(0.63, '#0001')
      gr.addColorStop(1, '#000a')
      c.fillStyle = gr
      c.fillRect(0, 0, w, h)
    }
  })
}
export function gauge(type) {
  return texture(512, 512, (c, w, h) => {
    c.translate(256, 256)
    const circle = (r, fill) => {
      c.fillStyle = fill
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.fill()
    }
    const label = (txt, x, y, size, color = '#ffedcd') => {
      c.font = '500 ' + size + 'px Arial'
      c.fillStyle = color
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(txt, x, y)
    }
    circle(255, '#3b3d42')
    circle(248, '#080909')
    const g = c.createLinearGradient(0, -242, 0, 242)
    g.addColorStop(0, '#0c0b0a')
    g.addColorStop(0.52, '#242325')
    g.addColorStop(1, '#141315')
    circle(238, g)
    if (type < 2) {
      const count = type ? 35 : 48
      for (let i = 0; i <= count; i++) {
        const a = -2.29 + (4.58 * i) / count,
          big = i % (type ? 5 : 4) === 0
        c.save()
        c.rotate(a)
        c.fillStyle = type && i >= 30 ? '#ee4f2c' : '#f9eed3'
        c.fillRect(-2, -220, big ? 6 : 3, big ? 25 : 13)
        c.restore()
        if (big) label(type ? i / 5 : i * 5, Math.sin(a) * 163, -Math.cos(a) * 163, 31)
      }
      label(type ? '1/min × 1000' : 'km/h', 0, 62, 20)
      if (!type) {
        for (let i = 0; i < 6; i++) {
          c.fillStyle = '#070808'
          c.fillRect(-74 + i * 25, -88, 23, 36)
          label('128904'[i], -63 + i * 25, -69, 25)
        }
        label('0 0 0 0', 0, 122, 22)
      } else {
        c.save()
        c.translate(0, 125)
        circle(62, '#55504b')
        circle(58, '#100e0e')
        for (let j = 0; j < 12; j++) {
          c.rotate(Math.PI / 6)
          c.fillStyle = '#ceb99c'
          c.fillRect(-2, -55, 4, 8)
        }
        c.fillStyle = '#ffae4e'
        c.fillRect(-2, -36, 4, 36)
        c.rotate(-1.3)
        c.fillRect(-3, -29, 6, 29)
        c.restore()
      }
    } else {
      for (let j = 0; j < 3; j++) {
        const a = j * 2.094
        c.save()
        c.rotate(a)
        c.translate(0, -80)
        for (let i = -5; i <= 5; i++) {
          c.save()
          c.rotate(i * 0.18)
          c.fillStyle = '#ffedce'
          c.fillRect(-2, -129, i % 5 ? 3 : 6, i % 5 ? 9 : 22)
          c.restore()
        }
        c.rotate([0.48, 0.78, -0.15][j])
        c.fillStyle = '#ff9d26'
        c.fillRect(-3, -118, 6, 122)
        circle(15, '#0c0c0d')
        c.restore()
      }
      label('E    1/2    F', 0, -161, 22)
      label('°C', -81, 14, 24)
      label('OIL', 91, 13, 22)
    }
  })
}
