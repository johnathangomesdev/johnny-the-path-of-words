// MAPA-MÚNDI: as fases são pontos ligados por trilhas. O João e o pato em miniatura andam de um ponto a outro.
import * as snd from './audio.js'; import * as T from './three.min.js';
import { TX, com } from './textos.js';
import { G, P, go, wait, place, fx, store, shake } from './game.js';
import { MAPS, entra, FASES } from './story.js';
import { lugar, menuOpen, pause } from './ui.js';
const D = G.duck, F = G.fly, $ = q => document.querySelector(q);
// ---------- desenho: x para a direita, z para baixo, h = altura do topo da ilha sobre o mar
const VERDE = { topo: '#8ccf43', beira: '#2f9c4a', barro: '#b4523a' }, SOMBRA = { topo: '#5f8a5c', beira: '#2f5c50', barro: '#6e4060' }, PEDRA = { topo: '#6a63a0', beira: '#3f3a70', barro: '#4c3b66' };
const ILHAS = [
  { ...VERDE, h: 2.6, p: [[2, 17], [5, 14], [11, 14], [14, 16.5], [14, 24.5], [11, 27.5], [5, 27.5], [2, 24.5]] },
  { ...VERDE, h: 3.4, p: [[17, 12], [19.5, 9.5], [26, 9.5], [28, 11.5], [28, 17], [27, 18], [27, 21.5], [25, 23.5], [19, 23.5], [17, 21.5]] },
  { ...SOMBRA, h: 2.8, p: [[30, 18], [32.5, 15.5], [43.5, 15.5], [46, 18], [46, 24.5], [43.5, 27], [33, 27], [30, 24]] },
  { ...PEDRA, h: 5.6, p: [[33, 5], [35.5, 2.5], [44.5, 2.5], [47, 5], [47, 11.5], [44.5, 14], [35.5, 14], [33, 11.5]] },
  { ...VERDE, h: 8.4, p: [[23.6, 2.4], [25, 1], [29.6, 1], [31, 2.4], [31, 6], [29.6, 7.4], [25, 7.4], [23.6, 6]] },
  // ilhotas de enfeite
  { ...VERDE, h: 1.2, p: [[19.5, 27.4], [20.5, 26.4], [23, 26.4], [24, 27.4], [24, 28.8], [23, 29.8], [20.5, 29.8], [19.5, 28.8]] }, { ...VERDE, h: 4.4, p: [[4.6, 7.4], [5.4, 6.6], [7.4, 6.6], [8.2, 7.4], [8.2, 9], [7.4, 9.8], [5.4, 9.8], [4.6, 9]] }, { ...SOMBRA, h: 2, p: [[48.6, 17.2], [49.4, 16.4], [51, 16.4], [51.8, 17.2], [51.8, 18.6], [51, 19.4], [49.4, 19.4], [48.6, 18.6]] },
];
const PONTOS = [[8, 20], [23.4, 20], [36, 21.4], [39.6, 11.2], [27.4, 4.6]];
// caminho de cada ponto até o seguinte: x, z, altura. Trechos com ponte ou escada levam o nome no quarto valor
const TRILHAS = [
  [[8, 20, 2.6], [13.6, 20, 2.6], [17.4, 20, 3.4, 'toras'], [18.9, 20, 3.4], [20.9, 20, 3.4, 'toras'], [23.4, 20, 3.4]],
  [[23.4, 20, 3.4], [26.6, 20, 3.4], [30.4, 21.4, 2.8, 'toras'], [36, 21.4, 2.8]],
  [[36, 21.4, 2.8], [39.6, 21.4, 2.8], [39.6, 17.8, 2.8], [39.6, 13.4, 5.6, 'escada'], [39.6, 11.2, 5.6]],
  [[39.6, 11.2, 5.6], [35, 11.2, 5.6], [35, 5.4, 5.6], [34.6, 5.2, 5.6], [30.4, 4.6, 8.4, 'escada'], [27.4, 4.6, 8.4]],
];
const dentro = (p, x, z) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, e] = p[j]; if (b > z !== e > z && x < (c - a) * (z - b) / (e - b) + a) d = !d; } return d; };
const altura = (x, z) => { let m = .95, y = null; for (const L of TRILHAS) for (let i = 1; i < L.length; i++) { const [ax, az, ay] = L[i - 1], [bx, bz, by] = L[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < m) { m = d; y = ay + (by - ay) * t; } } if (y !== null) return y; y = 0; for (const i of ILHAS) if (i.h > y && dentro(i.p, x, z)) y = i.h; return y; };
const cresce = (p, e) => p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], n = (u, v) => { const dx = v[0] - u[0], dz = v[1] - u[1], l = Math.hypot(dx, dz); return [dz / l, -dx / l]; }, m = n(a, q), o = n(q, b), k = e / (1 + m[0] * o[0] + m[1] * o[1]); return [q[0] + (m[0] + o[0]) * k, q[1] + (m[1] + o[1]) * k]; });
const forma = p => { const s = new T.Shape(); p.forEach(([x, z], i) => i ? s.lineTo(x, -z) : s.moveTo(x, -z)); s.closePath(); return s; };
const bloco = (p, h) => { const g = new T.ExtrudeGeometry(forma(p), { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; };
const cor = (c, o = {}) => new T.MeshBasicMaterial({ color: c, fog: false, ...o });
const pinta = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t; };
let ptos = [], partes = [];
function monta(w) {
  const g = w.g, plano = (geo, m, y = 0) => { const o = new T.Mesh(geo, m); o.position.y = y; g.add(o); return o; }, chapa = (p, c, y) => { const q = new T.ShapeGeometry(forma(p)); q.rotateX(-Math.PI / 2); return plano(q, typeof c === 'string' ? cor(c) : c, y); };
  // mar com ondinhas, espuma e a sombra das ilhas na água
  const mar = pinta(256, 256, c => { c.fillStyle = '#15839c'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#3aa3b4'; c.lineWidth = 3; c.lineCap = 'round'; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 64 + (j & 1 ? 32 : 0) + 16, y = j * 64 + 26; for (const d of [0, 256, -256]) { c.beginPath(); c.moveTo(x - 9 + d, y - 4); c.quadraticCurveTo(x - 5 + d, y + 3, x + d, y); c.quadraticCurveTo(x + 5 + d, y + 3, x + 9 + d, y - 4); c.stroke(); } } }); mar.repeat.set(22, 22);
  const M = plano(new T.PlaneGeometry(130, 130), cor('#ffffff', { map: mar })); M.rotation.x = -Math.PI / 2; M.position.set(25, 0, 14); w.anim.push(t => { mar.offset.set(Math.sin(t * .25) * .02, t * .004); });
  for (const i of ILHAS) { chapa(cresce(i.p, .3).map(([x, z]) => [x + .3 * i.h, z + .16 * i.h]), '#0f6780', .03); }
  for (const i of ILHAS) { const e = chapa(cresce(i.p, .42), '#a9ddd6', .05); w.anim.push(t => { e.position.y = .05 + .012 * Math.sin(t * 1.6 + i.h); }); w.solid(bloco(i.p, i.h - .5), i.barro, 0, 0, 0, 0, 0, 0, .07); w.solid(bloco(cresce(i.p, .1), .42), i.beira, 0, i.h - .5, 0, 0, 0, 0, .07); w.solid(bloco(cresce(i.p, .04), .1), i.topo, 0, i.h - .1, 0, 0, 0, 0, .02); }
  // rio: lago, riacho e cachoeira
  const lago = [[19.4, 11.6], [20.6, 10.6], [25, 10.6], [26.4, 11.8], [26.4, 14.4], [25, 15.8], [20.6, 15.8], [19.4, 14.4]], fio = [[19.3, 14.6], [20.5, 14.6], [20.5, 23.62], [19.3, 23.62]]; for (const [p, e, c, y] of [[lago, .22, '#23744a', .02], [fio, .16, '#23744a', .02], [lago, 0, '#2fb5c4', .035], [fio, 0, '#2fb5c4', .035]]) chapa(cresce(p, e), c, 3.4 + y);
  const cai = pinta(64, 128, c => { c.fillStyle = '#2fb5c4'; c.fillRect(0, 0, 64, 128); c.fillStyle = '#9fe6e2'; for (const [x, y, h] of [[6, 10, 50], [20, 70, 44], [34, 24, 56], [50, 84, 40], [50, 6, 30]]) c.fillRect(x, y, 6, h); }); const cq = plano(new T.PlaneGeometry(1.2, 3.4), cor('#ffffff', { map: cai })); cq.position.set(19.9, 1.74, 23.72); w.anim.push(t => { cai.offset.y = t * .9; }); chapa([[18.9, 23.6], [20.9, 23.6], [21.1, 24.5], [18.7, 24.5]], '#e4f7f2', .07);
  // trilhas: cada uma é uma fila de pedaços, para crescer quando a fase abre
  partes = TRILHAS.map(L => { const fila = [], fita = (a, b, l, c, y) => { const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz), o = plano(new T.PlaneGeometry(n, l), cor(c)); o.rotation.set(-Math.PI / 2, 0, -Math.atan2(dz, dx)); o.position.set((a[0] + b[0]) / 2, a[2] + y, (a[1] + b[1]) / 2); return o; }, bola = (a, r, c, y) => { const o = plano(new T.CircleGeometry(r, 20), cor(c)); o.rotation.x = -Math.PI / 2; o.position.set(a[0], a[2] + y, a[1]); return o; };
    for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .7));
      if (b[3]) { // ponte de toras ou escada: sempre à vista
        const cx = Math.atan2(b[1] - a[1], b[0] - a[0]), N = b[3] === 'toras' ? Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .44) : 9, C = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let k = 0; k < N; k++) { const t = (k + .5) / N, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = a[2] + (b[2] - a[2]) * t; if (b[3] === 'toras') { const o = new T.CylinderGeometry(.23, .23, 1.7, 10); o.rotateX(Math.PI / 2); w.solid(o, k & 1 ? '#a4642f' : '#8f5527', x, y - (a[2] === b[2] ? .1 : .2), z, 0, -cx, 0, .05); } else w.solid(new T.BoxGeometry(C / N + .04, .34, 1.5), k & 1 ? '#e8b23c' : '#f3c653', x, a[2] + (b[2] - a[2]) * (k + 1) / N - .2, z, 0, -cx, 0, .04); }
        if (b[3] === 'escada') for (const s of [-1, 1]) { const d = Math.hypot(C, b[2] - a[2]), o = new T.BoxGeometry(d, .5, .16); o.rotateZ(Math.atan2(b[2] - a[2], C)); o.rotateY(-cx); w.solid(o, '#b97a22', (a[0] + b[0]) / 2 - Math.sin(cx) * s * .8, (a[2] + b[2]) / 2, (a[1] + b[1]) / 2 + Math.cos(cx) * s * .8, 0, 0, 0, .04); } continue; }
      for (let k = 0; k < n; k++) { const q = t => a.slice(0, 3).map((v, j) => v + (b[j] - v) * t), u = q(k / n), v = q((k + 1) / n); fila.push([fita(u, v, 1.3, '#c08f48', .04), bola(v, .65, '#c08f48', .04), fita(u, v, 1, '#f3d58a', .055), bola(v, .5, '#f3d58a', .055)]); } } return fila; });
  // pontos das fases
  const V = (r, h, c) => new T.Mesh(new T.CylinderGeometry(r, r, h, 28), new T.MeshLambertMaterial({ color: c })); ptos = PONTOS.map(([x, z], i) => { const y = altura(x, z), o = new T.Group(); o.position.set(x, y, z); const terra = [[1.22, '#c08f48', .045], [1.06, '#f3d58a', .06]].map(([r, c, h]) => { const q = new T.Mesh(new T.CircleGeometry(r, 28), cor(c)); q.rotation.x = -Math.PI / 2; q.position.y = h; o.add(q); return q; }); const aro = V(.74, .16, '#16101c'), dot = V(.62, .26, '#f7c62f'); aro.position.y = .1; dot.position.y = .14; o.add(aro, dot); g.add(o); return { o, dot, aro, terra }; });
  // placas numeradas
  [[6.1, 18.4], [25.4, 18.6], [34.2, 19.6], [42, 12.6], [25.2, 5.9]].forEach(([x, z], i) => { const y = altura(x, z), t = pinta(64, 48, c => { c.fillStyle = '#fff6df'; c.fillRect(0, 0, 64, 48); c.fillStyle = '#3a1c22'; c.font = '600 40px Fredoka'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, 32, 26); }); w.box(.14, .9, .14, x, y + .4, z, '#8a5a30'); w.box(1.2, .9, .16, x, y + 1.15, z, '#fff6df'); const o = plano(new T.PlaneGeometry(1.1, .8), cor('#ffffff', { map: t })); o.position.set(x, y + 1.15, z + .1); });
  // enfeites: árvores pequenas em cada lugar
  const A = (L, s, k) => L.forEach(([x, z], i) => w.tree(x, altura(x, z), z, s * (1 + (i * 37 % 10) / 40), k[i % k.length]));
  A([[4, 16.6], [6.2, 15.2], [8.6, 15.4], [10.8, 15.2], [12.6, 17], [3.4, 19], [3.6, 21.6], [3.8, 24.4], [6, 26], [8.4, 26.2], [10.8, 26], [12.4, 23.6], [9.6, 23.6], [6.6, 23]], .56, 'gdgpgdg'); A([[18.4, 17.4], [18, 13.4], [27, 13], [26.8, 16.8], [22.2, 17.6], [24.4, 22.4], [22, 22.6]], .52, 'gpgdg');
  A([[31.6, 18], [33.4, 16.8], [35.4, 17], [37.2, 16.8], [42, 17], [44, 17.4], [44.8, 19.6], [44.6, 22], [44.4, 24.6], [42.2, 25.6], [39.8, 25.8], [37.4, 25.6], [35, 25.8], [33, 25], [42, 21.4], [32, 23.6]], .6, 'd'); A([[34.4, 13], [45.6, 11.4], [45.4, 7]], .5, 'd'); A([[25, 2.4], [29.8, 2.6], [29.6, 6.2]], .5, 'pg'); A([[21, 28.2], [6.2, 8]], .5, 'pg'); A([[50.2, 17.8]], .55, 'd');
  for (const [x, z, s, c] of [[5, 18, .5, 'g'], [11, 17.6, .5, 'g'], [5.4, 22, .45, 'p'], [11, 22.4, .5, 'g'], [25.6, 17, .45, 'g'], [18, 22.4, .45, 'g'], [22.6, 28.4, .45, 'g'], [40.4, 18.6, .5, 'd'], [38, 23.6, .5, 'd'], [25, 6.4, .4, 'g']]) w.bush(x, altura(x, z), z, s, c);
  w.prop('tenda', 11.6, 19.2 - 1.9); w.prop('fachada', 40, 7.6, .4); w.prop('cristal', 43, 23.6); w.prop('cristal', 33.6, 23.4); w.prop('cristal', 23, 12.6 + 4.6); w.prop('tocha', 38, 10); w.prop('tocha', 42, 10);
  for (const [x, z, s] of [[15.6, 26.8, .8], [16.8, 28.6, .6], [27.4, 26.6, .8], [28.6, 28.4, .6], [47.6, 27.6, .8], [49, 24.4, .7], [50.6, 26, .5], [.2, 27.8, .7], [-1.4, 25.4, .5], [-.6, 13, .7], [11.6, 10, .7], [13.4, 8.4, .55], [49.4, 11.4, .7], [50.6, 13, .5]]) w.solid(new T.ConeGeometry(s, s * 1.7, 5), '#a9cfc8', x, s * .7, z, 0, x, 0, .05);
  for (const [x, y, z, s] of [[22.6, 6, 7.4, 1], [31.6, 5.2, 8, .8], [9.4, 3.4, 9.6, .8], [47.6, 4, 14.6, 1]]) { const c = new T.Mesh(new T.CapsuleGeometry(.5 * s, 1.5 * s, 6, 14), cor('#f6f7e6')); c.rotation.z = Math.PI / 2; g.add(c); w.anim.push(t => c.position.set(x + Math.sin(t * .22 + x) * .7, y, z)); }
}
// ---------- estado: até onde o jogador já chegou
const aberto = () => { let n = 0; while (n < FASES.length - 1 && G.save.feitos.includes(FASES[n])) n++; return n; };
let ate = 0, no = 0, anda = 0, vez = 0;
const pinga = () => ptos.forEach((p, i) => { const s = G.save, id = FASES[i], ab = i <= ate; p.dot.material.color.set(!ab ? '#8b93a0' : s.feitos.includes(id) ? '#ffcf33' : '#f0483a'); p.terra.forEach(t => { t.visible = ab; }); });
const mostra = (i, tudo) => partes[i]?.forEach(L => L.forEach(o => { o.visible = tudo; }));
const painel = document.createElement('div'); painel.id = 'mundo'; painel.hidden = true; painel.innerHTML = `<div class="nuvens">${Array.from({ length: 22 }, (_, i) => { const l = i % 4, a = (i * 61.8) % 100, s = 9 + (i * 7 % 9); const [x, y] = l === 0 ? [a, -4 + i % 3 * 3] : l === 1 ? [a, 96 + i % 3 * 2] : l === 2 ? [-6 + i % 3 * 2, a] : [98 + i % 3 * 2, a]; return `<i style="left:${x}%;top:${y}%;width:${s}vw;height:${s * .34}vw;animation-delay:-${i * 1.7}s"></i>`; }).join('')}</div><div class="placa"></div><div class="dica"></div>`; $('#hud').before(painel);
const legenda = () => { const S = G.save, id = FASES[no], d = MAPS[id], feito = S.feitos.includes(id), n = d.segredos?.filter(q => S.seg[q]).length, t = document.body.classList.contains('tch'); painel.querySelector('.placa').innerHTML = `${lugar(d.nome)}<span>${d.sub}${d.segredos ? ` · ${com(TX.mundo.segredos, { n, t: d.segredos.length })}` : ''}</span>${feito && id !== 'miradouro' ? `<small>${TX.mundo.feito}</small>` : ''}`; painel.querySelector('.dica').innerHTML = t ? TX.mundo.dica_toque : TX.mundo.dica; painel.classList.remove('indo'); };
async function andaAte(alvo) {
  if (anda || alvo === no || alvo < 0 || alvo > ate) return; anda = 1; const v = vez; painel.classList.add('indo'); while (no !== alvo) { const s = Math.sign(alvo - no), L = s > 0 ? TRILHAS[no].slice(1) : TRILHAS[no - 1].slice(0, -1).reverse(); for (const [x, z] of L) { await go(P, x, z, 6.2); if (v !== vez) return; } no += s; snd.play('ui'); }
  P.f = Math.PI / 2; anda = 0; G.save.no = no; store(); legenda();
}
const entrar = () => { if (anda || !G.mundo || !ptos.length) return; anda = 1; snd.play('carta'); fx('star', P.x, P.y + 1.6, P.z, { vy: 1, life: .6, s: 1 }); entra(FASES[no]); };
const lado = (x, z) => { let m = .35, a = -1; for (const s of [1, -1]) { const L = TRILHAS[s > 0 ? no : no - 1]; if (!L) continue; const p = PONTOS[no], c = s > 0 ? L[1] : L.at(-2), f = PONTOS[no + s], q = [[c, 1], [f, .75]].map(([b, k]) => { const dx = b[0] - p[0], dz = b[1] - p[1], l = Math.hypot(dx, dz) || 1; return k * (dx * x + dz * z) / l; }), v = Math.max(...q); if (v > m) { m = v; a = no + s; } } if (a >= 0) andaAte(a); };
const livre = () => G.mundo && !anda && !G.paused && !menuOpen() && $('#corre').hidden;
addEventListener('keydown', e => { if (!livre() || e.repeat) return; const d = { ArrowRight: [1, 0], KeyD: [1, 0], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }[e.code]; if (d) { e.preventDefault(); lado(...d); } else if (['Enter', 'Space', 'KeyE', 'KeyJ'].includes(e.code)) { e.preventDefault(); entrar(); } });
// clique ou toque: anda até o ponto; no ponto em que ele já está, entra
$('#c').addEventListener('pointerdown', e => { if (!livre()) return; const r = e.target.getBoundingClientRect(), v = new T.Vector3(); let m = 60 * Math.max(.8, r.height / 720), a = -1; ptos.forEach((p, i) => { v.copy(p.o.position).project(G.cam); const d = Math.hypot((v.x + 1) / 2 * r.width + r.left - e.clientX, (1 - v.y) / 2 * r.height + r.top - e.clientY); if (d < m) { m = d; a = i; } }); if (a < 0) { const q = painel.querySelector('.placa').getBoundingClientRect(); if (!painel.classList.contains('indo') && e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom) entrar(); return; } a === no ? entrar() : andaAte(a); });
MAPS.mundo = {
  W: 50, H: 30, theme: 'mundo', nome: TX.mundo.nome, sub: '', seed: 4, flag: '#7a2aa8', start: PONTOS[0], monta,
  paint(w) { w.H = altura; w.B = () => 0; w.Ty = () => 'g'; w.free = () => true; },
  on() {
    const S = G.save; vez++; anda = 0; ate = aberto(); no = Math.max(0, Math.min(ate, S.no ?? ate)); S.no = no; const visto = Math.min(S.ate ?? 0, ate); this.nova = visto < ate; D.on = F.on = 1; G.hideSword = 0; G.cut = 1; place(...PONTOS[no]); P.f = Math.PI / 2; D.x = P.x - 1.1; D.z = P.z + .5; D.y = P.y;
    const real = ate; ate = visto; pinga(); for (let i = 0; i < 4; i++) mostra(i, i < visto); ate = real; F.at = [PONTOS[ate][0], altura(...PONTOS[ate]) + 4, PONTOS[ate][1] - .6]; F.x = F.at[0]; F.z = F.at[2]; F.y = F.at[1];
    const v = G.vista = { p: [25, 53, 58], a: [25, 2, 14.9], t: .01, anda: () => { const q = Math.min(1, G.cam.aspect / 1.72), k = 1 - q, x = 25 + (P.x - 25) * Math.min(1, k * 2.2); v.p[0] += (x - v.p[0]) * .08; v.a[0] = v.p[0]; } }; v.p[0] = v.a[0] = 25 + (P.x - 25) * Math.min(1, (1 - Math.min(1, G.cam.aspect / 1.72)) * 2.2); G.vk = 1; G.focus = [25, 0, 14];
    let bt = 0; G.w.anim.push(t => { const dt = Math.min(.1, t - bt); bt = t; ptos.forEach((p, i) => { const k = i === ate && !S.feitos.includes(FASES[i]) ? 1 + .09 * Math.sin(t * 5) : 1; p.dot.scale.set(k, 1, k); }); if (G.stick && !anda && !G.paused && Math.hypot(...G.stick) > .6 && livre()) lado(...G.stick); if (Math.random() < dt * 5) fx('dark', 40 + (Math.random() - .5) * 6, 9 + Math.random() * 2, 6.4, { vy: .8, vx: .5, life: 1.6, s: .9, op: .7 }); });
    painel.hidden = false; painel.classList.add('indo');
  },
  // a fase nova aparece: a trilha cresce até o ponto, que acende
  async intro() {
    const v = vez; G.cut = 1; if (this.nova) { for (let i = Math.min(G.save.ate ?? 0, ate); i < ate; i++) { await wait(.5); for (const L of partes[i]) { L.forEach(o => { o.visible = true; }); snd.play('land'); await wait(.055); if (v !== vez) return; } const s = ate; ate = i + 1; pinga(); ate = s; snd.play('segredo'); const q = PONTOS[i + 1]; for (let k = 0; k < 7; k++) fx('star', q[0] + (Math.random() - .5) * 1.4, altura(...q) + .4, q[1], { vy: 1.6, life: .8, s: .9 }); } G.save.ate = ate; store(); await wait(.3); }
    if (v !== vez) return; legenda(); if (G.robo) { await wait(.8); await andaAte(ate); await wait(.6); if (v === vez && G.robo) entrar(); }
  },
};
G.fn.mundo = { andaAte, entrar, get no() { return no; }, get ate() { return ate; }, some() { painel.hidden = true; } };
