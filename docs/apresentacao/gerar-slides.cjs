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
  s.addNotes("Boa noite, professor e a todos.\n\nNosso jogo é o Nebula Titan, um jogo de nave em que os chefes são feitos de partes. Cada parte que você destrói muda o chefe.\nNosso grupo é composto por mim, Nathan, pelo Luiz e pelo Luccas.");
}

// ------------------------------------------------------- 2. Ideias de design
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Do Galaga a chefes que se desmontam', '01 · DESIGN');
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
  s.addNotes("LEMBRETE: Galaga, chefes em partes, cinco mundos, poderes, jogo justo.\n\nA gente partiu do Galaga, mas o foco são os chefes. Eles têm partes separadas, e cada parte destruída muda o chefe. Assim o jogador vê o efeito de cada tiro.\n\nSão cinco mundos. Cada mini-chefe dá um poder novo, e os chefes ficam mais fortes junto com você, para o jogo continuar desafiador.\n\nE o jogo tem que ser justo: os ataques são sempre avisados antes.");
}

// ------------------------------------------------------------- 3. História e demonstração
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'A última piloto da Aliança', '02 · HISTÓRIA');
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
  s.addNotes("LEMBRETE: Vega, Ômega, poderes = energia dos chefes, onde a história aparece.\n\nA história: a Vega é a última piloto da Aliança. A armada do Ômega apagou as colônias, e ela vai até o centro da galáxia para destruí-lo.\n\nOs poderes que você ganha são a energia dos chefes derrotados. A história aparece no começo, entre os mundos e nos dois finais.\n\nDEMONSTRAÇÃO (clique no vídeo): menu simples > introdução > treino rápido > inimigos em formação > P pausa, I mostra os poderes > controles no teclado > chefe, o amarelo marca o ponto fraco.\n\nAgora o Luiz explica como o jogo funciona por dentro.");
}

// ------------------------------------------------- 4. Como o jogo funciona por dentro
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Como o jogo funciona por dentro', '03 · TECNOLOGIA');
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
    { text: 'JavaScript: abre no navegador, até no celular.', options: { bullet: true, breakLine: true } },
    { text: 'Sem engine: mais leve, sem instalar nada.', options: { bullet: true, breakLine: true } },
    { text: 'Arte e som feitos por código.', options: { bullet: true } },
  ], { x: 0.5, y: 2.65, w: 4.7, h: 1.7, fontFace: BODY, fontSize: 14, color: C.text, margin: 0, valign: 'top', paraSpaceAfter: 4, isTextBox: true });
  // Pipeline: a cada envio, os testes rodam no GitHub Actions e a Vercel atualiza o site.
  s.addText('PIPELINE A CADA ENVIO', { x: 0.5, y: 4.26, w: 4.7, h: 0.25, fontFace: HEAD, fontSize: 10, bold: true, color: C.pink, margin: 0, isTextBox: true });
  ['GitHub', '362 testes', 'Site no ar'].forEach((label, i) => {
    const x = 0.5 + i * 1.65;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.54, w: 1.3, h: 0.36, rectRadius: 0.06, fill: { color: C.panel }, line: { color: [C.muted, C.gold, C.green][i], width: 1.5 } });
    s.addText(label, { x, y: 4.54, w: 1.3, h: 0.36, fontFace: BODY, fontSize: 12, bold: true, color: C.text, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    if (i < 2) s.addText('→', { x: x + 1.3, y: 4.54, w: 0.35, h: 0.36, fontFace: BODY, fontSize: 16, bold: true, color: C.muted, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  });
  // Decisões técnicas com o motivo de cada uma (v1.8: mais explicação técnica).
  [
    ['Laço com passo fixo', 'Sempre 1/60 s por vez: mesmo resultado em qualquer PC, sem tiro pulando o alvo.', C.cyan, 1.4],
    ['Chefes como dados', 'Um motor lê o arquivo de cada chefe. São 24: corrigir o motor corrige todos.', C.gold, 2.6],
    ['Uso de IA (declarado)', 'Claude Code como assistente em código, testes e documentação. Ideias e decisões do grupo.', C.pink, 3.8],
  ].forEach(([head, body, color, y]) => card(s, { x: 5.5, y, w: 4, h: 1.12, head, body, color }));
  s.addNotes("Fizemos o jogo em JavaScript, sem engine. JavaScript porque roda no navegador: o jogo abre por um link, até no celular. Sem engine porque julgamos ser mais leve e mais portável, uma vez que não irá precisar instalar nada.\n\nDuas decisões técnicas importantes.\n\nPrimeiro: o jogo avança sempre no mesmo ritmo, 60 vezes por segundo. Assim ele funciona igual em qualquer computador.\n\nSegundo: cada chefe é um arquivo com as partes e os ataques, e um único motor lê todos. Corrigindo o motor, corrigimos os 24 chefes.\n\nTudo isso passa por um pipeline: a cada envio para o GitHub, os 362 testes rodam sozinhos, e o site é atualizado sozinho na Vercel.\n\nUsamos o Claude Code como assistente no código, nos testes e na documentação, e isso está declarado no README. As ideias e as decisões foram nossas.");
}

// ------------------------------------------------ 5. Testes que mudaram o jogo
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  title(s, 'Testes que mudaram o jogo', '04 · TESTES E QUALIDADE');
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
  s.addNotes("Quase tudo que mudou no jogo veio de testes.\n\nNo primeiro teste, eu acertava o chefe e não contava. Corrigimos a área de acerto.\n\nO chefe final chegou a ficar invisível. Desde então, conferimos toda tela com uma captura.\n\nTambém achei chefes impossíveis de vencer. Criamos um teste automático que joga cada chefe e avisa se algum ficar imortal.\n\nMinha namorada achou o jogo rápido demais no celular. Então, no celular, os inimigos têm menos vida e os tiros são mais lentos.\n\nFizemos um teste A/B com dois controles de toque, e o preferido virou o padrão.\n\nE um jogador de fora pediu menos texto e um tutorial. Daí veio o treino de voo.");
}

// ------------------------------------------------------------- 6. Fechamento
{
  const s = pres.addSlide({ masterName: 'NT_CONTEUDO' });
  s.addText('OBRIGADO!', { x: 0.5, y: 0.7, w: 6.4, h: 0.9, fontFace: HEAD, fontSize: 50, bold: true, color: C.pink, margin: 0, isTextBox: true });
  s.addText('Perguntas?', { x: 0.5, y: 1.65, w: 6.4, h: 0.5, fontFace: HEAD, fontSize: 24, bold: true, color: C.gold, margin: 0, isTextBox: true });
  // Quem fez o quê (vem de integrantes.json).
  const people = team.members.flatMap((m, i) => [
    { text: m.name, options: { bold: true, color: C.cyan, breakLine: true } },
    { text: m.role, options: { color: C.muted, fontSize: 12, breakLine: i < team.members.length - 1, paraSpaceAfter: 8 } },
  ]);
  s.addText(people, { x: 0.5, y: 2.55, w: 6.4, h: 1.9, fontFace: BODY, fontSize: 15, color: C.text, margin: 0, valign: 'top', isTextBox: true });
  s.addText(`${team.group} · ${team.course} · Prof. ${team.professor}`, { x: 0.5, y: 4.65, w: 9, h: 0.3, fontFace: BODY, fontSize: 11, color: C.muted, margin: 0, isTextBox: true });
  qr(s, 7.35, 1.1, 1.9, false);
  s.addNotes("FECHAMENTO: Eu fiz a programação. O Luccas e o Nathan fizeram as músicas e as fases. Obrigado! Alguma pergunta?");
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
