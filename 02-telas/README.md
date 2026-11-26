# As telas

As 33 telas do app do motorista, em 17 linhas (M01 a M17), como no canvas: uma linha por tela ou por grupo de telas que se vivem juntas. São 169 quadros de 390 × 844, o tamanho do iPhone 12, 13 e 14. Cada pasta é uma linha e tem a ficha (`tela.md`), as regras de comportamento (`regras.md`), os estados (`estados.md`), os textos (`textos.md`), o movimento (`animacao.md`) e os quadros nos dois temas: o claro, aprovado no canvas, e o escuro, que sai dos tokens.

## Como ler o código

- **A linha**: M01 a M17. É o que o painel do palco lista.
- **O quadro**: a linha e o número dele. M10-03 é o quadro 03 da M10, e os estados continuam a conta depois dos quadros.
- **A tela**: numa linha que junta mais de uma tela, cada tela se cita pelo quadro em que começa (M08-05 é o Alerta de área); a primeira tela da linha se cita pelo código da linha (M08 é a Navegação no mapa).
- **A numeração de antes** (34 telas, de M01 a M34, até a versão 1.3; e as linhas M09 e M10 até a versão 1.5, renumeradas na rodada de 23/11/2026): o de-para está em [`de-para.md`](de-para.md) e, pra máquina, em [`de-para.json`](de-para.json). O `CHANGELOG.md` e os arquivos de `07-decisoes/` guardam os nomes de antes onde contam o que já foi.

Todos os quadros, com a tela de cada um e a conferência contra o canvas: [`quadros.json`](quadros.json).

O que o desenho ainda vai desenhar, as lacunas que pedem quadro: [`pendencias-do-desenho.md`](pendencias-do-desenho.md).

## As 17 linhas

| Linha | Nome | Quadros | Telas · momentos · estados | Pasta |
|---|---|---|---|---|
| M01 | Login | 7 | 1 · 2 · 4 | [`M01-login/`](M01-login/tela.md) |
| M02 | Login · o primeiro acesso | 13 | 3 · 6 · 4 | [`M02-login-o-primeiro-acesso/`](M02-login-o-primeiro-acesso/tela.md) |
| M03 | Login · recuperar a senha | 6 | 3 · 1 · 2 | [`M03-login-recuperar-a-senha/`](M03-login-recuperar-a-senha/tela.md) |
| M04 | Atividades do dia | 21 | 2 · 4 · 15 | [`M04-atividades-do-dia/`](M04-atividades-do-dia/tela.md) |
| M05 | Pré-rota | 11 | 3 · 5 · 3 | [`M05-pre-rota/`](M05-pre-rota/tela.md) |
| M06 | Saída da UO | 5 | 1 · 3 · 1 | [`M06-saida-da-uo/`](M06-saida-da-uo/tela.md) |
| M07 | Em deslocamento | 11 | 2 · 4 · 5 | [`M07-em-deslocamento/`](M07-em-deslocamento/tela.md) |
| M08 | Em deslocamento · a navegação | 16 | 2 · 6 · 8 | [`M08-em-deslocamento-a-navegacao/`](M08-em-deslocamento-a-navegacao/tela.md) |
| M09 | Na parada | 5 | 1 · 1 · 3 | [`M09-na-parada/`](M09-na-parada/tela.md) |
| M10 | Na parada · a entrega | 14 | 1 · 10 · 3 | [`M10-na-parada-a-entrega/`](M10-na-parada-a-entrega/tela.md) |
| M11 | Na parada · a não-entrega | 14 | 1 · 9 · 4 | [`M11-na-parada-a-nao-entrega/`](M11-na-parada-a-nao-entrega/tela.md) |
| M12 | Retorno à UO | 8 | 2 · 2 · 4 | [`M12-retorno-a-uo/`](M12-retorno-a-uo/tela.md) |
| M13 | Encerramento | 7 | 2 · 3 · 2 | [`M13-encerramento/`](M13-encerramento/tela.md) |
| M14 | Mais ações | 11 | 3 · 7 · 1 | [`M14-mais-acoes/`](M14-mais-acoes/tela.md) |
| M15 | Mais ações · as trocas | 10 | 3 · 5 · 2 | [`M15-mais-acoes-as-trocas/`](M15-mais-acoes-as-trocas/tela.md) |
| M16 | Pausa | 6 | 2 · 2 · 2 | [`M16-pausa/`](M16-pausa/tela.md) |
| M17 | Fila de sincronização | 4 | 1 · 2 · 1 | [`M17-fila-de-sincronizacao/`](M17-fila-de-sincronizacao/tela.md) |
| | **Total** | **166** | 33 · 69 · 64 | |

## As 33 telas

| Código | Tela | Linha | Fluxo | Quadros | Elemento-assinatura | No protótipo | Antes |
|---|---|---|---|---|---|---|---|
| M01 | Login | M01 · Login | Autenticação | 7 | O ícone do app com o LOGISTICS embaixo, que encolhem e ficam lado a lado quando o teclado sobe, e o código da empresa já conferido, com o nome dela embaixo. | caminho feliz | M01 |
| M02 | Telefone | M02 · Login · o primeiro acesso | Autenticação | 3 | O telefone do cadastro mascarado, com a frase de quem corrige embaixo. | cenário Primeiro acesso | M02 |
| M02-02 | Código | M02 · Login · o primeiro acesso | Autenticação | 6 | As seis caixas com o cursor e o teclado numérico do iPhone, com o SMS como sugestão. | cenário Primeiro acesso | M03 |
| M02-06 | Senha | M02 · Login · o primeiro acesso | Autenticação | 4 | A barra de força em cinco partes e a lista das regras, que vão ficando verdes. | cenário Primeiro acesso | M04 |
| M03 | Identificação | M03 · Login · recuperar a senha | Autenticação | 2 | Os três campos e o aviso de dados que não conferem. | cenário Esqueci a senha | M05 |
| M03-01 | Código | M03 · Login · recuperar a senha | Autenticação | 2 | As seis caixas e o teclado, com o erro em vermelho. | cenário Esqueci a senha | M06 |
| M03-02 | Nova senha | M03 · Login · recuperar a senha | Autenticação | 2 | O toast de senha alterada em cima do login vazio. | cenário Esqueci a senha | M07 |
| M04 | Atividades do dia | M04 · Atividades do dia | Atividades e pré-rota | 16 | O cartão da R-014 com o progresso por entregas; embaixo, a ação do status. | caminho feliz | M08 |
| M04-03 | Perfil | M04 · Atividades do dia | Atividades e pré-rota | 5 | A jornada como mostrador (5h42 de 8h, sem a pausa) e a aparência em três escolhas, com o Automático seguindo o celular. | caminho feliz, no fim do dia (o Sair) | M34 |
| M05 | Preview da rota | M05 · Pré-rota | Atividades e pré-rota | 2 | O mapa do previsto com o grupo 4 a 5 e o km calculado. | caminho feliz | M09 |
| M05-02 | Selecionar veículo | M05 · Pré-rota | Atividades e pré-rota | 6 | A lista com o previsto marcado e o hodômetro de saída embaixo. | caminho feliz | M10 |
| M05-05 | Selecionar equipe | M05 · Pré-rota | Atividades e pré-rota | 3 | O auxiliar da escala marcado e os de outras rotas travados. | caminho feliz | M11 |
| M06 | Saída da UO | M06 · Saída da UO | Execução | 5 | O pátio do CD Barreiro com a cerca, a portaria e o veículo, e o checklist embaixo. | caminho feliz | M12 |
| M07 | Em deslocamento | M07 · Em deslocamento | Execução | 5 | O cartão da próxima parada, com o botão Paradas, a distância do caminho, a chegada estimada e o atraso. | caminho feliz | M14 |
| M07-02 | Acompanhamento | M07 · Em deslocamento | Execução | 6 | A lista das paradas com o progresso e as linhas no estado do mapa. | consulta; o Voltar da parada abre ele (M07-10) | M15 |
| M08 | Navegação no mapa | M08 · Em deslocamento · a navegação | Execução | 13 | A manobra em vidro na cor da marca, com a distância grande e a rua. | caminho feliz | M16 |
| M08-05 | Alerta de área | M08 · Em deslocamento · a navegação | Ações durante a rota | 3 | A área proibida no mapa e o aviso do que aconteceu, com as horas. | caminho feliz | M33 |
| M09 | Na parada | M09 · Na parada | Execução | 5 | O mini mapa com a cerca de 45 m, as entregas da parada, uma por pedido, e o botão que conta as que faltam. | caminho feliz | M17 |
| M10 | Registrar entrega | M10 · Na parada · a entrega | Execução | 14 | Um canhoto por pedido e o nome com a assinatura de quem recebeu, no comprovante. | caminho feliz | M18 |
| M11 | Na parada · a não-entrega | M11 · Na parada · a não-entrega | Execução | 14 | A lista de motivos com o rádio e a marca de quem pede foto; na parada inteira, os pedidos marcados em cima. | caminho feliz | M19 |
| M12 | Retorno à UO | M12 · Retorno à UO | Pausa, retorno e encerramento | 5 | O mapa da volta e a carga que volta, com o pedido e o porquê. | caminho feliz | M22 |
| M12-02 | Chegada na UO | M12 · Retorno à UO | Pausa, retorno e encerramento | 3 | O hodômetro sugerido e a carga que muda de a conferir pra conferida. | caminho feliz | M23 |
| M13 | Encerrar rota | M13 · Encerramento | Pausa, retorno e encerramento | 3 | A lista das quatro condições com o sinal de cada uma. | caminho feliz | M24 |
| M13-02 | Resumo da rota | M13 · Encerramento | Pausa, retorno e encerramento | 4 | Os quatro indicadores, a linha do tempo e as 10 paradas do dia. | caminho feliz | M25 |
| M14 | Mais ações | M14 · Mais ações | Ações durante a rota | 1 | A folha com os dois grupos e o porquê das trocas no título do grupo. | consulta (a porta das ações) | M27 |
| M14-01 | Ocorrência | M14 · Mais ações | Ações durante a rota | 7 | O tipo de Parâmetros, a foto e o relato. | ação, no Mais ações | M28 |
| M14-06 | Retorno à UO no meio do dia | M14 · Mais ações | Ações durante a rota | 3 | Os cinco motivos de Parâmetros e o cartão de sair de novo no pátio. | cenário Retorno no meio do dia | M32 |
| M15 | Trocar veículo | M15 · Mais ações · as trocas | Ações durante a rota | 3 | Os motivos em chips e o veículo que entra, só do modelo da rota. | ação, no Mais ações | M29 |
| M15-03 | Trocar auxiliar | M15 · Mais ações · as trocas | Ações durante a rota | 3 | A lista de quem pode entrar, com os travados e o seguir sem auxiliar. | ação, no Mais ações | M30 |
| M15-05 | Trocar motorista | M15 · Mais ações · as trocas | Ações durante a rota | 4 | O que fica com a viagem, a credencial de quem assume e como fica a atribuição. | ação, no Mais ações | M31 |
| M16 | Iniciar pausa | M16 · Pausa | Pausa, retorno e encerramento | 1 | A folha com refeição, descanso e abastecimento. | caminho feliz | M20 |
| M16-01 | Em pausa | M16 · Pausa | Pausa, retorno e encerramento | 5 | O cronômetro e a barra de 10:42 até 11:15. | caminho feliz | M21 |
| M17 | Fila de sincronização | M17 · Fila de sincronização | Pausa, retorno e encerramento | 4 | Os dois grupos, no aparelho e enviados, com o sinal de cada item. | consulta | M26 |

Três quadros são cenário do sistema e o protótipo não monta: a tela de início com o ícone (M01-06) e os dois avisos na tela bloqueada (M08-13 e M08-14). A tela Início das entregas saiu na rodada de 23/11/2026: o início das entregas é a chegada na cerca da 1ª parada (M08-15), sem cartão e sem confirmação (C-99), e o item da spec segue coberto, sem tela própria. Eles mostram o ícone, o nome e o texto do app fora do app; a tela é do iPhone (A11).

## O dia que atravessa as telas

- **O dia.** quinta, 17/09/2026, o mesmo da web. A hora do mundo em cada quadro está no mock (`04-dados/mock/app.json`, `relogio`) e aparece dentro das telas; a barra de status é fixa em 9:41, a de mock de aparelho (A04). Nada é "agora" do relógio.
- **O herói.** 20418 - Anderson Ribeiro na R-014 · BH Sul · carteira A, saindo do CD Barreiro no V-014 - MOB-4C21 - VUC 3/4 - 2022, com o auxiliar 30112 - Tiago Silva. 10 paradas, 18 entregas, 142,0 km previsto, das 06:00 às 12:40.
- **O que a web já diz.** login às 06:31; saída às 06:42 pela cerca; não-entrega do PED-88207 às 08:09; A-01 de 10:16 a 10:22; pausa de 10:42 a 11:20; às 11:20 na Av. Brasil, 14 de 18, rumo à 9 com chegada às 11:31 e 6 min de atraso.
- **O que só o app mostra.** as horas das paradas 1 a 5, os pedidos, a 9 às 11:31, a 10 às 12:02 fora da janela, a volta com 10,4 km de ocioso, a chegada às 12:43, a carga conferida às 12:48 e o encerramento às 12:50 com 141,8 km. A rede cai das 12:05 às 12:20.
- **Os casos.** o que não acontece na R-014 de 17/09 (primeiro acesso, recuperação, trocas, ocorrência, retorno no meio do dia, encerramento travado) aparece com o mesmo herói, marcado como caso na tabela de cada tela.

O mock inteiro, com cada caso, está em `../04-dados/`.

## Como ler

- **Tela**: a entrada, como abre no caminho feliz.
- **Momento**: aonde se chega tocando: folha, câmera, diálogo, o passo seguinte. Faz parte do fluxo.
- **Estado**: depende do mundo: sem rede, sem GPS, fora da cerca, fora da janela, erro, travado, vazio, carregando. Ocupa o lugar do que substitui.
- **No protótipo**: um fluxo só. O caminho feliz é a ordem do dia; o painel do palco lista as 17 linhas, as do caminho e as de fora dele, e todo estado fica do lado da tela, só pra ver (`06-prototipo/palco.md`, PA-24).
