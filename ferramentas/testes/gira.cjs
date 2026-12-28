// entra em cada fase e soma quanto o Johnny gira sem andar. uso: node gira.cjs URL fase...
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all(process.argv.slice(3).map(async id=>{const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log('ERR',id,e.stack.slice(0,300)));
await p.goto(process.argv[2]);await p.waitForSelector('nav .op',{timeout:30000});
await p.evaluate(id=>{JC.nodraw=1;document.querySelector('nav .op').click()},id);await p.waitForFunction(()=>JC.mundo,null,{timeout:20000});
await p.evaluate(async id=>{const S=JC.save,F=['floresta','rio','caminho','castelo'];const n=F.indexOf(id==='vila'?'floresta':id);S.feitos=F.slice(0,n);if(id!=='floresta'){S.sword=1;S.vila=1;}S.duck=1;window.L=[];const P=JC.P,D=JC.duck;let f=P.f,X=P.x,Z=P.z,g=0,d=0,t0=performance.now();JC.fn.entra(id);const q=()=>{const e=Math.atan2(Math.sin(P.f-f),Math.cos(P.f-f));g+=Math.abs(e);d+=Math.hypot(P.x-X,P.z-Z);f=P.f;X=P.x;Z=P.z;requestAnimationFrame(q)};q();
 setInterval(()=>{const k=document.querySelector('#dlg');L.push([((performance.now()-t0)/1000)|0,JC.save.map,'gira '+g.toFixed(1),'anda '+d.toFixed(1),'cut'+JC.cut,'go'+(P.go?1:0),'dlg:'+(k.hidden?'-':document.querySelector('#dt').textContent.slice(0,24))].join(' '));g=d=0;},2000);
 setInterval(()=>dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',bubbles:true})),2600);},id);
await p.waitForTimeout(16000);console.log('== '+id+'\n'+(await p.evaluate(()=>L)).join('\n'));}));await b.close()})()
