# Guia de leitura

O [README](README.md) diz o que é o projeto, mostra o protótipo e explica como rodar. Este guia diz o que ler depois, e em que ordem, conforme o que você veio fazer. O app do motorista é a ponta do SGF Logística: a web da torre é outro repositório (`mobs2-logistica-web-prototipo`), com o mesmo dia, o mesmo herói e o mesmo mock.

## O caminho de cada leitor

| Se você vai… | Leia, nesta ordem |
|---|---|
| **avaliar o projeto** (recrutamento, liderança) | [o protótipo navegável](https://mobs2-logistica-app-prototipo.vercel.app) → [o produto em uma página](01-produto/historia.md) → [as decisões](07-decisoes/README.md) → [como foi construído](PROCESSO.md) |
| **escrever sobre o projeto** (um case, uma apresentação) | [o README](README.md), com os números e [o material do projeto](README.md#o-material-do-projeto) → [o produto em uma página](01-produto/historia.md) → [quem usa](01-produto/usuario.md) → [as decisões](07-decisoes/README.md) → [o método](PROCESSO.md) → [as versões](CHANGELOG.md) |
| **ver o código** | [o protótipo](06-prototipo/app/README.md) → [as peças](06-prototipo/app/src/app/ds/) → [os tokens](03-design-system/tokens.css) → [como conferir contra o desenho](08-handoff/conferir-contra-o-design.md) |
| **entender o produto** | [o produto em uma página](01-produto/historia.md) → [quem usa](01-produto/usuario.md) → [o domínio](01-produto/dominio.md) → [as histórias](01-produto/historias.md) → [os fluxos](01-produto/fluxos.md) → [as decisões](07-decisoes/README.md) |
| **construir o produto** | [o handoff de design](08-handoff/README.md) → [o domínio](01-produto/dominio.md) → [as telas](02-telas/README.md) → [o design system](03-design-system/README.md) → [os dados](04-dados/README.md) → [as decisões](07-decisoes/README.md) |
| **construir ou mudar o protótipo** | [a lei da raiz](CLAUDE.md) e [a lei do protótipo](06-prototipo/CLAUDE.md) → [como o protótipo simula](06-prototipo/prototipo.md) e [o palco](06-prototipo/palco.md) → a ordem logo abaixo |
| **entender como foi feito** | [o método](PROCESSO.md) → [as versões](CHANGELOG.md) → [as decisões](07-decisoes/README.md) |

## A ordem de quem constrói o protótipo

Quem constrói o protótipo (o agente de IA; o método está no [`PROCESSO.md`](PROCESSO.md)) lê a pasta inteira, nesta ordem, e abre cada referência:

1. [`CLAUDE.md`](CLAUDE.md) (a lei da raiz) e [`06-prototipo/CLAUDE.md`](06-prototipo/CLAUDE.md) (a lei do protótipo)
2. [`06-prototipo/prototipo.md`](06-prototipo/prototipo.md) e [`06-prototipo/palco.md`](06-prototipo/palco.md): como o protótipo simula o app e o mundo, e o palco em volta do aparelho
3. [`01-produto/`](01-produto/): o domínio, quem usa, os fluxos e as histórias
4. [`03-design-system/`](03-design-system/README.md): tokens, leis, movimento, componentes, notas de construção e as treze folhas
5. [`04-dados/`](04-dados/README.md): o contrato, os formatos, o mock, os casos, as divergências e o gate
6. [`02-telas/`](02-telas/README.md): o inventário e, linha por linha, a ficha (`tela.md`), as regras (`regras.md`), os estados, os textos, o movimento e cada quadro nos dois temas
7. [`05-recursos/`](05-recursos/README.md): a fonte, a marca, os ícones, o mapa e as fotos
8. [`07-decisoes/`](07-decisoes/README.md) e [`08-handoff/`](08-handoff/README.md)

## Os códigos

As 33 telas moram em 17 linhas (M01 a M17), como no canvas, e cada linha é uma pasta de `02-telas/`. O quadro se cita pela linha e pelo número (M10-03 é o quadro 03 da M10). A tela se cita pelo código da linha quando é a primeira dela (M08, a Navegação no mapa) e pelo quadro em que começa nas outras (M08-05, o Alerta de área). As folhas do design system vão de A01 a A13. A numeração de antes (34 telas, de M01 a M34, até a versão 1.3) aparece só onde se conta o que já foi (`CHANGELOG.md`, `07-decisoes/`), e o de-para está em [`02-telas/de-para.md`](02-telas/de-para.md).

## As três fontes, e quem ganha

**A referência diz como parece. O mock diz o que aparece. A documentação diz por quê.** Quando duas discordam, **o mock ganha** sobre o dado e **a referência ganha** sobre a aparência, e a divergência é nomeada no [`CHANGELOG.md`](CHANGELOG.md), nunca resolvida em silêncio. Onde o app e a web contam o mesmo fato, vale a web (C-94); as brigas que já se conhecem estão resolvidas em [`04-dados/divergencias.md`](04-dados/divergencias.md).
