// Efeitos gravados em som/*.mp3 (tabela G) e trilha em som/mus_*.mp3 (tabela TRI); passo, puxar o arco e bip são sintetizados, e o sintetizado também cobre um arquivo que falhar. Nada agudo nem repentino: o jogo fala de sensibilidade sonora e não pode machucar quem joga.
import { lingua } from './textos.js';
let ac, master, music, fx, lp, on = false; export const vol = { geral: .7, musica: .6, efeitos: .7, voz: .85 };
export function start() {
  if (on) { ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  try { ac = new C(); } catch { return; } on = true; master = ac.createGain(); lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000; const k = ac.createDynamicsCompressor(); music = ac.createGain(); fx = ac.createGain(); fundo = ac.createGain(); baixa = ac.createGain(); fundo.connect(baixa); baixa.connect(music); music.connect(lp); fx.connect(lp); lp.connect(k); k.connect(master); master.connect(ac.destination); apply(); next = ac.currentTime + .1; setInterval(tick, 60); seco = ac.createGain(); seco.connect(k); vozG = ac.createGain(); vozG.connect(k); carrega(); apply(); escolhe();
}
export function apply() { if (!on) return; master.gain.value = vol.geral; music.gain.value = vol.musica * .55; fx.gain.value = vol.efeitos * .7; if (seco) seco.gain.value = fx.gain.value; if (vozG) vozG.gain.value = vol.voz; }
export const muffle = x => { if (on) lp.frequency.setTargetAtTime(x ? 170 : 9000, ac.currentTime, x ? .08 : .5); };
export const pause = p => { if (on) p ? ac.suspend() : ac.resume(); };
function tone(f, d, { t = 0, to = f, type = 'sine', v = .2, a = .008, out = fx } = {}) { const T = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + a); g.gain.exponentialRampToValueAtTime(.0008, T + d); o.connect(g); g.connect(out); o.start(T); o.stop(T + d + .02); }
let nb; function noise(d, f, { t = 0, to = f, q = 1, v = .2, type = 'bandpass' } = {}) { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const T = ac.currentTime + t, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, T); b.frequency.exponentialRampToValueAtTime(to, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .012); g.gain.exponentialRampToValueAtTime(.0008, T + d); s.connect(b); b.connect(g); g.connect(fx); s.start(T, Math.random()); s.stop(T + d + .02); }
const S = {
  puxa: () => tone(150, .2, { to: 300, v: .05, type: 'triangle' }), troca: () => { tone(420, .08, { to: 700, v: .1 }); tone(840, .12, { t: .07, v: .08 }); },
  arco: () => { tone(260, .09, { to: 520, v: .12 }); tone(900, .16, { to: 240, t: .05, v: .07 }); },
  flow: () => [523, 659, 784, 988, 1175].forEach((f, i) => tone(f, .55, { t: i * .055, v: .1 })), semflow: () => tone(620, .25, { to: 380, v: .07 }), ritmo: () => [440, 587, 740].forEach((f, i) => tone(f, .5, { t: i * .07, v: .1 })), trava: () => { tone(1900, .9, { to: 1500, v: .05 }); tone(120, .5, { to: 60, type: 'triangle', v: .3 }); }, cerco: () => tone(92, .22, { to: 74, type: 'triangle', v: .22 }),
  swing: () => noise(.18, 700, { to: 2200, v: .22 }), swing3: () => { noise(.32, 400, { to: 2400, v: .3 }); tone(180, .3, { to: 90, v: .12 }); },
  hit: () => { noise(.09, 1500, { to: 500, v: .3 }); tone(170, .13, { to: 60, type: 'triangle', v: .35 }); }, kill: () => { tone(320, .25, { to: 70, type: 'triangle', v: .25 }); noise(.2, 900, { to: 200, v: .2 }); },
  hurt: () => { tone(200, .22, { to: 90, type: 'triangle', v: .35 }); }, jump: () => tone(230, .16, { to: 460, v: .16 }), land: () => noise(.09, 260, { to: 120, v: .25, type: 'lowpass' }), dash: () => noise(.2, 500, { to: 1500, v: .25 }), roll: () => noise(.28, 420, { to: 240, v: .24 }),
  finca: () => { tone(95, .22, { to: 48, type: 'triangle', v: .3 }); noise(.12, 500, { to: 160, v: .2, type: 'lowpass' }); }, finca3: () => S.finca(),
  quebraM: () => { noise(.05, 2600, { to: 900, v: .4 }); noise(.22, 700, { to: 220, v: .4, t: .02 }); tone(210, .09, { to: 90, type: 'triangle', v: .4 }); [.07, .12, .19].forEach((t, i) => tone(330 - i * 60, .05, { to: 180, type: 'triangle', v: .16, t })); }, quebraV: () => { noise(.06, 5200, { to: 2600, v: .4 }); noise(.2, 3000, { to: 1400, v: .16, t: .03 }); [0, .05, .09, .15, .21].forEach((t, i) => tone(1500 + (i * 577) % 1300, .07, { to: 1100, type: 'triangle', v: .11, t })); },
  step: () => noise(.05, 420 + Math.random() * 160, { v: .06, type: 'lowpass' }), eco: () => { tone(150, .5, { to: 95, type: 'sawtooth', v: .1 }); tone(226, .45, { to: 140, type: 'triangle', v: .12, t: .03 }); }, tremor: () => { tone(70, .7, { to: 34, v: .5 }); noise(.5, 160, { to: 70, v: .35, type: 'lowpass' }); },
  luzchg: () => tone(300, .7, { to: 620, v: .07 }), feixe: () => { tone(420, .4, { to: 260, type: 'triangle', v: .14 }); noise(.35, 1200, { to: 700, v: .08 }); }, sombra: () => tone(110, .5, { to: 160, type: 'triangle', v: .12 }), orbe: () => tone(260, .3, { to: 180, v: .12 }),
  carta: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .7, { t: i * .11, v: .14 })), segredo: () => [659, 880, 1175].forEach((f, i) => tone(f, .5, { t: i * .09, v: .1 })), item: () => [392, 523, 659, 784].forEach((f, i) => tone(f, .9, { t: i * .16, v: .13, type: 'triangle' })),
  quack: () => { tone(330, .1, { to: 250, type: 'sawtooth', v: .06 }); tone(300, .12, { to: 220, type: 'sawtooth', v: .06, t: .12 }); }, ui: () => tone(440, .07, { v: .08 }), bip: () => tone(300 + Math.random() * 60, .035, { v: .025, type: 'triangle' }), splash: () => noise(.45, 1600, { to: 400, v: .25 }), cura: () => [392, 494, 587].forEach((f, i) => tone(f, .8, { t: i * .07, v: .1 })), nao: () => tone(180, .15, { to: 150, v: .12 }), porta: () => { noise(.6, 200, { to: 90, v: .3, type: 'lowpass' }); },
};
// Sons gravados: arquivo, variação de altura (0 = melodia, sempre igual) quantos podem soar juntos (1 = sem limite), velocidade, volume (1 = como gravado) e duração em s (sem ela, toca inteiro).
const G = {
  swing: ['swing', .06, 2, 1, 1.3], swing3: ['swing', .03, 1, .78, 1.4], finca: ['finca', .04, 2, 1, .36, .14], finca3: ['finca', .03, 1, 1, .6], hit: ['hit', .07, 3], quack: ['quack', .07, 2], eco: ['eco', .08, 3], carta: ['carta', 0, 1], trava: ['trava', 0, 1],
  jump: ['jump', .05, 1], land: ['land', .06, 2], dash: ['dash', .05, 1], roll: ['roll', .05, 1], arco: ['arco', .05, 2], troca: ['troca', .04, 1], hurt: ['hurt', .05, 1],
  flow: ['flow', 0, 1], semflow: ['semflow', 0, 1], ritmo: ['ritmo', 0, 1], cerco: ['cerco', .02, 1], kill: ['kill', .07, 3], tremor: ['tremor', .05, 2], luzchg: ['luzchg', .04, 2], feixe: ['feixe', .05, 2],
  sombra: ['sombra', .06, 2], orbe: ['orbe', .06, 3], item: ['item', 0, 1], vitoria: ['vitoria', 0, 1], derrota: ['derrota', 0, 1], segredo: ['segredo', 0, 1], cura: ['cura', 0, 1], splash: ['splash', .05, 2], porta: ['porta', .03, 1], nao: ['nao', 0, 1], ui: ['ui', .03, 2],
};
Object.assign(G, { quebraV: ['quebra_vaso', .07, 2], quebraM: ['quebra_caixa', .07, 2] }); // vaso, caixa e barril
// voz do João (som/voz_*.mp3): uma palavra por carta, e a primeira vez que ele diz o nome
for (const p of ['eu', 'olhar', 'ir', 'luz', 'calma', 'mae', 'pai', 'irma', 'ajuda', 'onde', 'estou', 'aqui', 'johnny']) G['voz_' + p] = ['voz_' + p, 0, 1, 1, 1.25];
// Voz de dor de cada criatura (som/dor_*.mp3); o 7º valor é o intervalo mínimo, para golpes seguidos não virarem gritaria.
for (const k of ['gob', 'sling', 'drum', 'claro', 'vaga', 'vsom', 'sil', 'conj']) G['dor_' + k] = ['dor_' + k, .08, 2, 1, 1, 0, .16];
for (const k of ['king', 'colosso', 'mago', 'mestre']) G['dor_' + k] = ['dor_' + k, .05, 2, 1, 1, 0, .6];
for (const k of ['gob', 'sling', 'drum']) G['dor_' + k + 's'] = ['dor_' + k, .06, 2, .8, 1, 0, .16]; G.dor_magof = ['dor_mago', .04, 2, .86, 1, 0, .6]; G.pedra = ['tremor', .12, 3, 1.5, .5, .5]; // as sombras gritam mais grave
const buf = {}, vivos = {}, ult = {}; let seco;
function carrega() { for (const a of new Set([...NARRA, ...Object.values(G).map(g => g[0])])) fetch(`som/${a}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).then(b => { buf[a] = b; }).catch(() => { }); }
// eco: repetição mais fraca, mais grave e mais abafada do mesmo som. v = volume, r = velocidade, f = corte dos agudos
export const play = (n, eco) => {
  if (!on || ac.state !== 'running') return; const g = G[n], b = g && buf[g[0]]; if (!b) { if (!eco) S[n]?.(); return; } const k = eco ? n + '~' : n, lim = eco ? 6 : g[2];
  const T = ac.currentTime; if (T - (ult[k] ?? -1) < (g[6] || .04) || (g[2] > 1 && (vivos[k] || 0) >= lim)) return; ult[k] = T; vivos[k] = (vivos[k] || 0) + 1;
  const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = (g[3] || 1) * (eco?.r || 1) * (1 + (Math.random() * 2 - 1) * g[1]); s.onended = () => { vivos[k]--; };
  const v = ac.createGain(); v.gain.value = (g[4] || 1) * (eco?.v ?? 1); if (eco) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = eco.f || 900; s.connect(q); q.connect(v); } else s.connect(v); v.connect(n === 'trava' ? seco : fx); s.start(); if (g[5]) { v.gain.setValueAtTime(g[4], T + g[5] * .4); v.gain.linearRampToValueAtTime(0, T + g[5]); s.stop(T + g[5] + .01); } // o travamento abafa tudo: o som dele passa por fora do filtro
};
// música: frases curtas em escala pentatônica, um clima por capítulo
// ---------- narrador (som/narra_*.mp3): fala junto com o texto. A música abaixa enquanto ele fala, e o travamento do João não o abafa (passa por fora do filtro)
let baixa, vozG, nv = null; export const NARRA = ['01', '02', '03', '06', '07', '08', '09', '10', '12', '13', '14', '15', '16'].map(k => (lingua === 'en' ? 'en_narra_' : 'narra_') + k); // cada língua tem a sua gravação, com o mesmo narrador
export function cala() { if (!nv) return; const { s, g } = nv, T = ac.currentTime; nv = null; g.gain.cancelScheduledValues(T); g.gain.setTargetAtTime(0, T, .04); s.playbackRate.value = 1; s.stop(T + .25); baixa.gain.setTargetAtTime(1, T, .5); }
export function narra(n) { // devolve quanto dura, em s (0 = sem voz)
  cala(); const b = n && buf[n]; if (!on || ac.state !== 'running' || !b || !vol.voz || !vol.geral) return 0; const s = ac.createBufferSource(), g = ac.createGain(), T = ac.currentTime, eu = { s, g, p: 0 }; s.buffer = b; s.connect(g); g.connect(vozG); s.onended = () => { if (nv === eu) { nv = null; baixa.gain.setTargetAtTime(1, ac.currentTime, .5); } }; s.start(T + .1); baixa.gain.cancelScheduledValues(T); baixa.gain.setTargetAtTime(.35, T, .12); nv = eu; return b.duration;
}
export const espera = p => { if (!nv || nv.p === p) return; nv.p = p; nv.s.playbackRate.value = p ? 0 : 1; nv.g.gain.setTargetAtTime(p ? 0 : 1, ac.currentTime, .02); }; // menu aberto: ele para no meio da frase e continua dali
export const falando = () => !!nv;
let next = 0, step = 0, mood = 'floresta', fight = 0; export const setMood = (m, f) => { mood = m; fight = f; escolhe(); };
// ---------- trilha gravada (som/mus_*.mp3): toca do começo e depois repete o trecho [início, fim] em s; o fim já vem fundido com o que antecede o início, então a volta não tem corte.
const TRI = {fuga: [14.51247, 52.8956], menu: [31.83456, 69.7241], floresta: [1.53252, 48.48522], rio: [1.99692, 43.98603], castelo: [7.8019, 59.26395], king: [10.63474, 54.26839], colosso: [6.26939, 46.30152], mago: [12.91029, 54.69998], mestre: [19.11002, 59.11002]};
let fundo, chef = null, tema = '', atual = null, livre = 0; const mb = {}, falhou = {};
const busca = n => mb[n] ??= fetch(`som/mus_${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).catch(() => { falhou[n] = 1; delete mb[n]; return null; });
export const chefe = k => { if (k === 'magof') k = 'mago'; k = TRI[k] ? k : null; if (k !== chef) { chef = k; escolhe(); } };
export const aquece = l => { if (on) l.forEach(n => TRI[n] && busca(n)); }; // deixa pronta a música que vem a seguir
function escolhe() {
  if (!on) return; const n = chef || (TRI[mood] ? mood : mood === 'caminho' ? 'castelo' : 'menu'), ja = chef || n === 'fuga' /* chefe e perseguição entram depressa */; if (n === tema) return; tema = n; solta(ja ? .5 : 1.4); if (falhou[n]) return;
  busca(n).then(b => {
    if (!b || tema !== n || atual) return; const s = ac.createBufferSource(), g = ac.createGain(), T = ac.currentTime; s.buffer = b; s.loop = true; [s.loopStart, s.loopEnd] = TRI[n]; g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(1, T + (ja ? .25 : 1.6)); s.connect(g); g.connect(fundo); s.start(T, n === 'menu' ? .7 : 0); atual = { s, g };
    for (const k in mb) if (k !== n && k !== 'menu' && k !== mood && !guarda.includes(k)) delete mb[k]; // música parada não fica ocupando memória
  });
}
let guarda = []; export const mapa = l => { guarda = l; aquece(l); };
function solta(d) { if (!atual) return; const { s, g } = atual, T = ac.currentTime; atual = null; g.gain.cancelScheduledValues(T); g.gain.setTargetAtTime(0, T, d / 4); s.stop(T + d * 1.6); }
// toques de vitória, derrota e item: a música abaixa enquanto tocam e volta aos poucos
const TOQ = { vitoria: 0, derrota: 0, item: .3 };
export function toque(n, t = 0) {
  if (!on || ac.state !== 'running') return; const b = buf[n], d = b ? b.duration : 1, T = ac.currentTime + t; livre = Math.max(livre, T + d); if (t) setTimeout(() => play(n), t * 1000); else play(n);
  const g = fundo.gain; g.cancelScheduledValues(ac.currentTime); g.setTargetAtTime(TOQ[n], ac.currentTime, .12); g.setTargetAtTime(1, livre - .5, .6);
}
export const tempo = n => buf[G[n]?.[0]]?.duration || .6; // quanto dura um som gravado, em s
export const falta = () => on && ac.state === 'running' ? Math.max(0, livre - ac.currentTime) : 0;
const M = {
  menu: [.34, [0, 5, 3, 7], [0, 2, 4, 7, 9], 57], floresta: [.27, [0, 5, 0, 7], [0, 2, 4, 7, 9], 60], rio: [.25, [0, 9, 5, 7], [0, 2, 4, 7, 11], 62], castelo: [.3, [0, 8, 5, 7], [0, 2, 3, 7, 8], 53], miradouro: [.36, [0, 7, 9, 5], [0, 2, 4, 7, 9], 60],
}; const hz = m => 440 * 2 ** ((m - 69) / 12); let rs = 3; const R = () => (rs = (rs * 48271) % 2147483647) / 2147483647;
function tick() {
  if (ac.state !== 'running') return; if (!falhou[tema]) return; /* a música sintetizada só cobre um arquivo que falhar */ if (next < ac.currentTime - 1) next = ac.currentTime + .05; const [d, ch, sc, base] = M[mood] || M.menu;
  while (next < ac.currentTime + .25) {
    const t = next - ac.currentTime, bar = Math.floor(step / 8), r = base + ch[bar % 4], i = step % 8; if (step % 32 === 0) rs = 3 + (Math.floor(step / 64) % 4) * 97;
    const n = (m, L, v, type = 'triangle') => tone(hz(m), L, { t, v, type, a: .03, out: music });
    if (i === 0) { n(r - 24, d * 7, .22, 'sine'); n(r - 12, d * 7.5, .07); n(r - 5, d * 7.5, .055); } if ([0, 3, 6].includes(i) || fight) n(r - 12 + sc[(i * 2) % 5], d * 1.6, .055);
    if (R() < (i % 2 ? .3 : .62)) n(r + sc[Math.floor(R() * 5)] + (R() < .25 ? 12 : 0), d * 2.6, .1, 'sine');
    if (fight) { if (i % 4 === 0) tone(85, .16, { t, to: 45, v: .3, out: music }); if (i % 4 === 3) tone(120, .1, { t, to: 70, v: .14, out: music }); } next += d * (fight ? .82 : 1); step++;
  }
}
