# M05 · Pré-rota

Esta linha junta 3 telas, cada uma começando no quadro que leva o nome dela: Preview da rota (M05-00), Selecionar veículo (M05-02) e Selecionar equipe (M05-05).

## Preview da rota · M05

O dia inteiro antes de sair: o traçado previsto pelas ruas, as paradas (as próximas demais viram um grupo), a UO e o resumo do plano. As 10 paradas abrem numa folha, com o horário previsto e a janela de cada uma.

Fluxo: Atividades e pré-rota · Quadros: 2 · No protótipo: caminho feliz

### Elemento-assinatura

O mapa do previsto com o grupo 4 a 5 e o km calculado.

### Casca

Cabeçalho com voltar e o nome da rota; Escolher o veículo no dock.

### Semente

Com que dado a tela abre no protótipo:

rotas.json: R-014, 10 locais, 142,0 km calculado, pausa de 10:45 a 11:15.

## Selecionar veículo · M05-02

Só os veículos do modelo da rota (VUC 3/4) do CD Barreiro, com o previsto na escala já marcado. O hodômetro vem do último registro; fora da conta, pede justificativa. Escolher outro vale pra esta viagem e pede o hodômetro dele. Veículo em outra viagem trava, com quem está nele.

Fluxo: Atividades e pré-rota · Quadros: 6 · No protótipo: caminho feliz

### Elemento-assinatura

A lista com o previsto marcado e o hodômetro de saída embaixo.

### Casca

Cabeçalho com voltar; a lista e o campo, sem busca (ela aparece com 8 ou mais); Confirmar o veículo no dock.

### Semente

Com que dado a tela abre no protótipo:

base.json: V-014, V-017 e V-019; hodômetro 184.075 na chegada de 16/09 às 12:27.

## Selecionar equipe · M05-05

O motorista é quem entrou; o auxiliar da escala vem marcado. Quem está em outra viagem aparece travado, com onde está. Dá pra seguir sem auxiliar.

Fluxo: Atividades e pré-rota · Quadros: 3 · No protótipo: caminho feliz

### Elemento-assinatura

O auxiliar da escala marcado e os de outras rotas travados.

### Casca

Cabeçalho com voltar; sem busca com 5 auxiliares (ela aparece com 8 ou mais).

### Semente

Com que dado a tela abre no protótipo:

base.json e programacao.json: 30112 na escala; 30125 livre; 30137 na R-031; 30148 na R-008; 30163 na R-022.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M05-00 | Preview da rota | tela | o traçado inteiro | [png](quadros/claro/png/00-tela-preview-da-rota-o-tracado-inteiro.png) · [html](quadros/claro/html/00-tela-preview-da-rota-o-tracado-inteiro.html) | [png](quadros/escuro/png/00-tela-preview-da-rota-o-tracado-inteiro.png) · [html](quadros/escuro/html/00-tela-preview-da-rota-o-tracado-inteiro.html) |
| M05-01 | Preview da rota | momento | as 10 paradas abertas | [png](quadros/claro/png/01-momento-as-10-paradas-abertas.png) · [html](quadros/claro/html/01-momento-as-10-paradas-abertas.html) | [png](quadros/escuro/png/01-momento-as-10-paradas-abertas.png) · [html](quadros/escuro/html/01-momento-as-10-paradas-abertas.html) |
| M05-02 | Selecionar veículo | tela | o previsto marcado | [png](quadros/claro/png/02-tela-selecionar-veiculo-o-previsto-marcado.png) · [html](quadros/claro/html/02-tela-selecionar-veiculo-o-previsto-marcado.html) | [png](quadros/escuro/png/02-tela-selecionar-veiculo-o-previsto-marcado.png) · [html](quadros/escuro/html/02-tela-selecionar-veiculo-o-previsto-marcado.html) |
| M05-03 | Selecionar veículo | momento | outro veículo | [png](quadros/claro/png/03-momento-outro-veiculo.png) · [html](quadros/claro/html/03-momento-outro-veiculo.html) | [png](quadros/escuro/png/03-momento-outro-veiculo.png) · [html](quadros/escuro/html/03-momento-outro-veiculo.html) |
| M05-04 | Selecionar veículo | momento | teclado no hodômetro | [png](quadros/claro/png/04-momento-teclado-no-hodometro.png) · [html](quadros/claro/html/04-momento-teclado-no-hodometro.html) | [png](quadros/escuro/png/04-momento-teclado-no-hodometro.png) · [html](quadros/escuro/html/04-momento-teclado-no-hodometro.html) |
| M05-05 | Selecionar equipe | tela | o auxiliar da escala | [png](quadros/claro/png/05-tela-selecionar-equipe-o-auxiliar-da-escala.png) · [html](quadros/claro/html/05-tela-selecionar-equipe-o-auxiliar-da-escala.html) | [png](quadros/escuro/png/05-tela-selecionar-equipe-o-auxiliar-da-escala.png) · [html](quadros/escuro/html/05-tela-selecionar-equipe-o-auxiliar-da-escala.html) |
| M05-06 | Selecionar equipe | momento | dois auxiliares | [png](quadros/claro/png/06-momento-dois-auxiliares.png) · [html](quadros/claro/html/06-momento-dois-auxiliares.html) | [png](quadros/escuro/png/06-momento-dois-auxiliares.png) · [html](quadros/escuro/html/06-momento-dois-auxiliares.html) |
| M05-07 | Selecionar equipe | momento | sem auxiliar | [png](quadros/claro/png/07-momento-sem-auxiliar.png) · [html](quadros/claro/html/07-momento-sem-auxiliar.html) | [png](quadros/escuro/png/07-momento-sem-auxiliar.png) · [html](quadros/escuro/html/07-momento-sem-auxiliar.html) |
| M05-08 | Selecionar veículo | estado | hodômetro fora da conta | [png](quadros/claro/png/08-estado-hodometro-fora-da-conta.png) · [html](quadros/claro/html/08-estado-hodometro-fora-da-conta.html) | [png](quadros/escuro/png/08-estado-hodometro-fora-da-conta.png) · [html](quadros/escuro/html/08-estado-hodometro-fora-da-conta.html) |
| M05-09 | Selecionar veículo | estado | teclado na justificativa | [png](quadros/claro/png/09-estado-teclado-na-justificativa.png) · [html](quadros/claro/html/09-estado-teclado-na-justificativa.html) | [png](quadros/escuro/png/09-estado-teclado-na-justificativa.png) · [html](quadros/escuro/html/09-estado-teclado-na-justificativa.html) |
| M05-10 | Selecionar veículo | estado | veículo em outra viagem | [png](quadros/claro/png/10-estado-veiculo-em-outra-viagem.png) · [html](quadros/claro/html/10-estado-veiculo-em-outra-viagem.html) | [png](quadros/escuro/png/10-estado-veiculo-em-outra-viagem.png) · [html](quadros/escuro/html/10-estado-veiculo-em-outra-viagem.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
