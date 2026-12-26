import * as T from 'three'
import { artwork } from './art.js'

const loader = new T.TextureLoader()
export function tile(name, color = false) {
  const map = loader.load(artwork(name))
  map.colorSpace = color ? T.SRGBColorSpace : T.NoColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 8
  return map
}
function triplet(name) {
  return [tile(name + '-Diffuse', true), tile(name + '-nor_gl'), tile(name + '-arm')]
}
export class RoadMaps {
  constructor(u) {
    this.u = u
    for (const key of ['albedoTex', 'normalTex', 'armTex', 'vergeColor', 'vergeNormal', 'vergeArm'])
      u[key] = { value: null }
    u.ready = { value: 0 }
    this.maps = []
  }
  use(id) {
    if (id === this.id) return
    this.id = id
    this.u.ready.value = 0
    for (const map of new Set(this.maps)) map.dispose()
    const name = ['snow_floor', 'asphalt_02', 'forest_floor', 'clean_asphalt', 'brown_mud_03'][id]
    const road = triplet(name)
    const verge = id === 0 ? triplet('snow_02') : road
    this.maps = [...road, ...verge]
    ;['albedoTex', 'normalTex', 'armTex', 'vergeColor', 'vergeNormal', 'vergeArm'].forEach(
      (key, i) => (this.u[key].value = this.maps[i]),
    )
  }
  update(dt) {
    if (this.maps.every((m) => m.image?.width)) this.u.ready.value = Math.min(1, this.u.ready.value + dt * 4)
  }
}
