// Escolhe a língua. As frases ficam em textos/pt.js; cada língua é outro arquivo igual a ele.
//
// Para ligar uma língua nova, faça como o inglês abaixo: uma linha de import e o nome em LINGUAS.
// Para testar, abra o jogo com ?lingua=en no fim do endereço. A escolha fica guardada.
import pt from './textos/pt.js';
import en from './textos/en.js';
export const LINGUAS = { pt, en };

const guardada = () => { try { const q = new URLSearchParams(location.search).get('lingua'); if (LINGUAS[q]) localStorage.setItem('jc_lingua', q); return localStorage.getItem('jc_lingua'); } catch { return null; } };
const l = guardada(); export const lingua = LINGUAS[l] ? l : 'pt';
// o que faltar na tradução aparece em português
const junta = (a, b) => b === undefined ? a : a && typeof a === 'object' && !Array.isArray(a) ? Object.fromEntries(Object.keys(a).map(k => [k, junta(a[k], b[k])])) : b;
export const TX = junta(pt, LINGUAS[lingua]);
// com('Carta {nome}', { nome: 'LUZ' }) → 'Carta LUZ'
export const com = (frase, v) => frase.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);

// textos fixos da página: data-tx troca a frase, data-ax troca o rótulo dos leitores de tela
const acha = k => k.split('.').reduce((o, p) => o[p], TX);
document.documentElement.lang = TX.lingua;
document.querySelectorAll('[data-tx]').forEach(e => { e.textContent = acha(e.dataset.tx); });
document.querySelectorAll('[data-ax]').forEach(e => { e.setAttribute('aria-label', acha(e.dataset.ax)); });
