# Estados e momentos · M14 · Mais ações

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M14-00 | Mais ações | tela | os dois grupos | o botão de três pontos, em qualquer tela da execução | trocas sem aprovação, valem na hora e ficam no Log (D-20); os grupos do wireframe do PM |
| M14-01 | Ocorrência | tela | vazia | Registrar ocorrência, no Mais ações | caso ocorrencia-veiculo: o tipo vem de Parâmetros, grupo ocorrência (parametros.json) |
| M14-02 | Ocorrência | momento | teclado no relato | tocar no campo do relato: o teclado do iPhone sobe e a barra de ação sobe com ele | caso ocorrencia-veiculo: o tipo Problema no veículo, ainda sem a foto e sem o relato |
| M14-03 | Ocorrência | momento | câmera do painel | Fotografar, na M14-01: a câmera abre com o guia, no molde da M10-01; o disparo leva à conferência (M14-10) | caso ocorrencia-veiculo: a luz do freio acesa no painel do V-014 |
| M14-10 | Ocorrência | momento | a foto da ocorrência pra conferir | disparar, na câmera do painel (M14-03): a foto para na tela pra conferir, com Foto da ocorrência · R-014 no título e a pergunta O problema no veículo aparece?; o topo leva o véu da câmera, e a pinça e o toque duplo aproximam; Usar a foto volta pra ocorrência com a foto feita (M14-04), e Tirar outra reabre a câmera (C-201) | caso ocorrencia-veiculo: a foto da luz do freio acesa no painel do V-014, às 09:46 |
| M14-04 | Ocorrência | momento | pronta | a foto e o relato feitos | caso ocorrencia-veiculo |
| M14-05 | Ocorrência | momento | enviada | Registrar a ocorrência: volta pra rota e a torre recebe com a foto e a posição | caso ocorrencia-veiculo |
| M14-06 | Retorno à UO no meio do dia | tela | motivo obrigatório | Voltar à UO sem encerrar, no Mais ações | motivos de retorno à UO de Parâmetros, os mais usados em 30 dias primeiro (parametros.json) |
| M14-07 | Retorno à UO no meio do dia | momento | motivo escolhido | o motivo escolhido libera a volta; a navegação abre a perna até a portaria | caso retorno-meio-do-dia: reabastecimento |
| M14-08 | Retorno à UO no meio do dia | momento | chegada, sair de novo | a cerca da portaria registra a chegada; dali, sair de novo pra próxima parada sem encerrar | caso retorno-meio-do-dia: cada ida e volta gera um par de cruzamentos e um trecho de km ocioso |
| M14-09 | Ocorrência | estado | justificativa de alerta | Justificar, no alerta de área (M08-05): o relato vai junto com o alerta e não apaga a infração | OC-2216: entrou na A-01 às 10:16, alerta às 10:21, saída às 10:22 (alertas.json) |
