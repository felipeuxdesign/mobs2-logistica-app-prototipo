# Movimento · M12 · Retorno à UO

O que se move nesta tela, com as regras de `03-design-system/movimento.md` (uma curva, três durações e o veículo linear). Com o reduzir movimento do sistema, tudo vira troca direta.

| O que move | Duração | Curva | Como | Onde |
|---|---|---|---|---|
| Aviso entra | 220 ms | ease | o que está em volta desliza pra abrir o espaço; o aviso, ou o erro embaixo do campo, aparece subindo 8, em 180 ms, 40 ms depois | M12-05 · M12-06 · M12-02 · M12-03 · M12-07 |
| Mapa recentra | 220 ms | ease | pan e zoom juntos | tocar numa parada ou no localizar: M12-01 · M12-06 |
| Veículo no mapa | 1000 ms | linear | desliza até a posição nova | M12-00 · M12-01 · M12-04 · M12-06 |
| Troca de tela | 220 ms | ease | avançar: a nova entra da direita e a de baixo recua um terço; voltar faz o contrário; a tela que abre com o x sobe do pé e desce ao fechar | avançar e voltar; a tela com o x sobe do pé |
| Troca de estado | 180 ms | ease | cruzamento | o botão que destrava, a etiqueta que muda, a linha que fica verde |
| Pressão | 120 ms | ease | escala 0,97 | todo tocável |
| Toast entra e sai | 180 ms | ease | desliza 8 e aparece | M12-03 |
