# M17 · Fila de sincronização

## Fila de sincronização · M17

Nada se perde sem rede. O que está no aparelho vem primeiro, o que já subiu depois, na ordem do registro e com a hora do fato. Um item que falha fica, e o que vem depois espera por ele.

Fluxo: Pausa, retorno e encerramento · Quadros: 4 · No protótipo: consulta

### Elemento-assinatura

Os dois grupos, no aparelho e enviados, com o sinal de cada item.

### Casca

Cabeçalho com voltar; sem rede, o aviso de sem rede é o primeiro item, sem pill.

### Semente

Com que dado a tela abre no protótipo:

a rede cai às 12:05 e volta às 12:20: a entrega da parada 10 (12:06) e a saída (12:09) ficam no aparelho.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M17-00 | Fila de sincronização | tela | sem rede, 2 no aparelho | [png](quadros/claro/png/00-tela-sem-rede-2-no-aparelho.png) · [html](quadros/claro/html/00-tela-sem-rede-2-no-aparelho.html) | [png](quadros/escuro/png/00-tela-sem-rede-2-no-aparelho.png) · [html](quadros/escuro/html/00-tela-sem-rede-2-no-aparelho.html) |
| M17-01 | Fila de sincronização | momento | enviando | [png](quadros/claro/png/01-momento-enviando.png) · [html](quadros/claro/html/01-momento-enviando.html) | [png](quadros/escuro/png/01-momento-enviando.png) · [html](quadros/escuro/html/01-momento-enviando.html) |
| M17-02 | Fila de sincronização | momento | tudo enviado | [png](quadros/claro/png/02-momento-tudo-enviado.png) · [html](quadros/claro/html/02-momento-tudo-enviado.html) | [png](quadros/escuro/png/02-momento-tudo-enviado.png) · [html](quadros/escuro/html/02-momento-tudo-enviado.html) |
| M17-03 | Fila de sincronização | estado | um item falhou | [png](quadros/claro/png/03-estado-um-item-falhou.png) · [html](quadros/claro/html/03-estado-um-item-falhou.html) | [png](quadros/escuro/png/03-estado-um-item-falhou.png) · [html](quadros/escuro/html/03-estado-um-item-falhou.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
