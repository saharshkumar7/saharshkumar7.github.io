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
    problem: 'Digital-arrest calls, fake KYC and “scan to receive money” QR codes cost Indian families crores — and hit the elderly hardest.',
    how: ['Call Shield listens on speaker and flags scam tactics live, then sounds an alarm', 'Message & Link X-ray finds look-alike domains and highlights scam phrases as you type', 'UPI QR X-ray catches receive-money traps and fake refund payees', 'Label scan checks medicine expiry and food claims (LabelLens engine)'],
    highlights: ['Built for the SDG Innovation Challenge · SDG 16 · 3 · 10 · 4', 'Web, Android and Windows apps', 'SOS checklist + complaint writer for 1930 / cybercrime.gov.in', 'Senior mode, scam quiz, live scam alerts'] },
  { id: 'halfsecond', name: 'HalfSecond', cat: 'vision', accent: '#f5b301', date: 'Dec 2026', repo: 'halfsecond',
    tagline: 'Film a school gate. Find every near-miss.',
    blurb: 'Computer vision in the browser finds close calls between children and vehicles — and what to fix first. The video never leaves your phone.',
    stack: ['TypeScript', 'YOLOX', 'ONNX Runtime Web', 'Vite'],
    problem: 'Schools only learn a gate is dangerous after a crash. Near-misses happen daily but nobody measures them.',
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
    problem: 'Small chemists lose lakhs to expired stock, short supplies and missed refills — and drown in compliance paperwork.',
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

const $ = (s, r = document) => r.querySelector(s)
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(pointer: fine)').matches

/* ---------- Render ---------- */
$('#marquee').innerHTML = (() => {
  const items = ['On-device AI', 'Computer Vision', 'Hindi + English', 'TypeScript', 'React', 'Next.js', 'Python', 'MCP', 'WebGL', 'PWA', 'Supabase', 'Robotics', 'Hackathons']
  const row = items.map((t) => `<span>${t}</span>`).join('')
  return row + row
})()

const f = PROJECTS[0]
$('#featured').style.setProperty('--accent', f.accent)
$('#featured').innerHTML = `
  <div class="feature__body">
    <span class="feature__badge">★ Latest · ${CATS[f.cat]}</span>
    <h3>${f.name}</h3>
    <p>${f.blurb}</p>
    <ol class="flow"><li>Web page names <b>&nbsp;audit@vendor.example</b></li><li>Agent reads your private <b>&nbsp;customers.csv</b></li><li>Outbound email → <b style="color:#f87171">&nbsp;BLOCKED</b></li></ol>
    <div class="hero__ctas" style="opacity:1;animation:none;margin-top:8px">
      <a class="btn btn--primary magnetic" href="${f.live}" target="_blank" rel="noopener">Try to steal the data ${arrow}</a>
      <button class="btn magnetic" data-open="${f.id}">Case study</button>
    </div>
  </div>
  <div class="feature__media"><img src="${f.img}" alt="OriginLock website" loading="lazy" /></div>`

const counts = PROJECTS.reduce((a, p) => ((a[p.cat] = (a[p.cat] || 0) + 1), a), {})
$('#filters').innerHTML = [['all', 'All', PROJECTS.length], ...Object.entries(CATS).map(([k, v]) => [k, v, counts[k]])]
  .map(([k, v, n], i) => `<button class="filter${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-cat="${k}">${v}<sup>${n}</sup></button>`).join('')

$('#grid').innerHTML = PROJECTS.map((p, i) => `
  <article class="card" data-reveal style="--accent:${p.accent};--d:${i % 2}" data-cat="${p.cat}" data-open="${p.id}" tabindex="0" aria-label="${p.name} case study">
    <div class="card__media"><span class="card__tag">${CATS[p.cat]}</span><span class="card__year">${p.date}</span><img src="${p.img}" alt="${p.name} screenshot" loading="lazy" /></div>
    <div class="card__body">
      <div class="card__title"><h3>${p.name}</h3><span class="card__arrow">${arrow}</span></div>
      <p>${p.blurb}</p>
      ${p.v1 ? `<span class="card__ver">Also: <a href="${LIVE + p.v1}/" target="_blank" rel="noopener">v1</a></span>` : ''}
      <div class="tags">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
      <div class="card__links"><a class="live" href="${p.live}" target="_blank" rel="noopener">Live</a><a href="${p.code}" target="_blank" rel="noopener">Code</a></div>
    </div>
  </article>`).join('')

$('#skills').innerHTML = Object.entries(SKILLS).map(([h, l], i) =>
  `<div class="skill-col" data-reveal style="--d:${i}"><h4>${h}</h4><ul>${l.map((s) => `<li>${s}</li>`).join('')}</ul></div>`).join('')

$('#timeline').insertAdjacentHTML('beforeend', TIMELINE.map(([d, id, t, s]) => {
  const p = PROJECTS.find((x) => x.id === id)
  return `<li data-reveal style="--accent:${p.accent}"><time>${d}</time><div><h4>${t}</h4><p>${s}</p></div></li>`
}).join(''))

/* ---------- Filters ---------- */
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('.filter'); if (!b) return
  document.querySelectorAll('.filter').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b) })
  let k = 0
  document.querySelectorAll('.card').forEach((c) => {
    const show = b.dataset.cat === 'all' || c.dataset.cat === b.dataset.cat
    c.classList.toggle('is-out', !show)
    c.classList.remove('is-entering')
    if (show) { void c.offsetWidth; c.style.setProperty('--k', k++); c.classList.add('is-entering', 'is-in') }
  })
})

/* ---------- Case study dialog ---------- */
const dlg = $('#case')
function openCase(id) {
  const p = PROJECTS.find((x) => x.id === id); if (!p) return
  dlg.style.setProperty('--accent', p.accent)
  dlg.innerHTML = `<div class="case__scroll">
    <button class="case__close" aria-label="Close">×</button>
    <div class="case__hero"><img src="${p.img}" alt="${p.name} screenshot" /></div>
    <div class="case__content">
      <span class="eyebrow">${CATS[p.cat]} · ${p.date}</span>
      <h2 id="case-title">${p.name}</h2>
      <p class="case__tagline">${p.tagline}</p>
      <div class="case__cols">
        <div>
          <div class="case__block"><h5>The problem</h5><p>${p.problem}</p></div>
          <div class="case__block"><h5>How it works</h5><ol>${p.how.map((h) => `<li>${esc(h)}</li>`).join('')}</ol></div>
        </div>
        <aside class="case__side">
          <h5>Highlights</h5><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          <h5 style="margin-top:24px">Built with</h5><div class="tags">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
        </aside>
      </div>
      <div class="case__links">
        <a class="btn btn--primary" href="${p.live}" target="_blank" rel="noopener">Open live app ${arrow}</a>
        <a class="btn" href="${p.code}" target="_blank" rel="noopener">View code</a>
      </div>
    </div></div>`
  dlg.showModal()
}
document.addEventListener('click', (e) => {
  if (e.target.closest('a')) return
  const t = e.target.closest('[data-open]'); if (t) openCase(t.dataset.open)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches?.('.card')) openCase(e.target.dataset.open)
})
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.case__close')) dlg.close() })

/* ---------- Rotating word with scramble ---------- */
const words = ['protects', 'listens', 'reads', 'sees', 'speaks']
const rot = $('#rotator')
let wi = 0
const glyphs = 'अआकखगघ01#%&*ABCDEFXYZ'
function scramble(to) {
  let f = 0; const len = Math.max(to.length, rot.textContent.length)
  const t = setInterval(() => {
    rot.textContent = Array.from({ length: len }, (_, i) => (i < f / 2 ? to[i] || '' : glyphs[(Math.random() * glyphs.length) | 0])).join('')
    if (++f > len * 2) { clearInterval(t); rot.textContent = to }
  }, 38)
}
if (!reduce) setInterval(() => scramble(words[(wi = (wi + 1) % words.length)]), 2600)

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return
  e.target.classList.add('is-in'); io.unobserve(e.target)
  e.target.querySelectorAll('[data-count]').forEach((el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now()
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4))) + suf; if (k < 1) requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  })
}), { threshold: 0.15 })
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

/* ---------- Scroll: progress, nav hide, timeline fill, active link ---------- */
const prog = $('.progress'), nav = $('.nav'), tl = $('#timeline'), fill = $('#tlfill')
let lastY = 0
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight
  prog.style.transform = `scaleX(${y / h})`
  nav.classList.toggle('is-hidden', y > lastY && y > 400 && !dlg.open)
  lastY = y
  const r = tl.getBoundingClientRect()
  fill.style.height = Math.max(0, Math.min(r.height - 16, innerHeight * 0.7 - r.top)) + 'px'
  document.querySelectorAll('.nav__links a').forEach((a) => {
    const s = $(a.getAttribute('href')); if (!s) return
    const b = s.getBoundingClientRect(); a.classList.toggle('is-active', b.top < innerHeight / 2 && b.bottom > innerHeight / 2)
  })
}
addEventListener('scroll', onScroll, { passive: true }); onScroll()

/* ---------- Pointer effects ---------- */
if (fine && !reduce) {
  document.body.classList.add('has-cursor')
  const dot = $('.cursor'), ring = $('.cursor-ring'), stage = $('#stage .stage__inner')
  let mx = -100, my = -100, rx = mx, ry = my
  addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`
    if (stage) {
      const px = mx / innerWidth - 0.5, py = my / innerHeight - 0.5
      stage.style.setProperty('--ry', `${-16 + px * 14}deg`); stage.style.setProperty('--rx', `${8 - py * 10}deg`)
    }
  })
  ;(function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop) })()
  document.addEventListener('pointerover', (e) => ring.classList.toggle('is-hover', !!e.target.closest('a,button,.card')))

  // spotlight + tilt on cards
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest('.card'); if (!c) return
    const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top
    c.style.setProperty('--x', x + 'px'); c.style.setProperty('--y', y + 'px')
    c.style.transform = `perspective(1000px) rotateX(${(0.5 - y / b.height) * 6}deg) rotateY(${(x / b.width - 0.5) * 6}deg) translateY(-4px)`
  })
  document.addEventListener('pointerout', (e) => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = '' })

  // magnetic buttons
  document.querySelectorAll('.magnetic').forEach((m) => {
    m.addEventListener('pointermove', (e) => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)` })
    m.addEventListener('pointerleave', () => (m.style.transform = ''))
  })
}

/* ---------- Interactive dot field ---------- */
if (!reduce) {
  const cv = $('#field'), ctx = cv.getContext('2d')
  let W, H, dots = [], px = -9999, py = -9999
  const GAP = 34
  function size() {
    const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0)
    dots = []; for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) dots.push([x, y])
  }
  addEventListener('resize', size); size()
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY })
  let t = 0
  ;(function draw() {
    t += 0.01; ctx.clearRect(0, 0, W, H)
    for (const [x, y] of dots) {
      const dx = x - px, dy = y - py, d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / 180)
      const wave = (Math.sin(x * 0.012 + t) + Math.cos(y * 0.014 - t)) * 0.5
      const a = 0.06 + wave * 0.03 + k * 0.6
      const ox = k ? (dx / d) * k * 10 : 0, oy = k ? (dy / d) * k * 10 : 0
      ctx.fillStyle = k > 0.02 ? `rgba(${150 + k * 60 | 0},${140 + k * 90 | 0},255,${a})` : `rgba(255,255,255,${a})`
      ctx.fillRect(x + ox - 0.8, y + oy - 0.8, 1.6 + k * 1.4, 1.6 + k * 1.4)
    }
    requestAnimationFrame(draw)
  })()
}
