# Registro para agentes

- Idioma do jogo, do código e do usuário: português (BR).
- Este repositório é só deste jogo. Não misture com o Piglets Must Live.
- O jogo principal está na 0.3. Mudanças vão para a versão de desenvolvimento; passar para a principal só com aprovação do usuário.
- `window.JC_DEV = 1` no `index.html` liga o modo treino (`js/treino.js`). Tire na versão principal.
- Toda versão: número em `js/ui.js`, linha em `VERSOES.md` e commit com título `vX.Y.Z: resumo`.
- Nunca grave chaves de API. O repositório é público.
- Testes: `python3 ferramentas/servidor.py` e, em outro terminal, `node ferramentas/testes/morte.cjs` (golpes e sons), `golpe.cjs` (combo), `grama.cjs a treino 30,19` (foto de um ponto do mapa).
- Os scripts de `ferramentas/som/` foram feitos em outra estrutura de pastas; ajuste os caminhos antes de rodar.

## Arquivos

`game.js` lógica e câmera · `world.js` mapa, chão e plantas · `story.js` capítulos e mapas · `joao3d.js`, `familia3d.js`, `monstros3d.js` modelos · `coisas3d.js` efeitos e objetos · `ui.js` telas e HUD · `audio.js` sons e música.

**Textos:** toda frase do jogo fica em `js/textos/pt.js`; o código só usa a chave (`TX.floresta.nar01`). Nunca escreva frase direto no código (só o modo treino é exceção). Para uma língua nova, copie `pt.js`, traduza e ligue em `js/textos.js`; o que faltar aparece em português. Confira com `node ferramentas/testes/textos_ok.mjs .`. O número da versão é `VERSAO`, em `js/ui.js`.

**Capa do menu:** `js/capa.js` anima a pintura `img/capa.webp` com as peças de `img/capa_pecas.webp`. Trocou a pintura, refaça as peças com `ferramentas/capa` e acerte as posições no `capa.js`.

**Letras:** Grenze (900) só para nomes de lugares (`lugar()` em `ui.js`); Fredoka no resto.

O piso pintado (`piso` no shader `CHAO`) e `World.piso` fazem a mesma conta: mudou um, mude o outro.

## Gosto do usuário

Efeitos pequenos e com poucas partículas; sons curtos, nada agudo nem repentino; cores limpas com contorno preto; câmera a 45° e distância 31; HUD mínima.

## Site Steamboat Games

A demo fica em https://steamboatgames.nhojsilva.workers.dev/ (pasta `johnny/`). O site é montado no computador do usuário (`Desktop\Jogos\SteamboatStudio\HealerHero-cloud\deploy.ps1`), que baixa deste repositório o commit fixado em `$jwVer`. Para atualizar a demo: rode `python3 ferramentas/faz_jogar.py` (gera `jogar.html`, sem treino nem robô), faça o commit, troque o `$jwVer` e publique, sempre com o pedido do usuário.
