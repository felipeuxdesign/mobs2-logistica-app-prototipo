# Estados e momentos · M12 · Retorno à UO

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M12-00 | Retorno à UO | tela | rumo ao CD Barreiro | o desfecho da última parada abre o retorno; é a tela da perna de volta | fim das entregas às 12:09; chegada na cerca às 12:43; ocioso da volta 10,4 km; o PED-88207 volta pra UO |
| M12-01 | Retorno à UO | momento | chegada na cerca da UO | o veículo entra na cerca da portaria: a chegada registra sozinha, com hora e posição | chegada na UO às 12:43 (mock do app) |
| M12-02 | Chegada na UO | tela | hodômetro e carga a conferir | Concluir a chegada, na M12-01 | hodômetro: 184.075 na saída, 184.217 na chegada; PED-88207 a conferir |
| M12-03 | Chegada na UO | momento | carga conferida | a expedição confere a carga: a linha fica verde e o encerramento libera | carga do PED-88207 conferida às 12:48 (mock do app) |
| M12-04 | Retorno à UO | estado | sem rede, a fila no aparelho | a rede caiu na parada 10: a volta abre com a faixa da fila, que leva à fila (M17); com a rede de volta, ela some (M12-00) | caso rede-caiu: a entrega da parada 10 (12:06) e a saída (12:09) no aparelho; a rede volta às 12:20 |
| M12-05 | Retorno à UO | estado | sem GPS | sem sinal de GPS a chegada não registra sozinha: existe a chegada manual, que sobe marcada | caso chegada-sem-gps: último sinal às 12:40 |
| M12-06 | Retorno à UO | estado | chegada fora da janela | a chegada na cerca da UO passa da janela da rota: o cartão diz por quanto, e o alerta fecha com a duração | caso volta-fora-da-janela: chegada às 13:01; a janela da R-014 fecha às 12:40, com 10 min de tolerância (parametros.json) |
| M12-07 | Chegada na UO | estado | nada a devolver | o dia sem não-entrega: a devolução diz que não tem carga, e o encerramento libera direto | caso nada-a-devolver: as 18 entregas feitas, nenhuma carga volta pra UO |
