const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/intro.html');await p.evaluate(()=>window.ready);
const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
const N=Math.round(8.2*30);
for(let i=0;i<N;i++){const t=i/30;if(only&&!only.includes(i))continue;await p.evaluate(t=>render(t),t);
 await p.locator('#c').screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`});}
await b.close();console.log('ok')})();
