/**
 * Gera os slides da apresentação da A3 (5 slides) em
 * docs/apresentacao/Nebula-Titan-Apresentacao.pptx.
 *
 * Uso (na raiz do projeto):
 *   npm install --no-save pptxgenjs     (só na primeira vez; não vira dependência do jogo)
 *   npm run slides
 *
 * Os nomes do grupo vêm de integrantes.json: depois de preencher, rode
 * `npm run integrantes` e `npm run slides` de novo.
 */
const path = require('path');
const fs = require('fs');
const PptxGenJS = require('pptxgenjs');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(__dirname, 'Nebula-Titan-Apresentacao.pptx');
const IMG = (name) => path.join(ROOT, 'docs', 'images', name);
const team = JSON.parse(fs.readFileSync(path.join(ROOT, 'integrantes.json'), 'utf8'));
const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

// Paleta do próprio jogo (Sweetie 16).
const C = {
  bg: '1A1C2C', panel: '262B44', line: '333C57', text: 'F4F4F4', muted: '94B0C2',
  pink: 'E43B8C', gold: 'FFCD75', cyan: '73EFF7', green: 'A7F070', orange: 'EF7D57',
};
const HEAD = 'Courier New';
const BODY = 'Calibri';

const pres = new PptxGenJS();
pres.layout = 'LAYOUT_16x9'; // 10 x 5.625 pol.
pres.title = 'Nebula Titan: apresentação A3';
pres.author = team.members.map((m) => m.name).join(', ');
pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };

pres.defineSlideMaster({
  title: 'NT_CONTEUDO',
  background: { color: C.bg },
  objects: [
    { text: { text: `NEBULA TITAN · ${team.group}`, options: { x: 0.5, y: 5.2, w: 6, h: 0.3, fontFace: HEAD, fontSize: 9, color: C.muted, margin: 0 } } },
  ],
  slideNumber: { x: 9.1, y: 5.2, w: 0.4, h: 0.3, fontFace: HEAD, fontSize: 9, color: C.muted, align: 'right' },
});

/** Título padrão dos slides de conteúdo (mesma posição em todos). */
function title(slide, text, kicker, color = C.gold) {
  slide.addText(kicker, { x: 0.5, y: 0.3, w: 9, h: 0.3, fontFace: HEAD, fontSize: 11, bold: true, color: C.pink, margin: 0, isTextBox: true });
  slide.addText(text, { x: 0.5, y: 0.6, w: 9, h: 0.6, fontFace: HEAD, fontSize: 28, bold: true, color, margin: 0, isTextBox: true });
}

/** Cartão com título e texto. */
function card(slide, { x, y, w, h, head, body, color }) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: C.panel }, line: { color: C.line, width: 1 } });
  slide.addText(head, { x: x + 0.18, y: y + 0.14, w: w - 0.36, h: 0.34, fontFace: HEAD, fontSize: 14, bold: true, color, margin: 0, isTextBox: true });
  slide.addText(body, { x: x + 0.18, y: y + 0.5, w: w - 0.36, h: h - 0.62, fontFace: BODY, fontSize: 13, color: C.text, margin: 0, valign: 'top', isTextBox: true });
}

/** Captura de tela do jogo com moldura. */
function shot(slide, file, x, y, h, label) {
  const w = h * 0.75; // capturas 480 x 640
  slide.addShape(pres.shapes.RECTANGLE, { x: x - 0.05, y: y - 0.05, w: w + 0.1, h: h + 0.1, fill: { color: C.line }, line: { color: C.pink, width: 1.5 } });
  slide.addImage({ path: IMG(file), x, y, w, h, altText: label });
  if (label) slide.addText(label, { x: x - 0.3, y: y + h + 0.08, w: w + 0.6, h: 0.25, fontFace: BODY, fontSize: 10, italic: true, color: C.muted, align: 'center', margin: 0, isTextBox: true });
}

/** QR code que abre o jogo online, com a legenda ao lado (side) ou embaixo. */
const GAME_URL = 'nebula-titan.vercel.app';
function qr(slide, x, y, size, side) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.06, y: y - 0.06, w: size + 0.12, h: size + 0.12, rectRadius: 0.06, fill: { color: 'FFFFFF' }, line: { color: C.cyan, width: 1.5 } });
  slide.addImage({ path: IMG('qr-jogo.png'), x, y, w: size, h: size, altText: `QR code que abre o jogo em ${GAME_URL}` });
  const caption = [
    { text: 'JOGUE AGORA', options: { fontFace: HEAD, fontSize: 12, bold: true, color: C.cyan, breakLine: true } },
    { text: 'Aponte a câmera do celular', options: { fontSize: 10, color: C.text, breakLine: true } },
    { text: GAME_URL, options: { fontSize: 9, color: C.muted } },
  ];
  const box = side
    ? { x: x + size + 0.2, y, w: 1.6, h: size, valign: 'middle' }
    : { x: x - 0.25, y: y + size + 0.14, w: size + 0.5, h: 0.75, valign: 'top', align: 'center' };
  slide.addText(caption, { ...box, fontFace: BODY, margin: 0, isTextBox: true });
}

// ---------------------------------------------------------------- 1. Capa
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  s.addText('A3 · DESENVOLVIMENTO DE UM JOGO', { x: 0.5, y: 0.45, w: 6, h: 0.3, fontFace: HEAD, fontSize: 11, bold: true, color: C.pink, margin: 0, isTextBox: true });
  s.addText([
    { text: 'NEBULA', options: { color: C.pink, breakLine: true } },
    { text: 'TITAN', options: { color: C.gold } },
  ], { x: 0.5, y: 0.8, w: 6, h: 1.5, fontFace: HEAD, fontSize: 50, bold: true, margin: 0, isTextBox: true });
  s.addText('Shoot \'em up retrô com chefes de partes destrutíveis: cada parte arrancada muda a luta.', {
    x: 0.5, y: 2.35, w: 5.8, h: 0.6, fontFace: BODY, fontSize: 15, color: C.text, margin: 0, isTextBox: true,
  });
  const people = team.members.map((m, i) => ({
    text: `${m.name} · RA ${m.ra}`,
    options: { bullet: true, breakLine: i < team.members.length - 1 },
  }));
  s.addText(team.group.toUpperCase(), { x: 0.5, y: 3.1, w: 5.8, h: 0.3, fontFace: HEAD, fontSize: 12, bold: true, color: C.cyan, margin: 0, isTextBox: true });
  s.addText(people, { x: 0.5, y: 3.42, w: 5.8, h: 1.1, fontFace: BODY, fontSize: 13, color: C.text, margin: 0, valign: 'top', paraSpaceAfter: 2, isTextBox: true });
  s.addText(`${team.course} · Prof. ${team.professor}`, { x: 0.5, y: 4.65, w: 5.8, h: 0.3, fontFace: BODY, fontSize: 11, color: C.muted, margin: 0, isTextBox: true });
  shot(s, 'luta-tita.png', 7.0, 0.45, 3.2, null);
  qr(s, 6.65, 3.9, 0.95, true);
  s.addNotes("Boa noite, professor. Somos o Grupo 19, formado pelo Luiz, pelo Luccas e pelo Nathan. O nosso jogo é o Nebula Titan, um jogo de nave no estilo arcade em que os chefes são montados por partes. Cada parte que você destrói muda a aparência e os ataques do chefe.");
}

// ------------------------------------------------- 2. Linguagem e tecnologia
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Como o jogo funciona por dentro', '01 · TECNOLOGIA');
  const stats = [
    ['0', 'bibliotecas', C.green],
    ['60', 'quadros/s', C.cyan],
    ['362', 'testes', C.gold],
  ];
  stats.forEach(([n, label, color], i) => {
    const x = 0.5 + i * 1.55;
    s.addText(n, { x, y: 1.45, w: 1.45, h: 0.75, fontFace: HEAD, fontSize: 40, bold: true, color, margin: 0, isTextBox: true });
    s.addText(label, { x, y: 2.2, w: 1.45, h: 0.3, fontFace: BODY, fontSize: 12, color: C.muted, margin: 0, isTextBox: true });
  });
  s.addText([
    { text: 'JavaScript + Canvas + Web Audio, sem engine', options: { bold: true, color: C.gold, breakLine: true } },
    { text: 'Por que não pygame: roda no navegador e no celular; o professor joga pelo link.', options: { bullet: true, breakLine: true } },
    { text: 'Por que sem engine: o enunciado pede a lógica nossa; aprendemos laço, colisão e desenho.', options: { bullet: true, breakLine: true } },
    { text: 'Arte e som gerados por código: nenhum arquivo de terceiros para licenciar.', options: { bullet: true } },
  ], { x: 0.5, y: 2.65, w: 4.7, h: 2.3, fontFace: BODY, fontSize: 14, color: C.text, margin: 0, valign: 'top', paraSpaceAfter: 4, isTextBox: true });
  // Decisões técnicas com o motivo de cada uma (v1.8: mais explicação técnica).
  [
    ['Laço com passo fixo', 'Sempre 1/60 s por vez: mesmo resultado em qualquer PC, sem tiro pulando o alvo.', C.cyan, 1.4],
    ['Chefes como dados', 'Um motor lê o arquivo de cada chefe. São 24: corrigir o motor corrige todos.', C.gold, 2.6],
    ['Uso de IA (declarado)', 'Claude Code em código, testes, docs e slides. Ideias e decisões do grupo.', C.pink, 3.8],
  ].forEach(([head, body, color, y]) => card(s, { x: 5.5, y, w: 4, h: 1.12, head, body, color }));
  s.addNotes("Fizemos o jogo em JavaScript, com o Canvas para desenhar e a Web Audio para o som, sem engine e sem nenhuma biblioteca. Escolhemos JavaScript em vez de pygame porque ele roda direto no navegador: o jogo abre por um link, até no celular. E não usamos engine porque o enunciado pede que a lógica do jogo seja nossa; assim a gente teve que entender o laço, a colisão e o desenho, em vez de receber isso pronto.\n\nDuas decisões técnicas sustentam o jogo. A primeira é o laço com passo fixo: o jogo sempre avança um sexagésimo de segundo por vez. Se ele avançasse o tempo que passou desde o último quadro, num computador lento um tiro rápido podia pular por cima do alvo sem acertar. Com passo fixo, o resultado é o mesmo em qualquer máquina.\n\nA segunda é descrever os chefes como dados: um motor único lê um arquivo com as partes, as fases e os ataques de cada chefe. Com 24 chefes, isso evita repetir código, e corrigir o motor corrige todos de uma vez.\n\nUsamos IA, o Claude Code, como assistente no código, nos testes, na documentação e nos slides. Está declarado no README, como o enunciado exige, e as ideias e decisões foram nossas.");
}

// ------------------------------------------------ 3. Decisões técnicas, dificuldade e IA
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Testes que mudaram o jogo', '02 · TESTES E QUALIDADE');
  // Cada cartão: tipo de teste, o que achamos e o que mudou (histórico em DIARIO_DE_DESENVOLVIMENTO.md).
  const tests = [
    ['Teste de jogo', '"Acerto, mas não conta." Acerto passou a seguir o desenho: fase 1 de 84 s para 46 s.', C.cyan],
    ['Teste visual', 'Chefe final invisível com os testes passando. Agora toda tela é conferida por captura.', C.green],
    ['QA automatizado', 'Três chefes imortais. Um teste joga cada chefe atirando de baixo e acusa o problema.', C.gold],
    ['Pessoas próximas', 'Rápido demais e difícil no celular. Ajuda: inimigos -25% de vida, tiros 20% mais lentos.', C.pink],
    ['Teste A/B', 'Joystick (A) × nave segue o dedo (B) no celular. O B foi o preferido e virou o padrão.', C.orange],
    ['Feedback e simulação', 'Muito texto e sem tutorial; Hidra vencida parada. Vieram treino, dicas e a correção.', C.muted],
  ];
  tests.forEach(([head, body, color], i) => {
    card(s, { x: 0.5 + (i % 3) * 3.05, y: 1.4 + Math.floor(i / 3) * 1.85, w: 2.9, h: 1.7, head, body, color });
  });
  s.addNotes("Quase todas as mudanças do jogo vieram de testes. Fizemos seis tipos.\n\nTeste de jogo: no primeiro teste, eu acertava as asas do chefe e o tiro não contava. A área de acerto estava errada; passamos a usar o formato do desenho, e a primeira fase caiu de 84 para 46 segundos.\n\nTeste visual: o chefe final ficou invisível, mesmo com todos os testes passando. Desde então, toda mudança de tela é conferida por captura de tela.\n\nQA automatizado: achei chefes impossíveis de vencer, o Vórtice, o Oráculo e a Hidra, porque uma peça sólida bloqueava os tiros. Criamos um teste que joga cada chefe sozinho, atirando de baixo como o jogador, e falha se algum ficar imortal.\n\nPessoas próximas: minha namorada testou e achou o jogo rápido demais e difícil no celular. Criamos a ajuda do celular: inimigos com 25% menos vida e tiros 20% mais lentos.\n\nTeste A/B: no celular, comparamos dois controles, um joystick e a nave seguindo o dedo. O segundo foi o preferido e virou o padrão.\n\nFeedback e simulação: um jogador de fora achou as telas cheias de texto e sentiu falta de um tutorial. Daí vieram o treino de voo, as dicas e o dash no Shift. E uma simulação mostrou que dava para vencer a Hidra parado, o que também corrigimos.\n\nPassagem: agora o Nathan fala das escolhas de design e da história.");
}

// ------------------------------------------------------- 4. Ideias de design
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Do Galaga a chefes que se desmontam', '03 · DESIGN');
  const ideas = [
    ['Chefes modulares', 'Asas, canhões e escudos são partes com vida própria. Arrancar uma muda o visual e os ataques.', C.pink],
    ['5 mundos', 'Setores com alienígenas em formação, 3 mini-chefes à escolha e um chefe por mundo, até o Ômega.', C.gold],
    ['Buffs', 'Cada mini-chefe dá um poder (tiro triplo, dash, bomba...). Os chefes de mundo escalam com eles.', C.cyan],
    ['Celular', 'Joystick ou arrastar o dedo, tiro automático e uma ajuda que deixa o jogo justo no toque.', C.green],
  ];
  ideas.forEach(([head, body, color], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    card(s, { x: 0.5 + col * 3.15, y: 1.45 + row * 1.85, w: 3.0, h: 1.7, head, body, color });
  });
  shot(s, 'tela-inicial.png', 7.15, 1.4, 3.4, 'Tela inicial');
  s.addNotes("A aula começou com o Snake. A gente partiu do Galaga, mas mudou o foco para as lutas contra chefes: asas, canhões e escudos são partes separadas, e arrancar uma muda o visual e os ataques do chefe. Fizemos assim porque queríamos que o jogador visse o efeito de cada tiro, e que a ordem em que ele destrói as partes mudasse a luta.\n\nA campanha tem cinco mundos, com três mini-chefes que você enfrenta na ordem que quiser, para o jogador ter escolha. Cada mini-chefe dá um buff, como tiro triplo ou dash. E os chefes ficam mais fortes conforme os seus buffs, porque sem isso o jogador ficaria forte demais e o fim do jogo perderia a graça.\n\nTambém quisemos que o jogo fosse justo: quando você morre, a culpa tem que ser sua, e não do jogo. Por isso os ataques são avisados antes e a área da nave que leva dano é pequena.");
}

// ------------------------------------------------------------- 5. História
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'A última piloto da Aliança', '04 · HISTÓRIA');
  const rows = [
    ['Premissa', 'Ano 2187. Vega foge na nave NT-01 para destruir o Ômega, no centro da galáxia.', C.gold],
    ['Conflito', 'A armada do Ômega, liderada pelo Titã, apagou as colônias e derrubou a frota.', C.pink],
    ['No jogo', 'Introdução, um texto entre cada mundo e fim de jogo com a frase da história.', C.cyan],
    ['Desfecho', 'Vitória: as colônias voltam a ter luz e aparecem os créditos. Derrota: "Sinal perdido".', C.green],
  ];
  rows.forEach(([head, body, color], i) => {
    const y = 1.45 + i * 0.9;
    s.addShape(pres.shapes.OVAL, { x: 0.5, y: y + 0.12, w: 0.42, h: 0.42, fill: { color } });
    s.addText(String(i + 1), { x: 0.5, y: y + 0.12, w: 0.42, h: 0.42, fontFace: HEAD, fontSize: 14, bold: true, color: C.bg, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    s.addText(head, { x: 1.1, y, w: 3.9, h: 0.3, fontFace: HEAD, fontSize: 14, bold: true, color, margin: 0, isTextBox: true });
    s.addText(body, { x: 1.1, y: y + 0.3, w: 3.9, h: 0.55, fontFace: BODY, fontSize: 12, color: C.text, margin: 0, valign: 'top', isTextBox: true });
  });
  // Vídeo da demonstração (gravado do jogo na v1.8, 80 s, sem som): clique para tocar.
  const vh = 3.4;
  const vw = vh * 0.75;
  const vx = 5.3;
  const vy = 1.4;
  s.addShape(pres.shapes.RECTANGLE, { x: vx - 0.05, y: vy - 0.05, w: vw + 0.1, h: vh + 0.1, fill: { color: C.line }, line: { color: C.pink, width: 1.5 } });
  s.addMedia({
    type: 'video', path: path.join(__dirname, 'demonstracao.mp4'), x: vx, y: vy, w: vw, h: vh,
    cover: 'image/png;base64,' + fs.readFileSync(IMG('demonstracao-capa.png')).toString('base64'),
  });
  s.addText('Demonstração (clique para tocar)', { x: vx - 0.3, y: vy + vh + 0.08, w: vw + 0.6, h: 0.25, fontFace: BODY, fontSize: 10, italic: true, color: C.muted, align: 'center', margin: 0, isTextBox: true });
  qr(s, 8.25, 1.45, 1.1, false);
  s.addNotes("Agora a história. No ano 2187, a armada do Ômega, liderada pelo Titã, apagou as colônias. A Vega, última piloto da Aliança, foge na nave NT-01 para destruir o Ômega no centro da galáxia.\n\nA história conversa com o jogo: os buffs são os núcleos de energia que os chefes deixam, e os mundos são o caminho até o Ômega. Ela aparece dentro do jogo, na introdução, entre cada mundo e nos finais de vitória e de derrota, com uma música própria.\n\nDEMONSTRAÇÃO (1:00): Iniciar jogo > introdução (ENTER, depois ESC) > Treino de Voo > 15 s do primeiro setor > P e I > Q > Controles > Duelo com o Titã. Roteiro completo em docs/apresentacao/README.md.\n\nFECHAMENTO: Na divisão de tarefas, o Luiz fez a programação, o game design e a documentação, e o Nathan e o Luccas cuidaram das músicas e do design das fases. Obrigado! Alguma pergunta?");
}

// Grava sem as entradas de pasta que o pptxgenjs coloca no ZIP (o OneDrive e
// o Google Drive às vezes recusam abrir arquivos com elas).
(async () => {
  const JSZip = require('jszip');
  const source = await JSZip.loadAsync(await pres.write({ outputType: 'nodebuffer' }));
  const clean = new JSZip();
  // Copia só os arquivos (zip.remove de uma pasta apagaria o conteúdo dela também).
  for (const [name, entry] of Object.entries(source.files)) {
    if (!entry.dir) clean.file(name, await entry.async('nodebuffer'), { createFolders: false });
  }
  fs.writeFileSync(OUT, await clean.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log(`Slides gerados: ${path.relative(ROOT, OUT)}`);
})();
