const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);
await p.screenshot({path:process.argv[3],fullPage:true});
const h=await p.evaluate(()=>[...document.querySelectorAll('body>*')].map(e=>e.id+':'+Math.round(e.getBoundingClientRect().height)));console.log(h.join(' '));await b.close();})();
