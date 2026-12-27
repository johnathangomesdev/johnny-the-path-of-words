// Arte em pixel desenhada por código. Mesmo padrão dos Piglets: contorno #1e0427, paleta curta, formas gordinhas.
export const OUT = '#1e0427';
let s = 7;
export const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
export const seed = n => { s = n >>> 0; };
export const rr = (a, b) => a + (b - a) * rnd();
export const pick = a => a[Math.floor(rnd() * a.length)];
export function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.g = c.getContext('2d', { willReadFrequently: true }); c.g.imageSmoothingEnabled = false; return c; }
export function outline(c, col = OUT) {
  const { width: w, height: h } = c, g = c.g, d = g.getImageData(0, 0, w, h).data;
  const A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 40;
  g.fillStyle = col;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) g.fillRect(x, y, 1, 1);
  return c;
}
export function stamp(c, rows, pal, ox = 1, oy = 1, flip) {
  const W = Math.max(...rows.map(r => r.length));
  rows.forEach((r, y) => [...r].forEach((k, x) => { if (pal[k]) { c.g.fillStyle = pal[k]; c.g.fillRect(ox + (flip ? W - 1 - x : x), oy + y, 1, 1); } }));
  return c;
}
export function art(rows, pal) { const c = cv(Math.max(...rows.map(r => r.length)) + 2, rows.length + 2); return outline(stamp(c, rows, pal)); }
// elipse sombreada em tons chapados, luz de cima à esquerda
export function ball(c, cx, cy, rx, ry, pal) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const a = (x + .5 - cx) / rx, b = (y + .5 - cy) / ry; if (a * a + b * b > 1) continue;
    const l = -a * .5 - b * .75 + (((x * 7 + y * 13) % 11) - 5) * .012;
    c.g.fillStyle = l > .5 ? pal[2] : l > -.35 ? pal[1] : pal[0]; c.g.fillRect(x, y, 1, 1);
  }
}
const px = (c, col, ...r) => { c.g.fillStyle = col; for (const [x, y, w = 1, h = 1] of r) c.g.fillRect(x, y, w, h); };
export const frame = (c, ax = c.width / 2, ay = 1) => ({ c, w: c.width, h: c.height, ax, ay });

// ---------- João Carlos e a família (16 px) ----------
const SK = { f: '#f7c9a0', F: '#e09a72', k: '#1d1020', w: '#ffffff', p: '#e8806a' };
const JOAO = { ...SK, h: '#3a2018', H: '#5e3420', o: '#8a5230', t: '#a5262c', T: '#d83338', L: '#ff7a5a', b: '#1f4984', B: '#437cc3', s: '#f4efe2', S: '#a1adbc' };
const BODY = {
  S: ['....hhhhhh....', '..hhHHHHHHhh..', '.hHHooHHHHHHh.', '.hHHHHHHHHHHh.', '.hHHfHffHfHHh.', '.hHffffffffHh.', '.Fffkwffkwffh.', '..ffkkffkkff..', '...pffffffp...', '....tffffT....', '..tTTLLTTTTt..', '..ftTTTTTTtf..', '..fbBBBBBBbf..', '...bBb..bBb...', '...sS....sS...'],
  SE: ['....hhhhhh....', '..hhHHHHHHhh..', '.hHHooHHHHHHh.', '.hHHHHHHHHHHh.', '.hHHHHffHffHh.', '.hHHffffffffh.', '.hFfffkwffkw..', '..FfffkkffkkF.', '...fpfffffpf..', '....tfffff....', '..tTTTLLTTTt..', '..tfTTTTTTtf..', '..bfBBBBBBbf..', '...bBb..bBb...', '...sS...sS....'],
  E: ['....hhhhhh....', '..hhHHHHHHh...', '.hHHooHHHHHh..', '.hHHHHHHHHHh..', '.hHHHHHHHfff..', '.hHHHhffffff..', '.hHHFffffkwf..', '..hhfffffkkf..', '....ffffffpf..', '....tTffff....', '...tTTLLTt....', '...tTffTTt....', '...bBffBBb....', '....bBbBb.....', '....sS.sS.....'],
  NE: ['....hhhhhh....', '..hhHHHHHHhh..', '.hHHHHooHHHHh.', '.hHHHHHHHHHHh.', '.hHHHHHHHHHff.', '.hHHHHHHHHfff.', '.hhHHHHHHHFff.', '..hhHHHHHhff..', '...hhhhhhff...', '....tTTTTt....', '..tTTTTLLTTt..', '..ftTTTTTTtf..', '..fbBBBBBBbf..', '...bBb..bBb...', '...sS...sS....'],
  N: ['....hhhhhh....', '..hhHHHHHHhh..', '.hHHooHHHHHHh.', '.hHHHHHHHHHHh.', '.hHHHHHHHHHHh.', '.hHHHHHHHHHHh.', '.FhHHHHHHHHhF.', '..hhHHHHHHhh..', '...hhhhhhhh...', '....tTTTTt....', '..tTTLLTTTTt..', '..ftTTTTTTtf..', '..fbBBBBBBbf..', '...bBb..bBb...', '...sS....sS...'],
};
// elmo do rei goblin: couro de aviador, óculos na testa e conchas nos ouvidos
const HELM = {
  S: ['....mmmmmm....', '..mmMMMMMMmm..', '.mMMnnMMMMMMm.', '.qcCCqqqCCCcq.', '.mMcccMMcccMm.', 'qQm........mQq', 'qQq........qQq', '.qq........qq.'],
  SE: ['....mmmmmm....', '..mmMMMMMMmm..', '.mMMnnMMMMMMm.', '.mqqcCCqqCCcq.', '.mMMMcccMcccm.', '.mqQQ.......m.', '.qQQQq........', '..qqq.........'],
  E: ['....mmmmmm....', '..mmMMMMMMm...', '.mMMnnMMMMMm..', '.mqqqqqqcCCc..', '.mMMMMMMMccc..', '.mMqQQq.......', '.mMQQQQ.......', '..mqQQq.......'],
  NE: ['....mmmmmm....', '..mmMMMMMMmm..', '.mMMMMnnMMMMm.', '.mqqqqqqqqqqm.', '.mMMMMMMMMMMm.', '.mMMMMMMMqQQ..', '.mmMMMMMMQQQ..', '..mmMMMMmqQq..'],
  N: ['....mmmmmm....', '..mmMMMMMMmm..', '.mMMnnMMMMMMm.', '.mqqqqqqqqqqm.', '.mMMMMMMMMMMm.', 'qQMMMMMMMMMMQq', 'qQmMMMMMMMMmQq', '.qmmMMMMMMmmq.'],
};
const HMP = { m: '#5a2f1a', M: '#934b1e', n: '#c66e2d', q: '#c98a1a', Q: '#ffd23f', c: '#2f68a8', C: '#8ff0ff' };
function legs(c, k, top = 3) { // passo: um pé sobe 1 px
  if (!k) return c; const w = c.width, h = c.height, n = cv(w, h), y = h - top; n.g.drawImage(c, 0, 0);
  const x = k === 1 ? 0 : w / 2 | 0; n.g.clearRect(x, y, w / 2, top); n.g.drawImage(c, x, y + 1, w / 2, top - 1, x, y, w / 2, top - 1); return n;
}
// João em camadas: pernas < tronco < espada < cabeça < mão. Juntas e paradas, dão o mesmo desenho inteiriço.
// Cada direção traz { legs:[4 passos], torso, torsoC (braço solto para segurar), head, cover (costas por cima do cabo) }.
const solid = (c, x, y) => c.g.getImageData(x, y, 1, 1).data[3] > 40;
function part(rows, full, extra) { // contorno próprio, sem riscar as outras partes do corpo
  const c = cv(16, 17); stamp(c, rows, JOAO); extra?.(c); const own = cv(16, 17); own.g.drawImage(c, 0, 0); outline(c);
  for (let y = 0; y < 17; y++) for (let x = 0; x < 16; x++) if (solid(full, x, y) && !solid(own, x, y)) c.g.clearRect(x, y, 1, 1);
  return c;
}
export function joaoFrames(helm) {
  const o = {}, no = n => Array(n).fill('');
  for (const f in BODY) {
    const R = BODY[f], full = cv(16, 17), hat = c => helm && stamp(c, HELM[f], HMP); stamp(full, R, JOAO); hat(full);
    const skin = k => k === 'f' || k === 'F', hip = [...R[12]].map((k, x) => (skin(k) ? (x > 3 && x < 10 ? 'B' : '.') : k)).join('');
    const tr = [R[9], R[10], R[11], [...R[12]].map(k => (skin(k) ? k : '.')).join('')], left = f === 'N'; // N: o cabo fica do lado esquerdo da tela
    const free = tr.map((r, i) => (i < 1 ? r : [...r].map((k, x) => (skin(k) && (f === 'E' ? 1 : left ? x < 7 : x > 6) ? (i < 3 && f === 'E' ? 'T' : '.') : k)).join('')));
    const legsC = part([...no(12), hip, R[13], R[14]], full), torso = part([...no(9), ...tr], full), torsoC = part([...no(9), ...free], full);
    const cover = cv(16, 17); cover.g.drawImage(torsoC, 0, 0); cover.g.clearRect(left ? 10 : 0, 0, 6, 17);
    o[f] = { legs: [0, 1, 0, 2].map(k => frame(legs(legsC, k))), torso: frame(torso), torsoC: frame(torsoC), head: frame(part(R.slice(0, 9), full, hat)), cover: frame(cover) };
  }
  o.roll = [0, 1, 2, 3].map(k => { const c = cv(18, 18), b = cv(14, 14); stamp(b, BODY.S.slice(0, 13), JOAO, 0, 0); if (helm) stamp(b, HELM.S, HMP, 0, 0); c.g.translate(9, 9); c.g.rotate(k * Math.PI / 2); c.g.drawImage(b, -7, -7); c.g.setTransform(1, 0, 0, 1, 0, 0); return frame(outline(c)); });
  return o;
}
// antebraço e punho fechado em volta do cabo
export const joaoHand = () => { const c = cv(18, 17); px(c, JOAO.T, [10, 10, 2, 2]); px(c, JOAO.t, [10, 11, 2, 1]); px(c, SK.f, [12, 9, 3, 3]); px(c, SK.F, [12, 11, 3, 1], [13, 10, 1, 1]); return frame(outline(c), 8); };
export const joaoHead = helm => { const c = cv(16, 12); stamp(c, BODY.SE.slice(0, 10), JOAO); if (helm) stamp(c, HELM.SE, HMP); return outline(c); };
function person(p, o = {}) {
  const r = BODY.S.slice(), P = { ...JOAO, ...p }; if (o.tall) r.splice(12, 0, '..ftTTTTTTtf..', '...tTTTTTTt...'); if (o.tall) r.splice(r.length - 2, 0, '...bBb..bBb...');
  const c = cv(16, r.length + 2); stamp(c, r, P);
  if (o.long) px(c, P.h, [1, 5, 2, 8], [13, 5, 2, 8]), px(c, P.H, [2, 5, 1, 7], [13, 5, 1, 7]);
  if (o.skirt) { px(c, P.b, [4, r.length - 3, 9, 2]); px(c, P.B, [5, r.length - 4, 7, 2]); }
  if (o.scarf) px(c, '#7a4fc0', [4, 10, 8, 2]), px(c, '#a87ae8', [5, 10, 5, 1], [9, 12, 2, 3]);
  if (o.beard) px(c, P.h, [4, 9, 8, 1], [5, 10, 6, 1]);
  if (o.bow) px(c, '#ff5a8a', [9, 0, 2, 3], [12, 0, 2, 3]), px(c, '#c8305a', [11, 1, 1, 1]);
  return frame(outline(c));
}
export const FAM = {
  mae: s => person({ h: '#4a2217', H: '#7a3a20', o: '#a85a30', t: '#2a7a6a', T: '#3fa88e', L: '#8fe0c0', b: '#5a3a5c', B: '#8a5a8c' }, { tall: 1, long: 1, scarf: s }),
  pai: () => person({ h: '#24151c', H: '#3a2420', o: '#5a3a30', t: '#3a5a2a', T: '#5b8a38', L: '#93cc50', b: '#4a3a2a', B: '#6a5238' }, { tall: 1, beard: 1 }),
  irma: b => person({ h: '#5a2a18', H: '#8a4424', o: '#c06a34', t: '#c98a1a', T: '#f9c32c', L: '#fff0a0', b: '#c8305a', B: '#ff6a9a' }, { long: 1, skirt: 1, bow: b }),
};
// ---------- pato de chapéu ----------
const DP = { y: '#e5a919', Y: '#ffd93a', L: '#fff29a', k: '#1d1020', w: '#fff', o: '#c85a1a', O: '#ff9a3c', h: '#4a2a1a', H: '#7a4a28', n: '#a8703a', r: '#9c1d23' };
const DUCK = ['....hhhhh.....', '...hHnHHHh....', '...rrrrrrr....', '.hHHHHHHHHHh..', '...yYYYYYy....', '...YYYkwYYOO..', '...YYYkkYOOOo.', '...yYYYYYoo...', 'y...yYYYy.....', 'yYyyYYLLYy....', '.yYYYyyYYY....', '.yYYYYyYYy....', '..yyYYYYy.....', '....o..o......', '....OO.OO.....'];
export const duckFrames = () => { const c = cv(16, 17); stamp(c, DUCK, DP); outline(c); return [0, 1, 0, 2].map(k => frame(legs(c, k, 3))); };
export const duckBow = () => { const c = cv(20, 17), r = DUCK.slice(); for (let i = 0; i < 4; i++) r[i] = '.'; r[3] = '...yYYYYYy....'; stamp(c, r, DP); stamp(c, DUCK.slice(0, 4).map(l => l.slice(2, 12)), DP, 10, 9); return frame(outline(c)); };
export const duckHead = () => { const c = cv(16, 12); stamp(c, DUCK.slice(0, 10), DP); return outline(c); };
// ---------- borboleta azul ----------
export const flyFrames = () => [['bB...Bb', 'BCB.BCB', 'BCCkCCB', '.BCkCB.', '.bBkBb.', '.b...b.'], ['.......', '.bB.Bb.', '.BCkCB.', '.BCkCB.', '..bkb..', '.......']].map(r => frame(art(r, { b: '#1f5ac8', B: '#3f9aff', C: '#a8ecff', k: '#120e36' })));
// ---------- espada da coragem (girada pixel a pixel) ----------
function weaponPx(c, x0, y0, ang, fn, max = 60) {
  const ca = Math.cos(ang), sa = Math.sin(ang);
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const dx = x + .5 - x0, dy = y + .5 - y0, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; if (u < -14 || u > max) continue; const k = fn(u, v); if (k) { c.g.fillStyle = k; c.g.fillRect(x, y, 1, 1); } }
}
const blade = dirty => (u, v) => {
  const a = Math.abs(v);
  if (dirty) { const n = Math.sin(u * 1.7 + v * 2.3) + Math.sin(u * .6 - v * 1.9); const k = blade(0)(u, v); if (!k) return null; return n > .9 ? '#6aae3c' : n > .1 ? '#7a5a3a' : n > -.8 ? '#5a4030' : '#94866e'; }
  if (u < -8.5 && u > -12 && a < 2.2) return a < 1 ? '#8ff0ff' : '#c98a1a';
  if (u <= 0 && u >= -8.5 && a < 1.3) return Math.floor(u) & 1 ? '#437cc3' : '#1f4984';
  if (u > 0 && u < 3.4 && a < 8 - u * .6) return a > 5.5 ? '#fff6c0' : u < 1.4 ? '#f9d32c' : '#c98a1a';
  if (u >= 3.4 && u < 38) {
    const w = u < 8 ? 4 + (u - 3.4) * .35 : u > 30 ? 5.6 - (u - 30) * .66 : 5.6; if (a > w) return null;
    if (u < 7 && a < 2) return '#c98a1a'; if (a < 1.1 && u < 29) return Math.floor(u / 3) % 3 ? '#2f6fb6' : '#8ff0ff';
    if (v < -w + 1.6) return '#ffffff'; if (v < 0) return '#d4dcea'; if (v > w - 1.4) return '#5f6b86'; return '#98a6c0';
  } return null;
};
export const NANG = 48; const swc = {};
export function sword(ang, dirty, cut) { // cut 1: sem cabo (escondido atrás do corpo); 2 e 3: guarda sem a ponta que sobraria ao lado da cabeça
  const i = ((Math.round(ang / (Math.PI * 2) * NANG) % NANG) + NANG) % NANG, k = i + (dirty ? 'd' : '') + (cut ? 'c' + cut : ''), fn = blade(dirty); if (!swc[k]) { const c = cv(84, 84); weaponPx(c, 42, 42, i / NANG * Math.PI * 2, cut ? (u, v) => (cut === 1 ? u < 3.4 : u < 3.4 && (cut === 2 ? v : -v) > 4) ? null : fn(u, v) : fn); swc[k] = frame(outline(c), 42, 42); } return swc[k]; }
export const swordIcon = () => { const c = cv(26, 26); weaponPx(c, 7, 19, -Math.PI / 4, (u, v) => blade(0)(u / .5, v / .5)); return outline(c); };
// arcos de corte, deitados no chão 3D
export function crescent(full) {
  const N = 104, c = cv(N, N), a0 = full ? -3.1 : -1.5, a1 = full ? 3.1 : 1.55;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = x - N / 2 + .5, dy = y - N / 2 + .5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (a < a0 || a > a1) continue;
    const t = (a - a0) / (a1 - a0), th = 25 * Math.pow(t, .75) * Math.min(1, (1 - t) * 12 + .3), q = (51 - r) / th; if (q < 0 || q > 1) continue;
    const k = q < .14 ? [255, 255, 255, 1] : q < .36 ? [214, 246, 255, .95] : q < .62 ? [110, 200, 255, .8] : q < .84 ? [58, 130, 240, .55] : [70, 70, 200, .3];
    if (q > .45 && ((x + y) & 1) && t < .5) continue; c.g.fillStyle = `rgba(${k[0]},${k[1]},${k[2]},${k[3] * Math.min(1, .3 + t)})`; c.g.fillRect(x, y, 1, 1);
  } return c;
}
export function burst() { const c = cv(49, 49); for (let y = 0; y < 49; y++) for (let x = 0; x < 49; x++) { const dx = x - 24, dy = y - 24, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), sp = Math.pow(Math.abs(Math.cos(a * 4 + .4)), 7), R = 6 + sp * (Math.abs(Math.cos(a * 2 + .4)) > .6 ? 18 : 11); if (r < R) { c.g.fillStyle = r < R * .5 ? '#ffffff' : r < R * .78 ? '#fff6c0' : '#ffc34c'; c.g.fillRect(x, y, 1, 1); } } return frame(c, 24.5, 24.5); }
export function puff(p = ['#b8935f', '#e2c795', '#fff3d8']) { const c = cv(18, 18); [[9, 9, 6], [5, 11, 4], [13, 11, 4]].forEach(([x, y, r]) => ball(c, x, y, r, r, p)); return frame(c, 9, 9); }
// ---------- goblins do eco ----------
const GP = { g: '#3f7a26', G: '#6aae3c', L: '#9fd455', E: '#c97a5a', e: '#3f7a26', y: '#ffe658', k: '#1d1020', n: '#2f5a1e', w: '#f8fdfe', m: '#5a1626', b: '#4a2217', B: '#934b1e', s: '#c66e2d', l: '#331a15', q: '#a1adbc', Q: '#eef2f6', x: '#575a66', r: '#5a2f8a', R: '#8a55c8' };
const GOB = ['.....gGLLGg.....', '....gGGLLGGg....', 'e..gGGGGGGGGg..e', 'eEegGGGGGGGGgeEe', '.eEggnGGGGnggEe.', '..eegynGGnygee..', '...ggkyGGykgg...', '...gGGGnnGGGg...', '...ggwmmmmwgg...', '....ggmwwmgg....', '...bBsBBBBsBb...', '..gGBBqBBqBBGg..', '..gGbBBBBBBbGg..', '....lBlBBlBl....', '....gg....gg....'];
const GOPEN = { 7: '...ggwmmmmwgg...', 8: '...gmmmmmmmmg...', 9: '....gmwwwwmg....' };
const HOOD = ['.....rrRRrr.....', '....rRRRRRRr....', '...rRRRRRRRRr...', '...rRrrrrrrRr...'];
const horn = (u, v) => { const a = Math.abs(v); if (u > -5 && u < 22) { const w = 1.5 + Math.max(0, u - 4) * .06 + Math.max(0, u - 12) * .55; if (a < w) return u > 20 ? '#fff6c0' : Math.floor(u) % 7 === 0 ? '#8a5a1a' : v < -w * .3 ? '#ffd23f' : v > w * .4 ? '#a86a10' : '#e5a919'; } return null; };
const club = (u, v) => { const a = Math.abs(v); if (u > -6 && u < 26) { const w = u < 4 ? 1.4 : 1.4 + (u - 4) * .2; if (a < w) return v < -w * .35 ? '#c66e2d' : v > w * .4 ? '#4a2217' : '#934b1e'; if (u > 12 && a < w + 2.4 && Math.floor(u) % 5 < 2) return '#eef2f6'; } return null; };
function goblin(o) {
  const c = cv(60, 48), X = 22, Y = 32, P = { ...GP, ...(o.pal || {}) }; let g = GOB.slice();
  if (o.open) for (const k in GOPEN) g[k] = GOPEN[k]; if (o.back) g = g.map((r, i) => i < 10 ? r.replace(/[yknwm]/g, 'G') : r);
  stamp(c, g, P, X, Y); if (o.hood) stamp(c, HOOD, P, X, Y); outline(c);
  const w = cv(60, 48), t = cv(60, 48); weaponPx(w, X + 13, Y + 10, o.open ? -.5 : -1.15, o.w, 30); outline(w);
  if (o.back) { t.g.drawImage(w, 0, 0); t.g.drawImage(c, 0, 0); return t; } c.g.drawImage(w, 0, 0); px(c, P.L, [X + 12, Y + 9, 3, 2]); px(c, P.G, [X + 12, Y + 11, 3, 1]); return c;
}
const gset = o => { const f = {}; for (const [k, x] of [['a', {}], ['o', { open: 1 }], ['b', { back: 1 }]]) { const c = goblin({ ...o, ...x }); f[k] = [0, 1, 0, 2].map(i => frame(legs(c, i, 3), 30)); } return f; };
function king(open) {
  const c = cv(72, 64), S = ['#3f7a26', '#5f9a34', '#93cc50'], B = ['#4a2217', '#7a3a1c', '#a8562a'];
  ball(c, 24, 58, 7, 5, S); ball(c, 47, 58, 7, 5, S); ball(c, 36, 44, 20, 16, S); ball(c, 36, 48, 18, 12, B); px(c, '#f9d32c', [28, 40, 16, 3]); px(c, '#c98a1a', [28, 43, 16, 1], [34, 39, 5, 6]);
  ball(c, 13, 44, 6, 8, S); ball(c, 59, 44, 6, 8, S); for (const [x, d] of [[12, -1], [60, 1]]) { ball(c, x, 22, 9, 5, S); px(c, '#c97a5a', [x - 4 - d, 21, 8, 3]); }
  ball(c, 36, 24, 19, 16, S); // cabeça
  ball(c, 36, 15, 18, 11, ['#5a2f1a', '#934b1e', '#c66e2d']); px(c, '#5a2f1a', [18, 20, 36, 2]); for (const x of [27, 45]) { ball(c, x, 14, 6, 5, ['#a86a10', '#f9d32c', '#fff6c0']); ball(c, x, 14, 4, 3, ['#2f68a8', '#5aa0e6', '#c8f4ff']); }
  for (const x of [17, 55]) { ball(c, x, 25, 5, 7, ['#a86a10', '#f9d32c', '#fff6c0']); ball(c, x, 25, 3, 4, B); } px(c, '#f9d32c', [31, 3, 2, 4], [36, 1, 2, 6], [41, 3, 2, 4], [31, 6, 12, 2]);
  px(c, '#2f5a1e', [25, 23, 8, 2], [40, 23, 8, 2]); px(c, '#ffe658', [27, 25, 6, 3], [40, 25, 6, 3]); px(c, '#d33333', [30, 25, 2, 3], [41, 25, 2, 3]);
  if (open) { ball(c, 36, 34, 9, 6, ['#3a0a1a', '#5a1626', '#7a2036']); px(c, '#f8fdfe', [29, 29, 3, 4], [41, 29, 3, 4], [33, 37, 2, 2], [38, 37, 2, 2]); } else { px(c, '#5a1626', [27, 32, 19, 3]); px(c, '#f8fdfe', [28, 30, 3, 4], [42, 30, 3, 4], [34, 32, 2, 2], [38, 32, 2, 2]); }
  return frame(outline(c), 36, 1);
}
// ---------- clarões: besouros vaga-lume ----------
function beetle(o) {
  const k = o.k, W = Math.round(34 * k), H = Math.round(28 * k), c = cv(W + 4, H + 4), G = o.hot ? ['#ffd23f', '#fff6c0', '#ffffff'] : ['#c98a1a', '#ffd23f', '#fff6c0'], S = ['#1c2541', '#2f4a7a', '#5a86c8'], E = (x, y, a, b, p) => ball(c, x * k + 2, y * k + 2, a * k, b * k, p);
  const wy = o.w ? 5 : 9; c.g.globalAlpha = .75; E(11, wy, 8, o.w ? 6 : 3, ['#8fd8f0', '#c8f4ff', '#ffffff']); E(24, wy, 8, o.w ? 6 : 3, ['#8fd8f0', '#c8f4ff', '#ffffff']); c.g.globalAlpha = 1;
  E(17, 19, 11, 8, G); E(17, 14, 10, 7, S); px(c, '#120e36', [Math.round(17 * k) + 1, Math.round(8 * k), Math.max(1, k | 0), Math.round(13 * k)]); E(17, 22, 7, 4.5, ['#120e36', '#1c2541', '#2f4a7a']);
  for (const x of [13, 21]) { E(x, 21.5, 2.4, 2.2, o.hot ? ['#fff', '#fff', '#fff'] : ['#ff9a3c', '#ffe658', '#fff6c0']); } px(c, '#c98a1a', [10 * k + 1 | 0, 24 * k | 0, Math.ceil(k), 3 * k | 0], [23 * k + 2 | 0, 24 * k | 0, Math.ceil(k), 3 * k | 0]);
  return frame(outline(c));
}
// ---------- silhuetas, conjuradores, mago, multidão ----------
function shade(v, w) {
  const c = cv(18, 24), P = [['#1a0f33', '#33205c', '#5a3f94'], ['#0f1a33', '#20335c', '#3f5f94'], ['#2a0f2a', '#4c1f50', '#843f8a']][v % 3];
  ball(c, 9, 15, 6, 7, P); ball(c, 9, 7, 5 - (v % 2) * .6, 5.4, P); px(c, P[1], [3 + w, 20, 3, 3], [8, 20, 2, 2 + w], [12 - w, 20, 3, 3]); px(c, '#eafcff', [6, 6, 2, 3], [10, 6, 2, 3]); return frame(outline(c, '#0d0418'));
}
function robe(p, o = {}) {
  const c = cv(o.big ? 46 : 32, o.big ? 48 : 30), cx = o.big ? 20 : 13, by = c.height - 2, H = o.big ? 28 : 16;
  for (let y = 0; y < H; y++) { const w = (o.big ? 6 : 4) + y * (o.big ? .3 : .28); for (let x = Math.ceil(cx - w); x < cx + w; x++) { const q = (x - cx) / w; c.g.fillStyle = q < -.35 ? p[2] : q < .45 ? p[1] : p[0]; c.g.fillRect(x, by - H + y, 1, 1); } }
  const hy = by - H - (o.big ? 1 : 0), R = o.big ? 9 : 6; ball(c, cx, hy, R, R, p); ball(c, cx, hy + 2, R - 2.5, R - 3, ['#0d0418', '#120e26', '#1d1838']); px(c, o.eye || '#ff5a8a', [cx - 4 + (o.big ? 0 : 1), hy + 1, 2, o.big ? 3 : 2], [cx + 2, hy + 1, 2, o.big ? 3 : 2]);
  if (o.big) { for (let i = 0; i < 12; i++) px(c, i > 8 ? p[2] : p[1], [cx - 9 + i, hy - 6 - i, 18 - i * 1.5 | 0, 1]); px(c, '#f9d32c', [cx - 10, hy - 6, 20, 2]); px(c, '#c98a1a', [cx - 4, by - 14, 8, 2]); }
  const sx = o.big ? 38 : 26, sy = o.big ? 8 : 6; px(c, '#5a2f1a', [sx, sy, 2, by - sy]); px(c, '#934b1e', [sx, sy, 1, by - sy]); ball(c, sx + 1, sy - 1, o.big ? 5 : 3.4, o.big ? 5 : 3.4, o.cast ? ['#ff5a8a', '#ffb0d0', '#ffffff'] : ['#7a2aa8', '#b05ae8', '#f0c0ff']); px(c, p[2], [sx - 4, by - (o.big ? 20 : 11), 4, 3]);
  return frame(outline(c, '#0d0418'), cx);
}
function crowd(w) { // o chefe das multidões: um monte de silhuetas que anda junto
  const c = cv(84, 70), P = [['#1a0f33', '#33205c', '#5a3f94'], ['#0f1a33', '#20335c', '#3f5f94'], ['#2a0f2a', '#4c1f50', '#843f8a']]; seed(41); const L = []; for (let i = 0; i < 26; i++) { const t = i / 26, a = i * 2.4; L.push([42 + Math.cos(a) * (32 - t * 6) * Math.sqrt(rnd()), 16 + t * 42, i]); }
  L.sort((a, b) => a[1] - b[1]).forEach(([x, y, i]) => { const d = cv(84, 70), j = (i + w) % 2; ball(d, x, y + 6, 6.5, 7, P[i % 3]); ball(d, x, y - 3 - j, 5.5, 5.8, P[i % 3]); px(d, i % 5 ? '#eafcff' : '#ff5a8a', [x - 3 | 0, y - 4 - j | 0, 2, 3], [x + 1 | 0, y - 4 - j | 0, 2, 3]); outline(d, '#0d0418'); c.g.drawImage(d, 0, 0); });
  px(c, '#f9d32c', [34, 2, 2, 5], [41, 0, 2, 7], [48, 2, 2, 5], [34, 6, 16, 3]); return frame(outline(c, '#0d0418'), 42);
}
export function enemies() {
  const two = (f, ...a) => [f(...a, 0), f(...a, 1)];
  const dr = { G: '#a8b84a', g: '#6e7a30', L: '#d8e070', n: '#444c1e', B: '#6b3a5c', s: '#a8464d', b: '#3a1838' };
  return {
    gob: gset({ w: horn }), sling: gset({ w: horn, hood: 1 }), drum: gset({ w: club, pal: dr, hood: 1 }),
    king: { a: [king(0)], o: [king(1)] },
    claro: { a: [beetle({ k: 1, w: 0 }), beetle({ k: 1, w: 1 })], o: [beetle({ k: 1, w: 0, hot: 1 }), beetle({ k: 1, w: 1, hot: 1 })] },
    vaga: { a: [beetle({ k: .55, w: 0 }), beetle({ k: .55, w: 1 })], o: [beetle({ k: .55, w: 0, hot: 1 }), beetle({ k: .55, w: 1, hot: 1 })] },
    colosso: { a: [beetle({ k: 2.5, w: 0 }), beetle({ k: 2.5, w: 1 })], o: [beetle({ k: 2.5, w: 0, hot: 1 }), beetle({ k: 2.5, w: 1, hot: 1 })] },
    sil0: { a: two(shade, 0) }, sil1: { a: two(shade, 1) }, sil2: { a: two(shade, 2) },
    conj: { a: [robe(['#2a1450', '#4a2a80', '#7a50b8'])], o: [robe(['#2a1450', '#4a2a80', '#7a50b8'], { cast: 1 })] },
    mago: { a: [robe(['#1a1040', '#33246a', '#5a48a0'], { big: 1 })], o: [robe(['#1a1040', '#33246a', '#5a48a0'], { big: 1, cast: 1 })] },
    multi: { a: two(crowd) },
  };
}
// ---------- objetos ----------
export const ITEM = {
  laco: () => frame(art(['rR...Rr', 'RPR.RPR', 'RPPrPPR', 'RPR.RPR', 'rR.R.Rr', '..R.R..', '.rR.Rr.'], { r: '#c8305a', R: '#ff5a8a', P: '#ffb0c8' })),
  lenco: () => frame(art(['..vVVVv...', '.vVLLVVv..', 'vVLVVvVVv.', '.vVVv.vVVv', '..vVv..vVv', '...v....v.'], { v: '#5a3a9a', V: '#7a4fc0', L: '#b890f0' })),
  relogio: () => frame(art(['...oo...', '..oyyo..', '.oyWWyo.', 'oyWkWWyo', 'oyWkkWyo', 'oyWWWWyo', '.oyWWyo.', '..oooo..'], { o: '#a86a10', y: '#f9d32c', W: '#fff6e0', k: '#1d1020' })),
  elmo: () => { const c = cv(16, 11); stamp(c, HELM.S, HMP); return frame(outline(c)); },
  segredo: () => frame(art(['...Y...', '..YWY..', '.YWWWY.', 'YWWWWWY', '.YWWWY.', '..YWY..', '...Y...'], { Y: '#6ff0ea', W: '#ffffff' })),
  nota: () => frame(art(['..kkkk', '..kPPk', '..k..k', '.kk.kk', 'kPkkPk', 'kkk.kk'], { k: '#8a55c8', P: '#e8c0ff' })),
  orbe: () => { const c = cv(14, 14); ball(c, 7, 7, 5.5, 5.5, ['#7a2aa8', '#d05ae8', '#ffe0ff']); return frame(outline(c, '#2a0838'), 7, 7); },
  fogo: () => { const c = cv(12, 18); for (let j = 0; j < 18; j++) for (let i = 0; i < 12; i++) { const w = (j / 18) * 5.4 * (1 - .8 * Math.max(0, (j - 13) / 5)) + Math.sin(j * .9) * .9, d = Math.abs(i - 5.5 - Math.sin(j * .5)); if (d < w) { c.g.fillStyle = d < w * .35 && j > 8 ? '#fff6c0' : d < w * .65 && j > 4 ? '#ffd23f' : '#ff7a2c'; c.g.fillRect(i, j, 1, 1); } } return frame(c, 6, 0); },
};
// ícones (cartas e ações)
const IP = { ...JOAO, y: '#ffd23f', Y: '#fff6c0', g: '#6aae3c', G: '#b4e070', b: '#2f6fb6', B: '#7fc4f8', q: '#a1adbc', Q: '#eef2f6', r: '#d33333', R: '#ff7a6a', o: '#c98a1a', d: '#5f6670', v: '#7a4fc0', V: '#b890f0', k: '#1e0427', w: '#fff' };
const ICO = {
  olhar: ['...QQQQQQ...', '.QQwwwwwwQQ.', 'QwwwbBBbwwwQ', 'QwwbBkkBbwwQ', 'QwwbBkkBbwwQ', 'QwwwbBBbwwwQ', '.QQwwwwwwQQ.', '...QQQQQQ...'],
  ir: ['......yy....', '......yYy...', '.yyyyyyYYy..', '.yYYYYYYYYy.', '.yYYYYYYYYYy', '.yYYYYYYYYy.', '.yyyyyyYYy..', '......yYy...', '......yy....'],
  luz: ['.....y......', '.y...y...y..', '..y.....y...', '....yyy.....', '...yYYYy....', 'yy.yYwYy.yy.', '...yYYYy....', '....yyy.....', '..y.....y...', '.y...y...y..', '.....y......'],
  calma: ['..bbbbbb....', '.bBBBBBBb...', 'bBB....BBb..', 'bB......Bb..', '...bbb..Bb..', '..bBBBb.Bb..', '..bB....Bb..', '..bBb..BBb..', '...bBBBBb...', '....bbbb....'],
  ajuda: ['.r..r..r....', '.RR.R.RR....', '.fff.fff....', '.ffffffff...', '.ffffffff.f.', '.fffffffff..', '..ffffffff..', '..Ffffffff..', '...FffffF...', '...bBBBBb...'],
  onde: ['...yyyyy....', '..yYYYYYy...', '.yYy..yYYy..', '..y....yYy..', '......yYYy..', '.....yYYy...', '.....yYy....', '............', '.....yYy....', '.....yyy....'],
  dash: ['.....BB.....', '......BB....', 'bbb....BB...', '...BBBBBBB..', '.bbbbbbBBBB.', '...BBBBBBB..', 'bbb....BB...', '......BB....', '.....BB.....'],
  rolar: ['...GGGGG....', '..GggggGG...', '.Gg....gGG..', '.G......gG..', '.g....G.gG..', '.....GG.gG..', '....GGGGg...', '.....GGg....', '......G.....'],
  pular: ['.....yy.....', '....yYYy....', '...yYYYYy...', '..yyyYYyyy..', '....yYYy....', '....yYYy....', '....yooy....', '............', '..qqqqqqqq..'],
  usar: ['.....ff.....', '.....ff.....', '.....ff.....', '..ff.ffffff.', '..ff.ffffff.', '...ffffffff.', '...ffffffff.', '....ffffff..', '....tTTTTt..'],
  pausa: ['.QQQ..QQQ.', '.QQQ..QQQ.', '.QQQ..QQQ.', '.QQQ..QQQ.', '.QQQ..QQQ.', '.QQQ..QQQ.', '.QQQ..QQQ.'],
};
const url = {}, head = f => { const c = cv(16, 13); c.g.drawImage(f.c, 0, 0, 16, 12, 0, 0, 16, 12); return c; };
export function icon(n) {
  if (url[n]) return url[n]; let c;
  if (n === 'eu') c = joaoHead(0); else if (n === 'joao') c = joaoHead(0); else if (n === 'joaoelmo') c = joaoHead(1); else if (n === 'pato') c = duckHead(); else if (n === 'espada') c = swordIcon();
  else if (n === 'mae') c = head(FAM.mae(1)); else if (n === 'pai') c = head(FAM.pai()); else if (n === 'irma') c = head(FAM.irma(1));
  else if (n === 'rei') c = king(1).c; else if (n === 'colosso') c = beetle({ k: 1.2, w: 1, hot: 1 }).c; else if (n === 'mago') c = robe(['#1a1040', '#33246a', '#5a48a0'], { big: 1 }).c; else if (n === 'borboleta') c = flyFrames()[0].c; else if (ITEM[n]) c = ITEM[n]().c;
  else c = art(ICO[n], IP); return url[n] = c.toDataURL();
}
