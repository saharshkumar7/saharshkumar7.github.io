"""Downloads the site's fonts from Google Fonts and writes fonts/fonts.css. Run once."""
import re, urllib.request, concurrent.futures as cf
UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36'}
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read()
css=get('https://fonts.googleapis.com/css2?family=Rozha+One&family=Anek+Latin:wdth,wght@75..125,300..800&family=Anek+Devanagari:wght@400..700&display=swap').decode()
out=[]; jobs=[]
for sub,block in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})',css,re.S):
    fam=re.search(r"font-family: '([^']+)'",block)[1]
    if sub not in ('latin','latin-ext','devanagari') or (fam=='Anek Devanagari' and sub!='devanagari'): continue
    name=f"{fam.lower().replace(' ','-')}-{sub}.woff2"; url=re.search(r'url\((.*?)\)',block)[1]
    jobs.append((url,name)); out.append(block.replace(url,'/fonts/'+name))
with cf.ThreadPoolExecutor(8) as ex:
    for (u,n),d in zip(jobs,ex.map(lambda j:get(j[0]),jobs)): open('fonts/'+n,'wb').write(d); print(n,len(d)//1024,'KB')
open('fonts/fonts.css','w',newline='\n').write('\n'.join(out)+'\n')
