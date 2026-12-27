// Todos os textos do jogo, em português. Nenhum outro arquivo do jogo tem frase escrita
// (só o modo treino, que é de desenvolvimento, ficou de fora).
//
// Para traduzir:
//   1. copie este arquivo com o código da língua no nome (en.js, es.js...);
//   2. mude só o que está entre aspas, à direita; os nomes à esquerda ficam iguais;
//   3. ligue a língua nova em ../textos.js (há um exemplo lá).
// O que não estiver traduzido aparece em português, então dá para traduzir aos poucos.
//
// Cuidados:
//   {n}, {nome}, {itens}...  o jogo troca pelo valor na hora: não traduza, mas pode mudar de lugar na frase;
//   <kbd>E</kbd>  desenha uma tecla;  <b>...</b>  destaca;  <br>  pula linha;
//   nomes com "_toque" são a mesma frase para quem joga no celular.
export default {
  lingua: 'pt-BR',

  // menu inicial e tela de opções
  menu: {
    continuar: 'Continuar',
    novo: 'Novo jogo',
    capitulos: 'Capítulos',
    como: 'Como jogar',
    opcoes: 'Opções',
    cartas: 'Cartas',
    voltar: 'Voltar',
    inicial: 'Menu inicial',
    capitulos_nota: 'Todos abertos para você avaliar.',
    detalhes: 'Detalhes {n}/9',
    carregando: 'Carregando…',
    abrindo: 'Abrindo a floresta…',
    versao: 'Versão {n}',
    versao_dev: ' · desenvolvimento',
    versao_teste: ' para aprovação',
    treino: 'Modo treino',
    sem_webgl: 'Este jogo precisa de WebGL 2. Tente em outro navegador ou ligue a aceleração gráfica.',
  },

  opcoes: {
    volumes: { geral: 'Volume geral', musica: 'Música', efeitos: 'Efeitos' },
    suave: 'Modo suave (menos brilho e tremor)',
    qualidade: 'Qualidade',
    qualidades: { auto: 'Automática', alta: 'Alta', baixa: 'Baixa' },
  },

  // tela Como jogar: tecla e o que ela faz
  como: {
    teclas: [
      ['WASD', 'Andar em 8 direções'],
      ['J ou clique', 'Atacar. São três golpes; o último cai de cima. A espada pesa: role para largar o esforço'],
      ['Espaço', 'Pular. Pule as ondas de som'],
      ['Espaço + J', 'Mergulho com impacto no chão'],
      ['Shift', 'Rolar: esquiva curta, passa por frestas. A tecla C também rola'],
      ['F', 'Trocar entre a espada e o arco, depois do capítulo 2. A flecha pinta de escuro quem brilha, e a luz dele passa a agitar bem menos'],
      ['E', 'Subir escada, pegar, falar'],
      ['1 a 4', 'Usar as cartas'],
      ['Esc', 'Abrir ou fechar as opções'],
    ],
    texto: 'O contorno de João mostra como ele está. Quanto mais <b>vermelho</b>, maior a <b>euforia</b>. Ela sobe quando João fica parado, leva golpe de som ou de luz, ou fica no meio da multidão. Andar, rolar e pular descarregam, e lugar alto ajuda. Com a euforia em zero, continue se movendo: o contorno vai ficando <b>azul</b> até entrar em <b>Flow</b>: mais velocidade por alguns segundos. Se o vermelho chegar ao limite, o corpo de João desliga por um instante. O elmo do Rei Goblin segura o som.',
  },

  // nomes dos lugares, com a letra do título
  lugares: {
    floresta: 'Floresta do Eco',
    rio: 'Rio dos Clarões',
    castelo: 'Castelo da Maré de Sombras',
  },
  capitulos: {
    floresta: 'Capítulo 1',
    rio: 'Capítulo 2',
    castelo: 'Capítulo 3',
  },

  // quem fala, e o nome dos chefes na barra de vida
  nomes: {
    pato: 'Pato',
    joao: 'João Carlos',
    mae: 'Mãe',
    pai: 'Pai',
    irma: 'Irmã',
    rei: 'Rei Goblin do Eco',
    mago: 'Mago Sombrio',
    mestre: 'Mestre da Maré',
    borboleta: 'Borboleta azul',
    colosso: 'Colosso dos Clarões',
  },

  // cartas: a palavra e o que ela faz
  cartas: {
    eu: ['EU', 'Mais coragem: João ganha um coração.'],
    olhar: ['OLHAR', 'Ver o que ninguém vê: mostra segredos e o ponto fraco dos inimigos.'],
    ir: ['IR', 'João pode rolar de novo mais depressa.'],
    luz: ['LUZ', 'Um clarão macio afasta e atordoa quem está perto.'],
    calma: ['CALMA', 'Respirar fundo: zera a euforia e apaga ondas de som.'],
    ajuda: ['AJUDA', 'Chama o pato, que voa em cima dos inimigos.'],
    onde: ['ONDE', 'Mostra os segredos no mapa.'],
    mae: ['MÃE', 'Uma pessoa que ele procura.'],
    pai: ['PAI', 'Uma pessoa que ele procura.'],
    irma: ['IRMÃ', 'Uma pessoa que ele procura.'],
    estou: ['ESTOU', 'Dizer como ele está.'],
    aqui: ['AQUI', 'Mostrar onde ele está.'],
  },
  // telas das cartas e a frase final
  cartas_tela: {
    titulo: 'Cartas do João',
    nova: 'Carta de comunicação',
    tecla: 'Tecla <kbd>{n}</kbd> ou toque na carta',
    responde: 'João responde com uma carta',
    frase: 'Chame as três pessoas e diga onde João está. Escolha 5 cartas.',
    espaco: 'Espaço {n}',
    quase: 'Quase. Depois dos três nomes vêm ESTOU e AQUI.',
    ajuda: 'O pato aponta com a asa: primeiro MÃE, PAI e IRMÃ. Depois, ESTOU e AQUI.',
    carrega: 'O pato carrega: {itens}.',
    carrega_nada: 'O pato ainda não carrega nada.',
  },
  // o que o pato carrega
  itens: {
    elmo: 'elmo do rei goblin',
    arco: 'arco das flechas escuras',
    laco: 'laço da irmã',
  },

  // na tela durante o jogo (de "carta" em diante, só para leitores de tela)
  hud: {
    golpe: 'golpe',
    golpes: 'golpes',
    respira: 'respira…',
    subir: 'Subir',
    descer: 'Descer',
    norte: 'N',
    sul: 'S',
    leste: 'L',
    oeste: 'O',
    carta: 'Carta {nome}',
    vida: 'Vida: {tem} de {max} corações',
    atacar: 'Atacar',
    pular: 'Pular',
    rolar: 'Rolar',
    trocar: 'Arco',
    usar: 'Usar',
  },
  // gritos do combo, do mais fraco ao mais forte
  combo: ['BOA!', 'MUITO BOM!', 'CORAGEM!', 'IMPARÁVEL!'],
  // avisos que valem em qualquer capítulo
  avisos: {
    segredo: 'Detalhe que só o João viu · {n} de 9',
    segredo_coracao: ' · mais um coração!',
    travou: 'Foi estímulo demais e o corpo desligou por um instante. Ande, role e pule para descarregar a <b>euforia</b> antes que ela encha.',
    flow: '<b>Flow!</b> Corpo e mundo no mesmo ritmo: João anda e ataca mais rápido por alguns segundos. Um golpe de som ou luz corta na hora.',
    desmaio: 'João respira fundo.<br>A borboleta o leva de volta a um lugar tranquilo.',
    pintado: '<b>Pintado de escuro!</b> A luz dele agora agita João muito menos.',
  },

  // A história, um bloco por capítulo; a chegada vem primeiro.
  // nar = narrador; pato, mago, rei, mae, pai, irma, joao = quem fala; dica = ajuda na tela;
  // objetivo = o que fazer agora; aviso = letreiro grande, com _sub embaixo; segredo = detalhe achado; acao = botão.
  // ----- capítulo 1
  floresta: {
    nar01: 'A tarde estava luminosa. João Carlos saiu com a mãe, o pai e a irmã para um passeio perto da floresta.',
    nar02: 'João tem dez anos. Para ele o mundo é intenso: texturas que gritam, sons que chegam sem avisar. E ele enxerga detalhes que ninguém mais nota.',
    nar03: 'Entre as folhas verdes, uma borboleta azul pousou quase ao alcance da mão dele, brilhando como um pequeno farol calmo.',
    objetivo01: 'Siga a borboleta azul',
    dica01: 'Ande com <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ou as setas',
    dica01_toque: 'Arraste o dedo do lado esquerdo para andar',
    segredo01: 'Pena com sete riscos',
    segredo02: 'Musgo em forma de estrela',
    segredo03: 'Pedra que parece uma lua',
    dica02: 'Se um goblin subir no morro, suba também: há uma escada de cipó ao norte.',
    pato01: 'OLHAR! Você já fazia isso desde o começo. Use a carta <kbd>1</kbd> quando quiser ver o que ninguém vê.',
    pato01_toque: 'OLHAR! Você já fazia isso desde o começo. Use a carta na tela quando quiser ver o que ninguém vê.',
    objetivo02: 'Siga para o território dos goblins',
    objetivo03: 'Enfrente o Rei Goblin do Eco',
    dica03: 'Atrás do portão o chão treme. O chefe está perto.',
    aviso01: 'Elmo do rei goblin',
    aviso01_sub: 'O barulho agita muito menos',
    pato02: 'Parece um elmo de aviador! Ele cobre bem os ouvidos. Agora o som não dói como antes.',
    nar04: 'O eco ensurdecedor perdeu a força, e a saída se abriu. João ouviu, pela primeira vez no dia, só o vento.',
    objetivo04: 'Saia da floresta',
    rei01: 'QUEM! QUEM! QUEM VEM AÍ! AÍ! AÍ!',
    pato03: 'As ondas correm pelo chão: pule por cima ou role na hora certa. Golpe de som sobe a sua euforia e deixa o seu contorno vermelho: ande e pule para descarregar. Quando ele parar para respirar, ataque!',
    nar05: 'A trilha estreitou. O ar vibrava com um zumbido constante, e os ruídos ricocheteavam pelas pedras.',
    pato04: 'Aqui é o território deles. O zumbido atordoa quem fica parado. Não pare: o movimento segura a euforia.',
    dica04: 'Um tronco caído! Pule com <kbd>Espaço</kbd>',
    dica04_toque: 'Um tronco caído! Toque em pular',
    nar06: 'Enquanto João seguia a borboleta, alguém aproveitou a distração.',
    mago01: 'O menino só tem olhos para a borboleta. Perfeito. Vocês três vêm comigo.',
    nar07: 'João finalmente olhou para trás.',
    nar08: 'O choque foi grande demais. O corpo travou. A escuridão fechou em volta. Os sons abafaram, até sumirem.',
    nar09: 'Sem pressa, alguém chegou perto. Um pato amarelo, de chapéu comum.',
    pato05: 'Quá. Estou aqui. Não precisa fazer nada. Só respira. Eu espero.',
    pato06: 'Isso. A luz voltou. Como você se chama?',
    nar10: 'João não fala e não escreve. A pergunta ficou no ar.',
    pato07: 'Tudo bem. Eu vi quem levou a sua família, e vou com você. Pode deixar que eu carrego as suas coisas.',
    pato08: 'E se ficar tudo escuro de novo, eu puxo você de volta. Olhe, a borboleta quer mostrar o caminho!',
    pato09: 'Quá! Um menino por aqui? Eu cuido desta trilha. Como você se chama?',
    nar11: 'João olhou para o chapéu, para o bico, para as folhas. Ele não fala e não escreve. A pergunta ficou no ar.',
    pato10: 'Tudo bem. Não precisa dizer nada. Dá para ver que você está com medo.',
    pato11: 'Eu vou junto. Ninguém deve ficar sozinho aqui. Olhe, a borboleta voltou!',
    nar12: 'No início, o caminho trouxe algum alívio. Mas logo os barulhos da mata passaram a doer nos ouvidos dele, como golpes.',
    pato12: 'Goblins do eco! Eles gritam até machucar. Corre para a clareira!',
    objetivo05: 'Corra até a clareira',
    nar13: 'Cercado, João viu a borboleta pousar numa pedra. Nela dormia uma espada enorme, coberta de sujeira e esquecida.',
    pato13: 'Pega a espada, menino! Pega e se defende!',
    objetivo06: 'Pegue a espada',
    acao01: 'Pegar a espada',
    nar14: 'Ao toque de João, a crosta de sujeira despertou e caiu. Era a espada da coragem. Mesmo pequeno, ele a segurou firme.',
    aviso02: 'Espada da coragem',
    aviso02_sub: 'Ataque com J ou clique. A espada pesa: três golpes, e o último cai de cima.',
    aviso02_sub_toque: 'Toque na espada para atacar',
    pato14: 'EU. É você, João Carlos! Está escrito aqui na carta. Que nome bonito.',
    pato15: 'Tem um riacho à frente: pule com <kbd>Espaço</kbd>. E role com <kbd>Shift</kbd> para atravessar o som.',
    pato15_toque: 'Tem um riacho à frente: pule. E role para atravessar o som.',
    objetivo07: 'Atravesse o riacho e as pedras do eco',
    dica05: 'As pedras gritam sem parar. Pule a onda ou role (<kbd>Shift</kbd>). Golpe de som sobe a euforia; andar e pular descarregam.',
    dica05_toque: 'As pedras gritam sem parar. Pule a onda ou role. Golpe de som sobe a euforia; andar e pular descarregam.',
    dica06: 'Escada de madeira: ande para cima ou aperte <kbd>E</kbd>.',
    dica06_toque: 'Escada de madeira: ande para cima.',
    aviso03: 'Lugar alto',
    aviso03_sub: 'Aqui o ar é mais fresco e a euforia baixa depressa',
    objetivo08: 'Desça e siga a borboleta',
  },

  // ----- capítulo 2
  rio: {
    nar01: 'A borboleta os levou até um rio de águas espelhadas. O sol batia com força dobrada.',
    pato01: 'Cuidado com os Clarões, os besouros vagalumes. A luz deles cega e machuca. Quando aparecer uma linha no chão, saia da frente!',
    objetivo01: 'Atravesse a ponte',
    segredo01: 'Pedrinha com um olho',
    segredo02: 'Flor que fecha quando venta',
    segredo03: 'Asa de vidro',
    pato02: 'Subir também é uma forma de abrigo. Lá em cima dá para pensar com calma. E há atalhos!',
    objetivo02: 'Atravesse o segundo rio, por cima ou por baixo',
    pato03: 'LUZ! Essa é macia, não machuca. Agora é subir: o ar é melhor no alto do penhasco.',
    objetivo03: 'Suba o penhasco',
    objetivo04: 'Salte o vão até o topo',
    nar02: 'No topo, um colosso luminoso varria a pedra com seus clarões.',
    pato04: 'Fique atrás das rochas quando ele varrer! Pule os pulsos. Quando a luz dele apagar, é a sua vez.',
    aviso01: 'Arco das flechas escuras',
    aviso01_sub: 'Pinta de escuro quem brilha',
    nar03: 'O brilho agressivo se apagou. No chão ficou um arco, com flechas que pintam de escuro.',
    pato05: 'Pinte quem brilha e a luz dele quase não vai doer! Ataque para atirar. <kbd>F</kbd> troca entre o arco e a espada.',
    pato05_toque: 'Pinte quem brilha e a luz dele quase não vai doer! Ataque para atirar. O botão ao lado troca entre o arco e a espada.',
    objetivo05: 'Veja o que está preso no galho',
    nar04: 'Preso a um galho, balançava um laço rosa. O laço da irmã.',
    nar05: 'Deu um nó na garganta. Mas também veio uma certeza: eles estavam no rumo certo.',
    pergunta01: '“O que você quer fazer agora?”, pergunta o pato.',
    pato06: 'IR! Então vamos. Eu entendi você direitinho.',
    pato07: 'CALMA. Claro. A gente respira um pouco e depois segue.',
    pato08: 'OLHAR. Pode olhar o laço o tempo que quiser. Eu espero.',
    objetivo06: 'Desça até o castelo',
  },

  // ----- capítulo 3
  castelo: {
    nar01: 'A floresta se abriu para uma fortaleza sombria, de corredores estreitos, escadarias altas e salões abafados. Ali vivia o mago que levou a família de João.',
    pato01: 'Ele conjura todo tipo de criatura: som, luz e muita gente apertada. Você tem o elmo, o arco e a espada. Se fecharem o cerco, saia rolando ou abra espaço com um corte largo. Estou logo atrás de você.',
    objetivo01: 'Entre no castelo',
    segredo01: 'Vidro que guarda um arco-íris',
    segredo02: 'Chave sem porta',
    segredo03: 'Sombra em forma de coração',
    objetivo02: 'Avance para o salão',
    pato02: 'AJUDA! Mostre essa carta e eu vou voando. Pedir ajuda também é coragem.',
    objetivo03: 'Suba para a ala dos conjuradores',
    dica01: 'Multidão faz a euforia disparar. Abra espaço com a espada, saia rolando ou suba nos parapeitos.',
    nar02: 'João segurou a carta por um tempo. ONDE. Era essa a palavra que faltava desde a clareira.',
    objetivo04: 'Encontre o coração do castelo',
    objetivo05: 'Suba a escada até a galeria',
    nar03: 'No fundo da sala, João encontrou a mãe, o pai e a irmã. Imóveis, congelados.',
    mago01: 'O menino da borboleta. Chegou até aqui, mas chegou tarde. Eles não podem mais ouvir ninguém.',
    pato03: 'Ele some e aparece em outro lugar. Quando abrir os braços, é a hora de atacar. Estou com você!',
    nar04: 'O mago caiu, mas o feitiço não cedeu. A mãe, o pai e a irmã continuaram imóveis, e João ainda não conseguia falar com eles.',
    pato04: 'Eles travaram, igual acontece com você. Dá para voltar, João. Eu já vi você voltar.',
    nar05: 'A borboleta azul apontou para a passagem além do altar.',
    objetivo06: 'Siga a borboleta além do altar',
    pato05: 'É o Mestre! É ele que segura o feitiço.',
    pato06: 'Ele junta som, luz e multidão. Elmo para o som, arco para a luz, espada para abrir espaço. Quando ele sumir, olhe a sombra no chão: é ali que ele volta. E não pare de se mexer. Se escurecer, eu puxo você.',
    nar06: 'O Mestre caiu. No ar, as últimas cartas finalmente se libertaram.',
    pato07: 'Agora você tem as palavras. A sua família está esperando. Vamos voltar até eles!',
    objetivo07: 'Volte até a sua família',
    nar07: 'João parou diante da mãe, do pai e da irmã. Levantou o olhar e reuniu as cartas.',
    joao01: '<b>Mãe, pai, irmã: estou aqui.</b>',
    nar08: 'A frase iluminou a sala, e o feitiço se estilhaçou.',
    irma01: 'João? É o João!',
    mae01: 'Meu amor! A gente está aqui com você!',
    pai01: 'A gente ouviu você, filho. Ouviu cada palavra.',
    irma02: 'Você achou o meu laço!',
    nar09: 'O pato tirou o chapéu num gesto silencioso de respeito. Sorriu e assentiu.',
    nar10: 'Dali em diante, mesmo que as palavras ainda pedissem tempo, João já tinha uma ponte para se fazer ouvir.',
  },

  fim: {
    titulo: 'Fim',
    frase: 'Mesmo que as palavras ainda peçam tempo, João já tem uma ponte para se fazer ouvir.',
    detalhes: 'detalhes que só ele viu',
    cartas: 'cartas de comunicação',
    golpes: 'golpes neste capítulo',
  },

  // Palavras que mudam os olhos do Mestre enquanto alguém fala (separadas por |) e a cara que ele faz.
  // Na tradução, ponha as palavras da língua nova; as caras à direita ficam iguais.
  mestre_ouve: [
    ['mestre', 'desconfiado'],
    ['feitiço|escurec|puxo|congel|imóve|sozinh|medo|silêncio|volta', 'riso'],
    ['\\bsom\\b|barulho', 'aperta'],
    ['\\bluz\\b|clarão', 'surpreso'],
    ['multidão', 'riso'],
    ['sumir|sombra', 'fechado'],
    ['elmo|arco|espada|borboleta|família|palavra|cartas?', 'bravo'],
    ['atac|derrot|venc|acab|cair|caiu|não pare', 'furia'],
  ],
  mestre_fala: [
    ['!', 'furia'],
    ['\\?', 'desconfiado'],
    ['\\.\\.\\.|…', 'cansado'],
    ['ha ha|família|silêncio|meu|minha', 'riso'],
    ['nunca|não|basta', 'bravo'],
  ],
};
