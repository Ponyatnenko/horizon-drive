import { artwork } from './art.js'
import * as T from 'three'
import { common } from './light.js'
export function scenery(u) {
  const houseTex = new T.TextureLoader().load(artwork('house'))
  houseTex.anisotropy = 4
  const fire = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    forceSinglePass: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: `
    varying vec3 p;varying vec2 coord;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      common +
      /*glsl*/ `
    varying vec3 p;varying vec2 coord;
    void main(){
      float t=clockT;
      float h=coord.y;
      float lateral=coord.x*9.+p.z*.11;
      vec2 adv=vec2(lateral-h*.86,p.y*.82-t*1.76);
      float plume=fb(adv*.73);
      adv.x+=1.3*(plume-.5)+h*1.35;
      float fuel=.6*fb(adv*vec2(2.6,.89))+.26*fb(adv*5.1)+.14*plume;
      float mask=(1.-smoothstep(.16,.5,abs(coord.x-.5)))*smoothstep(.0,.13,h+(plume-.5)*.11);
      float heat=smoothstep(.16,.74,fuel+.19-h*.75)*mask;
      vec3 c=vec3(1.13,.16,.012)*smoothstep(.05,.52,heat)
        +vec3(.6,.56,.11)*smoothstep(.47,.89,heat)+vec3(.1,.28,.46)*smoothstep(.86,1.,heat);
      c+=vec3(.36,.044,.006)*plume*mask*(1.-h);
      gl_FragColor=vec4(radiance(c)*vec3(1.,1.34,1.15),exp(-distance(cameraPosition,p)*.021));
    }`,
  })
  const hut = new T.ShaderMaterial({
    uniforms: { ...u, atlas: { value: houseTex } },
    vertexShader: `
    varying vec3 p,N,base;varying vec2 st;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      N=normalize(mat3(instanceMatrix)*normal);
      st=uv;base=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      common +
      /*glsl*/ `
    uniform sampler2D atlas;varying vec3 p,N,base;varying vec2 st;
    void main(){
      float row=base.r>.9?3.:base.g>.8?2.:abs(N.x)>.65?0.:1.;
      vec3 tex=texture2D(atlas,vec2(.01+.98*st.x,.751-.25*row+.247*st.y)).rgb;
      if(base.b>.9){
        float straw=n(vec2(st.x*312.,st.y*24.))*.38+fb(st*vec2(67.,11.))*.93;
        tex=mix(vec3(.34,.18,.05),vec3(.99,.78,.36),straw);
      }
      vec3 c=tex*(ambient*(.84+.32*N.y)+sunlight*.43*max(dot(N,sun),0.)+illuminate(p));
      if(tod!=0. && base.b<.5 && row<1.5 && tex.b>tex.r*1.24)c+=vec3(1.,.62,.22)*(.46+tex.b);
      gl_FragColor=vec4(haze(c,p),1.);
    }`,
  })
  return {
    hut: [new T.BoxGeometry(), hut],
    fire: [new T.PlaneGeometry(), fire],
    hay: [new T.CapsuleGeometry(0.5, 0.8, 4, 10), hut],
    wheel: [new T.TorusGeometry(0.435, 0.065, 5, 20), hut],
  }
}

export function burned(s, r, b, rand, side) {
  for (let i = 0; i < 11; i++) {
    const station = s + rand() * 48
    const x = r.x(station) + side * (8 + rand() * 18)
    const h = 2.8 + rand() ** 2 * 8.5,
      y = r.y(station, x)
    b.fire.add(x, y + h * 0.39, -station, 5 + rand() * 9, h, 1, 0xffffff)
    b.glow.add(x, y + h * 0.36, -station, 16, 11, 1, 0xb22703)
  }
}
function fence(x, y, z, side, b, rand) {
  for (let i = -5; i <= 5; i++) {
    const d = i * 1.6
    b.box.add(
      x,
      y + 0.34,
      z + d,
      0.145,
      1.48,
      0.142,
      0x684329,
      0,
      0.24 * (rand() - 0.5),
      0.2 * (rand() - 0.5),
    )
    if (i === 5 || i === 0) continue
    for (const dy of [0.34, 0.74])
      b.box.add(x - side * 0.05, y + dy, z + d + 0.8, 0.104, 0.116, 1.71, 0x966d42, 0, 0.1 * (rand() - 0.5))
  }
}
function well(x, y, z, b) {
  for (let i = 0; i < 5; i++) b.box.add(x, y + i * 0.18, z, 1.32, 0.16, 1.32, 0x6e4623)
  for (const a of [-1, 1]) {
    b.box.add(x, y + 1.24, z + a * 0.54, 0.117, 2.4, 0.117, 0x704b2b)
    b.hut.add(x + a * 0.42, y + 2.17, z, 1.02, 0.08, 1.62, 0xff0000, 0, 0, -a * 0.51)
  }
  b.box.add(x, y + 1.52, z, 0.23, 0.22, 1.58, 0xb18a5c)
  b.box.add(x, y + 1.14, z, 0.03, 0.77, 0.03, 0x251408)
}
function cart(x, y, z, b) {
  b.box.add(x, y + 0.58, z, 1.38, 0.22, 2.5, 0x875332)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      b.box.add(x + side * (0.66 + i * 0.05), y + 0.77 + i * 0.16, z, 0.09, 0.13, 2.41, 0xa36f42)
    b.box.add(x + 0.38 * side, y + 0.43, z + 2, 0.083, 0.086, 2.35, 0x805034, 0.28)
    for (const d of [-0.85, 0.85]) {
      b.wheel.add(x + side * 0.85, y + 0.43, z + d, 1, 1, 1, 0x00ff00, 1.57)
      for (let j = 0; j < 5; j++)
        b.box.add(x + side * 0.85, y + 0.43, z + d, 0.063, 0.87, 0.04, 0x795742, 0, j * 0.63)
    }
  }
}

export function village(start, r, b, rand, side, shadows, solid) {
  const place = (d, s) => {
    const x = r.x(s) + d * side
    return [x, r.y(s, x), -s]
  }
  const index = Math.abs(start / 48 + (side === 1 ? 0 : 3)) % 6
  if (index < 3) {
    const s = start + 19 + rand() * 6
    const [x, y, z] = place(13, s)
    const a = -Math.atan(r.slope(s)),
      w = 6.9,
      d = 7.2 + index * 0.85
    solid(x, s, 3.65, 'wood')
    const [lx, ly, lz] = place(6.35, s + 4)
    b.trunk.add(lx, ly + 1.16, lz, 0.14, 2.47, 0.14, 0x594228)
    b.box.add(lx, ly + 2.4, lz, 0.23, 0.41, 0.23, 0xffbe69)
    b.glow.add(lx, ly + 2.4, lz, 5, 5, 1, 0xffa755)
    for (let j = -6; j <= 6; j++) solid(r.x(s + j) + side * 6.6, s + j, 0.1, 'wood')
    b.hut.add(x, y + 1.32, z, w, 3.35, d, 0x000000, a)
    b.hut.add(x, y - 0.04, z, w + 0.14, 0.77, d + 0.14, 0x00ff00, a)
    for (let i = 0; i < 11; i++) b.hut.add(x, y + 3 + i * 0.2, z, w * (1 - i / 11), 0.227, d, 0x00ff00, a)
    for (const dir of [-1, 1]) {
      b.hut.add(
        x + dir * 1.91 * Math.cos(a),
        y + 3.99,
        z - dir * 1.91 * Math.sin(a),
        4.67,
        0.192,
        d + 0.94,
        0xff0000,
        a,
        0,
        -dir * 0.555,
      )
    }
    b.box.add(x + 1.2, y + 5.1, z + 0.8, 0.66, 1.76, 0.66, 0x886553)
    b.box.add(x + 1.2, y + 6, z + 0.8, 0.76, 0.16, 0.76, 0x593e32)
    shadows.push([x, s, 6, 9])
    const [fx, fy, fz] = place(6.6, s)
    // Keep the fence on the verge of a bending road.
    const temp = {
      box: {
        add: (X, Y, Z, ...rest) =>
          b.box.add(X + r.x(-Z) - r.x(s), Y + r.height(-Z) - r.height(s), Z, ...rest),
      },
    }
    fence(fx, fy, fz, side, temp, rand)
    well(...place(8.7, s - 7.5), b)
    cart(...place(7.7, s + 10), b)
  }
  for (let j = 0; j < 4; j++) {
    const s = start + rand() * 48
    const [x, y, z] = place(20 + rand() * 16, s)
    b.hay.add(x, y + 0.74, z, 3.55, 1.87, 3.4, 0x0000ff)
    b.box.add(x, y + 2.33, z, 0.081, 1.33, 0.081, 0x574327)
    shadows.push([x, s, 3, 4])
  }
}

export function coastal(start, r, b) {
  const side = (s) => new T.Vector3(r.x(s) - r.width - 0.31, r.height(s) - r.bank(s) * r.width + 0.67, -s)
  for (let s = start; s < start + 48; s += 3) {
    const a = side(s),
      z = side(s + 3),
      d = z.clone().sub(a)
    b.box.add(a.x, a.y - 0.32, a.z, 0.116, 0.92, 0.116, 0x7d7777)
    for (const y of [0.0, 0.13]) {
      b.box.add(
        a.x + d.x * 0.5,
        a.y + d.y * 0.5 + y,
        a.z - 1.5,
        0.093,
        0.13,
        d.length() + 0.045,
        0xaaa49c,
        -Math.atan(d.x / 3),
        Math.atan(d.y / 3),
      )
    }
  }
}

// Small roadside buildings share the existing batches and collision index.
export function roadside(start, r, b, solid, shadows) {
  const s = start + 24,
    x = r.x(s) + r.width + 6,
    y = r.y(s, x),
    z = -s
  const coast = r.id === 3,
    fire = r.id === 1
  const width = coast ? 6.8 : 4.7
  solid(x, s, width * 0.49, coast ? 'rock' : 'wood')
  shadows.push([x, s, 4, width])
  const wall = coast ? 0xefd6ae : fire ? 0x45362f : 0x8a653b
  b.box.add(x, y + 0.83, z, width, 4.6, 6.2, wall)
  b.box.add(x, y + 3.18, z, width + 1, 0.29, 7, coast ? 0xede5db : 0x443529)
  if (!coast)
    for (const side of [-1, 1]) {
      b.box.add(x + side * 1.35, y + 3.79, z, 3.14, 0.16, 7.2, fire ? 0x242022 : 0x625546, 0, 0, -side * 0.42)
      if (r.id === 0) b.box.add(x + side * 1.35, y + 3.95, z, 3.22, 0.16, 7.3, 0xe1eaf5, 0, 0, -side * 0.42)
    }
  for (let j = -1; j <= 1; j++) {
    b.box.add(x - width / 2 - 0.05, y + 1.85, z + j * 1.82, 0.13, 1.27, 1.54, 0x251f1a)
    b.box.add(x - width / 2 - 0.13, y + 1.85, z + j * 1.82, 0.05, 1.09, 1.35, fire ? 0x151317 : 0xffc477)
    b.box.add(x - width / 2 - 0.18, y + 1.85, z + j * 1.82, 0.09, 1.14, 0.07, 0x32241e)
  }
}
