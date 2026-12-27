// treino com elmo e óculos (todas as ações) + pegar elmo e óculos do chão. node veste.cjs
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:640,height:360}});let n=0;p.on('pageerror',e=>{n++;console.log('ERR',e.stack.slice(0,400))});
await p.goto('http://localhost:8134/index.html');await p.waitForFunction(()=>window.JC?.ready,null,{timeout:30000});const ev=(x,a)=>p.evaluate(x,a);
await ev(async()=>{JC.manual=1;JC.nodraw=1;JC.auto=1;const U=await import('./js/ui.js'),g=await import('./js/game.js');window.P=JC.P;window.run=async(n,f)=>{for(let i=0;i<n;i++){if(f&&f(i))return i;JC.t2+=1/60;JC.fn.frame(1/60);for(let k=0;k<8;k++)await 0}};await U.begin({...g.NEW(),map:'treino',sword:1,helm:1,oculos:1,arco:1,tR:1,tF:1,cards:['eu','olhar']});await run(30);JC.god=1;
for(const k of ['som','luz','multidao']){JC.fn.trava(2.2,k);await run(170);JC.nodraw=0;JC.fn.draw();JC.nodraw=1}
for(let i=0;i<120;i++){P.f=i/12;if(i%5===0)JC.fn.press('atk');if(i%50===20)JC.fn.press('roll');if(i%50===40)JC.fn.press('jump');await run(1)}JC.nodraw=0;JC.fn.draw();JC.nodraw=1});
console.log('treino ok, erros',n);await b.close()})()
