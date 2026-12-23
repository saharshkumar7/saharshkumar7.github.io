"""Builds one page per project in work/, its share image in assets/og/, and sitemap.xml.
Everything is read from index.html, so edit a project there and run: python tools/pages.py"""
import io, json, os, re, sys, urllib.request
from html import unescape
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\', '/')
BASE = 'https://saharshkumar7.github.io/'
h = open(ROOT + '/index.html', encoding='utf-8').read()
ver = re.search(r'/style\.css(\?v=\d+)', h)[1]
defs = re.search(r'<!--defs-->.*?<!--/defs-->', h, re.S)[0]

css = urllib.request.urlopen(urllib.request.Request('https://fonts.googleapis.com/css?family=Rozha+One', headers={'User-Agent': 'Mozilla/4.0'}), timeout=20).read().decode()
ttf = urllib.request.urlopen(re.search(r'https://[^)]*\.ttf', css)[0], timeout=20).read()
font = lambda s: ImageFont.truetype(io.BytesIO(ttf), s)

P = []
for m in re.finditer(r'<div class="anchor" id="([\w-]+)"></div>\s*<article class="proj" style="([^"]+)".*?</article>', h, re.S):
    k, style, b = m[1], m[2], m[0]
    d = re.search(rf'<dialog class="case" id="case-{k}".*?</dialog>', h, re.S)[0]
    links = re.findall(r'<a class="(?:btn|link)" href="(https://[^"]+)"', b)
    P.append(dict(k=k, style=style, name=re.search(r'<h3 id[^>]*>([^<]+)', b)[1], line=re.search(r'proj__line">(.*?)</p>', b, re.S)[1],
                  stamp=re.search(r'<div class="proj__stamp"[^>]*>.*?</svg><svg class="postmark".*?</svg></div>', b, re.S)[0],
                  cols=re.search(r'<div class="case__cols">.*?</section></div>', d, re.S)[0], live=links[0], code=links[1]))
assert P, 'no projects found'

os.makedirs(ROOT + '/assets/og', exist_ok=True)
for i, p in enumerate(P):
    k, name = p['k'], p['name']
    bg, fg = re.search(r'--bg:(#\w+)', p['style'])[1], re.search(r'--fg:(#\w+)', p['style'])[1]
    fg = '#ffffff' if fg == '#fff' else fg
    og = Image.new('RGB', (1200, 630), bg)
    s = Image.open(f'{ROOT}/assets/stamps/{k}.webp').resize((472, 580), Image.LANCZOS).rotate(4, Image.BICUBIC, expand=True)
    og.paste(s, (30, 2), s)
    dr = ImageDraw.Draw(og); size = 112
    while dr.textlength(name, font(size)) > 610: size -= 4
    dr.text((560, 250), name, fg, font(size), anchor='ls')
    words, row, y = unescape(p['line']).split(), '', 322
    for w in words + ['']:
        if not w or dr.textlength(row + w, font(33)) > 580:
            dr.text((562, y), row.strip(), fg, font(33), anchor='ls'); row = ''; y += 45
            if y > 520: break
        row += w + ' '
    dr.text((562, 585), 'Saharsh Kumar', fg, font(30), anchor='ls')
    og.save(f'{ROOT}/assets/og/{k}.jpg', quality=86)

    nxt = P[(i + 1) % len(P)]
    plain = unescape(re.sub('<[^>]+>', '', p['line'])).replace('"', '&quot;')
    url = f'{BASE}work/{k}/'
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'SoftwareSourceCode', 'name': unescape(name), 'description': plain, 'url': url, 'codeRepository': p['code'], 'image': f'{BASE}assets/og/{k}.jpg', 'author': {'@type': 'Person', 'name': 'Saharsh Kumar', 'url': BASE}}, ensure_ascii=False)
    ext = 'target="_blank" rel="noopener"'
    os.makedirs(f'{ROOT}/work/{k}', exist_ok=True)
    open(f'{ROOT}/work/{k}/index.html', 'w', encoding='utf-8', newline='\n').write(f'''<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name} by Saharsh Kumar</title>
<meta name="description" content="{plain}">
<link rel="canonical" href="{url}">
<meta name="author" content="Saharsh Kumar">
<meta name="theme-color" content="{bg}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{name} by Saharsh Kumar">
<meta property="og:description" content="{plain}">
<meta property="og:image" content="{BASE}assets/og/{k}.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ld}</script>
<link rel="icon" href="/assets/icon.png" type="image/png">
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/style.css{ver}">
</head>
<body class="page">
{defs}
<header class="nav is-down"><a class="nav__name" href="/">Saharsh Kumar</a><nav aria-label="Main"><a href="/#work">All projects</a><a href="/#about">About</a><a href="/#contact">Write to me</a></nav></header>
<main>
<article>
<div class="proj on" style="{p['style']}"><div class="proj__in">
{p['stamp']}
<div class="proj__body"><h1 class="page__title">{name}</h1><p class="proj__line">{p['line']}</p><div class="proj__links"><a class="btn" href="{p['live']}" {ext}>Open {name}</a><a class="link" href="/#{k}">Play the demo</a><a class="link" href="{p['code']}" {ext}>Code</a></div></div>
</div></div>
<div class="wrap page__body"><a href="{p['live']}" {ext}><img class="page__shot" src="/assets/shots/{k}.webp" width="1200" height="750" alt="Screenshot of {name}"></a>
{p['cols'].replace('<h3>', '<h2>').replace('</h3>', '</h2>')}</div>
</article>
<a class="page__next" href="/work/{nxt['k']}/" style="{nxt['style']}"><span class="wrap"><span>Next<strong>{nxt['name']}</strong></span><img src="/assets/stamps/{nxt['k']}.webp" width="880" height="1080" alt="" style="view-transition-name:st-{nxt['k']}"></span></a>
</main>
<footer><div class="wrap"><span>© 2026 Saharsh Kumar</span><a href="/">Back to the portfolio</a></div></footer>
</body>
</html>
''')

apps = [p['live'] for p in P]
urls = [BASE] + [f"{BASE}work/{p['k']}/" for p in P] + apps
open(ROOT + '/sitemap.xml', 'w', encoding='utf-8', newline='\n').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(f'  <url><loc>{u}</loc></url>' for u in urls) + '\n</urlset>\n')
print(len(P), 'pages,', len(urls), 'sitemap entries')
