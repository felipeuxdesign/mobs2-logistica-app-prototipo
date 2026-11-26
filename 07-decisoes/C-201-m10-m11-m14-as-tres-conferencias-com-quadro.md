# C-201 · As três conferências com quadro, e a origem da não-entrega numa linha

Seção: Telas

## Contexto

M10-02, M11-12, M11-13, M14-10 e M09. A spec ou o wireframe dizia: a foto com o guia de enquadramento; a regra 4 da M10 manda a foto passar pela conferência nas três câmeras (o canhoto, a não-entrega e a ocorrência), mas só a do canhoto tinha quadro (M10-02). A da situação, a da fachada e a da ocorrência ficavam no endereço da câmera (M11-03, M11-04 e M14-03), com as perguntas que o protótipo escreveu sem desenho (PA-29): "Dá pra ver o que impediu a entrega?", "Dá pra ver a frente do local, com o nome?" e "Dá pra ver o problema no veículo?". Na conferência, sem o guia, o título e a pergunta ficavam direto em cima da foto. E a origem da não-entrega pelo app, embaixo do pedido na M09, "app · com fotos da situação e da fachada", tinha 273 de largura onde cabem 270 e quebrava.

## Decisão

As três conferências ganham quadro, cada uma com o seu `?ref=`: a da situação (M11-12) e a da fachada (M11-13), às 08:09, e a da ocorrência (M14-10), às 09:46, logo depois da câmera de cada uma. É a tela da M10-02, com a cena da câmera, sem o guia e sem o flash:

- o título diz de quem é a foto: Foto da situação · PED-88207, Foto da fachada · PED-88207 e Foto da ocorrência · R-014. Na parada inteira (M11-09), com mais de um pedido marcado, ele conta os pedidos (Foto da situação · 2 pedidos), porque a mesma foto vai pra todos;
- a pergunta diz o que a foto tem que mostrar, no molde da do canhoto (A assinatura e a data aparecem?): O que impediu a entrega aparece?, A frente do local e o nome aparecem? e O problema no veículo aparece?;
- o apoio é o mesmo (Se ficou tremida ou cortada, tire outra), com o Tirar outra e o Usar a foto;
- o topo da foto, de 0 a 160, leva o véu da câmera (o preto de 45%, o mesmo de fora do guia), nas quatro conferências, a M10-02 também. A foto aberta pela miniatura (M10-08) não muda.

A origem da não-entrega pelo app passa a "app · com situação e fachada" (195 de 270), e "app · sem foto" no motivo que não pede foto.

## Por quê

A regra valia pras três, e só uma tinha desenho: quem constrói ia inventar a tela das outras duas, e o palco não tinha como mostrá-las. A pergunta do canhoto já tinha a forma certa: o que tem que aparecer, respondido com sim ou não de relance. "Dá pra ver" pergunta da vista de quem olha, não da foto.

O título com o pedido é o da C-158: o motorista confere de quem é a foto antes de usar. O véu é o da câmera: sem ele, uma foto clara (a parede branca, a fachada no sol) apagava o título e a pergunta, que são brancos. E a origem é uma linha embaixo do pedido: quebrada em duas, empurrava a lista.

## Onde aparece

M10-02, M11-12, M11-13 e M14-10, nos dois temas. A regra 4 da M10, a 3 da M11, a 5 da M14 e a 10 da M09. Os textos da M11 e da M14. O `casos.json` (o caso ocorrencia-veiculo e o Cliente ausente da PED-88207) e o `relogio` do `app.json`. A PA-28 e a PA-29. As notas de construção (a câmera). A ordem da coluna no `palco.md`.
