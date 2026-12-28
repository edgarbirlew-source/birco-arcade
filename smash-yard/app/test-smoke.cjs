const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer((q,r)=>{const f=path.join('www',decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(8099);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8099/');await p.waitForTimeout(5000);
const t=await p.evaluate(()=>document.body.innerText.slice(0,600));console.log('SCREEN',JSON.stringify(t));
console.log('trial paywall script',await p.evaluate(()=>!!document.querySelector('script[src="birco.js"]')),'wss',(await (await fetch('http://localhost:8099/index.html')).text()).includes('wss://smash-yard-production-b96422af'));
console.log('ERRORS',errs.length,errs.join(' | '));process.exit(errs.length?1:0)})();
