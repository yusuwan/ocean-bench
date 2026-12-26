const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['Galaxy S9+'],deviceScaleFactor:2});const p=await c.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const cdp=await c.newCDPSession(p);
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:6e6/8*8,uploadThroughput:1e6});
await p.goto('http://localhost:4500/?v='+Date.now());
await p.waitForTimeout(1500);await p.screenshot({path:'gal/load_a.png'});
const t0=Date.now();
await p.waitForFunction(()=>document.getElementById('loader').classList.contains('is-gone'),null,{timeout:120000});
console.log('loaded in',(Date.now()-t0+1500)/1000,'s');
await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
await p.waitForTimeout(1200);await p.screenshot({path:'gal/s0.png'});
async function swipe(dir){ // real touch events
  const y1=dir>0?600:250,y2=dir>0?250:600;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:y1}]});
  for(let k=1;k<=6;k++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:200,y:y1+(y2-y1)*k/6}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
for(let i=1;i<=5;i++){await swipe(1);await p.waitForTimeout(5200);
  const st=await p.evaluate(()=>({idx:__stops.idx,t:__stops.t().toFixed(2),pct:document.getElementById('mapCount').textContent,cur:document.querySelector('.wp[aria-current]')?.textContent}));
  console.log('swipe',i,JSON.stringify(st));await p.screenshot({path:`gal/s${i}.png`});}
await swipe(1);await p.waitForTimeout(1500);console.log('extra swipe idx',await p.evaluate(()=>__stops.idx));
await swipe(-1);await p.waitForTimeout(4000);console.log('back idx',await p.evaluate(()=>__stops.idx+' '+__stops.t().toFixed(2)));
await p.click('.wp >> text=모으기');await p.waitForTimeout(5000);console.log('goto 울산항',await p.evaluate(()=>__stops.idx+' '+__stops.t().toFixed(2)));
console.log('errors',errs);await b.close();})();
