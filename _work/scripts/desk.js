const {chromium,devices}=require('playwright');
async function run(ctxOpts,tag,mode){const b=await chromium.launch();const c=await b.newContext(ctxOpts);const p=await c.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:4500/?v='+Date.now());
await p.waitForFunction(()=>document.getElementById('loader').classList.contains('is-gone'),null,{timeout:120000});
await p.waitForTimeout(1500);await p.screenshot({path:`desk/${tag}0.png`});
const log=[];
for(let i=1;i<=5;i++){
  if(mode==='wheel'){await p.mouse.move(700,450);await p.mouse.wheel(0,120);}
  else await p.keyboard.press(mode);
  await p.waitForTimeout(5200);
  const st=await p.evaluate(()=>({idx:__stops.idx,t:__stops.t().toFixed(2)}));log.push(st);
  await p.screenshot({path:`desk/${tag}${i}.png`});}
// keyboard back + map click
await p.keyboard.press('ArrowUp');await p.waitForTimeout(4500);const back=await p.evaluate(()=>__stops.idx);
await p.locator('.wp').nth(0).click();await p.waitForTimeout(6000);const home=await p.evaluate(()=>__stops.idx);
await p.locator('.arrive__acts .btn, .bar .btn').first().click({force:true}).catch(()=>{});
console.log(tag,JSON.stringify(log),'back',back,'home',home,'errors',errs);await b.close();}
(async()=>{
await run({viewport:{width:1440,height:900}},'d','wheel');
await run({viewport:{width:1440,height:900}},'k','ArrowDown');

})();
