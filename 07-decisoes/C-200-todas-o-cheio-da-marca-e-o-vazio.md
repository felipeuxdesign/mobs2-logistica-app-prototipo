# C-200 · O cheio da marca e o vazio, no claro e no escuro

Seção: Casca e quadro (todas as telas)

## Contexto

Todas. A spec ou o wireframe dizia: (sem regra); a A02 pintava o botão principal do escuro no primary claro (#8B93F5), com a letra escura (#0B0D1A), e a C-159 deixou o Entrar do escuro pra outra conversa. Na revisão do diretor de 25/11/2026 (o Piloto 10), três coisas no escuro:

- o botão principal e a manobra, no lilás claro com a letra escura, liam como desligados ao lado do ícone;
- a faixa do alerta e o velocímetro acima do limite, no vermelho claro com a letra escura, perdiam a força do alerta;
- o vazio (o botão travado, os passos que faltam e o esqueleto), no `--surface-sunken` (#0B0D18), ficava mais escuro que o fundo (#0F1120), a 1,03:1, e sumia. Os passos já eram desvio nomeado desde 23/11/2026.

## Decisão

A marca tem dois papéis, com um token cada:

- **o cheio, com a letra em cima** (`--primary-fill`, novo): o botão principal, a caixa marcada, a etapa feita nas etapas da rota, o número da parada no cartão da chegada (M08-03 e M08-15) e a manobra no sólido. No claro, o azul da marca (#282894, o mesmo do `--primary`); no escuro, o azul do ícone (#5A5AE6), com a letra branca. O `--primary-foreground` do escuro passa de #0B0D1A pra #FFFFFF (5,2:1), e o pressionado (`--primary-press`) passa pra #3F46C8, o anil do ícone;
- **o traço e a letra** (`--primary`, como era): o link, o ícone, o anel do selecionado e da etapa atual, a linha das etapas, o traço feito dos passos, a barra do realizado, a rota e a marca da parada em que o veículo está, no mapa. A marca do mapa é um sinal, como a da entregue e a da não entregue, e leva o número no `--on-signal` (7,0:1 no escuro).

A manobra, no escuro, é o vidro no azul do ícone (`--glass-nav`, rgba(90, 90, 230, 0.95)), com a letra branca (`--nav-fg`). A segunda faixa fica no branco de 92% (`--nav-muted`), e a linha entre as duas no branco de 14% (`--nav-divider`). Medido no M08-00: 4,9:1 nas duas faixas, no vidro, e 4,7:1 na segunda, no sólido. Com 78%, a segunda ficava em 4,0:1 no vidro e 3,8:1 no sólido.

A faixa do alerta e o velocímetro acima do limite são o vermelho do claro nos dois temas, com a letra no `--nav-fg` (5,6:1): no sólido, o `--destructive-fill`, novo (#C8261F); no vidro, o `--glass-alert` do escuro, rgba(200, 38, 31, 0.96).

O vazio é o `--border`: o botão travado, o passo que falta e o esqueleto. No escuro, ele fica a 1,48:1 do fundo (era 1,03:1), e o texto do travado, no `--muted-foreground`, a 4,9:1 em cima dele; no claro, a 5,4:1.

No claro, nada muda na tela: o cheio é o mesmo azul, e o `--border` fica a 5 de 255 do `--surface-sunken`.

## Por quê

O botão principal é o que se toca pra avançar a rota. No escuro, o lilás claro com a letra escura lia como botão desligado; o azul do ícone com a letra branca é o botão do claro, com a mesma força, e conversa com a marca. Separar o cheio do traço deixa o traço onde ele lê bem (o lilás, 6,8:1 contra o fundo) e muda só o que leva letra em cima.

A manobra e o alerta são lidos de relance, com o veículo andando: a letra branca no azul e no vermelho cheios é a leitura do claro, nos dois temas. A segunda faixa da manobra subiu pra 92% porque a de 78% não passava de 4,5:1. E o vazio tem que aparecer: um botão travado que some no fundo não diz o que falta.

## Onde aparece

Os tokens, em `tokens.css` e `tokens.json`: o `--primary-fill` e o `--destructive-fill`, novos; no escuro, o `--primary-foreground`, o `--primary-press`, o `--nav-fg`, o `--nav-muted`, o `--nav-divider`, o `--glass-nav` e o `--glass-alert`. O `app.css` dos quadros. As folhas A01, A02, A04, A06, A07, A08, A12 e A13. No escuro, os quadros com botão principal, caixa marcada, etapas, manobra, alerta, esqueleto ou passos; nos dois temas, a marca da parada atual (M08-03, M08-15 e M09-00 a M09-04). As notas de construção (o cheio da marca, o botão travado, os passos, a manobra, a faixa do alerta e o sólido) e o `mapa.md`.
