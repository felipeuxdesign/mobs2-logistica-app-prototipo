# C-207 · A linha travada sem transparência

Seção: Telas

## Contexto

M05-05, M05-06, M05-07, M05-10, M15-03 e M15-08, nos dois temas. A spec ou o wireframe dizia: (sem regra). A linha de quem não pode entrar na viagem, o veículo ou o auxiliar em outra rota, ficava inteira a 55% de opacidade: o nome lia com 4,0:1 no claro e 5,1:1 no escuro, e o porquê, que é o que o motorista precisa ler, com 2,5:1 e 2,9:1, abaixo do mínimo de 4,5:1. A varredura de contraste dos 338 quadros, de 25/11/2026, achou esse caso só, fora a tecla do iPhone. O Piloto 15 mostrou o de antes, o A (só o porquê inteiro) e o B (sem transparência); o diretor aprovou o B em 26/11/2026.

## Decisão

A linha travada não tem transparência. O nome passa pro `--muted-foreground`, a cor do texto de apoio, como o porquê; o ícone fica no poço neutro, e o cadeado, no lugar do rádio ou da caixa. A linha não responde ao toque. A altura, a ordem da lista e a quebra do porquê em duas linhas não mudam: só a tinta.

## Por quê

A lei do app já pedia: travado diz o porquê, e o porquê tem que ler. O nome e o porquê passam a ler com 6,8:1 no claro e 6,6:1 no escuro, e o travado se reconhece pelo cadeado e pela tinta de apoio, com os papéis de cor que o app já tem. O botão travado, que diz o que falta, é outra peça e fica como está.

## Onde aparece

Os 6 quadros, claro e escuro, sem mudança no html: muda o estilo. A folha A06. O `app.css` dos quadros (a regra da linha travada). Os componentes. O protótipo, no estilo da linha.
