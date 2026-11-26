# C-159 · O nome do login no escuro, na cor do ícone

Seção: Telas

## Contexto

M01, M01-06 e M03-03. A spec ou o wireframe dizia: (sem regra); a rodada de 20/11/2026 pôs o nome no quase branco do texto, no escuro. Desde 20/11/2026, o login abre com o ícone do app, o LOGISTICS da marca e o por mobs2 no pé (A11), e o nome pinta com o `logo-type`: o azul-noite do fundo do ícone no claro (#0F0F45) e o quase branco do texto no escuro (#E9EAF3). O diagnóstico do Claude Code, em 23/11/2026: no escuro, o nome fica no branco do texto e não conversa com o ícone; e a tela de início do iPhone no escuro (M01-06) mostrava o ícone claro, quando o iPhone mostra a aparência escura.

## Decisão

No app, o ícone não muda: o login mostra o desenho de sempre (`icone-do-app.svg`) no claro e no escuro, sem fio nem moldura. No escuro, muda só o nome: o `logo-type` do escuro passa de #E9EAF3 pra #C9CDF7, o pé das pernas do M, que sobem até o branco. Nos dois temas, a cor do nome sai do ícone: o azul-noite das bordas no claro e a luz das pernas no escuro. Contra o fundo do escuro, 12,1:1 (era 15,6:1).

Na tela de início do iPhone no escuro (M01-06), o ícone é a aparência escura (`icone-escuro.svg`, A11): quem troca ali é o iPhone, não o app. Os avisos do sistema na tela bloqueada (M08-13 e M08-14) ficam com o ícone de hoje.

O kit da marca que a A11 lista fica inteiro em `05-recursos/marca`, saído do mesmo desenho, e a logo antiga, a mobs2 LOGISTICS inteira (`logo-app-claro.svg` e `logo-app-escuro.svg`), sai da pasta: nenhum quadro usa.

## Por quê

O nome é a assinatura do ícone na tela. No claro, ele já era uma cor do ícone; no escuro, o branco do texto o separava do ícone e fazia dele mais um texto da tela. O #C9CDF7 é uma cor que o ícone já tem, então o par se lê como uma marca só, e o contraste continua muito acima do que o nome precisa.

O ícone escuro no login foi testado e ficou de fora: sem fio, a borda dele fica a 1,07:1 do fundo do escuro, e ele se mistura; com o fio de vidro, o escuro funciona, mas no claro nenhum fio deu o mesmo destaque leve (o border e o branco de 12 a 40%), e um fio que só vale num tema não fecha. E a mesma imagem da tela de início não se garante: a aparência do ícone na tela de início é um ajuste do iPhone, e o tema do app se escolhe no Perfil. O ícone colorido, igual nos dois temas, desenha a forma inteira e faz o papel da marca no topo da tela.

O Entrar do escuro fica: levá-lo pro #5A5AE6 com o texto branco mexe no primary do escuro e em toda ação do app, e é outra conversa.

## Revista

Em 25/11/2026, pela C-202: no escuro, o nome voltou pro branco do texto (#E9EAF3). Com o Entrar no azul do ícone (C-200), o #C9CDF7 ficou no meio de dois azuis fortes e lia apagado. O resto desta decisão fica: o ícone de sempre no login, nos dois temas, e a aparência escura na tela de início do iPhone (M01-06).

## Onde aparece

M01-00 a M01-06 e M03-03, no escuro. O `logo-type` em `tokens.css` e `tokens.json`. As folhas A01, A02, A09 e A11. A regra 1 da M01. `05-recursos/marca`.
