# C-206 · Os três números no cartão da próxima parada

Seção: Telas

## Contexto

M07-00, M07-01, M07-06, M07-08 e M07-09; M12-00 e M12-04; e os quadros em que o cartão aparece depois de um registro ou atrás de uma folha (M10-09, M11-07, M11-11, M14-00, M14-05, M15-02, M15-04, M15-07, M16-00, M16-02 e M16-03), nos dois temas. A spec ou o wireframe dizia: (sem regra). O cartão da próxima parada mostrava a distância e os minutos num chip e a hora de chegada em outro, na letra de 13. A barra da navegação já mostrava os três em números grandes (C-204), mas o cartão, que é a tela de quem dirige sem a navegação, não. O Piloto 14 mostrou o de antes, o A (os três números da barra, no cartão) e o B (os chips maiores); o diretor aprovou o A em 26/11/2026.

## Decisão

O cartão diz a hora de chegada, os minutos e a distância lado a lado, à esquerda, em 24/28, tabulares, no `--foreground`, cada um com o nome embaixo (chegada, min, m ou km), na legenda e no `--muted-foreground`, com 28 entre eles. O atraso, a janela que passa e a refeição prevista continuam em etiqueta, na linha de baixo, a 12. Na pausa, o cartão mostra a chegada prevista (prevista) e a distância, sem os minutos: o tempo só conta com o veículo andando.

O cartão cresce 22 com etiqueta de aviso e 18 sem ela (na M07-00, de 284 pra 306). O mapa continua terminando 28 por baixo do topo do cartão e perde a mesma altura. Na M14-05 e na M15-04, o cartão mais alto encostava num pino: o desenho do mapa sobe 18, e a folga até o cartão fica a de antes. No retorno (M12-00 e M12-04), o mapa cede 18, de 300 pra 282 e, com a faixa da fila, de 240 pra 222, e o desenho sobe 10, pra o CD seguir com folga do pé; o resto da tela fica onde estava. Sem GPS (M12-05), a etiqueta da última posição fica como está: sem sinal, os três números seriam chute.

## Por quê

A hora de chegada é o que o motorista confere contra a janela da parada, e lia em 13, dentro de um chip, com 5,9:1 no claro e 5,8:1 no escuro. Em 24, lê de relance, com 16,7:1 no claro e 14,6:1 no escuro; os nomes embaixo dos números leem de 6,1:1 a 6,9:1. O cartão passa a falar a mesma língua da barra da navegação, e o aviso continua onde o olho já procura, na etiqueta.

## Onde aparece

Os 18 quadros, claro e escuro. As folhas A01 (a lista dos estilos), A02, A04, A07, A12 e A13. As regras 2, 3 e 4 da M07 e a 12 da M12. Os textos da M07, M10, M11, M12, M14, M15 e M16. Os formatos, os componentes e as notas de construção. O `app.css` dos quadros (a peça numeros-do-cartao). O mock (`app.json`, na leitura da M16-02): o `rotulo_da_chegada` é `prevista`, em minúscula, o nome que vai embaixo do número. O protótipo: o cartão da próxima parada, o retorno e o mapa das duas telas.
