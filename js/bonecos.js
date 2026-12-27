// Família e goblin em peças separadas, no padrão do João: 5 desenhos, os 3 da esquerda espelhados, mãos quadradas sem braço, arma à parte.
export const PAL = { '0': '#24122a', b: '#d98a62', c: '#f3bd92', d: '#ffe6cc', W: '#ffffff', '1': '#4a2420', '2': '#7a4028', '3': '#b06a3a', '4': '#2c1a26', '5': '#46302f', '6': '#6e4a3c', '7': '#7a3420', '8': '#b05428', '9': '#e08a42',
  f: '#17804a', g: '#2fc25b', h: '#a4f58c', n: '#d9921c', o: '#f9cb2e', p: '#fff08a', r: '#6b1430', s: '#a5262c', t: '#d83a3a', u: '#ff7a5a', w: '#16295c', x: '#1f4f94', y: '#3f82cc', z: '#8fd0f6', A: '#2c6630', B: '#4f9a3a', C: '#93cc50', D: '#d9826a', k: '#4a2a7a', l: '#7a4fc0', m: '#b08af0' };
const pe = (a, b, c, n) => ['.000.', ...Array(n).fill('0' + a + '0'), '0' + b + '0', '.000.'], bota = (a, b) => ['.000.', '0' + a + '0', '0' + b + '0', '.000.'];
const inv = o => ({ S: o, SE: o, E: o, NE: o, N: o });
// pernas: [perto e longe] por direção (x), y comum
const pernas = (y, claro, escuro) => ({ pe: { S: [12, y, escuro], SE: [12, y, escuro], E: [11, y, escuro], NE: [7, y, claro], N: [7, y, claro] }, pd: { S: [7, y, claro], SE: [7, y, claro], E: [9, y, claro], NE: [12, y, escuro], N: [12, y, escuro] } });
export const G = {
  mae: { nome: 'Mãe', maoY: 7, maoX: 6, sway: { cab: 10, tro: 5 }, PECA: {
    cab: {
      S: [5, 1, ['....000000....', '..0022222200..', '.023332222110.', '02333221222110', '02322cdd221110', '0232cdddd21110', '022cd0dd0dc110', '022cd0dd0dc110', '022cddddddc110', '0221cdddd11110', '02210000001110', '.0210....0110.', '..00......00..']],
      SE: [5, 1, ['....000000....', '..0022222200..', '.023333222210.', '02333222222110', '023222222dd210', '0232222cddd210', '02222cd0dd0c10', '02222cd0dd0c10', '02221cdddddc0.', '02221ccdddc0..', '0221100000000.', '022110........', '.0110.........', '..00..........']],
      E: [5, 1, ['....00000....', '..002222200..', '.02333222210.', '0233322222210', '0233222222dc0', '0232222cdddd0', '02322221dd0d0', '02222221dd0d0', '02222211dddd0', '02222111ddc0.', '022211000000.', '022110.......', '.02110.......', '..000........']],
      NE: [5, 1, ['....000000...', '..002222220..', '.02333222220.', '0233322222210', '0233222222210', '0232222222210', '0222222222210', '02222222221d0', '02222222211d0', '0222222211100', '022222211110.', '022212111110.', '.0221111110..', '..00000000...']],
      N: [5, 1, ['....000000....', '..0022222200..', '.023332222220.', '02333222222210', '02332222222210', '02322222222210', '02222222222210', '02222222222110', '02222222221110', '02222122211110', '02221122111110', '.022111221110.', '..0221111110..', '...00000000...']] },
    tro: {
      S: [6, 11, ['...000000...', '..0zyddyx0..', '.0zyyyyyyx0.', '.0yyyyyyyx0.', '.0pooppoon0.', '.0zyyyyyxx0.', '0zyyyyyyxxx0', '0yyyyyyyxxw0', '.0000000000.']],
      SE: [6, 11, ['...000000...', '..0zyyddx0..', '.0zyyyyyyx0.', '.0yyyyyyyx0.', '.0ppooppon0.', '.0zyyyyyxx0.', '0zyyyyyyxxx0', '0yyyyyyyxxw0', '.0000000000.']],
      E: [7, 11, ['..000000..', '..0zyydd0.', '.0zyyyyx0.', '.0yyyyyx0.', '.0ppooon0.', '.0zyyyyx0.', '0zyyyyyxx0', '0yyyyyyxw0', '.00000000.']],
      NE: [6, 11, ['...000000...', '..0yyyyyx0..', '.0zyyyyyxx0.', '.0yyyyyyxx0.', '.0pooooonn0.', '.0zyyyyyxx0.', '0zyyyyyyxxx0', '0yyyyyyyxxw0', '.0000000000.']],
      N: [6, 11, ['...000000...', '..0yyyyyx0..', '.0zyyyyyxx0.', '.0yyyyyyxx0.', '.0pootsonn0.', '.0zyytsyxx0.', '0zyyyyyyxxx0', '0yyyyyyyxxw0', '.0000000000.']] },
    ...pernas(19, bota('uut', 'tts'), bota('tts', 'tss')) } },
  pai: { nome: 'Pai', maoY: 7, maoX: 6, PECA: {
    cab: {
      S: [5, 0, ['....000000....', '..0055555500..', '.056665555440.', '05666555554440', '0555cddddc5440', '054cddddddc440', '0d4cd0dd0dc4d0', '0c4cd0dd0dc4c0', '.045c5555c440.', '.05555dd55440.', '..0555555440..', '...00555400...', '.....0000.....']],
      SE: [5, 0, ['....000000....', '..0055555500..', '.056665555550.', '05666555555540', '05665555555540', '055555cddddd0.', '055d54d0dd0d0.', '054c44d0dd0d0.', '.0555cddddddc0', '.055555555550.', '..055555dd550.', '...0055555500.', '.....000000...']],
      E: [5, 0, ['....00000....', '..005555500..', '.05666555550.', '0566655555540', '056655555ddc0', '05555555dddd0', '0555dc5ddd0d0', '0554dc4ddd0d0', '.0554455dddd0', '..04555555550', '..0455555dd50', '...005555550.', '.....000000..']],
      NE: [5, 0, ['....000000...', '..005555550..', '.05666555550.', '0566655555540', '0565555555540', '0555555555540', '0555555dc5540', '0555555bc5540', '0455555445550', '.045555445550', '..04444445540', '...0cccb0000.', '....00000....']],
      N: [5, 0, ['....000000....', '..0055555500..', '.056665555550.', '05666555555540', '05655555555540', '05555555555540', '05555555555440', '0d5555555544d0', '0c4555555444c0', '.045555544440.', '..0444444440..', '...00cccb00...', '.....0000.....']] },
    tro: {
      S: [6, 11, ['...000000...', '..0hggggf0..', '.0hgtggsff0.', '.0hgtggsff0.', '.0ggtggsff0.', '.02221oo110.', '..00000000..']],
      SE: [6, 11, ['...000000...', '..0hggggf0..', '.0hggtggsf0.', '.0hggtggsf0.', '.0gggtggsf0.', '.032222oo10.', '..00000000..']],
      E: [7, 11, ['..000000..', '..0hgggf0.', '.0hgtsgf0.', '.0hgtsgf0.', '.0ggtsgf0.', '.03222oo0.', '..000000..']],
      NE: [6, 11, ['...000000...', '..0hggggf0..', '.0hgtgsgff0.', '.0hggtsgff0.', '.0gggtsfff0.', '.0322221110.', '..00000000..']],
      N: [6, 11, ['...000000...', '..0hggggf0..', '.0hgtggsff0.', '.0hggtsgff0.', '.0gggtsfff0.', '.0322221110.', '..00000000..']] },
    ...pernas(16, pe('zyy', '322', '', 4), pe('xxw', '211', '', 4)) } },
  irma: { nome: 'Irmã', maoY: 4, maoX: 5, sway: { cab: 10, tro: 3 }, laco: [['.00.00.', '0ut0ut0', '0uttts0', '0ts0ss0', '.00.00.'], { S: [12, 5], SE: [10, 4], E: [6, 4], NE: [6, 4], N: [6, 4] }], PECA: {
    cab: {
      S: [5, 6, ['....000000....', '..0088888800..', '.089998888770.', '08999888888770', '08988dd88d8770', '0888dddddd8770', '088cd0dd0dc770', '088cd0dd0dc770', '088cddddddc770', '08870dddd08770', '0870.0000.0770', '.00........00.']],
      SE: [5, 6, ['....000000....', '..0088888800..', '.089999888870.', '08999888888870', '089888888d8870', '0898888d8dd870', '08888cd0dd0c70', '08888cd0dd0c70', '08887cdddddc0.', '0887000dddd0..', '08770..0000...', '.000..........']],
      E: [5, 6, ['....00000....', '..008888800..', '.08999888870.', '0899988888870', '0899888888d80', '08988888ddd80', '08988887dd0d0', '08888887dd0d0', '08888877dddd0', '088877000dd0.', '08770...000..', '.000.........']],
      NE: [5, 6, ['....000000...', '..008888880..', '.08999888880.', '0899988888870', '0899888888870', '0898888888870', '0888888888870', '08888888887d0', '08888888877d0', '.08878777700.', '..000000000..']],
      N: [5, 6, ['....000000....', '..0088888800..', '.089998888880.', '08999888888870', '08998888888870', '08988888888870', '08888888888870', '08888788888770', '08887788877770', '.088777887770.', '..0000000000..']] },
    tro: {
      S: [7, 14, ['..000000..', '.0ppooon0.', '.0toooos0.', '0ppoooonn0', '0pooooonn0', '.00000000.']], SE: [7, 14, ['..000000..', '.0ppooon0.', '.0ttooos0.', '0pppooonn0', '0pooooonn0', '.00000000.']],
      E: [7, 14, ['..000000.', '.0ppoon0.', '.0ttoss0.', '0ppooonn0', '0pooooon0', '.0000000.']], NE: [7, 14, ['..000000..', '.0poooon0.', '.0ttotss0.', '0ppoooonn0', '0pooooonn0', '.00000000.']], N: [7, 14, ['..000000..', '.0poooon0.', '.0ttttss0.', '0ppoooonn0', '0pooooonn0', '.00000000.']] },
    ...pernas(18, ['.000.', '0zyy0', '0hgg0', '0ggf0', '.000.'], ['.000.', '0xxw0', '0ggf0', '0gff0', '.000.']) } },
  gob: { nome: 'Goblin', maoY: 5, maoX: 6, mao: 'CB', arma: 1, PECA: {
    cab: {
      S: [6, 5, ['...000000...', '.00CCBBBB00.', '0CCCBBBBBBA0', '0CCBBBBBBAA0', '0CBAABBAABA0', '0BBp0BB0pBA0', '0BBp0BB0pBA0', '0BBBBAABBBA0', '0BB0W00W0BA0', '.0ABBBBBBA0.', '..00000000..']],
      SE: [6, 5, ['...000000...', '.00CCCBBB00.', '0CCCCBBBBBA0', '0CCCBBBBBBA0', '0CCBBBAABAA0', '0CBBBp0B0pA0', '0BBBBp0B0pA0', '0BBBBBBAABA0', '0BBB0W0000W0', '.0ABBBBBBA0.', '..00000000..']],
      E: [6, 5, ['...000000......', '.00CCCBBB00....', '0CCCCBBBBBA0...', '0CCCBBBBBBA0...', '0CCBBBBBAAB0...', '0CBBBBBBp0BA00.', '0BBBBBBBp0BBBA0', '0ABBBBBBBBBAA0.', '.0ABBBB0W00W0..', '..0ABBBBBBB0...', '...00000000....']],
      NE: [6, 5, ['...000000...', '.00CCCBBB00.', '0CCCBBBBBBA0', '0CCBBBBBBBA0', '0CBBBBBBBBA0', '0BBABBBBBAA0', '0BAABBBBBAA0', '0ABBBBAABAA0', '0AABBBBAAAA0', '.0AAAAAAAA0.', '..00000000..']],
      N: [6, 5, ['...000000...', '.00CCCBBB00.', '0CCCBBBBBBA0', '0CCBBBBBBBA0', '0CBBBBBBBBA0', '0BBABBBBBAA0', '0BAABBBBBAA0', '0ABBBBAABAA0', '0AABBBBAAAA0', '.0AAAAAAAA0.', '..00000000..']] },
    // orelhas: peça própria, para balançar atrasada
    oe: { S: [17, 8, ['...00', '.00C0', '0BDA0', 'BDA0.', '000..']], SE: [17, 8, ['...0.', '.00A0', '00DA0', '0AA0.', '.00..']], E: [4, 9, ['000....', '0CC000.', '.0CDDB0', '..0ADD0', '...000.']], NE: [17, 8, ['...00', '.00B0', '0BBA0', 'BBA0.', '000..']], N: [17, 8, ['...00', '.00B0', '0BBA0', 'BBA0.', '000..']] },
    od: { S: [2, 8, ['00...', '0C00.', '0CDB0', '.0CDB', '..000']], SE: [2, 8, ['00...', '0C00.', '0CDD0', '.0CDB', '..000']], NE: [2, 8, ['.0...', '0C00.', '0CB00', '.0BB0', '..00.']], N: [2, 8, ['00...', '0C00.', '0CBB0', '.0CBB', '..000']] },
    tro: { S: [7, 14, ['..000000..', '.0mlllkk0.', '.03322110.', '.032oo210.', '.02222110.', '..000000..']], SE: [7, 14, ['..000000..', '.0mmlllk0.', '.03332210.', '.0332oo10.', '.02222110.', '..000000..']], E: [7, 14, ['..000000..', '.0mlllkk0.', '.03332210.', '.03322o10.', '.02222110.', '..000000..']], NE: [7, 14, ['..000000..', '.0llllkk0.', '.03222110.', '.02222110.', '.02221110.', '..000000..']], N: [7, 14, ['..000000..', '.0llllkk0.', '.03222110.', '.02222110.', '.02221110.', '..000000..']] },
    ...pernas(19, bota('CBB', 'CBA'), bota('BBA', 'BAA')) } },
};
// ---------- monstros no mesmo padrão, com os desenhos do PixelLab como referência ----------
const larga = (a, b) => ['.0000.', '0' + a + '0', '0' + b + '0', '.0000.'];
G.corneteiro = { ...G.gob, nome: 'Corneteiro', longa: 1, gr: 10, PECA: { ...G.gob.PECA,
  cab: {
    S: [6, 3, ['....000000..', '..00mmllll0.', '.0mmlllllkk0', '0mmllllllkk0', '0mllllllkkk0', '0tssssssssr0', '0CB00BB00BA0', '0BBpoBBopBA0', '0BBp0BB0pBA0', '0CBBBAABBBA0', '0BBBB00BBBA0', '.0ABBBBBBA0.', '..00000000..']],
    SE: [6, 3, ['....000000..', '..00mmllll0.', '.0mmllllllk0', '0mmllllllkk0', '0mlllllllkk0', '0tssssssssr0', '0CBBB00B00A0', '0BBBBpoBopA0', '0BBBBp0B0pA0', '0CBBBBBBAAB0', '0BBBBBB00BA0', '.0ABBBBBBA0.', '..00000000..']],
    E: [6, 3, ['....00000......', '..00mmlll00....', '.0mmllllllk0...', '0mmllllllkk0...', '0mlllllllkk0...', '0tsssssssssr0..', '0CBBBBBB00A0...', '0BBBBBBBpoBA00.', '0BBBBBBBp0BBBA0', '0ABBBBBBBBBAA0.', '.0ABBBBBB00B0..', '..0ABBBBBBB0...', '...00000000....']],
    NE: [6, 3, ['....000000..', '..00mmllll0.', '.0mmllllllk0', '0mmllllllkk0', '0mlllllllkk0', '0mlllllllkk0', '0mllllllkkk0', '0lllllllkkk0', '0lllllkkkkk0', '0tssssssssr0', '0AABBBBAAAA0', '.0AAAAAAAA0.', '..00000000..']],
    N: [6, 3, ['....000000..', '..00mmllll0.', '.0mmllllllk0', '0mmllllllkk0', '0mlllllllkk0', '0mlllllllkk0', '0mllllllkkk0', '0lllllllkkk0', '0lllllkkkkk0', '0tssssssssr0', '0AABBBBAAAA0', '.0AAAAAAAA0.', '..00000000..']] },
  // ponta do gorro: balança atrasada
  pt: { S: [15, 1, ['.0000..', '0lllk0.', '0lkkkk0', '.00kss0', '...0sr0', '...000.']], SE: [0, 3, ['...000.', '..0mll0', '.0mlkk0', '0tsk00.', '0sr0...', '.00....']], E: [0, 3, ['...000.', '..0mll0', '.0mlkk0', '0tsk00.', '0sr0...', '.00....']], NE: [1, 3, ['...000.', '..0mll0', '.0mlkk0', '0tsk00.', '0sr0...', '.00....']], N: [1, 3, ['...000.', '..0mll0', '.0mlkk0', '0tsk00.', '0sr0...', '.00....']] },
  tro: { S: [7, 14, ['..000000..', '.0uuttts0.', '.0uutttss0', '.03222110.', '.02222110.', '..000000..'].map(l => l.slice(0, 10))], SE: [7, 14, ['..000000..', '.0uuttts0.', '.0uttttss0', '.03222110.', '.02222110.', '..000000..']], E: [7, 14, ['..000000..', '.0uuttts0.', '.0utttts0.', '.03222110.', '.02222110.', '..000000..']], NE: [7, 14, ['..000000..', '.0uttttsr0', '.0ttttssr0', '.03222110.', '.02222110.', '..000000..']], N: [7, 14, ['..000000..', '.0uttttsr0', '.0ttttssr0', '.03222110.', '.02222110.', '..000000..']] },
  ...pernas(19, bota('322', '221'), bota('221', '211')) },
  ord: { S: ['arma', 'orelhas', 'pernas', 'tronco', 'pt', 'cabeca', 'm0', 'm1'], SE: ['arma', 'm0', 'pt', 'orelhas', 'pernas', 'tronco', 'cabeca', 'm1'], E: ['m0', 'arma', 'pernas', 'pt', 'tronco', 'cabeca', 'orelhas', 'm1'], NE: ['m0', 'orelhas', 'pernas', 'tronco', 'cabeca', 'pt', 'arma', 'm1'], N: ['m0', 'orelhas', 'pernas', 'tronco', 'cabeca', 'pt', 'arma', 'm1'] } };
const capFrente = (f, n) => ['......00......', '.....0ml0.....', '....0mllk0....', '...0mllllk0...', '..0mllmllkk0..', '.0mllmllllkk0.', '0mllm0000llkk0', ...f, '.0mk0ABBBA0kk0'.slice(0, 13) + '.', '..000kkkk000..'];
const tamb = ['...000000...', '..0ppooon0..', '.0p111111n0.', '0p1uuttts1n0', '0o1uuuuts1n0', '0o1tuutss1n0', '0o1ttttss1n0', '0n1stssss1n0', '.0n111111n0.', '..0nnnnnn0..', '...000000...'], tambL = ['.0000000', '03uttup0', '02tttuo0', '02tttso0', '02ttsso0', '02ttsso0', '02tssso0', '01sssrn0', '.0000000'];
G.tambor = { nome: 'Tambor', maoY: 9, maoX: 9, mf: 6, mao: 'CB', baq: 1, gr: 11, PECA: {
  cab: {
    S: [5, -2, capFrente(['0ml00000000lk0', '0mlB00BB00Alk0', '0mlCpoBBopAlk0', '0mlCp0BB0pAkk0', '0mkBW0000WAkk0'])],
    SE: [5, -2, capFrente(['0mll00000000k0', '0mllBB00B00Ak0', '0mllCBpoBopAk0', '0mllCBp0B0pA00', '0mlkBBW0000W00'])],
    E: [6, -2, ['.....00.......', '....0ml0......', '...0mllk0.....', '..0mllllk0....', '.0mllmllkk0...', '0mllmllllkk0..', '0mllmll00000..', '0mlllll0B00A0.', '0mlllll0Cpo0..', '0mllllk0Cp0BA0', '0mlllkk0CBBAA0', '.0mllkk0B00W0.', '.0mlkkk0ABB0..', '..0000000000..']],
    NE: [5, -2, ['......00......', '.....0ml0.....', '....0mllk0....', '...0mllllk0...', '..0mllllkkk0..', '.0mllllllkkk0.', '0mllllllllkkk0', '0mlllllllkkkk0', '0mlllllllkkkk0', '0mllllllkkkkk0', '0mllllllkkkkk0', '.0mlllkkkkkk0.', '.0mlkkkkkkkk0.', '..0000000000..']],
    N: [5, -2, ['......00......', '.....0ml0.....', '....0mllk0....', '...0mllllk0...', '..0mllmlkkk0..', '.0mlllmllkkk0.', '0mllllmlllkkk0', '0mllllmllkkkk0', '0mlllllllkkkk0', '0mllllllkkkkk0', '0mllllllkkkkk0', '.0mlllkkkkkk0.', '.0mlkkkkkkkk0.', '..0000000000..']] },
  od: { S: [-2, 3, ['000.....', '0CCC00..', '.0CDDB00', '..0ADDBB', '...00000']], SE: [-1, 3, ['000.....', '0CCC00..', '.0CDDB00', '..0ADDBB', '...00000']], NE: [-2, 3, ['000.....', '0CCC00..', '.0CBBB00', '..0ABBBB', '...00000']], N: [-2, 3, ['000.....', '0CCC00..', '.0CBBB00', '..0ABBBB', '...00000']] },
  oe: { S: [18, 3, ['.....000', '..00BBA0', '00BDDA0.', 'BBDDA0..', '00000...']], SE: [18, 3, ['....000', '..00BA0', '00BDA0.', 'BBDA0..', '0000...']], E: [2, 3, ['0000....', '0CCCB00.', '.0CDDDB0', '..0ADDA0', '...0000.']], NE: [18, 3, ['....000', '..00BA0', '00BBA0.', 'BBBA0..', '0000...']], N: [18, 3, ['.....000', '..00BBA0', '00BBBA0.', 'BBBBA0..', '00000...']] },
  tro: { ...inv([4, 11, ['...0000000000...', '..0mllllllllk0..', '.0mlllllllllkk0.', '0mllllllllllkkk0', '0322222222221110', '0mllllllllllkkk0', '.0mlllllllllkkk0', '.0kllllllkkkkk0.', '..000000000000..']]), E: [6, 11, ['..00000000..', '.0mllllllk0.', '0mlllllllkk0', '0mlllllllkk0', '032222222110', '0mlllllllkk0', '0mllllllkkk0', '.0kllllkkk0.', '..00000000..']] },
  tam: { S: [6, 11, tamb], SE: [8, 11, tamb], E: [16, 12, tambL], NE: [16, 10, tambL] },
  pe: { S: [13, 19, larga('BBAA', 'BAAA')], SE: [13, 19, larga('BBAA', 'BAAA')], E: [12, 19, larga('BBAA', 'BAAA')], NE: [5, 19, larga('CBBB', 'BBBA')], N: [5, 19, larga('CBBB', 'BBBA')] }, pd: { S: [5, 19, larga('CBBB', 'BBBA')], SE: [6, 19, larga('CBBB', 'BBBA')], E: [8, 19, larga('CBBB', 'BBBA')], NE: [13, 19, larga('BBAA', 'BAAA')], N: [13, 19, larga('BBAA', 'BAAA')] } },
  ord: { S: ['orelhas', 'pernas', 'tronco', 'cabeca', 'tam', 'm0', 'm1'], SE: ['orelhas', 'pernas', 'tronco', 'm0', 'cabeca', 'tam', 'm1'], E: ['m0', 'pernas', 'tronco', 'tam', 'cabeca', 'orelhas', 'm1'], NE: ['m0', 'tam', 'orelhas', 'pernas', 'tronco', 'cabeca', 'm1'], N: ['m0', 'm1', 'orelhas', 'pernas', 'tronco', 'cabeca'] } };
const robe = (x, r) => [x, 12, r], manto = ['...00000000...', '..0mllllllk0..', '..0mlllllkk0..', '..0222oo2110..', '.0mlllkllkkk0.', '.0mllkllllkk0.', '0mlllkllllkkk0', '0kk00kkkk00kk0', '.00..0000..00.'];
G.conj = { nome: 'Conjurador', maoY: 7, maoX: 8, mao: '65', cajado: 1, sway: { tro: 6 }, PECA: {
  cab: {
    S: [5, 0, ['....000000....', '..00mmmlll00..', '.0mmlllllllk0.', '0mmllllllllkk0', '0mllkkkkkkllk0', '0mlk444444klk0', '0mk44444444kk0', '0mk4hh44hh4kk0', '0mk44h44h44kk0', '0mlk444444kkk0', '.0mlk4444kkk0.', '..0mllllkkk0..', '...00000000...']],
    SE: [5, 0, ['....000000....', '..00mmmlll00..', '.0mmlllllllk0.', '0mmllllllllkk0', '0mllllkkkkkkk0', '0mlllk444444k0', '0mllk44444444k'.slice(0, 13) + '0', '0mllk44hh4hh40', '0mllk444h44h40', '0mlllk444444k0', '.0mlllk4444k0.', '..0mlllkkkk0..', '...00000000...']],
    E: [6, 0, ['...000000...', '.00mmmlll0..', '0mmllllllk0.', '0mllllllllk0', '0mllllllkkk0', '0mlllllk4440', '0mllllk44440', '0mllllk44hh0', '0mllllk444h0', '0mlllllk4440', '.0mllllkk440', '..0mllllkk0.', '...0000000..']],
    NE: [5, 0, ['....000000....', '..00mmmlll00..', '.0mmlllllllk0.', '0mmllllllllkk0', '0mlllllllllkk0', '0mlllllllllkk0', '0mllllllllkkk0', '0mllllllllkkk0', '0lllllllllkkk0', '0llllllllkkkk0', '.0llllkkkkkk0.', '..0llkkkkkk0..', '...00000000...']],
    N: [5, 0, ['....000000....', '..00mmmlll00..', '.0mmlllllllk0.', '0mmllllllllkk0', '0mllllmllllkk0', '0mllllmllllkk0', '0mllllmlllkkk0', '0mllllllllkkk0', '0lllllllllkkk0', '0llllllllkkkk0', '.0llllkkkkkk0.', '..0llkkkkkk0..', '...00000000...']] },
  tro: { S: robe(5, manto), SE: robe(5, manto), E: robe(6, ['..0000000...', '.0mlllllk0..', '.0mllllkk0..', '.022222oo0..', '.0mllkllkk0.', '0mllkllllkk0', '0mllkllllkk0', '0kk00kk00kk0', '.00..00..00.']), NE: robe(5, manto.map(l => l.replace('0222oo2110', '0322222110'))), N: robe(5, manto.map(l => l.replace('0222oo2110', '0322222110'))) },
  ...pernas(19, bota('655', '554'), bota('554', '544')) } };
const som = ['.000000.', '0lk44440', '0k444440', '0k444440', '0k444440', '.000000.'];
G.sil = { nome: 'Silhueta', maoY: 7, maoX: 5, mao: 'k4', PECA: {
  cab: {
    S: [6, 2, ['....0..00...', '.00.l0.l00..', '..0lkklk4k0.', '.0lk444444k0', '0lk444444440', '0k4444444440', '0k4W4444W440', '0k4W4444W440', '0k4444444440', '.0k44444440.', '..00000000..']].map((v, i) => i === 2 ? v.map(l => l.replace(/^(.{4})l0\.l/, '$1l00l')) : v),
    SE: [6, 2, ['....0..00...', '.00.l00l00..', '..0lkklk4k0.', '.0lk444444k0', '0lk444444440', '0k4444444440', '0k444W444W40', '0k444W444W40', '0k4444444440', '.0k44444440.', '..00000000..']],
    E: [6, 2, ['...0..00....', '00.l00l00...', '.0lkklk4k0..', '0lk444444k0.', '0lk444444440', '0k4444444440', '0k444444W440', '0k444444W440', '0k4444444440', '.0k44444440.', '..00000000..']],
    NE: [6, 2, ['....0..00...', '.00.l00l00..', '..0lkklk4k0.', '.0lk444444k0', '0lk444444440', '0lk444444440', '0k4444444440', '0k4444444440', '0k4444444440', '.0k44444440.', '..00000000..']],
    N: [6, 2, ['...00..0....', '..00l00l.00.', '.0k4klkkl0..', '0lk4444444k0', '0lk444444440', '0lk444444440', '0k4444444440', '0k4444444440', '0k4444444440', '.0k44444440.', '..00000000..']] },
  tro: inv([8, 12, som]), ...pernas(17, ['.000.', '0lk40', '0k440', '0k440', '.000.'], ['.000.', '0k440', '0k440', '04440', '.000.']) } };
export const ROT = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'], BASE = { SW: 'SE', W: 'E', NW: 'NE' };
const F = { S: [0, 1], SE: [.7, .7], E: [1, 0], NE: [.7, -.7], N: [0, -1] }, R = v => Math.floor(v + .5), TAU = Math.PI * 2, RAD = Math.PI / 180;
// mãos: [longe, perto], em x a partir do centro; ordem de trás para a frente. A arma fica na mão de trás (S/SE/E) ou da frente (costas)
const M = { S: [[1, 0], [-1, 0]], SE: [[.9, -1], [-.8, 1]], E: [[.35, -1], [-.1, 1]], NE: [[-.9, -1], [.9, 1]], N: [[-1, 0], [1, 0]] };
const ORD = { S: ['arma', 'orelhas', 'pernas', 'tronco', 'cabeca', 'm0', 'm1'], SE: ['arma', 'm0', 'orelhas', 'pernas', 'tronco', 'cabeca', 'm1'], E: ['m0', 'arma', 'pernas', 'tronco', 'cabeca', 'orelhas', 'm1'], NE: ['m0', 'orelhas', 'pernas', 'tronco', 'cabeca', 'arma', 'm1'], N: ['m0', 'orelhas', 'pernas', 'tronco', 'cabeca', 'arma', 'm1'] };
const passo = (n, am, sobe) => Array.from({ length: n }, (_, i) => { const p = i / n * TAU, s = Math.sin(p), lf = q => Math.max(0, Math.cos(q)) * sobe; return { s, pe: am * s, pd: -am * s, le: lf(p), ld: lf(p + Math.PI), c: Math.cos(2 * p), m: s * am }; });
const andar = (am, up) => passo(8, am, up).map(k => ({ pe: k.pe, pd: k.pd, le: k.le, ld: k.ld, m: k.m, lat: k.s > .5 ? 1 : k.s < -.5 ? -1 : 0, z: k.c > .5 ? 1 : 0, cb: k.c < -.5 ? 1 : 0, sw: k.s > .5 ? -1 : k.s < -.5 ? 1 : 0, or: k.c > .5 ? 1 : 0 })), correr = (am, up, inc) => passo(8, am, up).map(k => ({ pe: k.pe, pd: k.pd, le: k.le, ld: k.ld, m: k.m * 1.3, mz: 1, inc, z: k.c > .5 ? 2 : k.c > -.5 ? 1 : 0, cb: k.c < -.5 ? 1 : 0, sw: -1, or: k.c > .5 ? 1 : -1 }));
const PAR = { ms: 170, q: [{}, { cb: 0, mz: 0 }, { cb: 1, mz: -1 }, { tr: 0, cb: 1, mz: -1, or: 1 }, { cb: 1, mz: -1, or: 1, pisca: 1 }, { cb: 0, mz: 0 }] };
const GENTE = { parado: { nome: 'Parado', ...PAR }, andar: { nome: 'Andar', ms: 100, q: andar(1.8, 1.5) }, correr: { nome: 'Correr', ms: 66, q: correr(2.8, 2.2, 1.8) },
  abracar: { nome: 'Abraçar', ms: 95, q: [{ tr: 1, cb: 2, mz: -2, pisca: 1 }, { tr: 0, z: 2, mz: 7, ma: 2, sw: 1 }, { z: 4, mz: 8, ma: 2, cb: -1, le: -1, ld: -1 }, { z: 2, mz: 6, ma: 2, sw: -1 }, { tr: 1, cb: 2, mz: 3, inc: 1, ma: 1 }, { inc: 2, cb: 1, mz: 0, ab: 1, pisca: 1 }, { inc: 2, cb: 2, tr: 1, mz: -1, ab: 1, pisca: 1 }, { inc: 2, cb: 1, mz: 0, ab: 1, pisca: 1 }] } };
const PAR0 = { nome: 'Parado', ...PAR };
// arma: [ângulo na tela a partir da frente ou null = no ombro, altura, encurta]
const GOB = { parado: { nome: 'Parado', ...PAR }, andar: { nome: 'Andar', ms: 100, q: andar(1.6, 1.6) }, correr: { nome: 'Correr', ms: 62, q: correr(2.6, 2.3, 2) },
  tocar: { nome: 'Tocar a corneta', ms: 95, q: [{ tr: 1, cb: 2, or: -1, inc: -1 }, { cb: 1, toca: 1, est: .9 }, { toca: 1, inc: -1, est: .95, or: 1 }, { toca: 1, inc: -2, cb: -1, or: 1, bufo: 1, est: .95 }, { toca: 1, inc: -2, cb: -1, or: 2, bufo: 1, lat: 1, est: .9, pisca: 1 }, { toca: 1, inc: -3, cb: -1, or: 2, bufo: 1, lat: -1, est: .85, pisca: 1 }, { toca: 1, inc: 3, tr: 1, cb: 2, or: -2, est: 1.15, pisca: 1 }, { toca: 1, inc: 2, tr: 1, cb: 1, or: 2, est: 1.05, pisca: 1, lat: 1 }, { toca: 1, inc: 2, tr: 0, cb: 1, or: -1, est: 1.12, pisca: 1, lat: -1 }, { cb: 1, tr: 1, or: 0 }] },
  dano: { nome: 'Levar golpe', ms: 70, q: [{ inc: -3, cb: 1, or: 2, grita: 1, pisca: 1, mz: 3 }, { inc: -4, z: 2, or: -2, grita: 1, pisca: 1, mz: 4, le: -1 }, { inc: -2, tr: 1, cb: 2, or: 1, pisca: 1 }, { inc: -1, cb: 1, or: 0 }] },
  cair: { nome: 'Cair', ms: 80, q: [{ inc: -3, cb: 1, or: 2, grita: 1, pisca: 1, mz: 3 }, { inc: -4, z: 4, or: -2, grita: 1, pisca: 1, mz: 5, le: -1, ld: -1 }, { deita: 1, z: 5, grita: 1, pisca: 1, or: -1 }, { deita: 1, z: 0, grita: 1, pisca: 1, or: 1 }, { deita: 1, z: 2, pisca: 1, or: -1 }, { deita: 1, z: 0, pisca: 1 }, { deita: 1, z: 0, pisca: 1 }, { deita: 1, z: 0, pisca: 1 }] } };
// no castelo a irmã está sem o laço (João achou no caminho)
G.irma0 = { ...G.irma, laco: null };
export const ANIM = { irma0: GENTE, mae: GENTE, pai: GENTE, irma: GENTE, gob: GOB, corneteiro: GOB,
  tambor: { parado: GOB.parado, andar: { nome: 'Andar', ms: 110, q: andar(1.6, 1.8) }, tocar: { nome: 'Bater no tambor', ms: 95, q: [{ tr: 1, cb: 2, mz: -1 }, { cb: 0, mz: 4, bt: .6 }, { z: 1, cb: -1, mz: 8, bt: 1, or: -1 }, { z: 1, cb: -1, mz: 9, bt: 1, inc: -1, or: -1 }, { z: 1, cb: -1, mz: 9, bt: 1, inc: -1, lat: 1, or: -1, pisca: 1 }, { z: 2, cb: -1, mz: 10, bt: 1, inc: -2, or: -2, pisca: 1 }, { tr: 1, cb: 3, mz: -1, bt: -1, inc: 1, or: 2, pisca: 1, som: 1 }, { cb: 1, mz: 2, bt: -.4, or: 1, grita: 1 }, { cb: 1, mz: 1, bt: 0, or: -1 }, { mz: 0 }] }, dano: GOB.dano, cair: GOB.cair },
  conj: { parado: PAR0, andar: { nome: 'Andar', ms: 110, q: andar(1.2, 1) }, tocar: { nome: 'Conjurar', ms: 95, q: [{ tr: 1, cb: 2, mz: -1 }, { cb: 0, mz: 3 }, { cb: -1, mz: 6, br: 1 }, { z: 1, cb: -1, mz: 7, br: 1 }, { z: 1, cb: -1, mz: 7, br: 1, lat: 1 }, { z: 2, cb: -1, mz: 8, br: 1, inc: -1 }, { tr: 1, cb: 2, mz: 1, br: 1, inc: 2, aj: 1, ma: 1 }, { cb: 1, mz: 1, br: 1, inc: 1, aj: 1, ma: 1 }, { cb: 1, mz: 0, inc: 1 }, {}] }, dano: GOB.dano, cair: GOB.cair },
  sil: { parado: PAR0, andar: GOB.andar, correr: GOB.correr, tocar: { nome: 'Agarrar', ms: 80, q: [{ tr: 1, cb: 2, inc: -1 }, { mz: 4, ma: 2, inc: -2 }, { mz: 6, ma: 2, inc: -2, z: 1 }, { mz: 6, ma: 2, inc: -2, lat: 1 }, { mz: 4, ma: 1, inc: 3, z: 2, ab: 1 }, { mz: 1, inc: 3, tr: 1, cb: 2, ab: 1 }, { mz: 0, inc: 2, cb: 1, ab: 1 }, {}] }, dano: GOB.dano, cair: { ...GOB.cair, nome: 'Sumir' } } };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.g = c.getContext('2d', { willReadFrequently: true }); return c; };
const pinta = (c, rows, x, y, sw) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.') { if (!PAL[k]) throw Error('cor ' + k); c.g.fillStyle = PAL[k]; c.g.fillRect(R(x) + i + (sw && j >= sw[0] ? sw[1] : 0), R(y) + j, 1, 1); } }));
const contorno = c => { const { width: w, height: h } = c, d = c.g.getImageData(0, 0, w, h).data, A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 40; c.g.fillStyle = PAL['0']; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) c.g.fillRect(x, y, 1, 1); return c; };
// corneta girada pixel a pixel: boquilha em u = 0, boca larga em u = 21
const cor = {}; export function corneta(ang, s = 1, lg = 0) {
  const id = R(ang) + '|' + s.toFixed(2) + lg; if (cor[id]) return cor[id]; const c = cv(64, 64), co = Math.cos(ang * RAD), si = Math.sin(ang * RAD);
  for (let y = 1; y < 63; y++) for (let x = 1; x < 63; x++) { const X = x + .5 - 32, Y = y + .5 - 32, u = (X * co + Y * si) / s * (lg ? .8 : 1), v = -X * si + Y * co, L = v * (co >= 0 ? 1 : -1); if (u < 0 || u > 22) continue; const w = u < 2 ? 1.6 : u < 13 ? 1.2 + u * .09 : 2.4 + (u - 13) ** 1.55 * .17; if (Math.abs(v) > w) continue; const k = u > 20.2 ? (Math.abs(v) < w - 1.4 ? 'r' : 'p') : u > 4.5 && u < 6.5 || u > 11.5 && u < 13.2 ? (lg ? (L < 0 ? 'u' : 't') : L < 0 ? 'm' : 'l') : L < -w * .3 ? 'p' : L < w * .4 ? 'o' : 'n'; c.g.fillStyle = PAL[k]; c.g.fillRect(x, y, 1, 1); }
  return cor[id] = contorno(c);
}
// cajado: cristal na ponta; o punho fica em u = 0
const caj = {}; const cajado = (ang, br) => { const id = R(ang) + '|' + (br || 0); if (caj[id]) return caj[id]; const c = cv(64, 64), co = Math.cos(ang * RAD), si = Math.sin(ang * RAD); for (let y = 1; y < 63; y++) for (let x = 1; x < 63; x++) { const X = x + .5 - 32, Y = y + .5 - 32, u = X * co + Y * si, v = -X * si + Y * co; let k; const h = Math.hypot(u - 17, v), l = -Y * .7 - X * .5 - (-si * 11.9 - co * 8.5); if (h < 3.1) k = br ? (h < 2 ? 'W' : 'm') : l > 1.1 ? 'W' : l > -1.3 ? 'm' : 'l'; else if (h < 4.4 && u < 18.5 && Math.abs(v) > 1) k = v < 0 ? 'o' : 'n'; else if (u > -11 && u < 14 && Math.abs(v) < 1) k = u > 11 ? 'n' : v < 0 ? '3' : '2'; if (k) { c.g.fillStyle = PAL[k]; c.g.fillRect(x, y, 1, 1); } } return caj[id] = contorno(c); };
// baqueta de ponta vermelha
const bqs = {}, baqueta = a => { const id = R(a); if (bqs[id]) return bqs[id]; const c = cv(32, 32), co = Math.cos(a * RAD), si = Math.sin(a * RAD); for (let y = 1; y < 31; y++) for (let x = 1; x < 31; x++) { const X = x + .5 - 16, Y = y + .5 - 16, u = X * co + Y * si, v = -X * si + Y * co, k = u > 6 && u < 11 && Math.hypot(u - 8.6, v) < 2.2 ? (v < 0 ? 'u' : 't') : u > -2 && u < 7 && Math.abs(v) < .75 ? '3' : 0; if (k) { c.g.fillStyle = PAL[k]; c.g.fillRect(x, y, 1, 1); } } return bqs[id] = contorno(c); };
const maos = {}, mao = q => { if (maos[q]) return maos[q]; const c = cv(4, 4); c.g.fillStyle = PAL[q[0]]; c.g.fillRect(1, 1, 2, 2); c.g.fillStyle = PAL[q[1]]; c.g.fillRect(2, 2, 1, 1); return maos[q] = contorno(c); };
const pisca = rows => rows.map((r, j) => { const n = rows[j + 1]; let o = [...r]; o.forEach((k, i) => { if (k === '0' && 'cd'.includes(o[i - 1] || '-') && 'cd'.includes(r[i + 1] || '-') && n && n[i] === '0') o[i] = 'd'; if (k === 'p') { if (n && n[i] === 'p') { o[i] = 'B'; o[r[i + 1] === '0' ? i + 1 : i - 1] = 'B'; } else o[i] = '0'; } }); return o.join(''); });
const grita = { S: '0BW0rrrr0WA0', SE: '0BBBW0rr0WA0', E: '.0ABBBW0rr0..' };
export const pecaSo = (q, n, d) => { const g = G[q]; let r; if (n === 'mao') return mao(g.mao || 'dc'); if (n === 'cajado') return cajado(-90); if (n === 'baqueta') return baqueta(-60); if (n === 'corneta') return corneta({ S: 90, SE: 45, E: 0, NE: -45, N: -90 }[d], 1, g.longa); if (n === 'laco') r = g.laco[0]; else { const p = g.PECA[n][d]; if (!p) return null; r = p[2]; } const c = cv(Math.max(...r.map(l => l.length)), r.length); pinta(c, r, 0, 0); return c; };
export const LARG = 96, ALT = 74, PX = 48, PY = 50, ZERO = { z: 0, tr: 0, cb: 0, inc: 0, lat: 0, pe: 0, pd: 0, le: 0, ld: 0, m: 0, mz: 0, ma: 0, sw: 0, or: 0 }; const memo = {};
export function boneco(q, dir, an = 'parado', i = 0) {
  const id = q + dir + an + i; if (memo[id]) return memo[id]; const esp = BASE[dir], d = esp || dir, g = G[q], P = { ...ZERO, ...ANIM[q][an].q[i] }, c = cv(LARG, ALT), f = F[d], X = PX - 12, Y = PY - 22 - (P.deita ? 0 : P.z), ix = f[0] * P.inc + f[1] * P.lat, iy = f[1] * P.inc * .45, costas = d[0] === 'N';
  const pec = (n, dx = 0, dy = 0, op = {}) => { const p = g.PECA[n]?.[d]; if (!p) return; let [x, y, r] = p; if (n === 'cab') { if (P.pisca) r = pisca(r); if (P.grita && grita[d]) r = r.map((l, j) => j === (g.gr || 8) ? (g.baq ? l : grita[d]) : l); } const k = g.sway?.[n]; pinta(c, r, X + x + dx, Y + y + dy, k && P.sw && !op.f ? [k, P.sw] : 0); };
  const perna = n => pec(n, f[0] * P[n], f[1] * P[n] * .5 - (n === 'pe' ? P.le : P.ld)), hx = ix, hy = P.cb + iy;
  const pm = j => { const [m, l] = M[d][j], s = j ? 1 : -1, sg = Math.sign(m) || 1; if (g.arma && P.toca && j === (costas ? 1 : 0)) return boca(4); if (P.ab) return [PX + f[0] * 5.5 + (Math.abs(f[1]) > .5 ? sg * 3 : 0) + ix, Y + 22 - g.maoY - (f[0] ? 2 : 0) - P.mz + f[1] * 1.5 + j * (d === 'E' ? 2 : 0)]; return [PX + m * g.maoX + sg * P.ma + (d === 'E' ? g.mf || 0 : d === 'SE' && g.mf ? (j ? 2 : -1) : 0) + (d === 'E' ? P.ma * (j ? 4 : 3.5) : 0) + f[0] * P.m * s + ix * .5, Y + 22 - g.maoY - P.mz + P.tr + f[1] * P.m * s * .5 + (l < 0 ? -1 : 0)]; };
  // a boquilha encosta na boca; a corneta aponta para a frente
  const boca = u => { const a = { S: 90, SE: 40, E: 0, NE: -40, N: -90 }[d] * RAD, b = { S: [0, 14], SE: [3, 14], E: [6, 14], NE: [4, 11], N: [0, 8] }[d], e = d === 'S' ? .6 : d === 'N' ? .6 : 1; return [PX + b[0] + hx + Math.cos(a) * u * e, Y + b[1] + hy + Math.sin(a) * u * e]; };
  const arma = () => { if (g.cajado) { if (P.deita) return; const [x, y] = pm(costas ? 1 : 0), k = cajado(P.aj ? { S: -100, SE: -60, E: -35, NE: -60, N: -84 }[d] : -88 + P.inc * 3, P.br); c.g.drawImage(k, R(x) - 32, R(y) - 32); return; } if (!g.arma) return; if (P.deita) { return; } if (P.toca) { const a = { S: 90, SE: 40, E: 0, NE: -40, N: -90 }[d], s = (d === 'S' || d === 'N' ? .6 : 1) * (P.est || 1), [x, y] = boca(0), k = corneta(a, s, g.longa); c.g.drawImage(k, R(x) - 32, R(y) - 32); return; } const j = costas ? 1 : 0, [x, y] = pm(j), a = { S: -58, SE: -62, E: -118, NE: -58, N: -58 }[d] + P.or * 3 + P.inc * 2; c.g.drawImage(corneta(a, 1, g.longa), R(x - Math.cos(a * RAD) * 5) - 32, R(y - Math.sin(a * RAD) * 5) - 32); };
  const od = P.toca && costas ? ['arma', ...ORD[d].filter(n => n !== 'arma')] : (g.ord || ORD)[d];
  for (const n of od) { if (P.ab && costas && n[0] === 'm') continue;
    if (n === 'pernas') { const o = costas ? ['pd', 'pe'] : ['pe', 'pd']; o.forEach(perna); } else if (n === 'tronco') { pec('tro', ix * .5, P.tr + iy * .4); }
    else if (n === 'cabeca') { pec('cab', hx, hy); if (g.laco) { const [r, t] = g.laco; pinta(c, r, X + t[d][0] + hx, Y + t[d][1] + hy - (P.z > 1 ? 1 : 0)); } }
    else if (n === 'orelhas') { if (g.PECA.oe) { pec('oe', hx, hy - P.or, 0); pec('od', hx, hy - P.or, 0); } } else if (n === 'arma') arma(); else if (n === 'pt') pec('pt', hx - (P.inc > 1 ? 1 : 0), hy - Math.max(-1, Math.min(1, P.or + P.sw))); else if (n === 'tam') pec('tam', ix * .6 + (P.som ? f[0] : 0), P.tr + (P.som ? 1 : 0)); else { const j = +n[1], [x, y] = pm(j); if (g.baq && !P.deita) { const sg = Math.sign(M[d][j][0]) || 1, bt = P.bt || 0, a = d === 'E' ? (bt < 0 ? 35 : -55 - bt * 50) : bt < 0 ? 90 + sg * 55 : -90 + sg * (42 - bt * 22); c.g.drawImage(baqueta(a), R(x) - 16, R(y) - 16); } c.g.drawImage(mao(g.mao || 'dc'), R(x) - 2, R(y) - 2); }
  }
  let o = c; if (P.deita) { o = cv(LARG, ALT); o.g.translate(PX, PY - P.z); o.g.rotate(-Math.PI / 2); o.g.drawImage(c, -PX + 7, -PY + 10); o.g.setTransform(1, 0, 0, 1, 0, 0); const k = g.cajado ? cajado(4) : corneta(6, 1, g.longa); if (g.arma || g.cajado) o.g.drawImage(k, PX - 4 - 32, PY + 4 - 32 - (P.z >> 1)); }
  if (esp) { const m = cv(LARG, ALT); m.g.translate(LARG, 0); m.g.scale(-1, 1); m.g.drawImage(o, 0, 0); o = m; } return memo[id] = o;
}

// ---------- no jogo ----------
const fb = {}; export const quadroB = (q, dir, an, i) => fb[q + dir + an + i] ||= { c: boneco(q, dir, an, i), w: LARG, h: ALT, ax: PX, ay: ALT - PY - 1 };
export const rostoB = q => { const g = G[q], c = cv(16, 14), [x, y, r] = g.PECA.cab.S; pinta(c, r, 1, 1); if (g.laco) { const [l, t] = g.laco; pinta(c, l, 1 + t.S[0] - x, 1 + t.S[1] - y); } return c; };
