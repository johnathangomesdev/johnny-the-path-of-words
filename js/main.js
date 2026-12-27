import { G, boot, load, NEW, camT, P } from './game.js';
import * as ui from './ui.js';
if (window.JC_DEV) { await import('./treino.js'); await import('./robo.js'); } await import('./mundo.js');
await Promise.all(['600 20px Fredoka', '900 40px Grenze'].map(f => document.fonts.load(f))).catch(() => { }); const fotos = boot(); G.save = { ...NEW(), sword: 1, helm: 0 };
// a floresta fica pronta por trás da pintura do menu; alguns quadros já aquecem o desenho
await load('floresta', [30, 20.6]); G.trig.length = G.encs.length = 0; G.duck.on = 1; G.near = null; G.fn.step(.02); G.fn.drawP(.02); G.fn.camera(5); document.getElementById('load').remove(); ui.menu(); G.save = NEW(); G.ready = 1; fotos.then(() => { G.fotos = 1; });
let a = 0; const bg = () => { if (document.getElementById('screen').className === 'menu' && G.paused && !G.inGame && a++ < 12) { if (a === 12) G.morno = 1; /* dali em diante só a pintura é desenhada */ if (!G.trig.length && !G.encs.length) G.fn.step(.016); G.fn.drawP(.016); G.fn.camera(.016); } if (!G.manual) requestAnimationFrame(bg); }; bg();
