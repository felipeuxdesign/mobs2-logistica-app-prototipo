# C-137 · Reprogramada

Seção: Telas

## Contexto

M04. A spec ou o wireframe dizia: O wireframe marca a rota reprogramada no rodapé do cartão ("Publicada pela torre às 06:12 · reprogramada"); a web cancela a viagem (T08-05 a T08-07) e diz que o app recebe a cancelada sem o motivo; a spec não fala da localização negada nem da agenda que não carrega

## Decisão

Reprogramada: um aviso no cartão diz o que mudou e quando, e o rodapé diz quem (M04-14). Cancelada: a rota fica na agenda com a etiqueta neutra da web, o aviso e a barra desligada, sem o motivo (M04-15). Sem a localização: a rota não começa, e a barra leva aos ajustes do celular (M04-16). A agenda que não carrega diz o que houve e deixa tentar de novo (M04-17)

## Por quê

Quem vai sair precisa ver o que mudou antes de sair, não só que mudou. A cancelada não some: o que some sem explicação vira ligação pra torre. É a posição que registra a saída, as chegadas e a pausa (D-14): sem ela a rota não fecha; e, negada, só o celular devolve a permissão

## Onde aparece

M04-14 · M04-15 · M04-16 · M04-17
