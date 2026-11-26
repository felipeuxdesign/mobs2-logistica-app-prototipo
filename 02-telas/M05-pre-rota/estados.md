# Estados e momentos · M05 · Pré-rota

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M05-00 | Preview da rota | tela | o traçado inteiro | Iniciar a pré-rota, na M04 | R-014 (rotas.json): 10 locais, 142,0 km calculado, 06:00 a 12:40, pausa 10:45 a 11:15 |
| M05-01 | Preview da rota | momento | as 10 paradas abertas | Ver as 10 paradas | locais da R-014 com horário previsto e janela (rotas.json) |
| M05-02 | Selecionar veículo | tela | o previsto marcado | Escolher o veículo, na M05 | escala: V-014; os VUC 3/4 do CD Barreiro (base.json); hodômetro do último registro |
| M05-03 | Selecionar veículo | momento | outro veículo | tocar em outro veículo: o previsto deixa de valer pra esta viagem e o hodômetro é o do escolhido | caso outro-veiculo: o V-017 no lugar do V-014 |
| M05-04 | Selecionar veículo | momento | teclado no hodômetro | tocar no campo do hodômetro: o teclado numérico do iPhone sobe e a barra de ação sobe com ele, com o campo em foco à vista | caso outro-veiculo: o V-017 escolhido, ainda sem hodômetro no sistema |
| M05-05 | Selecionar equipe | tela | o auxiliar da escala | Confirmar o veículo, na M05-02 | escala: 30112 - Tiago Silva; quem está em outra viagem no horário aparece travado |
| M05-06 | Selecionar equipe | momento | dois auxiliares | marcar mais um (seleção múltipla, caixa no fim) | Tiago Silva e Bruno Costa |
| M05-07 | Selecionar equipe | momento | sem auxiliar | desmarcar o da escala | rota sem auxiliar, como a escala permite |
| M05-08 | Selecionar veículo | estado | hodômetro fora da conta | mais de 50 km de diferença do último registro pede justificativa | caso hodometro-fora: 184.175 contra 184.075 |
| M05-09 | Selecionar veículo | estado | teclado na justificativa | tocar no campo da justificativa: o teclado do iPhone sobe e a barra de ação sobe com ele | caso hodometro-fora: os mesmos 184.175 contra 184.075 |
| M05-10 | Selecionar veículo | estado | veículo em outra viagem | veículo ocupado aparece, mas não é selecionável | caso v017-em-viagem: com 20486 - Marcos Leal |
