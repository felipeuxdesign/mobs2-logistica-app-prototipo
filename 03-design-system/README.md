# O design system do app

O app do motorista tem o design system próprio, com os papéis e os nomes da web: o celular é lido a um braço de distância, às vezes com o veículo andando, e pede tipo maior, toque de 48, botão de 56, vidro sobre o mapa e o mapa nos dois temas. O **claro é o padrão**; o escuro sai dos mesmos tokens.

| Arquivo | O que tem |
|---|---|
| `tokens.css` | os tokens nos dois temas, com o papel de cada um (a fonte da verdade da cor, do tipo, do espaço, do raio e do movimento) |
| `tokens.json` | os mesmos tokens em JSON, com o grupo e o papel |
| `leis.md` | as leis que valem em toda tela |
| `movimento.md` | a curva, as durações e o que move em cada caso |
| `componentes.md` | o catálogo das peças, folha por folha |
| `notas-de-construcao.md` | o que não aparece na folha e muda a construção |
| `folhas/` | as treze folhas em HTML e PNG: A01 a A08 (o design system), A09 e A10 (o palco), A11 (o ícone e a marca) e A12 e A13 (a família Alternativa: o material sólido) |

| Família | Folha | Título | Altura |
|---|---|---|---|
| O design system | A01 | [Fundamentos e tokens](folhas/png/A01-fundamentos-e-tokens.png) | 8057 |
|  | A02 | [Tema claro e escuro](folhas/png/A02-tema-claro-e-escuro.png) | 5861 |
|  | A03 | [Ícones](folhas/png/A03-icones.png) | 2713 |
|  | A04 | [Casca do app](folhas/png/A04-casca-do-app.png) | 5881 |
|  | A05 | [Leis e movimento](folhas/png/A05-leis-e-movimento.png) | 1839 |
|  | A06 | [Componentes](folhas/png/A06-componentes.png) | 5448 |
|  | A07 | [Peças da execução](folhas/png/A07-pecas-da-execucao.png) | 6765 |
|  | A08 | [Mapa do app](folhas/png/A08-mapa-do-app.png) | 6965 |
| O palco do protótipo | A09 | [Palco · o palco inteiro](folhas/png/A09-palco.png) | 4924 |
|  | A10 | [Palco · no celular e as regras](folhas/png/A10-palco-no-celular.png) | 1890 |
| A marca | A11 | [O ícone e a marca do app](folhas/png/A11-o-icone-e-a-marca.png) | 5371 |
| Alternativa · A12 e A13 | A12 | [O material sólido](folhas/png/A12-o-material-solido.png) | 6251 |
|  | A13 | [O sólido, peça por peça](folhas/png/A13-o-solido-peca-por-peca.png) | 6580 |