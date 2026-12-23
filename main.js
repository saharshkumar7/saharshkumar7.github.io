// Page behaviour: smooth scroll, stacked project pages, dialogs, postcard, GitHub feed.
;(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const { gsap, ScrollTrigger, Lenis } = window
  const motion = !!(gsap && ScrollTrigger) && !still
  let lenis
  if (!motion) document.documentElement.classList.add('still')
  // Split a heading into letters or words that can be animated one by one
  const split = (h, by) => {
    h.setAttribute('aria-label', h.textContent)
    const parts = h.textContent.split(by === 'word' ? /(?<= )/ : '').map((t) => { const i = document.createElement('i'); i.setAttribute('aria-hidden', 'true'); i.style.cssText = 'display:inline-block;font-style:normal;white-space:pre'; i.textContent = t; return i })
    h.replaceChildren(...parts); return parts
  }

  if (motion) {
    gsap.registerPlugin(ScrollTrigger)
    if (Lenis) {
      lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
    }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'), t = a && $(a.getAttribute('href'))
    if (!t || e.metaKey || e.ctrlKey) return
    e.preventDefault(); history.replaceState(null, '', a.getAttribute('href'))
    const y = t.id === 'top' ? 0 : t.getBoundingClientRect().top + scrollY - 60
    if (lenis) lenis.scrollTo(y, { duration: 1.3 }); else scrollTo(0, y)
  })

  const nav = $('.nav')
  const onScroll = () => nav.classList.toggle('is-down', scrollY > 20)
  addEventListener('scroll', onScroll, { passive: true }); onScroll()

  if (motion) {
    // Each project page slides over the last one; its postmark lands as it arrives
    $$('.proj').forEach((p, i, all) => {
      const anchor = p.previousElementSibling, dir = i % 2 ? 1 : -1
      gsap.from($('.proj__stamp', p), { rotate: dir * 16, y: 130, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: anchor, start: 'top 62%', toggleActions: 'play none none reverse' } })
      gsap.fromTo($('.postmark', p), { scale: 2.1, opacity: 0, rotate: 6 }, { scale: 1, opacity: 0.88, rotate: -14, duration: 0.32, ease: 'power4.in', scrollTrigger: { trigger: anchor, start: 'top 26%', toggleActions: 'play none none reverse' } })
      const letters = split($('h3[id]', p)), at = (start) => ({ trigger: anchor, start, toggleActions: 'play none none reverse' })
      gsap.from(letters, { yPercent: 70, rotate: () => gsap.utils.random(-26, 26), opacity: 0, duration: 0.75, ease: 'back.out(1.8)', stagger: 0.032, scrollTrigger: at('top 48%') })
      gsap.from([$('.proj__line', p), $('.demo', p), $('.proj__links', p)], { y: 70, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.09, scrollTrigger: at('top 46%') })
      if (all[i + 1] && matchMedia('(min-width:1000px) and (min-height:700px)').matches) gsap.to($('.proj__in', p), { scale: 0.86, y: -70, rotate: dir * 1.6, ease: 'none', scrollTrigger: { trigger: all[i + 1].previousElementSibling, start: 'top bottom', end: 'top 60px', scrub: true } })
    })
    gsap.from('.me', { rotate: 14, y: 90, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top 80%', end: 'center 60%', scrub: 1 } })
    gsap.from('.card', { rotate: 5, y: 140, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 85%', end: 'center 65%', scrub: 1 } })
    $$('main h2').filter((h) => !h.closest('.stage,.meaning')).forEach((h) => gsap.from(split(h, 'word'), { yPercent: 60, rotate: 5, opacity: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.07, scrollTrigger: { trigger: h, start: 'top 88%' } }))
    $$('.rows li').forEach((r) => gsap.from([...r.children], { y: 40, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: r, start: 'top 96%' } }))
    $$('.minis').forEach((r) => gsap.from($$('img', r), { y: -90, rotate: 50, opacity: 0, duration: 0.7, ease: 'back.out(1.5)', stagger: 0.09, scrollTrigger: { trigger: r, start: 'top 90%' } }))
    addEventListener('load', () => ScrollTrigger.refresh())
  }

  // Stamp drawings only move while their page is on screen, and tilt towards the pointer
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { threshold: 0.25 })
  $$('.proj').forEach((p) => seen.observe(p))
  if (!still) for (const [area, target] of [...$$('.proj').map((p) => [p, $('.proj__stamp', p)]), [$('.about'), $('.me')]]) area.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return
    const b = target.getBoundingClientRect(), c = (v) => Math.max(-0.8, Math.min(0.8, v))
    target.style.setProperty('--tx', c((e.clientX - b.left - b.width / 2) / innerWidth * 1.6).toFixed(3)); target.style.setProperty('--ty', c((e.clientY - b.top - b.height / 2) / innerHeight * 1.4).toFixed(3))
  })

  // A strip of small stamps on the side shows where you are in the projects
  {
    const rail = document.createElement('nav'), stack = $('.stack'); rail.className = 'rail'; rail.setAttribute('aria-label', 'Jump to a project')
    rail.innerHTML = $$('.proj').map((p) => { const id = p.previousElementSibling.id; return `<a href="#${id}" aria-label="${$('h3', p).getAttribute('aria-label') || $('h3', p).textContent}"><img src="/assets/stamps/${id}.webp" alt=""></a>` }).join('')
    document.body.append(rail); const dots = [...rail.children], marks = $$('.stack .anchor')
    const place = () => { const b = stack.getBoundingClientRect(); rail.classList.toggle('show', b.top < innerHeight * 0.4 && b.bottom > innerHeight * 0.9); let n = 0; marks.forEach((m, i) => { if (m.getBoundingClientRect().top < innerHeight * 0.5) n = i }); dots.forEach((a, i) => a.classList.toggle('on', i === n)) }
    addEventListener('scroll', place, { passive: true }); place()
  }

  // The meaning of the name: start inside a letter, pull back until the word appears
  {
    const box = $('.meaning'), cv = $('canvas', box), ctx = cv.getContext('2d'), text = $('.meaning__text'), art = new Image(), WORD = 'सहर्ष', F = 200
    let W, H, d, stem, mid, wide, last = -1
    const measure = () => {   // find the roomiest spot inside the letters, so the first frame is all picture
      const c = document.createElement('canvas'); c.width = 640; c.height = 420
      const x = c.getContext('2d', { willReadFrequently: true }); x.font = `${F}px "Rozha One"`; x.fillText(WORD, 40, 290)
      const a = x.getImageData(0, 0, 640, 420).data, D = new Float32Array(640 * 420); let l = 640, r = 0, t = 420, b = 0; stem = { r: 0 }
      for (let j = 1; j < 420; j++) for (let i = 1; i < 639; i++) { const n = j * 640 + i; if (a[n * 4 + 3] > 128) { D[n] = Math.min(D[n - 1], D[n - 640], D[n - 641], D[n - 639]) + 1; l = Math.min(l, i); r = Math.max(r, i); t = Math.min(t, j); b = Math.max(b, j); if (D[n] > stem.r * 2) stem = { r: D[n] / 2, x: i - 40, y: j - 290 - D[n] / 2 } } }
      mid = { x: (l + r) / 2 - 40, y: (t + b) / 2 - 290 }; wide = r - l
    }
    const size = () => { d = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; last = -1 }
    const draw = () => {
      const r = box.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight || !stem || !art.naturalWidth) return
      const p = motion ? Math.max(0, Math.min(1, -r.top / (r.height - H))) : 1
      if (Math.abs(p - last) < 1e-5) return
      last = p
      const q = Math.min(1, p / 0.72), e = 1 - Math.pow(1 - q, 1.7), end = Math.min(W * 0.82 / wide, H * 0.0027), start = Math.hypot(W, H) / 2 / stem.r * 1.25
      const s = Math.exp(Math.log(start) + (Math.log(end) - Math.log(start)) * e), k = Math.max(0, (s - end) / (start - end)), f = Math.pow(k, 0.25)
      const fx = mid.x + (stem.x - mid.x) * f, fy = mid.y + (stem.y - mid.y) * f
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H); ctx.save()
      ctx.translate(W / 2, H * (0.5 - 0.09 * (1 - f))); ctx.scale(s, s); ctx.translate(-fx, -fy)
      ctx.font = `${F}px "Rozha One"`; ctx.fillStyle = '#171B24'; ctx.fillText(WORD, 0, 0); ctx.restore()
      ctx.globalCompositeOperation = 'source-in'
      const z = Math.min(Math.max(W / art.naturalWidth, H / art.naturalHeight) * 1.5, wide * s * 1.3 / art.naturalWidth), iw = art.naturalWidth * z, ih = art.naturalHeight * z
      const slack = 1 - e; ctx.drawImage(art, (W - iw) * (0.5 - 0.3 * slack), H * (0.5 - 0.09 * (1 - f)) - ih * (0.5 + 0.12 * slack), iw, ih)
      ctx.globalCompositeOperation = 'source-over'
      const o = Math.max(0, Math.min(1, (p - 0.66) / 0.14)); text.style.opacity = o; text.style.transform = `translateY(${(1 - o) * 40}px)`
    }
    art.onload = draw; art.src = '/assets/mosaic.webp'
    document.fonts.load(`${F}px "Rozha One"`, WORD).then(() => { measure(); size(); (function loop() { draw(); requestAnimationFrame(loop) })() })
    addEventListener('resize', size)
  }

  // A paper plane flies down the page and lands on the postcard
  if (motion) {
    const box = $('.route'), NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path')
    svg.setAttribute('aria-hidden', 'true'); box.prepend(svg)
    const plane = document.createElementNS(NS, 'g')
    plane.innerHTML = '<g transform="scale(1.35)"><path d="M34 0L-22-20L-12 0L-22 20Z" fill="#fff"/><path d="M34 0L-12 0L-22 20Z" fill="#D5DDE5"/><path d="M34 0L-12 0L-16 9L-6 5Z" fill="#8F9BA8"/><path d="M-22-20L-14-17L-6-0L-12 0Z" fill="#CC3A14"/><path d="M34 0L-22-20L-12 0L-22 20Z" fill="none" stroke="#171B24" stroke-width="1.6" stroke-linejoin="round"/></g>'
    let table = [], total = 0, L = 0, dashes = []
    const build = () => {
      const o = box.getBoundingClientRect(), W = o.width, at = (s) => { const b = $(s).getBoundingClientRect(); return { y: b.top - o.top, h: b.height, x: b.left - o.left, w: b.width } }
      const a = at('.about'), r = at('.rules'), s = at('.skills'), k = at('.maker'), card = $('.card'), wrap = card.offsetParent, c = { x: wrap.offsetLeft + card.offsetWidth - (W < 1000 ? 74 : 190), y: wrap.offsetTop + card.offsetTop - 27 }, small = W < 1000, e = small ? 0.955 : 0.968
      const gap = at('.skills__list').x - (small ? -W * 0.9 : 46), mid = small ? W * 0.95 : W * 0.5
      const P = [[W * 0.62, a.y - 60], [W * e, a.y + 90], [W * 0.978, a.y + a.h * 0.8], [mid, a.y + a.h - 70]]
      if (!small) P.push([W * 0.44, a.y + a.h + 6], [W * 0.5, a.y + a.h - 74], [W * 0.57, a.y + a.h + 10])   // a loop
      P.push([mid, r.y + r.h * 0.42], [mid, r.y + r.h * 0.9], [small ? W * 0.95 : gap, s.y + 120], [small ? W * 0.95 : gap, s.y + s.h * 0.62], [W * (small ? 0.955 : 0.44), k.y + 70], [W * (small ? 0.955 : 0.44), k.y + k.h - 60], [W * (small ? 0.72 : 0.7), c.y - 210], [c.x - 90, c.y - 60], [c.x, c.y])
      let D = `M${P[0]}`
      for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2; D += `C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2}` }
      path.setAttribute('d', D); total = path.getTotalLength(); table = []; let far = -1e9
      for (let l = 0; l <= total; l += 8) { far = Math.max(far, path.getPointAtLength(l).y); table.push(far) }
      dashes = []; svg.replaceChildren()
      for (let l = 40; l < total - 30; l += 26) {
        const p = path.getPointAtLength(l), q = path.getPointAtLength(l + 11), n = document.createElementNS(NS, 'line')
        for (const [k, v] of [['x1', p.x], ['y1', p.y], ['x2', q.x], ['y2', q.y], ['class', 'dash'], ['stroke', (p.y > r.y && p.y < r.y + r.h) || p.y > s.y + s.h ? '#F7B41A' : '#CC3A14']]) n.setAttribute(k, v)
        svg.append(n); dashes.push([l, n])
      }
      svg.append(plane)
    }
    addEventListener('load', build); new ResizeObserver(build).observe(box)
    gsap.ticker.add(() => {
      const o = box.getBoundingClientRect()
      if (!total || o.top > innerHeight * 1.2 || o.bottom < 0) return
      const end = o.bottom - innerHeight < 160 ? 1e9 : innerHeight * 0.55 - o.top
      let i = table.findIndex((y) => y >= end); if (i < 0) i = table.length - 1
      L += Math.max(-26, Math.min(26, (i * 8 - L) * 0.09))
      const p = path.getPointAtLength(L), q = path.getPointAtLength(Math.min(total, L + 6)), b = path.getPointAtLength(Math.max(0, L - 6))
      plane.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y - b.y, q.x - b.x) * 57.3}) scale(${box.offsetWidth < 1000 ? 0.68 : 1})`)
      for (const [l, n] of dashes) n.classList.toggle('in', l < L - 44)
    })
  }

  $$('[data-case]').forEach((b) => b.addEventListener('click', () => { $('#case-' + b.dataset.case).showModal(); lenis?.stop() }))
  $$('dialog.case').forEach((d) => {
    d.addEventListener('close', () => lenis?.start())
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.case__x')) d.close() })
  })

  $('.card').addEventListener('submit', (e) => {
    e.preventDefault()
    const from = $('#pc-from').value.trim(), body = $('#pc-msg').value.trim() + (from ? `\n\n${from}` : '')
    const send = () => { location.href = `mailto:saharshkumar92@gmail.com?subject=${encodeURIComponent('A postcard' + (from ? ' from ' + from : ' from your website'))}&body=${encodeURIComponent(body)}` }
    if (!motion) { send(); return }
    gsap.timeline().fromTo('.card .postmark', { scale: 2.4, opacity: 0, rotate: 10 }, { scale: 1, opacity: 0.9, rotate: -14, duration: 0.28, ease: 'power4.in' }).to('.card', { y: 6, rotate: -0.6, duration: 0.07, yoyo: true, repeat: 1 }).add(send, '+=0.45')
  })

  // Latest pushes, straight from GitHub. The block stays hidden if the request fails.
  const feed = $('.feed')
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return
    io.disconnect()
    fetch('https://api.github.com/users/saharshkumar7/repos?sort=pushed&per_page=12').then((r) => (r.ok ? r.json() : [])).then((list) => {
      const ago = (d) => { const n = Math.floor((Date.now() - new Date(d)) / 864e5); return n < 1 ? 'today' : n === 1 ? 'yesterday' : n < 30 ? `${n} days ago` : new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) }
      const own = list.filter((r) => !r.fork && r.name !== 'saharshkumar7').slice(0, 5)
      if (!own.length) return
      $('ul', feed).replaceChildren(...own.map((r) => { const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span'); a.href = r.html_url; a.textContent = r.name === 'saharshkumar7.github.io' ? 'This website' : r.name; s.textContent = ago(r.pushed_at); li.append(a, s); return li }))
      feed.hidden = false; if (motion) ScrollTrigger.refresh()
    }).catch(() => {})
  }, { rootMargin: '600px' }).observe($('#skills'))
})()
