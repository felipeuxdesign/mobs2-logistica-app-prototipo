# Movimento

Uma curva, três durações e o veículo linear: sai rápido e assenta, sem mola e sem quique, porque o motorista olha de relance e o que treme distrai. Com o reduzir movimento do sistema (`prefers-reduced-motion`), tudo vira troca direta. Os tokens estão em `tokens.css` (`--ease`, `--dur-*`); o movimento de cada tela, em `02-telas/<linha>/animacao.md`.

- **A curva:** `cubic-bezier(0.16, 1, 0.3, 1)` em tudo, menos no veículo do mapa, que é linear.
- **As durações:** 120 ms (pressão), 180 ms (toast, troca de estado, o que aparece depois), 220 ms (folha, diálogo, tela e mapa; é o teto) e 1000 ms (o veículo até a posição nova, que chega a cada segundo).
- **A ordem:** o que abre espaço anda primeiro; o que chega aparece 40 ms depois, subindo 8.

| O que move | Duração | Curva | Como | Por quê |
|---|---|---|---|---|
| Entrada do app | 220 ms | ease | o ícone e o nome saem do centro, onde a abertura do sistema deixou, e sobem pro lugar deles; o formulário aparece subindo 8, em 180 ms, 40 ms depois | a abertura do sistema e o login viram uma cena só, sem salto (a abertura não tem quadro: é o ícone e o nome no centro) |
| Ícone e nome com o teclado | 220 ms | ease | o ícone vai de 88 pra 44 e o nome fica do lado dele, no topo; o teclado desce, tudo volta | os três campos e o Entrar ficam acima do teclado (M01-01); o teclado é do sistema |
| Pressão | 120 ms | ease | escala 0,97 | o dedo vê que pegou, antes de qualquer coisa mudar |
| Toast entra e sai | 180 ms | ease | desliza 8 e aparece | confirma sem parar o trabalho; some sozinho em 4 s |
| Aviso entra | 220 ms | ease | o que está em volta desliza pra abrir o espaço; o aviso, ou o erro embaixo do campo, aparece subindo 8, em 180 ms, 40 ms depois | nada pula de lugar; no login, o ícone e o nome sobem pra abrir o espaço (M01-05) |
| Troca de estado | 180 ms | ease | cruzamento | o botão que destrava, a etiqueta que muda, a linha que fica verde |
| Troca de tela | 220 ms | ease | avançar: a nova entra da direita e a de baixo recua um terço; voltar faz o contrário; a tela que abre com o x sobe do pé e desce ao fechar | o motorista sabe se foi pra frente ou voltou sem ler o título |
| Folha e diálogo | 220 ms | ease | a folha sobe do pé; o diálogo aparece no meio, subindo 8; véu em 220 | o teto: nada demora mais que isso |
| Troca de tema | 220 ms | ease | as cores do app passam pro outro tema juntas; a folha do Perfil fica aberta | quem escolhe vê o resultado na hora, sem sair da folha (M04-04) |
| Veículo no mapa | 1000 ms | linear | desliza até a posição nova | a posição chega a cada segundo; linear não engana a velocidade |
| Mapa recentra | 220 ms | ease | pan e zoom juntos | tocar numa parada ou no localizar |
