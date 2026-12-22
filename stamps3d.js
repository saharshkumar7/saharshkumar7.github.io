// The hero: eight paper stamps in WebGL2. They drift around the name, then settle into one
// perforated sheet as you scroll. Each stamp has a real link positioned over it.
;(() => {
  const root = document.documentElement
  const stage = document.querySelector('.stage'), canvas = document.querySelector('#stamps')
  const links = [...document.querySelectorAll('.sheet a')]
  const hero = document.querySelector('.hero'), head = document.querySelector('.sheet-head')
  const gl = !matchMedia('(prefers-reduced-motion: reduce)').matches && canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) { root.classList.add('flat'); return }

  const VS = `#version 300 es
  in vec2 g; uniform mat3 R; uniform vec3 P; uniform vec2 S, V; uniform float C, A, D; out vec2 uv; out float L;
  void main(){
    vec2 d = vec2(cos(A), sin(A)); float u = dot(g, d);
    vec3 p = vec3(g * S, C * S.y * (u*u - .08));
    vec3 n = normalize(vec3(-2. * C * u * d * S.y / S, 1.));
    p = R * p + P; n = R * n;
    L = dot(n, normalize(vec3(-.35, .55, .75)));
    uv = vec2(g.x + .5, .5 - g.y);
    gl_Position = vec4(p.xy * 2. / V, 0., 1. - p.z / D);
  }`
  const FS = `#version 300 es
  precision highp float; in vec2 uv; in float L; uniform sampler2D T; uniform float H, O; out vec4 o;
  void main(){
    if (H > 0.) { o = vec4(.06, .09, .15, 1.) * textureLod(T, uv, 4.4).a * H * O; return; }
    vec4 c = texture(T, uv, -.6);
    if (!gl_FrontFacing) c.rgb = vec3(.955, .96, .95) * c.a;
    c.rgb *= clamp(.63 + .49 * abs(L), .7, 1.08);
    o = min(c, vec4(c.a)) * O;
  }`
  const shader = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x }
  const pr = gl.createProgram()
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr)
  const U = Object.fromEntries(['R', 'P', 'S', 'V', 'C', 'A', 'D', 'H', 'O'].map((n) => [n, gl.getUniformLocation(pr, n)]))
  const N = 16, verts = [], idx = []
  for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) verts.push(x / N - 0.5, y / N - 0.5)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = y * (N + 1) + x, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b) }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(pr, 'g'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)

  // Scattered poses: x, y in half-viewports from the centre, z in px, rotations in radians, size factor
  const WIDE = [
    [-0.535, 0.69, 40, 0.22, -0.3, 0.14, 0.72], [0.92, 0.53, 60, -0.2, 0.35, -0.16, 0.84], [-0.84, -0.33, 120, 0.15, 0.3, 0.1, 0.98], [0.33, 0.7, -40, 0.3, 0.2, -0.16, 0.74],
    [-0.64, -0.2, -70, -0.25, -0.25, -0.18, 0.86], [0.09, 0.67, -80, -0.3, 0.3, 0.12, 0.7], [0.32, 0.05, 20, 0.25, -0.35, 0.12, 0.7], [-0.985, 0.4, -40, -0.2, 0.4, -0.18, 0.7],
  ]
  // On wide screens four stamps sit in the gaps above the letters: x, y, width in em of the name
  const ON_NAME = { 0: [0.85, 0.1, 0.485], 5: [2.24, 0.125, 0.46], 3: [2.79, 0.085, 0.49], 6: [2.74, 0.94, 0.46] }
  const TALL = [
    [-0.55, 0.52, 40, 0.2, -0.3, 0.16, 1.12], [0.50, 0.60, 80, -0.2, 0.35, -0.16, 1.16], [-0.02, 0.24, 130, 0.2, 0.25, -0.05, 1.16], [0.74, 0.18, -60, 0.3, -0.2, 0.24, 0.96],
    [-0.80, 0.10, -60, -0.3, 0.3, -0.24, 0.96], [0.02, 0.70, -120, -0.3, -0.2, 0.05, 0.9], [0.95, 0.42, -120, 0.3, -0.5, 0.3, 0.8], [-0.98, 0.72, -140, -0.2, 0.5, -0.3, 0.8],
  ]
  let W, H, cols, cell, poses, D = 1500
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight
    canvas.width = W * d; canvas.height = H * d; gl.viewport(0, 0, canvas.width, canvas.height)
    const tall = W < H * 0.9; cols = tall ? 2 : 4; poses = tall ? TALL : WIDE
    const rows = 8 / cols, top = head.offsetTop + head.offsetHeight + 14
    // cell = width of one stamp including half its perforations; stamps are 4:5
    cell = Math.min((W - 40) / cols, (H - top - 26) / rows / 1.25)
    const h1 = hero.querySelector('h1'), em = parseFloat(getComputedStyle(h1).fontSize)
    size.at = (i) => { const n = !tall && ON_NAME[i]; return n && [hero.offsetLeft + n[0] * em - W / 2, H / 2 - (hero.offsetTop + h1.offsetTop + n[1] * em), n[2] * em] }
    size.cy = H / 2 - (top + (H - top - 12) / 2)
  }
  size(); addEventListener('resize', size); document.fonts.ready.then(size)

  const items = links.map((a, i) => {
    const s = { a, i, on: 0, hover: 0, tx: 0, ty: 0, tex: null, born: 0 }
    const im = new Image()
    im.onload = () => {
      s.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, s.tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      s.born = performance.now() + 250 + i * 110
    }
    im.src = a.dataset.src
    a.addEventListener('pointerenter', () => { s.hover = 1 }); a.addEventListener('focus', () => { s.hover = 1 })
    const off = () => { s.hover = 0; s.tx = s.ty = 0 }
    a.addEventListener('pointerleave', off); a.addEventListener('blur', off)
    a.addEventListener('pointermove', (e) => { const b = a.getBoundingClientRect(); s.tx = (e.clientX - b.left) / b.width - 0.5; s.ty = (e.clientY - b.top) / b.height - 0.5 })
    return s
  })
  let mx = 0, my = 0, px = 0, py = 0, flutter = 0
  addEventListener('pointermove', (e) => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; flutter = Math.min(1, flutter + Math.hypot(x - mx, y - my) * 1.5); mx = x; my = y })

  const mix = (a, b, t) => a + (b - a) * t, clamp = (x) => Math.max(0, Math.min(1, x)), ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const rot = (x, y, z) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z); return [c * e, a * f + b * d * e, b * f - a * d * e, -c * f, a * e - b * d * f, b * e + a * d * f, d, -b * c, a * c] }

  const frame = (now) => {
    requestAnimationFrame(frame)
    const box = stage.getBoundingClientRect()
    if (box.bottom < 0) return
    const p = clamp(-box.top / (box.height - H)), t = now / 1000
    hero.style.transform = `translateY(${-p * H * 1.9}px)`; hero.style.visibility = p > 0.62 ? 'hidden' : ''
    const h = clamp((p - 0.62) / 0.16); head.style.opacity = h; head.style.transform = `translateY(${(1 - h) * 24}px)`
    px += (mx - px) * 0.05; py += (my - py) * 0.05; flutter *= 0.96
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(U.V, W, H); gl.uniform1f(U.D, D)
    for (const s of items) {
      const [x, y, z, rx, ry, rz, k] = poses[s.i], q = ease(clamp((p - 0.1 - s.i * 0.022) / 0.46)), arc = Math.sin(q * Math.PI), w = 1 - q
      const b = s.tex ? clamp((now - s.born) / 1500) : 0, f = 1 - Math.pow(1 - b, 4)
      s.on += (s.hover - s.on) * 0.14
      const base = Math.min(W * (cols === 2 ? 0.34 : 0.152), H * 0.27)
      const at = size.at(s.i), sw = mix(at ? at[2] : base * k, cell, q)
      s.w = sw
      s.x = mix((at ? at[0] : x * W / 2) - px * (60 + z * 0.35) + Math.sin(t * 0.5 + s.i * 2) * 9, ((s.i % cols) - (cols - 1) / 2) * cell, q)
      s.y = mix((at ? at[1] : y * H / 2) + py * (60 + z * 0.35) + Math.cos(t * 0.6 + s.i) * 11, size.cy + ((8 / cols - 1) / 2 - Math.floor(s.i / cols)) * cell * 1.25, q) + (1 - f) * H * 0.9
      s.z = mix(z, 0, q) + arc * 190 + s.on * 110 + (1 - f) * 500
      s.rx = rx * w + Math.sin(t * 0.7 + s.i) * 0.07 * w + arc * 0.5 + (1 - f) * 1.5 - s.ty * 0.5 * s.on
      s.ry = ry * w + Math.cos(t * 0.6 + s.i * 1.7) * 0.09 * w - arc * 0.45 + (1 - f) * 2.4 + s.tx * 0.6 * s.on
      s.rz = rz * w + (1 - f) * 0.8
      s.c = (0.2 + 0.09 * Math.sin(t * 1.1 + s.i * 1.3) + flutter * 0.22) * (w * 0.9 + arc * 0.7) + s.on * 0.09
      s.o = Math.min(1, b * 6)
      // the link that sits over this stamp
      const m = 1 / (1 - s.z / D), lw = sw * m
      s.a.style.cssText = `width:${lw}px;height:${lw * 1.25}px;z-index:${Math.round(s.z) + 500};transform:translate(${W / 2 + s.x * m - lw / 2}px,${H / 2 - s.y * m - lw * 0.625}px) rotate(${-s.rz}rad)`
    }
    for (const s of [...items].sort((a, b) => a.z - b.z)) {
      if (!s.tex) continue
      gl.bindTexture(gl.TEXTURE_2D, s.tex)
      gl.uniformMatrix3fv(U.R, false, rot(s.rx, s.ry, s.rz)); gl.uniform2f(U.S, s.w * 1.1, s.w * 1.35)
      gl.uniform1f(U.C, s.c); gl.uniform1f(U.A, 0.7 + s.i * 0.9); gl.uniform1f(U.O, s.o)
      const lift = 8 + Math.max(0, s.z + 160) * 0.075
      gl.uniform1f(U.H, 0.3); gl.uniform3f(U.P, s.x + lift * 0.45, s.y - lift, s.z); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0)
      gl.uniform1f(U.H, 0); gl.uniform3f(U.P, s.x, s.y, s.z); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0)
    }
  }
  requestAnimationFrame(frame)
})()
