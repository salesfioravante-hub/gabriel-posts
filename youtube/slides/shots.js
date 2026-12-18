const {chromium}=require('playwright');
(async()=>{const [,, file, outdir]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/'+file);await p.waitForTimeout(1500);
const n=await p.evaluate(()=>window.__deck.total);require('fs').mkdirSync(outdir,{recursive:true});
for(let i=0;i<n;i++){const s=await p.evaluate(i=>{window.__deck.setStep(i,window.__deck.steps(i));return window.__deck.steps(i)},i);await p.waitForTimeout(3300);await p.screenshot({path:`${outdir}/s${String(i+1).padStart(2,'0')}.png`});}
await b.close();console.log('shots',n)})();
