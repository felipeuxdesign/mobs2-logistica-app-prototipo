# C-141 · A parada é a unidade e o pedido é a escolha

Seção: Telas

## Contexto

M09, M10, M11. A spec ou o wireframe dizia: cada pedido é uma entrega; registrar um pedido volta pra parada, e os outros seguem a fazer

## Decisão

A parada é a unidade do registro, e o pedido é a escolha. O botão da parada conta o que falta (Registrar 2 entregas, Registrar 1 entrega) e abre a M10 com os pedidos por fazer marcados; o Não foi possível entregar, com mais de um por fazer, abre a não-entrega da parada inteira, também com eles marcados (M11-09). Desmarcar é a escolha: o pedido desmarcado sai deste registro e segue no outro (a parcial, M10-10; nenhuma marcada, M10-11, leva à não-entrega das duas). O chip da janela fica até o último pedido ter desfecho, e o 1 de 2 registrada entra ao lado dele

## Por quê

Na avaliação do protótipo 1.5, a entrega tinha dois becos: desmarcar tudo deixava um botão apagado pedindo canhoto de entrega que não houve, e a não-entrega era uma por vez, com o app escolhendo o pedido. O motorista pensa na parada: o que entregou ali e o que não entregou. Nenhum caminho da entrega termina em botão apagado sem saída

## Onde aparece

M09-00 · M09-01 · M10-00 · M10-10 · M10-11 · M11-09
