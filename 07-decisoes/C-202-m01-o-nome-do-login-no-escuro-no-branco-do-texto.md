# C-202 · O nome do login no escuro, no branco do texto

Seção: Telas

## Contexto

M01, M01-00 a M01-05 e M03-03, no escuro. A spec ou o wireframe dizia: (sem regra); a C-159, de 24/11/2026, pôs o nome do escuro na luz das pernas do M (#C9CDF7), quando o Entrar do escuro ainda era o lilás claro com a letra escura. Na revisão do diretor de 25/11/2026, com o Entrar já no azul do ícone com a letra branca (C-200), o nome em #C9CDF7 ficou no meio de dois azuis fortes, o ícone em cima e o botão embaixo, e lia apagado, quase desligado. Comparados lado a lado no M01-02: o #C9CDF7, o branco do texto (#E9EAF3) e o branco puro (#FFFFFF).

## Decisão

No escuro, o `--logo-type` volta pro branco do texto, #E9EAF3 (era #C9CDF7). Contra o fundo, 15,6:1 (era 12,1:1). No claro, nada muda: o azul-noite das bordas do ícone (#0F0F45).

O resto da C-159 fica: o ícone do login é o de sempre nos dois temas, e a tela de início do iPhone no escuro mostra a aparência escura (M01-06). Os azuis não mudam: o ícone, o Entrar (#5A5AE6) e o link Esqueci minha senha (#8B93F5).

## Por quê

O branco repete o do M do ícone e o da letra do Entrar, e a cor da marca fica no ícone, onde ela lê: o nome fica firme, sem disputar com os dois azuis. O branco puro ficou de fora: é mais aceso que todo texto da tela e pesa no escuro; o #E9EAF3 é o branco dos campos.

## Onde aparece

M01-00 a M01-05 e M03-03, no escuro. O `logo-type` em `tokens.css`, `tokens.json` e no `app.css` dos quadros. As folhas A01 (o token), A02 (o contraste) e A11 (o nome e as amostras). As notas de construção (o LOGISTICS), o `componentes.md` e o README de `05-recursos/marca`. A C-159, revista.
