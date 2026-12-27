// Coisas pequenas em 3D: poeira, faíscas, itens, chamas, setas, a borboleta e o boneco de palha.
// Cada modelo é uma peça só, já com o contorno preto junto (o avesso de uma cópia um pouco maior).
import * as T from './three.min.js';
import { toon, casca, tex } from './world.js';
import { mancha } from './pintura.js';
import { pinta, bola, caixa, torno, tubo, elmo, arco, flecha, espada } from './joao3d.js';
const TAU = Math.PI * 2; let cena, olho = new T.Quaternion(), hora = 0; const vivos = new Set();
let luzir = () => { }; export const usa = (sc, cam, br) => { cena = sc; olho = cam.quaternion; luzir = br || luzir; }; export const passo = t => { hora = t; for (const s of vivos) s.vive(); };
const semAlfa = (m, luz) => { m.keep = 1; m.onBeforeCompile = s => { if (luz) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight+=diffuseColor.rgb*${luz};\n#include <opaque_fragment>`); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.a=0.;'); }; m.customProgramCacheKey = () => 'coisa' + (luz || 0); return m; };
const MC = semAlfa(toon({ vertexColors: true }), '.3'), ML = semAlfa(new T.MeshBasicMaterial({ vertexColors: true })), MB = semAlfa(new T.MeshBasicMaterial({ color: '#ffffff' })); MB.customProgramCacheKey = () => 'coisaB';
// ---------- formas
const placa = (pts, esp = .1, ch = .03, liso = 0) => { const s = new T.Shape(); if (typeof pts === 'function') pts(s); else if (liso) s.setFromPoints(new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0)), true, 'centripetal').getPoints(pts.length * 5).map(v => new T.Vector2(v.x, v.y))); else pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return new T.ExtrudeGeometry(s, { depth: esp, bevelEnabled: ch > 0, bevelSize: ch, bevelThickness: ch, bevelSegments: 2, curveSegments: 10, steps: 1 }).translate(0, 0, -esp / 2); };
const raios = (n, R, r, a0 = Math.PI / 2, alt = 1) => Array.from({ length: n * 2 }, (_, i) => { const a = a0 + i / n * Math.PI, q = i & 1 ? r : i % 4 && alt !== 1 ? R * alt : R; return [Math.cos(a) * q, Math.sin(a) * q]; });
const coracao = e => placa(s => { s.moveTo(0, -.3 * e); s.bezierCurveTo(-.5 * e, .02 * e, -.4 * e, .36 * e, -.16 * e, .33 * e); s.bezierCurveTo(-.06 * e, .32 * e, 0, .25 * e, 0, .19 * e); s.bezierCurveTo(0, .25 * e, .06 * e, .32 * e, .16 * e, .33 * e); s.bezierCurveTo(.4 * e, .36 * e, .5 * e, .02 * e, 0, -.3 * e); }, .1, .045);
const nuvem = (a, b, c) => { const cor = (x, y) => y > .12 ? c : y > -.12 ? b : a; return [[bola(.33, 0, .07, 0, 1, 1, .9, 12), cor], [bola(.22, -.29, -.1, .03, 1, 1, 1, 10), cor], [bola(.23, .28, -.09, .02, 1, 1, 1, 10), cor]]; };
const tronco3 = (L, r0, r1) => { const C = '#8a5230', E = '#6b3d22', g = tubo(r1, r0, L, 11).translate(0, L / 2, 0), F = [[g, (x, y, z) => Math.sin(Math.atan2(z, x) * 7 + y * 1.3) > .45 ? E : C]]; for (const [q, y, c] of [[.84, .02, '#e0b078'], [.56, .035, '#b9804a'], [.28, .05, '#e0b078']]) F.push([tubo(r1 * q, r1 * q, .03, 11).translate(0, L + y, 0), c, q > .8 ? .6 : 0]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; F.push([tubo(r0 * .16, r0 * .42, r0 * 1.5, 6).rotateX(-1).translate(0, r0 * .18, r0 * 1.05).rotateY(a), E]); } for (const [f, a, k] of [[.45, .7, 1], [.66, 3.6, .8], [.82, 5.2, .6]]) F.push([tubo(r1 * .16, r1 * .34, r0 * 2.4 * k, 6).translate(0, r0 * 1.2 * k, 0).rotateX(.85).translate(0, L * f, r1 * .6).rotateY(a), C]); return F; };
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
  torrao: { L: () => [[new T.DodecahedronGeometry(.085).scale(1.3, .8, 1), (x, y) => y > .02 ? '#7a5a3a' : '#5a4030']], e: .022 }, musgo: { L: () => [[new T.DodecahedronGeometry(.08).scale(1.4, .6, 1), '#6aae3c']], e: .022 },
  // árvore seca que tomba (raiz na origem, cresce em +y) e o tronco grande que vira ponte
  seca: { L: () => tronco3(4.9, .44, .3), livre: 1, e: .05 }, ponte: { L: () => tronco3(8.6, .95, .8), livre: 1, e: .06 },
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
const engorda = (P0, d) => { let ar = 0; P0.forEach(([x, y], i) => { const [u, v] = P0[(i + 1) % P0.length]; ar += x * v - u * y; }); return fora(ar < 0 ? [...P0].reverse() : P0, d); }, fora = (P, d) => P.map(([x, y], i) => { const n = P.length, [ax, ay] = P[(i + n - 1) % n], [bx, by] = P[(i + 1) % n], u = Math.hypot(x - ax, y - ay), v = Math.hypot(bx - x, by - y), n1 = [(y - ay) / u, (ax - x) / u], n2 = [(by - y) / v, (x - bx) / v], mx = n1[0] + n2[0], my = n1[1] + n2[1], m = Math.hypot(mx, my) || 1, c = Math.max(.3, m / 2); return [x + mx / m * d / c, y + my / m * d / c]; });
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
export const passoGolpes = dt => { for (const e of [...ativos]) { e.t += dt; if (e.t >= TOTAL) guarda(e); else mostra(e); } for (const e of [...nuvens]) { e.t += dt; if (e.t >= TNUV) some(e); else infla(e); } for (const e of [...magias]) e.passo(dt); }, limpaGolpes = () => { for (const e of [...ativos]) guarda(e); for (const e of [...nuvens]) some(e); for (const e of [...magias]) e.rm(); };

// ---------- poeira da caminhada, em 15 quadros: nuvem baixa, nuvem cheia, abre em seis montinhos, encolhe até virar pontos
const MONTES = [[-.19, .6], [.58, .44], [.98, -.12], [.52, -.56], [-.34, -.54], [-.76, .02]], NB = 27, TNUV = .56, livresN = [[], []], nuvens = new Set(), some = e => { e.p.visible = false; nuvens.delete(e); livresN[e.roxo].push(e); }; const gBola = [];
const bolas = MONTES.flatMap(([x, y], i) => [[x, y, .25, 0, 0], [x, y, .18, .2, -.05], [x, y, .15, i & 1 ? -.05 : -.17, -.16]]).concat([[-.1, -.12, .3, 0, 0, 1], [.28, -.2, .27, 0, 0, 1]]); // [monte x, y, raio, desvio x, y, só na nuvem cheia]
export function pegada(x, y, z, tam, roxo = 0) { const e = livresN[roxo].pop() || (() => { gBola[roxo] ||= monta([[bola(1, 0, 0, 0, 1, 1, 1, 22), roxo ? '#33175c' : '#a5845c'], [bola(.93, -.05, .17, .16, 1, 1, 1, 22), roxo ? '#7a49c4' : '#fffaf0', 0]], .3); const p = new T.InstancedMesh(gBola[roxo], ML, NB); p.frustumCulled = false; p.castShadow = false; cena.add(p); return { p, roxo }; })(); e.t = 0; e.sem = Math.random() * 90; e.lado = Math.random() < .5 ? -1 : 1; e.p.visible = true; e.p.position.set(x, y, z); e.p.scale.setScalar(tam); nuvens.add(e); infla(e); }
const infla = e => {
  const { t, sem } = e, a = Math.min(1, t / .17), g = 1 - (1 - a) ** 2, b = Math.max(0, Math.min(1, (t - .19) / (TNUV - .19))), s = 1 - (1 - b) ** 2.4; e.p.quaternion.copy(olho);
  for (let i = 0; i < NB; i++) { let x, y, r, z = 0; const q = bolas[i];
    if (q) { const [mx, my, R, dx, dy, meio] = q, ab = .74 + .42 * s, v = .85 + .3 * sorte(i, sem); x = mx * ab * (.45 + .55 * g) + dx * (1 - .35 * b); y = .74 + my * ab + dy * (1 - .35 * b); y = r = y * (.18 + .82 * g); r = R * v * (meio ? 1.15 * g * Math.max(0, 1 - b * 5) : (.45 + .85 * g) * (1 - s * .42) * Math.max(0, 1 - b * 1.25) ** .8); z = (meio ? .12 : 0) - my * .12; if (i % 3 && !meio) r *= 1 - .3 * b; }
    else { const k = Math.max(0, Math.min(1, (t - .07) / (TNUV - .1))), an = (i - bolas.length + .5 + .5 * sorte(i, sem)) / (NB - bolas.length) * Math.PI * 1.1 + .1, d = .55 + .75 * (1 - (1 - k) ** 2); x = Math.cos(an) * d; y = .3 + Math.sin(an) * d * .95; r = k > 0 ? .06 * (1 - k) ** .7 : 0; }
    mo.position.set(x * e.lado, Math.max(y, r * .8), z); mo.rotation.set(0, 0, 0); mo.scale.setScalar(Math.max(r, 1e-4)); mo.updateMatrix(); e.p.setMatrixAt(i, mo.matrix);
  } e.p.instanceMatrix.needsUpdate = true;
};

// ---------- magia das sombras, em 15 quadros: brota da mão, vira um dardo com fitas girando e, quando acerta, abre em espinhos, redemoinho, nuvem roxa e pontinhos
const ESC = '#1b0b33', ROX = '#5a22b4', VIV = '#9a48f0', LIL = '#d9a8ff', CLA = '#fbeeff', deitado = g => g.rotateZ(-Math.PI / 2);
const gancho = (a0, giro, r0, r1, w, n = 9) => { const A = [], B = []; for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + giro * k, r = r0 + (r1 - r0) * k, e = w * Math.sin(Math.PI * Math.min(1, k * .8 + .12)) * (i === n ? 0 : 1); A.push([Math.cos(a) * (r + e), Math.sin(a) * (r + e)]); if (i < n) B.unshift([Math.cos(a) * (r - e), Math.sin(a) * (r - e)]); } return [...A, ...B]; };
const traco = (P, z, cor, d = .035) => [[chapa(engorda(P, d), z), PRETO, 0], [chapa(P, z + .01), cor, 0]], babado = (n, R, f, sem) => Array.from({ length: n * 7 }, (_, i) => { const l = Math.floor(i / 7), k = i % 7 / 7, a = (l + k) / n * TAU, r = R * (.86 + .22 * sorte(l, sem)) * (1 - f + f * Math.sqrt(Math.max(0, 1 - (2 * k - 1) ** 2))); return [Math.cos(a) * r, Math.sin(a) * r]; });
const dardo = () => { const L = [[deitado(torno([[0, -1.55], [.035, -1.2], [.075, -.75], [.15, -.35], [.19, -.08], [.17, .1], [.09, .28], [0, .42]], 14)), x => x > .2 ? CLA : x > .02 ? LIL : x > -.3 ? VIV : x > -.7 ? ROX : ESC]]; for (let i = 0; i < 13; i++) { const c = i & 1, h = c ? .62 : .8, g = new T.ConeGeometry(c ? .06 : .075, h, 5).scale(1, 1, .6).rotateZ(Math.PI / 2 - (c ? .3 : .2)).translate(-h * .5 - (c ? .02 : .1), c ? .24 : .2, 0).rotateX(i / 13 * TAU); L.push([g, c ? x => x > -.25 ? LIL : VIV : x => x > -.3 ? ROX : ESC, .8]); } return monta(L, .036); };
const fita = (f, cor, r) => { const P = []; for (let i = 0; i <= 26; i++) { const k = i / 26, a = f + k * 8.4, R = .1 + .2 * Math.sin(Math.PI * Math.min(1, k * 1.15)); P.push(new T.Vector3(.08 - k * 1.35, Math.cos(a) * R, Math.sin(a) * R)); } return [new T.TubeGeometry(new T.CatmullRomCurve3(P), 60, r, 5), cor]; };
const BROTA = () => monta([...Array.from({ length: 11 }, (_, i) => traco(gancho(i / 11 * TAU, .75, .3, .62 + .3 * sorte(i), .05), i * .012, [ESC, ROX, VIV][i % 3])).flat(), ...camadas(polar(7, i => i & 1 ? .13 : .3 + .16 * sorte(i, 2), .3), .045, .16, VIV, .55)], 0);
const ESTOURO = [ // [desde quando, escala no começo, escala no fim, peça]
  [0, .7, 1.05, () => Array.from({ length: 25 }, (_, i) => { const k = (sorte(i) - .5) * 4, c = Math.max(.35, 1 - Math.abs(Math.abs(k) - 1.1) * .4) * (.6 + .6 * sorte(i, 2)); return agulha(k, .05, 1.05 * c, .05 + .05 * c, .03, i * .016, [ESC, ROX, VIV, LIL][i % 4]); }).flat().concat(camadas(polar(6, i => i & 1 ? .14 : .32, .1), .04, .45, LIL, .7))],
  [.05, .8, 1.06, () => [...Array.from({ length: 9 }, (_, i) => agulha(i / 9 * TAU + sorte(i), .3, 1.05 + .3 * sorte(i, 4), .06, .03, i * .004, ESC)).flat(), ...traco(babado(10, .78, .22, 3), .06, ROX, .05), [chapa(babado(9, .58, .22, 5), .09), VIV, 0], ...Array.from({ length: 10 }, (_, i) => traco(gancho(i / 10 * TAU, 1.5, .16, .8 + .34 * sorte(i, 6), .06), .12 + i * .014, [ESC, ESC, LIL, ROX][i % 4], .028)).flat(), ...camadas(polar(8, i => i & 1 ? .13 : .42 + .12 * sorte(i, 8), .2), .03, .32, LIL, .7)]],
  [.115, .86, 1.1, () => [...Array.from({ length: 13 }, (_, i) => agulha(i / 13 * TAU + sorte(i, 3) * .4, .5, 1.12 + .2 * sorte(i, 5), .075, .035, i * .003, i % 3 ? ESC : VIV)).flat(), ...traco(babado(13, .98, .2, 2), .06, ESC, .055), [chapa(babado(12, .82, .2, 6), .08), ROX, 0], [chapa(babado(11, .66, .2, 9), .1), VIV, 0], [chapa(babado(9, .48, .22, 4), .12), CLA, 0]]],
], FIME = .2, TMAG = .56, NM = 34; let gM; const livresM = [], magias = new Set();
class Magia {
  constructor() {
    gM ||= { d: dardo(), f: monta([[...fita(0, ESC, .03)], [...fita(Math.PI, LIL, .02)]], .02), b: BROTA(), e: ESTOURO.map(c => monta(c[3](), 0)), n: monta([[bola(1, 0, 0, 0, 1, 1, 1, 18), '#33175c'], [bola(.93, -.07, .2, .16, 1, 1, 1, 18), '#7a49c4', 0]], .24), g: tex(mancha(.12)) };
    const m = (g, pai) => { const q = new T.Mesh(g, ML); q.frustumCulled = false; pai.add(q); return q; }; this.vo = new T.Group(); this.sp = new T.Group(); this.vo.add(this.sp); this.d = m(gM.d, this.sp); this.f = m(gM.f, this.vo); this.o = new T.Group(); this.b = m(gM.b, this.o); this.e = gM.e.map(g => m(g, this.o)); this.n = new T.InstancedMesh(gM.n, ML, NM); this.n.frustumCulled = false; this.o.add(this.n);
    this.h = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: gM.g })); this.h.layers.disableAll(); luzir(this.h, .5, '#8a3cff'); this.lu = new T.Group(); this.lu.add(this.h); cena.add(this.vo, this.o, this.lu);
  }
  // a = direção no chão; tam = tamanho
  solta(x, y, z, a, tam) { this.t = 0; this.te = -1; this.a = a; this.tam = tam; this.sem = Math.random() * 90; this.x0 = x; this.y0 = y; this.z0 = z; this.x = x; this.y = y; this.z = z; magias.add(this); this.passo(0); return this; }
  at(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  estoura(k = 1) { this.te = 0; this.ke = k; this.passo(0); }
  rm() { this.vo.visible = this.o.visible = this.lu.visible = false; if (magias.delete(this)) livresM.push(this); }
  passo(dt) {
    const S = this.tam; this.t += dt; if (this.te >= 0 && (this.te += dt) >= TMAG) return this.rm(); const t = this.t, te = this.te, nasce = Math.min(1, t / .22), some = te < 0 ? 1 : Math.max(0, 1 - te / .09), cx = Math.cos(this.a), cz = Math.sin(this.a);
    this.vo.visible = some > 0; this.vo.position.set(this.x, this.y, this.z); this.vo.rotation.set(0, -this.a, 0); const p = 1 + .05 * Math.sin(t * 31); this.vo.scale.set(S * Math.max(.05, (.2 + .8 * nasce) * some), S * p * (.6 + .4 * nasce), S * p * (.6 + .4 * nasce)); this.sp.rotation.x = t * 5; this.f.rotation.x = -t * 13;
    this.lu.visible = te < FIME; this.lu.position.set(this.x - cx * .2 * S, this.y, this.z - cz * .2 * S); this.lu.quaternion.copy(olho); this.lu.scale.setScalar(S * (te >= 0 ? 1.5 : .8 + .08 * Math.sin(t * 23)));
    const o = this.o; o.visible = true; o.quaternion.copy(olho); o.scale.setScalar(S * (te >= 0 ? this.ke : 1)); if (te >= 0) o.position.set(this.x, this.y, this.z).add(FR.set(0, 0, .9).applyQuaternion(olho)); else o.position.set(this.x0, this.y0, this.z0);
    const b = te < 0 && t < .16; this.b.visible = b; if (b) { this.b.scale.setScalar(.45 + .75 * (1 - (1 - t / .16) ** 2)); this.b.rotation.z = this.sem + t * 6; }
    const n = te >= 0 && te < FIME ? ESTOURO.findLastIndex(c => te >= c[0]) : -1; this.e.forEach((m, i) => { m.visible = i === n; }); if (n >= 0) { const [q0, q1, q2] = ESTOURO[n], f = ESTOURO[n + 1]?.[0] ?? FIME, k = (te - q0) / (f - q0), m = this.e[n]; m.scale.setScalar(q1 + (q2 - q1) * k); m.rotation.z = n ? this.sem + (n === 1 ? k * .5 : 0) : Math.atan2(-cz * .72, cx); }
    for (let i = 0; i < NM; i++) { let x = 0, y = 0, z = 0, r = 0; const q = sorte(i, this.sem), an = (i + q * .7) / 12 * TAU;
      if (te >= 0) { const k = Math.max(0, Math.min(1, (te - (i < 12 ? .15 : .18)) / (TMAG - .19))), s = 1 - (1 - k) ** 2.2; if (k > 0) { if (i < 12) { const m = i >> 1, l = i & 1, w = (m + sorte(m, this.sem) * .5) / 6 * TAU + l * .24 * (1 - .4 * k), R = .84 + .38 * s * (.75 + .5 * sorte(m, this.sem + 3)) - l * .07; x = Math.cos(w) * R; y = Math.sin(w) * R; r = (l ? .17 : .25) * (.85 + .3 * q) * Math.max(0, 1 - k * 1.2); z = -.1; } else { const R = .35 + (.6 + .55 * q) * s; const w = an * 1.63; x = Math.cos(w) * R; y = Math.sin(w) * R; r = .05 * (.6 + q) * (1 - k); z = .3; } } }
      else if (i < 6) { const k = Math.min(1, t / .42), R = .16 + .4 * k; x = Math.cos(an * 2) * R; y = Math.sin(an * 2) * R * .8; r = t > .06 ? .17 * (.7 + .6 * q) * (1 - k) : 0; z = -.3; }
      mo.position.set(x, y, z); mo.rotation.set(0, 0, 0); mo.scale.setScalar(Math.max(r, 1e-4)); mo.updateMatrix(); this.n.setMatrixAt(i, mo.matrix); } this.n.instanceMatrix.needsUpdate = true;
  }
}
export const magia = (x, y, z, a, tam) => (livresM.pop() || new Magia()).solta(x, y, z, a, tam);
