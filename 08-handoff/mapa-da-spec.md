# Mapa da spec · app do motorista M01 a M17

Cada requisito da spec (a spec de produto do PM, `sgf-logistica`, que fica fora deste repositório) ligado ao quadro que o mostra ou à regra escrita na ficha da tela. A meta é zero falta. As referências usam o código do quadro (M06-03); as decisões, o número delas em `07-decisoes/`.

Fonte: `references/app-motorista.md` (até 02/10) e as regras 1 a 12 do `spec.md` que valem no app. Desenho: os 157 quadros de `02-telas/` e as fichas (`estados.md`). As divergências escritas (C-84 a C-131 e C-133 a C-140) contam como ok.

Legenda: **ok** = um quadro mostra ou a ficha da tela escreve a regra · **ok, com pendência** = está no desenho, e o que falta está em `o-que-o-produto-decide.md` · **falta** = não aparece nem está escrito.

## O quadro e as telas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Viewport de referência 390 × 844 | todos os quadros, com a barra de status de 44 e o indicador de 34 dentro (C-85) | ok |
| 33 telas em cinco fluxos, com a numeração da spec | M01 a M17, uma pasta por linha (`02-telas/README.md`) | ok |
| O recado do wireframe no avatar da agenda (perfil, jornada e sair, numa folha) | M04-03, a folha do Perfil, com a Aparência (C-133) | ok, além das 33 |
| O Mais ações é a porta única do que sai da execução e volta pra ela | M14-00, com a pausa, a ocorrência, o retorno à UO e as três trocas; o alerta de área abre pela faixa (M08-07), porque não é ação do motorista | ok |

## Autenticação

| Requisito da spec | Onde está | Situação |
|---|---|---|
| O código da empresa sempre digitado e gravado no aparelho, sem QR e sem convite | M01-00 ("fica salvo neste aparelho"), M01-04 | ok |
| O código resolve a base antes de a credencial ser validada | M01-04 (código não encontrado, antes da senha) | ok |
| A senha padrão não abre a agenda: empurra pro primeiro acesso | M02-00 ("Entrar com a senha provisória: o primeiro acesso começa sozinho") | ok |
| O primeiro acesso e a recuperação compartilham o código e a nova senha | M02-02 e M03-01 (o mesmo código e o mesmo teclado), M02-06 e M03-02 (as mesmas regras) | ok |

## A rota como máquina de etapas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| As etapas saída da UO → início das entregas → entregas → retorno → encerrada, cada transição um evento com hora e posição | as etapas nas telas de transição (M06, M12, M12-02, M13, C-87; o início das entregas é a chegada na cerca da 1ª parada, M08-15); os eventos na linha do tempo do resumo, "os mesmos que a torre lê" (M13-03) | ok |
| A saída nasce do cruzamento da cerca da UO, não do botão | M06-02 ("A saída registra quando cruzar a cerca"), M06-03 | ok |
| O checklist de saída é interativo e trava o botão até os dois itens (o lacre se confere na operação, fora do app) | M06-00 ("Faltam 2 itens pra sair"), M06-01 | ok |
| A saída manual sem GPS sobe com origem manual | M06-04 | ok |
| Início das entregas (D-14): a chegada na cerca da 1ª parada, confirmada; a primeira entrega fecha a etapa se ele esquecer | M08-15 e M13-03: a chegada na cerca da 1ª parada fecha o km ocioso e abre as entregas com a hora da cerca, sem confirmação; fora da cerca, vale a hora do Registrar a chegada (C-99, revista na versão 1.6) | ok, com a confirmação revista |
| O trecho saída → início é km ocioso, assim como o retorno | M08-01, M08-15 (o km ocioso fechado, 9,2 km), M08-04, M13-02 (ida 9,2 e volta 10,4) | ok |
| Navegação por trechos: cada perna tem alvo e fim | M08-00 (a parada 9), M08-01 (a parada 1), M08-04 (a portaria do CD) | ok |
| A chegada na cerca da parada abre o cartão de registro | M08-03 | ok |
| A chegada fora da cerca pede confirmação e vira exceção na torre | M07-01, M09-02 (C-100) | ok |
| A pausa é estado persistente: suspende a rota sem parar o rastreamento, e retomar devolve à parada corrente | M16-01 ("Rastreamento · Ligado · o GPS não para"), M16-02 (a barra em toda tela), M16-03 | ok |
| A pausa que estoura a tolerância entra na régua de fora da janela, sem tipo novo de violação | M16-04 (C-102) | ok |
| Retorno à UO no meio do dia: motivo obrigatório de Parâmetros; sai de novo sem encerrar; cada ida e volta gera um par de cruzamentos e um trecho de km ocioso | M14-06, M14-07, M14-08; o que cada motivo dispara, em `01-produto/dominio.md` (C-128) | ok |
| Encerrar trava com parada sem desfecho, lista o que falta ("Faltam 2 condições pra encerrar") e devolve às entregas sem reabrir registro | M13-05 (C-126 acrescenta a carga conferida) | ok |

## Na parada

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Registrar entrega é o primário, no alcance do polegar; a não-entrega é secundária; a ocorrência vai pro Mais ações | M09, M14-00 | ok |
| O motivo da não-entrega vem de Parâmetros → Motivos | M11-00 (os 11 do motorista, os mais usados primeiro, C-101) | ok |
| A foto da situação é obrigatória quando o motivo pede | M11-02, a câmera da situação (M11-03) e a da fachada (M11-04, C-123), com a conferência de cada uma (M11-12 e M11-13, C-201), M11-06; o motivo que não pede foto libera na hora (M11-08, C-139) | ok |
| "Rota cancelada pela torre" não aparece pro motorista | M11-00 (C-101) | ok |
| A captura do canhoto com guia de enquadramento; vibração ao confirmar | M10-01, M10-13, M10-09 | ok |
| O progresso conta entregas ("0 de 18"), paradas em linha secundária | M04-01, M07-00 ("14 de 18 entregas · 8 de 10 paradas"), M07-02 | ok |

## Trocas e atribuição

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Um motorista ativo por rota: a viagem já assumida bloqueia; a transferência é pela troca de motorista | M04-09, M15-05 | ok |
| As trocas valem na hora, sem aprovação (D-20), e entram no registro da viagem com a hora, a posição e os dois usuários | M15-02, M15-07 (a regra na ficha: "no Log da web, com hora, posição e os dois"); a hora é a do registro (C-115) | ok |
| O Mais ações em dois grupos: "Durante a rota" e "Trocas · valem na hora e ficam registradas" | M14-00 | ok |
| A atribuição segue quem estava com a viagem no instante do fato | M15-05 ("Até agora", "Daqui pra frente", "Violação e km · de quem estava, na hora") | ok |
| Nenhuma das três trocas reabre o que já foi apontado | M15-03 ("O que já foi registrado fica com a equipe de antes"), M15-05, M15-00 | ok |
| O Boletim ganha o trilho de motoristas | é da web (o Boletim); o app produz a troca com a hora (M15-07) | ok |

## Alertas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Fora da janela: por ativo, na torre e no app ao mesmo tempo | M07-06 (a próxima vai passar), M09-03 (a parada), M16-04 (a tolerância da pausa correndo) e M16-05 (passou dela), M08-10 (navegando, a faixa), M12-06 (a chegada na UO, com por quanto, C-136) | ok |
| A área proibida desenhada no mapa do motorista | M08-07, M08-05 (A08) | ok |
| Com o veículo andando, o alerta é faixa na navegação, sem tomar a tela | M08-07 | ok |
| A 33 é o detalhe, com o caminho pra justificar | M08-05, M14-09 | ok |
| A saída da área fecha a infração com a duração | M08-06 (6 min dentro) | ok |
| O limite da via: a placa ao lado da velocidade, vermelha ao exceder; depende da confirmação do serviço de limite | M08-00, M08-02 (o velocímetro fica vermelho); a via sem limite conhecido, o velocímetro sozinho (M08-12); o serviço segue a confirmar | ok, com pendência |

## Offline

| Requisito da spec | Onde está | Situação |
|---|---|---|
| O pill de offline fica sempre que está sem rede | a faixa no lugar do pill, sempre que está sem rede: M04-06, M08-09 (o cartão âmbar no mapa), M10-12, M04-19 (C-90) | ok |
| A faixa aparece só com itens na fila, com o contador ("Offline · 2") e o atalho pra tela 26 | M04-06, M12-04 (a volta com a fila), M13-06 ("Sem rede · 2 registros no aparelho"), M17; sem item ainda, a faixa vem sem o Ver fila (M10-12, C-90) | ok |

## Visual

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Vidro funcional na navegação, no velocímetro, no cartão de chegada, na manobra, na barra de ação e no toast | A04, A08; M08 | ok |
| Cartões sólidos sem borda no claro, raio de 16 a 18, sombra em camadas; a borda volta no escuro | A01 (cartão de raio 18, `--shadow-card` no claro e `--card-brd` no escuro), A02 | ok |
| Pressão em escala 0,97 com 120 ms, saindo rápido | A05 (Pressão) | ok |

## O pendente de 02/10

| Requisito da spec | Onde está | Situação |
|---|---|---|
| O formato da web (`matrícula - nome`, `código - placa - modelo - ano`) nas telas 10, 11 e 29 a 31 | M05-02, M05-05, M15, M15-03, M15-05 (C-84) | ok |
| As trocas do app aparecem no Log da web | a regra nas fichas da M15 e da M15-05; o Log é da web | ok |

## As regras da spec que valem no app

| Regra | Onde está | Situação |
|---|---|---|
| 1 · Parada não é entrega: todo progresso conta entregas | M04, M07, M07-02, M13, M13-02 | ok |
| 2 · Área não é cerca | cerca da UO e da parada (M06, M09, A08); área proibida (M08-07, M08-05) | ok |
| 4 · Saída da UO e início das entregas são dois eventos; o trecho entre eles e os retornos são km ocioso | M06-03, M08-15, M08-01, M13-02 | ok |
| 5 · A etapa que a torre vê vem do app | as etapas certas nas telas de transição (C-87) | ok |
| 6 · A atribuição segue quem estava com a viagem no instante do fato | M15-05 | ok |
| 7 · Motivo é cadastro, não código | M11 (C-101), M14-01 (C-106), M14-06 | ok |
| 9 · Terminologia (auxiliar, veículo, área) | todos os textos (`textos.md`), sem "ajudante", "carro", "zona" ou "região" | ok |
| 10 · Como pessoas e ativos aparecem | C-84, `04-dados/formatos.md` | ok |
| 11 · Seleção múltipla com a caixa no fim; única com o tique | M05-05 (caixa); a única com o rádio no fim de toda linha (C-114) | ok |
| 12 · Texto longo não quebra no meio | a lei da A05, `03-design-system/notas-de-construcao.md` | ok |

**Faltas: zero.** Uma linha ok com pendência (o serviço de limite), em `o-que-o-produto-decide.md`.
