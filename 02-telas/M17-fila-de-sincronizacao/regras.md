# Regras de comportamento · M17 · Fila de sincronização

O que os quadros desta linha não mostram por serem parados. É o texto do quadro de regras da linha no canvas, de 20/11/2026: ler antes de construir. Onde a ficha (`tela.md`, `estados.md`) disser diferente, vale a regra daqui, e a ficha é corrigida no mesmo ciclo.

1. **Nada se perde sem rede.** Todo registro feito sem rede grava no aparelho, com a hora do fato, e entra na fila.
2. **O que está no aparelho vem primeiro.** Depois, o que já subiu, na ordem do registro.
3. **A fila sobe sozinha, um por vez.** Quando a rede volta, sem o motorista fazer nada. Vazia, a faixa da fila some de todas as telas.
4. **Um item que falha segura os de depois.** Ele fica no aparelho, o app tenta de novo sozinho, e dá para tentar agora. Os seguintes esperam por ele.
5. **A faixa da fila é o atalho.** O sinal de sem rede fica sempre à vista; a faixa da fila aparece só com registro no aparelho, com o contador, e leva a esta tela.
