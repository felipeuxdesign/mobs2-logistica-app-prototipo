# O handoff de design

Esta pasta é o handoff do design pro desenvolvimento: por onde começar cada tarefa, o que é norma, o que é só do protótipo, a stack, o que o produto ainda precisa decidir e como conferir o produto contra o desenho. O [protótipo navegável](https://mobs2-logistica-app-prototipo.vercel.app) mostra o uso pretendido, tela por tela, nos dois temas e nos dois materiais; o comportamento, os textos, as medidas e as referências estão nas fontes deste repositório, que é a fonte da verdade do desenho. A stack do produto é do time ([`stack.md`](stack.md)).

O que tem: 33 telas em cinco fluxos (32 da spec e o Perfil, M04-03; o início das entregas é a chegada na 1ª parada, M08-15) · 169 quadros de 390 × 844, 338 nos dois temas · 13 folhas de design system, com os tokens no claro e no escuro, e o material sólido, a alternativa ao vidro (A12 e A13) · 45 casos e 98 referências do dia no mock, com o gate · 83 decisões de construção (C-84 a C-131, C-133 a C-153, C-157 a C-159 e C-200 a C-210) e 41 do protótipo (PA-01 a PA-41).

## Por onde começar, pela tarefa

| Pra | Leia, nessa ordem |
|---|---|
| Entender o produto | `01-produto/historia.md`, `usuario.md`, `dominio.md`, `historias.md` e `fluxos.md` |
| Construir uma tela | a pasta dela em `02-telas/` (`tela.md`, `estados.md`, `textos.md`, `animacao.md` e os quadros), `03-design-system/componentes.md` e `04-dados/contrato.md` |
| O design system | `03-design-system/README.md`, `tokens.json` (ou `tokens.css`), `leis.md`, `movimento.md`, `notas-de-construcao.md` e as folhas A01 a A08 e A11 a A13 (a A09 e a A10 são o palco do protótipo; a A12 e a A13, o material sólido, a alternativa ao vidro) |
| O dado | `04-dados/contrato.md`, `formatos.md`, `divergencias.md` e o mock (`04-dados/mock/`: o da web, que o app lê, e o do app) |
| As integrações (GPS e cercas, câmera e assinatura, a fila sem rede, o mapa e a navegação, SMS, os eventos pra web) | `stack.md` e `o-que-o-prototipo-simula.md` |
| Testar | `conferir-contra-o-design.md` e o gate (`node 04-dados/gate/gate.mjs`, da raiz) |
| Entender uma decisão | `07-decisoes/`, uma por arquivo; as do protótipo, em `06-prototipo/prototipo.md` |
| O que ainda está aberto | `o-que-o-produto-decide.md`: os valores que pedem um lugar no cadastro, as decisões que mexem em regra, o que a spec deixou em aberto e os avisos do sistema, cada um com o que vale até decidir; o que o desenho ainda vai desenhar está em `02-telas/pendencias-do-desenho.md` |
| Saber se a spec está toda no desenho | `mapa-da-spec.md` |

## O que é norma

- o comportamento: `02-telas/<linha>/tela.md` e `estados.md`;
- os textos exatos: `02-telas/<linha>/textos.md`;
- a aparência: os quadros (`02-telas/<linha>/quadros/`: o claro é o aprovado no canvas; o escuro sai dos tokens) e as folhas (`03-design-system/folhas/`);
- os tokens, as leis, o movimento e as notas de construção: `03-design-system/`;
- o dado: `04-dados/mock/`, com o contrato em `04-dados/contrato.md`;
- quando discordam, o mock ganha no dado, o quadro ganha na aparência e a documentação diz o porquê (`../CLAUDE.md`). Decisão marcada como substituída em `07-decisoes/README.md` não vale mais.

## O que é só do protótipo

Não leve pro produto: o dia fixo (17/09/2026) e o relógio que anda com a simulação; o mock em JSON; o palco (o botão do canto com as linhas, os estados do lado, o player da perna com as velocidades 0,5×, 1× e 2×, a chave do material e a M01 do painel, que recomeça o dia); a moldura do aparelho e a barra de status desenhada; qualquer senha entrando e o código 461027; a câmera que devolve a foto do mock; o mapa desenhado sem tiles; o registro que some ao recarregar; o Automático que fica no claro. Como cada um é no produto: `o-que-o-prototipo-simula.md`.

## A stack

O protótipo usa Vite, React 18 e JavaScript, o padrão da casa pra protótipo, e isso não decide nada do produto (nativo, multiplataforma ou web instalável é escolha do time). O que o desenho pede de qualquer stack, dos tokens como variáveis ao GPS em segundo plano, à fila no aparelho e aos eventos pra web: `stack.md`.

## Os arquivos desta pasta

| Arquivo | O que é |
|---|---|
| `o-que-o-prototipo-simula.md` | o que é de mentira no protótipo e como é no produto |
| `conferir-contra-o-design.md` | o gabarito, a régua e o que o desenho já passou: como provar que a tela construída é a do desenho |
| `o-que-o-produto-decide.md` | o que o produto ainda decide (os valores que pedem um lugar no cadastro, as decisões que mexem em regra, o que a spec deixou em aberto e os avisos do sistema) e o que vale até decidir |
| `mapa-da-spec.md` | cada requisito da spec do app ligado ao quadro ou à regra que o mostra |
| `stack.md` | o que o desenho pede de qualquer stack; a stack do produto é do time |
