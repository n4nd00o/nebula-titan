# 🎤 Apresentação: Nebula Titan (A3)

<!-- integrantes:inicio (gerado por npm run integrantes; edite integrantes.json) -->
> **Grupo:** Grupo 19 (Nebula Titan) · **Disciplina:** Usabilidade, desenvolvimento web, mobile e jogos · **Professor:** Elzo Brito dos Santos Filho
>
> **Integrantes:** Luiz Fernando Santana Trindade (RA 824125942) · Luccas Alberto Geraldes Andrade (RA 823116823) · Nathan Silva Barreto (RA 823258091)
<!-- integrantes:fim -->

**Slides:** [`Nebula-Titan-Apresentacao.pptx`](Nebula-Titan-Apresentacao.pptx), 6 slides, abre no PowerPoint e no Google Slides. Cada slide tem **anotações do apresentador** com o que falar.

**Vídeo da demonstração:** [`demonstracao.mp4`](demonstracao.mp4), 80 segundos, sem som, gravado na **v1.8**. Ele está **dentro do slide 3** (clique no vídeo para tocar no PowerPoint) e também solto nesta pasta, para abrir em qualquer player. Foi gravado do jogo real, como alguém jogando pela primeira vez: menu da primeira vez → introdução da história → Treino de Voo → primeiro setor → pausa e Meus Buffs → menu completo → tela CONTROLES (teclado desenhado) → Duelo com o Titã, em que uma asa do chefe é destruída. Na gravação a nave estava invencível e o piloto era automático, para o vídeo não depender de ninguém jogar bem.

**QR code:** na **capa**, no **slide 3** e no **fechamento**, abre [nebula-titan.vercel.app](https://nebula-titan.vercel.app) para quem quiser jogar no celular. A imagem também está em [`docs/images/qr-jogo.png`](../images/qr-jogo.png).

**Jogo para a demonstração:** [nebula-titan.vercel.app](https://nebula-titan.vercel.app) (ou `npm start` → http://localhost:5173).

## Roteiro de falas (cerca de 5 minutos, Luiz e Nathan)

O enunciado sugere: história e objetivo, demonstração jogando, o que cada um fez, uma dificuldade técnica e como foi resolvida, uso de IA. Tudo isso está no roteiro abaixo.

**Ordem:** primeiro o jogo (design, história e demonstração), depois como ele funciona por dentro. O **Nathan** abre e apresenta design, história e a demonstração; depois passa a palavra **uma vez** para o **Luiz**, que apresenta a parte técnica, os testes e o fechamento. O Luccas não apresenta, mas é citado na abertura e no fechamento.

| Quem | Parte | Tempo |
|---|---|---|
| **Nathan** | Slide 1 · Capa | 0:20 |
| | Slide 2 · Design | 0:45 |
| | Slide 3 · História | 0:40 |
| | Demonstração (vídeo do slide 3) | 1:00 |
| **Luiz** | Slide 4 · Como o jogo funciona por dentro | 1:10 |
| | Slide 5 · Testes que mudaram o jogo | 1:20 |
| | Slide 6 · Fechamento | 0:15 |

Total: cerca de **5 min 30 s**.

> **Não precisa decorar.** As falas são curtas de propósito: frases simples, uma ideia por frase. Os *lembretes* trazem as palavras-chave, e dá para falar com as próprias palavras. As mesmas falas estão nas **anotações** do PowerPoint, sem o nome de quem fala.

### Nathan: abertura, design, história e demonstração

**Slide 1 · Capa (0:20)**

> Boa noite, professor e a todos.
>
> Nosso jogo é o **Nebula Titan**, um jogo de nave em que os chefes são feitos de partes. Cada parte que você destrói muda o chefe.
>
> Nosso grupo é composto por mim, Nathan, pelo Luiz e pelo Luccas.

**Slide 2 · Design (0:45)**

*Lembrete: Galaga, chefes em partes, cinco mundos, poderes, jogo justo.*

> A gente partiu do Galaga, mas o foco são os **chefes**. Eles têm partes separadas, e cada parte destruída muda o chefe. Assim o jogador vê o efeito de cada tiro.
>
> São **cinco mundos**. Cada mini-chefe dá um poder novo, e os chefes ficam mais fortes junto com você, para o jogo continuar desafiador.
>
> E o jogo tem que ser **justo**: os ataques são sempre avisados antes.

**Slide 3 · História (0:40)**

*Lembrete: Vega, Ômega, poderes = energia dos chefes, onde a história aparece.*

> A história: a **Vega** é a última piloto da Aliança. A armada do **Ômega** apagou as colônias, e ela vai até o centro da galáxia para destruí-lo.
>
> Os poderes que você ganha são a energia dos chefes derrotados. A história aparece no começo, entre os mundos e nos dois finais.

**Demonstração (1:00)**: o vídeo do slide 3 roda (um clique nele) e o Nathan comenta cada cena com uma frase curta. Se forem jogar ao vivo, a coluna da esquerda diz o que fazer.

| No vídeo / no jogo | O que falar |
|---|---|
| Menu com 3 opções → **INICIAR JOGO** | Na primeira vez, o menu é simples. |
| Introdução (ENTER, depois ESC) | Aqui começa a história. |
| **Treino de Voo** (mover, alvos, P) | Antes de jogar, tem um treino rápido. |
| Primeiro setor | Os inimigos vêm em formação, como no Galaga. |
| **P** e depois **I** | P pausa, e I mostra os poderes. |
| Menu completo → **CONTROLES** | Os controles aparecem num teclado. |
| **DUELO** com o Titã | Aqui é um chefe. O amarelo marca o ponto fraco. |

> Agora o Luiz explica como o jogo funciona por dentro.

### Luiz: parte técnica, testes e fechamento

**Slide 4 · Como o jogo funciona por dentro (1:10)**

> Fizemos o jogo em **JavaScript**, sem engine. JavaScript porque roda no navegador: o jogo abre por um link, até no celular. Sem engine porque julgamos ser mais leve e mais portável, uma vez que não irá precisar instalar nada.
>
> Duas decisões técnicas importantes.
>
> Primeiro: o jogo avança sempre no **mesmo ritmo**, 60 vezes por segundo. Assim ele funciona igual em qualquer computador.
>
> Segundo: cada chefe é um **arquivo** com as partes e os ataques, e um único motor lê todos. Corrigindo o motor, corrigimos os 24 chefes.
>
> Tudo isso passa por um **pipeline**: a cada envio para o GitHub, os 362 testes rodam sozinhos, e o site é atualizado sozinho na Vercel.
>
> Usamos o **Claude Code** como assistente no código, nos testes e na documentação, e isso está declarado no README. As ideias e as decisões foram nossas.

**Slide 5 · Testes que mudaram o jogo (1:20)**

> Quase tudo que mudou no jogo veio de **testes**.
>
> No primeiro teste, eu acertava o chefe e **não contava**. Corrigimos a área de acerto.
>
> O chefe final chegou a ficar **invisível**. Desde então, conferimos toda tela com uma captura.
>
> Também achei chefes **impossíveis de vencer**. Criamos um teste automático que joga cada chefe e avisa se algum ficar imortal.
>
> Minha namorada achou o jogo **rápido demais no celular**. Então, no celular, os inimigos têm menos vida e os tiros são mais lentos.
>
> Fizemos um **teste A/B** com dois controles de toque, e o preferido virou o padrão.
>
> E um jogador de fora pediu **menos texto e um tutorial**. Daí veio o treino de voo.

**Slide 6 · Fechamento (0:15)**

> Eu fiz a programação. O Luccas e o Nathan fizeram as músicas e as fases. Obrigado! Alguma pergunta?

### Por que decidimos assim (para estudar antes)

Esta parte **não é para ler na apresentação**. É para vocês entenderem os motivos e conseguirem responder se o professor perguntar mais.

**Decisões técnicas (Luiz)**

| Decisão | Por quê | Se perguntarem mais |
|---|---|---|
| **JavaScript em vez de pygame** | Roda no navegador de qualquer computador ou celular, sem instalar nada: o jogo abre por um link. A disciplina inclui web e mobile. | Cada envio para o GitHub publica o site sozinho na Vercel, de graça. |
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
| O que é o pipeline? | Luiz | O caminho automático de cada mudança: o código vai para o GitHub, o GitHub Actions roda os 362 testes (`.github/workflows/ci.yml`) e a Vercel publica o site. Os testes avisam se algo quebrou; a publicação acontece a cada envio para a `main`. |
| Como foi o uso de IA? | Luiz | Claude Code como assistente; tudo foi revisado, testado e jogado pelo grupo. A declaração está no README, item 9. |
| Como a dificuldade aumenta? | Nathan | Cada mundo tem inimigos mais rápidos e resistentes, e os chefes de mundo ganham vida e ataque conforme os buffs do jogador. |
| Por que a história com a Vega? | Nathan | Ela explica as mecânicas: os buffs são os núcleos de energia dos chefes e os mundos são a rota até o Ômega. Os textos ficam em `src/story/story.js`. |

### Antes de começar

- Teste o vídeo do slide 3 no computador da sala. Se o PowerPoint de lá não tocar vídeo, abra o `demonstracao.mp4` direto.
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
