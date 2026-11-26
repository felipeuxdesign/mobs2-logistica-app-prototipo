# Conferir contra o design

Como provar que a tela construída é a do desenho. É a mesma régua que exportou os quadros do canvas pra esta pasta.

## O gabarito

- Os PNG de `02-telas/<linha>/quadros/claro/png/` e `escuro/png/`: as 169 referências (33 telas, 72 momentos e 64 estados), 338 quadros, todos em 390 × 844. A lista inteira, com a conferência de cada um contra o canvas, está em `02-telas/quadros.json`. Na exportação de 25/11/2026, cada quadro foi conferido contra o canvas: as 169 referências com `contra_o_canvas_px: 0`.
- O claro é o aprovado no canvas. O escuro é o mesmo quadro com a classe do tema trocada, saído dos tokens; a folha A02 prova o contraste e mostra telas inteiras nos dois temas.
- A M04-04 é escura nos dois temas: ela mostra a escolha do Escuro na Aparência.
- A barra de status mostra 9:41 em todo quadro: é fixa (A04). A hora do mundo de cada referência está no mock (`relogio`).
- Três quadros são cenário do sistema e não se montam no app: a M01-06, a M08-13 e a M08-14 (`fora_do_prototipo` em `02-telas/quadros.json`).
- O vidro desfoca o que passa embaixo: a referência parada mostra o mapa do próprio quadro, então compare com ele por baixo, nunca com o mapa vivo.
- **O sólido não tem PNG próprio** (A12, A13, C-153): é o mesmo quadro, com outra classe. Pra ver qualquer quadro no sólido, abra o HTML dele e acrescente `sd` na classe da tela (`<div class="ph thc lq sd">`): a peça `solido` do `05-recursos/quadros/app.css` liga. É esse HTML, fotografado no mesmo navegador, o gabarito do sólido.

## Como montar a referência

- No protótipo, qualquer referência abre pelo endereço: `?ref=M07-00`, com `&tema=escuro` pro escuro, `&material=solido` pro sólido e `&so-app=1` pro aparelho sozinho, sem palco e sem moldura (`06-prototipo/prototipo.md`, PA-03 e PA-38). A conferência automática abre o escuro no Automático (`&tema=auto`, o celular no escuro) e o claro com `&tema=auto&celular=claro`, como os quadros marcam no Perfil (PA-11); no sólido, `node testes/fidelidade.mjs --material=solido` compara o app com o HTML do quadro com a classe `sd`, e `node testes/material.mjs` confere que trocar o material não move nenhuma caixa e que, no sólido, nenhuma peça tem desfoque nem fundo translúcido.
- No produto, monte a tela com o dado do caso (`04-dados/mock/casos.json`) e a hora do mundo da referência (`04-dados/mock/app.json`, `relogio`); o que a navegação mostra em cada quadro está em `navegacao`, no mesmo arquivo.

## A régua

Compare o print da tela com o PNG, pixel a pixel, no mesmo tamanho:

- diferença de até 48 em 255 é antisserrilhado de fonte e de curva, e passa;
- mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença de verdade: conserte, ou nomeie o desvio no `CHANGELOG.md`, com o porquê.

## O que o desenho já passou, e o código tem de manter

A auditoria do canvas roda em todo quadro, nos dois temas, e hoje dá zero:

- nada sai do quadro na horizontal;
- nenhum texto cortado com reticências, e nenhum bloco de altura fixa cortando texto;
- nenhuma folha mais alta que o corpo em que está (a alça e o título ficam à vista);
- texto de 13 ou mais (o 12 só no título de grupo, em caixa alta);
- alvo de toque de 44 ou mais; a linha de lista tem 48 e o botão principal, 56;
- as peças que flutuam (manobra, faixa, toast, controles, velocímetro, barra da navegação) sem se sobrepor, a 8 da borda e com 12 entre elas;
- todo texto sobre vidro com 4,5:1 ou mais, medido com o que passa embaixo (o menor medido foi 4,52:1); nenhum vidro sobre vidro; no sólido, todos acima de 4,5:1 (A12);
- trocar o vidro pelo sólido não move nenhuma caixa (A12; em 26/11/2026, nenhuma das 38.630 caixas dos 165 quadros, nos dois temas, mudou de lugar ou de tamanho);
- nada que importa escondido atrás da barra de ação: aviso e campo ficam acima dela; lista que continua é rolagem;
- nenhum travessão (U+2014), em tela ou documento;
- os 22 pares de contraste dos tokens passando nos dois temas (A02).

## O gate do mock

Da raiz, `node 04-dados/gate/gate.mjs`. Confere que o mock bate com a web (os 10 arquivos, as paradas, as horas, o km, a pausa, a A-01 e a não-entrega), que pessoas e ativos estão no cadastro, os motivos de Parâmetros e que cada referência tem a hora e os dois temas. Reprovou, sai com código 1.
