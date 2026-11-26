# Os fluxos

O app tem 33 telas em cinco fluxos: 32 da spec, com os números dela (M01 a M17), e o Perfil (M04-03), na casa do app. O Início das entregas da spec não tem tela desde a rodada de 23/11/2026: é a chegada na cerca da 1ª parada (M08-15). O dia do motorista atravessa as telas nesta ordem, e é esse o caminho feliz do protótipo (`../06-prototipo/palco.md`).

## 1. Entrar (Autenticação)

1. **Login (M01)**: o código da empresa já gravado, o usuário lembrado e a senha; Entrar abre as atividades do dia (M04).
2. **Primeiro acesso (M02, M02-02 e M02-06)**: com a senha provisória, o app confirma o telefone do cadastro (M02), pede o código de 6 dígitos que vai por SMS (M02-02) e a senha nova, com as cinco regras (M02-06). Salva, abre a agenda.
3. **Recuperar a senha (M03, M03-01 e M03-02)**: o Esqueci minha senha pede o código da empresa, o usuário e o telefone do cadastro (M03), o código (M03-01) e a nova senha (M03-02). Salva, volta pro login, com o usuário lembrado (C-95).

## 2. Preparar (Atividades e pré-rota)

1. **Atividades do dia (M04)**: a escala do dia, com a R-014 não iniciada; Iniciar a pré-rota.
2. **Preview da rota (M05)**: o traçado previsto e as 10 paradas; Escolher o veículo.
3. **Selecionar veículo (M05-02)**: o previsto marcado e o hodômetro de saída; Confirmar o veículo.
4. **Selecionar equipe (M05-05)**: o auxiliar da escala marcado; Confirmar a equipe.
5. **Perfil (M04-03)**: o avatar da agenda abre a folha do Perfil, a qualquer hora: quem está no aparelho, a jornada do dia, a Aparência e o Sair. No fim do dia, com a rota encerrada e a fila vazia, Sair fecha a sessão e volta pro login (M01-00).

## 3. Rodar (Execução)

1. **Saída da UO (M06)**: o checklist de dois itens; Iniciar o deslocamento. A saída registra quando o veículo cruza a cerca da portaria, e daí até a 1ª parada é km ocioso (M08-01).
2. **Início das entregas (M08-15)**: a chegada na cerca da 1ª parada fecha o km ocioso e abre as entregas, com a hora da cerca. Não tem cartão nem confirmação: a 1ª parada chega como as outras, e o início aparece na linha do tempo (M13-03).
3. **Na parada (M09)**: as entregas da parada, uma por pedido. Registrar entrega abre o comprovante (M10: o canhoto e a assinatura); Não foi possível entregar abre o motivo e as fotos (M11).
4. **Em deslocamento (M07)**: depois de cada parada, o app volta pra cá, com a próxima. Navegar abre a navegação (M08); Paradas abre o acompanhamento (M07-02); Cheguei abre a parada.
5. **Navegação (M08)**: a perna até a próxima parada; chegou na cerca, o cartão de chegada abre a parada (M08-03).
6. O ciclo M07, M08, M09 e M10 ou M11 se repete até a última parada.

## 4. Pausar, voltar e fechar (Pausa, retorno e encerramento)

1. **Pausa (M16, M16-01)**: pelo Mais ações; a barra da pausa fica em cima de toda tela da execução, e Retomar volta pra próxima parada.
2. **Retorno à UO (M12)**: o desfecho da última parada abre a perna de volta; a chegada registra na cerca da portaria (M12-01).
3. **Chegada na UO (M12-02)**: o hodômetro sugerido e a carga que volta; a expedição confere.
4. **Encerrar rota (M13)**: as quatro condições; Encerrar a rota, com confirmação.
5. **Resumo da rota (M13-02)**: o dia em quatro indicadores, a linha do tempo (M13-03) e as 10 paradas (M13-04); Voltar ao início mostra a rota encerrada (M04-02).
6. **Fila de sincronização (M17)**: abre pela faixa da fila, em qualquer tela, ou pelo resumo, quando tem registro no aparelho.

## 5. O que sai da execução e volta (Ações durante a rota)

O **Mais ações (M14)** é a porta única do que sai da execução e volta pra ela, em dois grupos `[CONFIRMADO]`:

- **Durante a rota**: Iniciar pausa (M16), Registrar ocorrência (M14-01) e Voltar à UO sem encerrar (M14-06).
- **Trocas · valem na hora e ficam registradas**: Trocar veículo (M15), Trocar auxiliar (M15-03) e Trocar motorista (M15-05).

O **Alerta de área (M08-05)** não sai do Mais ações: abre quando o motorista toca na faixa do alerta, na navegação (M08-07).

## Os caminhos entre as telas

| De | Ação | Vai pra | Com o quê |
|---|---|---|---|
| Login (M01) | Entrar com a senha provisória | Primeiro acesso (M02) | o primeiro acesso começa sozinho |
| Login (M01) | Esqueci minha senha | Recuperar (M03) | os três dados que têm que bater com o cadastro |
| Nova senha da recuperação (M03-02) | Salvar a nova senha | Login (M03-03) | o usuário lembrado e o toast de senha alterada (C-95) |
| Saída da UO (M06) | Iniciar o deslocamento | a navegação, ainda no pátio | a saída registra na cerca da portaria (M06-03) |
| Cartão de chegada (M08-03; na 1ª parada, M08-15) | Abrir a parada | Na parada (M09) | a parada da cerca |
| Em deslocamento (M07) | Cheguei | Na parada (M09) | longe da cerca, pede confirmação antes (M07-01) |
| Registro de entrega (M10) | Registrar | Em deslocamento (M07) | a próxima parada; vibra ao confirmar |
| Registro de não-entrega (M11) | Registrar | Em deslocamento (M07) | a entrega volta com o motorista pra UO |
| Qualquer tela da execução | o botão de três pontos | Mais ações (M14) | a folha por cima da tela em que estava |
| Atividades do dia (M04) | o avatar | Perfil (M04-03) | a folha por cima da agenda, com véu |
| Perfil (M04-03) | Sair, confirmado | Login (M01-00) | o código da empresa e o usuário gravados |
| Em pausa (M16-01) | Retomar as entregas | Em deslocamento (M07) | a pausa fechada, com a duração |
| Navegação, com o alerta (M08-07) | tocar na faixa | Alerta de área (M08-05) | o alerta da A-01 |
| Alerta de área (M08-05) | Justificar | Ocorrência (M14-09) | a justificativa vai junto com o alerta e não apaga a infração |
| Retorno à UO no meio do dia (M14-06) | escolher o motivo | a navegação até a portaria | na chegada, sair de novo pra próxima parada, sem encerrar (M14-08) |
| Chegada na cerca da UO (M12-01) | Concluir a chegada | Chegada na UO (M12-02) | o hodômetro sugerido e a carga a conferir |
| Chegada na UO (M12-02) | Ir pro encerramento | Encerrar rota (M13) | as quatro condições |
| Encerrar rota (M13) | Encerrar a rota | Resumo da rota (M13-02) | o resumo abre sozinho |
| Qualquer tela, com a faixa da fila | Ver fila | Fila de sincronização (M17) | o que está no aparelho e o que já subiu |

O voltar do app volta uma tela, como o motorista espera; a tela que abre com o x fecha e volta pra de baixo (A05, Troca de tela).

## O que a torre lê

Cada evento sai do aparelho com a hora do fato e a posição e entra na web: o login no Ao vivo, a saída e a chegada na Gestão de viagens, a não-entrega pra justificar, a ocorrência e o alerta em Violações e ocorrências, as trocas no Log. A tabela completa está em `../04-dados/contrato.md`.
