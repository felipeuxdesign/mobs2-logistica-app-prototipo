# C-152 · O espaçamento do vidro numa régua só

Seção: Casca e quadro (todas as telas)

## Contexto

Todas com vidro. A spec ou o wireframe dizia: (sem regra)

## Decisão

Uma margem e um vão: tudo que flutua fica a 8 da borda e a 12 da peça vizinha, inclusive o velocímetro, que fica a 12 da barra da navegação. Com cabeçalho na tela, os controles do mapa se alinham com o círculo dele, a 16. As barras ficam a 26 do pé, que é a área do indicador (34) menos 8, e o botão de baixo, ou a última linha, fica sempre a 34 do pé: na barra, no painel, na folha e no cartão sobre o mapa. Os quatro acertos: os controles do mapa a 16 com cabeçalho (eram 8); o velocímetro com o topo em 630 (era 600); o botão do cartão sobre o mapa a 34 do pé (eram 42: o cartão flutua a 8 do pé, e a barra dentro dele tem 26 de respiro); e o respiro de 26 no pé de toda folha que flutua (eram 34, 38 ou 40). No toast da M11-11, uma linha só, a 12 do localizar

## Por quê

A revisão de 23/11/2026 mediu cada peça de vidro nos 165 quadros e achou quatro furos na régua: os controles do mapa fora da coluna do cabeçalho, o velocímetro longe da barra, o botão do cartão mais alto que o da barra e um toast passando por cima do controle. Com uma régua só, a peça se constrói uma vez, sem ajuste por tela

## Onde aparece

A01 · M07 · M08 · M10-04 · M14-00 · M16-00 · M04-03 · M05-01 · M11-11
