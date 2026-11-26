# M15 · Mais ações · as trocas

Esta linha junta 3 telas, cada uma começando no quadro que leva o nome dela: Trocar veículo (M15-00), Trocar auxiliar (M15-03) e Trocar motorista (M15-05).

## Trocar veículo · M15

Quem sai, o motivo em chips (um toque), quem entra e o hodômetro do que sai. Vale na hora e o km da viagem soma os dois veículos.

Fluxo: Ações durante a rota · Quadros: 3 · No protótipo: ação, no Mais ações

### Elemento-assinatura

Os motivos em chips e o veículo que entra, só do modelo da rota.

### Casca

Cabeçalho com fechar; Trocar pro V-017 no dock.

### Semente

Com que dado a tela abre no protótipo:

base.json: V-017 e V-019 livres no pátio; hodômetro 184.203 às 11:20 (aovivo.json).

## Trocar auxiliar · M15-03

Quem sai e quem entra, ou seguir sem auxiliar. O que já foi registrado fica com a equipe de antes. Trocou, a rota segue, e o toast diz quem entrou (M15-04).

Fluxo: Ações durante a rota · Quadros: 3 · No protótipo: ação, no Mais ações

### Elemento-assinatura

A lista de quem pode entrar, com os travados e o seguir sem auxiliar.

### Casca

Cabeçalho com fechar; o botão diz quem entra.

### Semente

Com que dado a tela abre no protótipo:

programacao.json: 30125 livre; 30137 na R-031 a partir das 12:00; 30148 e 30163 em viagem.

## Trocar motorista · M15-05

Quem assume entra com a credencial dele, não com PIN. A viagem continua de onde parou; a atribuição segue quem estava com a viagem no instante do fato.

Fluxo: Ações durante a rota · Quadros: 4 · No protótipo: ação, no Mais ações

### Elemento-assinatura

O que fica com a viagem, a credencial de quem assume e como fica a atribuição.

### Casca

Cabeçalho com fechar; Assumir a viagem no dock.

### Semente

Com que dado a tela abre no protótipo:

20461 - Josué Martins assume às 11:43, depois da parada 9.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M15-00 | Trocar veículo | tela | motivo e destino | [png](quadros/claro/png/00-tela-trocar-veiculo-motivo-e-destino.png) · [html](quadros/claro/html/00-tela-trocar-veiculo-motivo-e-destino.html) | [png](quadros/escuro/png/00-tela-trocar-veiculo-motivo-e-destino.png) · [html](quadros/escuro/html/00-tela-trocar-veiculo-motivo-e-destino.html) |
| M15-01 | Trocar veículo | momento | pronta | [png](quadros/claro/png/01-momento-pronta.png) · [html](quadros/claro/html/01-momento-pronta.html) | [png](quadros/escuro/png/01-momento-pronta.png) · [html](quadros/escuro/html/01-momento-pronta.html) |
| M15-02 | Trocar veículo | momento | registrada | [png](quadros/claro/png/02-momento-registrada.png) · [html](quadros/claro/html/02-momento-registrada.html) | [png](quadros/escuro/png/02-momento-registrada.png) · [html](quadros/escuro/html/02-momento-registrada.html) |
| M15-03 | Trocar auxiliar | tela | quem sai e quem entra | [png](quadros/claro/png/03-tela-trocar-auxiliar-quem-sai-e-quem-entra.png) · [html](quadros/claro/html/03-tela-trocar-auxiliar-quem-sai-e-quem-entra.html) | [png](quadros/escuro/png/03-tela-trocar-auxiliar-quem-sai-e-quem-entra.png) · [html](quadros/escuro/html/03-tela-trocar-auxiliar-quem-sai-e-quem-entra.html) |
| M15-04 | Trocar auxiliar | momento | registrada | [png](quadros/claro/png/04-momento-registrada.png) · [html](quadros/claro/html/04-momento-registrada.html) | [png](quadros/escuro/png/04-momento-registrada.png) · [html](quadros/escuro/html/04-momento-registrada.html) |
| M15-05 | Trocar motorista | tela | quem assume | [png](quadros/claro/png/05-tela-trocar-motorista-quem-assume.png) · [html](quadros/claro/html/05-tela-trocar-motorista-quem-assume.html) | [png](quadros/escuro/png/05-tela-trocar-motorista-quem-assume.png) · [html](quadros/escuro/html/05-tela-trocar-motorista-quem-assume.html) |
| M15-06 | Trocar motorista | momento | teclado na senha | [png](quadros/claro/png/06-momento-teclado-na-senha.png) · [html](quadros/claro/html/06-momento-teclado-na-senha.html) | [png](quadros/escuro/png/06-momento-teclado-na-senha.png) · [html](quadros/escuro/html/06-momento-teclado-na-senha.html) |
| M15-07 | Trocar motorista | momento | assumida | [png](quadros/claro/png/07-momento-assumida.png) · [html](quadros/claro/html/07-momento-assumida.html) | [png](quadros/escuro/png/07-momento-assumida.png) · [html](quadros/escuro/html/07-momento-assumida.html) |
| M15-08 | Trocar auxiliar | estado | seguir sem auxiliar | [png](quadros/claro/png/08-estado-seguir-sem-auxiliar.png) · [html](quadros/claro/html/08-estado-seguir-sem-auxiliar.html) | [png](quadros/escuro/png/08-estado-seguir-sem-auxiliar.png) · [html](quadros/escuro/html/08-estado-seguir-sem-auxiliar.html) |
| M15-09 | Trocar motorista | estado | senha não confere | [png](quadros/claro/png/09-estado-senha-nao-confere.png) · [html](quadros/claro/html/09-estado-senha-nao-confere.html) | [png](quadros/escuro/png/09-estado-senha-nao-confere.png) · [html](quadros/escuro/html/09-estado-senha-nao-confere.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
