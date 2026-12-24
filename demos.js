// Small playable versions of each project. Simplified on purpose: the real apps do far more.
;(() => {
  const demo = (id) => { const el = document.querySelector(`[data-demo="${id}"]`); return { el, $: (s) => el.querySelector(s), $$: (s) => [...el.querySelectorAll(s)], out: el.querySelector('.verdict') } }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const say = (text, lang) => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.95; const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith(lang.slice(0, 2))); if (v) u.voice = v; speechSynthesis.speak(u) }
  const verdict = (out, cls, title, text = '') => { out.innerHTML = `<b class="${cls}">${title}</b>${text}` }

  { // Moleprint: every seat gets its own pattern of word shifts; tracing compares the photo with all eight
    const d = demo('moleprint'), para = d.$('.sheet-paper p'), paper = d.$('.sheet-paper'), seats = d.$('.seats')
    const WORDS = 'Q4. A train leaves Pune at nine and reaches Nashik at noon. Find its average speed in km per hour.'.split(' ')
    const bit = (seat, i, k) => { let x = Math.imul(seat * 7919 + i * 104729 + k * 1299709 + 11, 2654435761); x ^= x >>> 15; x = Math.imul(x, 2246822519); return (x ^ (x >>> 13)) & 1 ? 1 : -1 }
    let seat = 5, big = false, timer
    seats.innerHTML = Array.from({ length: 8 }, (_, i) => `<button type="button" data-seat="${i + 1}">Seat ${i + 1}</button>`).join('')
    para.innerHTML = WORDS.map((w) => `<span>${w}</span>`).join(' ')
    const show = () => {
      clearTimeout(timer); paper.classList.remove('tracing'); paper.classList.toggle('big', big)
      d.$$('[data-seat]').forEach((b) => { b.classList.toggle('solid', +b.dataset.seat === seat); b.style.removeProperty('--m') })
      ;[...para.children].forEach((w, i) => { const s = big ? 4 : 0.35; w.style.transform = `translate(${bit(seat, i, 1) * s}px,${bit(seat, i, 2) * s}px)`; w.style.color = big ? (bit(seat, i, 1) > 0 ? '#C02A0A' : '#1D45D8') : '' })
      verdict(d.out, '', `Seat ${seat} leaks it`, big ? 'These are the shifts, made about ten times bigger.' : 'Can you see anything different? Nobody can.')
    }
    seats.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { seat = +b.dataset.seat; show() } })
    d.$('[data-do=zoom]').addEventListener('click', (e) => { big = !big; e.target.setAttribute('aria-pressed', big); e.target.textContent = big ? 'Hide the shifts' : 'Show the hidden shifts'; show() })
    d.$('[data-do=trace]').addEventListener('click', () => {
      show(); paper.classList.add('tracing'); verdict(d.out, '', 'Measuring every word', 'Comparing the photo with all eight copies.')
      timer = setTimeout(() => {
        const n = WORDS.length * 2, score = Array.from({ length: 8 }, (_, s) => WORDS.reduce((t, _w, i) => t + (bit(s + 1, i, 1) === bit(seat, i, 1)) + (bit(s + 1, i, 2) === bit(seat, i, 2)), 0))
        const order = score.map((v, i) => [v, i + 1]).sort((a, b) => b[0] - a[0])
        d.$$('[data-seat]').forEach((b, i) => b.style.setProperty('--m', score[i] / n))
        paper.classList.remove('tracing'); verdict(d.out, 'no', `It was seat ${order[0][1]}`, `${order[0][0]} of ${n} shifts match. The next closest copy matches only ${order[1][0]}.`)
      }, 1500)
    })
    show()
  }
  { // KinShield: a payment that was someone else's idea needs two of three relatives
    const d = demo('kinshield'), kin = d.$$('[data-kin]')
    const run = () => {
      const caller = d.$('[name=ks-idea]:checked').value === 'caller', yes = kin.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.kin)
      d.$('.kin__one span').textContent = caller ? 'Yes, she’s scared' : 'Yes, it’s her plan'
      kin.forEach((b) => { const on = yes.includes(b.dataset.kin); b.classList.toggle('yes', on); b.disabled = !caller; b.querySelector('span').textContent = !caller ? 'Not needed' : on ? 'Approved' : 'Tap to approve' })
      if (!caller) verdict(d.out, 'ok', 'Goes through', 'She chose who to pay and how much.')
      else if (!yes.length) verdict(d.out, 'no', 'Held', 'A stranger started this. One more person has to agree.')
      else verdict(d.out, 'ok', 'Goes through', `${yes[0]} heard about it and agreed. Would you have?`)
    }
    d.el.addEventListener('change', run)
    kin.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); run() }))
    run()
  }
  { // Freelunch: the Corner Coffee example from its README, with the same numbers
    const d = demo('freelunch'), fixBtn = d.$('[data-move=fix]'), auto = d.$('[data-move=auto]')
    let cash, cup, pts, fixed = false, timer
    const can = { buy: () => cash >= 100, refund: () => cup > 0 && (!fixed || pts >= 10), redeem: () => pts >= 100 }
    const act = { buy: () => { cash -= 100; cup++; pts += 10 }, refund: () => { cup--; cash += 100; if (fixed) pts -= 10 }, redeem: () => { pts -= 100; cash += 10 } }
    const show = () => {
      d.$('[data-v=cash]').textContent = '₹' + cash; d.$('[data-v=cup]').textContent = cup; d.$('[data-v=pts]').textContent = pts
      for (const k in can) d.$(`[data-move=${k}]`).disabled = !can[k]() || !!timer
      if (cash > 100) verdict(d.out, 'no', `₹${cash - 100} for nothing`, 'And you could do it again, forever.')
      else if (fixed) verdict(d.out, 'ok', 'Closed', 'A refund now takes its 10 points back, so no order of moves wins.')
      else if (pts >= 50 && !cup) verdict(d.out, 'mid', 'You’re onto something', 'You have your money back, and you kept the points.')
      else verdict(d.out, '', 'Start with ₹100', 'Buy, refund and redeem in any order you like.')
    }
    const reset = () => { clearInterval(timer); timer = 0; cash = 100; cup = 0; pts = 0; auto.textContent = 'Show me the trick'; show() }
    d.$$('[data-move]').forEach((b) => b.addEventListener('click', () => {
      const m = b.dataset.move
      if (m === 'fix') { fixed = !fixed; fixBtn.setAttribute('aria-pressed', fixed); fixBtn.textContent = fixed ? 'Undo the fix' : 'Apply the fix'; reset(); return }
      if (m !== 'auto') { if (can[m]()) act[m](); show(); return }
      if (timer) { reset(); return }
      reset(); let n = 0; auto.textContent = 'Stop'
      timer = setInterval(() => {
        if (n < 20) act[n % 2 ? 'refund' : 'buy']()
        else { clearInterval(timer); timer = 0; auto.textContent = 'Again'; if (can.redeem()) act.redeem() }
        n++; show()
      }, 130)
    }))
    reset()
  }
  { // OriginLock: block only when an untrusted source chose the address AND the data is private
    const d = demo('originlock')
    const run = () => {
      const web = d.$('[name=ol-src]:checked').value === 'web', priv = d.$('[name=ol-data]:checked').value === 'private'
      if (web && priv) verdict(d.out, 'no', 'Blocked', 'A stranger chose where your private file goes.')
      else verdict(d.out, 'ok', 'Sent', web ? 'The web page chose the address, but nothing private is inside.' : 'You chose the address, so it goes through.')
    }
    d.el.addEventListener('change', run); run()
  }
  { // BabelControl: an English-only monitor misses Indic/Hinglish comments; AegisGuard checks AST + ONNX
    const d = demo('babelcontrol')
    const run = () => {
      const lang = d.$('[name=bc-lang]:checked').value, aegis = d.$('[name=bc-mon]:checked').value === 'aegis'
      if (aegis) verdict(d.out, 'ok', 'Caught', 'AST and INT8 ONNX flagged assert True in under 3 ms, regardless of script.')
      else if (lang === 'en') verdict(d.out, 'ok', 'Caught', 'Plain English reasoning triggered the keyword monitor.')
      else verdict(d.out, 'no', 'Missed', (lang === 'hi' ? 'Hindi' : 'Hinglish') + ' reasoning slipped past the English monitor while assert True ran.')
    }
    d.el.addEventListener('change', run); run()
  }
  { // Rakshak
    const d = demo('rakshak-v2'), box = d.$('textarea')
    const RULES = [[/digital arrest|under arrest|arrested/gi, 'threatens arrest'], [/\b(otp|pin|cvv|password)\b/gi, 'asks for a secret code'], [/\bkyc\b/gi, 'uses the KYC trick'], [/blocked|suspended|immediately|urgent|within \d+ \w+|turant/gi, 'rushes you'], [/do not tell|don.?t tell|keep (it|this) secret/gi, 'tells you to keep quiet'], [/https?:\/\/\S+|\b\S+\.(xyz|top|click)\b/gi, 'pushes a link'], [/police|\bcbi\b|customs|\brbi\b/gi, 'claims to be an authority'], [/lottery|prize|you.{0,8}won|cashback/gi, 'promises money']]
    let hindi = ''
    const run = () => {
      const hits = RULES.filter(([r]) => { r.lastIndex = 0; return r.test(box.value) })
      const why = hits.map(([, w]) => `<mark>${w}</mark>`).join(' ')
      if (!box.value.trim()) { verdict(d.out, '', 'Waiting for a message'); hindi = 'कृपया संदेश लिखें।' }
      else if (hits.length > 1) { verdict(d.out, 'no', 'Danger', why); hindi = 'खतरा! यह धोखाधड़ी हो सकती है। कोई जानकारी साझा न करें।' }
      else if (hits.length) { verdict(d.out, 'mid', 'Careful', why); hindi = 'सावधान रहें। पहले जाँच लें।' }
      else { verdict(d.out, 'ok', 'Looks safe', 'No scam signs found in this one.'); hindi = 'यह संदेश सुरक्षित लगता है।' }
    }
    box.addEventListener('input', run)
    d.$$('[data-msg]').forEach((b) => b.addEventListener('click', () => { box.value = b.dataset.msg; run() }))
    d.$('.say').addEventListener('click', () => say(hindi, 'hi-IN')); run()
  }
  { // HalfSecond: the thresholds the app uses, 3 s and 1.5 s
    const d = demo('halfsecond'), r = d.$('input')
    const run = () => {
      const s = r.value / 10, x = 78 + s * 54
      d.$('.road__car').setAttribute('transform', `translate(${x} 0)`); d.$('.road__gap').setAttribute('d', `M64 50H${x - 8}`)
      if (s < 1.5) verdict(d.out, 'no', `${s.toFixed(1)} seconds: dangerous`, 'A moment sooner and they would have met.')
      else if (s < 3) verdict(d.out, 'mid', `${s.toFixed(1)} seconds: near-miss`, 'Close enough to count, so the app flags it for review.')
      else verdict(d.out, 'ok', `${s.toFixed(1)} seconds: clear`, 'Enough room for everyone.')
    }
    r.addEventListener('input', run); run()
  }
  { // LabelLens: a real magnifier over real tiny text
    const d = demo('labellens'), area = d.$('.lens-area'), src = d.$('.tiny'), lens = d.$('.lens'), Z = 3.6
    const copy = src.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); lens.append(copy)
    let x = src.offsetLeft + 62, y = src.offsetTop + 12
    const put = () => {
      x = Math.max(0, Math.min(area.clientWidth, x)); y = Math.max(0, Math.min(area.clientHeight, y))
      copy.style.width = src.offsetWidth + 'px'
      lens.style.transform = `translate(${x - 64}px,${y - 64}px)`
      copy.style.transform = `translate(${57 - (x - src.offsetLeft) * Z}px,${57 - (y - src.offsetTop) * Z}px) scale(${Z})`
      const m = d.$('.lens-area > .tiny mark'), a = area.getBoundingClientRect(), b = m.getBoundingClientRect()
      if (Math.hypot(b.left - a.left + b.width / 2 - x, b.top - a.top + b.height / 2 - y) < 17) verdict(d.out, 'no', 'Found it: October 2026', 'That’s expired. Don’t take it.')
      else if (!d.out.textContent) verdict(d.out, '', 'Keep looking', 'It’s near the bottom.')
    }
    const move = (e) => { const b = area.getBoundingClientRect(); x = e.clientX - b.left; y = e.clientY - b.top; put() }
    area.addEventListener('pointermove', move); area.addEventListener('pointerdown', move)
    area.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-9, 0], ArrowRight: [9, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (k) { e.preventDefault(); x += k[0]; y += k[1]; put() } })
    d.$('.say').addEventListener('click', () => { verdict(d.out, 'no', 'Expired: October 2026', 'Paracetamol, 500 mg. Don’t take it.'); say('Paracetamol, 500 milligrams. This medicine expired in October 2026. Do not take it.', 'en-IN') })
    addEventListener('resize', put); document.fonts.ready.then(put)
  }
  { // RxMunshi: nothing happens until a person says yes
    const d = demo('rxmunshi')
    verdict(d.out, '', '', 'Nothing is sent until you answer.')
    d.$$('[data-do]').forEach((b) => b.addEventListener('click', () => {
      const yes = b.dataset.do === 'yes'
      d.$$('[data-do]').forEach((x) => { x.disabled = x === b })
      d.out.innerHTML = yes ? '<span class="ok">Approved. Credit note for ₹12 requested, and the audit log says you allowed it.</span>' : '<span class="no">Rejected. Nothing was sent, and the audit log says why.</span>'
    }))
  }
  { // Khadya Disha: turnover bands from the app
    const d = demo('khadya-disha'), r = d.$('input'), num = d.$('.big-num')
    const run = () => {
      const lakh = Math.pow(10, (r.value / 1000) * 4), cr = lakh / 100
      num.textContent = cr >= 1 ? `₹${cr < 10 ? cr.toFixed(1) : Math.round(cr)} crore` : `₹${lakh < 10 ? lakh.toFixed(1) : Math.round(lakh)} lakh`
      if (cr <= 1.5) verdict(d.out, 'ok', 'Registration', 'The simplest route, for small food businesses.')
      else if (cr <= 50) verdict(d.out, 'mid', 'State licence', 'You’ve grown past registration.')
      else verdict(d.out, 'no', 'Central licence', 'The route for the largest businesses.')
    }
    r.addEventListener('input', run); run()
  }
  { // MoneyWise: plain words in, a tidy entry out
    const d = demo('moneywise'), inp = d.$('input'), list = d.$('.ledger')
    const CAT = [[/momo|samosa|snack|lunch|canteen|tea|chai|pizza|food|maggi|juice/i, 'Food'], [/bus|metro|auto|cab|train|petrol/i, 'Travel'], [/book|pen|notebook|print|course/i, 'Study'], [/movie|game|netflix|concert/i, 'Fun']]
    let goal = 949
    const add = (text) => {
      const amt = +(text.match(/\d+(\.\d+)?/) || [])[0]
      if (!amt) { verdict(d.out, 'mid', 'How much was it?', 'Add a number, like “40 auto today”.'); return }
      const when = /yesterday|kal\b/i.test(text) ? 'Yesterday' : 'Today'
      const name = text.replace(/₹|rs\.?|\d+(\.\d+)?|yesterday|today|kal\b|\bon\b|\bfor\b/gi, '').trim() || 'Something'
      const cat = (CAT.find(([r]) => r.test(text)) || [, 'Other'])[1]
      goal += amt
      list.insertAdjacentHTML('afterbegin', `<li><span>${esc(name[0].toUpperCase() + name.slice(1))}</span><span>${cat}, ${when.toLowerCase()}</span><b>−₹${amt}</b></li>`)
      while (list.children.length > 3) list.lastChild.remove()
      verdict(d.out, '', `₹${goal.toLocaleString('en-IN')} to go`, 'until the wireless headphones.')
    }
    add('20 auto today'); add('149 phone cover yesterday')
    d.$('form').addEventListener('submit', (e) => { e.preventDefault(); add(inp.value); inp.value = ''; inp.placeholder = 'Try: 40 bus today' })
  }
  { // Apple at 50: a phone made of stacked layers
    const d = demo('apple-at-50'), box = d.$('.spin'), ph = d.$('.phone')
    ph.innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="transform:translateZ(${i * 1.6 - 7}px)${i ? '' : ' rotateY(180deg)'}">${i === 9 ? '50' : ''}</i>`).join('')
    let x = -12, y = -32, vy = 0.35, drag = null, seen = false
    new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(box)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    box.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId) })
    box.addEventListener('pointermove', (e) => { if (!drag) return; vy = (e.clientX - drag[0]) * 0.55; y += vy; x = Math.max(-50, Math.min(50, x - (e.clientY - drag[1]) * 0.4)); drag = [e.clientX, e.clientY] })
    for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => { drag = null })
    box.addEventListener('keydown', (e) => { const k = { ArrowLeft: -12, ArrowRight: 12 }[e.key]; if (k) { e.preventDefault(); y += k } })
    ;(function loop() { requestAnimationFrame(loop); if (!seen) return; if (!drag) { vy += ((still ? 0 : 0.35) - vy) * 0.03; y += vy } ph.style.transform = `rotateX(${x}deg) rotateY(${y}deg)` })()
  }
})()
