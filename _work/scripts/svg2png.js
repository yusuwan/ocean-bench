const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:384}});
await p.setContent(fs.readFileSync(process.argv[2],'utf8'));await p.screenshot({path:process.argv[3]});await b.close();})();
