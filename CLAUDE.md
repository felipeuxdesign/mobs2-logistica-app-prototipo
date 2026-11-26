# A lei da raiz

Vale pra qualquer IA que abrir esta pasta.

**Seu trabalho é construir o que está descrito, não redesenhar.** O desenho foi feito e aprovado num canvas; esta pasta é a fonte da verdade dele. Se algo parecer errado, meça, prove e escreva; nunca corrija o desenho por conta.

## Este projeto roda sem pausa

Não existe gate de aprovação nem espera por resposta. Estude, planeje e construa até o fim. Quando tiver dúvida:

1. de comportamento, o princípio do domínio decide (`01-produto/dominio.md`), com as leis do app (`03-design-system/leis.md`);
2. de aparência, o quadro e a folha decidem (`02-telas/`, `03-design-system/`);
3. de dado, o mock decide (`04-dados/`), e `04-dados/divergencias.md` já resolve as brigas conhecidas;
4. sem resposta em nenhum deles, decida pela usabilidade e, na dúvida, pela opção mais segura; escreva a decisão no `CHANGELOG.md` (e em `06-prototipo/prototipo.md`, como PA-41 em diante, se for decisão do protótipo) e siga.

## O método

- **Estude antes de construir.** A pasta inteira, na ordem do `GUIA-DE-LEITURA.md`, e cada referência aberta, sem exceção.
- **Meça antes de afirmar.** Tamanho, cor, texto e posição se conferem no quadro, não de memória.
- **Desvio nomeado, nunca silencioso.** Todo desvio do quadro ou da regra vai pro `CHANGELOG.md`, com o porquê.
- **A documentação segue o código** no mesmo ciclo: o que mudou no comportamento muda na ficha, no mock ou na decisão.
- **Mesma entrada, mesma saída.** O dia é fixo (quinta, 17/09/2026), a hora do mundo em cada referência é a do mock (`04-dados/mock/app.json`, `relogio`), a barra de status é fixa em 9:41 (A04) e nada é aleatório.

## O que é norma

- o comportamento: `02-telas/<linha>/regras.md` (as regras da linha, como no canvas), `tela.md` e `estados.md`; se a ficha disser diferente da regra, vale a regra, e a ficha é corrigida no mesmo ciclo;
- os textos exatos: `02-telas/<linha>/textos.md`;
- a aparência: os quadros (`02-telas/<linha>/quadros/`: o claro é o aprovado, o escuro sai dos tokens) e as folhas (`03-design-system/folhas/`);
- os tokens, as leis, o movimento e as notas de construção: `03-design-system/`;
- o dado: `04-dados/mock/`;
- a simulação e o palco: `06-prototipo/prototipo.md` e `palco.md`;
- os códigos: as 33 telas moram em 17 linhas (M01 a M17). O quadro é a linha e o número (M10-03); a tela se cita pelo código da linha quando é a primeira dela (M08) e pelo quadro em que começa nas outras (M08-05). A numeração de antes (M01 a M34) só aparece no `CHANGELOG.md`, em `07-decisoes/` e no de-para (`02-telas/de-para.md`).

## Quem ganha quando discordam

O **mock** ganha no dado, a **referência** (o quadro) ganha na aparência e a **documentação** diz o porquê. Quando discordam, a divergência é nomeada no `CHANGELOG.md`.

## O que nunca fazer

- número inventado: todo valor vem do mock;
- valor fora dos tokens (cor, tamanho, espaço, duração, sombra, vidro), fora as exceções nomeadas em `03-design-system/notas-de-construcao.md`;
- montar um estado como outra tela: o estado é a mesma tela com o dado do caso;
- interação que só existe com hover: é aparelho de toque;
- o destaque fora do lugar dele (primary é o que se toca pra avançar a rota, a seleção e o realizado; accent é só o previsto);
- falar tecnologia com o motorista (serviço, servidor, API);
- controle da simulação, nota de protótipo ou marcador de decisão dentro do app: eles moram no palco ou na pasta (C-91);
- travessão (U+2014) em qualquer texto, de tela ou de documento;
- dado guardado no navegador (`localStorage`, `sessionStorage`, IndexedDB): o protótipo volta ao mock ao recarregar;
- trocar o tema fora da Aparência do Perfil (M04-03): no app, o tema só muda ali, e o Modo escuro do palco é a mesma chave (PA-11).

## Os números desta versão

33 telas em 17 linhas e cinco fluxos (32 da spec e o Perfil, M04-03; o início das entregas é a chegada na 1ª parada, M08-15) · 169 quadros (33 telas, 72 momentos, 64 estados), 338 nos dois temas · 45 casos e 98 referências do dia · 195 regras de comportamento, linha por linha · 13 folhas de design system · 83 decisões de construção (C-84 a C-131, C-133 a C-153, C-157 a C-159 e C-200 a C-210) e 41 do protótipo (PA-01 a PA-41) · 76 ícones Lucide e 7 glifos de manobra · 6 fotos e 5 câmeras do mock · 12 arquivos de mock (10 da web e 2 do app).
