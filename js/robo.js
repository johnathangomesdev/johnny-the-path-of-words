// ROBÔ: joga a história sozinho para a gente assistir. Existe só na versão de desenvolvimento (window.JC_DEV).
// Ele usa os mesmos comandos do jogador (direção e botões), então tudo o que acontece com ele acontece com quem joga.
import { G, P, setGoal } from './game.js'; import { HOT } from './state.js';
const F = G.fn, $ = q => document.querySelector(q), rnd = (a, b) => a + Math.random() * (b - a), PAD = 14.5; // centro da casa 0 da grade
const R = { on: 0, vel: 1, god: 0, faz: '' }; let cd = 0, preso = 0, foge = 0, fa = 0, lx = 0, lz = 0, dir = [0, 0], dT = 0, rota = null, rT = 0, falaT = 0, escT = 0, coraT = 0, usaT = 0;
const FRASE = ['mae', 'pai', 'irma', 'estou', 'aqui'], NOMES = { gob: 'o goblin', sling: 'o corneteiro', drum: 'o tambor', king: 'o Rei Goblin', claro: 'o clarão', vaga: 'o vagalume', colosso: 'o Colosso', vsom: 'o vagalume sombrio', sil: 'a sombra', conj: 'o conjurador', mago: 'o Mago', mestre: 'o Mestre', boneco: 'o boneco', gobs: 'o goblin sombrio', slings: 'o corneteiro sombrio', drums: 'o tambor sombrio', magof: 'o Mago das Sombras' };
// dá para ir em linha reta até lá?
const reta = (x, z) => { const w = G.w, d = Math.hypot(x - P.x, z - P.z), n = Math.ceil(d / .25), sv = w.passa; let y = P.y, ok = true; w.passa = 1; for (let i = 1; i <= n && ok; i++) { const a = P.x + (x - P.x) * i / n, b = P.z + (z - P.z) * i / n, h = w.H(a, b); if (!w.free(a, b, y, .3, .5) || w.Ty(a, b) === 'w' || h < y - .6) ok = false; y = h; } w.passa = sv; return ok; };
const anda = (dx, dz) => { const d = Math.hypot(dx, dz); G.stick = d < .05 ? [0, 0] : [dx / d, dz / d]; dir = G.stick; };
// anda pelo caminho calculado: pula degrau e água, sobe escada e rola onde é baixo
function segue(f, fim) {
  const w = G.w, c = w.i(P.x, P.z), W = w.W, n = f.nx[c], pos = i => [i % W - PAD, (i / W | 0) - PAD]; if (P.air > .1) return anda(...dir);
  if (n < 0) { if (fim) anda(fim[0] - P.x, fim[1] - P.z); return; } const m = f.md[c], [nx, nz] = pos(n);
  if (m === 2) { const l = w.lad.reduce((a, b) => Math.hypot(b.x - P.x, b.z - P.z) < Math.hypot(a.x - P.x, a.z - P.z) ? b : a), dx = l.x - P.x; if (G.near && usaT <= 0) { F.press('use'); usaT = .5; } return anda(Math.abs(dx) < .25 ? 0 : dx, G.near ? 0 : Math.abs(P.y - l.h0) < .7 ? -1 : 1); }
  if (m === 1) { anda(nx - P.x, nz - P.z); F.press('jump'); return; }
  let i = n, alvo = [nx, nz], q = 0; for (let j = n; q < 7; q++) { const p = pos(j); if (reta(...p)) alvo = p; if (f.md[j] || f.nx[j] < 0) break; i = j; j = f.nx[j]; }
  let dx = alvo[0] - P.x, dz = alvo[1] - P.z; const d = Math.hypot(dx, dz) || 1; for (const r of [.55, .85, 1.1]) if (w.aperto(P.x + dx / d * r, P.z + dz / d * r)) { if (Math.abs(dx) > Math.abs(dz)) dz = 0; else dx = 0; anda(dx, dz); if (P.cdR <= 0) F.press('roll'); return; }
  anda(dx, dz);
}
const vai = (x, z, dt) => { if (reta(x, z)) { rota = null; return anda(x - P.x, z - P.z); } if (!rota || (rT -= dt) <= 0) { rota = G.w.flow(x, z); rT = .6; } segue(rota, [x, z]); };
const carta = c => { const i = HOT.indexOf(c); if (i >= 0 && G.save.cards.includes(c) && !(P.cds[c] > 0)) F.press('c' + i); };
function luta(e, d, dt) {
  const a = Math.atan2(e.z - P.z, e.x - P.x), chao = P.air < .1 && P.st !== 'roll'; R.faz = 'Lutando com ' + (NOMES[e.k] || 'o monstro');
  // onda de som chegando: pula por cima. Feixe ou tiro: rola para o lado
  const onda = G.waves.some(v => { const q = Math.hypot(v.x - P.x, v.z - P.z); return !v.so && q > v.r && q - v.r < 1.25 && q < v.max + .3 && Math.abs(v.y - P.y) < 1.2; }); if (onda && chao) F.press('jump');
  const lado = G.beams.some(b => { if (G.save.arco && G.save.arma === 'arco') return 0; /* o arco absorve o raio */ const x = P.x - b.e.x, z = P.z - b.e.z; return x * Math.cos(b.a) + z * Math.sin(b.a) > 0 && Math.abs(-x * Math.sin(b.a) + z * Math.cos(b.a)) < 1.1; }) || G.proj.some(s => { if (s.so) return 0; const x = P.x - s.x, z = P.z - s.z, v = Math.hypot(s.vx, s.vz) || 1, f = (x * s.vx + z * s.vz) / v; return f > 0 && f < 2.4 && Math.abs(-x * s.vz + z * s.vx) / v < .7; });
  if (lado && chao && P.cdR <= 0) { let b = a + Math.PI / 2; if (!reta(P.x + Math.cos(b) * 2.6, P.z + Math.sin(b) * 2.6)) b += Math.PI; if (reta(P.x + Math.cos(b) * 2.6, P.z + Math.sin(b) * 2.6)) { anda(Math.cos(b), Math.sin(b)); F.press('roll'); return; } }
  const perto = G.en.filter(q => Math.hypot(q.x - P.x, q.z - P.z) - q.r < 3.6).length; if (P.eu > 65) carta('calma'); if (perto > 3) carta('luz'); if (perto > 3 || e.def.boss && Math.random() < dt) carta('ajuda'); if (e.def.boss && d < 3) carta('olhar');
  const arco = G.save.arco && (e.alto ? d < 13 : e.def.luz && !(e.tinta > 0) && d > 2.4 && d < 10); if (G.save.arco && (G.save.arma === 'arco') !== !!arco && P.st === 'idle' && !P.quer && cd <= 0) { F.press('bow'); cd = .35; return; }
  if (arco) { anda(0, 0); if (cd <= 0) { F.press('atk'); cd = .25; } return; }
  const sala = e.alto && G.encs.find(c => c.on && c.sala); if (sala) return vai(sala.x, sala.z, dt); // não dá para chegar nele: volta ao meio da sala
  if (d - e.r > 1.55) vai(e.x, e.z, dt); else { anda(Math.cos(a) * .3, Math.sin(a) * .3); if (cd <= 0 && !onda) { F.press('atk'); cd = .16; } }
}
// falas, respostas com cartas e tela de derrota: espera dar tempo de ler
function telas(dt) {
  if ($('#screen').className === 'dr' && !$('#screen').hidden) { R.faz = 'Vai tentar de novo'; if ((escT += dt) > 3) { escT = 0; $('[data-m="de-novo"]')?.click(); } return 1; }
  const p = $('#pick'); if (!p.hidden) { R.faz = 'Escolhendo as cartas'; if ((escT += dt) > 1.3) { escT = 0; const b = p.querySelector('.slots') ? p.querySelector(`.bank [data-k="${FRASE[p.querySelectorAll('.slots [data-r]:not(.emp)').length]}"]:not([disabled])`) : p.querySelector('[data-k]:not([disabled])'); b?.click(); } return 1; }
  const d = $('#dlg'); if (!d.hidden) { R.faz = 'Lendo a conversa'; if (d.classList.contains('ok') && (falaT += dt) > .9 + $('#dt').textContent.length * .028) { falaT = 0; F.press('use'); } return 1; }
  escT = falaT = 0; return 0;
}
function pensa(dt) {
  cd -= dt; usaT -= dt; coraT -= dt; if (telas(dt)) { G.stick = [0, 0]; return; } if (G.paused) return; if (G.cut || G.dead || P.fz > 0 || P.st === 'climb') { G.stick = [0, 0]; if (G.dead) R.faz = 'Desmaiou'; else if (P.fz > 0) R.faz = 'Travado pela euforia'; else if (G.cut) R.faz = 'Assistindo à cena'; preso = 0; return; }
  if (foge > 0) { foge -= dt; anda(Math.cos(fa), Math.sin(fa)); return; } let e = null, d = 1e9; for (const q of G.en) { if (q.immune) continue; const v = Math.hypot(q.x - P.x, q.z - P.z) + (Math.abs(q.y - P.y) > 1.4 ? 8 : 0) - (q.def.boss ? 0 : .5); if (v < d) { d = v; e = q; } } if (e) d = Math.hypot(e.x - P.x, e.z - P.z);
  // desabamento: sai do círculo antes de o bloco cair, de preferência seguindo em frente
  const cai = P.air < .1 && G.pedras.find(q => q.t < .8 && Math.hypot(q.x - P.x, q.z - P.z) < q.r + .35); if (cai) { R.faz = 'Desviando dos destroços'; let m = -9, b = 0; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = P.x + Math.cos(a) * 1.9, z = P.z + Math.sin(a) * 1.9; if (!reta(x, z)) continue; const v = -2 * G.pedras.filter(q => Math.hypot(q.x - x, q.z - z) < q.r + .3).length + .6 * (Math.cos(a) * dir[0] + Math.sin(a) * dir[1]); if (v > m) { m = v; b = a; } } const s = dir; anda(Math.cos(b), Math.sin(b)); dir = s; if (cai.t < .3 && P.cdR <= 0) F.press('roll'); return; }
  const ato = G.acts?.find(a => !a.off && Math.hypot(a.x - P.x, a.z - P.z) < 6), cor = P.hp < P.max && coraT <= 0 && G.drops.find(q => Math.hypot(q.x - P.x, q.z - P.z) < (e ? 5 : 10) && Math.abs(q.y - P.y) < 1 && reta(q.x, q.z));
  if (ato && Math.hypot(ato.x - P.x, ato.z - P.z) < ato.r * .8) { R.faz = 'Usando'; anda(0, 0); if (usaT <= 0) { F.press('use'); usaT = .4; } }
  else if (cor && (!e || d > 3 || P.hp < 3)) { R.faz = 'Pegando um coração'; anda(cor.x - P.x, cor.z - P.z); }
  else if (e && G.save.sword) luta(e, d, dt);
  else if (G.carta) { R.faz = 'Indo pegar a carta'; vai(G.carta.x, G.carta.z, dt); }
  else if (ato && G.goal && Math.hypot(G.goal[0] - P.x, G.goal[1] - P.z) < 5) { R.faz = 'Indo usar'; vai(ato.x, ato.z, dt); }
  else if (G.goal && G.flow) { R.faz = e ? 'Fugindo' : 'Seguindo a borboleta'; segue(G.flow, G.goal); }
  else { R.faz = 'Esperando'; anda(0, 0); return; }
  // ficou preso num canto ou numa caixa: bate, sai de lado e tenta de novo
  const mex = Math.hypot(P.x - lx, P.z - lz); lx = P.x; lz = P.z; if (mex < .012 && P.st === 'idle' && Math.hypot(...G.stick) > .2 && !(G.hold > 0)) { if ((preso += dt) > .7) { preso = 0; coraT = 3; rota = null; if (G.goal) setGoal(...G.goal); if (G.save.sword && Math.random() < .5) F.press('atk'); else { fa = Math.atan2(G.stick[1], G.stick[0]) + rnd(-2, 2); foge = rnd(.2, .5); if (Math.random() < .4) F.press('jump'); } } } else if (mex > .02) preso = 0;
}
// ---------- barra de controle
const css = document.createElement('style'); css.textContent = `#robo{position:fixed;left:50%;top:12px;translate:-50%;zoom:var(--u);z-index:7;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;align-items:center;max-width:60vw;background:#1e0427d8;border-radius:12px;padding:7px 12px;color:#fff;font:600 16px/1.1 Fredoka,sans-serif}#robo[hidden]{display:none}#robo span{min-width:200px;color:#ffe08a}#robo button{font:600 15px/1 Fredoka,sans-serif;min-height:32px;padding:4px 11px;border:0;border-radius:8px;background:#3a2a5a;color:#fff;cursor:pointer}#robo button.on{background:#ffe08a;color:#2a0c1e}#robo button:focus-visible{outline:2px solid #5ac8ff}.robo #boss{margin-top:52px}`; document.head.append(css);
const bar = document.createElement('div'); bar.id = 'robo'; bar.hidden = true; bar.innerHTML = `<span></span><button data-v="1">1x</button><button data-v="2">2x</button><button data-v="4">4x</button><button data-g>Vida infinita</button><button data-p>Eu jogo (R)</button>`; document.body.append(bar);
const pinta = () => { bar.hidden = !(G.inGame && (R.on || G.semSalvar)); document.body.classList.toggle('robo', !bar.hidden); bar.querySelectorAll('[data-v]').forEach(b => { b.classList.toggle('on', +b.dataset.v === R.vel); b.hidden = !R.on; }); bar.querySelector('[data-g]').classList.toggle('on', !!R.god); bar.querySelector('[data-g]').hidden = !R.on; bar.querySelector('[data-p]').textContent = R.on ? 'Eu jogo (R)' : 'Robô joga (R)'; const s = bar.firstChild, t = R.on ? 'Robô: ' + (R.faz || 'começando').toLowerCase() : 'Você está jogando'; if (s.textContent !== t) s.textContent = t; };
export function liga(v) { R.on = G.robo = v ? 1 : 0; G.stick = [0, 0]; rota = null; preso = foge = 0; R.faz = ''; if (!v && !G.treino) G.god = 0; pinta(); }
bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.blur(); if (b.dataset.v) R.vel = +b.dataset.v; else if (b.dataset.g !== undefined) { R.god = !R.god; if (!R.god) G.god = 0; } else liga(!R.on); pinta(); });
addEventListener('keydown', e => { if (e.code === 'KeyR' && !e.repeat && !e.ctrlKey && !e.metaKey && G.inGame && !G.paused && !e.target.matches?.('input')) liga(!R.on); });
// um passo do robô; nas velocidades maiores o jogo dá passos a mais sem desenhar
export function tick(raw) { if (!G.inGame) { if (R.on) liga(0); if (!bar.hidden) pinta(); return; } if (R.on) { if (!G.treino) { G.god = R.god ? 1 : 0; if (R.god && !G.dead) P.hp = P.max; } pensa(raw * (G.paused ? R.vel : 1)); for (let i = 1; i < R.vel && !G.paused; i++) { const nd = G.nodraw; G.nodraw = 1; G.t2 += raw; F.frame(raw); G.nodraw = nd; pensa(raw); } } pinta(); }
let ult = 0; const rq = t => { requestAnimationFrame(rq); const d = Math.min(.05, (t - ult) / 1000 || .016); ult = t; if (!G.manual) tick(d); }; requestAnimationFrame(rq);
F.robo = Object.assign(R, { liga, tick, pinta });
