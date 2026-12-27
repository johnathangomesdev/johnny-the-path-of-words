# Johnny: The Path of Words

Jogo de ação e aventura em 3D visto de cima, em português. João Carlos, um menino que não fala, atravessa floresta, rio e castelo com uma espada gigante, um pato de chapéu e cartas de comunicação que viram poderes.

Feito em HTML, CSS e JavaScript com Three.js, sem etapa de compilação.

## Jogar no computador

O jogo usa módulos e precisa de um servidor local (abrir o `index.html` direto não funciona):

```bash
python3 ferramentas/servidor.py
```

Depois abra http://localhost:8134.

## Pastas

| Pasta | O que tem |
|---|---|
| `index.html`, `style.css`, `js/`, `som/`, `fonts/` | O jogo |
| `ferramentas/som/` | Scripts que cortam, tratam e medem os sons |
| `ferramentas/testes/` | Testes automáticos no navegador (Playwright) |
| `fontes/som/` | Sons e músicas originais, antes do tratamento |
| `licencas/` | Licenças do Three.js e das fontes |

## Versões

Cada versão guardada é um commit (`v0.1`, `v0.2`…). A lista, com link para cada uma, está em [VERSOES.md](VERSOES.md).
A `v0.3` é a do jogo principal; da `v0.4` em diante são versões de desenvolvimento, com o modo treino.
