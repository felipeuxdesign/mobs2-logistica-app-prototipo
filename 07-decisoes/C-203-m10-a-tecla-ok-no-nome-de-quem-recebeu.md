# C-203 · A tecla OK no nome de quem recebeu

Seção: Telas

## Contexto

M10-05, nos dois temas. A spec ou o wireframe dizia: (sem regra); a C-143 pôs na tecla de retorno do nome o seguinte, em cinza. Na revisão do diretor de 25/11/2026, a pergunta foi como a pessoa fecha o teclado, depois de escrever o nome, pra assinar. O seguinte promete outro campo, e depois do nome vem o papel. O Piloto 11 mostrou o de hoje e o OK lado a lado, nos dois temas.

## Decisão

No Nome de quem recebeu, a tecla de retorno diz OK, em azul com a letra branca: é a tecla de concluir do teclado do iPhone, #007AFF no claro e #0A84FF no escuro. Ela fecha o teclado e devolve o papel pra assinar. O azul fica fora dos tokens, como o resto do teclado (notas de construção).

A folha não muda: o campo, o X e a folha que sobe com o teclado ficam como estão. Sem botão OK na folha: ele repetiria a tecla e ficaria perto do X, que fecha a folha inteira.

Na A06, a peça do teclado ganha a tecla de retorno: o seguinte, cinza, quando vem outro campo, e o OK, azul, quando a digitação acaba.

No celular de verdade, o campo pede ao sistema a tecla de concluir: no iPhone, o OK azul; no Android, o sinal de confirmar do teclado.

## Por quê

A tecla de retorno diz o que faz (leis, O teclado nunca cobre a ação): com o OK, a pessoa sabe que a digitação acabou e que o papel volta. É o que o iPhone mostra no fim da digitação, e o azul é dele, não do app.

O iPhone também pinta de azul o ir do login (M01) e o buscar dos motivos (M11-01). Os dois ficam em cinza, como estão: não entraram nesta decisão.

## Onde aparece

M10-05, claro e escuro. O `app.css` dos quadros (a peça teclado-ok). A folha A06 (a tecla de retorno). A regra 7 da M10, os estados, o movimento e o caso da M10-05 no mock. As notas de construção (o teclado e a folha Quem recebeu, e a tecla na lista do que fica fora dos tokens), o `componentes.md` e o `prototipo.md`. A C-143, revista.
