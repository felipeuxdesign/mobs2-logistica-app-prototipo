# M08 · Em deslocamento · a navegação

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Navegação no mapa (M08-00) e Alerta de área (M08-05).

## Navegação no mapa · M08

Rumo pra cima, a manobra no topo com o depois, o velocímetro com o limite da via, e a barra da navegação embaixo, com a chegada, os minutos e a distância lado a lado (C-204). Andando, nada toma a tela: o alerta de área é faixa. O ocioso, o retorno, sem GPS e sem rede estão aqui também. O fora da janela é faixa, como a de área (M08-10); saindo do caminho, a manobra dá lugar ao Recalculando (M08-11); e na via sem limite conhecido, o velocímetro fica sem a placa (M08-12). Na cerca da 1ª parada, a chegada é como nas outras, com a linha do km ocioso fechado no cartão (M08-15): o início das entregas é a hora da cerca, sem cartão e sem confirmação (C-99).

Fluxo: Execução · Quadros: 13 · No protótipo: caminho feliz

### Elemento-assinatura

A manobra em vidro na cor da marca, com a distância grande e a rua em 22 (C-208).

### Casca

Sem cabeçalho: o mapa ocupa tudo e as peças flutuam em vidro; os controles a 8 da borda, com os três pontos do Mais ações embaixo do zoom (C-209), e o velocímetro a 12 da barra da navegação (C-152).

### Semente

Com que dado a tela abre no protótipo:

aovivo.json: a Av. Brasil e a direita na Av. Afonso Pena; parada 9 às 11:31; A-01 às 10:21; retorno com chegada às 12:43.

## Alerta de área · M08-05

O detalhe que a faixa da navegação abre: a área no mapa, a regra do lote do veículo, a tolerância e o caminho pra justificar. A saída da área fecha a infração com a duração (D-15).

Fluxo: Ações durante a rota · Quadros: 3 · No protótipo: caminho feliz

### Elemento-assinatura

A área proibida no mapa e o aviso do que aconteceu, com as horas.

### Casca

Cabeçalho com voltar; Voltar à navegação e Justificar no dock.

### Semente

Com que dado a tela abre no protótipo:

alertas.json OC-2216: A-01, lote 1 Entregas do centro, seg a sex das 07:00 às 19:00, tolerância de 5 min.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M08-00 | Navegação no mapa | tela | rumo à parada 9 | [png](quadros/claro/png/00-tela-navegacao-no-mapa-rumo-a-parada-9.png) · [html](quadros/claro/html/00-tela-navegacao-no-mapa-rumo-a-parada-9.html) | [png](quadros/escuro/png/00-tela-navegacao-no-mapa-rumo-a-parada-9.png) · [html](quadros/escuro/html/00-tela-navegacao-no-mapa-rumo-a-parada-9.html) |
| M08-01 | Navegação no mapa | momento | ocioso até a 1ª parada | [png](quadros/claro/png/01-momento-ocioso-ate-a-1a-parada.png) · [html](quadros/claro/html/01-momento-ocioso-ate-a-1a-parada.html) | [png](quadros/escuro/png/01-momento-ocioso-ate-a-1a-parada.png) · [html](quadros/escuro/html/01-momento-ocioso-ate-a-1a-parada.html) |
| M08-02 | Navegação no mapa | momento | acima do limite | [png](quadros/claro/png/02-momento-acima-do-limite.png) · [html](quadros/claro/html/02-momento-acima-do-limite.html) | [png](quadros/escuro/png/02-momento-acima-do-limite.png) · [html](quadros/escuro/html/02-momento-acima-do-limite.html) |
| M08-03 | Navegação no mapa | momento | chegada na cerca | [png](quadros/claro/png/03-momento-chegada-na-cerca.png) · [html](quadros/claro/html/03-momento-chegada-na-cerca.html) | [png](quadros/escuro/png/03-momento-chegada-na-cerca.png) · [html](quadros/escuro/html/03-momento-chegada-na-cerca.html) |
| M08-04 | Navegação no mapa | momento | rumo à UO | [png](quadros/claro/png/04-momento-rumo-a-uo.png) · [html](quadros/claro/html/04-momento-rumo-a-uo.html) | [png](quadros/escuro/png/04-momento-rumo-a-uo.png) · [html](quadros/escuro/html/04-momento-rumo-a-uo.html) |
| M08-05 | Alerta de área | tela | dentro da A-01 | [png](quadros/claro/png/05-tela-alerta-de-area-dentro-da-a-01.png) · [html](quadros/claro/html/05-tela-alerta-de-area-dentro-da-a-01.html) | [png](quadros/escuro/png/05-tela-alerta-de-area-dentro-da-a-01.png) · [html](quadros/escuro/html/05-tela-alerta-de-area-dentro-da-a-01.html) |
| M08-06 | Alerta de área | momento | saiu da área | [png](quadros/claro/png/06-momento-saiu-da-area.png) · [html](quadros/claro/html/06-momento-saiu-da-area.html) | [png](quadros/escuro/png/06-momento-saiu-da-area.png) · [html](quadros/escuro/html/06-momento-saiu-da-area.html) |
| M08-15 | Navegação no mapa | momento | chegada na cerca da 1ª parada | [png](quadros/claro/png/15-momento-chegada-na-cerca-da-1a-parada.png) · [html](quadros/claro/html/15-momento-chegada-na-cerca-da-1a-parada.html) | [png](quadros/escuro/png/15-momento-chegada-na-cerca-da-1a-parada.png) · [html](quadros/escuro/html/15-momento-chegada-na-cerca-da-1a-parada.html) |
| M08-07 | Navegação no mapa | estado | alerta de área, andando | [png](quadros/claro/png/07-estado-alerta-de-area-andando.png) · [html](quadros/claro/html/07-estado-alerta-de-area-andando.html) | [png](quadros/escuro/png/07-estado-alerta-de-area-andando.png) · [html](quadros/escuro/html/07-estado-alerta-de-area-andando.html) |
| M08-08 | Navegação no mapa | estado | sem GPS | [png](quadros/claro/png/08-estado-sem-gps.png) · [html](quadros/claro/html/08-estado-sem-gps.html) | [png](quadros/escuro/png/08-estado-sem-gps.png) · [html](quadros/escuro/html/08-estado-sem-gps.html) |
| M08-09 | Navegação no mapa | estado | sem rede | [png](quadros/claro/png/09-estado-sem-rede.png) · [html](quadros/claro/html/09-estado-sem-rede.html) | [png](quadros/escuro/png/09-estado-sem-rede.png) · [html](quadros/escuro/html/09-estado-sem-rede.html) |
| M08-10 | Navegação no mapa | estado | fora da janela | [png](quadros/claro/png/10-estado-fora-da-janela.png) · [html](quadros/claro/html/10-estado-fora-da-janela.html) | [png](quadros/escuro/png/10-estado-fora-da-janela.png) · [html](quadros/escuro/html/10-estado-fora-da-janela.html) |
| M08-11 | Navegação no mapa | estado | recalculando a rota | [png](quadros/claro/png/11-estado-recalculando-a-rota.png) · [html](quadros/claro/html/11-estado-recalculando-a-rota.html) | [png](quadros/escuro/png/11-estado-recalculando-a-rota.png) · [html](quadros/escuro/html/11-estado-recalculando-a-rota.html) |
| M08-12 | Navegação no mapa | estado | via sem limite | [png](quadros/claro/png/12-estado-via-sem-limite.png) · [html](quadros/claro/html/12-estado-via-sem-limite.html) | [png](quadros/escuro/png/12-estado-via-sem-limite.png) · [html](quadros/escuro/html/12-estado-via-sem-limite.html) |
| M08-13 | Alerta de área | estado | alerta de área com o app fechado: o aviso do sistema, na tela bloqueada | [png](quadros/claro/png/13-estado-alerta-de-area-com-o-app-fechado-o-aviso-do-sistema-na-tela.png) · [html](quadros/claro/html/13-estado-alerta-de-area-com-o-app-fechado-o-aviso-do-sistema-na-tela.html) | [png](quadros/escuro/png/13-estado-alerta-de-area-com-o-app-fechado-o-aviso-do-sistema-na-tela.png) · [html](quadros/escuro/html/13-estado-alerta-de-area-com-o-app-fechado-o-aviso-do-sistema-na-tela.html) |
| M08-14 | Navegação no mapa | estado | fora da janela com o app fechado: o aviso do sistema, na tela bloqueada | [png](quadros/claro/png/14-estado-fora-da-janela-com-o-app-fechado-o-aviso-do-sistema-na-tela.png) · [html](quadros/claro/html/14-estado-fora-da-janela-com-o-app-fechado-o-aviso-do-sistema-na-tela.html) | [png](quadros/escuro/png/14-estado-fora-da-janela-com-o-app-fechado-o-aviso-do-sistema-na-tela.png) · [html](quadros/escuro/html/14-estado-fora-da-janela-com-o-app-fechado-o-aviso-do-sistema-na-tela.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
