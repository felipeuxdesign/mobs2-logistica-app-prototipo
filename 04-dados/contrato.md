# O contrato do mock do app

O app executa o que a web publicou e devolve o realizado. Por isso o mock do app tem duas partes: o que ele **lê** (a web é dona, `mock/web/`) e o que ele **produz** (o dia visto do aparelho, `mock/app.json`). As duas contam o mesmo dia; onde a web já diz, vale a web (C-94).

## O que o app lê da web

| Dado | Arquivo | No app |
|---|---|---|
| A empresa e o código | `base.json` | Log Minas Transportes, LOGMINAS-01 (M01) |
| As pessoas | `base.json` | `matrícula - nome`: 20418 - Anderson Ribeiro, 30112 - Tiago Silva e os outros do CD Barreiro (M05-05, M15-03, M15-05) |
| Os ativos | `base.json` | `código - placa - modelo - ano`: V-014 - MOB-4C21 - VUC 3/4 - 2022, V-017, V-019 (M05-02, M15) |
| A escala do dia | `programacao.json` | a R-014 pro 20418 no V-014 com o 30112, publicada por Thacyo Lima em 16/09 às 18:36 (M04) |
| A rota | `rotas.json` | R-014 · BH Sul · carteira A: 10 locais, 18 entregas, 142,0 km previsto, das 06:00 às 12:40, pausa prevista das 10:45 às 11:15 (M05) |
| A viagem | `viagens.json` | as paradas e as entregas, a saída às 06:42, a não-entrega do PED-88207 às 08:09, a pausa de 10:42 a 11:20, o realizado até 11:20 |
| O Ao vivo | `aovivo.json` | logado desde 06:31, o V-014 na Av. Brasil às 11:20, rumo à 9 com 6 min de atraso, o hodômetro |
| A área | `areas.json` · `alertas.json` | A-01 · Hipercentro BH, lote 1, seg a sex das 07:00 às 19:00, tolerância de 5 min; a OC-2216, de 10:16 a 10:22 (M08-07, M08-05) |
| Os motivos | `parametros.json` | 11 de não-entrega do motorista (M11), 5 de retorno à UO (M14-06), 1 de ocorrência (M14-01), com a regra da foto |
| A janela do CD | `parametros.json` | a tolerância de 10 min pro VUC 3/4 (M16-01) |

## O que o app produz

Cada evento sai do aparelho com a **hora do fato e a posição**, entra na fila e sobe na ordem do registro (C-105). É o que a torre lê na web.

| Evento | Tela | Quem lê na web |
|---|---|---|
| Login | M01 | Ao vivo (logado desde) |
| Veículo e equipe da viagem | M05-02, M05-05 | Gestão de viagens, Log (troca do previsto) |
| Checklist de saída | M06 | Gestão de viagens |
| Saída da UO (cerca, ou manual sem GPS) | M06 | Ao vivo, Gestão de viagens, km ocioso |
| Início das entregas (D-14): a chegada na cerca da 1ª parada, sem confirmação | M08-15, M13-03 | Gestão de viagens, km ocioso |
| Chegada na parada (cerca, ou longe dela) | M08, M09 | Gestão de viagens; a chegada longe vira exceção |
| Entrega (um canhoto por pedido, o nome de quem recebeu e a assinatura; C-142, C-143) | M10 | Gestão de viagens, Indicadores, Relatórios |
| Não-entrega (motivo e fotos; a parada inteira de uma vez, com um registro por pedido, C-144) | M11 | Gestão de viagens (justificar), Indicadores |
| Pausa (início e fim) | M16, M16-01 | Ao vivo, fora da janela quando estoura |
| Ocorrência e justificativa de alerta | M14-01 | Violações e ocorrências |
| Trocas (veículo, auxiliar, motorista) | M15, M15-03 e M15-05 | Log, Gestão de viagens, Boletim |
| Retorno à UO (final e no meio do dia) | M12, M14-06 | Gestão de viagens, km ocioso |
| Chegada na UO e hodômetro | M12-02 | Gestão de viagens, Quilometragem |
| Encerramento | M13 | Gestão de viagens, Boletim |

## Os números-âncora

O gate confere estes; se um mudar, muda nos dois lados.

| Âncora | Valor |
|---|---|
| O dia | quinta, 17/09/2026 |
| A rota | R-014 · BH Sul · carteira A, 10 paradas, 18 entregas |
| O previsto | 142,0 km, das 06:00 às 12:40 |
| A saída | 06:42, pela cerca da portaria do CD Barreiro |
| O início das entregas | 07:05, na 1ª parada (Supermercado Boa Vista) |
| A não-entrega | PED-88207, parada 3, cliente ausente, 08:09, com as fotos da situação e da fachada |
| A A-01 | entrou às 10:16, alerta às 10:21, saiu às 10:22 (6 min dentro) |
| A pausa | refeição, de 10:42 a 11:20 (38 min; a prevista era de 10:45 a 11:15) |
| Às 11:20 | 14 de 18 entregas, rumo à 9 (Drogaria Centro Sul), chegada às 11:31, 6 min de atraso |
| A rede | cai às 12:05, volta às 12:20; tudo no servidor às 12:21 |
| A volta | 10,4 km de ocioso; chegada na UO às 12:43 |
| O fim | carga conferida às 12:48, encerrada às 12:50, 17 de 18 entregas, 141,8 km |
| O hodômetro | saída 184.075, chegada 184.217 |

## As regras do mock

- **Um arquivo por assunto**, com o `_sobre` dizendo o que é e quais telas ele alimenta.
- **Unidade no nome do campo** quando não é óbvio (`_km`, `_min`, `_m`). Hora em `HH:MM`, no dia 17/09/2026.
- **O mock da web é da web**: o app não muda `mock/web/`. O gate confere o hash de cada arquivo.
- **O que só o app mostra** fica em `app.json`, sem brigar com a web: as horas das paradas 1 a 5 (que a web dobra), os pedidos de cada entrega, quem recebeu em cada parada (`recebedor`), o canhoto de cada pedido nas paradas que os quadros mostram (`comprovante`), o que acontece depois das 11:20, as listas de escolha do app, a fila, a hora de cada quadro (`relogio`) e o que a navegação e o cartão da próxima parada mostram em cada quadro (`navegacao`: a manobra, a velocidade, o limite da via, o que falta e a chegada).
- **Cada estado nasce de um caso** (`casos.json`): o caso diz as referências que ele produz, como se chega e o dado que muda. O que não é caso é o próprio dia.
- **Nenhum número inventado**: o valor que a tela precisa e o mock não tem vira linha em `divergencias.md` e no `CHANGELOG.md`.
