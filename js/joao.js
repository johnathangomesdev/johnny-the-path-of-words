// João Carlos em peças separadas (cabeça, tronco, pernas, mãos) + a espada, montados a cada quadro na ordem certa de profundidade.
// 5 desenhos; os 3 da esquerda são espelhados. A mão ESQUERDA dele segura a espada em todas as direções.
import { cv, frame, outline, blade, sword, bow, arrow, OUT, liga } from './art.js';
const PAL = {'0': '#24122a', '1': '#4a2420', '2': '#7a4028', '3': '#b06a3a', 'V': '#d4dcea', 'W': '#ffffff', 'b': '#d98a62', 'c': '#f3bd92', 'd': '#ffe6cc', 'f': '#17804a', 'g': '#2fc25b', 'h': '#a4f58c', 'n': '#d9921c', 'o': '#f9cb2e', 'p': '#fff08a', 'r': '#6b1430', 's': '#a5262c', 't': '#d83a3a', 'u': '#ff7a5a', 'w': '#16295c', 'x': '#1f4f94', 'y': '#3f82cc', 'z': '#8fd0f6'};
const PECA = {
  cab: {'S': [5, 6, ['....000000', '..0022222200', '.023332222110', '02332222111110', '02220011001110', '0221c0dd0d1110', '011cddddddc110', '0c1cd0dd0dc1b0', '.0ccd0dd0dcc0', '..0cddddddc0', '...00dddd00']], 'SE': [5, 5, ['....000000', '...022222200', '..03332222210', '.0332222211110', '01222221111010', '01222200dd0210', '012221dddddc10', '01111dd0dd0cc0', '00d11dd0dd0cc0', '.0ddcddddddc0', '..00ccddddc0', '...000ccc00']], 'E': [5, 5, ['....000000', '...022222200', '..03332222210', '.033222222110', '.0222222200c0', '011222221ddc0', '01122221dd0c0', '.0111111dd0c0', '.011bd1cdddc0', '..000cccdddc0', '....00ccc000']], 'NE': [5, 5, ['....000000', '..002222220', '.02333222220', '.033222222210', '0122222222210', '0122222222210', '0122222222210', '0112222221110', '.0111221111d0', '..011111111c0', '...001111100']], 'N': [5, 5, ['....000000', '..0022222200', '.023332222220', '0233222222220', '02222222222210', '02222222222210', '02222222222210', '0d2222222211d0', '0b2222221111b0', '.001111111100', '..0001111000']]},
  elmo: {'S': [4, 6, ['.....000000', '...00xxxxxx00', '..0xxzzxxxxww0', '.03222222222210', '.02WWV2112WWV10', '002WVV2112WVV100', '0xy1cddddddc1xw0', '0xy1cd0dd0dc1xw0', '0xyccd0dd0dccxw0', '0xy0cddddddc0xw0', '.00000dddd00000']], 'SE': [5, 5, ['.....00000', '...00xxyyw00', '..0xxxzzzzy00', '.0xyyyyyyyyyw0', '.02222222222210', '012WWV22WWV210', '0x2WVV21WVV210', '0xxy1d0dd0d0c0', '0xxy1d0dd0d0c0', '00xxcddddddc0', '.0000ddddd00', '....000ccc0']], 'E': [5, 5, ['....000000', '...0xxxxxx00', '..0xzzzzyyyw0', '.0xyyyyy22220', '.02222222WW20', '0xxyyyy22WV10', '0xxyyyy1cd0d0', '0xxyyyy1cd0d0', '.0xyyy1bdddd0', '.0xxxy1bdddd0', '..000ddddd00']], 'NE': [4, 5, ['.....000000', '...00xxxxx000', '..0xxxzzxxxxw0', '.0xxxzzyyxxxx0', '00xyyyyyyyyy20', '03222222222210', '0xyyyyyyyyyxxx0', '0xyyyyyyyyyyyx0', '0xxyyyyyyyyyyx0', '.0xxxxyyyyyyy00', '..000xxxxxxxx0']], 'N': [4, 6, ['.....000000', '...00xxxxxx00', '..00xxxzzxxx00', '.00xxzzyyyyxx00', '.0xyyyyyyyyyyx0', '0wxyyyyyyyyyyxw0', '0322222222222110', '0xyyyyyyyyyyyyw0', '0xyyyyyyyyyyyyw0', '0xyyyyyyyyyyyyw0', '.00000000000000']]},
  tro: {'S': [7, 14, ['..000000', '.0tddsss0', '0uutpttss0', '0uttotsss0', '0tttossss0']], 'SE': [7, 14, ['..000000', '.0ttddss0', '0uutttpss0', '0uttttoss0', '0tttssoss0']], 'E': [8, 14, ['..0000', '.0tddt0', '0utttsp0', '0uttsso0', '0ttssso0']], 'NE': [7, 14, ['..000000', '.0tsssss0', '0tttsssss0', '0ttsonsss0', '0sssssssr0']], 'N': [7, 14, ['..000000', '.0ttssss0', '0tttsssss0', '0ttsonsss0', '0tsssssss0']]},
  pe: {'S': [12, 17, ['.000', '0xxw0', '0xxw0', '0xxw0', '0ggf0', '.000']], 'SE': [12, 17, ['.000', '0xxw0', '0xxw0', '0ggf0', '.000']], 'E': [11, 17, ['.000', '0xxw0', '0xxw0', '0xxw0', '0ggf0', '.000']], 'NE': [7, 17, ['.000', '0zyy0', '0zyy0', '0hgg0', '.000']], 'N': [7, 17, ['.000', '0zyy0', '0zyy0', '0zyy0', '0hgg0', '.000']]},
  pd: {'S': [7, 17, ['.000', '0zyy0', '0zyy0', '0zyy0', '0hgg0', '.000']], 'SE': [7, 17, ['.000', '0zyy0', '0zyy0', '0zyy0', '0hgg0', '.000']], 'E': [9, 17, ['.000', '0zyy0', '0zyy0', '0zyy0', '0hgg0', '.000']], 'NE': [12, 17, ['.000', '0xxw0', '0xxw0', '0xxw0', '0ggf0', '.000']], 'N': [12, 17, ['.000', '0xxw0', '0xxw0', '0xxw0', '0ggf0', '.000']]}
};
// direção: [desenho, espelha, lado da espada, guarda, mão da espada, mão livre, ordem de trás para a frente]
const V = {'S': ['S', 0, 1, [4, 9], [7, 8], [-4, 3], ['espada', 'pernas', 'tronco', 'cabeca', 'livre', 'cabo']], 'SE': ['SE', 0, 1, [4, 9], [7, 8], [-3, 3], ['espada', 'cabo', 'pernas', 'tronco', 'cabeca', 'livre']], 'E': ['E', 0, 1, [4, 9], [7, 8], [0, 3], ['espada', 'cabo', 'pernas', 'tronco', 'cabeca', 'livre']], 'NE': ['NE', 0, -1, [-4, 9], [-7, 8], [5, 3], ['livre', 'pernas', 'tronco', 'cabeca', 'espada', 'cabo']], 'N': ['N', 0, -1, [-4, 9], [-7, 8], [5, 3], ['livre', 'pernas', 'tronco', 'cabeca', 'espada', 'cabo']], 'NW': ['NE', 1, -1, [-4, 9], [-7, 8], [5, 3], ['livre', 'pernas', 'tronco', 'cabeca', 'espada', 'cabo']], 'W': ['E', 1, -1, [2, 6], [0, 4], null, ['pernas', 'tronco', 'cabeca', 'espada', 'cabo']], 'SW': ['SE', 1, 1, [4, 9], [7, 8], [-5, 3], ['espada', 'livre', 'pernas', 'tronco', 'cabeca', 'cabo']]};
const ROT = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'], TAU = Math.PI * 2, RAD = Math.PI / 180, liso = { on: 0 }, R = v => liso.on ? v : Math.floor(v + .5), LINHA = '#24122a';
export { liso }; export const oct = a => ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8;
const pinta = (g, [x0, y0, rows], f) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.' && (!f || f(k))) { g.fillStyle = PAL[k]; g.fillRect(x0 + i, y0 + j, 1, 1); } }));
const memo = {}, peca = (n, d, m, pisca) => {
  const id = n + d + m + pisca; if (memo[id]) return memo[id]; const c = cv(24, 24), p = PECA[n][d]; if (m) { c.g.translate(24, 0); c.g.scale(-1, 1); } pinta(c.g, p);
  if (pisca) { const [x0, y0, rows] = p, at = (x, y) => rows[y]?.[x] || '.', pele = k => k === 'c' || k === 'd'; for (let x = 1; x < 23; x++) { const ys = []; for (let y = 0; y < rows.length; y++) if (at(x, y) === '0' && pele(at(x - 1, y)) && pele(at(x + 1, y))) ys.push(y); ys.slice(0, -1).forEach(y => { c.g.fillStyle = PAL.d; c.g.fillRect(x0 + x, y0 + y, 1, 1); }); } }
  c.g.setTransform(1, 0, 0, 1, 0, 0); return memo[id] = c;
};
const MAO = (() => { const c = cv(4, 4); c.g.fillStyle = PAL.d; c.g.fillRect(1, 1, 2, 2); return outline(c, LINHA); })();
const cabeca = helm => { const c = cv(24, 24), [, , r] = PECA[helm ? 'elmo' : 'cab'].SE, w = Math.max(...r.map(s => s.length)), o = cv(w, r.length); pinta(o.g, [0, 0, r]); return o; };
const elmoItem = () => { const [, , r] = PECA.elmo.S, o = cv(18, 7); pinta(o.g, [1, 0, r.slice(0, 7)], k => !'0abcd'.includes(k)); return frame(outline(o, LINHA)); };
Object.assign(liga, { cabeca, elmoItem });
// lâmina girada, com o comprimento encurtado pela perspectiva
let lam = {}, nl = 0; function lamina(ang, s, suja) {
  const id = ang + '|' + s + '|' + (suja ? 1 : 0); if (lam[id]) return lam[id]; if (++nl > 260) { lam = {}; nl = 0; } const c = cv(100, 100), co = Math.cos(ang * RAD), si = Math.sin(ang * RAD), f = blade(suja ? 1 : 0);
  for (let y = 1; y < 99; y++) for (let x = 1; x < 99; x++) { const X = x + .5 - 50, Y = y + .5 - 50, v = -X * si + Y * co; if (v > 9 || v < -9) continue; const u = (X * co + Y * si) / s; if (u < -8 || u > 38.5) continue; const k = f(u, v); if (k) { c.g.fillStyle = k; c.g.fillRect(x, y, 1, 1); } }
  return lam[id] = outline(c, OUT);
}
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
  const p = (liso.on ? ph : Math.floor(ph * 8) / 8) * TAU, s = Math.sin(p), lf = q => Math.max(0, Math.cos(q)) * 1.7, z = R(1.2 * Math.max(0, Math.cos(2 * p + .5))), dn = Math.max(0, -Math.cos(2 * p + .2)), q = Math.cos(2 * (p - 2.15));
  return { pe: [2.4 * s, -2.4 * s], al: [lf(p) - z, lf(p + Math.PI) - z], z, bl: R(1.9 * Math.max(0, q) - Math.max(0, -q)), br: 1.7 * s, cb: R(1.3 * dn), tr: R(.7 * dn) };
}
// ---------- montagem em 5 camadas ----------
const W = 172, H = 172, FX = 86, FY = 102, nova = () => frame(cv(W, H), FX, H - FY);
export const CAM = { rastroT: nova(), tras: nova(), corpo: nova(), frente: nova(), rastroF: nova() }; let sig = ''; const cheia = {};
const bota = (l, c, x, y, flip) => { const g = CAM[l].c.g; cheia[l] = 1; if (flip) { g.save(); g.translate(R(x) + c.width, R(y)); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore(); } else g.drawImage(c, R(x), R(y)); };
const limpa = () => { for (const l in CAM) if (cheia[l] !== 0) { CAM[l].c.g.clearRect(0, 0, W, H); if (CAM[l].t) CAM[l].t.needsUpdate = true; cheia[l] = 0; } }, sobe = () => { apara(); for (const l in CAM) if (cheia[l] && CAM[l].t) CAM[l].t.needsUpdate = true; };
// O que está atrás do corpo (espada, arco, mão) pode ter a cor coberta e só a borda escura à mostra, colada no contorno dele.
// Fica só a borda que ainda tem cor visível ao lado; farelos de até 2 pixels de cor também saem.
const AX = FX - 22, AY = FY - 36, AW = 44, AH = 46, viz = [-AW - 1, -AW, -AW + 1, -1, 1, AW - 1, AW, AW + 1];
function apara() {
  if (!cheia.tras || !cheia.corpo) return; const a = CAM.tras.c.g.getImageData(AX, AY, AW, AH).data, b = CAM.corpo.c.g.getImageData(AX, AY, AW, AH).data, n = AW * AH, v = new Uint8Array(n); // 1 = borda à mostra, 2 = cor à mostra
  for (let i = 0, q = 0; i < n; i++, q += 4) if (a[q + 3] > 127 && b[q + 3] < 128) v[i] = a[q] + a[q + 1] + a[q + 2] < 120 ? 1 : 2;
  const borda = i => { const x = i % AW; return x === 0 || x === AW - 1 || i < AW || i >= n - AW; }, visto = new Uint8Array(n), tira = i => { v[i] = 0; CAM.tras.c.g.clearRect(AX + i % AW, AY + (i / AW | 0), 1, 1); };
  for (let i = 0; i < n; i++) if (v[i] === 2 && !visto[i]) { const p = [i]; let fora = 0; visto[i] = 1; for (let k = 0; k < p.length; k++) { if (borda(p[k])) { fora = 1; continue; } for (const d of viz) { const j = p[k] + d; if (v[j] === 2 && !visto[j]) { visto[j] = 1; p.push(j); } } } if (!fora && p.length < 3) p.forEach(tira); }
  for (let i = 0; i < n; i++) if (v[i] === 1 && !borda(i) && !viz.some(d => v[i + d] === 2)) { const x = i % AW, y = i / AW | 0; let perto = 0; for (let dy = -2; dy <= 2 && !perto; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < AW && Y < AH && b[(Y * AW + X) * 4 + 3] > 127) { perto = 1; break; } } if (perto) tira(i); }
}
export const temCamada = l => !!cheia[l];
const mao = (l, x, y) => bota(l, MAO, x - 2, y - 2);
function corpo(D, helm, f, l, o) { // o: pe, al, incx, incy, tr, cb, pisca, z
  const [b, m] = V[D], y = FY - (o.z || 0), nm = m ? ['pd', 'pe'] : ['pe', 'pd'], pe = o.pe || [0, 0], al = o.al || [0, 0], ix = o.incx || 0, iy = o.incy || 0;
  nm.forEach((n, i) => bota('corpo', peca(n, b, m, 0), FX - 12 + R(f[0] * pe[i]), y - 22 + R(f[1] * pe[i] * .6 - al[i])));
  bota('corpo', peca('tro', b, m, 0), FX - 12 + ix * .5, y - 22 + (o.tr || 0) + iy * .4); bota('corpo', peca(helm ? 'elmo' : 'cab', b, m, o.pisca ? 1 : 0), FX - 12 + ix, y - 22 + (o.cb || 0) + iy);
}
// espada no ombro (ou sem espada)
// arco: aponta sempre para onde ele olha; SW, W e NE são o espelho exato de SE, E e NW
const VA = D => { const b = { SW: 'SE', W: 'E', NE: 'NW' }[D], v = V[b || D], o = v[6], sg = Math.sign(v[4][0]) || 1, c = [v[4][0] + sg, v[4][1]], e = b ? -1 : 1; return { e, c, sg, q: v[5], o, tras: o.indexOf('espada') < o.indexOf('tronco') }; };
export function guarda(ang, helm, P, armado, suja) {
  const i = oct(ang), D = ROT[i], k = 'g' + i + helm + armado + suja + JSON.stringify(P); if (k === sig) return; sig = k; limpa(); const f = [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)], [, , l, g, c, q, o] = V[D], y = FY - (P.z || 0), bl = P.bl || 0, br = P.br || 0, ci = o.indexOf('tronco'), cam = n => o.indexOf(n) < ci ? 'tras' : 'frente';
  const livre = s => P.ouv ? mao('frente', FX + (q ? Math.sign(q[0]) || -1 : -1) * 6, y - 11 + (P.cb || 0)) : q && mao(cam('livre'), FX + q[0] + f[0] * br * s, y - (q[1] - f[1] * br * .6 * s + Math.abs(br) * .3)); corpo(D, helm, f, 0, P);
  if (armado === 2) { const a = VA(D), hx = FX + a.c[0], hy = y - a.c[1] - 1 + bl, an = (a.sg > 0 ? 12 : 168) * RAD; const cm = n => a.o.indexOf(n) < a.o.indexOf('tronco') ? 'tras' : 'frente', X = x => a.e < 0 ? 2 * FX - x : x; a.o.forEach(n => { if (n === 'espada') { const x = R(hx - Math.cos(an) * 3.6 - 24); bota(cm(n), bow(an).c, a.e < 0 ? 2 * FX - x - 48 : x, hy - Math.sin(an) * 3.6 - 24, a.e < 0); } else if (n === 'cabo') mao(cm(n), X(hx), hy); else if (n === 'livre') { const w = a.q; if (P.ouv) livre(1); else if (w) mao(cm(n), FX + a.e * w[0] + f[0] * br, y - (w[1] - f[1] * br * .6 + Math.abs(br) * .3)); } }); }
  else if (armado) o.forEach(n => { if (n === 'espada') bota(cam(n), sword(-Math.PI * .79, suja, 2).c, FX + g[0] - 42, y - g[1] - 42 + bl, l < 0); else if (n === 'cabo') mao(cam(n), FX + c[0], y - c[1] + bl); else if (n === 'livre') livre(1); });
  else if (P.ouv) { mao('frente', FX - 6, y - 11 + P.cb); mao('frente', FX + 6, y - 11 + P.cb); } else { livre(1); const s = { S: 4, SE: 4, NE: -5, N: -5, NW: -4, W: 0, SW: 3 }[D]; if (s !== undefined) mao(D[0] === 'N' ? 'tras' : 'frente', FX + s - f[0] * br, y - 3 - f[1] * br * .6); }
  sobe();
}
const vec = (a, el) => { const e = el * RAD; return [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)]; };
export const geo = (F, P) => { const d = vec(F + P.a * RAD, P.el), l = [-Math.sin(F), Math.cos(F)], q = P.inc * .6, w = P.lat * .8; return [[d[0] * P.r + Math.cos(F) * q + l[0] * w, d[1] * P.r + Math.sin(F) * q + l[1] * w, 5 + 9 * Math.max(0, d[2]) + P.z], d]; };
// ponta da lâmina no chão, em unidades do mundo a partir dos pés
export const ponta = (F, t, r = 38) => { const [h, d] = geo(F, pose(t)); return [(h[0] + d[0] * r) / 16, (h[1] + d[1] * r) / 16]; };
const BR = 0xffffffff, AC = 0xfff6d08f, AE = 0xffcc823f, bufs = [0, 1].map(() => { const c = cv(W, H), d = c.g.createImageData(W, H); return { c, d, u: new Uint32Array(d.data.buffer), n: 0 }; });
function rastro(F, t, P, ke) { // o caminho da lâmina nos últimos 7 tiques, com o deslocamento do corpo
  const n = 240, g = 40 * P.st, fx = Math.cos(F), fy = Math.sin(F), largo = t > 140; for (const b of bufs) { b.u.fill(0); b.n = 0; }
  for (let i = 0; i <= n; i++) { const k = i / n, tt = t - 7 * (1 - k); if (tt < 0) continue; const Q = pose(tt), [h, d] = geo(F, Q), dx = Q.ax - P.ax, lg = largo ? Math.floor(3.4 * k) : 0, r0 = g - 19 * k ** .7;
    for (let r = g; r > r0; r -= .6) { const X = h[0] + d[0] * r + fx * dx, Y = h[1] + d[1] * r + fy * dx, Z = h[2] + d[2] * r * .9, col = k > .62 && r > g - 13 ? BR : k > .3 ? AC : AE, bs = Math.abs(Y) < 2 ? bufs : [bufs[Y > 0 ? 1 : 0]]; for (const b of bs) b.n++; for (let o = -lg; o <= lg; o++) { const x = R(FX + X - fy * o), y = R(FY + (Y + fx * o) * .77 - Z); if (x >= 0 && x < W && y >= 0 && y < H) for (const b of bs) b.u[y * W + x] = col; } } }
  bufs.forEach((b, i) => { if (!b.n) return; b.c.g.putImageData(b.d, 0, 0); bota(i ? 'rastroF' : 'rastroT', b.c, 0, 0); });
}
// golpe: P é a pose; w mistura com a espada no ombro (1 = no ombro); t liga o rastro; pernas = passo por cima da pose
export function golpe(F, helm, P, { w = 0, t = -1, suja = 0, passo } = {}) {
  sig = ''; limpa(); const i = oct(F), D = ROT[i], D2 = ROT[(i + P.gi + 8) % 8], f = [Math.cos(F), Math.sin(F)], l = [-f[1], f[0]], vib = P.treme ? (Math.floor(P.vt / 2) % 2 ? -.5 : .5) : 0, incx = f[0] * P.inc + l[0] * P.lat + vib, incy = (f[1] * P.inc + l[1] * P.lat) * .5;
  corpo(D2, helm, f, l, { pe: passo ? passo.pe : [P.pe, P.pd], al: passo ? passo.al : [P.le, P.ld], incx, incy, tr: P.tr, cb: P.cb, pisca: P.olho, z: P.z + (passo ? passo.z : 0) });
  const [h, d] = geo(F, P), sx = d[0], sy = d[1] * .77 - d[2] * .9; let s = Math.max(.62, Math.min(1, Math.hypot(sx, sy))) * P.st, an = Math.round(Math.atan2(sy, sx) / RAD / 3) * 3, hx = FX + h[0], hy = FY + h[1] * .77 - h[2] + P.tr, ke = h[1] + d[1] * 15 + .5;
  if (w > 0) { const [, , ld, , c, , o] = V[D], a0 = ld > 0 ? -142.2 : -37.8; let df = ((a0 - an + 540) % 360 + 360) % 360 - 180; if (Math.abs(df) > 90 && Math.sin((an + df / 2) * RAD) > 0) df -= Math.sign(df) * 360; an = Math.round((an + df * w) / 3) * 3; s += (1 - s) * w; hx += (FX + c[0] - hx) * w; hy += (FY - c[1] - hy) * w; if (w > .5) ke = o.indexOf('espada') > o.indexOf('tronco') ? 1 : -1; }
  an = ((an % 360) + 360) % 360; const ca = Math.cos(an * RAD), sa = Math.sin(an * RAD), cam = k => k < 0 ? 'tras' : 'frente';
  bota(cam(ke), lamina(an, R(s * 25) / 25, suja), hx + ca * 2.4 - 50, hy + sa * 2.4 - 50); mao(cam(Math.max(ke + .01, h[1])), hx, hy); if (w < .6) mao(cam(Math.max(ke + .02, h[1] + .01)), hx - ca * 3.2, hy - sa * 3.2);
  if (t >= 0) { const v0 = geo(F, pose(Math.max(t - 2, 0)))[1], v = Math.acos(Math.max(-1, Math.min(1, v0[0] * d[0] + v0[1] * d[1] + v0[2] * d[2]))) / RAD / 2; if (v > 4.5) rastro(F, t, P); }
  sobe();
}
// tiro: ergue o arco, puxa a corda com o corpo indo para tras, segura, solta e o arco pula na mao (tique = 1/60 s)
export function tiro(F, helm, t) {
  sig = ''; limpa(); const i = oct(F), D = ROT[i], f = [Math.cos(F), Math.sin(F)], q = (a, b, k = vai) => k(Math.max(0, Math.min(1, (t - a) / (b - a)))), sobeA = q(0, 5, sai), pux = t < 16 ? q(3, 12, vai) : 0, sol = t >= 16 ? Math.exp(-(t - 16) / 5) : 0, volta = q(28, 40), inc = -2 * pux + 1.8 * sol, vib = t >= 12 && t < 16 ? (Math.floor(t) & 1 ? .5 : 0) : 0;
  const cb = t < 16 ? R(pux) : R(sol * 1.4), firme = sobeA * (1 - volta);
  corpo(D, helm, f, 0, { pe: [-2 * firme, 2 * firme], al: [0, 0], incx: f[0] * inc, incy: f[1] * inc * .5, tr: R(pux * .6), cb, pisca: t >= 16 && t < 20 });
  const va = VA(D), c = [va.c[0] * va.e, va.c[1]], sg = va.sg * va.e, a1 = Math.atan2(f[1] * .77, f[0]), a0 = (sg > 0 ? 12 : 168) * RAD, w = Math.max(1 - sobeA, volta), df = Math.atan2(Math.sin(a0 - a1), Math.cos(a0 - a1)), an = a1 + df * w - sol * .16 * sg, r = 8 + sol * 1.5, hx = FX + f[0] * r * (1 - w) + c[0] * w, hy = FY + (f[1] * r * .77 - 7) * (1 - w) - (c[1] + 1) * w, ca = Math.cos(an), sa = Math.sin(an), L = w > .5 ? va.tras ? 'tras' : 'frente' : f[1] < -.2 ? 'tras' : 'frente', gx = hx - ca * 3.6, gy = hy - sa * 3.6, no = -.4 - 5.5 * pux;
  bota(L, bow(an, pux).c, gx - 24, gy - 24); if (t > 2 && t < 16) bota(L, arrow(an).c, gx + ca * (no + 8.5) - 16, gy + sa * (no + 8.5) - 16); mao(L, hx, hy);
  if (w < .7) { const k = t < 16 ? no : no - 7 * sol; mao(L, gx + ca * k + vib, gy + sa * k); } sobe();
}
export const BASEP = BASE;
export const mistura = (P, w) => { const o = {}; for (const c in BASE) o[c] = c === 'a' || c === 'el' || c === 'r' ? P[c] : c === 'gi' ? (w > .35 ? 0 : P.gi) : P[c] + (BASE[c] - P[c]) * w; o.olho = P.olho && w < .5; o.treme = 0; return o; };
// rolamento (o corpo encolhido girando) e escalada
const rol = {}; export function rola(helm, k) { const id = 'r' + helm + k; if (id === sig) return; sig = id; limpa(); if (!rol[id]) { const c = cv(24, 24), b = cv(24, 24); for (const n of ['pe', 'pd', 'tro', helm ? 'elmo' : 'cab']) b.g.drawImage(peca(n, 'SE', 0, 1), 0, n === 'pe' || n === 'pd' ? -3 : n === 'tro' ? -2 : 0); c.g.translate(12, 12); c.g.rotate(k * Math.PI / 2); c.g.drawImage(b, -12, -12); c.g.setTransform(1, 0, 0, 1, 0, 0); rol[id] = c; } bota('corpo', rol[id], FX - 12, FY - 21); sobe(); }
