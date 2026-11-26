# O mapa do app

O mapa do app é a mesma Belo Horizonte da web (desenhada a partir de latitude e longitude), em escala de rua e de cidade, nos dois temas. Tudo que tem coordenada cai no lugar certo, e as linhas do dia vão pelas ruas do mapa (C-108). As folhas são a A08 (o mapa do app) e a A07 (as peças da execução).

No produto o mapa é o de um serviço de mapa com navegação (ver `08-handoff/stack.md`). No protótipo ele é desenhado pelo código, sem tiles e sem chave, igual ao aprovado.

## Os arquivos

| Arquivo | O que é |
|---|---|
| `base-cidade-claro.svg` · `base-cidade-escuro.svg` | a base em escala de cidade (60 px por km), cobrindo o dia inteiro da R-014 com 3 km de folga |
| `base-rua-claro.svg` · `base-rua-escuro.svg` | a base em escala de rua (400 px por km), com as quadras, cobrindo o dia com 600 m de folga; sem nomes |
| `bases.json` | o centro, o zoom e o tamanho de cada base, pra posicionar as marcas |
| `vias.json` | as vias da região em lat/long, por classe e com a meia largura em metros: é com elas que se desenha a base em qualquer zoom e rumo |
| `linhas-do-dia.json` | o previsto, o realizado (o dia inteiro e por perna), o ocioso, os pinos e os acessos das paradas, a UO e a portaria, a A-01, o desvio e as âncoras de tempo do realizado |
| `bh.json` | a geometria da BH da web (vias por nível, água, verde, lugares, nomes), a mesma da pasta da web |
| `fonte/` | o gerador em Python, pra consulta (não roda no protótipo) |

## A projeção

Plana, norte pra cima, 64 px por km na base (a mesma da web):

```
x = (lng - (-44.085)) * 6698.24
y = (-19.835 - lat) * 7088.00
```

`6698.24` é 104,66 km por grau de longitude na latitude de BH vezes 64; `7088.00` é 110,75 km por grau de latitude vezes 64.

## A vista

Uma vista tem o **centro** (lat, lng), o **zoom** (px por km na tela), o tamanho, o **rumo** que fica pra cima (graus, 0 é norte) e a **ancoragem** (onde o centro cai na tela, em fração). Da base pra tela:

```
s  = zoom / 64
dx = (x - cx) * s ;  dy = (y - cy) * s
tela_x =  dx * cos(rumo) + dy * sin(rumo) + ax * largura
tela_y = -dx * sin(rumo) + dy * cos(rumo) + ay * altura
```

- **Cidade** (prévia da rota, resumo): 40 a 80 px por km, norte pra cima.
- **Rua** (mini mapa, acompanhamento, parada): 300 a 900 px por km.
- **Navegação** (M08): 900 a 1900 px por km, rumo do veículo pra cima, ancorada embaixo (o veículo a uns 70% da altura).
- Uma vista **enquadra, não corta**: nenhum veículo, parada, UO ou rótulo fica cortado na borda ou embaixo do que flutua (cartão, controles, manobra). Só a linha pode sair pela borda.

## A largura das vias

A largura na tela sai dos metros, com piso e teto, pra cidade ler como cidade e a rua como rua: `largura = clamp(meia_largura_m × 2 × zoom / 1000 × 0,62, piso, teto)`, com o contorno por fora.

| Classe | Metros | Piso | Teto | Contorno |
|---|---|---|---|---|
| `local` (rua de bairro) | 12 | 0,6 | 9 | 1 acima de 300 px/km |
| `street` (grade do centro e ruas com nome) | 14 | 0,8 | 10 | 1 acima de 300 px/km |
| `avenue` (avenidas do centro e o Contorno) | 28 | 1,6 | 17 | 1,2 acima de 200 px/km, senão 0,6 |
| `s` (arterial secundária) | 20 | 1,4 | 12 | 1 |
| `a` (arterial) | 30 | 2,2 na cidade, 2,6 na rua | 18 | 1,2 |
| `h` (rodovia) | 42 | 3,2 | 22 | 1,4 |

- As ruas de bairro aparecem a partir de 90 px por km (apagadas até 220); a grade do centro, a partir de 70.
- A partir de **380 px por km** a cidade vira **quadras**: o fundo é a cor da rua e as quadras são desenhadas entre as vias.

## A paleta da base

A terra é o token `--map-land`; o resto da base é só do mapa:

| Papel | Claro | Escuro |
|---|---|---|
| terra | `#ECEEF2` | `#1C2036` |
| verde · rótulo do verde | `#D8EAD8` · `#3F7A4E` | `#1A2A33` · `#7FA6A0` |
| água · rótulo da água | `#C9DCF2` · `#3B6597` | `#141A2E` · `#7D93C4` |
| rua de bairro · contorno | `#FFFFFF` · `#D9DCE4` | `#2A2F4D` · `#171A2E` |
| rua · contorno | `#FFFFFF` · `#D2D6DF` | `#2E3354` · `#171A2E` |
| avenida · contorno | `#FFFFFF` · `#C3C8D3` | `#3A4172` · `#151829` |
| arterial · contorno | `#FFFFFF` · `#B9BECB` | `#414979` · `#14172A` |
| rodovia · contorno | `#F7F1E1` · `#CFC4A6` | `#4B5384` · `#131628` |
| nome de via · forte | `#4F5568` · `#2A2D3B` | `#A3A9C2` · `#D5D8E6` |
| halo do nome | `#FFFFFF` | `#1C2036` |
| bairro · halo | `#6A7083` · `#ECEEF2` | `#8288A3` · `#1C2036` |
| quadra · prédio · pátio | `#E8EAEF` · `#DDE0E7` · `#E3E6EC` | `#1C2036` · `#262B46` · `#22263F` |

## As marcas da operação

Todas com os tokens `--map-*` de `03-design-system/tokens.css`, nos dois temas:

| Marca | Como |
|---|---|
| Veículo | círculo `--map-puck` de 44, anel `--map-puck-ring` de 3, a seta `--map-puck-arrow` no rumo, e o halo `--map-puck-halo` (a precisão) 10 além do raio |
| Parada | círculo de 28 com o número: pendente (fundo `--map-stop-bg`, anel `--map-stop-brd`), próxima (anel `--map-stop-next-brd` e halo), entregue (`--success`), não entregue (`--destructive`), fora da janela (anel e número `--destructive`), atual (`--primary`, com o número no `--on-signal`, como a entregue e a não entregue, C-200) |
| UO | quadrado de 34 `--map-uo-bg` com o ícone `--map-uo-fg` |
| Cerca | círculo tracejado (6 e 4) `--map-fence` de 1,75, com o fundo `--map-fence-fill`: 130 m na UO, 45 m na parada |
| Área proibida | polígono com `--map-area-proibida` de 2,25 e o fundo `--map-area-proibida-fill` |
| Realizado | contínuo `--map-realizado`, 3,5 a 5,5, com o contorno `--map-line-case` |
| Previsto | tracejado `--map-previsto`, 3 a 4, traço 2,4 e vão 1,6 vezes a largura, com o contorno |
| Ocioso | pontilhado `--map-realizado`, 3,2 a 4,5 |
| Rota da navegação | `--map-route`, 7 a 10, com o contorno `--map-route-case` de 5; o que já passou em `--map-done` |

## O dia em geometria

`linhas-do-dia.json` tem o dia da R-014 pronto: o pino de cada parada fica no endereço e o acesso é a rua da frente, onde o veículo para (C-109). O `realizado_dia` é uma linha só, da portaria à portaria; as `ancoras_do_realizado` dizem onde o V-014 está em cada hora (o km ao longo da linha). Entre duas âncoras ele anda por distância, em velocidade constante: é assim que a navegação anda no protótipo (PA-07).

O km da geometria serve só pra desenhar: o número que a tela mostra é o do mock (C-111). Pra fechar nele, a distância que a tela escreve (o que falta e a da manobra) é escalada na ida e na volta, e só nelas (`disp_km` e `disp_m`, em `fonte/aday.py`):

- **a ida** (da portaria à parada 1) conta de onde a linha cruza a cerca da UO (0,130 km depois da portaria), onde a saída registra às 06:42 com 9,2 km pela frente: dali até a parada 1, cada km da linha vale 9,2 / (1,966 − 0,130) = 5,011 km na tela. No pátio, antes da cerca, o metro é o de verdade: o que falta é 9,2 km mais o que falta até a cerca;
- **a volta** (da parada 10 à portaria) vale 10,4 / 9,696 = 1,073 km na tela por km da linha;
- **o resto do dia** vale o km da linha;
- **a manobra** segue a mesma conta: a distância até ela é o que falta agora menos o que vai faltar quando o veículo chegar nela.

Na tela, abaixo de 1 km a distância arredonda pra 10 m ("750 m"); de 1 km pra cima, uma casa ("3,2 km").

## Pra a fidelidade

A vista inicial de cada referência com mapa está pronta dentro do quadro (o `<div class="map">` do HTML em `02-telas/<linha>/quadros/`). Construa o mapa pelas vias e pelas marcas; se o desenho da vista inicial não bater com o quadro por diferença de traçado, use o SVG do quadro como a vista inicial daquela referência e registre no `CHANGELOG.md`. O que se mexe (arrastar, aproximar, a navegação andando) sai das vias e das linhas do dia.
