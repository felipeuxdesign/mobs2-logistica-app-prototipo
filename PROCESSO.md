# Como o projeto foi construído

O protótipo foi construído por um agente de IA (Claude Code) a partir de um desenho já fechado, sob a direção do designer de produto. Esta página descreve o método: como o trabalho foi dividido, como cada entrega foi verificada e como as revisões entraram depois da primeira versão.

## Os papéis

- **Requisitos e regras de negócio:** o gerente de produto deixou a spec do produto (o escopo, as regras e as 33 telas do app) e um wireframe navegável com os fluxos validados. As duas fontes ficam intocadas, fora deste repositório.
- **Direção de produto e design:** o designer resolve o como (a hierarquia, os estados e o desenho de cada tela), aprova cada rodada e publica.
- **Desenho:** cada tela, momento e estado é entregue como um quadro em HTML e PNG, com a ficha de comportamento, os estados, os textos e o movimento.
- **Construção:** o agente implementa o app a partir dos quadros e das fichas, mede o resultado e registra cada diferença.

## As regras que governam o agente

O [`CLAUDE.md`](CLAUDE.md) da raiz é a lei do projeto, e o [`06-prototipo/CLAUDE.md`](06-prototipo/CLAUDE.md) é a lei de construir o protótipo. As principais:

- **Construir o que está descrito, sem redesenhar.** Se algo parece errado, o agente mede, prova e escreve; nunca corrige o desenho por conta própria.
- **Medir antes de afirmar.** Contagens, medidas, cores e textos saem dos quadros e do mock, nunca da memória.
- **Nenhum valor solto.** Cada cor, tamanho, espaço, duração e sombra vem de um token; o que não é token mora num arquivo só, com o nome do papel.
- **Mesma entrada, mesma saída.** O dia é fixo (quinta, 17/09/2026), a hora de cada quadro vem do mock, e nada é aleatório. Por isso cada print é reproduzível.
- **O estado é a mesma tela com outro dado.** Nenhum estado é desenhado à parte: é o app montado com o dado de um caso do mock.
- **Desvio com nome.** Quando a realidade impede a especificação, o agente faz o possível e registra a diferença e o motivo. Os desvios em vigor estão no topo do [`CHANGELOG.md`](CHANGELOG.md).

## Quem ganha quando discordam

O **mock** ganha no dado, o **quadro** ganha na aparência e a **documentação** diz o porquê. Onde o app e a web contam o mesmo fato, vale a web (C-94). As brigas conhecidas estão resolvidas em [`04-dados/divergencias.md`](04-dados/divergencias.md).

## O ciclo de trabalho

O protótipo nasceu em ciclos, cada um com o que entra e como se prova que ficou pronto, e terminou com a conferência e um commit.

| Ciclo | O que entrou | Como se provou |
|---|---|---|
| Estudo | a pasta inteira lida na ordem do `GUIA-DE-LEITURA.md`, e o plano | o gate do mock aprovado e toda referência com dado |
| Fundação | o projeto, os tokens, a fonte, o aparelho vazio, o estado do dia, o relógio e os endereços | o app abrindo pelo `?ref=` |
| Design system | as peças das folhas, numa vitrine nos dois temas | cada peça lado a lado com a folha |
| Casca e palco | as barras, a folha, o diálogo, o toast, a troca de tela e o palco da A09 | o palco contra a folha |
| Mapa | a projeção, a vista, a base viva, as marcas e a navegação | o mapa vivo ao lado da vista do quadro |
| Telas | as 34 telas, fluxo por fluxo | cada referência contra o PNG claro |
| Simulação | o mundo andando no fluxo e os caminhos de ponta a ponta | os caminhos andados por script |
| Varredura | os tokens, o travessão, o toque, o nome acessível e o build de produção | o gate, o acessível e o build |

Depois da primeira versão, as rodadas de revisão do desenho (18/10, 19/10 e 20/11, a do vidro, das 17 linhas e do teclado do iPhone) e as revisões de apresentação entraram pelo mesmo caminho: o desenho muda primeiro, a pasta registra, e o protótipo segue quadro por quadro. A de 20/11 entrou em dois passos: a numeração primeiro, provada pixel a pixel contra a versão de antes, e o desenho depois. Cada versão está no [`CHANGELOG.md`](CHANGELOG.md).

## A verificação

- **Comparação pixel a pixel.** O Playwright abre cada referência com `?ref=&so-app=1`, em 390 × 844, e compara com o quadro. A régua é a da exportação dos quadros: até 48 de diferença em 255 é antisserrilhado de fonte e de curva e passa; mais de 8 pixels acima de 48, ou qualquer pixel acima de 96, reprova.
- **A calibração.** O PNG exportado e o mesmo quadro HTML desenhado em outra máquina já diferem entre si pelo antisserrilhado. Por isso o script compara o app com o quadro HTML desenhado no mesmo navegador e mostra ao lado a diferença contra o PNG (`06-prototipo/app/testes/calibrar.mjs`). Quando as duas batem, a diferença é da máquina, não do app.
- **Os caminhos.** O caminho feliz (106 passos, do login ao resumo e ao Perfil, com os avisos do salto do dia), o primeiro acesso, o esqueci a senha, o retorno no meio do dia, o mundo (a perna até a cerca, o sem GPS e o código errado), a parada inteira não entregue, a nenhuma marcada, a parcial, o Voltar da parada, a refeição e o palco (o teclado, o material e o painel aberto, com a M01 recomeçando o dia) são tocados por script, como uma pessoa, sem erro no console.
- **O sólido.** O mesmo quadro com a classe `sd` é o gabarito do sólido: a comparação pixel a pixel roda também com `?material=solido`; e, em cada referência, nos dois temas, as caixas de tudo no aparelho são medidas no vidro e no sólido, uma a uma (nenhuma pode mudar de lugar ou de tamanho), e no sólido nenhuma peça pode ter desfoque nem fundo translúcido.
- **A acessibilidade.** Em cada referência: o alvo de toque de 48 (44 no link de texto), o nome acessível de cada tocável e nenhum texto cortado.
- **As varreduras.** Cor, duração e sombra fora de token, travessão, dado guardado no navegador, relógio do computador, chamada pra fora e hover no app.

O resultado da versão atual (1.6): das 322 comparações (161 referências nos dois temas), 318 iguais pela régua e 4 desvios nomeados (o diálogo da M07-01 e o cartão da M07 por baixo da folha da M16-00, nos dois temas), nenhuma reprovada; no sólido, o mesmo resultado, e nenhuma das 37.150 caixas medidas muda de lugar entre os dois materiais. Os desvios estão no [`CHANGELOG.md`](CHANGELOG.md), com o porquê.

## Os achados que viraram regra

| Achado | Como ficou |
|---|---|
| O PNG dos quadros difere do mesmo HTML desenhado em outra máquina | a régua compara com o quadro desenhado no mesmo navegador e mostra a diferença contra o PNG ao lado |
| No build, o minificador reescreve `220ms` como `.22s`, e a leitura do token dava 0,22 ms | a leitura das durações entende as duas unidades |
| O pacote principal tinha 1,3 MB, com a biblioteca de ícones inteira | os ícones do dicionário entram um a um: 584 kB |
| O toast não sumia com o relógio andando | o tempo do toast conta de quando ele aparece |
| Na chegada, o mapa girava uns 120° em pouco mais de 1 s | perto da cerca, o rumo é o do último trecho da perna |
| Botões sem ação (o Centralizar da M12, o Usar a assinatura com o papel vazio) | cada um ganhou a resposta ou ficou travado, dizendo o que falta |
| A mesma página dava fotos diferentes de uma rodada pra outra (43 de 429, de 1 a 33 de diferença) | a prova da numeração fotografou sem GPU e com a rasterização num fio só |
| O CSS da tela bloqueada dos quadros não tinha escopo e mudava outras peças (o Ver fila da faixa da fila, o aviso) | virou pendência do desenho, resolvida em 22/11 (o CSS ficou debaixo de `.sis`); o protótipo voltou à A04 e à A06 |
| 17 quadros escuros com mapa saíram com a base do claro | o mapa seguiu escuro, com o desvio nomeado, até o desenho exportar de novo, em 22/11 |
