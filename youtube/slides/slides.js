(function(){
const stage=document.getElementById('stage');
const slides=[...stage.querySelectorAll('.slide')];
let cur=0, step=0, speaker=null, t0=Date.now(), buf='';
function groups(i){const g=[];slides[i].querySelectorAll('.f').forEach(e=>{if(e.classList.contains('with')&&g.length)g[g.length-1].push(e);else g.push([e])});return g}
const G=slides.map((_,i)=>groups(i));
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`scale(${k}) translate(-50%,-50%)`;stage.style.transformOrigin='0 0';stage.style.left='50%';stage.style.top='50%';
 stage.style.transform=`translate(${-960*k}px,${-540*k}px) scale(${k})`}
function render(){
 slides.forEach((s,i)=>s.classList.toggle('active',i===cur));
 G[cur].forEach((g,k)=>g.forEach(e=>e.classList.toggle('on',k<step)));
 history.replaceState(null,'','#'+(cur+1));
 document.getElementById('prog').style.width=((cur+1)/slides.length*100)+'%';
 const n=slides[cur].querySelector('.notes');
 document.getElementById('ov').innerHTML=n?n.innerHTML:'';
 sync();
}
function next(){if(step<G[cur].length){step++}else if(cur<slides.length-1){cur++;step=0}render()}
function prev(){if(step>0){step--}else if(cur>0){cur--;step=G[cur].length}render()}
function go(i){cur=Math.max(0,Math.min(slides.length-1,i));step=0;render()}
function title(i){return slides[i].dataset.title||(slides[i].querySelector('h1,h2,h3')||{}).textContent||('Slide '+(i+1))}
function sync(){if(!speaker||speaker.closed)return;
 const n=slides[cur].querySelector('.notes');
 speaker.postMessage({t:'s',cur,step,steps:G[cur].length,total:slides.length,title:title(cur),time:slides[cur].dataset.time||'',notes:n?n.innerHTML:'',next:cur<slides.length-1?title(cur+1):'(fim)',t0,
  list:slides.map((s,i)=>({i,t:title(i),m:s.dataset.time||''}))},'*')}
function openSpeaker(){
 speaker=window.open('','speaker','width=900,height=800');
 speaker.document.write(`<!doctype html><meta charset=utf-8><title>Notas do apresentador</title><style>
 body{font-family:system-ui,sans-serif;margin:0;background:#0E1A24;color:#E9EEF1;display:grid;grid-template-columns:1fr 260px;height:100vh}
 main{padding:22px 28px;overflow:auto}aside{background:#0a131b;overflow:auto;padding:10px;font-size:13px}
 h1{font-size:26px;margin:0 0 6px}.meta{color:#6E95FF;font-size:15px;margin-bottom:14px}
 #n{font-size:24px;line-height:1.5}#n b,#n strong{color:#ffd166}#n em{color:#9bb}#n .warn{background:#E0A100;color:#000;padding:1px 6px;font-weight:700}
 #n ul{padding-left:22px}.nx{margin-top:22px;color:#8aa0b0;font-size:15px;border-top:1px solid #26384a;padding-top:10px}
 #tm{float:right;font-size:30px;font-variant-numeric:tabular-nums}a{display:block;padding:5px 8px;color:#9bb;cursor:pointer;border-bottom:1px solid #16293a}a.c{background:#0A47F5;color:#fff}
 button{font-size:16px;padding:8px 14px;margin-right:6px}</style>
 <main><div id=tm></div><h1 id=t></h1><div class=meta id=m></div><div id=n></div><div class=nx id=nx></div><p style="margin-top:14px"><button onclick="opener.postMessage({t:'prev'},'*')">◀ voltar</button><button onclick="opener.postMessage({t:'next'},'*')">avançar ▶</button><button onclick="opener.postMessage({t:'reset'},'*')">zerar relógio</button></p></main><aside id=l></aside>
 <script>let d=null;addEventListener('message',e=>{if(e.data.t!=='s')return;d=e.data;
 t.textContent=d.cur+1+'. '+d.title;m.textContent='passo '+d.step+'/'+d.steps+(d.time?' · marca do roteiro: '+d.time:'')+' · slide '+(d.cur+1)+' de '+d.total;
 n.innerHTML=d.notes;nx.textContent='Próximo: '+d.next;
 l.innerHTML=d.list.map(x=>'<a class="'+(x.i==d.cur?'c':'')+'" onclick="opener.postMessage({t:\\'go\\',i:'+x.i+'},\\'*\\')">'+(x.i+1)+' '+(x.m?'['+x.m+'] ':'')+x.t.slice(0,40)+'</a>').join('');
 const c=l.querySelector('.c');if(c)c.scrollIntoView({block:'center'})});
 setInterval(()=>{if(!d)return;const s=Math.floor((Date.now()-d.t0)/1000);tm.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},500);
 addEventListener('keydown',e=>{if(['ArrowRight',' ','PageDown'].includes(e.key))opener.postMessage({t:'next'},'*');if(['ArrowLeft','PageUp'].includes(e.key))opener.postMessage({t:'prev'},'*')});<\/script>`);
 speaker.document.close();setTimeout(sync,300)}
addEventListener('message',e=>{const d=e.data||{};if(d.t==='next')next();else if(d.t==='prev')prev();else if(d.t==='go')go(d.i);else if(d.t==='reset'){t0=Date.now();sync()}});
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.key;
 if(['ArrowRight',' ','PageDown','Enter'].includes(k)&&!buf){e.preventDefault();next()}
 else if(['ArrowLeft','PageUp','Backspace'].includes(k)&&!buf){e.preventDefault();prev()}
 else if(k==='Home')go(0);else if(k==='End')go(slides.length-1);
 else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
 else if(k==='s'||k==='S')openSpeaker();
 else if(k==='n'||k==='N')document.body.classList.toggle('shownotes');
 else if(k==='v'||k==='V')document.body.classList.toggle('verify');
 else if(k==='c'||k==='C')copyPrompts();
 else if(/\d/.test(k)){buf+=k}
 else if(k==='Enter'&&buf){}
 if(buf&&k==='Enter'){go(parseInt(buf)-1);buf=''}
});
function copyPrompts(){const ps=[...slides[cur].querySelectorAll('.prompt')].map(p=>p.innerText.trim());if(!ps.length)return toast('sem prompt neste slide');const tx=ps.join('\n\n');const ok=()=>toast('prompt copiado'+(ps.length>1?' ('+ps.length+')':''));
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(ok,()=>fb(tx,ok));else fb(tx,ok)}
function fb(tx,ok){const a=document.createElement('textarea');a.value=tx;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('não copiou')}a.remove()}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1600)}
addEventListener('keyup',e=>{if(e.key==='Enter'&&buf){go(parseInt(buf)-1);buf=''}});
stage.addEventListener('click',e=>{if(e.clientX<innerWidth*0.2)prev();else next()});
addEventListener('resize',fit);
fit();
const h=parseInt(location.hash.slice(1));if(h>0&&h<=slides.length)cur=h-1;
render();
setTimeout(()=>{const x=document.getElementById('hint');if(x)x.style.opacity=0},6000);
window.__deck={go,next,prev,total:slides.length,setStep:(i,s)=>{cur=i;step=s;render()},steps:i=>G[i].length};
})();
