"""Draws the eight project stamps as SVG and renders them to assets/stamps/*.webp.
Usage: python tools/stamps.py  (needs Chrome and Pillow)"""
import math, os, subprocess, tempfile
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\','/')
INK='#171B24'; RED='#DD3A1B'; GOLD='#F7B41A'; BLUE='#1D45D8'
def pol(cx,cy,r,a): return cx+r*math.cos(a),cy+r*math.sin(a)
def rings(cx,cy,c,n=26,a=40,st=11,w=1.6): return ''.join(f'<circle cx="{cx}" cy="{cy}" r="{a+i*st}" fill="none" stroke="{c}" stroke-width="{w}"/>' for i in range(n))
def rays(cx,cy,c,n=36,r=420): 
    s=''
    for i in range(n):
        a=i*2*math.pi/n; b=a+math.pi/n; x,y=pol(cx,cy,r,a); u,v=pol(cx,cy,r,b); s+=f'M{cx} {cy}L{x:.1f} {y:.1f}L{u:.1f} {v:.1f}Z'
    return f'<path d="{s}" fill="{c}"/>'
def hatch(id,c,w=1.6,g=7,rot=45): return f'<pattern id="{id}" width="{g}" height="{g}" patternUnits="userSpaceOnUse" patternTransform="rotate({rot})"><rect width="{w}" height="{g}" fill="{c}"/></pattern>'
def star(cx,cy,R,r,n,c,rot=0):
    p=[]
    for i in range(n*2): p.append('%.1f,%.1f'%pol(cx,cy,R if i%2==0 else r,rot-math.pi/2+i*math.pi/n))
    return f'<polygon points="{" ".join(p)}" fill="{c}"/>'

originlock=f'''{rings(200,222,'#3E65EE')}
<g transform="translate(200 222) rotate(-9)"><rect x="-134" y="-84" width="284" height="190" rx="5" fill="#1434A8"/>
<rect x="-144" y="-96" width="284" height="190" rx="5" fill="#fff"/><path fill-rule="evenodd" fill="url(#air)" d="M-144-96H140V94H-144ZM-131-83V81H127V-83Z"/>
<path d="M-131 81L-34 4M127 81L30 4" stroke="#C5CEE6" stroke-width="3" fill="none"/><path d="M-131-83L-2 26L127-83Z" fill="#E9EDF8" stroke="#C5CEE6" stroke-width="3" stroke-linejoin="round"/>
{star(-2,18,50,44,18,'#A92811')}{star(-2,14,50,44,18,RED)}<circle cx="-2" cy="14" r="35" fill="none" stroke="#F58A6E" stroke-width="2.5"/>
<path d="M-2-9a13 13 0 0 1 7.5 23.6L10 36H-14l4.500-21.400A13 13 0 0 1-2-9Z" fill="#fff"/></g>'''
rakshak=f'''{rays(200,215,'#FFC84A')}
<g fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round"><path d="M96 168a78 78 0 0 0 0 94M70 146a118 118 0 0 0 0 138M304 168a78 78 0 0 1 0 94M330 146a118 118 0 0 1 0 138"/></g>
<rect x="130" y="72" width="140" height="290" rx="26" fill="{INK}"/><rect x="141" y="92" width="118" height="250" rx="12" fill="#FFF7E0"/><rect x="178" y="79" width="44" height="6" rx="3" fill="#4A5060"/>
<path d="M200 122L284 150V212C284 270 246 304 200 326C154 304 116 270 116 212V150Z" fill="#A92811"/><path d="M200 114L284 142V204C284 262 246 296 200 318C154 296 116 262 116 204V142Z" fill="{RED}"/><path d="M200 114V318C154 296 116 262 116 204V142Z" fill="#EE5836"/>
<path d="M200 131L268 154V204C268 252 238 281 200 300C162 281 132 252 132 204V154Z" fill="none" stroke="#fff" stroke-width="3"/><path d="M162 212L190 240L242 180" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>'''
zeb=''.join(f'<path d="M{200+(x-.32)*62:.0f} 316L{200+(x+.32)*62:.0f} 316L{200+(x+.36)*104:.0f} 392L{200+(x-.36)*104:.0f} 392Z" fill="#fff"/>' for x in range(-3,4))
halfsecond=f'''{rings(200,150,'#EE6443',26,130,9,1.8)}<rect x="20" y="304" width="360" height="100" fill="{INK}"/>{zeb}
<rect x="98" y="286" width="42" height="36" rx="6" fill="#0C0F15"/><rect x="260" y="286" width="42" height="36" rx="6" fill="#0C0F15"/>
<path d="M84 96Q84 66 114 66H286Q316 66 316 96V292H84Z" fill="{GOLD}"/><path d="M84 210H316V292H84Z" fill="#E59E05"/><rect x="66" y="126" width="16" height="50" rx="6" fill="{INK}"/><rect x="318" y="126" width="16" height="50" rx="6" fill="{INK}"/>
<rect x="128" y="76" width="144" height="34" rx="5" fill="{INK}"/><text x="200" y="102" text-anchor="middle" font-family="Anek Latin" font-weight="800" font-size="26" fill="#FFD467">0.5 s</text>
<path d="M102 122H298V192Q298 200 290 200H110Q102 200 102 192Z" fill="#22304A"/><path d="M118 122H172L132 200H110Q102 200 102 192V166Z" fill="#3C5074"/><path d="M200 122V200" stroke="{GOLD}" stroke-width="6"/>
<circle cx="112" cy="244" r="17" fill="#fff" stroke="{INK}" stroke-width="5"/><circle cx="288" cy="244" r="17" fill="#fff" stroke="{INK}" stroke-width="5"/><path d="M150 230H250M150 242H250M150 254H250" stroke="{INK}" stroke-width="5"/><rect x="76" y="272" width="248" height="20" rx="6" fill="#fff"/>
<g transform="translate(200 258)"><rect x="-17" y="82" width="12" height="38" fill="#8A4B2A"/><rect x="5" y="82" width="12" height="38" fill="#8A4B2A"/><path d="M-21 118H-3V126H-21ZM3 118H21V126H3Z" fill="#fff"/><path d="M-23 56H23L27 90H-27Z" fill="{BLUE}"/><path d="M-22 22Q-22 14-12 14H12Q22 14 22 22V60H-22Z" fill="#fff"/><path d="M-31 28Q-31 20-22 20V58H-31ZM31 28Q31 20 22 20V58H31Z" fill="#8A4B2A"/><rect x="-17" y="18" width="34" height="38" rx="8" fill="{RED}"/><rect x="-11" y="34" width="22" height="15" rx="3" fill="#B12A10"/><circle cy="-6" r="20" fill="#8A4B2A"/><path d="M-22-4a22 22 0 0 1 44 0Q22 6 16 8Q0 14-16 8Q-22 6-22-4Z" fill="{INK}"/></g>'''
pills=''.join(f'<g transform="translate({-40+80*(i%2)} {-84+56*(i//2)})"><ellipse rx="31" ry="21" fill="#AEB8C4"/><ellipse rx="27" ry="17" fill="{GOLD if i!=5 else "#C7D0DA"}"/>'+('<path d="M0-17A27 17 0 0 1 0 17Z" fill="#fff"/><path d="M-18-6Q-10-13-2-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' if i!=5 else '<path d="M-16-6L14 8M-10 9L12-10" stroke="#8C98A6" stroke-width="3"/>')+'</g>' for i in range(8))
labellens=f'''<rect x="20" y="20" width="360" height="460" fill="url(#hp)"/>
<g transform="translate(172 208) rotate(-13)"><rect x="-84" y="-122" width="184" height="258" rx="12" fill="#A9185A"/><rect x="-92" y="-130" width="184" height="258" rx="12" fill="#E3E8EE"/><rect x="-92" y="-130" width="184" height="258" rx="12" fill="url(#hs)"/>{pills}<path d="M-92 0" /></g>
<path d="M282 304L342 364" stroke="{INK}" stroke-width="30" stroke-linecap="round"/><path d="M312 334L342 364" stroke="{GOLD}" stroke-width="30" stroke-linecap="round"/>
<circle cx="232" cy="252" r="86" fill="{INK}"/><circle cx="232" cy="252" r="71" fill="#fff"/><text x="232" y="244" text-anchor="middle" font-family="Anek Latin" font-weight="700" font-size="30" letter-spacing="3" fill="#7B828E">EXP</text><text x="232" y="286" text-anchor="middle" font-family="Rozha One" font-size="42" fill="{RED}">10/26</text><path d="M178 226A60 60 0 0 1 214 194" stroke="#D5DCE4" stroke-width="8" stroke-linecap="round" fill="none"/>'''
rxmunshi=f'''<rect x="20" y="20" width="360" height="460" fill="url(#hg)"/>
<g transform="translate(196 214) rotate(-7)"><rect x="-104" y="-126" width="232" height="274" rx="6" fill="#073C2D"/><rect x="-100" y="-132" width="220" height="268" rx="4" fill="#F4EBD3"/><path d="M112-128V132M106-128V132M117-128V132" stroke="#CBBE9C" stroke-width="2"/><rect x="-116" y="-138" width="216" height="268" rx="6" fill="#C42A1B"/><rect x="-116" y="-138" width="216" height="268" rx="6" fill="url(#quilt)"/><rect x="-116" y="-138" width="26" height="268" rx="6" fill="#8F1A0F"/>
<rect x="-64" y="-84" width="140" height="104" rx="4" fill="#F9F3E2" stroke="{GOLD}" stroke-width="5"/><text x="6" y="-8" text-anchor="middle" font-family="Rozha One" font-size="76" fill="{INK}">Rx</text>
<path d="M-116 66H100" stroke="{GOLD}" stroke-width="8"/><path d="M6 66C-26 38-44 62-24 72S-2 74 6 66C38 38 56 62 36 72S14 74 6 66M6 66L-14 104M6 66L28 102" stroke="{GOLD}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<g transform="translate(286 336) rotate(-32)"><rect x="-66" y="-20" width="138" height="52" rx="26" fill="#073C2D"/><rect x="-70" y="-28" width="140" height="54" rx="27" fill="#fff"/><path d="M0-28H43A27 27 0 0 1 43 26H0Z" fill="{GOLD}"/><path d="M-46-14H-10M12-14H44" stroke="#fff" stroke-opacity=".8" stroke-width="6" stroke-linecap="round"/><path d="M-46-14H-10" stroke="#DDE3EA" stroke-width="6" stroke-linecap="round"/></g>'''
JAR='M138 132C104 150 92 184 92 222V312C92 350 120 364 200 364S308 350 308 312V222C308 184 296 150 262 132Z'
khadya=f'''{rays(200,240,'#F8963A',28)}
<ellipse cx="206" cy="366" rx="126" ry="16" fill="#B85708"/><path d="{JAR}" fill="#FFFaf0"/><clipPath id="jar"><path d="{JAR}"/></clipPath><g clip-path="url(#jar)"><path d="M80 120H320V214Q260 232 200 216T80 214Z" fill="#6A2A10"/><path d="M80 120H150Q118 170 118 230V370H80Z" fill="#fff" opacity=".16"/><path d="M270 130Q290 250 262 366H320V120Z" fill="#3A1405" opacity=".12"/></g>
<rect x="144" y="106" width="112" height="32" fill="#6A2A10"/><path d="M118 112Q124 62 200 62T282 112Q262 124 240 112Q220 126 200 113Q180 126 160 112Q138 124 118 112Z" fill="{RED}"/><g fill="#fff"><circle cx="160" cy="90" r="5"/><circle cx="186" cy="78" r="5"/><circle cx="214" cy="92" r="5"/><circle cx="240" cy="82" r="5"/><circle cx="188" cy="102" r="4"/><circle cx="258" cy="101" r="4"/><circle cx="136" cy="104" r="4"/></g><path d="M142 114Q200 128 258 114" stroke="{GOLD}" stroke-width="6" fill="none"/>
<circle cx="200" cy="290" r="54" fill="none" stroke="{INK}" stroke-width="4"/><circle cx="200" cy="290" r="46" fill="none" stroke="{INK}" stroke-width="1.500"/>{star(200,290,34,9,4,'#0C5A45',math.pi/4)}{star(200,290,50,11,4,RED)}<path d="M200 240L208 282L200 290Z" fill="#8F1A0F"/><path d="M200 340L192 298L200 290Z" fill="#8F1A0F"/><path d="M250 290L208 298L200 290Z" fill="#8F1A0F"/><path d="M150 290L192 282L200 290Z" fill="#8F1A0F"/>
<g transform="translate(70 352) rotate(-24)"><path d="M-30 0C-20 26 30 30 58-4C30 12 0 6-14-10Z" fill="#C42A1B"/><path d="M-14-10Q-30-12-36-24" stroke="#0C5A45" stroke-width="7" fill="none" stroke-linecap="round"/></g><g transform="translate(332 342)"><path d="M-34 4C-36-24-6-42 18-28C40-14 34 24 4 30C-16 34-32 24-34 4Z" fill="#6FA32B"/><path d="M-20-2C-20-18-4-28 8-24" stroke="#A5CF62" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8-30Q10-44 24-46Q22-34 8-30Z" fill="#0C5A45"/></g>'''
POT='M200 118C214 118 214 134 226 142C286 156 318 202 318 256C318 326 268 364 200 364S82 326 82 256C82 202 114 156 174 142C186 134 186 118 200 118Z'
dots=''.join(f'<circle cx="{x}" cy="{262+10*math.cos((x-200)/60):.0f}" r="5"/>' for x in range(92,312,18))
moneywise=f'''{rings(200,250,'#8ACBAA',24,124,11,2)}
<ellipse cx="206" cy="366" rx="112" ry="14" fill="#74B896"/><path d="{POT}" fill="#C8532A"/><clipPath id="pot"><path d="{POT}"/></clipPath><g clip-path="url(#pot)"><path d="M70 110H164Q112 200 130 370H70Z" fill="#E27A4C"/><path d="M262 130Q312 260 246 370H330V120Z" fill="#9C3A18"/><path d="M70 238Q200 256 330 238V252Q200 270 70 252ZM70 292Q200 312 330 292V304Q200 324 70 304Z" fill="#FFF3D8"/><path d="M76 286L94 266L112 288L130 268L148 291L166 271L184 293L200 273L216 293L234 271L252 291L270 268L288 288L306 266L324 286" fill="none" stroke="{GOLD}" stroke-width="6" stroke-linejoin="round"/></g>
<path d="M146 182Q200 168 254 182L252 194Q200 180 148 194Z" fill="#3B1206"/><clipPath id="slot"><path d="M80 20H320V188Q200 170 80 188Z"/></clipPath><g clip-path="url(#slot)"><g transform="translate(200 142) rotate(10)"><circle cx="5" cy="3" r="56" fill="#B87A00"/><circle r="56" fill="{GOLD}"/><circle r="45" fill="none" stroke="#B87A00" stroke-width="3"/><path d="M-20-26H22M-20-10H22M-20-26H-6C20-26 20 6-6 6H-18L14 32" fill="none" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/></g></g>
<path d="M92 82L112 102M308 82L288 102M200 50V68" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'''
tick=''
for i in range(50):
    a=-math.pi/2+i*2*math.pi/50; big=i%10==0; x,y=pol(200,214,146,a); u,v=pol(200,214,122 if big else 132,a); tick+=f'<path d="M{x:.1f} {y:.1f}L{u:.1f} {v:.1f}" stroke="{GOLD if big else "#C9CFD8"}" stroke-width="{7 if big else 3.5}" stroke-linecap="round"/>'
apple=f'''{rings(200,214,'#323844',18,158,10,1.6)}{tick}
<g transform="translate(200 214) rotate(11)"><rect x="-44" y="-88" width="104" height="188" rx="20" fill="#0D1015"/><rect x="-54" y="-98" width="108" height="194" rx="21" fill="#D9DEE5"/><rect x="-47" y="-91" width="94" height="180" rx="15" fill="#F4F6F8"/><path d="M-47-20L47-62V74A15 15 0 0 1 32 89H-32A15 15 0 0 1-47 74Z" fill="#BFE3F2"/><path d="M-47 30L47-14V74A15 15 0 0 1 32 89H-32A15 15 0 0 1-47 74Z" fill="#2F8FC4"/><rect x="-14" y="-84" width="28" height="8" rx="4" fill="#0D1015"/><text y="4" text-anchor="middle" font-family="Rozha One" font-size="66" fill="{INK}">50</text></g>'''
S=[('originlock','OriginLock','Firewall for AI agents',BLUE,'#fff',originlock),('rakshak-v2','Rakshak','Shield against scams','#F7B41A',INK,rakshak),('halfsecond','HalfSecond','Near-misses at the gate','#E2481F','#fff',halfsecond),('labellens','LabelLens','Reads the tiny print','#D9276F','#fff',labellens),
('rxmunshi','RxMunshi','Clerk for pharmacies','#0C5A45','#fff',rxmunshi),('khadya-disha','Khadya Disha','Food licence guide','#F0831A',INK,khadya),('moneywise','MoneyWise','Pocket money tracker','#A6DBBE',INK,moneywise),('apple-at-50','Apple at 50','Scroll-driven tribute','#1F242D','#fff',apple)]
defs=f'''<defs><pattern id="air" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)"><rect width="12" height="42" fill="{RED}"/><rect x="21" width="12" height="42" fill="{BLUE}"/></pattern>{hatch('hp','#E3478A',2,9)}{hatch('hs','#D2D9E1',1.5,6)}{hatch('hg','#14705A',2,9,-45)}<pattern id="quilt" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H22M0 0V22" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-dasharray="4 3"/></pattern><clipPath id="art"><rect x="21" y="21" width="358" height="458"/></clipPath></defs>'''
holes=''.join(f'<circle cx="{x}" cy="{y}" r="6"/>' for x in range(10,400,20) for y in (0,500))+''.join(f'<circle cx="{x}" cy="{y}" r="6"/>' for y in range(10,500,20) for x in (0,400))
def svg(k,name,sub,bg,fg,art): return f'''<svg viewBox="-20 -20 440 540" width="880" height="1080"><mask id="perf-{k}"><rect width="400" height="500" fill="#fff"/><g fill="#000">{holes}</g></mask><g mask="url(#perf-{k})"><rect width="400" height="500" fill="#FDFDFB"/><g clip-path="url(#art)"><rect x="21" y="21" width="358" height="458" fill="{bg}"/>{art}</g>
<g fill="{fg}" font-family="Anek Latin" font-weight="600" font-size="15"><text x="36" y="47">Saharsh Kumar</text><text x="364" y="47" text-anchor="end">2026</text><text x="37" y="466">{sub}</text></g><text x="35" y="438" fill="{fg}" font-family="Rozha One" font-size="{46 if len(name)<11 else 44}">{name}</text></g></svg>'''
if __name__=='__main__':
    html=f'<style>{open(ROOT+"/fonts/fonts.css").read().replace("/fonts/","file:///"+ROOT+"/fonts/")}body{{margin:0;width:3520px;display:grid;grid-template-columns:repeat(4,880px)}}svg{{display:block}}</style><svg width="0" height="0" style="position:absolute">{defs}</svg>'+''.join(svg(*s) for s in S)
    t=tempfile.mkdtemp().replace('\\','/'); open(t+'/s.html','w',encoding='utf-8').write(html)
    subprocess.run([os.environ.get('CHROME','C:/Program Files/Google/Chrome/Application/chrome.exe'),'--headless=new','--allow-file-access-from-files','--hide-scrollbars','--default-background-color=00000000','--window-size=3520,2160','--virtual-time-budget=3000',f'--screenshot={t}/s.png',f'file:///{t}/s.html'],stderr=subprocess.DEVNULL,check=True)
    im=Image.open(t+'/s.png').convert('RGBA')
    for i,s in enumerate(S): im.crop((i%4*880,i//4*1080,i%4*880+880,i//4*1080+1080)).save(f'{ROOT}/assets/stamps/{s[0]}.webp',quality=88,method=6)
    w=Image.new('RGB',im.size,'#EEF1F4'); w.paste(im,mask=im.split()[3]); w.resize((1760,1080),Image.LANCZOS).save(t+'/preview.jpg',quality=88); print(t+'/preview.jpg')
