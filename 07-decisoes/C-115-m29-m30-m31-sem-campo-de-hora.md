# C-115 · Sem campo de hora

Seção: Telas

## Contexto

M15, M15-03, M15-05. A spec ou o wireframe dizia: O auxiliar troca com a "Hora da troca" digitada (10:42), que "entra no Boletim de viagem e separa a responsabilidade das entregas"

## Decisão

Sem campo de hora: a troca vale na hora em que é registrada, com a posição do aparelho, e é essa hora que vai pro Log e pro Boletim

## Por quê

A troca vale na hora (D-20). Uma hora digitada deixaria registrar a troca no passado e passar pra outro o que já foi apontado, que a troca não pode reabrir
