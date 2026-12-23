// Small paper-and-post-office sounds, made in the browser. Off until the visitor turns them on.
;(() => {
  const btn = document.querySelector('.nav__sound')
  let ctx, on = false
  const noise = (t, len, type, from, to, gain) => {
    const n = ctx.sampleRate * len, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0)
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n)
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
    s.buffer = b; f.type = type; f.Q.value = 0.8
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len)
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + len)
    s.connect(f).connect(g).connect(ctx.destination); s.start(t)
  }
  const tone = (t, len, from, to, gain, type = 'sine') => {
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len)
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + len)
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len)
  }
  const play = {
    thump: (w = 0) => { const t = ctx.currentTime + w; tone(t, 0.16, 150, 46, 0.5); noise(t, 0.07, 'lowpass', 1500, 300, 0.3) },
    paper: (w = 0) => noise(ctx.currentTime + w, 0.26, 'bandpass', 900, 3800, 0.22),
    coin: (w = 0) => { const t = ctx.currentTime + w; tone(t, 0.12, 1320, 1318, 0.1, 'triangle'); tone(t + 0.08, 0.5, 1980, 1976, 0.1, 'triangle') },
    tick: () => tone(ctx.currentTime, 0.04, 700, 420, 0.08),
  }
  const go = (name, wait) => { if (on && ctx) play[name](wait) }

  btn.addEventListener('click', () => {
    on = !on
    if (on) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); play.thump(); play.coin(0.15) }
    btn.setAttribute('aria-pressed', on)
  })
  // A postmark lands as each project arrives
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { go('paper'); go('thump', 0.3) } }), { threshold: 0.55 })
  document.querySelectorAll('.proj').forEach((p) => seen.observe(p))
  // Collecting a stamp, throwing one, pressing things
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.classList?.contains('fly')) go('paper', Math.random() * 0.4); }))).observe(document.body, { childList: true })
  new MutationObserver(([m]) => { if (m.oldValue?.includes('grabbing') && !document.documentElement.classList.contains('grabbing')) go('paper') }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'], attributeOldValue: true })
  document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b !== btn) go('tick') })
  document.querySelector('[data-demo=moneywise] form').addEventListener('submit', () => go('coin'))
  document.querySelector('.card').addEventListener('submit', () => go('thump', 0.26))
})()
