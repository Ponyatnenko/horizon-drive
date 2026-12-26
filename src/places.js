import { registerFlame } from './wildfire.js'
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
    varying vec3 p;varying vec2 coord;varying float phase;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      vec2 toEye=cameraPosition.xz-center.xz;
      vec3 side=normalize(vec3(toEye.y,0.,-toEye.x));
      p=center+side*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      coord=uv;
      phase=dot(center.xz,vec2(.73,.41));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      common +
      /*glsl*/ `
    varying vec3 p;varying vec2 coord;varying float phase;
    void main(){
      float t=clockT;
      float h=coord.y;
      float pulse=.92+.17*sin(t*4.7+phase)+.09*sin(t*11.-phase);
      // Advect the hot core and cooler envelope at different rates.
      vec2 flow=vec2(coord.x*7.+phase-h*h*1.5,h*4.-t*1.36+phase);
      float roll=fb(flow*.82+vec2(.31*t,0.));
      flow.x+=(roll-.5)*(.68+2.8*h);
      float fingers=fb(flow*vec2(3.6,.72)+roll);
      float fuel=.55*fb(flow*vec2(1.45,1.)+vec2(0.,-t*.47))+.45*fingers;
      float lateral=abs(coord.x-.49-.095*h*h+.11*(roll-.5));
      float limit=1.-smoothstep(.26,.49,abs(coord.x-.5));
      float mask=limit*smoothstep(.0,.12,h)*(1.-smoothstep(.76,1.,h));
      float temp=fuel+.34+.13*(pulse-1.)-h*.7-.49*lateral+.19*(roll-.5);
      float veil=smoothstep(.19,.52,temp)*mask;
      float amber=smoothstep(.43,.66,temp)*mask;
      float core=smoothstep(.61,.81,temp)*mask;
      vec3 c=vec3(.29,.023,.002)*veil+vec3(1.24,.19,.013)*amber+vec3(.65,.91,.33)*core;
      float d=distance(cameraPosition,p);
      gl_FragColor=vec4(c*pulse,exp(-d*.023)*smoothstep(.6,3.6,d));
    }`,
  })
  const smoke = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: fire.vertexShader,
    fragmentShader:
      common +
      /*glsl*/ `
      varying vec3 p; varying vec2 coord; varying float phase;
      void main(){
        vec2 uv=coord;
        float h=uv.y;
        float t=clockT;
        float d=distance(p,cameraPosition);
        vec2 path=vec2((uv.x-.5)*4.8-h*h*1.18,h*5.-t*.36)+phase;
        vec2 curl=vec2(fb(path),fb(path+vec2(7.1,.13*t)))-.5;
        float cloud=fb(path*1.43+curl*2.8+vec2(0.,-t*.14));
        float lateral=uv.x-.5-.12*h+.24*curl.x;
        float core=1.-smoothstep(.025+.07*h,.14+.38*h,abs(lateral));
        float mask=smoothstep(.0,.12,h)*(1.-smoothstep(.51,1.,h))*
                   (1.-smoothstep(.29,.5,abs(uv.x-.5)));
        float alpha=mask*core*smoothstep(.14,.72,cloud)*smoothstep(2.,9.,d)*exp(-.011*d);
        vec3 soot=mix(vec3(.074,.068,.085),mist*.68,sat(.85-cloud+curl.y));
        vec3 hot=vec3(1.,.32,.06)*exp(-5.3*h)*(.82+curl.x);
        gl_FragColor=vec4(radiance(soot+hot),.81*alpha);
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
    smoke: [new T.PlaneGeometry(), smoke],
    hay: [new T.CapsuleGeometry(0.5, 0.8, 4, 10), hut],
    wheel: [new T.TorusGeometry(0.435, 0.065, 5, 20), hut],
  }
}

export function burned(s, r, b, rand, side, sources) {
  for (let i = 0; i < 11; i++) {
    const station = s + rand() * 48
    const x = r.x(station) + side * (8 + rand() * 18)
    const h = 2.8 + rand() ** 2 * 8.5,
      y = r.y(station, x)
    registerFlame(sources, s, side, station, x, y, h)
    b.fire.add(x, y + h * 0.39, -station, 5 + rand() * 9, h, 1, 0xffffff)
    if (i % 3 === 0) b.smoke.add(x, y + h * 1.45, -station, 9 + h * 1.37, h * 2.66, 1, 0xffffff)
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
    // Keep the porch, projecting beams and attached bay in the house frame.
    const variant = Math.abs(Math.floor(start / 48) + Number(side < 0)) % 3
    const attach = (dx, dy, dz, w, h, d, tint, tilt = 0, roll = 0) => {
      b.box.add(
        x - side * dx * Math.cos(a) + dz * Math.sin(a),
        y + dy,
        z + side * dx * Math.sin(a) + dz * Math.cos(a),
        w,
        h,
        d,
        tint,
        a,
        tilt,
        roll * side,
      )
    }
    for (const j of [-1, 1]) {
      attach(3.49, 1.62, j * (d * 0.5 - 0.16), 0.19, 2.89, 0.24, 0x624127)
      attach(3.86, 2.89, j * (d * 0.5 + 0.18), 0.19, 0.34, 0.2, 0x573525)
    }
    attach(3.91, 2.81, 0, 0.15, 0.18, d + 0.95, 0x916036)
    if (variant === 0) {
      attach(4.16, 0.27, 0, 1.55, 0.42, 2.32, 0x6a4229)
      attach(4.99, 0.11, 0, 0.32, 0.23, 2.31, 0x95643f)
      attach(4.14, 2.41, 0, 1.97, 0.14, 2.85, 0x583720, 0, 0.2)
      attach(3.47, 1.36, 0, 0.13, 2.13, 1.16, 0x3a2717)
      for (const j of [-1, 1]) {
        attach(4.69, 1.39, j * 0.98, 0.105, 2.05, 0.105, 0xb5814b)
        attach(4.21, 1.04, j * 0.98, 1.37, 0.103, 0.14, 0xa57749)
      }
    } else if (variant === 1) {
      attach(1.3, 0.96, d * 0.5 + 1.13, 3.95, 2.84, 2.36, 0x694732)
      attach(1.26, 2.63, d * 0.5 + 1.05, 4.67, 0.19, 3.14, 0x412a1a, 0, 0.19)
      for (let j = 0; j < 7; j++)
        attach(3.31, 1.27, d * 0.5 + 0.23 + j * 0.31, 0.08, 2.26, 0.24, j % 2 ? 0x865939 : 0x986744)
    } else {
      for (let j = -2; j <= 2; j++) attach(3.65, 2.91, j * 1.73, 0.89, 0.16, 0.16, 0x693d21)
      attach(3.66, 0.57, 0, 0.46, 0.33, d + 0.35, 0x8e5a33)
    }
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
  const variant = Math.abs(Math.floor(start / (48 * 7))) % 3
  const width = coast ? 6.8 : 4.7
  solid(x, s, width * 0.49, coast ? 'rock' : 'wood')
  shadows.push([x, s, 4, width])
  const wall = coast
    ? [0xefd6ae, 0xdeb690, 0xf0ebd9][variant]
    : fire
      ? 0x45362f
      : [0x8a653b, 0x64442b, 0x784034][variant]
  if (coast) {
    // Cantilevered sea-facing terrace and, on larger lots, a set-back upper floor.
    b.box.add(x - width * 0.5 - 0.77, y + 0.21, z, 1.84, 0.19, 6.63, 0xe3cfb9)
    for (let i = -3; i <= 3; i++)
      b.box.add(x - width * 0.5 - 1.6, y + 0.79, z + i, 0.048, 1.06, 0.048, 0x403b37)
    b.box.add(x - width * 0.5 - 1.6, y + 1.31, z, 0.07, 0.066, 6.1, 0x433931)
    if (variant !== 2) {
      b.box.add(x + 0.42, y + 4.62, z + 0.56, width - 0.94, 2.84, 4.67, wall)
      b.box.add(x + 0.42, y + 6.03, z + 0.56, width - 0.19, 0.24, 5.25, 0xffffff)
      for (const dz of [-0.52, 1.56])
        b.box.add(x - width * 0.5 + 0.84, y + 4.62, z + dz, 0.18, 1.75, 1.91, 0x455463)
    }
  } else {
    const edge = x - width * 0.5
    b.box.add(edge - 0.78, y + 0.28, z, 1.75, 0.19, 6.65, 0x614633)
    for (const j of [-1, 0, 1]) {
      b.box.add(edge - 1.47, y + 1.47, z + 2.94 * j, 0.14, 2.52, 0.14, wall)
      if (r.id === 4) b.trunk.add(edge - 1.47, y - 0.28, z + 2.94 * j, 0.36, 1.13, 0.36, 0x44352a)
    }
    b.box.add(edge - 0.87, y + 2.73, z, 2.04, 0.14, 6.8, r.id === 0 ? 0xe2edfa : 0x533e2a, 0, 0, 0.15)
    if (variant !== 1) b.box.add(x + 0.62, y + 4.21, z + 1.56, 0.46, 2.09, 0.51, 0x6b4938)
  }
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
