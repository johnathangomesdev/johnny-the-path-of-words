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

O piso pintado (`piso` no shader `CHAO`) e `World.piso` fazem a mesma conta: mudou um, mude o outro.

## Gosto do usuário

Efeitos pequenos e com poucas partículas; sons curtos, nada agudo nem repentino; cores limpas com contorno preto; câmera a 45° e distância 31; HUD mínima.
