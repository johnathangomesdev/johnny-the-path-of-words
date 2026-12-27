// Estado e cartas. Os nomes e as descrições das cartas ficam em textos/pt.js.
import { TX } from './textos.js';
export const G = window.JC = { t: 0, cut: 0, paused: 1, en: [], fx: [], waves: [], beams: [], proj: [], trig: [], encs: [], secrets: [], npcs: [], movers: [], hold: 0, shake: 0, flash: 0, combo: 0, comboT: 0, soft: false, qual: 'auto', map: null, w: null, setas: [], shut: 0, save: null, bossE: null, dead: 0, auto: 0, stat: { hits: 0, falls: 0, t: 0 } };
export const CARDS = { // as cartas de comunicação viram poderes
  eu: {}, olhar: { cd: 12 }, ir: {}, luz: { cd: 13 },
  calma: { cd: 18 }, ajuda: { cd: 15 }, onde: {}, mae: {}, pai: {}, irma: {}, estou: {}, aqui: {} };
for (const c in CARDS) [CARDS[c].n, CARDS[c].d] = TX.cartas[c];
export const HOT = ['olhar', 'luz', 'calma', 'ajuda']; // cartas de poder: teclas 1 a 4
export const FALA = ['eu', 'mae', 'pai', 'irma', 'ir', 'onde', 'estou', 'aqui']; // cartas de fala: ficam no livro
