// Collecting: trying a project's demo earns its stamp. The album is kept in this browser only.
;(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
  const KEY = 'sk-stamps', ids = $$('[data-slot]').map((s) => s.dataset.slot)
  const btn = $('.nav__album'), album = $('#case-album'), save = $('.album__save'), note = $('.album__note')
  const src = (id) => '/assets/stamps/' + id + '.webp'
  let got = []
  try { got = JSON.parse(localStorage.getItem(KEY) || '[]').filter((x) => ids.includes(x)) } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(got)) } catch {} }

  const show = () => {
    const n = got.length, left = ids.length - n
    $('span', btn).textContent = n + '/' + ids.length
    $('img', btn).src = src(got.at(-1) || 'your-idea')
    btn.setAttribute('aria-label', 'Your stamp album, ' + n + ' of ' + ids.length + ' collected')
    $$('[data-slot]').forEach((s) => s.classList.toggle('got', got.includes(s.dataset.slot)))
    $$('.rail a').forEach((a) => a.classList.toggle('got', got.includes(a.hash.slice(1))))
    note.textContent = !n ? 'It’s empty for now. Try any project’s demo and its stamp lands here.'
      : left ? n + ' collected, ' + left + ' to go. Pick an empty space to find that demo.'
      : 'You collected the full set. Download your sheet as a picture.'
    save.disabled = left > 0
  }

  const sticker = (id, left, top, width) => {
    const im = new Image()
    im.src = src(id); im.alt = ''; im.className = 'fly'
    im.style.left = left + 'px'; im.style.top = top + 'px'; im.style.width = width + 'px'
    document.body.append(im)
    return im
  }

  const fly = (id) => {
    const from = $('#' + id + ' + .proj .proj__stamp').getBoundingClientRect(), to = btn.getBoundingClientRect()
    const im = sticker(id, from.left, from.top, from.width)
    const x = to.left + 16 - from.left - from.width / 2, y = to.top + 20 - from.top - from.height / 2
    im.animate([
      { transform: 'none' },
      { transform: `translate(${x * 0.35}px, ${y * 0.35 - 70}px) rotate(-16deg) scale(0.62)`, offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) rotate(200deg) scale(${30 / from.width})` },
    ], { duration: 1000, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => {
      im.remove(); show()
      btn.animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,1.8,.4,1)' })
    }
  }

  // All ten collected: it rains stamps
  const party = () => {
    for (let i = 0; i < 34; i++) {
      const im = sticker(ids[i % ids.length], Math.random() * innerWidth, -160, 46 + Math.random() * 70)
      const drift = (Math.random() - 0.5) * 300, turn = 500 + Math.random() * 700
      im.animate([
        { transform: 'rotate3d(1, 0.6, 0.3, 0deg)' },
        { transform: `translate(${drift}px, ${innerHeight + 340}px) rotate3d(1, 0.6, 0.3, ${turn}deg)` },
      ], { duration: 2600 + Math.random() * 2200, delay: Math.random() * 1100, easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'backwards' }).onfinish = () => im.remove()
    }
  }

  const earn = (e) => {
    const demo = e.target.closest?.('[data-demo]'), id = demo?.dataset.demo
    if (!e.isTrusted || !id || got.includes(id) || !e.target.closest('button, input, textarea, label, .spin, .lens-area')) return
    got.push(id); keep()
    if (motion) fly(id); else show()
    if (got.length < ids.length) return
    if (motion) setTimeout(party, 1000)
    setTimeout(() => { if (!$('dialog[open]')) btn.click() }, motion ? 2600 : 0)
  }
  for (const type of ['click', 'input', 'pointerdown']) document.addEventListener(type, earn)

  $('.album__reset').addEventListener('click', () => { got = []; keep(); show() })
  album.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) album.close() })

  save.addEventListener('click', async () => {
    const w = 440, h = 540, c = document.createElement('canvas'), x = c.getContext('2d')
    c.width = 2530; c.height = 1330
    x.fillStyle = '#EDF1F4'; x.fillRect(0, 0, c.width, c.height)
    x.fillStyle = '#171B24'; x.font = '92px "Rozha One"'; x.fillText('The full set', 72, 142)
    const all = await Promise.all([...ids, 'your-idea'].map((id) => { const im = new Image(); im.src = src(id); return im.decode().then(() => im) }))
    all.forEach((im, i) => x.drawImage(im, 50 + (i % 6) * 402, 185 + Math.floor(i / 6) * 502, w, h))
    const day = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    x.font = '500 34px "Anek Latin"'; x.fillText('Collected on ' + day + ' at saharshkumar7.github.io', 74, 1275)
    const a = document.createElement('a')
    a.download = 'saharsh-kumar-stamps.png'; a.href = c.toDataURL('image/png'); a.click()
  })
  show()
})()
