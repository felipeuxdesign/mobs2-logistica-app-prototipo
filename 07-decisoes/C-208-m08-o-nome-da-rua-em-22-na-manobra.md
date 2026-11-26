# C-208 · O nome da rua em 22 na manobra

Seção: Telas

## Contexto

M08-00, M08-01, M08-02, M08-03, M08-04, M08-07, M08-09, M08-10, M08-12 e M08-15; M06-02 e M06-03; M12-01 e M12-06; e M14-08, nos dois temas. A spec ou o wireframe dizia: (sem regra). Na manobra, o nome da rua estava em 18/24, pequeno perto da distância, em 28/32. O Piloto 16 mostrou o de antes e o nome maior; o diretor aprovou em 26/11/2026.

## Decisão

O nome da rua passa pra 22/24, na entrelinha de antes: a manobra continua com 124 de altura, e nada embaixo dela sai do lugar. O nome do lugar, na chegada (Chegou) e no pátio, cresce junto: é a mesma peça. O nome que não cabe numa linha quebra em duas, equilibrado (`text-wrap: balance`): a manobra cresce 24, e a faixa e os controles descem junto. No mock, todos os nomes cabem numa linha: cabem cerca de 24 letras, e o mais comprido, Supermercado Boa Vista, tem 22. Nos dois avisos (Recalculando e sem GPS), o título segue em 22/28 e a frase, em 18/24.

## Por quê

A rua é o que o motorista confere na placa: tem que ler de relance, perto da distância. A tinta e o fundo não mudam, e o contraste segue de 5,2:1 a 11,1:1, do pior ao melhor caso, nos dois temas e nos dois materiais.

## Onde aparece

Os 15 quadros, claro e escuro, sem mudança no html: muda o estilo; nos dois avisos (M08-08 e M08-11), a frase leva o 18 dela. As folhas A01 (a lista dos estilos), A02, A08, A12 e A13. A regra 2 da M08. O `app.css` dos quadros. As notas de construção e os componentes. O protótipo, no estilo da manobra e nos dois avisos.
