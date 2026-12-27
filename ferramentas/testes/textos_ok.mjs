// confere os textos: toda chave usada existe, toda chave é usada, nada ficou escrito no código
import fs from 'fs'; import path from 'path'; const raiz = process.argv[2] || '.', J = path.join(raiz, 'js/');
const linguas = fs.readdirSync(J + 'textos').map(f => f.replace('.js', '')), ler = async l => (await import('data:text/javascript;base64,' + fs.readFileSync(J + `textos/${l}.js`).toString('base64'))).default;
const pt = await ler('pt'), usadas = new Set(['lingua']); let ruim = 0; const mal = (...a) => { ruim++; console.log('ERRO', ...a); };
const acha = (o, k) => k.split('.').reduce((q, p) => q?.[p], o), fs2 = fs.readdirSync(J).filter(f => f.endsWith('.js') && !/three|treino|robo\.js|^textos/.test(f)); let html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
for (const f of fs2) { const s = fs.readFileSync(J + f, 'utf8'); for (const m of s.matchAll(/\bTX((?:\.\w+)+)/g)) { const k = m[1].slice(1).replace(/\.(map|join)$/, ''); usadas.add(k); if (acha(pt, k) === undefined) mal(f, 'chave não existe:', k); }
  const sem = s.replace(/\/\*.*?\*\//gs, '').replace(/^\s*\/\/.*$/gm, '').replace(/[;}),\s]\/\/ .*$/gm, ''); for (const m of sem.matchAll(/'((?:[^'\\\n]|\\.)*)'|"([^"\n]*)"|`([^`]*)`/g)) { const t = m[1] ?? m[2] ?? m[3]; if (/[áéíóúãõçêâàÁÉÍÓÚ]/.test(t.replace(/\$\{.*?\}/g, ''))) mal(f, 'frase no código:', t.slice(0, 90)); } }
for (const m of html.matchAll(/data-(?:tx|ax)="([\w.]+)"[^>]*>([^<]*)/g)) { usadas.add(m[1]); if (acha(pt, m[1]) === undefined) mal('index.html', m[1]); }
const folhas = (o, p = '') => typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).flatMap(([k, v]) => folhas(v, p ? p + '.' + k : k)) : [p]; const L = folhas(pt);
for (const k of L) if (![...usadas].some(u => k === u || k.startsWith(u + '.'))) mal('texto sem uso:', k);
for (const l of linguas) if (l !== 'pt') { const o = await ler(l), M = new Set(folhas(o)); const falta = L.filter(k => !M.has(k)); console.log(l, 'faltam', falta.length, falta.slice(0, 10).join(' ')); for (const k of M) if (!L.includes(k)) mal(l, 'chave a mais:', k); }
console.log(ruim ? ruim + ' problemas' : `ok: ${L.length} textos, ${usadas.size} chaves usadas`); process.exitCode = ruim ? 1 : 0;
