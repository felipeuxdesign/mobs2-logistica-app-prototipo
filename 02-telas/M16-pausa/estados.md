# Estados e momentos · M16 · Pausa

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M16-00 | Iniciar pausa | tela | os três tipos | Iniciar pausa, no Mais ações (M14) | pausa prevista da R-014: 10:45 às 11:15 (rotas.json); a refeição começou às 10:42 (viagens.json) |
| M16-01 | Em pausa | tela | a pausa correndo | tocar num tipo, na M16: a pausa começa na hora | refeição desde 10:42; 18 min às 11:00 |
| M16-02 | Em pausa | momento | a barra nas outras telas | voltar pra rota com a pausa aberta: a barra fica em cima de toda tela da execução | refeição desde 10:42; 23 min às 11:05 |
| M16-03 | Em pausa | momento | retomada | Retomar as entregas: a pausa fecha com a duração e o app volta pra próxima parada | pausa de 10:42 a 11:20, 38 min (viagens.json) |
| M16-04 | Em pausa | estado | passou da prevista | a pausa passa do fim previsto: o tempo fica âmbar e o app diz até quando vai a tolerância | prevista até 11:15; tolerância de 10 min da janela do CD Barreiro pro VUC 3/4 (parametros.json); 11:18 |
| M16-05 | Em pausa | estado | fora da janela | a pausa passa da tolerância: o tempo fica vermelho, e o alerta chega na torre e no app ao mesmo tempo | caso pausa-fora-da-janela: prevista até 11:15, tolerância até 11:25 (parametros.json); 11:31, ainda em pausa |
