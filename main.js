// Page behaviour: smooth scroll, stacked project pages, dialogs, postcard, GitHub feed.
;(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const { gsap, ScrollTrigger, Lenis } = window
  const motion = !!(gsap && ScrollTrigger) && !still
  let lenis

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
      if (all[i + 1] && matchMedia('(min-width:1000px) and (min-height:700px)').matches) gsap.to($('.proj__in', p), { scale: 0.9, y: -50, ease: 'none', scrollTrigger: { trigger: all[i + 1].previousElementSibling, start: 'top bottom', end: 'top 60px', scrub: true } })
    })
    gsap.from('.me', { rotate: 14, y: 90, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top 80%', end: 'center 60%', scrub: 1 } })
    gsap.from('.card', { rotate: 5, y: 140, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 85%', end: 'center 65%', scrub: 1 } })
    addEventListener('load', () => ScrollTrigger.refresh())
  }

  $$('[data-case]').forEach((b) => b.addEventListener('click', () => { $('#case-' + b.dataset.case).showModal(); lenis?.stop() }))
  $$('dialog.case').forEach((d) => {
    d.addEventListener('close', () => lenis?.start())
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.case__x')) d.close() })
  })

  $('.card').addEventListener('submit', (e) => {
    e.preventDefault()
    const from = $('#pc-from').value.trim(), body = $('#pc-msg').value.trim() + (from ? `\n\n${from}` : '')
    location.href = `mailto:saharshkumar92@gmail.com?subject=${encodeURIComponent('A postcard' + (from ? ' from ' + from : ' from your website'))}&body=${encodeURIComponent(body)}`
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
