// Saharsh Kumar — portfolio. Data-driven, no dependencies.
const GH = 'https://github.com/saharshkumar7/'
const LIVE = 'https://saharshkumar7.github.io/'

const CATS = { security: 'AI Security', vision: 'Computer Vision', bharat: 'AI for Bharat', product: 'Web & Product' }

const PROJECTS = [
  { id: 'originlock', name: 'OriginLock', cat: 'security', accent: '#4f7cff', date: 'Dec 2026', repo: 'originlock',
    tagline: 'A data-flow firewall for AI agents.',
    blurb: 'Stops an agent’s tool call when a stranger chose where your private data goes — however the instruction was phrased.',
    stack: ['JavaScript', 'Node 22', 'MCP gateway', 'Zero deps'],
    problem: 'Prompt-injection filters hunt for bad phrases and miss new wordings. One hidden line on a web page can make an agent email your customer list to an attacker.',
    how: ['Labels every MCP tool as untrusted, private or outbound', 'Tracks who first named each destination and what data each call carries', 'Blocks outbound calls where untrusted input chose the destination for private data', 'Dashboard traces each blocked call from source to recipient; observe mode before enforcing'],
    highlights: ['Drops in front of any MCP server with one config entry', 'No API key, no dependencies', 'Scripted attack demo, tested in CI'] },
  { id: 'rakshak-v2', name: 'Rakshak', cat: 'security', accent: '#facc15', date: 'Dec 2026', repo: 'Rakshak-v2', v1: 'Rakshak',
    tagline: 'A free AI shield against scams, fakes and expired medicine.',
    blurb: 'Catches scam calls live, X-rays links, messages and UPI QR codes, and speaks the verdict in Hindi or English.',
    stack: ['JavaScript', 'WebGL', 'Web Speech', 'Android', 'Windows'],
    problem: 'Digital-arrest calls, fake KYC and “scan to receive money” QR codes are hard to spot in the moment, especially for older people.',
    how: ['Call Shield listens on speaker and flags scam tactics live, then sounds an alarm', 'Message & Link X-ray finds look-alike domains and highlights scam phrases as you type', 'UPI QR X-ray catches receive-money traps and fake refund payees', 'Label scan checks medicine expiry and food claims (LabelLens engine)'],
    highlights: ['Built for the SDG Innovation Challenge · SDG 16 · 3 · 10 · 4', 'Web, Android and Windows apps', 'SOS checklist + complaint writer for 1930 / cybercrime.gov.in', 'Senior mode, scam quiz, live scam alerts'] },
  { id: 'halfsecond', name: 'HalfSecond', cat: 'vision', accent: '#f5b301', date: 'Dec 2026', repo: 'halfsecond',
    tagline: 'Film a school gate. Find every near-miss.',
    blurb: 'Computer vision in the browser finds close calls between people and vehicles — and what to fix first. The video never leaves your phone.',
    stack: ['TypeScript', 'YOLOX', 'ONNX Runtime Web', 'Vite'],
    problem: 'A school gate can look fine until someone is hurt. Near-misses are the warning sign, and they usually go unrecorded.',
    how: ['See: YOLOX detects people, cycles, two-wheelers, cars, buses and trucks', 'Follow: a ByteTrack-style tracker links them frame to frame', 'Measure: people’s heights calibrate the camera, turning pixels into metres', 'Judge: post-encroachment time under 3 s is a near-miss; under 1.5 s at speed is dangerous', 'Advise: fixes are chosen from what was actually seen'],
    highlights: ['X-ray mode shows the engine’s working live', 'Gate history to compare before/after a speed breaker', 'PDF report + CSV export', 'Works offline after first load'] },
  { id: 'labellens', name: 'LabelLens', cat: 'vision', accent: '#f08bd0', date: 'Nov 2026', repo: 'LabelLens',
    tagline: 'Read the tiny print. Out loud.',
    blurb: 'Point a camera at a medicine strip or food packet — it reads expiry, hidden sugar, palm oil and additives aloud in Hindi or English.',
    stack: ['JavaScript', 'OCR', 'PWA', 'Web Speech'],
    problem: 'Expiry dates and warnings are printed under 2 mm tall. Elderly people can’t read them; families miss what’s hidden on the back.',
    how: ['On-device OCR reads the label', 'Detects medicine vs food and parses expiry, ingredients and claims', 'Grades food health and flags misleading claims', 'Speaks giant, colour-coded answers aloud'],
    highlights: ['Installable, offline-capable PWA', '100% in-browser', 'Family Medicine Cabinet', 'SDG 3 · 10 · 12'] },
  { id: 'rxmunshi', name: 'RxMunshi', cat: 'bharat', accent: '#e33ea8', date: 'Nov 2026', repo: 'RxMunshi',
    tagline: 'An approval-gated AI munshi for Indian pharmacies.',
    blurb: 'Recovers expiry money from wholesalers, fills the Schedule H1 register, brings chronic patients back on WhatsApp and verifies every bill.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini', 'Postgres'],
    problem: 'Small pharmacies lose money to expired stock, short supplies and missed refills, on top of compliance paperwork.',
    how: ['Bill scanner verifies deliveries: price rises, above-MRP, short supply, short-dated', 'Expiry radar picks the best action per batch and chases credit notes', 'Rx-to-register matches FEFO stock and writes the H1 entry at the moment of supply', 'Munshi agent in Hindi/Hinglish/English proposes; the owner approves'],
    highlights: ['“The model proposes, code validates, the owner approves, the system verifies.”', 'DPDP-compliant WhatsApp refills', 'Inspector mode + compliance PDF', 'Append-only audit trail'] },
  { id: 'khadya-disha', name: 'Khadya Disha', cat: 'bharat', accent: '#ff8a00', date: 'Dec 2026', repo: 'khadya-disha',
    tagline: 'Voice-first guide to an FSSAI food licence.',
    blurb: 'A small food business owner talks in Hindi, Hinglish or English; the app finds the right licence route and shows the clause behind it.',
    stack: ['Python', 'Pyodide', 'Web Speech', 'Rules engine'],
    problem: 'Home cooks and chaat sellers don’t know whether they need a Registration, State or Central licence — and the rules are buried in legal text.',
    how: ['Extracts facts from speech, typing and documents, each with its source words', 'Dialogue confirms facts and spots conflicts (₹90 lakh said vs ₹2.2 crore on paper)', 'Rules engine routes to Registration, State or Central licence with the clause', 'Prepares a mock form or a clarification letter — never submits'],
    highlights: ['EY Techathon 7.0 · Problem Statement 3', 'Same Python engine runs in the browser via Pyodide', 'No server — data stays on device'] },
  { id: 'moneywise', name: 'MoneyWise', cat: 'product', accent: '#34d399', date: 'Dec 2026', repo: 'MoneyWise',
    tagline: 'Pocket money & savings tracker for students.',
    blurb: 'Type “85 momos snacks yesterday” and it’s logged. Set a goal and see exactly how much to save each day.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'Vitest'],
    problem: 'Students lose track of small spends and never hit their savings goals.',
    how: ['Plain-language quick add with a live preview', 'Dashboard with totals, category chart and goal progress', 'Smart alerts: daily savings needed, top spending category', 'Goal sliders show how many days sooner you could finish'],
    highlights: ['No login, no server — entries never leave the device', 'Edit, delete and undo', 'Unit + Playwright tests'] },
  { id: 'apple-at-50', name: 'Apple at 50', cat: 'product', accent: '#a1a1aa', date: 'Nov 2026', repo: 'Apple-at-50',
    tagline: 'A cinematic, scroll-driven concept site.',
    blurb: 'Fifty years from a garage in 1976 to 2026 — scrollytelling, a 3D try-on studio and a command palette, in ~300 KB of hand-written code.',
    stack: ['HTML', 'CSS', 'Vanilla JS', '0 dependencies'],
    problem: 'A design exercise: how far can plain HTML, CSS and JavaScript go without a framework?',
    how: ['Pinned, scroll-driven scenes with inertial scrolling', '3D device try-on studio and side-by-side compare', 'AirPods engraving, “Which iPhone is you?” quiz', 'Command palette to jump anywhere'],
    highlights: ['No framework, no bundler', 'Unofficial fan concept — not affiliated with Apple Inc.'] },
]
PROJECTS.forEach((p) => { p.live = LIVE + p.repo + '/'; p.code = GH + p.repo; p.img = `/assets/shots/${p.id}.webp` })

const TIMELINE = [
  ['20 Dec 2026', 'originlock', 'OriginLock', 'A firewall for AI agents that asks where data came from.'],
  ['13 Dec 2026', 'halfsecond', 'HalfSecond · MoneyWise · Khadya Disha', 'Three launches in one day: road safety, student finance, FSSAI navigator.'],
  ['12 Dec 2026', 'rakshak-v2', 'Rakshak v1 → v2', 'Scam shield grows into web, Android and Windows apps.'],
  ['29 Nov 2026', 'labellens', 'LabelLens · RxMunshi', 'Label reader for families; AI munshi for pharmacies.'],
  ['28 Nov 2026', 'apple-at-50', 'Apple at 50', 'Cinematic scroll experience in vanilla JS.'],
]

const SKILLS = {
  'AI / ML': ['Computer vision', 'YOLOX', 'ONNX Runtime', 'OCR', 'Gemini', 'LLM agents', 'MCP', 'Speech AI'],
  Frontend: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind', 'WebGL', 'PWA', 'HTML / CSS'],
  Backend: ['Node.js', 'Python', 'Supabase', 'PostgreSQL', 'Pyodide', 'REST'],
  Shipping: ['Git & GitHub', 'GitHub Actions', 'Vite', 'Vitest', 'Playwright', 'Android', 'Robotics'],
}

const SPHERE = ['TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'WebGL', 'YOLOX', 'ONNX', 'OCR', 'Gemini', 'MCP', 'Supabase', 'Postgres', 'Tailwind', 'Vite', 'Vitest', 'Playwright', 'PWA', 'Pyodide', 'Android', 'GitHub Actions', 'Web Speech', 'Computer Vision', 'LLM Agents', 'Robotics', 'HTML', 'CSS']
const MARQUEE = [
  ['On-device AI', 'Computer Vision', 'AI Security', 'Hindi + English', 'Robotics', 'Web Apps'],
  ['Scam shields', 'Road safety', 'Label readers', 'Agent firewalls', 'Pharmacy AI', 'Voice first'],
]

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(pointer: fine)').matches
const G = window.gsap
const ST = window.ScrollTrigger
const motion = !!(G && ST) && !reduce // without GSAP, or with reduced motion, everything is simply visible
if (motion) G.registerPlugin(ST)
else root.classList.add('no-gsap', 'ready')

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
const tags = (list) => `<div class="tags">${list.map((s) => `<span>${s}</span>`).join('')}</div>`
const ext = 'target="_blank" rel="noopener"'

/* ---------- Render ---------- */
const total = String(PROJECTS.length).padStart(2, '0')
$('#track').innerHTML = PROJECTS.map((p, i) => {
  const n = String(i + 1).padStart(2, '0')
  return `<article class="panel" style="--accent:${p.accent}" data-open="${p.id}" data-cursor="View">
    <span class="panel__big" aria-hidden="true">${n}</span>
    <div class="panel__body">
      <div class="panel__top"><span class="panel__num">${n} / ${total}</span><span class="chip-cat">${CATS[p.cat]}</span></div>
      <h3>${p.name}</h3>
      <p class="panel__tag">${p.tagline}</p>
      <p class="panel__blurb">${p.blurb}</p>
      ${tags(p.stack)}
      <div class="panel__links"><button class="pill pill--solid" data-open="${p.id}">Case study</button><a class="pill live" href="${p.live}" ${ext}>Live</a><a class="pill" href="${p.code}" ${ext}>Code</a>${p.v1 ? `<a class="pill" href="${LIVE + p.v1}/" ${ext}>v1</a>` : ''}</div>
    </div>
    <div class="panel__media"><div class="frame"><div class="frame__bar"><i></i><i></i><i></i><span>saharshkumar7.github.io/${p.repo}</span></div><div class="frame__img"><img src="${p.img}" alt="${p.name} screenshot" decoding="async" /></div></div></div>
  </article>`
}).join('')

const catKeys = Object.keys(CATS)
$('#rows').innerHTML = [...PROJECTS].sort((a, b) => catKeys.indexOf(a.cat) - catKeys.indexOf(b.cat)).map((p, i) => `
  <div class="row-item" style="--accent:${p.accent}" data-open="${p.id}" data-cat="${p.cat}" data-img="${p.img}" data-cursor="Open" tabindex="0" role="button" aria-label="${p.name} case study">
    <span class="ri__n">${String(i + 1).padStart(2, '0')}</span><h3>${p.name}</h3><span class="ri__cat">${CATS[p.cat]}</span><span class="ri__stack">${p.stack.slice(0, 3).join(' · ')}</span><span class="ri__year">${p.date} ↗</span>
  </div>`).join('')

$('#filters').innerHTML = [['all', 'All', PROJECTS.length], ...catKeys.map((k) => [k, CATS[k], PROJECTS.filter((p) => p.cat === k).length])]
  .map(([k, v, n], i) => `<button class="filter${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-cat="${k}">${v}<sup>${n}</sup></button>`).join('')

$('#skills').innerHTML = Object.entries(SKILLS).map(([h, l]) =>
  `<div class="skill-col" data-reveal><h4>${h}</h4><ul>${l.map((s) => `<li>${s}</li>`).join('')}</ul></div>`).join('')

$('#timeline').insertAdjacentHTML('beforeend', TIMELINE.map(([d, id, t, s]) =>
  `<li data-reveal style="--accent:${PROJECTS.find((x) => x.id === id).accent}"><time>${d}</time><div><h4>${t}</h4><p>${s}</p></div></li>`).join(''))

$$('.marquee__track').forEach((t, i) => {
  const row = MARQUEE[i].map((w) => `<span>${w}</span>`).join('')
  t.innerHTML = row.repeat(4)
})

/* ---------- Smooth scroll ---------- */
let lenis
if (motion && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1 })
  lenis.on('scroll', ST.update)
  G.ticker.add((t) => lenis.raf(t * 1000))
  G.ticker.lagSmoothing(0)
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  const t = a && $(a.getAttribute('href'))
  if (!t) return
  e.preventDefault()
  if (lenis) lenis.scrollTo(t, { duration: 1.6 })
  else t.scrollIntoView()
})

/* ---------- Case study dialog ---------- */
const dlg = $('#case')
function openCase(id) {
  const p = PROJECTS.find((x) => x.id === id)
  if (!p) return
  dlg.style.setProperty('--accent', p.accent)
  dlg.innerHTML = `<button class="case__close" aria-label="Close">×</button><div class="case__scroll" data-lenis-prevent>
    <div class="case__hero"><img src="${p.img}" alt="${p.name} screenshot" /></div>
    <div class="case__content">
      <span class="eyebrow">${CATS[p.cat]} · ${p.date}</span>
      <h2 id="case-title">${p.name}</h2>
      <p class="case__tagline">${p.tagline}</p>
      <div class="case__cols">
        <div>
          <div class="case__block"><h5>The problem</h5><p>${p.problem}</p></div>
          <div class="case__block"><h5>How it works</h5><ol>${p.how.map((h) => `<li><span>${esc(h)}</span></li>`).join('')}</ol></div>
        </div>
        <aside class="case__side"><h5>Highlights</h5><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul><h5 style="margin-top:24px">Built with</h5>${tags(p.stack)}</aside>
      </div>
      <div class="case__links"><a class="btn btn--primary" href="${p.live}" ${ext}>Open live app ${arrow}</a><a class="btn" href="${p.code}" ${ext}>View code</a></div>
    </div></div>`
  dlg.showModal()
  lenis?.stop()
}
dlg.addEventListener('close', () => lenis?.start())
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.case__close')) dlg.close() })
document.addEventListener('click', (e) => {
  if (e.target.closest('a')) return
  const t = e.target.closest('[data-open]')
  if (t) openCase(t.dataset.open)
})
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.row-item')) { e.preventDefault(); openCase(e.target.dataset.open) }
})

/* ---------- Filters ---------- */
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('.filter')
  if (!b) return
  $$('.filter').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b) })
  const shown = $$('.row-item').filter((r) => !(r.hidden = b.dataset.cat !== 'all' && r.dataset.cat !== b.dataset.cat))
  if (motion) {
    G.fromTo(shown, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', stagger: 0.05, overwrite: true })
    ST.refresh()
  }
})

/* ---------- Clock + rotating word ---------- */
const clock = () => { $('#clock').textContent = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()) }
clock(); setInterval(clock, 20000)

const words = ['protects', 'listens to', 'reads for', 'sees for', 'speaks to']
const rot = $('#rotator')
const glyphs = 'अआकखगघ01#%&*XYZ'
let wi = 0
function scramble(to) {
  let f = 0
  const t = setInterval(() => {
    rot.textContent = [...to].map((c, i) => (i < f / 2 ? c : glyphs[(Math.random() * glyphs.length) | 0])).join('')
    if (++f > to.length * 2) { clearInterval(t); rot.textContent = to }
  }, 34)
}
if (!reduce) setInterval(() => scramble(words[(wi = (wi + 1) % words.length)]), 2800)

/* ---------- WebGL: raymarched liquid chrome ---------- */
const glState = { intro: motion ? 0 : 1 }
;(() => {
  const cv = $('#gl')
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'high-performance' })
  if (!gl) return
  const FS = `precision highp float;
uniform vec2 uRes,uMouse;uniform float uTime,uScroll,uFade;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float map(vec3 p){float t=uTime*.45;
float d=length(p-vec3(sin(t)*.7,cos(t*1.3)*.45,sin(t*.7)*.3))-.78;
d=smin(d,length(p-vec3(cos(t*.8)*1.05,sin(t*.9)*.7,cos(t*1.1)*.4))-.52,.65);
d=smin(d,length(p-vec3(sin(t*1.1+2.)*.95,sin(t*.6+1.)*.85,cos(t*.5)*.45))-.44,.65);
d=smin(d,length(p-vec3(uMouse.x*1.7,uMouse.y*1.1,.5))-.32,.7);
return d+sin(p.x*4.+uTime)*sin(p.y*4.-uTime*.8)*sin(p.z*4.)*.03;}
vec3 nrm(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 irid(float t){return .5+.5*cos(6.28318*(t+vec3(.0,.33,.67)));}
void main(){
vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;uv*=clamp(1.*uRes.y/uRes.x,1.,2.);
uv.x-=clamp((uRes.x/uRes.y-1.)*.3,0.,.34);uv.y-=.1+uScroll*.45;
vec3 ro=vec3(0.,0.,4.4+uScroll*1.4),rd=normalize(vec3(uv,-1.55));
float t=2.,d=1.,m=10.;
for(int i=0;i<56;i++){d=map(ro+rd*t);m=min(m,d);if(d<.002||t>8.)break;t+=d*.9;}
vec3 col=vec3(.02,.02,.028);
col+=vec3(.26,.12,.55)*.4*smoothstep(1.1,0.,length(uv));
col+=vec3(.0,.35,.45)*.2*smoothstep(1.,0.,length(uv-vec2(.6,-.4)));
if(d<.01){vec3 p=ro+rd*t,n=nrm(p),r=reflect(rd,n),l=normalize(vec3(.5,.8,.6));
float fr=pow(1.-max(dot(n,-rd),0.),2.2),df=max(dot(n,l),0.),sp=pow(max(dot(r,l),0.),50.);
vec3 ir=irid(dot(n,vec3(.25,.5,.35))+fr*.7+uTime*.04+uScroll*.4);
ir=mix(ir,vec3(.45,.3,1.),.3);
col=mix(vec3(.07,.04,.17),ir,.3+.7*fr)*(.35+.8*df)+sp+fr*ir*.35+smoothstep(.55,1.,r.y)*.28*ir;
}else col+=vec3(.5,.32,1.)*.008/(m*m+.02);
gl_FragColor=vec4(col*uFade,uFade);}`
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s }
  const pr = gl.createProgram()
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'))
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
  gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0)
  const u = {}
  for (const n of ['uRes', 'uMouse', 'uTime', 'uScroll', 'uFade']) u[n] = gl.getUniformLocation(pr, n)
  let scale = innerWidth < 800 ? 0.5 : 0.7
  const size = () => { cv.width = innerWidth * scale; cv.height = innerHeight * scale; gl.viewport(0, 0, cv.width, cv.height) }
  size(); addEventListener('resize', size)
  let tx = 0.5, ty = 0.2, mx = tx, my = ty
  addEventListener('pointermove', (e) => { tx = ((e.clientX / innerWidth) * 2 - 1.35); ty = 1 - (e.clientY / innerHeight) * 2 })
  let blank = false, last = 0, slow = 0
  const draw = (now) => {
    if (!reduce) requestAnimationFrame(draw)
    const s = scrollY / innerHeight
    const fade = glState.intro * Math.max(0, 1 - s * 0.95)
    if (fade <= 0 && blank) { last = 0; return }
    // slow GPU: render at a lower resolution
    if (last && now - last > 30 && now - last < 200) { if (++slow > 25 && scale > 0.32) { scale *= 0.75; slow = 0; size() } }
    last = now
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06
    gl.uniform2f(u.uRes, cv.width, cv.height); gl.uniform2f(u.uMouse, mx, my)
    gl.uniform1f(u.uTime, now / 1000); gl.uniform1f(u.uScroll, s); gl.uniform1f(u.uFade, fade)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    blank = fade <= 0
  }
  requestAnimationFrame(draw)
})()

/* ---------- 3D tag sphere ---------- */
;(() => {
  const el = $('#sphere')
  const items = SPHERE.map((w) => { const s = document.createElement('span'); s.textContent = w; el.append(s); return s })
  const pts = items.map((_, i) => { const y = 1 - (i / (items.length - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] })
  let ax = 0.0015, ay = 0.004, rx = 0.3, ry = 0, R = 200, seen = true
  const size = () => { R = Math.min(el.clientWidth, el.clientHeight) * 0.42 }
  size(); addEventListener('resize', size)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(el)
  el.addEventListener('pointermove', (e) => { const b = el.getBoundingClientRect(); ay = ((e.clientX - b.left) / b.width - 0.5) * 0.035; ax = (0.5 - (e.clientY - b.top) / b.height) * 0.035 })
  el.addEventListener('pointerleave', () => { ax = 0.0015; ay = 0.004 })
  const draw = () => {
    if (!reduce) requestAnimationFrame(draw)
    if (!seen) return
    rx += ax; ry += ay
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry)
    pts.forEach(([x, y, z], i) => {
      const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx
      const st = items[i].style
      st.transform = `translate(-50%,-50%) translate3d(${x1 * R}px,${y1 * R}px,0) scale(${0.62 + (z2 + 1) * 0.24})`
      st.opacity = 0.18 + (z2 + 1) * 0.41
      st.zIndex = Math.round(z2 * 50) + 60
    })
  }
  draw()
})()

/* ---------- Pointer: cursor, magnetic buttons, contact glow ---------- */
if (fine && !reduce) {
  root.classList.add('has-cursor')
  const c = $('.cursor'), label = $('.cursor__label')
  let mx = -100, my = -100, x = mx, y = my
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY })
  ;(function loop() { x += (mx - x) * 0.22; y += (my - y) * 0.22; c.style.transform = `translate3d(${x}px,${y}px,0)`; requestAnimationFrame(loop) })()
  document.addEventListener('pointerover', (e) => {
    const link = e.target.closest('a,button'), view = !link && e.target.closest('[data-cursor]')
    c.classList.toggle('is-link', !!link); c.classList.toggle('is-view', !!view)
    if (view) label.textContent = view.dataset.cursor
  })
  root.addEventListener('mouseleave', () => { c.style.opacity = 0 })
  root.addEventListener('mouseenter', () => { c.style.opacity = 1 })
  $$('.btn.magnetic').forEach((m) => {
    m.addEventListener('pointermove', (e) => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)` })
    m.addEventListener('pointerleave', () => { m.style.transform = '' })
  })
  const contact = $('#contact')
  contact.addEventListener('pointermove', (e) => { const b = contact.getBoundingClientRect(); contact.style.setProperty('--mx', e.clientX - b.left + 'px'); contact.style.setProperty('--my', e.clientY - b.top + 'px') })
}

/* ---------- Scroll animations ---------- */
if (motion) {
  // Split text: keep child elements (gradient words) intact, wrap each word
  const split = (el, wrap) => {
    [...el.childNodes].forEach((n) => {
      const cls = n.nodeType === 1 ? n : null
      const parts = n.textContent.split(/(\s+)/).filter(Boolean).map((w) => {
        if (/^\s+$/.test(w)) return document.createTextNode(' ')
        const inner = cls ? cls.cloneNode(false) : document.createElement('span')
        inner.textContent = w
        return wrap(inner)
      })
      n.replaceWith(...parts)
    })
  }
  const mask = (inner) => { const w = document.createElement('span'), s = document.createElement('span'); w.className = 'w'; s.append(inner); w.append(s); return w }

  // The pinned gallery is created first so every trigger below it accounts for the pin
  const mm = G.matchMedia()
  mm.add('(min-width: 900px)', () => {
    const track = $('#track'), cur = $('#wcur'), bar = $('#hbar')
    const dist = () => track.scrollWidth - innerWidth
    const slide = G.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '.work__pin', pin: true, scrub: 1, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true,
        onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; cur.textContent = String(Math.min(PROJECTS.length, Math.round(s.progress * (PROJECTS.length - 1)) + 1)).padStart(2, '0') },
      },
    })
    $$('.panel').forEach((p) => {
      const st = { trigger: p, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true }
      G.fromTo($('.frame', p), { rotateY: -34, rotateX: 8, transformPerspective: 1300 }, { rotateY: 4, rotateX: 0, transformPerspective: 1300, ease: 'none', scrollTrigger: { ...st } })
      G.fromTo($('img', p), { xPercent: -9 }, { xPercent: 0, ease: 'none', scrollTrigger: { ...st } })
      G.fromTo($('.panel__big', p), { x: 260 }, { x: -260, ease: 'none', scrollTrigger: { ...st } })
      G.fromTo($('h3', p), { x: 120 }, { x: -30, ease: 'none', scrollTrigger: { ...st } })
    })
  })
  mm.add('(max-width: 899px)', () => {
    $$('.panel').forEach((p) => G.from(p, { y: 90, scale: 0.94, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 92%' } }))
  })

  // Hero: the two halves of the name slide apart, copy lifts away
  const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  G.to('.hero__name .row:not(.row--2)', { xPercent: -22, ease: 'none', scrollTrigger: { ...hero } })
  G.to('.hero__name .row--2', { xPercent: 22, ease: 'none', scrollTrigger: { ...hero } })
  G.to('.hero__bottom', { y: -90, opacity: 0, ease: 'none', scrollTrigger: { ...hero, end: '65% top' } })
  G.to('.hero__meta', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { ...hero, end: '40% top' } })

  // Marquees react to scroll speed and direction
  $$('.marquee').forEach((m) => {
    const t = $('.marquee__track', m), dir = +m.dataset.dir
    let x = 0, sk = 0, half = t.scrollWidth / 2
    addEventListener('resize', () => { half = t.scrollWidth / 2 })
    document.fonts?.ready.then(() => { half = t.scrollWidth / 2 })
    G.ticker.add((_, dt) => {
      const v = lenis?.velocity || 0
      x += dir * (v < 0 ? -1 : 1) * (1.1 + Math.abs(v) * 0.3) * Math.min(dt, 50) * 0.06
      if (x <= -half) x += half
      if (x > 0) x -= half
      sk += (Math.max(-10, Math.min(10, -v * 0.25)) - sk) * 0.1
      t.style.transform = `translate3d(${x}px,0,0) skewX(${sk}deg)`
    })
  })

  // Manifesto lights up word by word
  const mani = $('#manifesto')
  split(mani, (w) => { w.classList.add('mw'); return w })
  G.fromTo($$('.mw', mani), { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: mani, start: 'top 78%', end: 'bottom 45%', scrub: true } })

  // Headline masks
  $$('.split').forEach((h) => {
    split(h, mask)
    G.from($$('.w > span', h), { yPercent: 115, rotate: 5, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 90%' } })
  })

  // Generic reveals
  const reveal = $$('[data-reveal], .row-item')
  G.set(reveal, { y: 60, autoAlpha: 0 })
  ST.batch(reveal, { start: 'top 92%', once: true, onEnter: (els) => G.to(els, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }) })

  // Counters
  ST.create({ trigger: '.stats', start: 'top 85%', once: true, onEnter: () => $$('[data-count]').forEach((el) => {
    const o = { v: 0 }
    G.to(o, { v: +el.dataset.count, duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v) + (el.dataset.suffix || '') } })
  }) })

  // Timeline draws itself, footer name fills up, sphere drifts in, progress bar
  G.to('#tlfill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } })
  G.fromTo('.footer__big .f', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.footer__big', start: 'top bottom', end: 'bottom bottom', scrub: true } })
  G.from('#sphere', { scale: 0.5, rotate: -25, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#stack', start: 'top 85%', end: 'top 15%', scrub: 1 } })
  G.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

  // Nav hides on the way down; active link
  const nav = $('.nav')
  ST.create({ start: 0, end: 'max', onUpdate: (s) => nav.classList.toggle('is-hidden', s.direction === 1 && s.scroll() > 400) })
  $$('.nav__links a').forEach((a) => ST.create({ trigger: a.getAttribute('href'), start: 'top center', end: 'bottom center', toggleClass: { targets: a, className: 'is-active' } }))

  // Index rows: screenshot follows the pointer
  if (fine) {
    const prev = $('.preview'), img = $('img', prev)
    G.set(prev, { xPercent: -50, yPercent: -50, scale: 0.6 })
    const px = G.quickTo(prev, 'x', { duration: 0.6, ease: 'power3' }), py = G.quickTo(prev, 'y', { duration: 0.6, ease: 'power3' })
    const rows = $('#rows')
    rows.addEventListener('pointermove', (e) => { px(e.clientX + 230 > innerWidth - 180 ? e.clientX - 230 : e.clientX + 230); py(e.clientY) })
    rows.addEventListener('pointerover', (e) => {
      const r = e.target.closest('.row-item')
      if (!r || img.dataset.for === r.dataset.open) return
      img.dataset.for = r.dataset.open; img.src = r.dataset.img
      G.to(prev, { autoAlpha: 1, scale: 1, rotate: G.utils.random(-7, 7), duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
    })
    rows.addEventListener('pointerleave', () => { img.dataset.for = ''; G.to(prev, { autoAlpha: 0, scale: 0.6, duration: 0.4, overwrite: 'auto' }) })
  }

  // Loader, then hero intro
  $$('.hero__name .chars').forEach((el) => { el.innerHTML = [...el.textContent].map((c) => `<span class="c">${c}</span>`).join('') })
  const intro = G.timeline({ paused: true })
    .to(glState, { intro: 1, duration: 2.2, ease: 'power2.out' }, 0)
    .from('.hero__name .c', { yPercent: 120, rotate: 10, duration: 1.5, ease: 'expo.out', stagger: 0.05 }, 0.1)
    .from('.status, .hero__loc, .hero__sub, .hero__ctas > *', { y: 34, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }, 0.5)
  if (root.classList.contains('ready')) intro.play()
  else {
    try { sessionStorage.setItem('sk-seen', '1') } catch {}
    const o = { v: 0 }
    G.timeline({ onComplete: () => root.classList.add('ready') })
      .to(o, { v: 100, duration: 1.5, ease: 'power3.inOut', onUpdate: () => { $('#count').textContent = Math.round(o.v) } })
      .to('.loader__bar i', { scaleX: 1, duration: 1.5, ease: 'power3.inOut' }, 0)
      .to('.loader', { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, '+=0.1')
      .add(() => intro.play(), '-=0.55')
  }
  addEventListener('load', () => ST.refresh())
}
