"""Turns the name into a distance-field texture so the hero can melt English into Hindi.
Red = English, green = Hindi. Line 1 on top, line 2 below. Needs Chrome, numpy, scipy, Pillow."""
import os, subprocess, tempfile
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\','/')
EM=960; OUT=320   # draw at 960 px per em, store at 320
W,H=int(4.4*EM),int(1.5*EM)
css=open(ROOT+'/fonts/fonts.css').read().replace('/fonts/','file:///'+ROOT+'/fonts/')
cells=''.join(f'<div class="c"><span class="{s} {l}">{t}</span></div>' for s,l,t in (('l','','Saharsh'),('l','hi one','<i>स</i><i>ह</i><i>र्ष</i>'),('r','','Kumar'),('r','hi two','<i>कु</i><i>मा</i><i>र</i>')))
html=f'''<meta charset=utf-8><style>{css}body{{margin:0;background:#000}}.c{{position:relative;width:{W}px;height:{H}px;overflow:hidden}}
span{{position:absolute;top:{.26*EM}px;font:400 {EM}px/.98 "Rozha One";letter-spacing:-.02em;color:#fff;white-space:nowrap}}.l{{left:{.1*EM}px}}.r{{right:{.1*EM}px}}.hi{{font-size:{EM*1.2}px;line-height:.8167;letter-spacing:0}}i{{font-style:normal}}.one i+i{{margin-left:.58em}}.two i+i{{margin-left:.13em}}</style>{cells}'''
t=tempfile.mkdtemp().replace('\\','/'); open(t+'/n.html','w',encoding='utf-8').write(html)
subprocess.run([os.environ.get('CHROME','C:/Program Files/Google/Chrome/Application/chrome.exe'),'--headless=new','--allow-file-access-from-files','--hide-scrollbars',f'--window-size={W},{H*4}','--virtual-time-budget=3000',f'--screenshot={t}/n.png',f'file:///{t}/n.html'],stderr=subprocess.DEVNULL,check=True)
a=np.array(Image.open(t+'/n.png').convert('L'))>127
for i in (1,3):   # join the spaced Hindi letters with one continuous headline
    m=a[i*H:(i+1)*H]; cols=np.where(m.any(0))[0]; n=m.sum(1); top=n.max(); rows=np.where(n>top*.93)[0]
    rows=rows[rows<rows.min()+EM*.08]; m[rows.min():rows.max()+1,cols.min():cols.max()+1]=True
def field(m):
    d=(edt(m)-edt(~m))*OUT/EM
    d=np.asarray(Image.fromarray(d.astype('f4')).resize((int(4.4*OUT),int(1.5*OUT)),Image.BOX))
    return np.round(255*(.5+.5*d/(np.abs(d)+12))).astype('u1')
f=[field(a[i*H:(i+1)*H]) for i in range(4)]
rgb=np.zeros((f[0].shape[0]*2,f[0].shape[1],3),'u1'); h=f[0].shape[0]
rgb[:h,:,0],rgb[:h,:,1],rgb[h:,:,0],rgb[h:,:,1]=f
Image.fromarray(rgb).save(ROOT+'/assets/name.webp',lossless=True,method=4)
Image.fromarray(np.where(np.dstack([rgb[:,:,:1],rgb[:,:,1:2],rgb[:,:,:1]])>127,30,255).astype('u1')).resize((704,480)).save(t+'/p.png'); print(t+'/p.png',os.path.getsize(ROOT+'/assets/name.webp')//1024,'KB')
