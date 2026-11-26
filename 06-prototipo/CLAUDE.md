# A lei do protótipo

Vale pra quem constrói o protótipo em `06-prototipo/app/`. A lei da raiz (`../CLAUDE.md`) vale junto.

## O que se constrói

O app do motorista do SGF Logística inteiro, navegável, em `06-prototipo/app/`: as 33 telas, nas 17 linhas de `02-telas/`, com a casca, os momentos e os estados, nos dois temas, com o dado de `04-dados/mock/`, dentro do **palco** de `palco.md` e com as regras de simulação de `prototipo.md`. Palco e app são duas coisas separadas no código (PA-01).

## A stack

- **Vite + React 18, em JavaScript** (o padrão da casa, o mesmo do App Configurador e da web). Versões estáveis e fixas no `package.json`. Sem roteador: o app tem a pilha de telas própria e o ponto em que se está vai no `?ref=` (PA-03).
- **Ícones**: `lucide-react@0.460.0`, exatamente essa versão (a do design system), nos tamanhos e traços de `05-recursos/icones/icones.md`. Os glifos da manobra são do app, em `05-recursos/icones/manobra/`.
- **Fonte**: Inter 4.0 dos arquivos de `05-recursos/fontes/` (`inter-arquivos.css`), empacotada no build. Nada de Google Fonts.
- **Estilo**: CSS próprio com os tokens de `03-design-system/tokens.css` como variáveis CSS; o tema escuro liga com `data-tema="escuro"` no elemento do aparelho. Nenhuma biblioteca de componentes de fora, nenhum framework de CSS.
- **Mapa**: código próprio sobre as bases SVG de `05-recursos/mapa/` (projeção em `mapa.md`), com as linhas de `linhas-do-dia.json`. Nada de Leaflet, Google ou tiles de fora (PA-13).
- **Testes de fidelidade**: Playwright, com o Chromium que já vier com ele.

## A estrutura

```
06-prototipo/app/
  index.html
  package.json
  vite.config.js
  public/            as bases do mapa (cópia de 05-recursos/mapa/base-*.svg, por script)
  src/
    palco/           a moldura da A09 e da A10: o aparelho, o botão do canto e o painel (as linhas, o Modo escuro e o Material) e a coluna (os quadros da linha, na ordem do dia e sem número, o aviso do salto do dia e o player da perna)
    mundo/           a porta entre o palco e o app: relógio, posição, cerca, rede, GPS, câmera; no produto é o sistema operacional
    app/             o app do motorista, que roda dentro do aparelho e não sabe do palco
      ds/            as peças, uma vez cada, conferidas com as folhas (A04, A06 e A07; o vidro, com a A01; o sólido, com a A12 e a A13)
      casca/         barra de status, cabeçalho, barra de ação, indicador de início, faixas (pausa, fila, sem rede), folha, toast
      mapa/          a base, a projeção, a vista (centro, zoom, rumo), as marcas, a navegação
      telas/         uma pasta por tela, com o código dela: o da linha na primeira tela da linha (M08), o do quadro em que começa nas outras (M08-05); a numeração de antes está em 02-telas/de-para.json
      estado/        o estado único do dia (a etapa da rota, as paradas, as entregas, a pausa, a fila, a equipe) e as sementes dos caminhos
      dados/         a ponte com o mock: 04-dados/mock/web/*.json, app.json e casos.json, e os formatos de 04-dados/formatos.md
  testes/            a fidelidade (cada referência contra o quadro, nos dois temas e nos dois materiais), os caminhos tocados como uma pessoa, o acessível e o material (o sólido não move nenhuma caixa)
vercel.json          na raiz do repositório
```

O app importa o mock e os recursos de fora de `06-prototipo/app/` (`../../04-dados`, `../../05-recursos`): libere no `vite.config.js` (`server.fs.allow`) e não copie o mock pra dentro do app.

## As regras de construção

1. **Componente primeiro.** Cada peça é construída uma vez em `06-prototipo/app/src/app/ds/`, com os estados dela (repouso, pressionado, foco, desligado, carregando, selecionado), comparada com a folha onde ela está desenhada (`03-design-system/componentes.md`). A tela só usa.
2. **O estado vem do caso.** Um estado é a própria tela montada com o dado do caso (`04-dados/mock/casos.json`), nunca um quadro desenhado à parte. Um momento é a tela depois da ação do motorista.
3. **O mundo entra por uma porta só.** Cerca, rede, GPS, câmera e relógio chegam ao app pelo `mundo/`, como eventos. Nenhuma tela lê o palco, e nenhum controle do mundo aparece no app (C-91).
4. **O quadro é o gabarito, nunca a peça.** O PNG e o HTML de `02-telas/<linha>/quadros/` dizem como fica; nenhuma imagem de tela entra no app. O CSS dos quadros (`05-recursos/quadros/app.css`) é referência de medida, não código: copie a medida e use o token do papel.
5. **Fidelidade medida.** Cada referência é aberta pelo `?ref=` com `?so-app=1`, em 390 × 844, e fotografada; a foto é comparada com o PNG do claro (`?tema=auto&celular=claro`) e com o do escuro (`?tema=auto&celular=escuro`): os dois são o Automático, que os quadros marcam no Perfil, com o celular no claro ou no escuro (PA-11). Diferença é bug ou desvio nomeado no `CHANGELOG.md`. A comparação aceita o antisserrilhado de fonte e de curva; peça fora do lugar, texto diferente ou cor diferente não.
6. **Os textos são os de `textos.md`.** Exatamente: acento, espaço, seta, maiúscula, o "pra". Sem travessão em lugar nenhum.
7. **Tudo vem do token.** Nenhuma cor, duração ou sombra solta no CSS do app; a varredura procura e reprova. A exceção está em `03-design-system/notas-de-construcao.md`, "Fora dos tokens, de propósito": o que é fixo de propósito (a placa do limite, a câmera, o papel da assinatura, as fotos, o teclado do iPhone), que entra uma vez, com o nome do papel (`06-prototipo/app/src/estilo/excecoes.css`). Desde 19/10, todo raio e toda sombra do desenho estão na escala (A01). O vidro sai dos tokens `--glass-*`, e a montagem dele está nas notas de construção, em "O vidro": o que é da montagem (onde o brilho acaba, o ângulo do fio de luz) entra uma vez, na peça do vidro. O sólido (`src/app/ds/solido.css`, carregado logo depois do `vidro.css`) usa os mesmos tokens; a única exceção nova é o fio do botão sobre a câmera (`--x-camera-fio`).
8. **Toque, uma mão e sol.** Todo tocável tem nome acessível e alvo de 48 (o link de texto, 44, com a folga devolvida na margem: perto de um campo, 48 cobriria o vizinho); o botão principal fica embaixo, a 56, no alcance do polegar (lei "Um polegar, uma ação"). Nada de hover: é aparelho de toque. Foco do teclado visível. O teclado do sistema nunca esconde o que importa (PA-10).
9. **Andando, nada toma a tela.** Com o veículo em movimento, alerta é faixa; o detalhe só quando ele toca ou para (A05).
10. **Movimento só o do design system** (`03-design-system/movimento.md` e `02-telas/<linha>/animacao.md`). Respeite `prefers-reduced-motion`.
11. **O relógio é o do mock.** Toda hora sai de `04-dados/mock/app.json` (`relogio` e o dia) e da simulação (PA-02). A barra de status desenhada é a exceção de propósito: mostra 9:41, fixa, como nos quadros (A04). Nenhum `new Date()` decide o que a tela mostra.
12. **Nada guardado no navegador.** Recarregou, volta à semente (PA-08). O tema e o material vão no endereço (PA-11, PA-38).
13. **O que é do sistema fica de fora.** A tela de início e a tela bloqueada (M01-06, M08-13 e M08-14) são cenário do iPhone: o protótipo não monta (PA-26). O teclado desenhado é o do iPhone, como nos quadros (PA-10).
14. **A regra da linha vale.** Antes de construir uma tela, leia o `regras.md` da linha dela: é o texto do canvas. Se a ficha disser diferente, vale a regra, e a ficha é corrigida no mesmo ciclo, com a divergência no `CHANGELOG.md`.

## Publicar

- O build de produção roda local antes de dar por pronto (`npm run build` e `npm run preview`): o que funciona no modo de desenvolvimento às vezes quebra no build.
- `vercel.json` na raiz: constrói o `06-prototipo/app/` e serve como aplicação de uma página só (toda rota volta pro `index.html`), com `X-Robots-Tag: noindex`. Exemplo:

```json
{
  "installCommand": "npm --prefix 06-prototipo/app ci",
  "buildCommand": "npm --prefix 06-prototipo/app run build",
  "outputDirectory": "06-prototipo/app/dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Robots-Tag", "value": "noindex" }] }]
}
```

- O endereço direto abre certo (`/?ref=M09-00`, `/?caminho=primeiro-acesso`, `/?ref=M08-00&tema=escuro`), no computador e no celular.
- Não faça push nem deploy: quem dirige o projeto sobe o repositório e liga a Vercel.
