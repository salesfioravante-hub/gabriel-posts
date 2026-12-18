import sys,re
GF='<div class="gf">GF<b></b></div>'
decks={'v1':('v1-5-sistemas.html','5 sistemas no mini dólar')}
import glob,os
names={'v1':('v1-5-sistemas.html','Vídeo 1: 5 sistemas no mini dólar'),'v2':('v2-brasil-2027.html','Vídeo 2: Brasil 2027'),'v3':('v3-ia-trade.html','Vídeo 3: IA no day trade')}
for k,(out,title) in names.items():
    if not os.path.exists(k+'.body.html'):continue
    head=open('_head.html').read().replace('@@TITLE@@',title)
    body=open(k+'.body.html').read().replace('<!--GF-->',GF)
    open(out,'w').write(head+body+open('_tail.html').read())
    print('built',out)
