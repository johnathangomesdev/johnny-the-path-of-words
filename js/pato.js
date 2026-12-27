import { liga } from './art.js';
// Pato em peças separadas, no mesmo padrão do João (joao.js): cada peça tem o próprio contorno, 5 desenhos e os 3 da esquerda espelhados.
export const PAL = { '0': '#24122a', n: '#d9921c', o: '#f9cb2e', p: '#fff08a', r: '#6b1430', s: '#a5262c', t: '#d83a3a', u: '#ff7a5a', w: '#16295c', x: '#1f4f94', y: '#3f82cc', z: '#8fd0f6', f: '#17804a', g: '#2fc25b', h: '#a4f58c' };
const PE1 = ['.000.', '0uut0', '0uut0', '.000.'], PE2 = ['.000.', '0tts0', '0tts0', '.000.'];
export const PECA = {
  cha: { S: [6, 4, ['...000..', '..0ggf0.', '.0hgts0.', '.0uttff0', '.0ggg00.', '0hg00...', '.00.....']], SE: [6, 4, ['...000..', '..0ggf0.', '.0hgts0.', '.0uttff0', '.0ggg00.', '0hg00...', '.00.....']], E: [6, 4, ['...000..', '..0ggf0.', '.0hgts0.', '.0uttff0', '.0ggg00.', '0hg00...', '.00.....']], NE: [6, 4, ['...000..', '..0ggf0.', '.0hgts0.', '.0uttff0', '.0ggg00.', '0hg00...', '.00.....']], N: [10, 4, ['..000...', '.0hgg0..', '.0utgg0.', '0hgtts0.', '.00ggg0.', '...00gf0', '.....00.']] },
  cab: { S: [7, 8, ['..000000..', '.0ppoooo0.', '0ppoooooo0', '0oo0oo0on0', '0oo0oo0on0', '0oouuuuon0', '.0ottttn0.', '..000000..']], SE: [7, 8, ['..000000..', '.0ppoooo0.', '0ppoooooo0', '0ooo0oo0o0', '0ooo0oo0o0', '0noouuuuu0', '.0nootttt0', '..0000000.']], E: [7, 8, ['..00000...', '.0ppooo0..', '0ppooooo0.', '0poooo0o0.', '0ooooo0o00.', '0noooooouu0', '.0noooottt0', '..00000000.']], NE: [7, 8, ['..000000..', '.0ppoooo0.', '0ppoooooo0', '0pooooooo0', '0ooooooon0', '0noooooonu0', '.0nnooonnt0', '..00000000.']], N: [7, 8, ['..000000..', '.0ppoooo0.', '0ppoooooo0', '0pooooooo0', '0ooooooon0', '0nooooonn0', '.0nnnnnn0.', '..000000..']] },
  tro: { S: [7, 15, ['..000000..', '.0zyyyyx0.', '0oooyxoon0', '0ppooonnn0', '.0oooonn0.', '..000000..']], SE: [7, 15, ['..000000..', '.0zyyyyx0.', '0ooooyxon0', '0nppooonn0', '.0noooon0.', '..000000..']], E: [6, 15, ['...000000.', '.00zyyyyx0.', '0p0ooooyx0', '0oopooooo0.', '.0nnooonn0.', '..0000000.']], NE: [6, 15, ['...000000..', '..0yyyyxx0.', '.00oooooon0', '0pponooonn0', '0oonnnnnn0.', '.00000000..']], N: [7, 15, ['..000000..', '.0yyyyxx0.', '0ooo00onn0', '0oo0pp0nn0', '.0n0oo0n0.', '..000000..']] },
  pe: { S: [12, 19, PE2], SE: [12, 19, PE2], E: [11, 19, PE2], NE: [7, 19, PE1], N: [7, 19, PE1] },
  pd: { S: [7, 19, PE1], SE: [7, 19, PE1], E: [8, 19, PE1], NE: [12, 19, PE2], N: [12, 19, PE2] },
};
// asas: desenhadas para o lado direito da tela; o outro lado é espelhado. [ponto do ombro x, y, linhas]
export const ASA = { fechada: [1, 1, ['.00.', '0oo0', '0oo0', '0nn0', '.00.']], solta: [1, 1, ['.00..', '0oo0.', '0noo0', '.0nn0', '..00.']], alta: [1, 4, ['...000', '..0pp0', '.0poo0', '0ooo0.', '0onn0.', '.000..']], meia: [1, 2, ['..0000.', '.0pppp0', '0ooooo0', '0onnn0.', '.000...']], baixa: [1, 1, ['.00...', '0ooo0.', '0nooo0', '.0nooo0', '..0nnn0', '...000.']] };
// direção: [desenho, espelha, ombro esquerdo, ombro direito (x, y e lado: 1 = direita da tela), ordem de trás para a frente]
export const V = {
  S: ['S', 0, [15, 17, 1], [8, 17, -1], ['pernas', 'tronco', 'asaE', 'asaD', 'cabeca', 'chapeu']], SE: ['SE', 0, [15, 17, 1], [8, 17, -1], ['asaE', 'pernas', 'tronco', 'asaD', 'cabeca', 'chapeu']],
  E: ['E', 0, [12, 16, -1], [11, 17, -1], ['longe', 'pernas', 'tronco', 'cabeca', 'chapeu', 'asaD']], NE: ['NE', 0, [8, 17, -1], [15, 17, 1], ['asaD', 'pernas', 'tronco', 'asaE', 'cabeca', 'chapeu']], N: ['N', 0, [8, 17, -1], [15, 17, 1], ['asaE', 'asaD', 'pernas', 'tronco', 'cabeca', 'chapeu']],
};
export const ROT = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'], BASE = { SW: 'SE', W: 'E', NW: 'NE' };
const F = { S: [0, 1], SE: [.7, .7], E: [1, 0], NE: [.7, -.7], N: [0, -1] }, R = v => Math.floor(v + .5), TAU = Math.PI * 2;
// ---------- animações: poses por quadro (z sobe; tr tronco, cb cabeça e ch chapéu descem; inc inclina para a frente; lat balança)
const passo = (n, am, sobe) => Array.from({ length: n }, (_, i) => { const p = i / n * TAU, s = Math.sin(p), lf = q => Math.max(0, Math.cos(q)) * sobe; return { s, pe: am * s, pd: -am * s, le: lf(p), ld: lf(p + Math.PI), c: Math.cos(2 * p) }; });
export const ANIM = {
  parado: { ms: 170, q: [{}, { cb: 0, ch: 0 }, { cb: 1, ch: 0 }, { tr: 0, cb: 1, ch: 1 }, { cb: 1, ch: 1, pisca: 1 }, { cb: 0, ch: 1 }] },
  andar: { ms: 95, q: passo(8, 1.5, 1.4).map((k, i) => ({ pe: k.pe, pd: k.pd, le: k.le, ld: k.ld, lat: k.s > .5 ? 1 : k.s < -.5 ? -1 : 0, z: k.c > .5 ? 1 : 0, cb: k.c < -.5 ? 1 : 0, ch: k.c < -.5 ? 0 : k.c > .5 ? 1 : 0, asa: 'fechada' })) },
  correr: { ms: 62, q: passo(8, 2.6, 2.2).map((k, i) => ({ pe: k.pe, pd: k.pd, le: k.le, ld: k.ld, inc: 1.6, z: k.c > .5 ? 2 : k.c > -.5 ? 1 : 0, cb: k.c < -.5 ? 1 : 0, ch: 0, asa: k.c > .5 ? 'meia' : k.c < -.5 ? 'solta' : 'baixa' })) },
  reverencia: { ms: 260, q: [{ cb: 1, ch: 1, asa: 'meia' }, { tira: 1, asa: 'alta', z: 1 }, { tira: 1, asa: 'meia', cb: 1, inc: 1 }, { tira: 1, asa: 'solta', cb: 2, inc: 1, pisca: 1 }, { tira: 1, asa: 'solta', cb: 2, inc: 1, pisca: 1 }, { tira: 1, asa: 'solta', cb: 1 }] },
  voar: { ms: 80, q: [{ asa: 'alta', tr: 1, cb: 2, ch: 2 }, { asa: 'alta', tr: 1, cb: 2, ch: 3 }, { asa: 'baixa', z: 3, cb: 0, ch: 0, le: -1, ld: -1 }, { asa: 'alta', z: 6, ch: 0, le: 0, ld: 1 }, { asa: 'meia', z: 8, ch: -1, le: 1, ld: 1 }, { asa: 'baixa', z: 10, cb: 0, ch: -1, le: 0, ld: 0 }, { asa: 'alta', z: 9, ch: -1, le: 1, ld: 1 }, { asa: 'meia', z: 7, ch: -2, le: 0, ld: 0 }, { asa: 'alta', z: 3, ch: -2, le: -1, ld: -1 }, { asa: 'baixa', tr: 1, cb: 2, ch: 0, pisca: 1 }, { asa: 'solta', tr: 0, cb: 1, ch: 1 }, { cb: 0, ch: 0 }] },
};
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.g = c.getContext('2d'); return c; };
const pinta = (c, rows, x, y, m) => { const W = Math.max(...rows.map(r => r.length)); rows.forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.') { c.g.fillStyle = PAL[k]; c.g.fillRect(R(x) + (m ? W - 1 - i : i), R(y) + j, 1, 1); } })); };
export const pecaSo = (n, d) => { if (n[0] === 'a') { const rows = ASA.fechada[2], c = cv(6, 6), o = V[d][n === 'asaE' ? 2 : 3]; pinta(c, rows, 1, 0, o[2] < 0); return c; } const [, , r] = PECA[n][d], c = cv(Math.max(...r.map(l => l.length)), r.length); pinta(c, r, 0, 0); return c; };
// monta um quadro; W x H com os pés em (14, H-6)
export const LARG = 32, ALT = 42; const memo = {};
export function pato(dir, an = 'parado', i = 0) {
  const id = dir + an + i; if (memo[id]) return memo[id]; const esp = BASE[dir], d = esp || dir, P = { z: 0, tr: 0, cb: 0, ch: 0, inc: 0, lat: 0, pe: 0, pd: 0, le: 0, ld: 0, asa: 'fechada', ...ANIM[an].q[i] }, c = cv(LARG, ALT), f = F[d], X = 4, Y = ALT - 25 - P.z, ix = f[0] * P.inc + f[1] * P.lat, iy = Math.max(0, f[1]) * P.inc * .5;
  const pec = (n, dx = 0, dy = 0) => { const [x, y, r] = PECA[n][d]; pinta(c, r, X + x + dx, Y + y + dy); }, pe = n => pec(n, f[0] * P[n], f[1] * P[n] * .4 - (n === 'pe' ? P.le : P.ld));
  const asa = (o, dx = 0, dy = 0) => { const [ax, ay, r] = ASA[P.asa], W = Math.max(...r.map(l => l.length)), m = o[2] < 0; pinta(c, r, X + o[0] + dx + ix * .5 - (m ? W - 1 - ax : ax), Y + o[1] + dy + P.tr + iy * .4 - ay, m); };
  for (const n of V[d][4]) { if (n === 'pernas') { pe('pe'); pe('pd'); } else if (n === 'tronco') pec('tro', ix * .5, P.tr + iy * .4); else if (n === 'cabeca') { pec('cab', ix, P.cb + iy); if (P.pisca) { const [x, y, r] = PECA.cab[d]; [...r[3]].forEach((k, q) => { if (k === '0' && q > 0 && r[3][q - 1] === 'o' && r[3][q + 1] === 'o') { c.g.fillStyle = PAL.o; c.g.fillRect(X + x + R(ix) + q, R(Y + y + P.cb + iy) + 3, 1, 1); } }); } } else if (n === 'chapeu' && P.tira) { const r = PECA.cha[d][2]; pinta(c, r, P.asa === 'alta' ? X + 17 : X + 17, Y + (P.asa === 'alta' ? 6 : P.asa === 'meia' ? 11 : 16)); } else if (n === 'chapeu') pec('cha', ix, Math.min(P.cb, Math.max(P.cb - 1, P.ch)) + iy); else if (n === 'longe') { if (P.asa !== 'fechada' && P.asa !== 'solta') asa([14, 16, -1]); } else asa(V[d][n === 'asaE' ? 2 : 3]); }
  if (esp) { const m = cv(LARG, ALT); m.g.translate(LARG - 1, 0); m.g.scale(-1, 1); m.g.drawImage(c, 0, 0); return memo[id] = m; } return memo[id] = c;
}

// ---------- no jogo: quadros prontos para o Spr, escolhidos pela velocidade e pela altura ----------
const fm = {}; export const quadro = (dir, an, i) => fm[dir + an + i] ||= { c: pato(dir, an, i), w: LARG, h: ALT, ax: 15.5, ay: 2 };
export const rosto = () => { const c = cv(14, 14); pinta(c, PECA.cab.SE[2], 2, 5); pinta(c, PECA.cha.SE[2], 1, 1); return c; };
export const quadros = (dir, an) => ANIM[an].q.map((_, i) => quadro(dir, an, i));
liga.pato = rosto;
