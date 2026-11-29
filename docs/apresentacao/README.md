# 🎤 Apresentação: Nebula Titan (A3)

<!-- integrantes:inicio (gerado por npm run integrantes; edite integrantes.json) -->
> **Grupo:** Grupo 19 (Nebula Titan) · **Disciplina:** Usabilidade, desenvolvimento web, mobile e jogos · **Professor:** Elzo Brito dos Santos Filho
>
> **Integrantes:** Luiz Fernando Santana Trindade (RA 824125942) · Luccas Alberto Geraldes Andrade (RA 823116823) · Nathan Silva Barreto (RA 823258091)
<!-- integrantes:fim -->

**Slides:** [`Nebula-Titan-Apresentacao.pptx`](Nebula-Titan-Apresentacao.pptx), 5 slides, abre no PowerPoint e no Google Slides. Cada slide tem **anotações do apresentador** com o que falar.

**Vídeo da demonstração:** [`demonstracao.mp4`](demonstracao.mp4), 80 segundos, sem som, gravado na **v1.8**. Ele está **dentro do slide 5** (clique no vídeo para tocar no PowerPoint) e também solto nesta pasta, para abrir em qualquer player. Foi gravado do jogo real, como alguém jogando pela primeira vez: menu da primeira vez → introdução da história → Treino de Voo → primeiro setor → pausa e Meus Buffs → menu completo → tela CONTROLES (teclado desenhado) → Duelo com o Titã, em que uma asa do chefe é destruída. Na gravação a nave estava invencível e o piloto era automático, para o vídeo não depender de ninguém jogar bem.

**QR code:** na **capa** e no **slide 5**, abre [nebula-titan.vercel.app](https://nebula-titan.vercel.app) para quem quiser jogar no celular. A imagem também está em [`docs/images/qr-jogo.png`](../images/qr-jogo.png).

**Jogo para a demonstração:** [nebula-titan.vercel.app](https://nebula-titan.vercel.app) (ou `npm start` → http://localhost:5173).

## Roteiro de falas (cerca de 5 minutos, Luiz e Nathan)

O enunciado sugere: história e objetivo, demonstração jogando, o que cada um fez, uma dificuldade técnica e como foi resolvida, uso de IA. Tudo isso está no roteiro abaixo.

**Divisão em dois blocos, sem alternar:** o **Luiz** abre e apresenta toda a parte técnica: tecnologia e os testes que mudaram o jogo (slides 1 a 3). Depois passa a palavra uma única vez, e o **Nathan** apresenta as escolhas de design e a história (slides 4 e 5), faz a demonstração e fecha. O Luccas não apresenta, mas é citado na abertura e no fechamento.

| Bloco | Parte | Tempo |
|---|---|---|
| **Luiz** (técnico) | Slide 1 · Capa | 0:20 |
| | Slide 2 · Como o jogo funciona por dentro (tecnologia, decisões técnicas, IA) | 1:00 |
| | Slide 3 · Testes que mudaram o jogo | 1:20 |
| **Nathan** (design) | Slide 4 · Design | 0:45 |
| | Slide 5 · História | 0:40 |
| | Demonstração | 1:00 |
| | Fechamento | 0:15 |

Total: cerca de **5 min 20 s**.

> As falas são uma base: não precisa decorar palavra por palavra. As mesmas falas estão nas **anotações** de cada slide do PowerPoint, sem o nome de quem fala.

### Bloco do Luiz: parte técnica

**Slide 1 · Capa (0:20)**

> Boa noite, professor. Somos o Grupo 19, formado pelo Luiz, pelo Luccas e pelo Nathan. O nosso jogo é o **Nebula Titan**, um jogo de nave no estilo arcade em que os chefes são montados por partes. Cada parte que você destrói muda a aparência e os ataques do chefe.

**Slide 2 · Como o jogo funciona por dentro (1:00)**

> Fizemos o jogo em **JavaScript**, com o **Canvas** para desenhar e a **Web Audio** para o som, **sem engine** e sem nenhuma biblioteca. Escolhemos JavaScript em vez de pygame **porque** ele roda direto no navegador: o jogo abre por um link, até no celular. E não usamos engine **porque** o enunciado pede que a lógica do jogo seja nossa; assim a gente teve que entender o laço, a colisão e o desenho, em vez de receber isso pronto.
>
> Duas decisões técnicas sustentam o jogo. A primeira é o **laço com passo fixo**: o jogo sempre avança um sexagésimo de segundo por vez. Se ele avançasse "o tempo que passou desde o último quadro", num computador lento um tiro rápido podia pular por cima do alvo sem acertar. Com passo fixo, o resultado é o mesmo em qualquer máquina.
>
> A segunda é descrever os **chefes como dados**: um motor único lê um arquivo com as partes, as fases e os ataques de cada chefe. Com 24 chefes, isso evita repetir código, e corrigir o motor corrige todos de uma vez.
>
> Usamos **IA**, o Claude Code, como assistente no código, nos testes, na documentação e nos slides. Está declarado no README, como o enunciado exige, e as ideias e decisões foram nossas.

**Slide 3 · Testes que mudaram o jogo (1:20)**

> Quase todas as mudanças do jogo vieram de **testes**. Fizemos seis tipos.
>
> **Teste de jogo:** no primeiro teste, eu acertava as asas do chefe e o tiro não contava. A área de acerto estava errada; passamos a usar o formato do desenho, e a primeira fase caiu de 84 para 46 segundos.
>
> **Teste visual:** o chefe final ficou invisível, mesmo com todos os testes passando. Desde então, toda mudança de tela é conferida por captura de tela.
>
> **QA automatizado:** achei chefes impossíveis de vencer, o Vórtice, o Oráculo e a Hidra, porque uma peça sólida bloqueava os tiros. Criamos um teste que joga cada chefe sozinho, atirando de baixo como o jogador, e falha se algum ficar imortal.
>
> **Pessoas próximas:** minha namorada testou e achou o jogo rápido demais e difícil no celular. Criamos a ajuda do celular: inimigos com 25% menos vida e tiros 20% mais lentos.
>
> **Teste A/B:** no celular, comparamos dois controles, um joystick e a nave seguindo o dedo. O segundo foi o preferido e virou o padrão.
>
> **Feedback e simulação:** um jogador de fora achou as telas cheias de texto e sentiu falta de um tutorial. Daí vieram o treino de voo, as dicas e o dash no Shift. E uma simulação mostrou que dava para vencer a Hidra parado, o que também corrigimos.
>
> Agora o Nathan vai falar das escolhas de design e da história do jogo.

### Bloco do Nathan: design, história e demonstração

**Slide 4 · Design (0:45)**

> A aula começou com o Snake. A gente partiu do Galaga, mas mudou o foco para as lutas contra chefes: asas, canhões e escudos são partes separadas, e arrancar uma muda o visual e os ataques do chefe. Fizemos assim **porque** queríamos que o jogador visse o efeito de cada tiro, e que a ordem em que ele destrói as partes mudasse a luta.
>
> A campanha tem **cinco mundos**, com três mini-chefes que você enfrenta na ordem que quiser, para o jogador ter escolha. Cada mini-chefe dá um **buff**, como tiro triplo ou dash. E os chefes ficam mais fortes conforme os seus buffs, **porque** sem isso o jogador ficaria forte demais e o fim do jogo perderia a graça.
>
> Também quisemos que o jogo fosse **justo**: a ideia é que, quando você morre, a culpa seja sua e não do jogo. Por isso os ataques são avisados antes e a área da nave que leva dano é pequena.

**Slide 5 · História (0:40)**

> Agora a história. No ano 2187, a armada do **Ômega**, liderada pelo **Titã**, apagou as colônias. A **Vega**, última piloto da Aliança, foge na nave NT-01 para destruir o Ômega no centro da galáxia.
>
> A história conversa com o jogo: os buffs são os núcleos de energia que os chefes deixam, e os mundos são o caminho até o Ômega. Ela aparece dentro do jogo, na introdução, entre cada mundo e nos finais de vitória e de derrota, com uma música própria.

**Demonstração (1:00)**: o Nathan comenta enquanto o **vídeo do slide 5** roda (um clique nele para tocar). O vídeo segue exatamente a ordem da tabela abaixo, então as falas acompanham as cenas. Se preferirem jogar ao vivo, a tabela também serve: a coluna da esquerda diz o que apertar.

| O que fazer no jogo | O que falar |
|---|---|
| Na primeira vez o menu tem só 3 opções: escolher **INICIAR JOGO** | Na primeira vez o menu é simples, para não confundir quem está começando. |
| Deixar a 1ª página da introdução aparecer, apertar **ENTER** e depois **ESC** | Essa é a introdução. ENTER passa a página e ESC pula. |
| **Treino de Voo**: mover, destruir os 3 alvos e apertar **P** | Antes da primeira fase tem um treino: ele mostra a tecla e espera você fazer. |
| Jogar o primeiro setor por uns 15 segundos | Os inimigos entram em formação, como no Galaga. Em cima ficam os pontos; embaixo, as vidas. |
| Apertar **P** e depois **I** | O P pausa, e o I mostra os buffs. |
| Voltar ao menu (**Q** na pausa) e abrir **CONTROLES** | Depois de jogar, o menu mostra o resto. Os controles aparecem num teclado, cada ação com uma cor. |
| Voltar e escolher **DUELO** | Aqui é um chefe. Os colchetes amarelos mostram o ponto fraco, e quando uma asa cai ele muda os ataques. |

**Fechamento (0:15)**

> Na divisão de tarefas, o Luiz fez a programação, o game design e a documentação, e eu e o Luccas cuidamos das músicas e do design das fases. Obrigado! Alguma pergunta?

### Por que decidimos assim (para estudar antes)

Esta parte **não é para ler na apresentação**. É para vocês entenderem os motivos e conseguirem responder se o professor perguntar mais.

**Decisões técnicas (Luiz)**

| Decisão | Por quê | Se perguntarem mais |
|---|---|---|
| **JavaScript em vez de pygame** | Roda no navegador de qualquer computador ou celular, sem instalar nada. O professor joga pelo link. A disciplina inclui web e mobile. | Cada envio para o GitHub publica o site sozinho na Vercel, de graça. |
| **Sem engine** (Unity, Godot, Phaser) | A disciplina ensina os fundamentos e o enunciado diz que "a lógica do jogo é escrita pelo grupo". Uma engine esconde o laço, a colisão e o desenho; escrevendo à mão, a gente aprende como funcionam. | O código inteiro tem menos de 1 MB e abre direto no navegador; com uma engine, o jogo precisaria ser exportado/compilado e carregaria o motor dela junto. Como o escopo era controlado, escrever o motor custou pouco. |
| **Laço com passo fixo de 1/60 s** | Se o jogo andasse "o tempo que passou desde o último quadro", ele ficaria diferente em cada monitor: num computador lento, um tiro rápido poderia pular por cima do alvo sem acertar. Com passo fixo, a simulação avança sempre do mesmo jeito, em qualquer máquina. | Se a aba fica em segundo plano, o jogo limita o atraso a 0,25 s para não tentar "recuperar" vários segundos de uma vez (`src/core/Game.js`). |
| **Cada tela é um estado (cena)** | Menu, luta, mapa e história têm regras diferentes. Separar em cenas deixa cada uma simples, e trocar de tela é só trocar a cena ativa. | `game.changeScene(...)` em `src/core/Game.js`; as cenas ficam em `src/scenes/`. |
| **Colisão por círculos** | É o teste mais simples e rápido: basta comparar a distância entre os centros com a soma dos raios. Com até uns 450 tiros na tela e uma nave só, dá para testar todos sem otimização. | Nas partes do chefe o teste usa a forma do desenho (máscara de pixels), para o tiro acertar onde a peça realmente aparece. |
| **Chefes como dados** | Com 24 chefes, copiar código para cada um repetiria os mesmos erros. Um motor único lê a descrição de cada chefe (partes, fases, ataques). Corrigir o motor corrige todos, e um chefe novo é só um arquivo novo. | O motor fica em `src/boss/Boss.js` e cada chefe em `src/boss/bosses/`. |
| **Arte e som feitos por código** | O enunciado exige crédito e licença para tudo que é de terceiros. Gerando por código, não existe arquivo de terceiros. Também deixa o jogo leve e com cara de console antigo. | Os desenhos são matrizes de cores (`src/graphics/`) e o som é sintetizado na hora (`src/core/AudioEngine.js`). |
| **PC e celular no mesmo código** | O navegador trata mouse, toque e caneta pelo mesmo tipo de evento (Pointer Events), então não precisamos de duas versões. Instalar como app (PWA) deixa jogar sem internet. | `src/core/Input.js` e `src/core/TouchControls.js`; o modo offline fica no `sw.js`. |
| **Testes automáticos** | São 24 chefes: não dá para jogar todos de novo a cada mudança. O teste joga cada chefe sozinho e avisa se algum ficou impossível. | O teste da Hidra passava antes mesmo com o chefe impossível, porque aceitava um espaço de 3 pixels para atirar. Hoje ele exige pelo menos 12 pixels. |
| **Declarar a IA** | O enunciado exige a declaração; IA não declarada é violação de autoria. | Os testes e o jogo jogado por nós são a forma de garantir que entendemos e conferimos o que foi gerado. |

**Testes que fizemos (Luiz)**

Tudo isso está registrado, com mais detalhe, no [diário de desenvolvimento](../DIARIO_DE_DESENVOLVIMENTO.md) e no [catálogo de testes](../TESTES.md).

| Tipo de teste | O que é | Versão | O que achamos | O que mudou |
|---|---|---|---|---|
| **Teste de jogo** (*playtest*) | Jogar e anotar o que parece errado | 1.0.1 | Tiros nas asas do Titã "não contavam": batiam no gerador de escudo escondido embaixo da asa | Acerto pelo formato do desenho (máscara de pixels) e pelo caminho inteiro do tiro. Um **bot** mediu antes e depois: fase 1 de 84 s para 46 s, precisão de 30% para 45% |
| **Teste visual** | Conferir a tela de verdade, não só a lógica | 1.2.1 | O Leviatã (chefe final) aparecia invisível, e todos os testes passavam | O recorte da nave virou uma operação só, um teste conta essas operações e **toda mudança de tela passou a ser conferida por captura** |
| **QA automatizado** | Testes que o computador roda sozinho a cada mudança (`npm test` e o GitHub Actions) | 1.4 e 1.4.1 | Vórtice, Oráculo e Hidra imortais: uma peça sólida ficava na frente do ponto fraco | **Teste de garantia**: joga cada chefe atirando de baixo a cada 0,1 s e falha se algum alvo não puder ser atingido. Na Hidra, o teste foi endurecido (fresta mínima de 12 px) **até reproduzir o bug**, e só depois veio a correção |
| **Pessoas próximas** | Pedir para alguém de fora do código jogar | 1.6 e 1.6.1 | A namorada do Luiz achou o jogo rápido demais e difícil no celular; na segunda rodada, os tiros ainda pareciam rápidos | **Ajuda do celular**: inimigos com 25% menos vida, tiros primeiro 10% e depois **20% mais lentos**, área de dano menor |
| **Teste A/B** | Comparar duas versões da mesma coisa e ficar com a melhor | 1.6 e 1.6.1 | Controle **A** (joystick com tiro automático) × **B** (a nave segue o dedo) | O **B** foi o preferido de quem testou e **virou o padrão**; o A continua como opção. Foi uma comparação por preferência, sem medir números |
| **Teste de jogo no celular** | Jogar no aparelho de verdade | 1.6.2 | O joystick parecia atrasado | Era geometria: inverter a direção exigia ~81 unidades de movimento do polegar; com o centro acompanhando o polegar, caiu para ~36 |
| **Feedback escrito** | Um jogador de fora jogou e mandou um retorno | 1.8 | Telas cheias, texto pequeno, sem tutorial, habilidades esquecidas, dash longe da mão | Menu enxuto, Treino de Voo, dicas de habilidade, teclado desenhado, dash no Shift |
| **Simulação** | Um programa joga o chefe de um jeito específico e mede o resultado | 1.8 | Com a nave **parada** em 12 pontos da tela, em x≈300 ela vencia a 1ª fase da Hidra em 122 s sem morrer | Tiro dividido em 5 agulhas em vez de 4; virou **teste de regressão** |

**Escolhas de design (Nathan)**

| Decisão | Por quê |
|---|---|
| **Chefes montados por partes** | Para o jogador ver o efeito de cada tiro e para a ordem das escolhas mudar a luta (perder uma asa deixa o chefe inclinado e muda os ataques). |
| **Mini-chefes em qualquer ordem** | Dá escolha ao jogador e faz cada partida ser um pouco diferente. |
| **Buffs como recompensa** | Recompensam vencer um mini-chefe e mudam o jeito de jogar (dash, tiro triplo, bomba). |
| **Chefes que escalam com os buffs** | Sem isso, quem junta muitos buffs ficaria forte demais e o fim do jogo perderia o desafio. |
| **Jogo justo** | A morte tem que parecer culpa do jogador, nunca do jogo: ataques avisados antes, área de dano pequena, pausa e continuar. |
| **Ajuda no celular** | O toque é menos preciso que o teclado, então no celular os inimigos têm 25% menos vida e os tiros inimigos são 20% mais lentos. |
| **História curta e que dá para pular** | O enunciado pede a história dentro do jogo, mas a campanha já é longa. Textos curtos, ENTER acelera e ESC pula, e nada aparece no meio de uma luta. |
| **Buffs viram "núcleos de energia" na história** | Assim a história explica as mecânicas, em vez de ser só um texto à parte. |

### Se o professor perguntar

| Pergunta provável | Quem responde | Resposta curta |
|---|---|---|
| Onde fica o laço principal? | Luiz | Em `src/core/Game.js`: o `loop` chama `update` em passos fixos de 1/60 s e depois `draw`. |
| Como funciona a colisão? | Luiz | Por círculos: duas coisas colidem quando a distância entre os centros é menor que a soma dos raios (`src/systems/Collision.js`). |
| O que é um teste A/B? | Luiz | Comparar duas versões da mesma coisa com quem joga e ficar com a melhor. Fizemos com os dois controles de toque: joystick × nave seguindo o dedo. |
| O que é QA? E teste de regressão? | Luiz | QA é garantir a qualidade testando: no nosso caso, 362 testes que rodam sozinhos a cada mudança. Teste de regressão é o que garante que um bug corrigido não volta, como o da Hidra vencida parada. |
| Como vocês sabem que nenhum chefe é imortal? | Luiz | Um teste joga cada chefe atirando de baixo, como o jogador, e falha se algum alvo não puder ser atingido (`tests/reachability.test.js`). |
| Por que passo fixo no laço? | Luiz | Para o jogo andar igual em qualquer computador: com o tempo variável, num PC lento um tiro rápido podia atravessar o alvo sem acertar. |
| Como foi o uso de IA? | Luiz | Claude Code como assistente; tudo foi revisado, testado e jogado pelo grupo. A declaração está no README, item 9. |
| Como a dificuldade aumenta? | Nathan | Cada mundo tem inimigos mais rápidos e resistentes, e os chefes de mundo ganham vida e ataque conforme os buffs do jogador. |
| Por que a história com a Vega? | Nathan | Ela explica as mecânicas: os buffs são os núcleos de energia dos chefes e os mundos são a rota até o Ômega. Os textos ficam em `src/story/story.js`. |

### Antes de começar

- Teste o vídeo do slide 5 no computador da sala. Se o PowerPoint de lá não tocar vídeo, abra o `demonstracao.mp4` direto.
- Deixe o jogo aberto em outra aba, caso queiram jogar ao vivo: [nebula-titan.vercel.app](https://nebula-titan.vercel.app).
- Teste o som da sala: a música e os efeitos também contam na nota.
- Se a internet falhar, rode `npm start` e abra http://localhost:5173.

**Desde a v1.8 (jogando ao vivo):** num navegador que nunca jogou, o menu mostra só **INICIAR JOGO, CONTROLES e CONFIGURAÇÕES**, e depois da introdução aparece o **Treino de Voo** (ENTER pula). O **dash agora é no Shift** e o foco no C. Na primeira luta com uma habilidade nova aparece um cartão pedindo para apertar a tecla. O vídeo `demonstracao.mp4` já mostra esse fluxo.

**Dica para a demonstração:** o modo `?debug` (http://localhost:5173/?debug) tem atalhos: `T` destrói o alvo atual (pula fases), `G` liga a invencibilidade. Útil para mostrar o Ômega ou o final da história sem jogar a campanha inteira.

## Como gerar os slides de novo

Os nomes vêm de [`integrantes.json`](../../integrantes.json). Depois de preencher:

```bash
npm run integrantes                 # atualiza o jogo e todos os documentos
npm install --no-save pptxgenjs     # só na primeira vez (não vira dependência do jogo)
npm run slides                      # recria Nebula-Titan-Apresentacao.pptx
```

O gerador é [`gerar-slides.cjs`](gerar-slides.cjs). As imagens dos slides são as capturas de [`docs/images/`](../images/).
