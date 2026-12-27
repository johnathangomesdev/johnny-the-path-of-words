// Som todo sintetizado. Nada agudo nem repentino: o jogo fala de sensibilidade sonora e não pode machucar quem joga.
let ac, master, music, fx, lp, on = false; export const vol = { geral: .7, musica: .6, efeitos: .7 };
export function start() {
  if (on) { ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  try { ac = new C(); } catch { return; } on = true; master = ac.createGain(); lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000; const k = ac.createDynamicsCompressor(); music = ac.createGain(); fx = ac.createGain(); music.connect(lp); fx.connect(lp); lp.connect(k); k.connect(master); master.connect(ac.destination); apply(); next = ac.currentTime + .1; setInterval(tick, 60);
}
export function apply() { if (!on) return; master.gain.value = vol.geral; music.gain.value = vol.musica * .55; fx.gain.value = vol.efeitos * .7; }
export const muffle = x => { if (on) lp.frequency.setTargetAtTime(x ? 520 : 9000, ac.currentTime, .25); };
export const pause = p => { if (on) p ? ac.suspend() : ac.resume(); };
function tone(f, d, { t = 0, to = f, type = 'sine', v = .2, a = .008, out = fx } = {}) { const T = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + a); g.gain.exponentialRampToValueAtTime(.0008, T + d); o.connect(g); g.connect(out); o.start(T); o.stop(T + d + .02); }
let nb; function noise(d, f, { t = 0, to = f, q = 1, v = .2, type = 'bandpass' } = {}) { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const T = ac.currentTime + t, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, T); b.frequency.exponentialRampToValueAtTime(to, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .012); g.gain.exponentialRampToValueAtTime(.0008, T + d); s.connect(b); b.connect(g); g.connect(fx); s.start(T, Math.random()); s.stop(T + d + .02); }
const S = {
  swing: () => noise(.18, 700, { to: 2200, v: .22 }), swing3: () => { noise(.32, 400, { to: 2400, v: .3 }); tone(180, .3, { to: 90, v: .12 }); },
  hit: () => { noise(.09, 1500, { to: 500, v: .3 }); tone(170, .13, { to: 60, type: 'triangle', v: .35 }); }, kill: () => { tone(320, .25, { to: 70, type: 'triangle', v: .25 }); noise(.2, 900, { to: 200, v: .2 }); },
  hurt: () => { tone(200, .22, { to: 90, type: 'triangle', v: .35 }); }, jump: () => tone(230, .16, { to: 460, v: .16 }), land: () => noise(.09, 260, { to: 120, v: .25, type: 'lowpass' }), dash: () => noise(.2, 500, { to: 1500, v: .25 }), roll: () => noise(.28, 420, { to: 240, v: .24 }),
  finca: () => { tone(95, .22, { to: 48, type: 'triangle', v: .3 }); noise(.12, 500, { to: 160, v: .2, type: 'lowpass' }); }, arrasta: () => noise(.26, 380, { to: 900, v: .09, q: 2 }),
  step: () => noise(.05, 420 + Math.random() * 160, { v: .06, type: 'lowpass' }), eco: () => { tone(150, .5, { to: 95, type: 'sawtooth', v: .1 }); tone(226, .45, { to: 140, type: 'triangle', v: .12, t: .03 }); }, tremor: () => { tone(70, .7, { to: 34, v: .5 }); noise(.5, 160, { to: 70, v: .35, type: 'lowpass' }); },
  luzchg: () => tone(300, .7, { to: 620, v: .07 }), feixe: () => { tone(420, .4, { to: 260, type: 'triangle', v: .14 }); noise(.35, 1200, { to: 700, v: .08 }); }, sombra: () => tone(110, .5, { to: 160, type: 'triangle', v: .12 }), orbe: () => tone(260, .3, { to: 180, v: .12 }),
  carta: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .7, { t: i * .11, v: .14 })), segredo: () => [659, 880, 1175].forEach((f, i) => tone(f, .5, { t: i * .09, v: .1 })), item: () => [392, 523, 659, 784].forEach((f, i) => tone(f, .9, { t: i * .16, v: .13, type: 'triangle' })),
  quack: () => { tone(330, .1, { to: 250, type: 'sawtooth', v: .06 }); tone(300, .12, { to: 220, type: 'sawtooth', v: .06, t: .12 }); }, ui: () => tone(440, .07, { v: .08 }), bip: () => tone(300 + Math.random() * 60, .035, { v: .025, type: 'triangle' }), splash: () => noise(.45, 1600, { to: 400, v: .25 }), cura: () => [392, 494, 587].forEach((f, i) => tone(f, .8, { t: i * .07, v: .1 })), nao: () => tone(180, .15, { to: 150, v: .12 }), porta: () => { noise(.6, 200, { to: 90, v: .3, type: 'lowpass' }); },
};
export const play = n => { if (on && ac.state === 'running') S[n]?.(); };
// música: frases curtas em escala pentatônica, um clima por capítulo
let next = 0, step = 0, mood = 'floresta', fight = 0; export const setMood = (m, f) => { mood = m; fight = f; };
const M = {
  menu: [.34, [0, 5, 3, 7], [0, 2, 4, 7, 9], 57], floresta: [.27, [0, 5, 0, 7], [0, 2, 4, 7, 9], 60], rio: [.25, [0, 9, 5, 7], [0, 2, 4, 7, 11], 62], castelo: [.3, [0, 8, 5, 7], [0, 2, 3, 7, 8], 53], miradouro: [.36, [0, 7, 9, 5], [0, 2, 4, 7, 9], 60],
}; const hz = m => 440 * 2 ** ((m - 69) / 12); let rs = 3; const R = () => (rs = (rs * 48271) % 2147483647) / 2147483647;
function tick() {
  if (ac.state !== 'running') return; if (next < ac.currentTime - 1) next = ac.currentTime + .05; const [d, ch, sc, base] = M[mood] || M.menu;
  while (next < ac.currentTime + .25) {
    const t = next - ac.currentTime, bar = Math.floor(step / 8), r = base + ch[bar % 4], i = step % 8; if (step % 32 === 0) rs = 3 + (Math.floor(step / 64) % 4) * 97;
    const n = (m, L, v, type = 'triangle') => tone(hz(m), L, { t, v, type, a: .03, out: music });
    if (i === 0) { n(r - 24, d * 7, .22, 'sine'); n(r - 12, d * 7.5, .07); n(r - 5, d * 7.5, .055); } if ([0, 3, 6].includes(i) || fight) n(r - 12 + sc[(i * 2) % 5], d * 1.6, .055);
    if (R() < (i % 2 ? .3 : .62)) n(r + sc[Math.floor(R() * 5)] + (R() < .25 ? 12 : 0), d * 2.6, .1, 'sine');
    if (fight) { if (i % 4 === 0) tone(85, .16, { t, to: 45, v: .3, out: music }); if (i % 4 === 3) tone(120, .1, { t, to: 70, v: .14, out: music }); } next += d * (fight ? .82 : 1); step++;
  }
}
