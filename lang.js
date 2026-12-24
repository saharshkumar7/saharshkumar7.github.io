// The portfolio in Hindi. Runs before main.js so headings are translated before they are animated.
// Share the Hindi version with ?lang=hi
;(() => {
  const btn = document.querySelector('.nav__lang'), root = document.documentElement
  const A = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`
  const line = (id) => `#${id} + .proj .proj__line`
  const HI = [
    ['.nav a[href="#work"]', 'काम'], ['.nav a[href="#about"]', 'परिचय'], ['.nav a[href="#skills"]', 'हुनर'], ['.nav a[href="#contact"]', 'मुझे लिखें'],
    ['.hero__row p', 'भारत से एक छात्र डेवलपर। मैं ऐसे ऐप बनाता हूँ जो ठगी वाली कॉल पकड़ते हैं, दवा के लेबल पढ़कर सुनाते हैं और स्कूल के गेट सुरक्षित बनाते हैं।'],
    ['.hero__cta .btn', 'मेरा काम देखें'], ['.hero__cta .link', 'मुझे लिखें'],
    ['.sheet-head h2', 'बारह प्रोजेक्ट, एक शीट'], ['.sheet-head p', 'सब लाइव हैं और हर एक का डेमो नीचे है। डेमो आज़माइए, उसका टिकट आपका।'],
    [line('kinshield'), 'अगर कोई अजनबी दादी को बातों में फँसाकर पैसे भेजने को कहे, तो पहले परिवार के किसी भरोसेमंद की हाँ चाहिए। KinShield परिवार के फ़ोन और बैंक को एक ढाल बनाता है। अक्षत सरकार और आरुष के साथ बनाया।'],
    [line('moleprint'), 'परीक्षा का पेपर फ़ोटो बनकर लीक हो, तो हर कॉपी एक जैसी दिखती है। Moleprint हर कॉपी में शब्दों को ज़रा-सा खिसकाकर एक गुप्त निशान छिपाता है, फिर उसे पढ़कर बताता है कि कॉपी किसकी थी।'],
    [line('freelunch'), 'दुकान के तीन मामूली नियम मिलकर हमेशा के लिए मुफ़्त का पैसा बना सकते हैं। Freelunch वह चक्कर ढूँढता है, एक लाइन का हल लिखता है और साबित करता है कि रास्ता बंद है।'],
    [line('originlock'), 'AI एजेंट के लिए पहरेदार। यह संदेश के शब्द नहीं, दो बातें जाँचता है: पता किसने दिया, और अंदर किसका डेटा है।'],
    [line('babelcontrol'), 'कोडिंग एजेंट के लिए भाषा-मुक्त जाँच और पहरा। अंग्रेज़ी, हिंदी या हिंग्लिश — टिप्पणी जो भी हो, AegisGuard उसे AST, syscall और 3 ms से कम वाले INT8 ONNX से पकड़ता है।'],
    [line('rakshak-v2'), 'कॉल, संदेश, लिंक और UPI कोड में ठगी जाँचता है, फिर जवाब हिंदी या अंग्रेज़ी में बोलकर बताता है।'],
    [line('halfsecond'), 'स्कूल के गेट का कुछ मिनट का वीडियो बनाइए। यह लोगों और गाड़ियों के बीच हर बाल-बाल बचने का पल ढूँढता है और बताता है कि पहले क्या ठीक करें।'],
    [line('labellens'), 'कैमरा दवा की पत्ती या खाने के पैकेट पर रखिए। यह बारीक अक्षर पढ़कर सुनाता है और एक्सपायरी या छिपी चीनी की चेतावनी देता है।'],
    [line('rxmunshi'), 'दवा की दुकानों के लिए AI मुंशी। यह बिल की गलतियाँ और एक्सपायर होता माल पकड़ता है, हल तैयार करता है और मालिक की हाँ का इंतज़ार करता है।'],
    [line('khadya-disha'), 'अपने खाने के कारोबार के बारे में हिंदी, हिंग्लिश या अंग्रेज़ी में बताइए। यह बताता है कि कौन-सा FSSAI लाइसेंस चाहिए, और नियम भी दिखाता है।'],
    [line('moneywise'), 'छात्रों के लिए जेबखर्च का हिसाब। जैसे दोस्त को लिखते हैं वैसे लिखिए, खर्च दर्ज हो जाएगा।'],
    [line('apple-at-50'), 'Apple के पचास साल, स्क्रॉल में। सिर्फ़ HTML, CSS और JavaScript से बना एक अनौपचारिक फ़ैन प्रोजेक्ट।'],
    ['.meaning h2', 'सहर्ष यानी “खुशी-खुशी”'], ['.meaning p', 'यह मेरा नाम है, और मेरे काम करने का तरीका भी।'],
    ['.list h2', 'पूरी सूची'], ['.list .note', `Rakshak का पहला संस्करण भी ${A('https://saharshkumar7.github.io/Rakshak/', 'अब तक ऑनलाइन')} है।`],
    ['.about h2', 'मैं अपने आसपास के लोगों के लिए बनाता हूँ'],
    ['.about .big', 'ठगों की कॉल हमारे दादा-दादी तक पहुँचती है। एक्सपायरी की तारीख इतनी छोटी छपती है कि पढ़ी नहीं जाती। सुबह आठ बजे स्कूल के गेट पर अफ़रा-तफ़री रहती है। मैं छात्र हूँ, सब कुछ ठीक नहीं कर सकता, पर कुछ काम का ज़रूर बना सकता हूँ।'],
    ['.about .big + .big', 'मैं AI, वेब, ऐप और रोबोटिक्स पर काम करता हूँ, और मुझे हैकाथॉन की डेडलाइन में बनाना पसंद है।'],
    ['.about dl div:nth-child(1) dt', 'ठिकाना'], ['.about dl div:nth-child(2) dt', 'इनके लिए बनाया'], ['.about dl div:nth-child(3) dt', 'यहाँ मिलिए'],
    ['.rules h2', 'मेरे चार नियम'],
    ['.rules li:nth-child(1) h3', 'सब आपके फ़ोन पर चलता है'], ['.rules li:nth-child(1) p', 'HalfSecond वीडियो और LabelLens लेबल ब्राउज़र के अंदर ही देखते हैं। वीडियो और फ़ोटो आपके फ़ोन में ही रहते हैं।'],
    ['.rules li:nth-child(2) h3', 'आपकी भाषा बोलता है'], ['.rules li:nth-child(2) p', 'जिनके लिए मैं बनाता हूँ, उनमें से कई आसानी से अंग्रेज़ी नहीं पढ़ते। इसलिए ऐप बोलते हैं, और हिंदी में बोलते हैं।'],
    ['.rules li:nth-child(3) h3', 'वजह भी बताता है'], ['.rules li:nth-child(3) p', 'सिर्फ़ फ़ैसला काफ़ी नहीं। उसके पीछे का ठगी वाला वाक्य, नियम या सबूत भी दिखता है।'],
    ['.rules li:nth-child(4) h3', 'फ़ैसला इंसान का'], ['.rules li:nth-child(4) p', 'RxMunshi दावा तैयार कर सकता है, भेज नहीं सकता। हर कदम पर मालिक की हाँ ज़रूरी है।'],
    ['.skills h2', 'क्या इस्तेमाल करता हूँ, और कहाँ किया'], ['.skills__head > p', 'हर हुनर के साथ उन प्रोजेक्ट के टिकट हैं जिनमें वह काम आया।'], ['.feed h3', 'GitHub से ताज़ा'],
    ['.maker h2', 'अब अपना टिकट बनाइए'], ['.maker .big', 'यहाँ हर प्रोजेक्ट का अपना टिकट है। एक आपका भी हो सकता है। जो मन करे, बनाइए।'],
    ['.maker__label', 'टिकट पर नाम'], ['[data-mk=stick]', 'पोस्टकार्ड पर चिपकाएँ'], ['[data-mk=save]', 'मेरा टिकट डाउनलोड करें'], ['[data-mk=undo]', 'वापस लें'], ['[data-mk=clear]', 'साफ़ करें'],
    ['.contact h2', 'मुझे पोस्टकार्ड भेजिए'], ['label[for=pc-msg]', 'आपका संदेश'], ['label[for=pc-from]', 'भेजने वाले'], ['.card .btn', 'डाक में डालें'],
    ['.contact__alt:not(.contact__own)', `“डाक में डालें” दबाने पर आपका ईमेल ऐप संदेश के साथ खुलेगा। या मुझसे ${A('https://www.linkedin.com/in/saharshkumar7', 'LinkedIn')} और ${A('https://github.com/saharshkumar7', 'GitHub')} पर मिलिए।`],
    ['footer a:nth-of-type(1)', 'यह साइट कैसे बनी'], ['footer a:nth-of-type(2)', 'वापस ऊपर'],
  ]
  document.querySelectorAll('.proj').forEach((p) => {
    const id = '#' + p.previousElementSibling.id + ' + .proj .proj__links ', name = p.querySelector('h3').textContent
    HI.push([id + '.btn', name + ' खोलें'], [id + '[data-case]', 'यह कैसे काम करता है'], [id + 'a.link', 'कोड'])
  })
  const items = HI.map(([s, hi]) => { const el = document.querySelector(s); if (!el) console.warn('No match for', s); return el && { el, hi, en: el.innerHTML } }).filter(Boolean)

  const set = (hi, save) => {
    for (const i of items) { i.el.innerHTML = hi ? i.hi : i.en; i.el.removeAttribute('aria-label') }
    root.lang = hi ? 'hi' : 'en-IN'
    btn.textContent = hi ? 'English' : 'हिंदी'; btn.lang = hi ? 'en' : 'hi'
    btn.setAttribute('aria-label', hi ? 'Read this site in English' : 'यह साइट हिंदी में पढ़ें')
    document.querySelector('#pc-msg').placeholder = hi ? 'सहर्ष, मेरे पास एक आइडिया है…' : 'Hi Saharsh, I have an idea…'
    document.querySelector('#pc-from').placeholder = hi ? 'आपका नाम' : 'Your name'
    if (save) { try { localStorage.setItem('sk-lang', hi ? 'hi' : 'en') } catch {} ; dispatchEvent(new Event('resize')); window.ScrollTrigger?.refresh() }
  }
  let start = new URLSearchParams(location.search).get('lang')
  if (!start) { try { start = localStorage.getItem('sk-lang') } catch {} }
  if (start === 'hi') set(true); else set(false)
  btn.addEventListener('click', () => set(root.lang !== 'hi', true))
})()
