// Só na versão do site (jogar.html): conta quem já jogou e por quanto tempo, para o "🎮 jogaram" do portal Steamboat Games.
// Sem login e sem dados pessoais: um id aleatório do aparelho, o tempo com o jogo aberto e a versão. Não registra cliques.
const h = location.hostname, off = location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0)/.test(h) || navigator.webdriver;
if (!off) {
  const rid = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10), sid = rid(), t0 = Date.now();
  let vid = ''; try { vid = localStorage.getItem('jc_vid') || ''; if (!/^[a-z0-9]{8,40}$/.test(vid)) localStorage.setItem('jc_vid', vid = rid()); } catch { vid = rid(); }
  let ativo = 0, ult = Date.now(); const conta = () => { const n = Date.now(); if (document.visibilityState === 'visible') ativo += Math.min(5, (n - ult) / 1000); ult = n; };
  const envia = () => { conta(); const b = JSON.stringify({ game: 'johnny', sid, vid, start: t0, ver: window.JC_VER || '', host: h.slice(0, 30), lang: document.documentElement.lang.slice(0, 2), mob: matchMedia('(pointer:coarse)').matches ? 1 : 0, play: Math.floor(ativo), st: {}, clk: [] }); try { navigator.sendBeacon('/api/t', b); } catch { } };
  setTimeout(envia, 8000); setInterval(envia, 60000); setInterval(conta, 1000); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envia(); });
}
