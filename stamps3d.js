// The hero, drawn with WebGL2.
// 1. The name: English and Hindi stored as distance fields, so one can melt into the other like ink.
// 2. Paper stamps you can grab and throw. Scrolling gathers them into a sheet,
//    then the camera dives into the first one. Each stamp has a real link positioned over it.
;(() => {
  const root = document.documentElement
  const stage = document.querySelector('.stage'), canvas = document.querySelector('#stamps')
  const links = [...document.querySelectorAll('.sheet a')]
  const hero = document.querySelector('.hero'), head = document.querySelector('.sheet-head'), h1 = hero.querySelector('h1')
  const gl = !matchMedia('(prefers-reduced-motion: reduce)').matches && canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) { root.classList.add('flat'); return }

  const program = (vs, fs, names) => {
    const p = gl.createProgram()
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, '#version 300 es\nprecision highp float;' + s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x) }
    gl.bindAttribLocation(p, 0, 'g'); gl.linkProgram(p)
    return { p, u: Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)])) }
  }

  const paper = program(`
    in vec2 g; uniform mat3 R; uniform vec3 P; uniform vec2 S, V; uniform float C, A, D; out vec2 uv; out vec3 N, W;
    void main(){
      vec2 d = vec2(cos(A), sin(A)); float u = dot(g, d);
      vec3 p = vec3(g * S, C * S.y * (u*u - .08));
      N = R * normalize(vec3(-2. * C * u * d * S.y / S, 1.));
      W = R * p + P; uv = vec2(g.x + .5, .5 - g.y);
      gl_Position = vec4(W.xy * 2. / V, 0., 1. - W.z / D);
    }`, `
    in vec2 uv; in vec3 N, W; uniform sampler2D T; uniform float H, O, F; uniform vec3 L; out vec4 o;
    float lum(vec2 p){ return dot(texture(T, p, -.4).rgb, vec3(.3, .55, .15)); }
    void main(){
      if (H > 0.) { o = vec4(.06, .09, .15, 1.) * textureLod(T, uv, 4.4).a * H * O; return; }
      vec4 c = texture(T, uv, -.6);
      vec3 n = normalize(N); vec2 e = vec2(1.6 / 880., 1.6 / 1080.);
      if (gl_FrontFacing) n = normalize(n + vec3(lum(uv - vec2(e.x, 0.)) - lum(uv + vec2(e.x, 0.)), lum(uv + vec2(0., e.y)) - lum(uv - vec2(0., e.y)), 0.) * .55);
      else { n = -n; c.rgb = vec3(.955, .96, .95) * c.a; }
      vec3 l = normalize(L - W), h = normalize(l + vec3(0., 0., 1.));
      float lit = .8 + .24 * max(dot(n, l), 0.), glow = 1. - smoothstep(60., 620., distance(L.xy, W.xy));
      c.rgb = c.rgb * (lit + glow * .06) + c.a * pow(max(dot(n, h), 0.), 90.) * .3 * glow;
      o = min(c, vec4(c.a));
      o = mix(o, vec4(138., 26., 48., 255.) / 255., F) * O;
    }`, ['R', 'P', 'S', 'V', 'C', 'A', 'D', 'H', 'O', 'F', 'L'])

  const ink = program(`
    in vec2 g; uniform vec4 Q; uniform vec2 V; uniform float I; out vec2 uv, q;
    void main(){ vec2 k = g + .5; uv = vec2(k.x, (k.y + I) * .5); q = vec2(k.x * 4.4, k.y * 1.5 + I * .98); vec2 p = Q.xy + k * Q.zw; gl_Position = vec4(p.x / V.x * 2. - 1., 1. - p.y / V.y * 2., 0., 1.); }`, `
    in vec2 uv, q; uniform sampler2D T; uniform vec3 B[8]; uniform float X, I, Z, E; out vec4 o;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float dec(float v){ float u = 2.*v - 1.; return clamp(12.*u / (1.001 - abs(u)), -60., 60.); }
    float melt(vec2 p, float n){
      float t = smoothstep(X - .45, X + .45, p.x + n * .7);
      for (int i = 0; i < 8; i++) t = max(t, smoothstep(B[i].z, B[i].z * .66, distance(p, B[i].xy) + n * .16));
      return t;
    }
    float plate(vec2 p, float t){ p.y = clamp(p.y, I * .5 + .002, I * .5 + .498); vec2 s = texture(T, p).rg; float f = mix(dec(s.r), dec(s.g), t) - (1. - E) * 34.; float w = max(fwidth(f) * .75, .2); return smoothstep(-w, w, f); }
    void main(){
      float n = noise(q * 5. + Z * .5) * .65 + noise(q * 13. - Z * .7) * .35 - .5;
      float t = melt(q, n), k = t * (1. - t) * 4.;
      vec2 a = uv + vec2(n, noise(q * 6. - Z) - .5) * .02 * k;
      float b = plate(a + vec2(.007, .004) * k, smoothstep(.05, .8, t)), r = plate(a - vec2(.006, .005) * k, t), y = plate(a + vec2(-.003, .009) * k, smoothstep(.2, .95, t));
      vec3 c = mix(vec3(1.), vec3(.12, .29, .87), b) * mix(vec3(1.), vec3(.9, .24, .11), r) * mix(vec3(1.), vec3(.98, .73, .1), y);
      c = mix(c * vec3(.929, .945, .957), vec3(.09, .106, .141), b * r * y);
      float m = max(b, max(r, y)); o = vec4(c * m, m);
    }`, ['Q', 'V', 'I', 'X', 'Z', 'E', 'B'])

  const N = 18, verts = [], idx = []
  for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) verts.push(x / N - 0.5, y / N - 0.5)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = y * (N + 1) + x, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b) }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const mesh = () => gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0)
  const texture = (im, stamp) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, stamp); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, stamp ? gl.BROWSER_DEFAULT_WEBGL : gl.NONE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
    if (stamp) gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, stamp ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return t
  }

  // Scattered poses: x, y in half-viewports from the centre, z in px, rotations in radians, size factor
  // Order: KinShield, Moleprint, Freelunch, OriginLock, Rakshak, HalfSecond, LabelLens, RxMunshi, Khadya Disha, MoneyWise, Apple at 50, BabelControl
  const WIDE = [
    [0.16, -0.79, 30, 0.2, 0.3, -0.1, 0.6], [0.62, 0.03, 60, 0.2, -0.3, 0.1, 0.5],
    [0.94, -0.03, 90, 0.2, -0.35, 0.14, 0.82], [-0.535, 0.69, 40, 0.22, -0.3, 0.14, 0.72], [0.93, 0.55, 20, -0.2, 0.35, -0.16, 0.8], [-0.84, -0.33, 120, 0.15, 0.3, 0.1, 0.98], [0.33, 0.7, -40, 0.3, 0.2, -0.16, 0.74],
    [-0.64, -0.2, -70, -0.25, -0.25, -0.18, 0.86], [0.09, 0.67, -80, -0.3, 0.3, 0.12, 0.7], [0.32, 0.05, 20, 0.25, -0.35, 0.12, 0.7], [-0.985, 0.4, -40, -0.2, 0.4, -0.18, 0.7], [-0.28, 0.02, -30, 0.2, 0.3, -0.14, 0.42],
  ]
  // On wide screens some stamps sit in the gaps around the letters: x, y, width in em of the name
  const ON_NAME = { 1: [3.4, 0.965, 0.31], 3: [0.85, 0.1, 0.485], 8: [2.24, 0.125, 0.46], 6: [2.79, 0.085, 0.49], 9: [2.74, 0.94, 0.46], 11: [1.42, 0.965, 0.27] }
  const TALL = [
    [0.0, 0.24, 130, 0.2, 0.25, -0.05, 1.16], [0.8, 0.86, -150, 0.2, -0.25, 0.14, 0.8], [0.34, 0.86, -150, 0.2, 0.25, -0.1, 0.8], [-0.56, 0.52, 40, 0.2, -0.3, 0.16, 1.08], [0.52, 0.6, 80, -0.2, 0.35, -0.16, 1.1], [0.68, 0.17, -30, 0.2, -0.25, 0.2, 1.0], [0.02, 0.7, -120, -0.3, -0.2, 0.05, 0.9],
    [-0.78, 0.12, -60, -0.3, 0.3, -0.24, 0.96], [0.98, 0.42, -120, 0.3, -0.5, 0.3, 0.8], [-0.24, 0.82, -170, 0.2, 0.3, -0.2, 0.8], [-0.98, 0.72, -140, -0.2, 0.5, -0.3, 0.8], [-1.6, 0.3, -140, 0, 0, 0, 0.6],
  ]
  const D = 1500
  let sharp = Math.min(devicePixelRatio || 1, 2), last = 0, slow = 0
  let W, H, cols, rowCount, cell, poses, em, left, right, top, sheetY, onName
  const size = () => {
    const d = sharp; W = canvas.clientWidth; H = canvas.clientHeight
    canvas.width = W * d; canvas.height = H * d; gl.viewport(0, 0, canvas.width, canvas.height)
    const tall = W < H * 0.9; cols = tall ? 3 : 6; poses = tall ? TALL : WIDE; onName = tall ? {} : ON_NAME
    rowCount = tall ? 4 : 2; const y = head.offsetTop + head.offsetHeight + 14
    cell = Math.min((W - 40) / cols, (H - y - 26) / rowCount / 1.25)
    sheetY = H / 2 - (y + (H - y - 12) / 2)
    em = parseFloat(getComputedStyle(h1).fontSize); left = hero.offsetLeft + h1.offsetLeft; right = left + h1.offsetWidth; top = hero.offsetTop + h1.offsetTop
  }
  size(); addEventListener('resize', size); document.fonts.ready.then(size)

  // The name
  let nameTex = null, nameAt = 0, hindi = null, hindiAt = 0
  const im = new Image()
  im.onload = () => { nameTex = texture(im, false); nameAt = performance.now() }
  im.onerror = () => root.classList.add('no-ink')
  im.src = '/assets/name.webp'
  const trail = Array.from({ length: 8 }, () => ({ x: 2, y: 1, r: 0 })), blobs = new Float32Array(24)

  // The stamps
  let p = 0
  const items = links.map((a, i) => {
    const s = { a, i, on: 0, hover: 0, tx: 0, ty: 0, tex: null, born: 0, ox: 0, oy: 0, vx: 0, vy: 0, sw: 0, grab: null, free: 0, lift: 0, angle: 0.7 + i * 0.9 }
    const img = new Image()
    img.onload = () => { s.tex = texture(img, true); s.born = performance.now() + 500 + i * 110 }
    img.src = a.dataset.src
    a.draggable = false
    const off = () => { s.hover = 0; s.tx = s.ty = 0 }
    a.addEventListener('pointerenter', () => { s.hover = 1 }); a.addEventListener('focus', () => { s.hover = 1 })
    a.addEventListener('pointerleave', off); a.addEventListener('blur', off)
    a.addEventListener('pointermove', (e) => {
      if (s.grab) { s.grab.x = e.clientX; s.grab.y = e.clientY; if (Math.hypot(e.clientX - s.grab.sx, e.clientY - s.grab.sy) > 6) s.grab.moved = true; return }
      const b = a.getBoundingClientRect(); s.tx = (e.clientX - b.left) / b.width - 0.5; s.ty = (e.clientY - b.top) / b.height - 0.5
    })
    a.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button || p > 0.05) return
      s.grab = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, ox: s.ox - e.clientX, oy: s.oy + e.clientY, moved: false }
      a.setPointerCapture(e.pointerId); root.classList.add('grabbing')
    })
    const drop = () => { if (!s.grab) return; s.thrown = s.grab.moved; s.grab = null; s.free = performance.now(); root.classList.remove('grabbing') }
    a.addEventListener('pointerup', drop); a.addEventListener('pointercancel', drop)
    a.addEventListener('click', (e) => { if (s.thrown) { e.preventDefault(); e.stopPropagation(); s.thrown = false } })
    return s
  })

  let cx = 0, cy = 0, mx = 0, my = 0, px = 0, py = 0, lx = 0, ly = 0, flutter = 0, moved = -1e9
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
    flutter = Math.min(1, flutter + Math.hypot(x - mx, y - my) * 1.5); mx = x; my = y; cx = e.clientX; cy = e.clientY; moved = performance.now()
  })

  const mix = (a, b, t) => a + (b - a) * t, clamp = (x) => Math.max(0, Math.min(1, x)), ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
  const rot = (x, y, z) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z); return [c * e, a * f + b * d * e, b * f - a * d * e, -c * f, a * e - b * d * f, b * e + a * d * f, d, -b * c, a * c] }

  const drawName = (now, t, up) => {
    const age = (now - nameAt) / 1000
    // Hindi first, then a wave turns it into English. Scrolling away turns it back.
    const want = document.documentElement.lang === 'hi' ? 1 : 0   // in Hindi mode the name stays in Hindi
    hindi = hindi === null ? want : hindi + (want - hindi) * (1 - Math.exp((hindiAt - now) / 420)); hindiAt = now
    const wave = mix(mix(-1.2, 5.6, ease(clamp((age - 1.5) / 1.9))), -1.4, hindi), X = Math.min(wave, 5.6 - step(0, 0.14, p) * 7)
    // The melt follows the pointer; on touch screens, or when idle, it wanders by itself
    const idle = now - moved > 5000, ready = age > 3.4
    const gx = idle ? 2 + Math.sin(t * 0.55) * 2.1 : (cx - left) / em, gy = idle ? 0.95 + Math.sin(t * 0.83 + 1) * 0.55 : (cy - top + up) / em
    const near = gx > -0.5 && gx < 4.6 && gy > -0.4 && gy < 2.3
    trail.forEach((b, i) => {
      const to = i ? trail[i - 1] : { x: gx, y: gy }, k = i ? 0.3 : 0.24
      b.x += (to.x - b.x) * k; b.y += (to.y - b.y) * k
      b.r += ((ready && near ? (1.02 - i * 0.085) * (idle ? 0.85 : 1) : 0.001) - b.r) * 0.07
      blobs.set([b.x, b.y, b.r], i * 3)
    })
    gl.useProgram(ink.p); gl.bindTexture(gl.TEXTURE_2D, nameTex)
    gl.uniform2f(ink.u.V, W, H); gl.uniform1f(ink.u.X, X); gl.uniform1f(ink.u.Z, t); gl.uniform1f(ink.u.E, 1 - Math.pow(1 - clamp(age / 1.3), 3)); gl.uniform3fv(ink.u.B, blobs)
    for (let i = 0; i < 2; i++) {
      gl.uniform1f(ink.u.I, i)
      gl.uniform4f(ink.u.Q, i ? right - 4.33 * em : left - 0.1 * em, top + (i * 0.98 - 0.26) * em - up, 4.4 * em, 1.5 * em)
      mesh()
    }
  }

  const frame = (now) => {
    requestAnimationFrame(frame)
    const box = stage.getBoundingClientRect()
    if (box.bottom < 0) { last = 0; return }
    // On a slow GPU, draw fewer pixels instead of dropping frames
    if (last && now - last < 250) { slow += now - last > 21 ? 1 : -0.6; if (slow < 0) slow = 0; if (slow > 28 && sharp > 0.8) { sharp = Math.max(0.8, sharp * 0.8); slow = 0; size() } }
    last = now
    p = clamp(-box.top / (box.height - H))
    const t = now / 1000, up = p * H * 2.7
    hero.style.transform = `translateY(${-up}px)`; hero.style.visibility = p > 0.42 ? 'hidden' : ''
    const dive = clamp((p - 0.68) / 0.29), zoom = Math.exp(Math.log(17) * dive * dive * (2 - dive)), pan = step(0, 0.75, dive)
    const h = clamp((p - 0.44) / 0.1) * clamp(1 - dive * 6); head.style.opacity = h; head.style.transform = `translateY(${(1 - h) * 24}px)`
    px += (mx - px) * 0.05; py += (my - py) * 0.05; flutter *= 0.96
    lx += (cx - W / 2 - lx) * 0.12; ly += (H / 2 - cy - ly) * 0.12
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    if (nameTex && p < 0.42) drawName(now, t, up)

    const col = (i) => ((i % cols) - (cols - 1) / 2) * cell, row = (i) => sheetY + ((rowCount - 1) / 2 - Math.floor(i / cols)) * cell * 1.25
    const ax = col(0), ay = row(0) - cell * 0.295   // the plain spot the camera dives into
    for (const s of items) {
      const [x, y, z, rx, ry, rz, k] = poses[s.i], q = ease(clamp((p - 0.06 - s.i * 0.017) / 0.34)), arc = Math.sin(q * Math.PI), w = 1 - q
      const b = s.tex ? clamp((now - s.born) / 1500) : 0, f = 1 - Math.pow(1 - b, 4)
      s.on += (s.hover - s.on) * 0.14; s.lift += ((s.grab ? 1 : 0) - s.lift) * 0.16
      // grab, throw, glide, drift home
      if (s.grab) { s.vx = (s.grab.x + s.grab.ox - s.ox) * 0.2; s.vy = (s.grab.oy - s.grab.y - s.oy) * 0.2 }
      else { s.vx *= 0.955; s.vy *= 0.955; if (now - s.free > 1600) { s.vx -= s.ox * 0.0016; s.vy -= s.oy * 0.0016 } }
      s.ox += s.vx; s.oy += s.vy
      const speed = Math.min(60, Math.hypot(s.vx, s.vy))
      s.sw += (-s.vx * 0.016 - s.sw) * 0.12
      if (speed > 2) s.angle += Math.atan2(Math.sin(Math.atan2(s.vy, s.vx) - s.angle), Math.cos(Math.atan2(s.vy, s.vx) - s.angle)) * 0.1

      const n = onName[s.i], base = Math.min(W * (cols === 3 ? 0.34 : 0.152), H * (cols === 3 ? 0.162 : 0.27)), sw = mix(n ? n[2] * em : base * k, cell, q)
      let X = mix((n ? left + n[0] * em - W / 2 : x * W / 2) - px * (60 + z * 0.35) + Math.sin(t * 0.5 + s.i * 2) * 9 + s.ox, col(s.i), q)
      let Y = mix((n ? H / 2 - top - n[1] * em : y * H / 2) + py * (60 + z * 0.35) + Math.cos(t * 0.6 + s.i) * 11 + s.oy, row(s.i), q) + (1 - f) * H * 0.9
      if (!s.grab && w > 0.9) { if (Math.abs(X) > W / 2 && X * s.vx > 0) s.vx *= -0.7; if (Math.abs(Y) > H / 2 && Y * s.vy > 0) s.vy *= -0.7 }
      s.z = mix(z, 0, q) + arc * 190 + (s.on * 70 + s.lift * 90) * (1 - dive) + (1 - f) * 500
      s.rx = rx * w + Math.sin(t * 0.7 + s.i) * 0.07 * w + arc * 0.5 + (1 - f) * 1.5 - s.ty * 0.5 * s.on * (1 - dive) + s.vy * 0.012
      s.ry = ry * w + Math.cos(t * 0.6 + s.i * 1.7) * 0.09 * w - arc * 0.45 + (1 - f) * 2.4 + s.tx * 0.6 * s.on * (1 - dive) + s.vx * 0.012
      s.rz = rz * w + (1 - f) * 0.8 + s.sw
      s.c = (0.2 + 0.09 * Math.sin(t * 1.1 + s.i * 1.3) + flutter * 0.2) * (w * 0.9 + arc * 0.7) + s.on * 0.08 + speed * 0.011
      s.o = Math.min(1, b * 6)
      s.x = (X - ax) * zoom + ax * (1 - pan); s.y = (Y - ay) * zoom + ay * (1 - pan); s.w = sw * zoom
      const m = 1 / (1 - s.z / D), lw = s.w * m
      s.a.style.cssText = `visibility:${dive > 0.04 ? 'hidden' : 'visible'};width:${lw}px;height:${lw * 1.25}px;z-index:${Math.round(s.z) + 500};transform:translate(${W / 2 + s.x * m - lw / 2}px,${H / 2 - s.y * m - lw * 0.625}px) rotate(${-s.rz}rad)`
    }
    const u = paper.u
    gl.useProgram(paper.p); gl.uniform2f(u.V, W, H); gl.uniform1f(u.D, D); gl.uniform3f(u.L, lx, ly, 900)
    for (const s of [...items].sort((a, b) => a.z - b.z || b.i - a.i)) {
      if (!s.tex) continue
      gl.bindTexture(gl.TEXTURE_2D, s.tex)
      gl.uniformMatrix3fv(u.R, false, rot(s.rx, s.ry, s.rz)); gl.uniform2f(u.S, s.w * 1.1, s.w * 1.35)
      gl.uniform1f(u.C, s.c); gl.uniform1f(u.A, s.angle); gl.uniform1f(u.O, s.o); gl.uniform1f(u.F, s.i ? 0 : step(3.2, 8, zoom))
      const lift = (8 + Math.max(0, s.z + 160) * 0.075) * Math.sqrt(zoom)
      gl.uniform1f(u.H, 0.3); gl.uniform3f(u.P, s.x + lift * 0.45, s.y - lift, s.z); mesh()
      gl.uniform1f(u.H, 0); gl.uniform3f(u.P, s.x, s.y, s.z); mesh()
    }
  }
  requestAnimationFrame(frame)
})()
