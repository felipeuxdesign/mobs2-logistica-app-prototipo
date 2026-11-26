# C-157 · O botão Paradas no cartão da próxima parada, sem alça

Seção: Telas

## Contexto

M07, M07-02. A spec ou o wireframe dizia: (sem regra). A rodada de 22/11/2026 pôs a alça no cartão da próxima parada, e tocar ou arrastar a alça abria o acompanhamento com a lista no meio (M07-02). Na M07, a alça era o único caminho pra lista: o botão Paradas só existia na barra da navegação (M08).

## Decisão

O cartão da próxima parada fica fixo, sem alça: não arrasta nem muda de altura. No canto de cima, à direita, entra o botão Paradas, a mesma peça da barra da navegação: redondo de 52, o `list` de 26, o fundo `--glass-fill` sem sombra e o nome acessível Paradas. Fica na primeira linha do cartão, a 16 do topo e da direita dele, alinhado em cima com o círculo da parada (na M07-00, de 314 a 366 na largura e de 568 a 620 na altura do quadro). Ele abre o acompanhamento com a lista no meio (M07-02), como na M08.

A alça fica só na lista do acompanhamento, e só muda a altura dela: arrastando, a lista assenta na altura mais perto; um toque passa pra seguinte (recolhida, no meio, aberta e de volta à recolhida). Nenhuma alça abre outra tela.

Com o botão, o nome da parada fica com 64 a menos (226 no lugar de 290): Conveniência Barro Preto e Mercado Santa Efigênia quebram em duas linhas, e o cartão cresce uma linha. Nada corta.

## Por quê

A alça promete que a mesma folha muda de altura; ali ela trocava de tela: o título passava de Rota R-014 pra Acompanhamento, o mapa recuava pra rota inteira e o Cheguei e o Navegar sumiam. O toque virava uma navegação escondida, fácil de acontecer sem querer com o veículo andando, contra a lei "andando, nada toma a tela" (A05).

O botão diz o que faz, tem nome e alvo de 52 (acima dos 48) e só abre com intenção. Fica na metade de baixo da tela, no alcance do polegar, e não disputa com a ação principal, que continua sozinha no pé (o Navegar, de 56): um polegar, uma ação. É a mesma peça da M08, então o motorista aprende uma vez, e o Voltar da parada (M07-10, C-145) continua abrindo o mesmo acompanhamento.

Os outros caminhos: o cartão crescer até virar a lista na mesma folha mistura a próxima parada com o dia inteiro, deixa o Cheguei e o Navegar presos numa folha que muda de altura e refaz seis quadros do acompanhamento; e só o arrasto continua escondido e fere o critério 2.5.7 da WCAG 2.2, que pede um toque simples como alternativa a todo arrasto. É também por esse critério que a alça da lista ganha o toque.

## Onde aparece

M07-00, M07-01, M07-06, M07-08, M07-09, M10-09, M11-07, M11-11, M14-05, M15-02, M15-04, M15-07, M16-02 e M16-03; embaixo da folha, sem mudar o desenho, M14-00 e M16-00. As folhas A02, A07, A12 e A13 (e a A04, embaixo da folha do Mais ações, sem mudar o desenho). As regras 2, 9 e 12 da M07.
