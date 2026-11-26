# SGF Logística · App do motorista

**Design de produto e design engineering do app mobile do motorista de entrega: ele executa no celular a rota que a torre publicou na web e devolve o realizado e a prova de cada entrega.** Do problema ao protótipo navegável em código, com o design system, as 169 referências desenhadas e o handoff para o desenvolvimento.

> **Isto é um protótipo, não o produto.** O app daqui roda no navegador, com dados de exemplo e sem GPS, câmera, servidor ou mapa de verdade. Ele é a especificação viva do produto: o comportamento, os textos e o desenho de cada tela.
>
> **Repositório da MOBS2.** O produto, o design e o código são da empresa. Veja [Equipe e uso](#equipe-e-uso).

<p align="center">
  <img src="05-recursos/readme/caminho-do-motorista.gif" alt="O dia do motorista no protótipo: o login, a agenda com a R-014, a rota, o veículo, o checklist e a saída pela cerca, a primeira entrega, a ida até a parada 2, a pausa, a navegação até a parada 9, o registro com o canhoto e a assinatura, a volta ao CD, a conferência da carga e o resumo da rota" width="330">
</p>

<p align="center"><b><a href="https://mobs2-logistica-app-prototipo.vercel.app">Abrir o protótipo →</a></b></p>

## Em números

| telas | referências desenhadas | tokens | folhas do design system | roteiros de navegação | decisões registradas |
|---|---|---|---|---|---|
| 33 | 169 | 164 | 13 | 14 | 83 |

As 169 referências são 33 telas, 72 momentos e 64 estados, nos dois temas: 338 quadros. O design system tem dois temas e dois materiais, o vidro e o sólido, com 76 ícones Lucide e 7 glifos de manobra. O produto tem 68 histórias de usuário; os dados de exemplo, 45 casos e 98 referências do dia; e o protótipo, mais 40 decisões de simulação.

O desenho chegou em 17/10/2026, e a primeira versão do protótipo, inteira, no dia seguinte. As revisões vieram de 18/10 a 23/11, em seis versões.

## O problema

O motorista é quem produz o dado em que a torre confia: a saída, a chegada, a prova da entrega e o porquê da não-entrega. Se o app atrapalha, ele pula o registro, registra depois ou registra errado, e a torre volta a não saber o que aconteceu. E ele usa o app numa mão só, no sol, com pressa e às vezes sem rede.

## A resposta

**O evento nasce do mundo, não do botão**, o app diz o que falta pra seguir, e **nada se perde sem rede**.

O app conduz o dia da rota, do pátio ao encerramento:

1. **Entra** com o código da empresa gravado e o usuário lembrado; no primeiro acesso, confirma o telefone e cria a senha.
2. **Mostra a agenda do dia**: a rota publicada pela torre, com a janela, as paradas, as entregas, o veículo e a equipe.
3. **Prepara a saída**: confirma o veículo e o hodômetro, a equipe e o checklist da carga e dos documentos. A saída registra sozinha quando o veículo cruza a cerca do CD.
4. **Navega parada por parada**, com a manobra, a velocidade e o limite da via, a chegada prevista, a refeição prevista no caminho e os alertas de área e de janela, sem nada tomar a tela enquanto o veículo anda.
5. **Registra a parada de uma vez**: o botão conta os pedidos por fazer, cada pedido tem o seu canhoto, e quem recebeu escreve o nome e assina. Na não-entrega, um motivo do cadastro e as fotos que ele pede valem pra parada inteira, com um registro por pedido.
6. **Pausa e troca** o que precisar no caminho: o veículo, o auxiliar, o motorista, a ocorrência com foto, o retorno ao CD no meio do dia.
7. **Volta ao CD**: a chegada registra pela cerca, a carga é conferida pela expedição e a rota só encerra quando as condições fecham.
8. **Guarda tudo sem rede**: cada registro grava com a hora do fato e sobe na ordem, um por vez, quando a rede volta.

<p align="center">
  <img src="05-recursos/readme/telas.png" alt="Quatro telas do app: a agenda do dia com a R-014 não iniciada, a navegação até a parada 9 com a manobra, a velocidade e o limite da via, o registro de entrega com o canhoto e a assinatura, e o resumo da rota encerrada com 17 de 18 entregas" width="760">
</p>
<p align="center"><sub>A agenda do dia · a navegação até a parada · a entrega com a prova · o resumo da rota</sub></p>

## As escolhas de design

- **O evento é do mundo, não do botão.** A saída e a chegada nascem do cruzamento das cercas, e a chegada na 1ª parada já abre as entregas. Sem GPS, existe o registro manual, que sobe marcado. ([C-98](07-decisoes/C-98-m12-m22-m32-sem-gps-a-saida-e-a-chegada.md))
- **A parada é a unidade, e o pedido é a escolha.** O motorista registra a parada inteira de uma vez, e desmarca só o pedido que não foi. ([C-141](07-decisoes/C-141-m09-m10-m11-a-parada-e-a-unidade-e-o-pedido.md), [C-144](07-decisoes/C-144-m11-a-parada-inteira-nao-entregue.md))
- **Um polegar, uma ação.** A ação que leva a rota adiante mora sempre no mesmo lugar, na barra de baixo, ao alcance do polegar, em toda tela. ([C-134](07-decisoes/C-134-m08-a-acao-da-rota-fica-na-barra-de-baix.md))
- **O app diz o que falta.** Nenhum botão fica num cinza mudo: "Faltam os canhotos e a assinatura", "Faltam 2 itens pra sair".
- **Nada se perde sem rede.** O sem rede tem um sinal só, a faixa embaixo do cabeçalho, e a fila sobe na ordem do registro, com a hora do fato. ([C-90](07-decisoes/C-90-todas-o-caminho-feliz-e-com-rede.md), [C-105](07-decisoes/C-105-m26-na-ordem-do-registro-com-a-hora-do-f.md))
- **O mesmo dia da web.** O app conta o mesmo dia, com os mesmos números, que a torre vê na web. Quando os dois contam o mesmo fato, vale a web. ([C-94](07-decisoes/C-94-todas-vale-o-mock-da-web.md))
- **Dois temas e dois materiais, um desenho.** O claro é o padrão, porque o dia do motorista é de sol; o escuro nasce dos mesmos tokens, e o motorista escolhe no Perfil. O vidro é o material padrão; o sólido é a alternativa, com o mesmo desenho, pra quando o vidro não existe ou não é o certo, e quem escolhe é o aparelho. ([C-153](07-decisoes/C-153-todas-o-material-solido-como-alternativa.md))

<p align="center">
  <img src="05-recursos/readme/temas.png" alt="A navegação até a parada 9 nos dois temas: no claro, com o cartão da manobra em índigo, e no escuro, com o mesmo cartão no azul do ícone, com a letra branca, sobre o mapa escuro" width="380">
</p>

As 83 decisões de construção, cada uma com o que a spec dizia, o que o desenho fez e o porquê, estão em [`07-decisoes/`](07-decisoes/).

## Do desenho ao código

O protótipo não imita o design: ele é o design rodando.

- **O design system em código.** Os 164 tokens são CSS, e o escuro nasce do claro trocando só as cores; o vidro e o sólido saem dos mesmos tokens. As peças são componentes React construídos no projeto, sem biblioteca de fora, com uma vitrine que mostra cada uma. Os tokens também saem em JSON, pra qualquer outra plataforma.
- **A fidelidade medida.** Cada referência que o protótipo monta é fotografada no Chromium e comparada pixel a pixel com o quadro desenhado, nos dois temas e nos dois materiais: as 330 comparações iguais em cada material, sem nenhum desvio. O que fica fora da comparação, a M04-13 e o mapa vivo, tem nome e motivo no `CHANGELOG.md`.
- **Os testes de navegação.** 14 roteiros andam pelo app tocando pelos nomes acessíveis, como o motorista faria. O caminho feliz tem 112 passos, do login ao resumo da rota e ao Sair.
- **Mesma entrada, mesma saída.** O dia é fixo (quinta, 17/09/2026), a hora de cada referência vem do mock, e nada é aleatório. Uma checagem reprova cor, duração ou relógio solto no código, e qualquer dado guardado no navegador.
- **O mapa desenhado pelo código.** Belo Horizonte a partir de latitude e longitude, com a navegação, as cercas e o realizado do dia, sem tiles de fora.
- **O movimento dentro das leis.** Os tempos e a curva saem dos tokens, e a opção de reduzir movimento é respeitada.

<p align="center">
  <img src="05-recursos/readme/vidro-e-solido.png" alt="A navegação até a parada 9 em quatro aparelhos lado a lado: no vidro e no sólido, no claro e no escuro, com a manobra, os controles do mapa, o velocímetro e a barra da navegação no mesmo lugar nos quatro" width="720">
</p>
<p align="center"><sub>Uma das treze folhas do design system: o vidro e o sólido, no claro e no escuro, com o mesmo desenho</sub></p>

**As tecnologias:** **React 18** e **Vite**, a fonte **Inter** e os ícones **Lucide**, a comparação visual com **Playwright** e **pixelmatch**, e a publicação na **Vercel**.

## O método com IA

O protótipo foi construído por um agente de IA (Claude Code) sob a direção do designer, a partir de um design já fechado. O agente constrói o que está descrito, sem redesenhar, e mede antes de afirmar. Quando a pasta não responde, ele decide pelo domínio, pelas leis e pelo mock, e escreve a decisão; quando a realidade impede a especificação, a diferença é registrada com o motivo.

As regras que governam o agente estão no [`CLAUDE.md`](CLAUDE.md), e o método inteiro, no [`PROCESSO.md`](PROCESSO.md).

## O protótipo

O protótipo roda no navegador e anda só por toque, do login ao resumo da rota, no dia da R-014: quinta, 17/09/2026, com 10 paradas e 18 entregas saindo do CD Barreiro, em Belo Horizonte. No computador, o celular aparece em tamanho real dentro de um palco:

- o quadrado no canto abre o painel com todas as linhas, as do caminho e as de fora dele, o Modo escuro e o **Material**, vidro ou sólido; ele fica aberto enquanto se troca de tela, e a M01 recomeça o dia;
- a coluna **Estados desta tela**, no meio da altura do celular, traz os quadros da linha em que o app está, na ordem do dia e em grupos, e mostra os exemplos parados (erros, sem rede, sem GPS, fora da janela e outras condições), montados pelos dados de exemplo. O toque não avança esses estados; o **Voltar ao fluxo** devolve o caminho;
- com o veículo andando no mapa, embaixo da lista fica um player da perna: pra onde ele vai, a hora em que chega e a linha do tempo até a cerca, com o play e a velocidade (abre no 2×); quando o protótipo pula o relógio, a coluna diz até onde o dia andou e o que se registrou sozinho;
- cada tela, momento e estado tem um link próprio, como `?ref=M09-00`, `?ref=M08-07&tema=escuro` ou `?ref=M07-00&material=solido`.

No celular, o app ocupa a tela inteira, e o palco abre com `?palco=1`, na aba da borda direita. Nada fica guardado: recarregar volta ao começo do dia, e o tema e o material ficam no endereço.

## O handoff

O projeto vai pro desenvolvimento com uma ficha por tela (o comportamento, as regras, os estados, os textos exatos e o movimento), o design system pronto em CSS e JSON, o contrato dos dados, o que o protótipo simula e o produto precisa construir, o que o produto ainda decide e o guia de comparação contra o desenho. O protótipo é a especificação viva: cada estado tem link próprio, e o dev abre a tela exata. O handoff está em [`08-handoff/`](08-handoff/README.md).

O protótipo simula o GPS, a câmera, a rede e o servidor. A navegação, a captura das evidências, a persistência sem rede e a integração com a web precisam ser implementadas no produto.

## O material do projeto

| O quê | Onde |
|---|---|
| o GIF do dia do motorista | [`05-recursos/readme/caminho-do-motorista.gif`](05-recursos/readme/caminho-do-motorista.gif) |
| as telas, os dois temas e os dois materiais, em imagem | [`05-recursos/readme/`](05-recursos/readme/) |
| a imagem de capa, em 1280 × 640 | [`05-recursos/readme/previa-social.png`](05-recursos/readme/previa-social.png) |
| as 13 folhas do design system | [`03-design-system/folhas/png/`](03-design-system/folhas/png/) |
| cada tela, momento e estado, nos dois temas, em PNG | `02-telas/*/quadros/` |
| o produto em uma página | [`01-produto/historia.md`](01-produto/historia.md) |
| quem usa | [`01-produto/usuario.md`](01-produto/usuario.md) |
| os princípios e o vocabulário | [`01-produto/dominio.md`](01-produto/dominio.md) |
| os fluxos | [`01-produto/fluxos.md`](01-produto/fluxos.md) |
| as decisões | [`07-decisoes/`](07-decisoes/README.md) |
| o método | [`PROCESSO.md`](PROCESSO.md) |
| as versões, com as datas | [`CHANGELOG.md`](CHANGELOG.md) |

## O repositório

```
01-produto/          por que existe, pra quem, o domínio, as histórias e os fluxos
02-telas/            uma pasta por linha (as 33 telas em 17 linhas): ficha, regras, estados, textos, movimento e as referências nos dois temas
03-design-system/    tokens (os dois temas), leis, movimento, componentes, notas de construção e as treze folhas, com o material sólido
04-dados/            o contrato, os formatos, o mock, os casos, as divergências e a checagem que confere tudo
05-recursos/         a fonte, a marca, os ícones, o mapa de BH, as fotos do mock e as imagens deste README
06-prototipo/        o protótipo navegável, como ele simula o produto, o palco e o roteiro de validação
07-decisoes/         o porquê de cada escolha de construção, com o que a spec dizia
08-handoff/          o handoff de design: o que é norma, o que é só do protótipo, a stack, o que o produto decide e a comparação
```

A ordem de leitura de cada perfil está no [`GUIA-DE-LEITURA.md`](GUIA-DE-LEITURA.md). A Vercel constrói só o `06-prototipo/app/`, pelo `vercel.json` da raiz.

## Rodar localmente

```bash
cd 06-prototipo/app
npm install
npm run dev
```

Abre em `http://localhost:5180`. Na mesma pasta, rode `npm run gate` para conferir o mock e as regras do código, e `npm run build` para gerar o build. A comparação visual, os roteiros de navegação e a acessibilidade estão no [README do protótipo](06-prototipo/app/README.md).

## Equipe e uso

**Equipe da MOBS2:**
- design de produto, design system e protótipo: Luiz Felipe Silva Correia, designer de produto;
- requisitos e regras de negócio: Thacyo Lima, gerente de produtos;
- validação do protótipo e priorização do backlog para o desenvolvimento: Bruno Santana.

**Uso:** o produto, o design e o código são da **MOBS2 COMERCIO E SERVICOS LTDA - EPP**, e este repositório é da empresa. O conteúdo é para consulta: usar em outro produto, copiar ou distribuir depende de autorização da empresa. Os termos estão no [`LICENSE`](LICENSE).

**O que é de terceiros** segue a licença de cada um:
- a fonte **Inter**, sob a SIL Open Font License 1.1, com o texto da licença em [`05-recursos/fontes/`](05-recursos/fontes/);
- os ícones do **Lucide**, sob a licença ISC, com o texto em [`05-recursos/icones/`](05-recursos/icones/).

Os dados de exemplo são inventados: a transportadora, os motoristas, os clientes, as placas e os telefones. O gestor que publica a escala leva o nome do gerente de produto, como homenagem, e os endereços usam ruas de Belo Horizonte só para dar lugar ao mapa.
