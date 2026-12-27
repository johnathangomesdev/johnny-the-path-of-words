// Coisas pequenas em 3D: poeira, faíscas, itens, chamas, setas, a borboleta e o boneco de palha.
// Cada modelo é uma peça só, já com o contorno preto junto (o avesso de uma cópia um pouco maior).
import * as T from './three.min.js';
import { toon, casca, tex } from './world.js';
import { mancha } from './pintura.js';
import { pinta, bola, caixa, torno, tubo, elmo, arco, flecha, espada } from './joao3d.js';
const TAU = Math.PI * 2; let cena, olho = new T.Quaternion(), hora = 0; const vivos = new Set();
export const usa = (sc, cam) => { cena = sc; olho = cam.quaternion; }; export const passo = t => { hora = t; for (const s of vivos) s.vive(); };
const semAlfa = (m, luz) => { m.keep = 1; m.onBeforeCompile = s => { if (luz) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight+=diffuseColor.rgb*${luz};\n#include <opaque_fragment>`); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.a=0.;'); }; m.customProgramCacheKey = () => 'coisa' + (luz || 0); return m; };
const MC = semAlfa(toon({ vertexColors: true }), '.3'), ML = semAlfa(new T.MeshBasicMaterial({ vertexColors: true })), MB = semAlfa(new T.MeshBasicMaterial({ color: '#ffffff' })); MB.customProgramCacheKey = () => 'coisaB';
// ---------- formas
const placa = (pts, esp = .1, ch = .03, liso = 0) => { const s = new T.Shape(); if (typeof pts === 'function') pts(s); else if (liso) s.setFromPoints(new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0)), true, 'centripetal').getPoints(pts.length * 5).map(v => new T.Vector2(v.x, v.y))); else pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return new T.ExtrudeGeometry(s, { depth: esp, bevelEnabled: ch > 0, bevelSize: ch, bevelThickness: ch, bevelSegments: 2, curveSegments: 10, steps: 1 }).translate(0, 0, -esp / 2); };
const raios = (n, R, r, a0 = Math.PI / 2, alt = 1) => Array.from({ length: n * 2 }, (_, i) => { const a = a0 + i / n * Math.PI, q = i & 1 ? r : i % 4 && alt !== 1 ? R * alt : R; return [Math.cos(a) * q, Math.sin(a) * q]; });
const coracao = e => placa(s => { s.moveTo(0, -.3 * e); s.bezierCurveTo(-.5 * e, .02 * e, -.4 * e, .36 * e, -.16 * e, .33 * e); s.bezierCurveTo(-.06 * e, .32 * e, 0, .25 * e, 0, .19 * e); s.bezierCurveTo(0, .25 * e, .06 * e, .32 * e, .16 * e, .33 * e); s.bezierCurveTo(.4 * e, .36 * e, .5 * e, .02 * e, 0, -.3 * e); }, .1, .045);
const nuvem = (a, b, c) => { const cor = (x, y) => y > .12 ? c : y > -.12 ? b : a; return [[bola(.33, 0, .07, 0, 1, 1, .9, 12), cor], [bola(.22, -.29, -.1, .03, 1, 1, 1, 10), cor], [bola(.23, .28, -.09, .02, 1, 1, 1, 10), cor]]; };
export const MOD = {
  puff: { L: () => nuvem('#c39a66', '#ecd2a4', '#fff6de'), m: ML }, blue: { L: () => nuvem('#3f78cc', '#7fc0f8', '#dcf5ff'), m: ML }, dark: { L: () => nuvem('#1a0f33', '#4a2f7c', '#8a6ac8'), m: ML },
  burst: { L: () => [[placa(raios(8, 1.35, .5, .3, .66), .02, 0), '#ffb43c'], [placa(raios(8, 1.02, .4, .3, .66), .02, 0).translate(0, 0, .05), '#fff0a0', 0], [placa(raios(8, .66, .28, .3, .66), .02, 0).translate(0, 0, .1), '#ffffff', 0]], m: ML, e: .05 },
  hit: { L: () => [[new T.OctahedronGeometry(.07).scale(.8, 1.5, .8), '#ffe680']], m: ML, e: .025 },
  leaf: { L: () => [[placa([[-.17, 0], [-.05, .09], [.09, .07], [.2, 0], [.09, -.07], [-.05, -.09]], .02, .012, 1), (x, y) => y > 0 ? '#93cc50' : '#5b9d38']], e: .025 },
  star: { L: () => [[placa(raios(4, .27, .1), .05, .02), '#57e4de'], [placa(raios(4, .17, .07), .05, .012).translate(0, 0, .04), '#ffffff', 0]], m: ML, e: .035, dy: .24 },
  nota: { L: () => [[bola(.115, -.14, -.17, 0, 1.2, .9, .8, 14).rotateZ(.2), '#a873e6'], [bola(.115, .13, -.12, 0, 1.2, .9, .8, 14).rotateZ(.2), '#a873e6'], [caixa(.055, .4, .06, -.05, .02, 0), '#8a55c8'], [caixa(.055, .4, .06, .24, .1, 0), '#8a55c8'], [caixa(.34, .12, .07, .095, .27, 0).rotateZ(.0), '#c79cff']], m: ML, e: .042, dy: .27 },
  orbe: { L: () => [[bola(.32, 0, 0, 0, 1, 1, 1, 20), (x, y) => y > .16 ? '#e088f4' : y > -.08 ? '#b048d0' : '#7a2aa8'], [bola(.09, -.11, .15, .22, 1.2, .8, .6, 10), '#ffe6ff', 0]], m: ML, e: .05, dy: .3 },
  fogo: { L: () => { const g = (e, z) => torno([[0, 0], [.17, .03], [.25, .16], [.23, .34], [.14, .58], [.05, .8], [0, .95]], 16).scale(e, e, e * .5).translate(0, 0, z); return [[g(1, 0), '#ff7a2c'], [g(.68, .1), '#ffc23a', 0], [g(.38, .17), '#fff6c8', 0]]; }, m: ML, e: .045, vive: 'fogo', dy: 0 },
  heart: { L: () => [[coracao(.78), '#ff4f7e'], [bola(.05, -.12, .12, .1, 1.2, 1, .5, 10).rotateZ(.4), '#ffd0dc', 0]], m: ML, e: .04, dy: .28 },
  sol: { L: () => [[placa(raios(8, .36, .2), .05, .02), '#ffb52e'], [new T.CylinderGeometry(.21, .21, .12, 24).rotateX(Math.PI / 2), '#ffd84a', 0], [new T.CylinderGeometry(.13, .13, .15, 20).rotateX(Math.PI / 2), '#fff6c8', 0]], m: ML, e: .04, dy: .3 },
  suor: { L: () => [[torno([[0, -.07], [.05, -.05], [.06, 0], [.03, .07], [0, .13]], 12), (x, y) => y > .03 ? '#ffffff' : '#7fc8f4']], m: ML, e: .02 },
  laco: { L: () => laco(1), vive: 'gira', dy: .3 },
  lenco: { L: () => [[placa([[-.42, .2], [0, .27], [.42, .2], [.22, -.05], [0, -.36], [-.22, -.05]], .08, .03), (x, y, z) => y < -.12 ? '#5a3a9a' : '#7a4fc0'], [bola(.075, 0, .2, .07, 1, 1, 1, 12), '#b890f0'], [caixa(.34, .03, .02, .0, .03, .075), '#f9d32c', 0]], vive: 'gira', dy: .4 },
  relogio: { L: () => [[new T.CylinderGeometry(.31, .31, .12, 28).rotateX(Math.PI / 2), '#e0a020'], [new T.CylinderGeometry(.245, .245, .15, 28).rotateX(Math.PI / 2), '#fff6e0', 0], [caixa(.035, .17, .02, 0, .06, .085), '#1d1020', 0], [caixa(.13, .035, .02, .05, 0, .085), '#1d1020', 0], [new T.TorusGeometry(.08, .03, 8, 16).translate(0, .4, 0), '#f9d32c'], [tubo(.05, .06, .07, 10).translate(0, .33, 0), '#c98a1a']], vive: 'gira', dy: .36 },
  elmo: { L: () => elmo().map(([g, c, k]) => [g.scale(.85, .85, .85), c, k]), vive: 'gira', dy: .3 },
  arco: { L: () => [...arco().map(([g, c, k]) => [g.rotateZ(-.6), c, k]), [tubo(.012, .012, 1.1, 5).translate(-.02, 0, 0).rotateZ(-.6), '#eafcff', 0]], vive: 'gira', dy: .6 },
  flecha: { L: flecha, livre: 1, e: .032 }, espada: { L: () => espada(1), livre: 1, e: .05 }, espadaLimpa: { L: () => espada(0), livre: 1, e: .05 },
  palha: { L: () => { const P = '#e8c060', C = '#f8dc8a', E = '#c0913c', p = (x, y, z) => { const h = Math.sin(Math.atan2(z, x) * 9 + y * 3); return h > .5 ? C : h < -.55 ? E : P; }, L = [[tubo(.075, .09, 1, 10).translate(0, .3, 0), '#8a5230'], [tubo(.3, .36, .09, 16).translate(0, .05, 0), '#7a4527'], [torno([[0, .42], [.24, .44], [.33, .6], [.32, .85], [.25, 1.08], [0, 1.14]], 20), p], [new T.TorusGeometry(.325, .05, 8, 24).rotateX(Math.PI / 2).translate(0, .72, 0), '#d33a3a'], [bola(.3, 0, 1.42, 0, 1, 1.02, .96, 20), (x, y) => y < 1.24 ? '#d8b478' : '#efd3a0'], [new T.TorusGeometry(.19, .04, 8, 18).rotateX(Math.PI / 2).translate(0, 1.15, 0), '#8a5230']]; for (const s of [-1, 1]) { L.push([tubo(.125, .1, .5, 12).rotateZ(Math.PI / 2).translate(s * .46, .95, 0), p], [new T.ConeGeometry(.15, .22, 9).rotateZ(s * Math.PI / 2).translate(s * .74, .95, 0), C], [new T.TorusGeometry(.105, .03, 6, 14).rotateY(Math.PI / 2).translate(s * .66, .95, 0), '#d33a3a'], [bola(.042, s * .11, 1.45, .275, .9, 1.7, .5, 10), '#24122a', 0]); } for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; L.push([new T.ConeGeometry(.045, .24, 5).rotateZ(-Math.cos(a) * .6).rotateX(Math.sin(a) * .6).translate(Math.cos(a) * .12, 1.76, Math.sin(a) * .12), i & 1 ? C : P]); } L.push([caixa(.16, .03, .03, 0, 1.31, .285), '#8a5230', 0]); return L; }, livre: 1, e: .045 },
};
export const laco = e => { const L = []; for (const s of [-1, 1]) L.push([bola(.19 * e, s * .2 * e, .05 * e, 0, 1.15, .85, .6, 14).rotateZ(s * .3), (x, y) => y > .13 * e ? '#ff8a8a' : '#e03c4c'], [placa([[0, 0], [s * .08, -.02], [s * .26, -.27], [s * .13, -.31]].map(([x, y]) => [x * e, y * e]), .05 * e, .02 * e), '#b52a3c']); L.push([bola(.085 * e, 0, .02 * e, .05 * e, 1, 1.1, 1, 12), '#ff6a72']); return L; };
// junta as cores e o contorno numa geometria só: o contorno entra virado do avesso
export function monta(L, e) {
  const p = [], n = [], c = []; for (const [g, cor, ct = 1] of L) { const q = pinta(g, cor), a = q.attributes; if (!a.normal) q.computeVertexNormals(); for (const v of a.position.array) p.push(v); for (const v of q.attributes.normal.array) n.push(v); for (const v of q.attributes.color.array) c.push(v); if (!ct) continue; const h = casca([[g]], e * ct).attributes.position.array; for (let i = 0; i < h.length; i += 9) p.push(h[i], h[i + 1], h[i + 2], h[i + 6], h[i + 7], h[i + 8], h[i + 3], h[i + 4], h[i + 5]); for (let i = 0; i < h.length; i++) { n.push(i % 3 === 1 ? 1 : 0); c.push(.006); } }
  const g = new T.BufferGeometry(); for (const [k, v] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(k, new T.Float32BufferAttribute(v, 3)); g.computeBoundingSphere(); return g;
}
export const geoDe = k => { const m = MOD[k]; return m.g ||= monta(m.L(), m.e ?? .045); }, matDe = k => MOD[k].m || MC;
// ---------- objeto solto no mundo. Sem modelo, é só um lugar vazio (personagens têm corpo próprio)
const nada = () => ({ opacity: 1, color: { set() { } }, emissive: { set() { } }, emissiveIntensity: 0, uFl: { value: 0 }, dispose() { } });
export class Spr {
  constructor(k, { bias = 0, shadow = 1, s = 1 } = {}) { this.s = s; this.bias = bias; this.m = nada(); this.rol = 0; if (k && MOD[k]) { this.o = new T.Mesh(geoDe(k), matDe(k)); this.o.castShadow = !!shadow && !MOD[k].m; this.o.receiveShadow = false; } else this.o = new T.Group(); this.k = k; if (MOD[k]?.vive) vivos.add(this); cena.add(this.o); }
  set(k) { if (k !== this.k && MOD[k]) { this.k = k; this.o.geometry = geoDe(k); this.o.material = matDe(k); } return this; }
  at(x, y, z, sx = 1, sy = 1) { const M = MOD[this.k], o = this.o; if (!M) { o.position.set(x, y, z); return this; } const s = this.s; o.scale.set(s * sx, s * sy, s * sx); o.position.set(x, y + (M.dy || 0) * s * sy, z); if (this.bias) o.position.add(FR.set(0, 0, this.bias).applyQuaternion(olho)); this.sx = sx; this.sy = sy; if (!M.livre && M.vive !== 'gira') { o.quaternion.copy(olho); if (this.rol) o.rotateZ(this.rol); } if (M.vive) this.vive(); return this; }
  vive() { const o = this.o, q = this.f0 ??= Math.random() * 9; if (MOD[this.k].vive === 'gira') o.rotation.set(0, Math.sin(hora * 1.5 + q) * .7, 0); else { const t = hora * 9 + q; o.quaternion.copy(olho); o.scale.set(this.s * (1 + .07 * Math.sin(t * 1.7)), this.s * (1 + .12 * Math.sin(t) + .05 * Math.sin(t * 2.3)), this.s); o.rotateZ(.07 * Math.sin(t * .8)); } }
  branco(v) { if (this.k && MOD[this.k]) this.o.material = v ? MB : matDe(this.k); }
  rm() { vivos.delete(this); this.o.removeFromParent(); }
} const FR = new T.Vector3();
// ---------- borboleta: quatro asas que dobram no corpo e um halo macio
const asa = s => { const c = (x, y) => { const r = Math.hypot(x, y); return r > .42 ? '#2f72d8' : y > .16 && r < .3 ? '#e4fbff' : '#6fc2ff'; }; return monta([[placa([[.02, .02], [.1, .3], [.32, .46], [.5, .4], [.46, .16], [.24, .0]].map(([x, y]) => [x * s, y]), .02, .012, 1), c], [placa([[.02, -.02], [.24, -.02], [.36, -.14], [.3, -.32], [.16, -.3]].map(([x, y]) => [x * s, y]), .02, .012, 1), '#4a9af0']], .03); };
export function borboleta(brilha) {
  const o = new T.Group(), c = new T.Mesh(monta([[bola(.045, 0, 0, 0, 1, 3.6, 1, 12), '#1f3f8a'], [bola(.06, 0, .2, 0, 1, 1, 1, 12), '#2f5fb4'], ...[-1, 1].map(s => [tubo(.01, .01, .16, 5).rotateZ(-s * .45).translate(s * .045, .3, 0), '#1a1530', .4])], .026), ML), A = [1, -1].map(s => { const h = new T.Group(); h.add(new T.Mesh(asa(s), ML)); o.add(h); return h; }); o.add(c);
  const hal = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: tex(mancha(.12)) })); hal.layers.disableAll(); o.add(hal); brilha(hal, .55, '#8fd4ff'); for (const m of [c, ...A.map(h => h.children[0])]) m.castShadow = false; cena.add(o);
  return { o, move(x, y, z, t) { const b = Math.sin(t * 15), a = .5 + .62 * b; o.position.set(x, y + b * .035, z); o.quaternion.copy(olho); o.rotateY(Math.sin(t * .9) * .5); o.rotateZ(Math.sin(t * 1.3) * .18); A[0].rotation.y = -a; A[1].rotation.y = a; } };
}

// ---------- impacto da espada, em 15 quadros: estrela pequena, estrela grande, rasgo na direção do corte, explosão de pontas, estrela com aro, riscos e pontinhos
const sorte = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
const PRETO = '#120616', polar = (n, f, a0) => Array.from({ length: n * 2 }, (_, i) => { const a = a0 + i / n * Math.PI, r = f(i); return [Math.cos(a) * r, Math.sin(a) * r]; });
// a mesma forma com d a mais em volta, para o traço preto ficar igual e forte até nas pontas finas
const engorda = (P, d) => P.map(([x, y], i) => { const n = P.length, [ax, ay] = P[(i + n - 1) % n], [bx, by] = P[(i + 1) % n], u = Math.hypot(x - ax, y - ay), v = Math.hypot(bx - x, by - y), n1 = [(y - ay) / u, (ax - x) / u], n2 = [(by - y) / v, (x - bx) / v], mx = n1[0] + n2[0], my = n1[1] + n2[1], m = Math.hypot(mx, my) || 1, c = Math.max(.3, m / 2); return [x + mx / m * d / c, y + my / m * d / c]; });
const chapa = (P, z) => { const f = new T.Shape(); P.forEach(([x, y], i) => i ? f.lineTo(x, y) : f.moveTo(x, y)); return new T.ShapeGeometry(f).translate(0, 0, z); }, menor = (P, k) => P.map(([x, y]) => [x * k, y * k]);
const camadas = (P, d, z = 0, cor = '#ffcf3a', k = .72) => [[chapa(engorda(P, d), z), PRETO, 0], [chapa(P, z + .02), cor, 0], [chapa(menor(P, k), z + .04), '#ffffff', 0]];
const agulha = (a, r0, r1, w, d, z, cor) => { const m = r0 + (r1 - r0) * .4, C = Math.cos(a), S = Math.sin(a), P = [[r0, 0], [m, -w], [r1, 0], [m, w]].map(([x, y]) => [x * C - y * S, x * S + y * C]); return [[chapa(engorda(P, d), z), PRETO, 0], [chapa(P, z + .008), cor, 0]]; };
const CENAS = [ // [desde quando, escala no começo, escala no fim, peça]
  [0, .75, 1, () => camadas(polar(8, i => i & 1 ? .21 : i % 4 ? .3 : .52, Math.PI / 4), .085, 0, '#fff3b0')],
  [.034, .82, 1.04, () => camadas(polar(8, i => i & 1 ? .34 : i % 4 ? .56 : 1.02, Math.PI / 4), .11)],
  [.075, .85, 1.08, () => Array.from({ length: 24 }, (_, i) => { const l = i & 1 ? Math.PI : 0, k = (sorte(i) - .5) * 1.9, c = Math.max(.3, 1 - Math.abs(k) * .95) * (.75 + .45 * sorte(i, 2)); return agulha(l + k, .06, 1.65 * c, .06 + .06 * c, .035, i * .02, i % 3 ? '#ffffff' : '#ffcf3a'); }).flat()],
  [.115, .86, 1.05, () => camadas(polar(17, i => i & 1 ? .42 + .1 * sorte(i) : .72 + .48 * sorte(i, 4), .2), .085, 0, '#ffb52e', .7)],
  [.155, .92, 1.1, () => [[new T.RingGeometry(.5, .72, 40), PRETO, 0], [new T.RingGeometry(.56, .66, 40).translate(0, 0, .02), '#fff3b0', 0], ...camadas(polar(8, i => i & 1 ? .22 : i % 4 ? .5 : 1.12, Math.PI / 2), .06, .04)]],
], FIMC = .2, TOTAL = .6, NP = 20, NC = 6;
let gCena, gRisco; const livres = [], ativos = new Set(), mo = new T.Object3D();
const novo = () => { gCena ||= CENAS.map(c => monta(c[3](), 0)); gRisco ||= monta([[new T.CircleGeometry(.5, 12).scale(1.5, 1.75, 1), PRETO, 0], [new T.CircleGeometry(.5, 12).translate(0, 0, .3), '#ffffff', 0]], 0); const o = new T.Group(), g = new T.Group(); o.add(g); const cs = gCena.map(L => { const q = new T.Mesh(L, ML); q.visible = false; g.add(q); return q; }), p = new T.InstancedMesh(gRisco, ML, NP); o.add(p); o.traverse(m => { m.frustumCulled = false; m.castShadow = false; }); cena.add(o); return { o, g, cs, p }; };
// ang = direção do corte na tela; tam = tamanho; frente = quanto sai do corpo em direção à câmera
export function golpe(x, y, z, ang, tam, frente = 1.3) {
  const e = livres.pop() || novo(); e.t = 0; e.sem = Math.random() * 90; e.ang = ang; e.tam = tam; e.o.visible = true; e.o.position.set(x, y, z).add(FR.set(0, 0, frente).applyQuaternion(olho)); ativos.add(e); mostra(e);
}
const mostra = e => {
  const { t, sem, ang } = e, n = t < FIMC ? CENAS.findLastIndex(c => t >= c[0]) : -1; e.o.quaternion.copy(olho); e.o.scale.setScalar(e.tam);
  e.cs.forEach((c, i) => { c.visible = i === n; }); if (n >= 0) { const [a, b, c] = CENAS[n], f = CENAS[n + 1]?.[0] ?? FIMC, k = (t - a) / (f - a); e.g.scale.setScalar(b + (c - b) * k); e.g.rotation.z = n === 2 ? ang : n === 4 ? .12 * (1 - k) : (sem % 1 - .5) * .5; }
  for (let i = 0; i < NP; i++) { // os primeiros riscos saem com a estrela grande; o resto nasce da explosão
    const cedo = i < NC, t0 = cedo ? .034 : .19, d = cedo ? .2 : .2 + .25 * sorte(i, sem + 5), k = (t - t0) / d, a = (i + sorte(i, sem)) / (cedo ? NC : NP - NC) * TAU, R = cedo ? .95 + .35 * sorte(i, 7) : .4 + 1.15 * Math.sqrt(sorte(i, sem + 2));
    if (k <= 0 || k >= 1) mo.scale.setScalar(0); else { const s = 1 - (1 - k) ** 3, r = cedo ? .7 + (R - .7) * s : .22 + (R - .22) * s, w = (.05 + .055 * sorte(i, 9)) * Math.min(1, (1 - k) * 1.8), l = w * (1.1 + 4.6 * (1 - s)); mo.position.set(Math.cos(a) * r, Math.sin(a) * r - .12 * k * k, .06 * sorte(i, 3)); mo.rotation.set(0, 0, a); mo.scale.set(l, w, w); }
    mo.updateMatrix(); e.p.setMatrixAt(i, mo.matrix);
  } e.p.instanceMatrix.needsUpdate = true;
};
const guarda = e => { e.o.visible = false; ativos.delete(e); livres.push(e); };
export const passoGolpes = dt => { for (const e of [...ativos]) { e.t += dt; if (e.t >= TOTAL) guarda(e); else mostra(e); } for (const e of [...nuvens]) { e.t += dt; if (e.t >= TNUV) some(e); else infla(e); } }, limpaGolpes = () => { for (const e of [...ativos]) guarda(e); for (const e of [...nuvens]) some(e); };

// ---------- poeira da caminhada, em 15 quadros: nuvem baixa, nuvem cheia, abre em seis montinhos, encolhe até virar pontos
const MONTES = [[-.19, .6], [.58, .44], [.98, -.12], [.52, -.56], [-.34, -.54], [-.76, .02]], NB = 27, TNUV = .56, livresN = [], nuvens = new Set(), some = e => { e.p.visible = false; nuvens.delete(e); livresN.push(e); }; let gBola;
const bolas = MONTES.flatMap(([x, y], i) => [[x, y, .25, 0, 0], [x, y, .18, .2, -.05], [x, y, .15, i & 1 ? -.05 : -.17, -.16]]).concat([[-.1, -.12, .3, 0, 0, 1], [.28, -.2, .27, 0, 0, 1]]); // [monte x, y, raio, desvio x, y, só na nuvem cheia]
export function pegada(x, y, z, tam) { const e = livresN.pop() || (() => { gBola ||= monta([[bola(1, 0, 0, 0, 1, 1, 1, 22), '#a5845c'], [bola(.93, -.05, .17, .16, 1, 1, 1, 22), '#fffaf0', 0]], .3); const p = new T.InstancedMesh(gBola, ML, NB); p.frustumCulled = false; p.castShadow = false; cena.add(p); return { p }; })(); e.t = 0; e.sem = Math.random() * 90; e.lado = Math.random() < .5 ? -1 : 1; e.p.visible = true; e.p.position.set(x, y, z); e.p.scale.setScalar(tam); nuvens.add(e); infla(e); }
const infla = e => {
  const { t, sem } = e, a = Math.min(1, t / .17), g = 1 - (1 - a) ** 2, b = Math.max(0, Math.min(1, (t - .19) / (TNUV - .19))), s = 1 - (1 - b) ** 2.4; e.p.quaternion.copy(olho);
  for (let i = 0; i < NB; i++) { let x, y, r, z = 0; const q = bolas[i];
    if (q) { const [mx, my, R, dx, dy, meio] = q, ab = .74 + .42 * s, v = .85 + .3 * sorte(i, sem); x = mx * ab * (.45 + .55 * g) + dx * (1 - .35 * b); y = .74 + my * ab + dy * (1 - .35 * b); y = r = y * (.18 + .82 * g); r = R * v * (meio ? 1.15 * g * Math.max(0, 1 - b * 5) : (.45 + .85 * g) * (1 - s * .42) * Math.max(0, 1 - b * 1.25) ** .8); z = (meio ? .12 : 0) - my * .12; if (i % 3 && !meio) r *= 1 - .3 * b; }
    else { const k = Math.max(0, Math.min(1, (t - .07) / (TNUV - .1))), an = (i - bolas.length + .5 + .5 * sorte(i, sem)) / (NB - bolas.length) * Math.PI * 1.1 + .1, d = .55 + .75 * (1 - (1 - k) ** 2); x = Math.cos(an) * d; y = .3 + Math.sin(an) * d * .95; r = k > 0 ? .06 * (1 - k) ** .7 : 0; }
    mo.position.set(x * e.lado, Math.max(y, r * .8), z); mo.rotation.set(0, 0, 0); mo.scale.setScalar(Math.max(r, 1e-4)); mo.updateMatrix(); e.p.setMatrixAt(i, mo.matrix);
  } e.p.instanceMatrix.needsUpdate = true;
};
