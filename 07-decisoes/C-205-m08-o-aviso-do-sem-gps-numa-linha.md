# C-205 · O aviso do sem GPS numa linha

Seção: Telas

## Contexto

M08-08, nos dois temas. A spec ou o wireframe dizia: (sem regra). Sem GPS, a barra da navegação dizia Sem sinal de GPS e, embaixo, A chegada pela cerca espera o sinal. A frase tinha 239 de largura pra um espaço de 230 entre os dois botões: quebrava e deixava a última palavra sozinha, à esquerda, debaixo de um título centralizado. Na revisão do diretor de 25/11/2026, ele perguntou se o estado estava certo e pediu a frase numa linha só, mais direta. O Piloto 13 mostrou o de antes e o novo, nos dois temas.

## Decisão

A frase passa a ser A chegada não registra sozinha: 208 de largura, numa linha, centralizada debaixo do título. A barra do sem GPS fica com 148 de altura (era 164), e o topo dela desce de 654 pra 670. O título, os dois botões e o Cheguei ficam como estão. Na saída sem GPS, que nenhum quadro mostra na navegação, a frase é A saída não registra sozinha.

O conteúdo do estado não muda: sem sinal, a barra não mostra a chegada, os minutos e a distância, porque seriam chute, e oferece o Cheguei (regra 6 da M08).

## Por quê

A frase diz o que muda pro motorista, e o botão logo embaixo é o que ele faz. É a voz das outras telas sem GPS: A saída não vai registrar sozinha (M06-04) e A chegada não vai registrar sozinha (M12-05). Com uma linha a menos, sobra mais mapa.

## Onde aparece

M08-08, claro e escuro. A folha A13, no html: a barra do sem GPS fica fora do recorte, e o png não muda. Os textos da M08. O protótipo, na chegada e na saída sem GPS.
