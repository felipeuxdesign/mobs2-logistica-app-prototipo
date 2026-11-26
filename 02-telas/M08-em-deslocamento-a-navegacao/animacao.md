# Movimento · M08 · Em deslocamento · a navegação

O que se move nesta tela, com as regras de `03-design-system/movimento.md` (uma curva, três durações e o veículo linear). Com o reduzir movimento do sistema, tudo vira troca direta.

| O que move | Duração | Curva | Como | Onde |
|---|---|---|---|---|
| Mapa recentra | 220 ms | ease | pan e zoom juntos | tocar numa parada ou no localizar: M08-00 · M08-02 · M08-03 · M08-15 · M08-07 · M08-01 · M08-04 · M08-08 · M08-09 · M08-10 · M08-11 · M08-12 |
| Veículo no mapa | 1000 ms | linear | desliza até a posição nova | M08-00 · M08-02 · M08-03 · M08-15 · M08-07 · M08-01 · M08-04 · M08-09 · M08-10 · M08-11 · M08-12 |
| Troca de tela | 220 ms | ease | avançar: a nova entra da direita e a de baixo recua um terço; voltar faz o contrário; a tela que abre com o x sobe do pé e desce ao fechar | avançar e voltar; a tela com o x sobe do pé |
| Troca de estado | 180 ms | ease | cruzamento | o botão que destrava, a etiqueta que muda, a linha que fica verde |
| Pressão | 120 ms | ease | escala 0,97 | todo tocável |
| Aviso entra | 220 ms | ease | o que está em volta desliza pra abrir o espaço; o aviso, ou o erro embaixo do campo, aparece subindo 8, em 180 ms, 40 ms depois | M08-05 · M08-06 |
