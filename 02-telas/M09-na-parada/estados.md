# Estados e momentos · M09 · Na parada

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M09-00 | Na parada | tela | parada 9, chegou às 11:31 | Abrir a parada, no cartão de chegada da M08; ou Cheguei, na M07 | parada 9 · 2 entregas · janela 08:00 a 12:00 · chegada 11:31 |
| M09-01 | Na parada | momento | uma de duas registrada | registrar uma entrega e voltar pra parada: a outra segue a fazer, o botão conta a que falta, e a janela continua à vista | PED-88228 entregue às 11:36; PED-88229 a fazer |
| M09-02 | Na parada | estado | chegou fora da cerca | a chegada foi registrada pelo Cheguei, longe da cerca: a parada mostra e a torre recebe como exceção | caso chegada-fora-da-cerca: 600 m, às 11:26 |
| M09-03 | Na parada | estado | chegou fora da janela | chegou depois da janela do local: a parada avisa e a entrega segue (a torre vê a entrega fora da janela) | parada 10: janela até 12:00, chegada 12:02 |
| M09-04 | Na parada | estado | parada fechada pelo embarcado | a parada fechou pelo embarcado: a tela diz a hora em que fechou e que ficou sem evidência; a barra troca o Registrar entrega por Ver o registro, que abre a parada no acompanhamento (M07-02), e Registrar mesmo assim | caso coleta-pelo-embarcado: a parada 9, Drogaria Centro Sul: chegou às 11:31 e fechou pelo embarcado às 11:34; PED-88228 e PED-88229 entregues, sem evidência |
