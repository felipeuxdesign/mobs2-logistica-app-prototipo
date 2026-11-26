# M13 · Encerramento

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Encerrar rota (M13-00) e Resumo da rota (M13-02).

## Encerrar rota · M13

As condições pra encerrar, cada uma com o que falta. O botão diz quantas faltam; voltar às entregas segue aberto e nada do que foi registrado reabre. A fila avisa, mas não trava: o encerramento é local e sobe depois.

Fluxo: Pausa, retorno e encerramento · Quadros: 3 · No protótipo: caminho feliz

### Elemento-assinatura

A lista das quatro condições com o sinal de cada uma.

### Casca

Cabeçalho com as etapas em Encerrada; confirmação antes de fechar.

### Semente

Com que dado a tela abre no protótipo:

as quatro condições às 12:49; encerrada às 12:50; o caso travado com a parada 10 sem desfecho.

## Resumo da rota · M13-02

O turno em quatro números e, logo embaixo, as duas entradas: a linha do tempo, com os mesmos eventos e a hora do fato que a torre lê na Gestão de viagens, e as 10 paradas, com o desfecho de cada uma (M13-04). Depois, o mapa do dia, que também abre as paradas, e o km. Custo não aparece: é leitura de gestão.

Fluxo: Pausa, retorno e encerramento · Quadros: 4 · No protótipo: caminho feliz

### Elemento-assinatura

Os quatro indicadores, a linha do tempo e as 10 paradas do dia.

### Casca

Cabeçalho grande, sem voltar; Voltar ao início no dock. A linha do tempo e as 10 paradas são duas telas irmãs, com voltar.

### Semente

Com que dado a tela abre no protótipo:

17 de 18 entregas, 141,8 km, 5h23 em rota, pausa de 38 min, ocioso de 19,6 km.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M13-00 | Encerrar rota | tela | tudo pronto | [png](quadros/claro/png/00-tela-encerrar-rota-tudo-pronto.png) · [html](quadros/claro/html/00-tela-encerrar-rota-tudo-pronto.html) | [png](quadros/escuro/png/00-tela-encerrar-rota-tudo-pronto.png) · [html](quadros/escuro/html/00-tela-encerrar-rota-tudo-pronto.html) |
| M13-01 | Encerrar rota | momento | confirmar | [png](quadros/claro/png/01-momento-confirmar.png) · [html](quadros/claro/html/01-momento-confirmar.html) | [png](quadros/escuro/png/01-momento-confirmar.png) · [html](quadros/escuro/html/01-momento-confirmar.html) |
| M13-02 | Resumo da rota | tela | o turno | [png](quadros/claro/png/02-tela-resumo-da-rota-o-turno.png) · [html](quadros/claro/html/02-tela-resumo-da-rota-o-turno.html) | [png](quadros/escuro/png/02-tela-resumo-da-rota-o-turno.png) · [html](quadros/escuro/html/02-tela-resumo-da-rota-o-turno.html) |
| M13-03 | Resumo da rota | momento | a linha do tempo | [png](quadros/claro/png/03-momento-a-linha-do-tempo.png) · [html](quadros/claro/html/03-momento-a-linha-do-tempo.html) | [png](quadros/escuro/png/03-momento-a-linha-do-tempo.png) · [html](quadros/escuro/html/03-momento-a-linha-do-tempo.html) |
| M13-04 | Resumo da rota | momento | as 10 paradas | [png](quadros/claro/png/04-momento-as-10-paradas.png) · [html](quadros/claro/html/04-momento-as-10-paradas.html) | [png](quadros/escuro/png/04-momento-as-10-paradas.png) · [html](quadros/escuro/html/04-momento-as-10-paradas.html) |
| M13-05 | Encerrar rota | estado | travado | [png](quadros/claro/png/05-estado-travado.png) · [html](quadros/claro/html/05-estado-travado.html) | [png](quadros/escuro/png/05-estado-travado.png) · [html](quadros/escuro/html/05-estado-travado.html) |
| M13-06 | Resumo da rota | estado | com fila pendente | [png](quadros/claro/png/06-estado-com-fila-pendente.png) · [html](quadros/claro/html/06-estado-com-fila-pendente.html) | [png](quadros/escuro/png/06-estado-com-fila-pendente.png) · [html](quadros/escuro/html/06-estado-com-fila-pendente.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
