// Cabeças em facetas (vista frontal, simétricas). Coordenadas em caixa 400x400, metade esquerda; o espelho é automático.
const HEADS = {
  bull: {
    // [pontos, tom]  tom: 0 claro, 1 médio, 2 escuro, 'ink' = recorte
    ears: [[[120,158],[76,148],[48,166],[76,186],[118,188]],1],
    horn: [
      [[136,110],[112,104],[76,92],[44,58],[16,18],[20,66],[40,112],[80,140],[124,140]],0],
    hornShade: [[[124,140],[80,140],[40,112],[20,66],[34,100],[70,122],[122,124]],2],
    facets: [
      [[[200,90],[158,96],[130,122],[200,160]],0],
      [[[130,122],[118,160],[124,208],[158,196],[200,160]],1],
      [[[124,208],[140,264],[156,314],[168,354],[190,302],[158,196]],2],
      [[[200,160],[158,196],[190,302],[200,312]],0],
      [[[190,302],[168,354],[200,368],[200,312]],1],
    ],
    cut: [
      [[138,178],[184,194],[176,206],[146,198]],      // olho
      [[176,336],[191,331],[191,346],[180,348]],       // narina
    ],
  },
  bear: {
    ears: [[[159, 128], [136, 151], [104, 151], [81, 128], [81, 96], [104, 73], [136, 73], [159, 96]],1],
    earIn: [[[140, 120], [128, 132], [112, 132], [100, 120], [100, 104], [112, 92], [128, 92], [140, 104]],2],
    facets: [
      [[[200,98],[150,108],[132,150],[200,176]],0],
      [[[132,150],[106,192],[114,252],[152,262],[176,212],[200,176]],1],
      [[[114,252],[140,310],[180,348],[200,354],[200,290],[152,262]],2],
      [[[200,200],[168,214],[152,250],[158,300],[178,330],[200,340]],0],
    ],
    cut: [
      [[144,176],[184,190],[178,202],[150,194]],
      [[200,206],[178,212],[186,238],[200,244]],
      [[197,244],[200,244],[200,272],[197,272]],
      [[200,270],[182,290],[178,285],[197,264]],
    ],
  },
};
function _poly(ctx,pts,mx,s,ox,oy){ctx.beginPath();pts.forEach((p,i)=>{const x=ox+(mx?(400-p[0]):p[0])*s,y=oy+p[1]*s;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();}
// tones: {0:cor,1:cor,2:cor,ink:cor}; tonesR (lado direito, opcional)
function drawHead(ctx,name,cx,cy,size,tones,tonesR,cutColor,reveal){
  const H=HEADS[name],s=size/400,ox=cx-size/2,oy=cy-size/2; tonesR=tonesR||tones;
  const items=[];
  ['ears','earIn','horn','hornShade'].forEach(k=>{if(H[k])items.push(H[k])});
  (H.facets||[]).forEach(f=>items.push(f));
  const n=items.length;
  [0,1].forEach(side=>{
    items.forEach((it,i)=>{
      const k=reveal==null?1:Math.max(0,Math.min(1,reveal*(n+1)-i));
      if(k<=0)return;
      const tn=(side?tonesR:tones);
      ctx.fillStyle=tn[it[1]]; ctx.globalAlpha=k;
      _poly(ctx,it[0],side,s,ox,oy);ctx.fill();
    });
  });
  ctx.globalAlpha=1;
  (H.cut||[]).forEach(c=>{ [0,1].forEach(side=>{ctx.fillStyle=cutColor;_poly(ctx,c,side,s,ox,oy);ctx.fill();}); });
}
if(typeof module!=='undefined')module.exports={HEADS,drawHead};
