const { chromium } = require('playwright');
const jobs=[['avatar',800,800,0],['watermark',150,150,1],['logo-claro',1600,480,1],['logo-escuro',1600,480,1],['banner',2560,1440,0],['thumb-cobalt',1280,720,0],['thumb-ice',1280,720,0],['thumb-ink',1280,720,0],['abertura',1920,1080,0],['tela-final',1920,1080,0],['terco-inferior',1920,1080,1],['shorts-capa',1080,1920,0]];
(async()=>{const b=await chromium.launch();
for(const [n,w,h,t] of jobs){const p=await b.newPage({viewport:{width:w,height:h}});
p.on('pageerror',e=>console.log('ERR',n,e.message));
await p.goto('file:///home/user/gabriel-posts/youtube/src/'+n+'.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:'/home/user/gabriel-posts/youtube/out/'+n+'.png',omitBackground:!!t});await p.close();console.log(n);}
await b.close();})();
