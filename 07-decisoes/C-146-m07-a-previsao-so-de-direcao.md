# C-146 · A previsão é só de direção

Seção: Telas

## Contexto

M07. A spec ou o wireframe dizia: a distância, o tempo e a chegada prevista da próxima parada

## Decisão

O chip de distância e tempo conta só o veículo andando. Com pausa prevista antes da chegada, entra o chip da refeição (Refeição 10:45 a 11:15, com a xícara), e a hora da chegada já conta com ela. No quadro, às 10:41: 1,9 km · 20 min, Chega 11:31 e Refeição 10:45 a 11:15 (M07-08); os 20 min são a previsão de 10:41 a 11:31 (50 min) menos os 30 da refeição

## Por quê

O tempo somava a refeição como se fosse estrada: 50 min pra 1,9 km. Separado, o motorista lê quanto falta dirigindo e vê que a chegada já considera a pausa

## Onde aparece

M07-08
