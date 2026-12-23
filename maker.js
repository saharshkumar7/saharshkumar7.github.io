// "Make your own stamp": draw on it, name it, download it or stick it on the postcard. Nothing is uploaded.
;(() => {
  const box = document.querySelector('.maker')
  if (!box) return
  const $ = (s) => box.querySelector(s), $$ = (s) => [...box.querySelectorAll(s)]
  const cv = $('canvas'), x = cv.getContext('2d'), name = $('#mk-name')
  const layer = document.createElement('canvas'), art = layer.getContext('2d')
  cv.width = layer.width = 880; cv.height = layer.height = 1080
  let ground = '#F7B41A', pen = '#171B24', width = 9, pattern = 'rays', strokes = [], live = null
  const dark = (c) => { const n = parseInt(c.slice(1), 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 128 }

  // Drawn in the same 400 by 500 units as the real stamps, with a 20 unit margin
  const paint = (c) => {
    c.setTransform(2, 0, 0, 2, 40, 40); c.clearRect(-20, -20, 440, 540)
    c.fillStyle = '#FDFDFB'; c.fillRect(0, 0, 400, 500)
    c.save(); c.beginPath(); c.rect(21, 21, 358, 458); c.clip()
    c.fillStyle = ground; c.fillRect(21, 21, 358, 458)
    c.fillStyle = c.strokeStyle = dark(ground) ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.3)'
    if (pattern === 'rays') for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18; c.beginPath(); c.moveTo(200, 215); c.arc(200, 215, 420, a, a + Math.PI / 36); c.fill() }
    if (pattern === 'rings') { c.lineWidth = 1.8; for (let r = 30; r < 330; r += 11) { c.beginPath(); c.arc(200, 215, r, 0, 7); c.stroke() } }
    if (pattern === 'dots') for (let j = 0; j < 34; j++) for (let i = 0; i < 27; i++) { c.beginPath(); c.arc(28 + i * 14 + (j % 2) * 7, 28 + j * 14, 2.2, 0, 7); c.fill() }
    c.lineCap = c.lineJoin = 'round'
    for (const s of strokes) {
      c.strokeStyle = s.c; c.lineWidth = s.w; c.beginPath(); c.moveTo(...s.p[0])
      if (s.p.length === 1) c.lineTo(s.p[0][0] + 0.1, s.p[0][1])
      for (let i = 1; i < s.p.length; i++) { const a = s.p[i - 1], b = s.p[i]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }
      c.stroke()
    }
    c.restore()
    c.fillStyle = dark(ground) ? '#fff' : '#171B24'
    c.font = '600 15px "Anek Latin"'; c.textAlign = 'left'; c.fillText('One of one', 36, 47)
    c.textAlign = 'right'; c.fillText(new Date().getFullYear(), 364, 47); c.textAlign = 'left'
    c.fillText('Made at saharshkumar7.github.io', 37, 466)
    const text = name.value.trim() || 'Your name'
    let size = 46
    do { c.font = size + 'px "Rozha One"'; size -= 2 } while (c.measureText(text).width > 328 && size > 16)
    c.fillText(text, 35, 438)
    if (!strokes.length) { c.textAlign = 'center'; c.font = '34px "Rozha One"'; c.globalAlpha = 0.55; c.fillText('Draw here', 200, 225); c.globalAlpha = 1 }
    c.globalCompositeOperation = 'destination-out'
    for (let i = 10; i < 400; i += 20) for (const y of [0, 500]) { c.beginPath(); c.arc(i, y, 6, 0, 7); c.fill() }
    for (let i = 10; i < 500; i += 20) for (const y of [0, 400]) { c.beginPath(); c.arc(y, i, 6, 0, 7); c.fill() }
    c.globalCompositeOperation = 'source-over'
  }
  let queued = false
  const draw = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => { queued = false; paint(art); x.clearRect(0, 0, 880, 1080); x.drawImage(layer, 0, 0); $('[data-mk=undo]').disabled = $('[data-mk=clear]').disabled = !strokes.length })
  }

  const at = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 440 - 20, (e.clientY - b.top) / b.height * 540 - 20] }
  cv.addEventListener('pointerdown', (e) => { if (e.button) return; cv.setPointerCapture(e.pointerId); live = { c: pen, w: width, p: [at(e)] }; strokes.push(live); draw() })
  cv.addEventListener('pointermove', (e) => { if (!live) return; for (const m of e.getCoalescedEvents?.() || [e]) live.p.push(at(m)); draw() })
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { live = null })

  box.addEventListener('change', (e) => {
    const { name: n, value: v } = e.target
    if (n === 'mk-ground') ground = v
    if (n === 'mk-pen') pen = v
    if (n === 'mk-pattern') pattern = v
    if (n === 'mk-width') width = +v
    draw()
  })
  name.addEventListener('input', draw)
  $('[data-mk=undo]').addEventListener('click', () => { strokes.pop(); draw() })
  $('[data-mk=clear]').addEventListener('click', () => { strokes = []; draw() })
  $('[data-mk=save]').addEventListener('click', () => { paint(art); const a = document.createElement('a'); a.download = 'my-stamp.png'; a.href = layer.toDataURL('image/png'); a.click() })
  $('[data-mk=stick]').addEventListener('click', () => {
    paint(art)
    const stamp = document.querySelector('.card__stamp')
    stamp.src = layer.toDataURL('image/png')
    document.querySelector('.contact__own').hidden = false
    if (name.value.trim() && !document.querySelector('#pc-from').value) document.querySelector('#pc-from').value = name.value.trim()
    document.querySelector('.nav a[href="#contact"]').click()
    stamp.animate([{ transform: 'scale(2.6) rotate(-30deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 1200, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'backwards' })
  })
  document.fonts.load('46px "Rozha One"').then(draw); draw()
})()
