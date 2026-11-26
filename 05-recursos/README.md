# Os recursos

| Pasta | O que tem |
|---|---|
| `fontes/` | Inter 4.0 em woff2 (400, 500, 600 e 700), com a licença; `inter-arquivos.css` é a que o protótipo usa; `inter.css` tem a fonte embutida, pros quadros abrirem do disco |
| `marca/` | o ícone do app e tudo que sai dele (as camadas e as aparências do iOS, as lojas, as camadas do Android e o ícone pequeno), o nome e o mobs2 do login e as peças da marca; no app, o nome pinta com o `--logo-type` (A11) |
| `icones/` | os 76 ícones Lucide 0.460.0 que os quadros usam, mais o `eye-off` que só o app usa, os 7 glifos da manobra e o dicionário (`icones.md`) |
| `mapa/` | as bases de BH (cidade e rua, nos dois temas), as vias e as linhas do dia em lat/long, a projeção e o gerador (`mapa.md`) |
| `fotos/` | as fotos do mock (os dois canhotos, a assinatura, a situação, a fachada, o painel) e as cenas das câmeras, iguais às dos quadros: as mesmas nos dois temas |
| `quadros/` | o CSS das telas (`app.css`, igual ao das sections do canvas) e o do quadro solto (`quadro.css`): referência de medida, não código |
| `readme/` | as imagens do README: o GIF do dia do motorista, as quatro telas, os dois temas e o vidro e o sólido lado a lado; e a imagem de capa, em 1280 × 640 (`previa-social.png`), a prévia do repositório e do link do protótipo quando ele é compartilhado: o ícone e o LOGISTICS, o nome, a frase do produto e três telas no claro, sobre o azul da marca, montada pelo `06-prototipo/app/scripts/previa-social.mjs`, que copia a mesma imagem pra `06-prototipo/app/public/`. O `06-prototipo/app/scripts/readme.mjs` fotografa o protótipo, e o `readme-imagens.py`, na mesma pasta, monta |

Tudo viaja no build do protótipo: nenhuma fonte, ícone ou mapa vem de fora.
