# As histórias por tela

O que cada tela precisa permitir. O aceite é o quadro da referência (em `02-telas/`) mais a regra da linha dele em `estados.md`: o protótipo passa quando a tela, montada com o dado do mock ou do caso, fica igual ao quadro nos dois temas.

## Autenticação

### M01 · Login

- **Entrar no dia.** Como motorista, quero abrir o app com o código da empresa gravado e o usuário lembrado, digitar só a senha e entrar. Aceite: M01-00 e M01-02; a abertura do sistema fica escrita na ficha da M01 (C-113).
- **Saber o que deu errado, sem expor nada.** Credencial errada não diz qual dos dois; código da empresa errado diz onde confirmar; sem rede, diz que a primeira entrada precisa de internet. Aceite: M01-03, M01-04, M01-05.

### M02 · Primeiro acesso · telefone

- **Começar o primeiro acesso.** Com a senha provisória do gestor, quero confirmar o telefone do cadastro e receber o código. Aceite: M02-00, M02-01; sem telefone no cadastro, M02-09.

### M02-02 · Primeiro acesso · código

- **Digitar o código.** Quero digitar os 6 dígitos no teclado do celular, ou tocar na sugestão do SMS, e ver o código conferir sozinho no sexto. Aceite: M02-02, M02-03, M02-04.
- **Errar e tentar de novo.** Aceite: M02-10 (restam 2 tentativas), M02-11 (travado, quem redefine é o gestor); o reenvio depois de 30 s, M02-05.

### M02-06 · Primeiro acesso · senha

- **Criar a minha senha.** Quero ver as cinco regras ficando verdes e o botão dizendo o que falta. Aceite: M02-06, M02-07, M02-08; as duas diferentes, M02-12.

### M03 · Recuperar · identificação

- **Provar quem sou.** Quero informar o código da empresa, o usuário e o telefone do cadastro pra receber o código. Aceite: M03-00; dados que não conferem (a tela não diz qual), M03-04.

### M03-01 · Recuperar · código

- **Conferir o código.** Aceite: M03-01; código errado, M03-05.

### M03-02 · Recuperar · nova senha

- **Trocar a senha e entrar de novo.** Quero salvar a senha nova e voltar pro login com o usuário lembrado, sabendo que deu certo. Aceite: M03-02, M03-03.

## Atividades e pré-rota

### M04 · Atividades do dia

- **Ver o meu dia.** Quero a rota de hoje com a janela, o km previsto, as paradas, as entregas, o veículo, o auxiliar e quem publicou. Aceite: M04-00.
- **Voltar pra casa do app.** No meio da rota, ela segue em andamento com o progresso por entregas; no fim, concluída. Aceite: M04-01, M04-02.
- **Estados.** Aceite: M04-06 (sem rede, 2 na fila), M04-07 (sem rota hoje), M04-08 (carregando), M04-09 (viagem já assumida por outro motorista), M04-17 (a agenda não carregou: tentar de novo).
- **Um dia com várias rotas.** Quero a próxima rota inteira e as outras curtas, cada uma dizendo quando libera, e a ação da próxima na barra. Aceite: M04-10 (três rotas), M04-11 e M04-12 (cinco, nenhuma iniciada), M04-13 (o filtro por situação, com 4 rotas ou mais em mais de uma situação).
- **Saber o que mudou antes de sair.** A rota reprogramada diz o que mudou e quem mudou; a cancelada fica na agenda, sem ação; sem a localização, a rota não começa e a barra leva aos ajustes. Aceite: M04-14, M04-15, M04-16.

### M05 · Preview da rota

- **Ver a rota antes de sair.** Quero o traçado previsto, o km calculado e as 10 paradas na ordem. Aceite: M05-00, M05-01.

### M05-02 · Selecionar veículo

- **Confirmar o veículo.** Quero o previsto marcado e o hodômetro de saída embaixo; escolhendo outro, o previsto deixa de valer pra esta viagem. Aceite: M05-02, M05-03.
- **Não errar o hodômetro nem pegar veículo ocupado.** Aceite: M05-08 (mais de 50 km pede justificativa), M05-10 (em outra viagem, não se escolhe).

### M05-05 · Selecionar equipe

- **Confirmar o auxiliar.** Quero o auxiliar da escala marcado, poder levar mais um ou seguir sem auxiliar, e ver travado quem está em outra rota. Aceite: M05-05, M05-06, M05-07.

### M04-03 · Perfil

- **Saber quem está no aparelho e como vai a minha jornada.** Quero ver o meu nome, a jornada de hoje sem a pausa, contra a máxima, e a pausa que fiz. Aceite: M04-03.
- **Escolher o tema.** Quero o escuro à noite sem mexer no celular; no Automático, o app segue o celular. Aceite: M04-04.
- **Sair no fim do dia.** Quero sair e, na próxima vez, entrar só com a senha. Aceite: M04-05.
- **Não sair no meio de nada.** Com a rota aberta ou registro sem subir, o app diz o que falta pra sair. Aceite: M04-18, M04-19.

## Execução

### M06 · Saída da UO

- **Conferir antes de sair.** Quero marcar os dois itens e só então liberar a saída. Aceite: M06-00, M06-01.
- **Sair do pátio.** A saída registra quando o veículo cruza a cerca da portaria, não no toque. Aceite: M06-02, M06-03.
- **Sem GPS.** A saída manual existe e sobe marcada como manual. Aceite: M06-04.

### M07 · Em deslocamento

- **Saber pra onde vou.** Depois de cada parada, quero a próxima com a distância, a chegada estimada e o atraso. Aceite: M07-00.
- **Avisar que cheguei.** Longe da cerca, o app pede confirmação, com o Ainda não cheguei em destaque e a mesma distância do cartão. Aceite: M07-01.
- **Ver a janela antes de chegar.** Aceite: M07-06.
- **Saber quanto falta dirigindo.** Quero a distância e o tempo só do caminho, e a refeição prevista à parte, com a chegada já contando com ela. Aceite: M07-08.
- **Começar a refeição na hora.** Parado perto da hora da refeição prevista, quero iniciar a pausa com um toque, sem escolher o tipo. Aceite: M07-09.

### M07-02 · Acompanhamento

- **Ver as paradas no mapa e na lista.** Quero arrastar a lista pela alça pra ver mais mapa ou mais lista, e tocar numa parada pra ver as entregas dela. Aceite: M07-02, M07-03, M07-04, M07-05.
- **Voltar da parada sem sair da rota.** Do Voltar da parada, quero ver onde estou no dia, com a parada em destaque, e voltar pra ela num toque. Aceite: M07-10.
- **Saber o que fazer se registrei errado.** O app não corrige registro feito: ele me diz pra falar com a torre. Aceite: M07-05.

### M08 · Navegação no mapa

- **Ser guiado.** Quero a manobra grande, a rua, o depois e a chegada, com o rumo pra cima. Aceite: M08-00; o ocioso até a 1ª parada, M08-01; a volta, M08-04.
- **Saber quando passo do limite.** Aceite: M08-02.
- **Chegar.** Na cerca da parada, a chegada registra e o cartão abre a parada. Aceite: M08-03.
- **Começar as entregas sem parar pra confirmar.** Na cerca da 1ª parada, quero chegar como nas outras e ver que o km ocioso fechou: o início das entregas é a hora da cerca. Aceite: M08-15; o início na linha do tempo, M13-03.
- **Ser avisado sem perder a rua.** Andando, o alerta de área é faixa. Aceite: M08-07.
- **Seguir sem GPS ou sem rede.** Aceite: M08-08, M08-09.
- **Saber que passei da janela.** Na volta, a faixa entra como a de área, e a torre recebe junto. Aceite: M08-10.
- **Sair do caminho.** A manobra dá lugar ao Recalculando, e a chegada volta com o caminho novo. Aceite: M08-11.
- **Via sem limite conhecido.** O velocímetro fica sozinho, sem a placa. Aceite: M08-12.

### M09 · Na parada

- **Ver o que entregar aqui.** Quero as entregas da parada, uma por pedido, e o botão no polegar dizendo quantas faltam (Registrar 2 entregas). Aceite: M09-00; uma de duas registrada, com a janela ainda à vista, M09-01.
- **Saber como a chegada foi vista.** Aceite: M09-02 (fora da cerca, vai pra torre como exceção), M09-03 (fora da janela, a entrega segue).

### M10 · Registrar entrega

- **Provar a entrega.** Quero fotografar o canhoto de cada pedido, com a câmera emendando no próximo, colher o nome e a assinatura de quem recebeu e registrar, sentindo que deu certo. Aceite: M10-00, M10-01, M10-02, M10-03, M10-06, M10-07 e M10-09; a foto aberta, M10-08.
- **Dizer quem recebeu.** Quero escrever o nome de quem recebeu junto da assinatura, sem pedir documento. Aceite: M10-04 (em branco, o botão diz o que falta), M10-05 (o teclado no nome), M10-06.
- **Entregar só parte.** Aceite: M10-10 (o registro fecha esta e abre a não-entrega pra outra).
- **Não entregar nenhuma.** Desmarcadas todas, o app leva pra não-entrega das duas, sem pedir canhoto nem assinatura. Aceite: M10-11.
- **Registrar sem rede.** Aceite: M10-12.

### M11 · Na parada · a não-entrega

- **Dizer por que não entreguei.** Quero achar o motivo (os mais usados primeiro, com busca), fazer as fotos quando o motivo pede e registrar. Aceite: M11-00, M11-01, M11-02, M11-06, M11-07; as câmeras da situação e da fachada, M11-03 e M11-04; o motivo que não pede foto, M11-08.
- **Não entregar a parada inteira de uma vez.** Com a parada toda sem entrega, quero escolher um motivo e fazer um jogo de fotos pra todos os pedidos, com um registro pra cada um. Aceite: M11-09, M11-10, M11-11.

## Pausa, retorno e encerramento

### M16 · Iniciar pausa

- **Pausar.** Quero escolher refeição, descanso ou abastecimento e a pausa começar na hora. Aceite: M16-00.

### M16-01 · Em pausa

- **Pausar sem perder a rota.** Quero o cronômetro e a barra da pausa em toda tela, e saber quando passo da prevista e até quando vai a tolerância. Aceite: M16-01, M16-02, M16-04; passou da tolerância, o alerta, M16-05.
- **Voltar.** Retomar fecha a pausa com a duração e volta pra próxima parada. Aceite: M16-03.

### M12 · Retorno à UO

- **Voltar ao CD.** Depois da última parada, quero a perna de volta e a carga que volta comigo, com o pedido e o porquê. Aceite: M12-00; a chegada na cerca, M12-01; sem GPS, a chegada manual, M12-05; com registro no aparelho, M12-04; a chegada fora da janela, M12-06.

### M12-02 · Chegada na UO

- **Fechar o veículo.** Quero o hodômetro sugerido e ver a carga passar de a conferir pra conferida. Aceite: M12-02, M12-03; sem carga pra devolver, M12-07.

### M13 · Encerrar rota

- **Encerrar.** Quero ver as quatro condições cumpridas e confirmar, sabendo que depois nada mais se registra. Aceite: M13-00, M13-01.
- **Saber o que falta.** Aceite: M13-05 (o botão diz quantas, a lista diz quais).

### M13-02 · Resumo da rota

- **Ver o meu dia fechado.** Quero as entregas, o km, o tempo em rota, a pausa, o ocioso e a linha do tempo, com a hora de cada fato, e as paradas com o desfecho de cada uma. Aceite: M13-02, M13-03, M13-04; encerrado sem rede, M13-06.

### M17 · Fila de sincronização

- **Confiar que nada se perdeu.** Quero ver o que está no aparelho, o que já subiu, e tentar de novo o que falhou. Aceite: M17-00, M17-01, M17-02, M17-03.

## Ações durante a rota

### M14 · Mais ações

- **Achar o que é raro.** Quero num lugar só o que sai da execução: pausa, ocorrência, voltar à UO e as trocas, sabendo que as trocas valem na hora. Aceite: M14-00.

### M14-01 · Ocorrência

- **Avisar a torre.** Quero registrar o problema com o tipo, a foto e o relato, e a torre receber com a posição. Aceite: M14-01, M14-03 (a câmera), M14-04, M14-05.
- **Justificar um alerta.** Aceite: M14-09 (a justificativa vai junto e não apaga a infração).

### M15 · Trocar veículo

- **Trocar de veículo sem esperar.** Quero escolher o motivo, o veículo (do modelo da rota) e o hodômetro, e seguir no novo. Aceite: M15-00, M15-01, M15-02.

### M15-03 · Trocar auxiliar

- **Trocar o auxiliar.** Aceite: M15-03 e, registrada, M15-04; seguir sem auxiliar, M15-08.

### M15-05 · Trocar motorista

- **Passar a viagem.** Quem assume entra com a credencial dele, vê o que fica com a viagem e como fica a atribuição. Aceite: M15-05, M15-07; credencial errada, M15-09.

### M14-06 · Retorno à UO no meio do dia

- **Voltar ao CD sem encerrar.** Quero escolher o motivo, ir até a portaria e sair de novo pra próxima parada. Aceite: M14-06, M14-07, M14-08.

### M08-05 · Alerta de área

- **Entender o alerta.** Parado ou tocando na faixa, quero ver a área, a regra do lote e as horas, e justificar. Aceite: M08-05; a saída fecha com a duração, M08-06.
