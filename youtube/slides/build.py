import sys,re
GF='<div class="gf">GF<b></b></div>'
decks={'v1':('v1-5-sistemas.html','5 sistemas no mini dólar')}
import glob,os
names={'v1':('v1-5-sistemas.html','Vídeo 1: 5 sistemas no mini dólar'),'v2':('v2-brasil-2027.html','Vídeo 2: Brasil 2027'),'v3':('v3-ia-trade.html','Vídeo 3: IA no day trade'),'v4':('v4-mini-indice.html','Vídeo 4: Mini índice, 5 sistemas'),'v5':('v5-1-de-janeiro.html','Vídeo 5: O que muda em 1º de janeiro'),'v6':('v6-plano-trading-ia.html','Vídeo 6: Plano de trading 2027 com IA')}
for k,(out,title) in names.items():
    if not os.path.exists(k+'.body.html'):continue
    head=open('_head.html').read().replace('@@TITLE@@',title)
    body=open(k+'.body.html').read().replace('<!--GF-->',GF)
    open(out,'w').write(head+body+open('_tail.html').read())
    print('built',out)
