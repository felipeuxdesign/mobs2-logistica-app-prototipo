# M16 · Pausa

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Iniciar pausa (M16-00) e Em pausa (M16-01).

## Iniciar pausa · M16

Pelo Mais ações, uma folha com os três tipos. Tocar num tipo já começa a pausa: um toque, e o rastreamento continua.

Fluxo: Pausa, retorno e encerramento · Quadros: 1 · No protótipo: caminho feliz

### Elemento-assinatura

A folha com refeição, descanso e abastecimento.

### Casca

Folha sobre a tela de deslocamento, com véu.

### Semente

Com que dado a tela abre no protótipo:

rotas.json: pausa prevista de 10:45 às 11:15; a refeição começa às 10:42.

## Em pausa · M16-01

A pausa é estado, não passagem. O cronômetro grande diz quanto passou; a barra âmbar fica em cima de toda tela da execução, com Retomar. Passou da prevista, o app diz até quando vai a tolerância antes de virar fora da janela. Passou da tolerância, o tempo fica vermelho, e o alerta chega na torre e no app ao mesmo tempo (M16-05).

Fluxo: Pausa, retorno e encerramento · Quadros: 5 · No protótipo: caminho feliz

### Elemento-assinatura

O cronômetro e a barra de 10:42 até 11:15.

### Casca

Cabeçalho Em pausa e o Mais ações; Retomar as entregas no dock.

### Semente

Com que dado a tela abre no protótipo:

viagens.json: pausa de 10:42 a 11:20, 38 min; janela do CD Barreiro pro VUC 3/4 com 10 min de tolerância.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M16-00 | Iniciar pausa | tela | os três tipos | [png](quadros/claro/png/00-tela-iniciar-pausa-os-tres-tipos.png) · [html](quadros/claro/html/00-tela-iniciar-pausa-os-tres-tipos.html) | [png](quadros/escuro/png/00-tela-iniciar-pausa-os-tres-tipos.png) · [html](quadros/escuro/html/00-tela-iniciar-pausa-os-tres-tipos.html) |
| M16-01 | Em pausa | tela | a pausa correndo | [png](quadros/claro/png/01-tela-em-pausa-a-pausa-correndo.png) · [html](quadros/claro/html/01-tela-em-pausa-a-pausa-correndo.html) | [png](quadros/escuro/png/01-tela-em-pausa-a-pausa-correndo.png) · [html](quadros/escuro/html/01-tela-em-pausa-a-pausa-correndo.html) |
| M16-02 | Em pausa | momento | a barra nas outras telas | [png](quadros/claro/png/02-momento-a-barra-nas-outras-telas.png) · [html](quadros/claro/html/02-momento-a-barra-nas-outras-telas.html) | [png](quadros/escuro/png/02-momento-a-barra-nas-outras-telas.png) · [html](quadros/escuro/html/02-momento-a-barra-nas-outras-telas.html) |
| M16-03 | Em pausa | momento | retomada | [png](quadros/claro/png/03-momento-retomada.png) · [html](quadros/claro/html/03-momento-retomada.html) | [png](quadros/escuro/png/03-momento-retomada.png) · [html](quadros/escuro/html/03-momento-retomada.html) |
| M16-04 | Em pausa | estado | passou da prevista | [png](quadros/claro/png/04-estado-passou-da-prevista.png) · [html](quadros/claro/html/04-estado-passou-da-prevista.html) | [png](quadros/escuro/png/04-estado-passou-da-prevista.png) · [html](quadros/escuro/html/04-estado-passou-da-prevista.html) |
| M16-05 | Em pausa | estado | fora da janela | [png](quadros/claro/png/05-estado-fora-da-janela.png) · [html](quadros/claro/html/05-estado-fora-da-janela.html) | [png](quadros/escuro/png/05-estado-fora-da-janela.png) · [html](quadros/escuro/html/05-estado-fora-da-janela.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.

## No protótipo

O que o protótipo faz diferente do quadro, e por quê.

- **M16-00**: por baixo da folha, a M07 das 10:42 leva a faixa da refeição, porque o veículo do mock está parado (C-147, PA-34); o quadro desenhou o cartão sem ela, e o mapa vai até 609 (no protótipo, até 541). A diferença aparece só nas duas tiras de 8 ao lado da folha: desvio nomeado no `CHANGELOG.md` e em `06-prototipo/app/testes/desvios.json`.
