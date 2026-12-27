// A pintura do menu inicial com vida: o João e o pato respiram, a borboleta e os pássaros voam e o castelo brilha.
// Tudo num desenho só (WebGL). As peças soltas e o fundo atrás delas vêm de img/capa_pecas.webp (ferramentas/capa).
// Sem WebGL fica a pintura parada, que é o fundo do #capa no CSS.
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', FS = `precision highp float;
uniform sampler2D img,pec; uniform vec2 res,org; uniform float esc,t,suave;
const vec2 IM=vec2(2048.,1152.),AT=vec2(1270.,400.);
// peça da folha: q em pixels da pintura; r = onde ela fica (x, y, largura, altura); o = canto dela na folha
vec4 peca(vec2 q,vec4 r,vec2 o){vec2 u=q-r.xy;if(u.x<.5||u.y<.5||u.x>r.z-.5||u.y>r.w-.5)return vec4(0.);return texture2D(pec,(u+o)/AT);}
void poe(inout vec3 c,vec4 p){c=c*(1.-p.a)+p.rgb;}
// respiração: enche mais rápido do que solta, com uma pausa curta no fim
float resp(float x){x=fract(x);return x<.42?smoothstep(0.,.42,x):1.-smoothstep(.46,.92,x);}
float sino(float x,float c,float l){x=(x-c)/l;return exp(-x*x);}
float ave(vec2 q,vec2 c,float s,float f){
  q=(q-c)/s;float a=abs(q.x);if(a>1.15||abs(q.y)>1.3)return 0.;
  float ciclo=fract(t*.21+f),bate=smoothstep(0.,.06,ciclo)*(1.-smoothstep(.5,.6,ciclo)),u=mix(.34,.12+.62*sin(t*9.+f*40.),bate);
  float y=-u*sin(a*2.)*.9+a*a*.12+u*.12,d=abs(q.y-y)/sqrt(1.+u*u*2.6),e=mix(.17,.05,min(a,1.)),b=1.1/(s*esc);
  return (1.-smoothstep(e,e+b,d))*(1.-smoothstep(1.,1.+b,a));}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);p=(p-org)/esc;
  // fumaça roxa do castelo ondulando devagar
  vec2 s=p;float fum=sino(p.x,1190.,75.)*sino(p.y,345.,85.)*smoothstep(1100.,1150.,p.x);
  s+=fum*3.4*vec2(sin(p.y*.045-t*.9),cos(p.x*.05-t*.75));
  vec3 c=texture2D(img,s/IM).rgb;
  // ---- castelo das sombras: luz roxa que pulsa por trás, na fumaça e nas janelas
  vec2 k=p-vec2(1075.,345.);float kd=length(k/vec2(1.35,1.));
  if(kd<420.){float pul=.5+.5*sin(t*.85),pul2=.5+.5*sin(t*.53+1.),perto=1.-smoothstep(120.,230.,kd);
    float roxo=smoothstep(.09,.24,min(c.r,c.b)-c.g)*smoothstep(960.,1010.,p.x)*perto,onda=.5+.5*sin(t*1.5-length(p-vec2(1040.,390.))*.035);
    float ceu=smoothstep(.16,.42,dot(c,vec3(.3,.5,.2)));
    c+=vec3(.46,.16,.78)*exp(-kd*kd/19000.)*(.05+.2*pul)*mix(1.,.55,suave)*(.35+.65*ceu);
    c+=c*vec3(.75,.5,1.)*roxo*(.12+.75*onda*(.4+.6*pul2))*mix(1.,.5,suave);
    float jan=smoothstep(.62,.8,c.b)*sino(p.x,1035.,55.)*sino(p.y,370.,45.);c+=vec3(.6,.3,.8)*jan*pul*.5;}
  // ---- pássaros: atravessam o céu rumo ao castelo, cada um batendo asa no seu tempo
  poe(c,peca(p,vec4(500.,340.,100.,65.),vec2(1070.,275.)));
  if(p.y>250.&&p.y<430.){float cam=mod(t*13.+610.,1130.),x=cam-70.,som=smoothstep(0.,60.,cam)*(1.-smoothstep(900.,1080.,cam)),longe=1.-.3*smoothstep(500.,1100.,cam);
    vec2 g=vec2(x-20.,391.-cam*.05+31.+5.*sin(t*.23));float a=ave(p,g+vec2(3.*sin(t*.31),2.5*sin(t*.7)),11.*longe,.0);
    a=max(a,ave(p,g+vec2(29.+3.*sin(t*.27+2.),-20.+2.5*sin(t*.6+1.)),12.*longe,.37));a=max(a,ave(p,g+vec2(56.+4.*sin(t*.22+4.),-32.+3.*sin(t*.65+3.)),11.*longe,.71));
    c=mix(c,vec3(.3,.13,.05),a*som*.92);}
  // ---- fundo atrás dos dois e da borboleta
  poe(c,peca(p,vec4(80.,540.,760.,370.),vec2(0.)));
  // ---- João: o peito enche, os ombros e a cabeça sobem um pouco depois; pés, mão e espada ficam firmes
  if(p.x>395.&&p.x<625.&&p.y>535.&&p.y<910.){float r=resp(t/3.7),rc=resp(t/3.7-.05),cab=1.-smoothstep(700.,738.,p.y);
    float solto=mix(1.,smoothstep(424.,484.,p.x),smoothstep(716.,742.,p.y));
    vec2 d=vec2((p.x-517.)*.024*sino(p.y,765.,42.)*r,-4.6*r*(1.-smoothstep(735.,862.,p.y)));d.y-=1.9*rc*cab;d.x+=(715.-p.y)*.011*sin(t*.55)*cab;
    poe(c,peca(p-d*solto,vec4(400.,548.,215.,355.),vec2(765.,0.)));}
  // ---- pato: barriga redonda enchendo, cabeça que balança, chapéu atrasado e o rabo que mexe de vez em quando
  if(p.x>595.&&p.x<825.&&p.y>625.&&p.y<910.){float r=resp(t/2.9+.3),rc=resp(t/2.9+.24),cab=1.-smoothstep(745.,800.,p.y),chp=1.-smoothstep(700.,722.,p.y);
    vec2 d=vec2((p.x-715.)*.03*sino(p.y,832.,45.)*r,-4.4*r*(1.-smoothstep(770.,875.,p.y)));d.y-=1.6*rc*cab+1.3*resp(t/2.9+.18)*chp;d.x+=(790.-p.y)*.02*sin(t*.8+1.)*cab;
    float rabo=(1.-smoothstep(615.,668.,p.x))*smoothstep(765.,785.,p.y),vez=smoothstep(.72,.76,fract(t*.13))*(1.-smoothstep(.92,.97,fract(t*.13)));d.y+=rabo*3.6*sin(t*11.)*vez;
    poe(c,peca(p-d,vec4(600.,635.,220.,270.),vec2(985.,0.)));}
  // ---- borboleta azul: paira perto da espada, com batidas e pequenos descansos
  {vec2 o=vec2(9.*sin(t*.7)+5.*sin(t*1.33),7.*sin(t*.93+1.)+4.*sin(t*2.1)-4.),q=p-o-vec2(124.5,840.);if(abs(q.x)<50.&&abs(q.y)<62.){
    float bat=.35+.65*smoothstep(-.35,.25,sin(t*.9)),w=1.-.66*bat*(.5-.5*cos(t*13.));float g=.12*sin(t*.8);q=mat2(cos(g),-sin(g),sin(g),cos(g))*q;q.x/=w;
    poe(c,peca(q+vec2(124.5,840.),vec4(80.,785.,80.,83.),vec2(985.,275.)));}}
  gl_FragColor=vec4(c,1.);}`;
let gl, U, cv, pronta = 0, liga = 0, t0 = 0, ant = 0, rq = 0, menos = () => false;
// por fetch, e não por <img>: na página isolada do artifact a imagem comum é bloqueada no WebGL
const foto = async src => { const b = await (await fetch(src)).blob(); return createImageBitmap(b, { premultiplyAlpha: 'premultiply' }); };
async function monta() {
  cv = document.createElement('canvas'); gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) throw 0; cv.addEventListener('webglcontextlost', () => { pronta = 0; cv.remove(); });
  const F = await Promise.all(['img/capa.webp', 'img/capa_pecas.webp'].map(foto)), pr = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(pr, h); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  U = Object.fromEntries(['img', 'pec', 'res', 'org', 'esc', 't', 'suave'].map(n => [n, gl.getUniformLocation(pr, n)])); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  F.forEach((f, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, f); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }); gl.uniform1i(U.img, 0); gl.uniform1i(U.pec, 1);
  document.querySelector('#capa').append(cv); pronta = 1; cv.pinta = pinta;
}
const calmo = matchMedia('(prefers-reduced-motion:reduce)'); // o movimento é leve e continua; só o brilho do castelo fica mais fraco
const emPe = matchMedia('(orientation:portrait) and (max-width:900px)');
export function pinta(t) {
  const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 1.5, 2048 / Math.max(W, H)), w = Math.round(W * d), h = Math.round(H * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
  const e = Math.max(w / 2048, h / 1152), [px, py] = emPe.matches ? [.23, .5] : [.42, .6]; // mesmo enquadramento do fundo no CSS
  gl.uniform2f(U.res, w, h); gl.uniform2f(U.org, (w - 2048 * e) * px, (h - 1152 * e) * py); gl.uniform1f(U.esc, e); gl.uniform1f(U.t, t); gl.uniform1f(U.suave, menos() || calmo.matches ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
const passo = n => { rq = 0; if (!liga || !pronta) return; rq = requestAnimationFrame(passo); if (n - ant < 24) return; ant = n; pinta((n - t0) / 1000); }; // até 40 quadros por segundo bastam
let feito; export function capa(on, suave) {
  menos = suave || menos; liga = on; if (!on) return;
  feito ||= monta().then(() => { t0 = performance.now(); if (liga && !rq) passo(t0); }).catch(e => { cv?.remove(); if (e?.message) console.warn('capa parada:', e.message); }); if (pronta && !rq) rq = requestAnimationFrame(passo);
}
