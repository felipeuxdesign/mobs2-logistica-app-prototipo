# M09 · Na parada

A linha tem uma tela, a Na parada (M09). Até a versão 1.5 ela juntava o Início das entregas (o cartão da chegada na 1ª parada, com o Agora não), que saiu na rodada de 23/11/2026: o início das entregas é a chegada na cerca da 1ª parada (M08-15, C-99).

## Na parada · M09

A parada é a unidade, e o pedido é a escolha (C-141). O botão principal conta os pedidos por fazer (Registrar 2 entregas, Registrar 1 entrega) e abre o registro com eles marcados (M10); a não-entrega é a segunda ação: com mais de um pedido por fazer, ela abre a parada inteira (M11-09); com um só, a não-entrega dele (M11-00). O chip da janela fica até o último pedido ter desfecho, e o 1 de 2 registrada entra ao lado dele (M09-01). O mini mapa mostra a cerca da parada e onde o veículo está. Chegou fora da cerca ou da janela: a parada avisa e a torre recebe. O Voltar abre o acompanhamento com a parada em destaque (M07-10, C-145).

Fluxo: Execução · Quadros: 5 · No protótipo: caminho feliz

### Elemento-assinatura

O mini mapa com a cerca de 45 m, as entregas da parada, uma por pedido, e o botão que conta as que faltam.

### Casca

Cabeçalho com Parada N de 10, o voltar (que abre o acompanhamento) e o Mais ações; a barra com as duas ações.

### Semente

Com que dado a tela abre no protótipo:

parada 9: PED-88228 e PED-88229, janela 08:00 a 12:00, chegada 11:31; parada 10 às 12:02.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M09-00 | Na parada | tela | parada 9, chegou às 11:31 | [png](quadros/claro/png/00-tela-na-parada-parada-9-chegou-as-11-31.png) · [html](quadros/claro/html/00-tela-na-parada-parada-9-chegou-as-11-31.html) | [png](quadros/escuro/png/00-tela-na-parada-parada-9-chegou-as-11-31.png) · [html](quadros/escuro/html/00-tela-na-parada-parada-9-chegou-as-11-31.html) |
| M09-01 | Na parada | momento | uma de duas registrada | [png](quadros/claro/png/01-momento-uma-de-duas-registrada.png) · [html](quadros/claro/html/01-momento-uma-de-duas-registrada.html) | [png](quadros/escuro/png/01-momento-uma-de-duas-registrada.png) · [html](quadros/escuro/html/01-momento-uma-de-duas-registrada.html) |
| M09-02 | Na parada | estado | chegou fora da cerca | [png](quadros/claro/png/02-estado-chegou-fora-da-cerca.png) · [html](quadros/claro/html/02-estado-chegou-fora-da-cerca.html) | [png](quadros/escuro/png/02-estado-chegou-fora-da-cerca.png) · [html](quadros/escuro/html/02-estado-chegou-fora-da-cerca.html) |
| M09-03 | Na parada | estado | chegou fora da janela | [png](quadros/claro/png/03-estado-chegou-fora-da-janela.png) · [html](quadros/claro/html/03-estado-chegou-fora-da-janela.html) | [png](quadros/escuro/png/03-estado-chegou-fora-da-janela.png) · [html](quadros/escuro/html/03-estado-chegou-fora-da-janela.html) |
| M09-04 | Na parada | estado | parada fechada pelo embarcado | [png](quadros/claro/png/04-estado-parada-fechada-pelo-embarcado.png) · [html](quadros/claro/html/04-estado-parada-fechada-pelo-embarcado.html) | [png](quadros/escuro/png/04-estado-parada-fechada-pelo-embarcado.png) · [html](quadros/escuro/html/04-estado-parada-fechada-pelo-embarcado.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
