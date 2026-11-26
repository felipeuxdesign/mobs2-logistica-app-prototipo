# C-210 · O vidro da folha curta

Seção: Telas

## Contexto

M10-05, no claro. A spec ou o wireframe dizia: (sem regra). A regra do vidro da folha com o véu atrás (o topo mais aberto nos 72 de cima, o pé mais fechado nos 130 de baixo, com 100 de passagem entre os dois) foi escrita pra folha alta. A folha do Quem recebeu com o teclado tem 185 de altura e é a única curta do app (as outras têm de 375 a 658): a passagem não cabia, e o vidro mudava de uma vez a 72 do topo, logo abaixo do título. O fundo saltava de 223 pra 242, em 255, de uma linha pra seguinte, e a folha parecia ter um cabeçalho colado. O diretor perguntou pelo vidro dessa folha em 26/11/2026; o Piloto 17 mostrou o de antes e o arrumado.

## Decisão

A passagem do topo pro pé vale pra folha de qualquer altura: nunca começa antes dos 72 nem fecha antes dos 172, os 100 de sempre (`max(72px, calc(100% - 230px))` e `max(172px, calc(100% - 130px))`). Na folha curta, o vidro fecha aos poucos, do topo até o pé. Na folha alta, a regra dá o mesmo de antes: nos 9 quadros com folha e véu, nos dois temas, nenhum ponto muda. No escuro, o vidro da folha é um tom só; no sólido, a folha não é vidro. O vão de 8 até o teclado e a alça ficam como estão.

## Por quê

O vidro da folha é uma peça só. O título, o rótulo do campo e o fechar continuam acima do mínimo de contraste, com a foto do canhoto passando por baixo: 11,4:1, 13,7:1 e 3,8:1, no pior ponto.

## Onde aparece

A M10-05, no claro (o html não muda: muda o estilo). O `app.css` dos quadros (a regra do véu). A folha A01, no texto da regra do vidro. As notas de construção. O protótipo, no estilo do vidro.
