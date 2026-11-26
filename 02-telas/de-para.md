# O de-para da numeração

Em 19/11/2026 o desenho passou das 34 telas (M01 a M34) pra 17 linhas (M01 a M17). Os quadros são os mesmos; mudou o código de cada um. Este arquivo guarda a volta, pra quem achar um código antigo no histórico (o `CHANGELOG.md` até a v1.3, os commits, os nomes dos arquivos de `07-decisoes/`). A versão pra máquina está em `de-para.json`. A rodada de 23/11/2026 (versão 1.6) renumerou as linhas M09 e M10: ela vem primeiro, logo abaixo.

## A rodada de 23/11/2026 · versão 1.6

O desenho novo da entrega, da não-entrega, da chegada na parada e do mapa da rota (o canvas na versão 403). A tela Início das entregas saiu: o início das entregas passou a ser a chegada na cerca da 1ª parada (M08-15), sem cartão e sem confirmação, e aparece na linha do tempo (M13-03). Com isso, a Na parada abre a linha M09 e se cita M09 (até a 1.5, a M09 era o Início das entregas e a Na parada era a M09-01). A M10 ganhou três quadros no meio do registro e renumerou.

| Era (1.5) | Agora | O que é |
|---|---|---|
| M09-00 | sai | Início das entregas (o cartão com o Agora não) |
| M09-03 | sai | a 1ª entrega fechou o início |
| M09-01 | M09-00 | Na parada |
| M09-02 | M09-01 | uma de duas registrada |
| M09-04 | M09-02 | chegou fora da cerca |
| M09-05 | M09-03 | chegou fora da janela |
| M09-06 | M09-04 | parada fechada pelo embarcado |
| M10-03 | M10-04 | quem recebeu, em branco (era o papel em branco) |
| M10-04 | M10-06 | nome escrito e assinado (era a assinatura) |
| M10-05 | M10-07 | pronto pra registrar |
| M10-06 | M10-08 | a foto aberta, com o Tirar outra |
| M10-07 | M10-09 | registrado |
| M10-08 | M10-10 | entrega parcial |
| M10-09 | M10-12 | sem rede |

- **Os quadros novos**: M07-08 (antes da refeição prevista), M07-09 (parado, perto da hora da refeição), M07-10 (na parada, depois do Voltar), M08-15 (chegada na cerca da 1ª parada), M10-03 (um canhoto tirado, falta o outro), M10-05 (teclado no nome), M10-11 (nenhuma entregue), M11-09 (parada inteira: os pedidos e os motivos), M11-10 (parada inteira: pronto pra registrar) e M11-11 (parada inteira: registrada).
- **Mudam de nome, sem mudar de desenho**: M07-02 (lista de paradas no meio, era folha no meio), M07-03 (lista de paradas recolhida, era folha espiando) e M07-04 (lista de paradas aberta, era folha cheia).
- **As telas**: a Início das entregas (M09) saiu; a Na parada passou de M09-01 a M09; a M10 se chama Registrar entrega, o título dela. São 33 telas, 68 momentos e 64 estados: 165 quadros.
- **Os dois códigos que saíram voltam em outros quadros**: o M09-00 e o M09-03 de hoje são a Na parada e o chegou fora da janela. Um link antigo com eles abre o quadro de hoje com o mesmo código; o que eles mostravam está na M08-15.

A versão pra máquina está em `de-para.json`, na `rodada_1_6`.

## Como ler um código

- **Linha** (M01 a M17): uma tela do app ou uma parte dela. É a unidade da pasta (`02-telas/MNN-nome/`), do palco e da numeração.
- **Quadro** (M08-05): o quadro 05 da linha M08. Os estados continuam a conta depois dos quadros do caminho.
- **Tela**: numa linha que junta mais de uma tela, cada uma começa no quadro que leva o nome dela. A primeira tela da linha se cita pelo código da linha (M08, a navegação); as outras, pelo quadro em que começam (M08-05, o alerta de área).

## As linhas e as telas

| Linha | Nome | Telas (o código de cada uma) | Antes |
|---|---|---|---|
| M01 | Login | Login (M01) | M01 |
| M02 | Login · o primeiro acesso | Telefone (M02) · Código (M02-02) · Senha (M02-06) | M02, M03, M04 |
| M03 | Login · recuperar a senha | Identificação (M03) · Código (M03-01) · Nova senha (M03-02) | M05, M06, M07 |
| M04 | Atividades do dia | Atividades do dia (M04) · Perfil (M04-03) | M08, M34 |
| M05 | Pré-rota | Preview da rota (M05) · Selecionar veículo (M05-02) · Selecionar equipe (M05-05) | M09, M10, M11 |
| M06 | Saída da UO | Saída da UO (M06) | M12 |
| M07 | Em deslocamento | Em deslocamento (M07) · Acompanhamento (M07-02) | M14, M15 |
| M08 | Em deslocamento · a navegação | Navegação no mapa (M08) · Alerta de área (M08-05) | M16, M33 |
| M09 | Na parada | Na parada (M09; até a 1.5, a M09 era o Início das entregas, que saiu, e a Na parada era a M09-01) | M13, M17 |
| M10 | Na parada · a entrega | Registrar entrega (M10) | M18 |
| M11 | Na parada · a não-entrega | Na parada · a não-entrega (M11) | M19 |
| M12 | Retorno à UO | Retorno à UO (M12) · Chegada na UO (M12-02) | M22, M23 |
| M13 | Encerramento | Encerrar rota (M13) · Resumo da rota (M13-02) | M24, M25 |
| M14 | Mais ações | Mais ações (M14) · Ocorrência (M14-01) · Retorno à UO no meio do dia (M14-06) | M27, M28, M32 |
| M15 | Mais ações · as trocas | Trocar veículo (M15) · Trocar auxiliar (M15-03) · Trocar motorista (M15-05) | M29, M30, M31 |
| M16 | Pausa | Iniciar pausa (M16) · Em pausa (M16-01) | M20, M21 |
| M17 | Fila de sincronização | Fila de sincronização (M17) | M26 |

## Os quadros

A coluna Agora traz os códigos de 19/11, os da versão 1.5; os de M09 e M10 mudaram de novo na rodada de 23/11 (a seção lá em cima).

| Antes | Agora | Tela | Tipo | O que mostra |
|---|---|---|---|---|
| M01-00 | M01-00 | Login | tela | código gravado, usuário lembrado |
| M01-01 | M01-02 | Login | momento | entrando |
| M01-02 | M01-03 | Login | estado | usuário ou senha não conferem |
| M01-03 | M01-04 | Login | estado | código da empresa não encontrado |
| M01-04 | M01-05 | Login | estado | sem rede |
| M02-00 | M02-00 | Telefone | tela | o telefone do cadastro |
| M02-01 | M02-01 | Telefone | momento | enviando o código |
| M02-02 | M02-09 | Telefone | estado | cadastro sem telefone |
| M03-00 | M02-02 | Código | tela | aguardando os 6 dígitos |
| M03-01 | M02-03 | Código | momento | três digitados |
| M03-02 | M02-04 | Código | momento | conferindo |
| M03-03 | M02-10 | Código | estado | código errado |
| M03-04 | M02-11 | Código | estado | três tentativas sem sucesso |
| M03-05 | M02-05 | Código | momento | reenviar liberado |
| M04-00 | M02-06 | Senha | tela | senha vazia |
| M04-01 | M02-07 | Senha | momento | 3 de 5 regras |
| M04-02 | M02-08 | Senha | momento | pronta pra salvar |
| M04-03 | M02-12 | Senha | estado | as duas não conferem |
| M05-00 | M03-00 | Identificação | tela | preenchida |
| M05-01 | M03-04 | Identificação | estado | dados não conferem |
| M06-00 | M03-01 | Código | tela | aguardando os 6 dígitos |
| M06-01 | M03-05 | Código | estado | código errado |
| M07-00 | M03-02 | Nova senha | tela | pronta pra salvar |
| M07-01 | M03-03 | Nova senha | momento | de volta ao login |
| M08-00 | M04-00 | Atividades do dia | tela | 06:32, a R-014 não iniciada |
| M08-01 | M04-01 | Atividades do dia | momento | 11:21, em andamento |
| M08-02 | M04-02 | Atividades do dia | momento | 12:51, concluída |
| M08-03 | M04-06 | Atividades do dia | estado | sem rede, 2 na fila |
| M08-04 | M04-07 | Atividades do dia | estado | sem rota hoje |
| M08-05 | M04-08 | Atividades do dia | estado | carregando |
| M08-06 | M04-09 | Atividades do dia | estado | viagem já assumida |
| M08-07 | M04-10 | Atividades do dia | estado | três rotas no dia |
| M08-08 | M04-11 | Atividades do dia | estado | cinco rotas, nenhuma iniciada |
| M08-09 | M04-12 | Atividades do dia | estado | cinco rotas, o fim da lista |
| M08-10 | M04-13 | Atividades do dia | estado | cinco rotas, com o filtro |
| M08-11 | M04-14 | Atividades do dia | estado | reprogramada |
| M08-12 | M04-15 | Atividades do dia | estado | rota cancelada |
| M08-13 | M04-16 | Atividades do dia | estado | sem a localização |
| M08-14 | M04-17 | Atividades do dia | estado | a agenda não carrega |
| M09-00 | M05-00 | Preview da rota | tela | o traçado inteiro |
| M09-01 | M05-01 | Preview da rota | momento | as 10 paradas abertas |
| M10-00 | M05-02 | Selecionar veículo | tela | o previsto marcado |
| M10-01 | M05-03 | Selecionar veículo | momento | outro veículo |
| M10-02 | M05-08 | Selecionar veículo | estado | hodômetro fora da conta |
| M10-03 | M05-10 | Selecionar veículo | estado | veículo em outra viagem |
| M11-00 | M05-05 | Selecionar equipe | tela | o auxiliar da escala |
| M11-01 | M05-06 | Selecionar equipe | momento | dois auxiliares |
| M11-02 | M05-07 | Selecionar equipe | momento | sem auxiliar |
| M12-00 | M06-00 | Saída da UO | tela | checklist 0 de 2 |
| M12-02 | M06-01 | Saída da UO | momento | checklist 2 de 2 |
| M12-03 | M06-02 | Saída da UO | momento | saindo do pátio |
| M12-04 | M06-03 | Saída da UO | momento | saída registrada |
| M12-05 | M06-04 | Saída da UO | estado | sem GPS |
| M13-00 | M09-00 | Início das entregas | tela | chegada na cerca da 1ª parada |
| M13-01 | M09-03 | Início das entregas | estado | a 1ª entrega fechou o início |
| M14-00 | M07-00 | Em deslocamento | tela | rumo à parada 9 |
| M14-01 | M07-01 | Em deslocamento | momento | cheguei longe da parada |
| M14-02 | M07-06 | Em deslocamento | estado | a próxima passa da janela |
| M15-00 | M07-02 | Acompanhamento | tela | folha no meio |
| M15-01 | M07-03 | Acompanhamento | momento | folha espiando |
| M15-02 | M07-04 | Acompanhamento | momento | folha cheia |
| M15-03 | M07-05 | Acompanhamento | momento | parada tocada no mapa |
| M16-00 | M08-00 | Navegação no mapa | tela | rumo à parada 9 |
| M16-01 | M08-02 | Navegação no mapa | momento | acima do limite |
| M16-02 | M08-03 | Navegação no mapa | momento | chegada na cerca |
| M16-03 | M08-07 | Navegação no mapa | estado | alerta de área, andando |
| M16-04 | M08-01 | Navegação no mapa | momento | ocioso até a 1ª parada |
| M16-05 | M08-04 | Navegação no mapa | momento | rumo à UO |
| M16-06 | M08-08 | Navegação no mapa | estado | sem GPS |
| M16-07 | M08-09 | Navegação no mapa | estado | sem rede |
| M16-08 | M08-10 | Navegação no mapa | estado | fora da janela |
| M16-09 | M08-11 | Navegação no mapa | estado | recalculando a rota |
| M16-10 | M08-12 | Navegação no mapa | estado | via sem limite |
| M17-00 | M09-01 | Na parada | tela | parada 9, chegou às 11:31 |
| M17-01 | M09-04 | Na parada | estado | chegada fora da cerca |
| M17-02 | M09-02 | Na parada | momento | uma de duas registrada |
| M17-03 | M09-05 | Na parada | estado | fora da janela |
| M18-00 | M10-00 | Na parada · a entrega | tela | canhoto e assinatura por fazer |
| M18-01 | M10-01 | Na parada · a entrega | momento | câmera do canhoto |
| M18-02 | M10-04 | Na parada · a entrega | momento | assinatura |
| M18-03 | M10-05 | Na parada · a entrega | momento | pronto pra registrar |
| M18-04 | M10-07 | Na parada · a entrega | momento | registrado |
| M18-05 | M10-08 | Na parada · a entrega | estado | entrega parcial |
| M18-06 | M10-09 | Na parada · a entrega | estado | sem rede |
| M18-07 | M10-03 | Na parada · a entrega | momento | o papel em branco |
| M19-00 | M11-00 | Na parada · a não-entrega | tela | os motivos |
| M19-01 | M11-01 | Na parada · a não-entrega | momento | busca |
| M19-02 | M11-02 | Na parada · a não-entrega | momento | motivo com foto |
| M19-03 | M11-06 | Na parada · a não-entrega | momento | pronto pra registrar |
| M19-04 | M11-07 | Na parada · a não-entrega | momento | registrado |
| M19-05 | M11-03 | Na parada · a não-entrega | momento | câmera da situação |
| M19-06 | M11-04 | Na parada · a não-entrega | momento | câmera da fachada |
| M19-07 | M11-08 | Na parada · a não-entrega | estado | motivo sem foto |
| M20-00 | M16-00 | Iniciar pausa | tela | os três tipos |
| M21-00 | M16-01 | Em pausa | tela | a pausa correndo |
| M21-01 | M16-02 | Em pausa | momento | a barra nas outras telas |
| M21-02 | M16-04 | Em pausa | estado | passou da prevista |
| M21-03 | M16-03 | Em pausa | momento | retomada |
| M21-04 | M16-05 | Em pausa | estado | fora da janela |
| M22-00 | M12-00 | Retorno à UO | tela | rumo ao CD Barreiro |
| M22-01 | M12-01 | Retorno à UO | momento | chegada na cerca da UO |
| M22-02 | M12-05 | Retorno à UO | estado | sem GPS |
| M22-03 | M12-04 | Retorno à UO | estado | sem rede, a fila no aparelho |
| M22-04 | M12-06 | Retorno à UO | estado | chegada fora da janela |
| M23-00 | M12-02 | Chegada na UO | tela | hodômetro e carga a conferir |
| M23-01 | M12-03 | Chegada na UO | momento | carga conferida |
| M23-02 | M12-07 | Chegada na UO | estado | nada a devolver |
| M24-00 | M13-00 | Encerrar rota | tela | tudo pronto |
| M24-01 | M13-01 | Encerrar rota | momento | confirmar |
| M24-02 | M13-05 | Encerrar rota | estado | travado |
| M25-00 | M13-02 | Resumo da rota | tela | o turno |
| M25-01 | M13-03 | Resumo da rota | momento | a linha do tempo |
| M25-02 | M13-06 | Resumo da rota | estado | com fila pendente |
| M25-03 | M13-04 | Resumo da rota | momento | as 10 paradas |
| M26-00 | M17-00 | Fila de sincronização | tela | sem rede, 2 no aparelho |
| M26-01 | M17-01 | Fila de sincronização | momento | enviando |
| M26-02 | M17-02 | Fila de sincronização | momento | tudo enviado |
| M26-03 | M17-03 | Fila de sincronização | estado | um item falhou |
| M27-00 | M14-00 | Mais ações | tela | os dois grupos |
| M28-00 | M14-01 | Ocorrência | tela | vazia |
| M28-01 | M14-04 | Ocorrência | momento | pronta |
| M28-02 | M14-09 | Ocorrência | estado | justificativa de alerta |
| M28-03 | M14-05 | Ocorrência | momento | enviada |
| M28-04 | M14-03 | Ocorrência | momento | câmera do painel |
| M29-00 | M15-00 | Trocar veículo | tela | motivo e destino |
| M29-01 | M15-01 | Trocar veículo | momento | pronta |
| M29-02 | M15-02 | Trocar veículo | momento | registrada |
| M30-00 | M15-03 | Trocar auxiliar | tela | quem sai e quem entra |
| M30-01 | M15-08 | Trocar auxiliar | estado | seguir sem auxiliar |
| M30-02 | M15-04 | Trocar auxiliar | momento | registrada |
| M31-00 | M15-05 | Trocar motorista | tela | quem assume |
| M31-01 | M15-09 | Trocar motorista | estado | senha não confere |
| M31-02 | M15-07 | Trocar motorista | momento | assumida |
| M32-00 | M14-06 | Retorno à UO no meio do dia | tela | motivo obrigatório |
| M32-01 | M14-07 | Retorno à UO no meio do dia | momento | motivo escolhido |
| M32-02 | M14-08 | Retorno à UO no meio do dia | momento | chegada, sair de novo |
| M33-00 | M08-05 | Alerta de área | tela | dentro da A-01 |
| M33-01 | M08-06 | Alerta de área | momento | saiu da área |
| M34-00 | M04-03 | Perfil | tela | 12:51, a rota concluída |
| M34-01 | M04-04 | Perfil | momento | Escuro escolhido |
| M34-02 | M04-05 | Perfil | momento | sair, confirmar |
| M34-03 | M04-18 | Perfil | estado | rota em andamento |
| M34-04 | M04-19 | Perfil | estado | registros no aparelho |

O quadro M12-01 de antes (a foto do lacre) saiu do desenho. Enquanto o passo 2 não entra, ele fica com o código provisório M06-90.

## As folhas do design system

| Antes | Agora |
|---|---|
| A01 | A01 |
| A02 | A03 |
| A03 | A04 |
| A04 | A06 |
| A05 | A07 |
| A06 | A08 |
| A07 | A02 |
| A08 | A05 |
| A09 | A09 |

As folhas A00 (como ler), A10 (o palco no celular e as regras) e A11 (o ícone e a marca) são novas. Em 23/11/2026 (versão 1.6) entraram a A12 (o material sólido) e a A13 (o sólido, peça por peça), a família Alternativa; nenhuma mudou de número.
