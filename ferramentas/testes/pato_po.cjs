const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:900,height:560}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));
await p.goto('http://localhost:8134/index.html');await p.waitForFunction(()=>window.JC?.ready,null,{timeout:20000});
await p.evaluate(()=>{const G=JC;G.manual=1;G.auto=1;G.nodraw=1;window.F=G.fn;window.an=n=>{for(let i=0;i<n;i++)F.frame(1/60)};document.querySelector('[data-m=chap]').click();document.querySelector('[data-m=c1]').click()});await p.waitForTimeout(1200);
await p.evaluate(async()=>{an(5);await F.load('treino');JC.cut=0;JC.semIA=1;JC.god=1;JC.save.sword=1;[...JC.en].forEach(F.rmE);document.querySelectorAll('#tre,#treb,#tred').forEach(e=>e.style.visibility='hidden');F.place(20,14);JC.zoom=JC.D=16;an(120)});
await p.keyboard.down('KeyD');
for(let i=0;i<4;i++){await p.evaluate(()=>{JC.nodraw=1;an(16);JC.nodraw=0;an(1)});await p.screenshot({path:`pp_${i}.png`});}
await p.keyboard.up('KeyD');
console.log(JSON.stringify(await p.evaluate(()=>{JC.nodraw=1;const o=[];o.push(JC.duck?.an);an(120);o.push(JC.duck?.an);return o})));await b.close()})()
