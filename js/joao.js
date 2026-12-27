// Poses do João: tempo e ângulos do combo, do andar e do descanso. O desenho em 3D fica em joao3d.js.
const TAU = Math.PI * 2, RAD = Math.PI / 180, R = v => v;
export const oct = a => ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8;
// ---------- animação: poses principais do combo (tique = 1/60 s) ----------
const lin = k => k, ent = k => k ** 2.7, cai = k => k * k, sai = k => 1 - (1 - k) ** 2.5, vai = k => k * k * (3 - 2 * k);
export const suave = vai;
const BASE = { a: 0, el: 0, ax: 0, z: 0, tr: 0, cb: 0, inc: 0, lat: 0, pe: 0, pd: 0, le: 0, ld: 0, st: 1, gi: 0, olho: 0, treme: 0, r: 6 };
const KF = [
  [0, lin, { a: -160, el: 42, cb: 0 }],
  // 1) a espada escorrega do ombro e a ponta bate no chao: o peso puxa ele para tras
  [8, cai, { a: -150, el: -8, inc: -2, tr: 1, cb: 1, gi: -1, ax: -1, r: 5 }],
  [11, sai, { tr: 1, cb: 2, lat: -1 }],
  // forca: o corpo vai primeiro, a lamina quase nao sai do lugar
  [26, vai, { a: -141, inc: 2.4, lat: 0, cb: 1, pe: -2, pd: 2, ax: 2, olho: 1, treme: 1, r: 7 }],
  // a lamina arranca, acelera e passa
  [41, ent, { a: 95, el: 5, inc: 0, lat: 1, gi: 1, ax: 6, treme: 0, st: 1.14, olho: 0, tr: 0, cb: 0, r: 8 }],
  // o embalo dela puxa ele junto
  [52, sai, { a: 150, el: 3, lat: 2.6, inc: -1, st: 1, ax: 7, pe: 1, pd: -1, le: 2, cb: 0 }],
  [57, cai, { el: -8, a: 153, le: 0, tr: 1, cb: 2, r: 6 }],
  // 2) freia, finca o pe e puxa de volta
  [72, vai, { a: 144, lat: -2, inc: 2, cb: 1, pe: 2, pd: -2, ax: 8, olho: 1, treme: 1, r: 7 }],
  [86, ent, { a: -95, el: 5, lat: -1, inc: 0, gi: -1, ax: 12, treme: 0, st: 1.14, olho: 0, tr: 0, cb: 0, r: 8 }],
  [97, sai, { a: -165, el: 2, lat: -2.6, inc: -1, st: 1, ax: 13, pe: -1, pd: 1, ld: 2 }],
  [102, cai, { a: -180, el: -8, ld: 0, lat: 0, inc: -2, tr: 1, cb: 2, gi: 0, r: 5 }],
  // 3) levanta em dois arrancos
  [103, lin, { a: 0, el: 188 }],
  [116, vai, { el: 184, inc: 2.5, cb: 2, pe: -2, pd: 2, olho: 1, treme: 1 }],
  [126, sai, { el: 152, inc: 1, cb: 1, tr: 1 }],
  [131, vai, { el: 157, cb: 2 }],
  [145, vai, { el: 112, inc: -1, cb: -1, tr: 0, pe: 0, pd: 0, r: 6 }],
  [151, sai, { el: 122, z: 6, inc: -1.5, le: 2, ld: 2, treme: 0 }],
  [157, vai, { el: 125, z: 8, le: 3, ld: 2 }],
  [165, ent, { el: -7, z: 0, inc: 2.5, st: 1.16, ax: 17, le: 0, ld: 0, pe: -2, pd: 2, tr: 1, cb: 2, olho: 0, r: 8 }],
  [170, lin, { st: 1 }],
  // rebote: a batida joga ele para cima e a espada fica cravada
  [175, sai, { z: 3, el: -4, inc: 0, cb: 0, tr: 0, ax: 16, le: 1 }],
  [181, cai, { z: 0, el: -7, cb: 2, tr: 1, inc: 1, le: 0 }],
  [196, vai, { cb: 1, inc: 1.5 }],
  // arranca do chao: a 1a puxada falha
  [204, vai, { inc: -2, cb: 1, olho: 1, treme: 1, pe: 2, pd: -2, r: 9 }],
  [210, vai, { inc: 0, cb: 2, treme: 0, r: 7 }],
  [219, vai, { inc: -2.8, cb: 1, el: -2, treme: 1, r: 9 }],
  [234, ent, { el: 118, inc: -1, cb: -1, tr: 0, treme: 0, olho: 0, ax: 13, pe: 0, pd: 0, r: 6 }],
  [240, cai, { el: 140, inc: -1, cb: 0, ax: 12 }],
];
export const FIM = [57, 102, 240], INI = [0, 57, 102], BATE = [37, 83, 165], MIRA = [26, 72, 145];
export const ritmo = t => t < 102 ? 1 : t < 157 ? 2.2 : t < 172 ? 1 : 3.2;
export function pose(t) {
  const P = { ...BASE }; let pr = 0; for (const [tk, fn, mu] of KF) { if (t >= tk) { Object.assign(P, mu); pr = tk; continue; } const q = Math.max(0, (t - pr) / (tk - pr)), k = fn(q); for (const c in mu) { const v = mu[c]; if (c === 'gi') { if (k > .45) P.gi = v; } else if (c === 'olho' || c === 'treme') P[c] = v; else P[c] += (v - P[c]) * k; } break; }
  if (t > 165 && t < 200) P.el += 4 * Math.exp(-(t - 165) / 9) * Math.sin((t - 165) * 1.5); return P;
}
const kf = (L, t) => { const P = { z: 0, tr: 0, cb: 0, bl: 0, pisca: 0 }; let pr = 0; for (const [tk, fn, mu] of L) { if (t >= tk) { Object.assign(P, mu); pr = tk; continue; } const k = fn((t - pr) / (tk - pr)); for (const c in mu) P[c] = c === 'pisca' ? mu[c] : P[c] + (mu[c] - P[c]) * k; break; } for (const c in P) P[c] = R(P[c]); return P; };
const PAR = [[30, vai, { cb: 1, bl: 1 }], [60, vai, { cb: 0, bl: 1 }], [92, vai, { cb: 1, bl: 2 }], [120, vai, { cb: 1, tr: 0, bl: 3 }], [132, vai, { tr: 1, cb: 2, bl: 4, pisca: 1 }], [139, sai, { tr: 0, cb: -1, bl: -2, z: 3 }], [145, cai, { z: 0, bl: -1, cb: 1 }], [149, cai, { bl: 3, tr: 1, cb: 2 }], [160, sai, { tr: 0, cb: 0, bl: 0, pisca: 0 }]];
const ASS = [[4, cai, { tr: 1, cb: 2, bl: 4, pisca: 1 }], [9, lin, { tr: 1, cb: 2, bl: 4 }], [20, vai, { tr: 0, cb: 0, bl: 0, pisca: 0 }]];
const NUA = [[30, vai, { cb: 1 }], [60, vai, { cb: 0 }], [90, vai, { cb: 1 }], [116, vai, { cb: 0 }], [117, lin, { pisca: 1 }], [122, lin, { pisca: 1 }], [123, lin, { pisca: 0 }]];
export const parado = (t, armado) => armado ? kf(PAR, t % 180) : kf(NUA, t % 124), assenta = t => kf(ASS, t);
export function anda(ph) { // ph: 0 a 1; sobe devagar, pisa pesado, e a espada vem atrasada
  const p = ph * TAU, s = Math.sin(p), lf = q => Math.max(0, Math.cos(q)) * 1.7, z = R(1.2 * Math.max(0, Math.cos(2 * p + .5))), dn = Math.max(0, -Math.cos(2 * p + .2)), q = Math.cos(2 * (p - 2.15));
  return { pe: [2.4 * s, -2.4 * s], al: [lf(p) - z, lf(p + Math.PI) - z], z, bl: R(1.9 * Math.max(0, q) - Math.max(0, -q)), br: 1.7 * s, cb: R(1.3 * dn), tr: R(.7 * dn) };
}
// ---------- montagem em 5 camadas ----------
const vec = (a, el) => { const e = el * RAD; return [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)]; };
export const geo = (F, P) => { const d = vec(F + P.a * RAD, P.el), l = [-Math.sin(F), Math.cos(F)], q = P.inc * .6, w = P.lat * .8; return [[d[0] * P.r + Math.cos(F) * q + l[0] * w, d[1] * P.r + Math.sin(F) * q + l[1] * w, 5 + 9 * Math.max(0, d[2]) + P.z], d]; };
// ponta da lâmina no chão, em unidades do mundo a partir dos pés
export const ponta = (F, t, r = 38) => { const [h, d] = geo(F, pose(t)); return [(h[0] + d[0] * r) / 16, (h[1] + d[1] * r) / 16]; };
export const BASEP = BASE;
export const mistura = (P, w) => { const o = {}; for (const c in BASE) o[c] = c === 'a' || c === 'el' || c === 'r' ? P[c] : c === 'gi' ? (w > .35 ? 0 : P.gi) : P[c] + (BASE[c] - P[c]) * w; o.olho = P.olho && w < .5; o.treme = 0; return o; };
