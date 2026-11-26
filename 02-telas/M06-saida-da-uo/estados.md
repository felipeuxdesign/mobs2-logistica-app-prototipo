# Estados e momentos · M06 · Saída da UO

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M06-00 | Saída da UO | tela | checklist 0 de 2 | Confirmar a equipe, na M05-05 | V-014 no pátio do CD Barreiro, dentro da cerca da portaria; os dois itens do checklist |
| M06-01 | Saída da UO | momento | checklist 2 de 2 | os dois itens marcados | carga conferida e documentos do veículo |
| M06-02 | Saída da UO | momento | saindo do pátio | Iniciar o deslocamento: a navegação abre; a saída ainda não registrou | V-014 andando devagar dentro da cerca, rumo à portaria |
| M06-03 | Saída da UO | momento | saída registrada | o veículo cruzou a cerca da portaria | saida_uo às 06:42, cerca da portaria do CD Barreiro (viagens.json) |
| M06-04 | Saída da UO | estado | sem GPS | sem sinal de GPS a saída não registra sozinha: existe a saída manual, que sobe marcada | caso saida-sem-gps |
