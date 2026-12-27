// Livro do Johnny: onde as cartas ficam guardadas. Página da esquerda = cartas de fala (azuis), página da direita = cartas de poder (douradas).
// Embaixo, a tira da frase: as cartas grudam nela e o João fala uma por uma.
// Três usos: abrir quando quiser (livre), responder uma pergunta (pergunta) e montar a frase final (frase).
import * as snd from './audio.js';
import { icon } from './fotos.js';
import { G, CARDS, HOT, FALA } from './state.js';
import { TX, com } from './textos.js';
import { has } from './game.js';
const p = document.querySelector('#pick'), T = TX.livro, N = 5, espera = ms => new Promise(r => setTimeout(r, ms));
let L = null; export const aberto = () => !!L, livre = () => L?.modo === 'livre';
const poder = c => HOT.includes(c), im = (c, w) => `<img class="ic" alt="" data-ic="${c}" src="${icon(c)}" style="width:${w}px">`, estrela = '<svg class="es" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9z"/></svg>';
const rosto = c => `<b>${CARDS[c].n}</b>${im(c, 56)}${poder(c) ? estrela : ''}`, tem = c => has(c) || L.modo === 'frase', trava = c => L.so && !L.so.includes(c) || L.modo === 'frase' && L.tira.includes(c) ? 'disabled' : '';
// fala: cartão branco com a palavra em cima, preso no velcro. Poder: linha de habilidade, com o que ela faz
const cartao = c => tem(c) ? `<button class="lc fa" data-k="${c}" ${trava(c)}>${rosto(c)}</button>` : `<span class="lc vz" role="img" aria-label="${T.vazia}"></span>`;
const linha = c => tem(c) ? `<button class="hb" data-k="${c}" ${trava(c)}><span class="q">${im(c, 46)}${estrela}</span><span class="tx"><b>${CARDS[c].n}</b>${CARDS[c].d}</span>${L.modo === 'livre' ? `<kbd>${HOT.indexOf(c) + 1}</kbd>` : ''}</button>` : `<span class="hb vz"><span class="q">?</span><span class="tx">${T.vazia}</span></span>`;
const pagina = (cl, t, l) => `<section class="${cl}"><h3><span>${t}</span></h3><div class="bank">${l}</div></section>`;
const CANTO = '<svg viewBox="0 0 60 60" aria-hidden="true"><path class="m" d="M3 16A13 13 0 0 1 16 3H56V12C44 12 40 17 38 25C36 33 33 36 25 38C17 40 12 44 12 56H3Z"/><path class="r" d="M12 27V17a5 5 0 0 1 5-5H27"/></svg>', ENFEITE = [1, 2, 3, 4].map(n => `<i class="canto k${n}">${CANTO}</i>`).join(''), DIVS = '<div class="divs">' + '<i></i>'.repeat(6) + '</div>';
function desenha() {
  const foco = document.activeElement?.closest?.('#pick') ? document.activeElement.dataset.k : 0, lv = L.modo === 'livre', n = L.modo === 'pergunta' ? 1 : N;
  p.innerHTML = `${ENFEITE}${lv ? `<button class="aba" data-a="fecha" aria-label="${T.fechar}" title="${T.fechar}">✕</button>` : ''}<p>${L.t}</p><div class="miolo">${DIVS}${pagina('pf', T.fala, FALA.map(cartao).join(''))}<div class="arg"><i></i><i></i><i></i></div>${pagina('pp', T.poder, HOT.map(linha).join(''))}</div>
<div class="tira"><div class="vel ${L.modo === 'frase' ? 'slots' : 'vagas'}">${[...Array(n).keys()].map(i => { const c = L.tira[i]; return c ? `<button class="lc ${poder(c) ? 'po' : 'fa'}" data-r="${i}" aria-label="${com(T.tirar, { nome: CARDS[c].n })}">${rosto(c)}</button>` : `<button class="lc vz emp" data-r="${i}" tabindex="-1" aria-label="${com(T.espaco, { n: i + 1 })}"></button>`; }).join('')}</div>${lv ? `<button class="ok" data-a="fala" ${L.tira.length ? '' : 'disabled'}>${T.falar}</button>` : ''}</div>${lv ? `<small class="pe">${L.nota}</small>` : ''}`;
  if (foco) p.querySelector(`.bank [data-k="${foco}"]:not([disabled])`)?.focus({ preventScroll: true });
}
const diz = c => { snd.play('voz_' + c); return snd.tempo('voz_' + c) * 1000; };
// fala a tira inteira, acendendo cada carta na sua vez
async function falaTira() { const eu = L; for (let i = 0; i < eu.tira.length; i++) { const b = p.querySelector(`[data-r="${i}"]`); b?.classList.add('fala'); await espera(diz(eu.tira[i]) + 90); b?.classList.remove('fala'); if (L !== eu) return; } }
function abre(o) { L = { tira: [], nota: '', ocup: 0, ...o }; p.className = 'livro m-' + L.modo; p.hidden = false; document.body.classList.add('lendo'); desenha(); setTimeout(() => L && p.querySelector('[data-k]:not([disabled])')?.focus({ preventScroll: true }), 350); }
function fecha(v) { const o = L; if (!o) return; L = null; document.body.classList.remove('lendo'); p.hidden = true; p.className = ''; p.innerHTML = ''; o.fim?.(v); }
// abrir quando quiser. fim() devolve o jogo como estava
export function abrir(fim) { snd.play('carta'); abre({ modo: 'livre', t: T.titulo, nota: T.dica + (G.save.itens.length ? '<br>' + com(T.carrega, { itens: G.save.itens.map(i => TX.itens[i] || i).join(', ') }) : ''), fim }); }
export const fechar = () => { snd.play('ui'); fecha(); };
// o João responde com uma carta
export const pergunta = (t, so) => new Promise(fim => abre({ modo: 'pergunta', t, so, fim }));
// a frase final, montada com as cartas da jornada
export const frase = () => new Promise(fim => abre({ modo: 'frase', t: T.frase, fim }));
const FAM = ['mae', 'pai', 'irma'], certa = t => FAM.every(c => t.slice(0, 3).includes(c)) && t[3] === 'estou' && t[4] === 'aqui';
p.addEventListener('click', async e => {
  const b = e.target.closest('button'), eu = L; if (!eu || !b || b.disabled) return; const { a, k, r } = b.dataset; if (a === 'fecha') return fechar(); if (eu.ocup) return;
  if (r !== undefined) { if (eu.tira[r]) { eu.tira.splice(+r, 1); snd.play('ui'); desenha(); } return; }
  if (a === 'fala') { eu.ocup = 1; await falaTira(); if (L !== eu) return; eu.ocup = 0; snd.play('quack'); eu.nota = T.pato; desenha(); return; }
  if (!k) return; if (eu.tira.length < N) eu.tira.push(k); eu.nota = poder(k) ? T.dica : `<b>${CARDS[k].n}</b> ${CARDS[k].d}`; desenha(); snd.play('carta'); const ms = diz(k); if (eu.modo === 'livre') return;
  if (eu.modo === 'pergunta') { eu.ocup = 1; p.querySelector('[data-r]').classList.add('fala'); await espera(Math.max(700, ms + 150)); if (L === eu) fecha(k); return; }
  if (eu.tira.length < N) return; eu.ocup = 1; await espera(ms + 250);
  if (certa(eu.tira)) { p.classList.add('win'); snd.toque('item'); await falaTira(); await espera(500); if (L === eu) fecha(); } else { snd.play('nao'); await espera(700); eu.t = FAM.every(c => eu.tira.slice(0, 3).includes(c)) ? T.quase : T.ajuda; eu.tira = []; eu.ocup = 0; desenha(); }
});
// setas ou WASD andam entre as cartas; Espaço e Enter escolhem
addEventListener('keydown', e => {
  if (!L || p.hidden || !document.querySelector('#screen').hidden) return; const d = { ArrowRight: [1, 0], KeyD: [1, 0], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }[e.code], f = document.activeElement;
  if (e.code === 'Space' && !e.repeat && p.contains(f)) { e.preventDefault(); f.click(); return; } if (!d) return; e.preventDefault();
  const B = [...p.querySelectorAll('button:not([disabled]):not(.emp)')], c = q => { const r = q.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }; if (!p.contains(f)) return B[0]?.focus({ preventScroll: true });
  const [x, y] = c(f); let m = 1e9, v = null; for (const q of B) { if (q === f) continue; const [a, b] = c(q), fr = (a - x) * d[0] + (b - y) * d[1], la = Math.abs((a - x) * d[1]) + Math.abs((b - y) * d[0]); if (fr > 8 && fr + la * 2.5 < m) { m = fr + la * 2.5; v = q; } } v?.focus({ preventScroll: true });
});
G.fn && (G.fn.livro = abrir);
