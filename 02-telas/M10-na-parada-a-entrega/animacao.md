# Movimento · M10 · Na parada · a entrega

O que se move nesta tela, com as regras de `03-design-system/movimento.md` (uma curva, três durações e o veículo linear). Com o reduzir movimento do sistema, tudo vira troca direta.

| O que move | Duração | Curva | Como | Onde |
|---|---|---|---|---|
| Toast entra e sai | 180 ms | ease | desliza 8 e aparece | M10-09 · M10-12 |
| Folha e diálogo | 220 ms | ease | a folha Quem recebeu sobe do pé, sozinha depois do último canhoto; véu em 220 | M10-04 · M10-05 · M10-06 |
| A folha com o teclado | 220 ms | ease | a folha sobe junto com o teclado e mostra só o campo do nome; o OK desce o teclado e devolve o papel | M10-05 |
| A câmera emenda | 220 ms | ease | depois do Usar a foto, a câmera do próximo pedido já está por baixo da foto, sem voltar ao formulário | M10-02 · M10-13 |
| A foto vai pra miniatura | 220 ms | ease | no Usar a foto, a foto da conferência encolhe até a miniatura do canto do disparo (56, raio 12) e descobre a câmera do próximo; pousada, a miniatura fica com o sinal de conferido | M10-02 · M10-13 |
| O texto troca por dentro | 120 ms e 180 ms | ease | o título, o guia e o pé: o da conferência sai em 120 ms; o da câmera do próximo entra em 180 ms, 40 ms depois do toque, como o aviso | M10-02 · M10-13 |
| Mapa recentra | 220 ms | ease | pan e zoom juntos | tocar numa parada ou no localizar: M10-09 |
| Veículo no mapa | 1000 ms | linear | desliza até a posição nova | M10-09 |
| Troca de tela | 220 ms | ease | avançar: a nova entra da direita e a de baixo recua um terço; voltar faz o contrário; a tela que abre com o x sobe do pé e desce ao fechar | avançar e voltar; a tela com o x sobe do pé |
| Troca de estado | 180 ms | ease | cruzamento | o botão que destrava, a vaga que vira miniatura, a seção que sai com nenhuma marcada |
| Pressão | 120 ms | ease | escala 0,97 | todo tocável |
| Aviso entra | 220 ms | ease | o que está em volta desliza pra abrir o espaço; o aviso aparece subindo 8, em 180 ms, 40 ms depois | M10-10 · M10-11 · M10-12 |
