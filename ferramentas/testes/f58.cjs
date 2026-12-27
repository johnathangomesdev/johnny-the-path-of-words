// fotos de cenário e personagens. node f58.cjs prefixo cena,cena  (cada cena: mapa, onde fica o João, zoom, olhar)
const {chromium}=require('playwright');const [,,pre,quais]=process.argv;const C={
riacho:['vila',5,22.4,0],eco:['vila',19,24,0],clar:['floresta',77,19,0],mata:['floresta',76.5,11,0],ini:['floresta',7,24.5,0],ini2:['floresta',22,20,0],fuga:['floresta',46,18.5,0],des:['floresta',88,21,0],alto:['vila',32,19,0],camp:['vila',52,20,0],vila:['vila',66,23,0],vila2:['vila',82,21,0],rei:['vila',91,21,0],
c1:['castelo',6,40.5,0],c2:['castelo',21,40.5,0],c3:['castelo',46,40,0],c4:['castelo',47,19,0],c5:['castelo',72,19,0],c6:['castelo',86,20,0],fam:['castelo',98.8,9,0],famz:['castelo',98.8,8,15],mes:['castelo',132,11,0],sai:['castelo',174,17,0],rio:['rio',40,30,0],cam:['caminho',60,22,0]};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text().slice(0,700))});
await p.goto('http://localhost:8134/index.html');await p.waitForFunction(()=>window.JC?.ready,null,{timeout:30000});
await p.evaluate(()=>{const G=JC;G.manual=1;G.auto=1;G.nodraw=1;window.F=G.fn;window.an=n=>{for(let i=0;i<n;i++)F.frame(1/60)};document.querySelector('[data-m=chap]').click();document.querySelector('[data-m=c1]').click()});await p.waitForTimeout(600);let at='';
for(const q of quais.split(',')){const [m,x,z,zo]=C[q];if(at!==m){await p.evaluate(async m=>{await F.load(m);an(3)},m);at=m}
await p.evaluate(([x,z,zo])=>{JC.trig.length=0;JC.cut=0;JC.encs.length=0;F.place(x,z);JC.P.f=1.2;JC.zoom=zo;an(90);JC.nodraw=0;F.draw();JC.nodraw=1},[x,z,zo]);await p.screenshot({path:`${pre}_${q}.png`});}
console.log('ok',quais);await b.close()})()
