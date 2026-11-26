# O protótipo navegável

Vite + React 18, em JavaScript. As regras estão em [CLAUDE.md](../CLAUDE.md), a simulação em [prototipo.md](../prototipo.md) e o palco em [palco.md](../palco.md). O handoff de design, com o que é norma e como conferir o produto contra o desenho, está em [08-handoff](../../08-handoff/README.md).

## Rodar

Execute nesta pasta:

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # gera dist/
npm run preview    # http://localhost:5181
```

## Os endereços

Cada tela, momento e estado abre pelo endereço, e o endereço acompanha o app (PA-03):

| Parâmetro | O que faz |
|---|---|
| `?ref=M09-00` | abre a referência, no ponto do dia dela |
| `&tema=escuro` ou `&tema=claro` | o tema; sem ele, o Automático, com o celular no claro (PA-11) |
| `&celular=escuro` | o celular no escuro: o Automático cai no escuro, como a comparação abre os quadros escuros (PA-11) |
| `&material=solido` ou `&material=vidro` | o material; sem ele, o do sistema (PA-38) |
| `&so-app=1` | o aparelho sozinho, sem o palco e sem a moldura: é o que a comparação fotografa |
| `?palco=1` | no celular, a aba e a gaveta do palco |
| `?caminho=primeiro-acesso` | o cenário do primeiro acesso, do esqueci a senha ou do retorno no meio do dia |
| `?vitrine=1` | as peças do design system, uma a uma |

## Verificação local

```bash
npm run gate       # o mock (o gate de 04-dados), os tokens, o travessão, o navegador, o relógio e o hover
```

Com o `npm run dev` no ar e o Chromium do Playwright (`npx playwright install chromium` na primeira vez):

```bash
npm run fidelidade -- --tema=ambos                     # as 165 referências contra o quadro, nos dois temas
npm run fidelidade -- --tema=ambos --material=solido   # as mesmas, no sólido
npm run caminhos                                       # os 14 roteiros, tocados como uma pessoa
npm run material                                       # o sólido não move nenhuma caixa
npm run acessivel                                      # o alvo de toque, o nome acessível e o texto cortado
```

Os roteiros estão em [`testes/roteiros.mjs`](testes/roteiros.mjs) e andam pelos nomes acessíveis, como o motorista faria; um só, com `node testes/andar.mjs caminho-feliz`. A comparação aceita o antisserrilhado de fonte e de curva, e as diferenças que sobram têm nome em [`testes/desvios.json`](testes/desvios.json) e no `CHANGELOG.md`. O [guia de comparação](../../08-handoff/conferir-contra-o-design.md) explica a régua.

## O código

```
src/
  palco/     a moldura do computador e a gaveta do celular: o painel, a coluna dos estados e o player da perna
  mundo/     a porta entre o palco e o app: o relógio, a posição, a cerca, a rede e o GPS
  app/
    ds/      as peças, uma vez cada, com o vidro e o sólido
    casca/   o cabeçalho, as barras, as faixas, a folha e o toast
    mapa/    a projeção, a vista, as marcas e a navegação
    telas/   uma pasta por tela, com as referências dela
    estado/  o dia, os registros, os caminhos e as referências
    dados/   a ponte com o mock de 04-dados/ e os formatos
  estilo/    o CSS dos quadros, a base e as exceções nomeadas
testes/      a fidelidade, os roteiros, o acessível e o material
scripts/     a varredura, as vistas do mapa, as imagens do README e a capa
public/      a capa, que o build publica na raiz do site como a prévia do link
```

## Fontes e publicação

O mock (`04-dados/mock/`), os tokens (`03-design-system/tokens.css`), a fonte, os ícones, o mapa e as fotos (`05-recursos/`) são lidos das pastas de origem, sem cópia. A Vercel constrói esta pasta pelo `vercel.json` da raiz do repositório.

**A prévia do link.** As marcações estão no `index.html`, e a imagem é `public/previa-social.png`, a mesma de `05-recursos/readme/`. `node scripts/previa-social.mjs`, com o `npm run dev` ligado, refaz as duas. Se o endereço publicado mudar, o endereço da imagem no `index.html` muda junto. A capa do repositório no GitHub se troca em Settings › Social preview, com o mesmo arquivo.

Nenhuma integração real acontece aqui. O GPS, a cerca, a rede, a câmera, o servidor e o relógio são simulados; o palco, as sementes e o ritmo de apresentação não devem ser levados pro produto ([o que o protótipo simula](../../08-handoff/o-que-o-prototipo-simula.md)).
