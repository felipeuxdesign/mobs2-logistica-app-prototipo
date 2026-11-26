# Estados e momentos · M07 · Em deslocamento

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M07-00 | Em deslocamento | tela | rumo à parada 9 | Retomar as entregas às 11:20; é pra cá que o app volta depois de cada parada | V-014 às 11:21 (aovivo.json): 14 de 18, próxima a 9, chegada estimada 11:31, 6 min de atraso |
| M07-01 | Em deslocamento | momento | cheguei longe da parada | Cheguei a mais de 300 m da cerca: pede confirmação, com o Ainda não cheguei em destaque; a distância do aviso é a do cartão, e a chegada vai pra torre como exceção (C-148) | V-014 a 600 m da parada 9 às 11:26 |
| M07-02 | Acompanhamento | tela | lista de paradas no meio | o botão Paradas, no cartão da próxima parada (M07) ou na barra da navegação (M08): a lista abre no meio | as 10 paradas às 11:22: 1 a 8 com desfecho (a 3 com a não-entrega), a 9 próxima, a 10 passa da janela |
| M07-03 | Acompanhamento | momento | lista de paradas recolhida | arrastar a alça pra baixo, ou um toque nela com a lista aberta: a lista recolhe e o mapa fica grande | mesmo dado |
| M07-04 | Acompanhamento | momento | lista de paradas aberta | arrastar a alça pra cima, ou um toque nela com a lista no meio: a lista inteira | as 10 paradas |
| M07-05 | Acompanhamento | momento | parada tocada no mapa | tocar na parada 3: o mapa centra nela e a lista abre a linha dela, com o Registrou errado? Fale com a torre. (o app não corrige registro feito, C-149) | parada 3: PED-88206 entregue às 08:06, PED-88207 não entregue às 08:09 |
| M07-06 | Em deslocamento | estado | a próxima passa da janela | a chegada estimada cai depois da janela do local | parada 10: janela até 12:00, chegada estimada 12:02 (a T08 avisa que a 10 passa da janela) |
| M07-07 | Acompanhamento | estado | parada 4 fechada pelo embarcado | uma parada fechou pelo embarcado: a marca fica ao lado do desfecho na lista, pro motorista não procurar o que já está resolvido | caso coleta-pelo-embarcado: a parada 4, Padaria Pão de Minas: 3 de 3 entregues pelo embarcado, às 08:31 |
| M07-08 | Em deslocamento | estado | antes da refeição prevista | a pausa prevista cai antes da chegada: os minutos contam só o veículo andando, entra a etiqueta da refeição, com a xícara, e a hora da chegada já conta com ela (C-146) | caso antes-da-refeicao: às 10:41, saindo da parada 8, rumo à 9: 1,9 km · 20 min, chega 11:31; a refeição prevista das 10:45 às 11:15 (rotas.json); os 20 min são a previsão de 10:41 a 11:31 (50 min) menos os 30 da refeição |
| M07-09 | Em deslocamento | estado | parado, perto da hora da refeição | com o veículo parado, de 10 min antes da pausa prevista até o fim da janela dela, o cartão troca a etiqueta pela faixa da refeição, com o Iniciar pausa, que abre a pausa já em Refeição, correndo (M16-01); andando, a faixa não aparece (C-147) | caso parado-perto-da-refeicao: às 10:44, parado na parada 8, antes da refeição prevista das 10:45 às 11:15 (30 min) |
| M07-10 | Acompanhamento | estado | na parada, depois do Voltar | Voltar, na parada (M09): o acompanhamento abre com a lista no meio e a parada em destaque; um toque na linha volta pra parada, e o Voltar daqui abre Atividades do dia (C-145) | parada 9: chegou às 11:31, 2 por registrar, às 11:32 |
