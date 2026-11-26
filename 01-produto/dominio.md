# O domínio · SGF Logística app do motorista

O requisito destilado no que decide tela. Quando o código tiver dúvida de comportamento, um princípio daqui decide; quando dois princípios brigarem, a decisão é do design (o diretor), e fica escrita em `07-decisoes/`.

Cada fato tem uma marca:

- `[CONFIRMADO]` está na spec de produto do PM (`sgf-logistica`, sobretudo `references/app-motorista.md`) ou no wireframe dele (`prototipo-do-pm`), as duas fontes de origem, que ficam fora deste repositório: o dono do requisito decidiu.
- `[DECIDIDO PROTÓTIPO]` foi decidido no desenho, pela usabilidade e, na dúvida, pela opção mais segura. Está escrito em `07-decisoes/` e se confirma com o produto quando ele voltar.

## A tese

1. O app do motorista é a ponta do SGF Logística: ele executa o que a web publicou (a rota, as paradas, as janelas, os motivos, as áreas) e devolve o realizado e a evidência. `[CONFIRMADO]`
2. Quem usa é o motorista e o auxiliar da transportadora, no veículo, no pátio e na calçada do cliente. O cliente de referência é a Log Minas Transportes, em Belo Horizonte. `[CONFIRMADO]`
3. A rota é uma máquina de etapas: saída da UO, início das entregas, entregas, retorno e encerrada. Cada transição é um evento com hora e posição, e é ele que a torre lê. `[CONFIRMADO]`
4. O app é usado com uma mão, a um braço de distância, no sol, às vezes com o veículo andando e às vezes sem rede.
5. O que o app entrega não é um mapa com a rota: é a prova de cada entrega (canhoto, assinatura, foto, hora e posição) e a etapa certa pra torre, sem o motorista precisar pensar no sistema.

## A identidade

O painel de bordo de quem entrega: claro e firme no sol, escuro e calmo à noite, uma ação principal por vez no alcance do polegar. O azul da marca só no que se toca pra avançar a rota; o mapa é a superfície, e o vidro só flutua sobre ele. Os números leem como mostrador: grandes, tabulares, com a unidade. (A01)

## Os princípios que desempatam

| # | Princípio | O que decide na prática |
|---|---|---|
| 1 | **O dado vem da web** | Rota, paradas, janelas, km previsto, motivos e regras de área chegam publicados; o app executa e devolve o realizado. Nada do que a torre decide é digitado no app. No protótipo, todo número vem do mock, e onde a web já diz, vale a web (C-94). `[CONFIRMADO]` |
| 2 | **O evento é do mundo, não do botão** | A saída da UO nasce do cruzamento da cerca, não do toque; a chegada na parada e a chegada na UO também. O botão libera a navegação ou confirma. Sem GPS existe o manual, que sobe marcado como manual pra torre. `[CONFIRMADO]` na saída; `[DECIDIDO PROTÓTIPO]` na chegada manual (C-98) |
| 3 | **Um polegar, uma ação** | Cada tela tem uma ação principal, embaixo, a 56. Na parada, Registrar entrega é o primário, a não-entrega é secundária e a ocorrência mora no Mais ações. `[CONFIRMADO]` |
| 4 | **Andando, nada toma a tela** | Com o veículo em movimento, o alerta de área é faixa na navegação; o detalhe só quando o motorista toca ou para (D-15). `[CONFIRMADO]` |
| 5 | **Nada se perde sem rede** | Todo registro grava no aparelho com a hora do fato e sobe na ordem do registro. A rede caída avisa, não trava: nem o encerramento. `[CONFIRMADO]` na faixa de offline e na fila; `[DECIDIDO PROTÓTIPO]` na ordem (C-105) e no encerramento (C-104) |
| 6 | **O app diz o que falta** | O encerramento travado lista as condições ("Faltam 2 condições pra encerrar"); todo botão travado diz o que falta ("Falta a senha", "Faltam 3 dígitos"), nunca um cinza mudo. `[CONFIRMADO]` no encerramento; `[DECIDIDO PROTÓTIPO]` nos outros botões |
| 7 | **Quem estava com a viagem responde pelo fato** | Entrega, não-entrega, violação e km vão pra quem estava com a viagem no instante. As trocas de veículo, auxiliar e motorista valem na hora, sem aprovação, ficam no Log e não reabrem o que já foi apontado (D-20). `[CONFIRMADO]` |
| 8 | **Motivo é cadastro, não código** | Os motivos de não-entrega, os de retorno à UO e os tipos de ocorrência vêm de Parâmetros → Motivos, com a regra da foto. O motorista só vê os que ele escolhe: "rota cancelada pela torre" não aparece (C-101, C-106). `[CONFIRMADO]` |

## O vocabulário

Como o app fala (a lei da A05 e a regra 9 da spec):

| Usa | Nunca |
|---|---|
| auxiliar | ajudante |
| veículo | carro |
| área (de operação ou proibida) | zona, região |
| cerca (da UO e da parada) | área, pra cerca |
| entrega, quando conta pedido | parada, volume |
| parada, o lugar | entrega, pro lugar |
| pausa | parada, pra pausa |
| pra | para (a voz do app é direta: "Falta a senha", "Cheguei", "Retomar") |
| sem rede | offline (C-150) |

Nunca aparece em tela:

- **o fiscal**, que saiu do escopo em 29/09: romaneio, DACTE, CT-e, NF-e, SEFAZ (C-97) `[CONFIRMADO]`;
- **tecnologia com o usuário**: nome de serviço, servidor ou API `[DECIDIDO PROTÓTIPO]`;
- **a explicação pro revisor** (o porquê vai pra ficha da section, C-86) e **os controles da simulação** (são do palco, C-91) `[DECIDIDO PROTÓTIPO]`;
- **o travessão** (U+2014), em texto nenhum.

Como as coisas aparecem `[CONFIRMADO]` (a regra 10 da spec, que o app aplica pela C-84):

- pessoa (motorista e auxiliar): `matrícula - nome`, ex.: `20418 - Anderson Ribeiro`;
- ativo: `código - placa - modelo - ano`, ex.: `V-014 - MOB-4C21 - VUC 3/4 - 2022`, em dois blocos que só quebram entre eles; no subtítulo do cabeçalho, onde não cabe, só o código (`R-014 · V-014`) `[DECIDIDO PROTÓTIPO]`;
- rota: `R-014 · BH Sul · carteira A`;
- status da rota iguais aos da web: Não iniciada, Em andamento, Concluída;
- o resto (hora, faixa, km, distância, duração, contagem) em `../04-dados/formatos.md`.

## A hierarquia

`Empresa → UC → UO → Área → Rota → Parada → Entrega` `[CONFIRMADO]`. O que o app vê de cada nível:

| Nível | No app |
|---|---|
| Empresa | o código da empresa (LOGMINAS-01), digitado uma vez e gravado no aparelho: ele resolve a base antes de a credencial ser validada, sem QR e sem convite (M01) `[CONFIRMADO]` |
| UC | não aparece |
| UO | o CD de saída e de volta (CD Barreiro), com a cerca da portaria (M06, M12, M12-02, M14-06) |
| Área | a área proibida desenhada no mapa do motorista, com o alerta (M08-07, M08-05) `[CONFIRMADO]` |
| Rota → Parada → Entrega | a rota do dia (a escala publicada), as paradas na ordem do plano e as entregas de cada parada, uma por pedido (M04, M05, M09) |

## As entidades

| Entidade | O que tem | Telas |
|---|---|---|
| Empresa | código e nome | M01, M03 |
| Usuário | o usuário da plataforma (anderson.ribeiro), a senha (provisória no primeiro acesso), o telefone do cadastro, mascarado; a sessão de 30 dias no aparelho (a regra da web, T04 · Identidade e acesso) | M01, M02, M02-02, M02-06, M03, M03-01 e M03-02, M15-05, M04-03 |
| Aparelho | o código da empresa e o usuário gravados (ficam depois do Sair), a sessão aberta e a Aparência escolhida: Automático, o padrão, que segue o tema do celular, Claro ou Escuro (C-133) | M01, M04-03 |
| Jornada do dia | do login (06:31) até agora, sem a pausa, como o Tempo em rota da M13-02 conta; contra a jornada máxima da linha do veículo em Parâmetros (8h na VUC 3/4 · 2022 · urbana) | M04-03 |
| Escala do dia | a rota publicada pro motorista: data, janela, paradas, entregas, km previsto, veículo e auxiliar previstos, quem publicou e quando, status | M04, M05 |
| Viagem | a escala em execução: a etapa, o veículo e a equipe, o hodômetro de saída e de chegada, os eventos com hora e posição, o km (com o ocioso), as pausas, as trocas, a fila | M05-02 a M08-05 |
| Parada | número, cliente, endereço (o pino) e acesso (a rua da frente, onde o veículo para, C-109), a cerca de 45 m, a janela, as entregas, a chegada e a saída | M07, M07-02, M08, M09, M10 e M11 |
| Entrega | o pedido (PED-88207…) e o desfecho: entregue, com o canhoto dele e o nome e a assinatura de quem recebeu; não entregue, com o motivo e as fotos; a hora | M09, M10 e M11 |
| Veículo | `código - placa - modelo - ano`, a situação no pátio (previsto na rota, livre, em viagem) e o último hodômetro | M05-02, M15 |
| Pessoa | motorista e auxiliar em `matrícula - nome`, e onde cada um está no dia (livre, em outra rota) | M04, M05-05, M15-03, M15-05 |
| Checklist de saída | dois itens: a carga conferida e os documentos do veículo; o lacre se confere na operação, fora do app (C-97, revista em 20/11/2026) | M06 |
| Pausa | o tipo (refeição, descanso, abastecimento), o início, a pausa prevista da rota, a tolerância da janela e o fim | M16, M16-01 |
| Motivo | de Parâmetros: 11 de não-entrega do motorista, 5 de retorno à UO e 1 tipo de ocorrência, cada um com a regra da foto | M11, M14-01, M14-06 |
| Área e alerta | a A-01 Hipercentro BH, o lote, os dias, o horário e a tolerância; o alerta com a entrada, a hora do alerta e a saída | M08-07, M08-05 |
| Registro na fila | o que está no aparelho: o evento, a hora do fato e o estado do envio | M17 |
| Troca | o motivo (no veículo), quem sai, quem entra, a hora e a posição; fica no Log da web | M15, M15-03 e M15-05 |

## O que trava o quê

- **Entrar** pede o código da empresa conferido e a senha conferida; na primeira vez, com rede. Depois do login, o app trabalha sem rede (M01-04, M01-05) `[DECIDIDO PROTÓTIPO]`.
- **A senha provisória** não abre a agenda: o primeiro acesso começa sozinho (M02) `[CONFIRMADO]`.
- **O código** tem 6 dígitos, vai por SMS e o reenvio só libera depois de 30 s `[CONFIRMADO]`; o terceiro erro trava, e quem redefine é o gestor (M02-11, C-116) `[DECIDIDO PROTÓTIPO]`.
- **A senha nova** pede as cinco regras e a repetição igual (M02-06) `[CONFIRMADO]`. A recuperação pede os três dados batendo com o cadastro e termina no login, não na agenda (C-95).
- **Um motorista ativo por rota**: a viagem já assumida bloqueia, com o nome de quem está com ela; a transferência é a troca de motorista, feita no app de quem está (M04-09) `[CONFIRMADO]`.
- **O veículo** da viagem é do modelo previsto na rota, a regra da escala da web (C-117); o que está em outra viagem aparece e não se escolhe (M05-10); o hodômetro com mais de 50 km de diferença do último registro pede justificativa (M05-08) `[CONFIRMADO]`.
- **O auxiliar** que está em outra viagem aparece travado, com onde está (C-118); a viagem pode seguir sem auxiliar (M05-07, M15-08).
- **Sair do pátio**: o Iniciar o deslocamento trava até os dois itens do checklist; a saída registra no cruzamento da cerca, não no toque (M06) `[CONFIRMADO]`.
- **O início das entregas** é a chegada na cerca da 1ª parada, sem confirmação: ela fecha o km ocioso e abre as entregas, com a hora da cerca; fora da cerca (a chegada pelo Cheguei), vale a hora do Registrar a chegada (M08-15, C-99) `[DECIDIDO PROTÓTIPO]`. A D-14 da spec pedia a confirmação na cerca, e a primeira entrega fechava a etapa se o motorista esquecesse; a rodada de 23/11/2026 tirou o cartão, que não mudava nada no dia: o fato é a hora da cerca, e ele continua na torre e na linha do tempo (M13-03).
- **O Cheguei** a mais de 300 m da cerca pede confirmação e vira exceção na torre (C-100).
- **Registrar a entrega** trava até um canhoto por pedido marcado e o nome com a assinatura de quem recebeu (M10-00, C-142, C-143); uma entrega desmarcada vira não-entrega logo depois (M10-10), e nenhuma marcada leva à não-entrega da parada inteira, sem canhoto e sem assinatura (M10-11). A parada é a unidade, e o pedido é a escolha (C-141).
- **A não-entrega** pede o motivo e, quando o motivo pede foto, a foto da situação `[CONFIRMADO]` e a da fachada, as duas que a web mostra, cada uma com a câmera e o guia (M11-02, M11-03, M11-04, C-123, C-139); o motivo que não pede foto libera o registro na hora (M11-08). Com mais de um pedido por fazer, a parada inteira de uma vez: um motivo, um jogo de fotos e uma observação valem pra todos, e cada pedido recebe o seu registro (M11-09, C-144).
- **O retorno final** só abre com o desfecho da última parada (C-103).
- **Encerrar** pede as quatro condições: as paradas com desfecho e o veículo na cerca da UO `[CONFIRMADO]`, a carga não entregue conferida pela expedição (C-126) e a fila, que avisa e não trava (C-104) `[DECIDIDO PROTÓTIPO]`. Encerrar pede confirmação, porque depois nada mais se registra na rota (M13-01, C-125).
- **A ocorrência** pede o tipo, a foto quando o tipo pede e o relato (M14-01, C-127).
- **Sair** pede confirmação e trava com a rota em andamento (encerrar, ou o Trocar motorista) e com registro no aparelho, até a rede voltar: diferente do encerrar, que só avisa da fila (C-104), sair fecha a sessão, e o que não subiu ficaria sem dono (M04-18, M04-19, C-133).
- **A troca de veículo** pede o motivo, o veículo (do modelo da rota, livre no pátio) e o hodômetro (M15); **a de motorista**, a credencial de quem assume (M15-05). Nenhuma pede aprovação, e todas valem na hora do registro, sem hora digitada (D-20 `[CONFIRMADO]`, C-115).
- **O retorno à UO no meio do dia** pede o motivo e não encerra a rota (M14-06) `[CONFIRMADO]`.

## O que cada motivo de retorno à UO dispara

"O motivo não é rótulo: ele define o que o trecho alimenta no fechamento." `[CONFIRMADO]` (o wireframe do PM). No app, a lista mostra só o nome e a regra da foto (C-128); quem usa o efeito é a torre.

| Motivo | O que dispara |
|---|---|
| Reabastecimento | combustível ou recarga: entra no custo e não conta como ocioso improdutivo |
| Reparo mecânico | abre ocorrência; o tempo sai do cálculo de pontualidade |
| SOS ou emergência | notifica a torre na hora e vira alerta no Ao vivo |
| Devolução de carga | a carga recusada volta antes do fim e se amarra na não-entrega do pedido |
| Recarga de mercadoria | nova remessa no mesmo turno: abre um novo trecho de entregas |

Cada ida e volta gera um par de cruzamentos da cerca da UO e um novo trecho de km ocioso `[CONFIRMADO]`.

## As máquinas de estado

| Máquina | Valores | Desenho |
|---|---|---|
| Rota no dia | Não iniciada → Em andamento → Concluída (os status da web); a torre pode cancelar a que não saiu (Cancelada) ou reprogramar a publicada | a etiqueta neutra, info e success (M04); a cancelada com a etiqueta neutra e a barra desligada (M04-15), a reprogramada com o aviso do que mudou (M04-14, C-137) |
| Etapa da rota (é o app que produz) | Pré-rota → Saída da UO → Entregas → Retorno → Encerrada. O início das entregas é o evento que abre as entregas; a pausa suspende sem parar o rastreamento; o retorno no meio do dia sai e volta sem encerrar | as etapas, só nas telas de transição (C-87) |
| Parada | pendente → próxima → chegou (pela cerca, longe dela ou manual) → com desfecho; fora da janela quando a chegada passa da janela do cliente | o número no poço e no pino, com a cor do estado (A07, A08) |
| Entrega | a fazer → entregue (canhoto e assinatura) ou não entregue (motivo e fotos) | uma linha por pedido (M09) |
| Pausa | aberta → passou da prevista (o tempo âmbar, com a tolerância) → passou da tolerância (o tempo vermelho: fora da janela) → retomada, com a duração | a barra da pausa e o cronômetro (M16-04, M16-05) |
| Janela da rota | dentro → na tolerância (âmbar: ainda dá pra corrigir) → fora da janela, alerta na torre e no app ao mesmo tempo (vermelho) → fecha com a chegada na UO, com a duração; justificar fica com a torre | M16-05, M08-10, M12-06 (C-136) |
| Registro na fila | no aparelho → enviando → enviado; o que falha fica, o app tenta de novo sozinho e dá pra tentar agora | os dois grupos e o sinal de cada item (M17) |
| Alerta de área | dentro, na tolerância → alerta (faixa andando, detalhe parado) → saiu, fechado com a duração; a justificativa não apaga a infração | M08-07, M08-05, M14-09 |
| Posição | com GPS; sem GPS, o veículo apagado na última posição, e a saída e a chegada manuais | M06-04, M08-08, M12-05 |
| Rede | com rede; sem rede, a faixa sem rede embaixo do cabeçalho, que leva à fila quando tem registro no aparelho | C-90 |

## Os números do dia (o mock)

Quinta, 17/09/2026. Log Minas, CD Barreiro. O herói é `20418 - Anderson Ribeiro` na R-014 · BH Sul · carteira A, no `V-014 - MOB-4C21 - VUC 3/4 - 2022`, com o `30112 - Tiago Silva`: 10 paradas, 18 entregas, 142,0 km previsto, das 06:00 às 12:40. A saída às 06:42, o início das entregas às 07:05, a não-entrega do PED-88207 às 08:09, a A-01 de 10:16 a 10:22, a pausa de 10:42 a 11:20; às 11:20, 14 de 18, rumo à 9; a 10 fora da janela às 12:02, a rede caindo das 12:05 às 12:20, a chegada na UO às 12:43 e o encerramento às 12:50, com 17 de 18 entregas e 141,8 km. O resto está em `../04-dados/`.

## Fora de escopo, com nome

| O quê | Por quê | Onde fica |
|---|---|---|
| Fiscal (romaneio, DACTE, CT-e, NF-e) | o produto é gestão de frota desde 29/09 | a spec do PM, `references/evolucao-fiscal.md` `[CONFIRMADO]` |
| O limite da via de verdade | depende da confirmação do serviço de limite | a placa está desenhada (M08-02), e a via sem limite conhecido fica sem a placa (M08-12); a dependência, em `../08-handoff/o-que-o-produto-decide.md` `[CONFIRMADO]` |
| Cadastro de pessoa, veículo, motivo e área | é da web e do M2 | o app só lê `[CONFIRMADO]` |
| O teclado do sistema | é do sistema operacional | os quadros desenham o teclado do iPhone pra mostrar o que sobe com ele (M01-01, M05-04, M11-05, M14-02, M15-06; a peça está na A06 e a lei na A05); no celular de verdade vale o do aparelho (C-113, PA-10) `[DECIDIDO PROTÓTIPO]` |
| Idioma EN e ES | sem tradução nesta versão | `[DECIDIDO PROTÓTIPO]` |
| A web (a torre) | outro repositório | `mobs2-logistica-web-prototipo` |

## As ondas

- **Onda 1**: o fluxo do app e o comprovante de entrega, junto com a roteirização, a programação, o ao vivo, a gestão de viagens e os relatórios da web.
- **Onda 2**: indicadores operacionais e violações (na web).
- **Onda 3**: áreas e alertas (no app, a M08-05 e a faixa da M08-07), a notificação por WhatsApp e o custo composto.

O protótipo mostra as três juntas: é o desenho do produto inteiro, não a ordem de entrega. `[CONFIRMADO]`
