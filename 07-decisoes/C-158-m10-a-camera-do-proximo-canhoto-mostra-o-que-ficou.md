# C-158 · A câmera do próximo canhoto mostra o que ficou

Seção: Telas

## Contexto

M10, M10-02 e M10-13. A spec ou o wireframe dizia: a foto do canhoto com o guia de enquadramento; a rodada de 23/11/2026 emendou a câmera do próximo pedido (C-142). A câmera do segundo abria igual à primeira, com a mesma cena e só o número trocado no título e no guia, e a foto do segundo canhoto era a do primeiro, girada pro outro lado. O diagnóstico do Claude Code, em 23/11/2026: o motorista acha que a foto não ficou e tira de novo.

## Decisão

Depois do Usar a foto, a câmera do próximo pedido sem canhoto mostra o que ficou, sem toast (M10-13):

- a miniatura do canhoto guardado entra no canto do disparo, à esquerda, com o sinal de conferido; tocar nela abre a foto inteira (M10-08), e o x volta pra câmera;
- a linha de cima do disparo, que tinha a dica, diz Canhoto do PED-88228 guardado, com o check, até o disparo;
- o guia diz o próximo: Agora, o canhoto do PED-88229;
- a cena é a do segundo canhoto, que tem foto própria: a via amarela de outro fornecedor, com o carimbo azul da drogaria, em cima da caixa entregue (`camera-canhoto-2.svg` e `canhoto-2.svg`), às 11:35, com 1,1 MB.

Só na emenda: aberta pelo Fotografar o canhoto ou pelo Tirar outra, a câmera é como a primeira (M10-01).

No Usar a foto, a foto encolhe até a miniatura em 220 ms, na curva da casa, e descobre a câmera do próximo, que já está por baixo; o título, o guia e o pé trocam por dentro: o de agora sai em 120 ms, e o do próximo entra em 180 ms, 40 ms depois. Com o reduzir movimento, a troca é direta. O Usar a foto dá um toque leve no aparelho. Na emenda, o foco vai pro título, e o leitor de tela diz Canhoto do PED-88228 guardado. Agora, o canhoto do PED-88229.; a miniatura é o botão Abrir o canhoto do PED-88228.

A conferência diz o pedido no título (Canhoto 1 de 2 · PED-88228, M10-02), e a pinça e o toque duplo aproximam a foto, nas três câmeras e na foto aberta.

## Por quê

O motorista precisa ver que a foto ficou antes de apontar pro próximo, e o olho dele está no disparo: a confirmação mora ali, na linha que ele já lê, e fica até ele disparar. Um toast cobriria o guia e sumiria num tempo que o motorista não controla, com o celular numa mão e o cliente na porta. A miniatura é a prova e o atalho: dá pra conferir sem sair da câmera. E a foto voando até ela liga uma coisa à outra sem texto.

Duas fotos iguais de longe confundem na miniatura, no comprovante e na torre. Com papel, cor e carimbo diferentes, a miniatura já diz qual é qual; e a tela nunca depende da foto, porque o pedido está no título da câmera, da conferência e da foto aberta, embaixo de cada miniatura e na linha do guardado.

Só na emenda porque é o único caminho em que o motorista não vê o formulário entre uma foto e outra; pelo formulário, as fotos já estão lá. A pinça e o toque duplo servem pra ler a assinatura e a data antes do Usar a foto, e o toque duplo é o caminho de um dedo só.

## Onde aparece

M10-02, M10-13 e, com a foto do segundo canhoto, M10-04 a M10-07. As regras 3, 4, 5, 9, 14 e 16 da M10. As folhas A02 e A07, com as amostras da M10. As fotos `canhoto-2.svg` e `camera-canhoto-2.svg`. A PA-29, a PA-30 e a PA-39.
