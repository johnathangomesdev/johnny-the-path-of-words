// Ícones e retratos: fotos dos próprios modelos 3D, tiradas uma vez quando o jogo abre.
import * as T from './three.min.js';
import { cv } from './pintura.js';
import * as J3 from './joao3d.js'; import * as M3 from './monstros3d.js'; import * as F3 from './familia3d.js'; import { MOD, monta, matDe, geoDe, borboleta } from './coisas3d.js';
const { bola, caixa, tubo, peca } = J3, TAU = Math.PI * 2, N = 128, SS = 256;
const ext = (f, e = .16) => { const s = new T.Shape(); f(s); return new T.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 3, curveSegments: 14 }).translate(0, 0, -e / 2); }, pol = (p, e) => ext(s => p.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)), e), rr = (x, y, w, h, r, e) => ext(s => { s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); }, e);
const curva = (pts, r, n = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0))), n, r, 12), ponta = (r, h, x, y, a) => new T.ConeGeometry(r, h, 18).rotateZ(a).translate(x, y, 0), disco = (r, h, z) => new T.CylinderGeometry(r, r, h, 32).rotateX(Math.PI / 2).translate(0, 0, z);
const seta = [[-.5, -.14], [.02, -.14], [.02, -.36], [.52, 0], [.02, .36], [.02, .14], [-.5, .14]], PL = '#f9c99c';
const dedos = (n, x0, y0, d, r, h) => Array.from({ length: n }, (_, i) => [bola(r, x0 + i * d, y0 - Math.abs(i - (n - 1) / 2) * .05, 0, 1, h, 1, 14), PL]);
// símbolos das cartas e das ações
const SIMB = {
  olhar: () => [[bola(.5, 0, 0, 0, 1.12, .74, .4, 26), '#ffffff'], [bola(.27, 0, 0, .13, 1, 1, .5, 22), '#3f9be8', 0], [bola(.14, 0, 0, .23, 1, 1, .5, 18), '#16183a', 0], [bola(.055, .09, .1, .3, 1, 1, .5, 12), '#ffffff', 0]],
  ir: () => [[pol(seta), (x, y) => y > 0 ? '#ffdf5a' : '#f9c22e']], luz: () => MOD.sol.L().map(([g, c, k]) => [g.scale(1.45, 1.45, 1.45), c, k]),
  calma: () => [[curva([[.02, .02], [.12, .1], [.02, .2], [-.16, .12], [-.2, -.08], [-.02, -.26], [.26, -.2], [.4, .06], [.3, .34], [0, .48], [-.34, .38]], .078, 90), '#5ab4f4'], [bola(.078, -.34, .38, 0), '#5ab4f4'], [bola(.09, .02, .02, .02), '#c4ecff']],
  ajuda: () => [[bola(.33, 0, -.08, 0, 1, .95, .55, 22), PL], ...dedos(4, -.24, .25, .16, .088, 2.1), [bola(.095, .36, -.02, 0, 1.6, .9, 1, 14).rotateZ(.5).translate(.02, -.16, 0), PL], [tubo(.27, .27, .16, 22).scale(1, 1, .6).translate(0, -.44, 0), '#3f82cc']],
  onde: () => [[curva([[-.24, .2], [-.18, .4], [.02, .48], [.24, .38], [.26, .16], [.06, .0], [.0, -.18]], .09, 60), '#ffd23f'], [bola(.09, -.24, .2, 0), '#ffd23f'], [bola(.09, 0, -.18, 0), '#ffd23f'], [bola(.115, 0, -.43, 0), '#ffe890']],
  aqui: () => [[bola(.3, 0, .2, 0, 1, 1, .8, 24), '#f0484a'], [ponta(.265, .56, 0, -.16, Math.PI), '#d8343c'], [bola(.115, 0, .22, .17, 1, 1, .7, 16), '#ffffff', 0], [new T.TorusGeometry(.3, .045, 8, 30).rotateX(Math.PI / 2 - .35).translate(0, -.4, 0), '#e0a030']],
  rolar: () => [[new T.TorusGeometry(.32, .095, 12, 36, 4.6).rotateZ(-.9), '#93d04c'], [ponta(.23, .34, -.18, -.35, -.05 - Math.PI / 2 + .6), '#b8ec78']],
  pular: () => [[pol(seta.map(([x, y]) => [y * .95, x * .8 + .14])), (x, y) => y > .25 ? '#ffe88a' : '#ffd23f'], [rr(-.4, -.52, .8, .1, .05, .2), '#a9b4c8']],
  usar: () => [[bola(.3, .03, -.14, 0, 1, .85, .6, 20), PL], [bola(.092, -.12, .24, 0, 1, 2.7, 1, 16), PL], ...[.06, .21, .33].map((x, i) => [bola(.1, x, .04 - i * .05, .04, .95, 1.25, 1.1, 14), PL]), [bola(.09, -.28, -.08, .02, .95, 1.7, 1, 14).rotateZ(.25), PL], [tubo(.25, .25, .15, 22).scale(1, 1, .6).translate(.03, -.44, 0), '#d83a3a']],
  pausa: () => [[rr(-.36, -.4, .25, .8, .07), '#f4f8ff'], [rr(.11, -.4, .25, .8, .07), '#f4f8ff']],
};
const ITENS = { arco: 'arco', laco: 'laco', lenco: 'lenco', relogio: 'relogio', elmo: 'elmo', oculos: 'oculos', segredo: 'star', nota: 'nota', espada: 'espadaLimpa' };
const cabJ = h => { const g = new T.Group(), m = J3.matRosto.clone(); m.map = J3.matRosto.map.clone(); m.map.offset.x = 0; m.onBeforeCompile = J3.matRosto.onBeforeCompile; m.customProgramCacheKey = J3.matRosto.customProgramCacheKey; g.add(peca(J3.rosto()), ...(h > 1 ? [J3.comLente(peca(J3.oculos()))] : []), ...(h ? [peca(J3.elmo())] : [peca(J3.cabelo(), .04, J3.matCabelo), peca(J3.orelhas())]), peca(J3.face3(), 0, m)); return g; };
const solta = o => { const g = new T.Group(); g.add(o); return g; };
// cada foto devolve: objeto, meio (x, y), tamanho do quadro e giro
const FOTO = {
  joao: () => [cabJ(0), 0, .04, 1.08, .42], joaoelmo: () => [cabJ(1), 0, .06, 1.16, .42], joaooculos: () => [cabJ(2), 0, .06, 1.16, .42],
  estou: () => { const g = new T.Group(), t = peca(J3.tronco()), c = cabJ(0), a = peca(J3.perna(1)), b = peca(J3.perna(-1)), q = peca(J3.quadril()), m = [J3.mao(1), J3.mao(-1)]; t.position.y = .48; c.position.set(0, 1.18, .02); a.position.set(.13, 0, 0); b.position.set(-.13, 0, 0); q.position.y = .48; m.forEach((h, i) => { h.position.set((i ? -1 : 1) * .42, i ? .55 : 1.08, .06); }); const L = [.13, -.13].map(x => { const o = peca(J3.osso(.11, .1)); o.position.set(x, .32, 0); o.scale.y = .32; return o; }); g.add(t, c, a, b, q, ...m, ...L); return [g, 0, .8, 1.78, .3]; },
  pato: () => { const g = new T.Group(), W = J3.PATOPECAS, c = W.ca.clone(), o = W.ol.clone(), h = W.ch.clone(); c.rotation.set(0, 0, 0); o.material.map.offset.x = 0; h.position.set(-.055, .215, -.06); h.rotation.set(-.08, 0, .36, 'YXZ'); g.add(c, o, h); return [g, .02, .09, .84, .42]; }, // só a cabeça, como a do João
  rei: () => mon('king', 1.95, 1.75), colosso: () => mon('colosso', 1.75, 2.1), mestre: () => mon('mestre', 2.45, 1.75), mago: () => mon('mago', 1.95, 1.65),
  mae: () => fam('mae', 1.27, 1.22), pai: () => fam('pai', 1.42, 1.2), irma: () => fam('irma', 1.03, 1.14), irma0: () => fam('irma0', .97, .96),
  borboleta: () => { const b = borboleta(() => { }); b.o.children.at(-1).visible = false; b.move(0, 0, 0, 0); b.o.quaternion.identity(); b.o.children[0].rotation.y = -.35; b.o.children[1].rotation.y = .35; return [solta(b.o), 0, .06, 1.16, 0]; },
};
const mon = (k, y, t) => { const S = M3.cria(k); for (let i = 0; i < 20; i++) M3.anima(S, .03, { x: 0, y: 0, z: 0, ang: Math.PI / 2, an: 'parado', ta: i * .03, av: .6, gv: .6, olha: { x: 0, y: 1, z: 4 } }); return [solta(S.o), 0, y, t, .22, () => S.tira()]; };
const fam = (q, y, t) => { const p = F3.pessoa(q); for (let i = 0; i < 6; i++) p.anima(.01, { x: 0, y: 0, z: 0, ang: Math.PI / 2, an: 'parado' }); p.mr.map.offset.x = 0; return [solta(p.o), 0, y, t, .3, () => p.tira()]; };
FOTO.eu = FOTO.joao;
const NADA = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', url = {}; export const icon = n => url[n] || NADA;
export const NOMES = [...new Set(['eu', 'joaoelmo', 'joaooculos', 'rolar', 'pular', 'pausa', 'arco', 'espada', ...Object.keys(SIMB), ...Object.keys(FOTO), ...Object.keys(ITENS)])];
const troca = n => { for (const i of document.querySelectorAll(`img[data-ic="${n}"]`)) i.src = url[n]; };
export function fotografa(R) {
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(16, 1, 1, 40), sol = new T.DirectionalLight('#ffffff', 2.9), rt = new T.WebGLRenderTarget(SS, SS, { type: T.HalfFloatType }), buf = new Uint16Array(SS * SS * 4), G = new Uint8ClampedArray(4097); sol.position.set(-3, 6, 6); sc.add(sol, new T.HemisphereLight('#e4ecff', '#8a7a90', 1.7)); for (let i = 0; i <= 4096; i++) G[i] = 255 * (i / 4096) ** (1 / 2.2);
  const le = cor => { R.setClearColor(cor, 1); R.setRenderTarget(rt); R.clear(); R.render(sc, cam); R.readRenderTargetPixels(rt, 0, 0, SS, SS, buf); return Float32Array.from(buf, v => T.DataUtils.fromHalfFloat(v)); };
  const uma = n => {
    let [o, x, y, t, gi, fim] = FOTO[n]?.() || []; if (!o) { const k = ITENS[n], L = k ? null : SIMB[n]; o = new T.Group(); const m = new T.Mesh(k ? geoDe(k) : monta(L(), .045), matDe(k || (n === 'luz' ? 'sol' : 'laco'))); o.add(m); if (k === 'espadaLimpa') { m.rotation.z = Math.PI / 4; } m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox.clone(); m.updateMatrix(); b.applyMatrix4(m.matrix); const c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); x = c.x; y = c.y; t = Math.max(s.x, s.y) * 1.03; gi = k === 'espadaLimpa' ? 0 : k === 'elmo' ? .35 : .2; if (!k) fim = () => m.geometry.dispose(); }
    o.rotation.y = gi; sc.add(o); const d = t / 2 / Math.tan(8 * Math.PI / 180); cam.position.set(x, y + d * .16, d); cam.lookAt(x, y, 0); cam.near = Math.max(.1, d - 4); cam.far = d + 6; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.shadowMap.enabled; const au = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; const A = le(0x000000), B = le(0xffffff); R.shadowMap.autoUpdate = au; R.setRenderTarget(null);
    const c = cv(SS, SS), im = c.g.createImageData(SS, SS), D = im.data; for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) { const p = ((SS - 1 - j) * SS + i) * 4, q = (j * SS + i) * 4, a = Math.max(0, Math.min(1, 1 - (B[p] - A[p]))); for (let k = 0; k < 3; k++) D[q + k] = G[Math.max(0, Math.min(4096, (a > .02 ? A[p + k] / a : 0) * 4096 | 0))]; D[q + 3] = a * 255; }
    c.g.putImageData(im, 0, 0); const f = cv(N, N); f.g.imageSmoothingQuality = 'high'; f.g.drawImage(c, 0, 0, N, N); url[n] = f.toDataURL(); sc.remove(o); fim?.(); troca(n);
  };
  let i = 0; return new Promise(ok => { const v = () => { try { uma(NOMES[i]); } catch (e) { console.error('foto', NOMES[i], e); } if (++i < NOMES.length) setTimeout(v, 0); else { rt.dispose(); ok(); } }; v(); });
}
