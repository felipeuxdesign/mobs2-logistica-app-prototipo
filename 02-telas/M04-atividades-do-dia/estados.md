# Estados e momentos · M04 · Atividades do dia

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M04-00 | Atividades do dia | tela | 06:32, a R-014 não iniciada | login | escala de 17/09 publicada (programacao.json): R-014 no V-014 com o 30112, 06:00 a 12:40 |
| M04-01 | Atividades do dia | momento | 11:21, em andamento | voltar pra casa do app no meio da rota | viagem às 11:20: 14 de 18 entregas, 1 não entregue |
| M04-02 | Atividades do dia | momento | 12:51, concluída | depois do encerramento | encerrada às 12:50 com 17 de 18 |
| M04-03 | Perfil | tela | 12:51, a rota concluída | o avatar, na agenda (M04): a folha sobe com véu | login às 06:31 (aovivo.json); pausa de 10:42 a 11:20 (viagens.json); jornada máxima de 8h na linha VUC 3/4 · 2022 · urbana (parametros.json); sessão de 30 dias no aparelho (T04 · Identidade e acesso) |
| M04-04 | Perfil | momento | Escuro escolhido | tocar em Escuro: o app troca de tema na hora, com a folha aberta, e fica assim neste aparelho até mudar de novo | a escolha é do aparelho; no Automático, o app segue o tema do celular |
| M04-05 | Perfil | momento | sair, confirmar | Sair: pede confirmação; depois, o login com o código e o usuário gravados (M01-00) | empresa LOGMINAS-01 e usuário anderson.ribeiro gravados no aparelho (base.json) |
| M04-06 | Atividades do dia | estado | sem rede, 2 na fila | a rede caiu às 12:05 com a entrega da parada 10 no aparelho | caso rede-caiu: 12:05 a 12:20 |
| M04-07 | Atividades do dia | estado | sem rota hoje | nenhuma escala publicada pro motorista no dia | programação de 21/09 ainda não gerada (programacao.json) |
| M04-08 | Atividades do dia | estado | carregando | abrindo o app com a rede lenta | caso agenda-carregando |
| M04-09 | Atividades do dia | estado | viagem já assumida | outro motorista já está com a viagem: um motorista ativo por rota | caso viagem-ja-assumida: 20486 - Marcos Leal desde 06:20 |
| M04-10 | Atividades do dia | estado | três rotas no dia | a escala do dia tem mais de uma rota pro motorista: na ordem do dia, a próxima inteira | caso agenda-tres-rotas: R-016 feita às 08:31, R-017 às 08:50 e R-018 às 11:40, no V-014 com o 30112 |
| M04-11 | Atividades do dia | estado | cinco rotas, nenhuma iniciada | a escala do dia tem cinco rotas pro motorista e nenhuma começou: a primeira inteira, as outras esperando a anterior | caso agenda-cinco-rotas: R-041 a R-045, 06:00 a 13:10, no V-014 com o 30112 |
| M04-12 | Atividades do dia | estado | cinco rotas, o fim da lista | rolar a M04-11 até o fim | caso agenda-cinco-rotas: a lista rolada até o fim, a R-042 a R-045, cada uma depois da anterior |
| M04-13 | Atividades do dia | estado | cinco rotas, com o filtro | a escala do dia tem 4 rotas ou mais em mais de uma situação: o filtro por situação aparece em cima da lista (C-92) | caso agenda-com-filtro: as cinco rotas da M04-11 às 09:40, a R-041 e a R-042 feitas, a R-043 em andamento, a R-044 e a R-045 esperando |
| M04-14 | Atividades do dia | estado | reprogramada | a torre muda a rota depois de publicada: o cartão diz o que mudou e quem mudou, antes de a pessoa sair | caso agenda-reprogramada: a escala de 18/09 publicada; às 05:41, o V-014 vai pra revisão e a R-014 sai no V-019 (programacao.json) |
| M04-15 | Atividades do dia | estado | rota cancelada | a torre cancela a viagem antes de ela sair: a rota fica na agenda, cancelada, sem a ação e sem o motivo | caso rota-cancelada: a R-031 de 20433 - Douglas Pinto, cancelada por Thacyo Lima às 11:20 (viagens.json, T08-05 a T08-07); o app recebe sem o motivo |
| M04-16 | Atividades do dia | estado | sem a localização | o celular negou a localização ao app: a rota não começa, e a barra leva aos ajustes | caso sem-localizacao: a permissão de localização negada no celular |
| M04-17 | Atividades do dia | estado | a agenda não carrega | o sistema não responde ao abrir: a agenda diz o que houve e deixa tentar de novo | caso agenda-erro: o sistema não respondeu |
| M04-18 | Perfil | estado | rota em andamento | com a rota aberta ninguém sai: o Sair trava e diz como (encerrar, ou o Trocar motorista, M15-05) | viagem às 11:20: R-014 em andamento, 14 de 18 entregas |
| M04-19 | Perfil | estado | registros no aparelho | sem rede, com registro na fila: o Sair espera a fila subir, porque nada se perde sem rede | caso encerrar-offline: a rota encerrada sem rede, com 2 registros no aparelho |
| M04-20 | Atividades do dia | estado | rota com coleta pelo embarcado | a rota foi publicada com coleta pelo embarcado: a faixa no cartão diz que a parada fecha sozinha pela cerca do ponto, com 3 minutos de permanência, e que o app segue valendo pra canhoto e foto; o selo fica junto de quem publicou a escala | caso coleta-pelo-embarcado: a R-014 de 17/09 com o selo coleta pelo embarcado (VL6) |
