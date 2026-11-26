# M07 · Em deslocamento

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Em deslocamento (M07-00) e Acompanhamento (M07-02).

## Em deslocamento · M07

A tela pra onde o app volta depois de cada parada. Em cima, o mapa com a perna da vez; embaixo, o cartão da próxima parada, fixo, com o botão Paradas no canto de cima e o Cheguei e o Navegar no pé (C-157). O cartão diz a hora de chegada, os minutos e a distância em números, como a barra da navegação (C-206). Os minutos contam só o caminho, a previsão de direção (C-146): com a refeição prevista antes da chegada, a etiqueta dela entra embaixo dos números, e a hora da chegada já conta com ela (M07-08). Parado perto da hora da refeição, o cartão troca a etiqueta pela faixa da refeição, com o Iniciar pausa (M07-09, C-147). O Cheguei longe da parada pede confirmação, com o Ainda não cheguei em destaque e a mesma distância do cartão (M07-01, C-148). O cabeçalho diz o progresso por entregas; as etapas só aparecem nas telas de transição.

Fluxo: Execução · Quadros: 5 · No protótipo: caminho feliz

### Elemento-assinatura

O cartão da próxima parada, com o botão Paradas, a hora de chegada, os minutos e a distância em números, e o atraso em etiqueta.

### Casca

Cabeçalho da rota com o progresso e o Mais ações; o localizar a 16 da borda, na coluna do círculo do cabeçalho; no pé, o cartão da próxima parada flutuando a 8, sem alça, com o botão Paradas a 16 do topo e da direita dele e o Cheguei e o Navegar a 34 do pé (C-152, C-157).

### Semente

Com que dado a tela abre no protótipo:

aovivo.json às 11:20: 14 de 18, próxima a 9, chegada estimada 11:31, 6 min atrasado; às 10:41 e 10:44, a refeição prevista das 10:45 às 11:15 (rotas.json).

## Acompanhamento · M07-02

Um mapa e uma lista, com uma seleção só. Abre pelo botão Paradas, no cartão da próxima parada ou na navegação, com a lista no meio. A lista das paradas tem três alturas, pela alça, que só existe aqui: recolhida, no meio e aberta; arrastando, assenta na mais perto, e um toque passa pra seguinte. Tocar numa parada no mapa centra nela e abre a linha dela na lista, com o Registrou errado? Fale com a torre. (M07-05, C-149). O Voltar da parada abre o acompanhamento com a parada em destaque (M07-10, C-145): a linha dela diz Na parada · 2 por registrar, com o chegou embaixo da hora, e um toque nela volta pra parada; o Voltar daqui abre Atividades do dia. O realizado do dia aparece inteiro, com a passagem pela A-01 e o desvio das 08:55.

Fluxo: Execução · Quadros: 6 · No protótipo: consulta, e o Voltar da parada

### Elemento-assinatura

A lista das paradas com o progresso e as linhas no estado do mapa.

### Casca

Cabeçalho da rota; o mapa e a lista; o aproximar, o afastar e o localizar a 16 da borda, na coluna do círculo do cabeçalho.

### Semente

Com que dado a tela abre no protótipo:

as 10 paradas às 11:22: 1 a 8 com desfecho, a 3 com a não-entrega, a 9 próxima e a 10 passando da janela; na M07-10, a 9 com a chegada às 11:31.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M07-00 | Em deslocamento | tela | rumo à parada 9 | [png](quadros/claro/png/00-tela-em-deslocamento-rumo-a-parada-9.png) · [html](quadros/claro/html/00-tela-em-deslocamento-rumo-a-parada-9.html) | [png](quadros/escuro/png/00-tela-em-deslocamento-rumo-a-parada-9.png) · [html](quadros/escuro/html/00-tela-em-deslocamento-rumo-a-parada-9.html) |
| M07-01 | Em deslocamento | momento | cheguei longe da parada | [png](quadros/claro/png/01-momento-cheguei-longe-da-parada.png) · [html](quadros/claro/html/01-momento-cheguei-longe-da-parada.html) | [png](quadros/escuro/png/01-momento-cheguei-longe-da-parada.png) · [html](quadros/escuro/html/01-momento-cheguei-longe-da-parada.html) |
| M07-02 | Acompanhamento | tela | lista de paradas no meio | [png](quadros/claro/png/02-tela-acompanhamento-lista-de-paradas-no-meio.png) · [html](quadros/claro/html/02-tela-acompanhamento-lista-de-paradas-no-meio.html) | [png](quadros/escuro/png/02-tela-acompanhamento-lista-de-paradas-no-meio.png) · [html](quadros/escuro/html/02-tela-acompanhamento-lista-de-paradas-no-meio.html) |
| M07-03 | Acompanhamento | momento | lista de paradas recolhida | [png](quadros/claro/png/03-momento-lista-de-paradas-recolhida.png) · [html](quadros/claro/html/03-momento-lista-de-paradas-recolhida.html) | [png](quadros/escuro/png/03-momento-lista-de-paradas-recolhida.png) · [html](quadros/escuro/html/03-momento-lista-de-paradas-recolhida.html) |
| M07-04 | Acompanhamento | momento | lista de paradas aberta | [png](quadros/claro/png/04-momento-lista-de-paradas-aberta.png) · [html](quadros/claro/html/04-momento-lista-de-paradas-aberta.html) | [png](quadros/escuro/png/04-momento-lista-de-paradas-aberta.png) · [html](quadros/escuro/html/04-momento-lista-de-paradas-aberta.html) |
| M07-05 | Acompanhamento | momento | parada tocada no mapa | [png](quadros/claro/png/05-momento-parada-tocada-no-mapa.png) · [html](quadros/claro/html/05-momento-parada-tocada-no-mapa.html) | [png](quadros/escuro/png/05-momento-parada-tocada-no-mapa.png) · [html](quadros/escuro/html/05-momento-parada-tocada-no-mapa.html) |
| M07-06 | Em deslocamento | estado | a próxima passa da janela | [png](quadros/claro/png/06-estado-a-proxima-passa-da-janela.png) · [html](quadros/claro/html/06-estado-a-proxima-passa-da-janela.html) | [png](quadros/escuro/png/06-estado-a-proxima-passa-da-janela.png) · [html](quadros/escuro/html/06-estado-a-proxima-passa-da-janela.html) |
| M07-07 | Acompanhamento | estado | parada 4 fechada pelo embarcado | [png](quadros/claro/png/07-estado-parada-4-fechada-pelo-embarcado.png) · [html](quadros/claro/html/07-estado-parada-4-fechada-pelo-embarcado.html) | [png](quadros/escuro/png/07-estado-parada-4-fechada-pelo-embarcado.png) · [html](quadros/escuro/html/07-estado-parada-4-fechada-pelo-embarcado.html) |
| M07-08 | Em deslocamento | estado | antes da refeição prevista | [png](quadros/claro/png/08-estado-antes-da-refeicao-prevista.png) · [html](quadros/claro/html/08-estado-antes-da-refeicao-prevista.html) | [png](quadros/escuro/png/08-estado-antes-da-refeicao-prevista.png) · [html](quadros/escuro/html/08-estado-antes-da-refeicao-prevista.html) |
| M07-09 | Em deslocamento | estado | parado, perto da hora da refeição | [png](quadros/claro/png/09-estado-parado-perto-da-hora-da-refeicao.png) · [html](quadros/claro/html/09-estado-parado-perto-da-hora-da-refeicao.html) | [png](quadros/escuro/png/09-estado-parado-perto-da-hora-da-refeicao.png) · [html](quadros/escuro/html/09-estado-parado-perto-da-hora-da-refeicao.html) |
| M07-10 | Acompanhamento | estado | na parada, depois do Voltar | [png](quadros/claro/png/10-estado-na-parada-depois-do-voltar.png) · [html](quadros/claro/html/10-estado-na-parada-depois-do-voltar.html) | [png](quadros/escuro/png/10-estado-na-parada-depois-do-voltar.png) · [html](quadros/escuro/html/10-estado-na-parada-depois-do-voltar.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.

## No protótipo

O que o protótipo faz diferente do quadro, e por quê.

- **M07-01**: o diálogo do Cheguei longe fica no meio da tela inteira, com o topo em 282, como os outros diálogos (M06-04, M13-01 e M04-05); o quadro deixa o topo em 270. Desvio nomeado no `CHANGELOG.md` e em `06-prototipo/app/testes/desvios.json`.
