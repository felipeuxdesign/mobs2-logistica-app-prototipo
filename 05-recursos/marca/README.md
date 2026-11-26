# A marca

O ícone do app, o nome do login e as peças da marca, como a folha A11 lista. Tudo sai do mesmo desenho, o `icone-do-app.svg`, e das amostras da A11, nunca redesenhado. As cores do ícone moram no arquivo e não viram token; o nome e o mobs2 do login são desenhados pelo código com os tokens do tema (`--logo-type` e `--muted-foreground`), pra seguir o tema.

## O ícone

| Arquivo | O que é | Onde entra |
|---|---|---|
| `icone-do-app.svg` | o desenho principal, 1024 × 1024, o quadrado inteiro, sem canto | a fonte de todos os outros. No app, o login, igual nos dois temas: com 88 e raio 20 em cima do LOGISTICS, e com 44 e raio 10 ao lado dele quando o teclado sobe (M01-01). O protótipo desenha ele daqui (`Logo.jsx`) |
| `icone-fundo.svg` · `icone-frente.svg` | as duas camadas, em 1024: o fundo (o azul com a luz, sem desenho) e a frente (a fita, o pino e o rastro, sem fundo) | o Icon Composer do iOS 26 monta as quatro aparências com elas |
| `icone-escuro.svg` | a aparência escura, em 1024: o fundo vai pro azul-noite quase preto; a fita, o pino e o rastro ficam com as cores deles | a tela de início do iPhone no escuro (M01-06, C-159), pra quem monta sem o Icon Composer |
| `icone-tingido.svg` | a aparência tingida, em 1024: o desenho em cinza, sobre o preto | o iPhone pinta a frente com a cor que a pessoa escolheu, sobre o fundo escuro dele |
| `app-store-1024.png` | 1024 × 1024, sem transparência e sem canto | a App Store: a Apple recorta o canto, igual ao da tela de início |
| `google-play-512.png` | 512 × 512, PNG de 32 bits, quadrado e sem canto | a Google Play: a loja arredonda e põe a sombra |

## No Android

| Arquivo | O que é | Onde entra |
|---|---|---|
| `ic_launcher_background.svg` | o fundo do ícone adaptável, 108 dp: o azul com a luz, sem desenho | a camada de trás |
| `ic_launcher_foreground.svg` | a frente, 108 dp: o mesmo desenho, menor, inteiro dentro do círculo de 66, que nenhuma máscara corta | a camada da frente |
| `ic_launcher_monochrome.svg` | a camada de uma cor, 108 dp: o desenho em branco, com o 3D feito de transparência | os ícones temáticos, do Android 13 em diante: o sistema pinta com a cor do tema e guarda a transparência |
| `ic_stat_logistics.svg` e `drawable-*/ic_stat_logistics.png` | o ícone pequeno, 24 dp, branco com transparência: a fita e o pino, sem o rastro, que some nesse tamanho; em PNG, um por densidade: 24 px em `drawable-mdpi`, 36 em `-hdpi`, 48 em `-xhdpi`, 72 em `-xxhdpi` e 96 em `-xxxhdpi` | a barra de status, do lado da hora |

O vetor do Android não tem a sombra da frente nem a máscara da camada de uma cor: pra essas duas camadas, gere o PNG por densidade do mesmo SVG (108 dp: 108, 162, 216, 324 e 432 px).

## No login

| Arquivo | O que é | Onde entra |
|---|---|---|
| `logistics-nome.svg` | o LOGISTICS da marca, desenhado, na cor do texto (`currentColor`) | o nome do login, com 152,7 de largura, 18 embaixo do ícone; com o teclado, 107,3, 12 do lado dele (M01, M03-03). Pinta com o `--logo-type`: `#0F0F45` no claro, o azul-noite do ícone, e `#E9EAF3` no escuro, o branco do texto (C-202) |
| `mobs2-assinatura.svg` | o mobs2 da marca, desenhado, na cor do texto | o por mobs2 no pé do login, com 56,1 de largura, no `--muted-foreground` |

## A origem

| Arquivo | O que é |
|---|---|
| `logistic-logo.svg` | a original, como veio da marca (mobs2 LOGISTIC): o LOGISTICS é ela com o S final, copiado do S da própria palavra |
| `logo-logistica-claro.svg` · `logo-logistica-escuro.svg` | a logo da web (mobs2 LOGISTICS), com as cores fixas dela: é a origem do nome e do mobs2 do login |
| `mobs2-*` | as peças da marca Mobs2 que a web usa, pra referência |

A logo antiga do app, a mobs2 LOGISTICS inteira (`logo-app-claro.svg` e `logo-app-escuro.svg`), saiu em 24/11/2026: desde 20/11 o login usa o ícone, o nome e o por mobs2 (A11), e nenhum quadro usa a logo inteira.
