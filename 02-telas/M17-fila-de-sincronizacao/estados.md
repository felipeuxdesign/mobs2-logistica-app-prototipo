# Estados e momentos · M17 · Fila de sincronização

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M17-00 | Fila de sincronização | tela | sem rede, 2 no aparelho | Ver fila, na faixa da fila (ou no resumo) | a rede cai às 12:05: a entrega da parada 10 (12:06) e a saída (12:09) ficam no aparelho |
| M17-01 | Fila de sincronização | momento | enviando | a rede volta: a fila sobe sozinha, um por vez | a rede volta às 12:20 |
| M17-02 | Fila de sincronização | momento | tudo enviado | a fila esvazia: a faixa some de todas as telas | tudo no servidor às 12:21 |
| M17-03 | Fila de sincronização | estado | um item falhou | um envio falha: o item fica no aparelho, o app tenta de novo sozinho e dá pra tentar agora | caso fila-falhou: a foto do canhoto da parada 10 |
