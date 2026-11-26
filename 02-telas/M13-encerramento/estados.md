# Estados e momentos · M13 · Encerramento

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M13-00 | Encerrar rota | tela | tudo pronto | Ir pro encerramento, na M12-02 | as quatro condições cumpridas às 12:49 |
| M13-01 | Encerrar rota | momento | confirmar | Encerrar a rota: pede confirmação, porque depois nada mais se registra nela | encerrada às 12:50 |
| M13-02 | Resumo da rota | tela | o turno | Encerrar a rota, na M13: o resumo abre sozinho | R-014 encerrada às 12:50: 17 de 18 entregas, 141,8 km, pausa de 38 min, ocioso de 19,6 km |
| M13-03 | Resumo da rota | momento | a linha do tempo | Linha do tempo, no resumo | os eventos do dia, com a hora do fato (viagens.json, alertas.json, mock do app) |
| M13-04 | Resumo da rota | momento | as 10 paradas | As 10 paradas, no resumo, ou tocar no mapa do dia: a tela com o desfecho e a hora de cada parada, irmã da linha do tempo; tocar numa abre a linha dela, como na M07-05 | as 10 paradas da R-014 encerrada: 17 de 18 entregas, a 3 com a PED-88207 não entregue (a hora é a do registro) |
| M13-05 | Encerrar rota | estado | travado | falta condição: o botão diz quantas e a lista diz quais; voltar às entregas segue aberto | caso encerrar-travado: a parada 10 sem desfecho e a carga ainda não conferida |
| M13-06 | Resumo da rota | estado | com fila pendente | encerrar sem rede: o resumo fecha no aparelho e diz o que ainda não subiu | caso encerrar-offline: 2 registros no aparelho |
