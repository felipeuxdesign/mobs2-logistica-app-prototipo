# Decisões de construção

Toda vez que o desenho do app diverge da spec ou do wireframe do PM, é no **como** (construção, usabilidade), nunca no **o quê** (dado, ação, regra). Cada divergência está escrita aqui, uma por arquivo, com o contexto, a decisão e o porquê.

A numeração continua a da web (C-01 a C-83, na pasta `mobs2-logistica-web-prototipo`), pra nenhum C repetir no produto: o app vai de C-84 em diante. Do C-160 em diante é da web (a rodada de 20/11/2026 dela), e o app segue do C-200 (25/11/2026). A tabela inteira está em `decisoes_como_app.md`. As do protótipo (como ele simula o app e o mundo) estão em `../06-prototipo/prototipo.md`.

Revogar uma decisão não é trocar uma linha: é caçar todas as menções na pasta.

| # | Onde | Decisão | Arquivo |
|---|---|---|---|
| C-84 | Todas | Vale em todo texto do app | [C-84-todas-vale-em-todo-texto-do-app.md](C-84-todas-vale-em-todo-texto-do-app.md) |
| C-85 | Todas | Barra de status de 44 e indicador de início de 34 dentro do quadro | [C-85-todas-barra-de-status-de-44-e-indicador.md](C-85-todas-barra-de-status-de-44-e-indicador.md) |
| C-86 | Todas | O porquê vai pra ficha da section | [C-86-todas-o-porque-vai-pra-ficha-da-section.md](C-86-todas-o-porque-vai-pra-ficha-da-section.md) |
| C-87 | M06, M12, M12-02, M13 | As etapas aparecem só nas telas de transição, na etapa certa | [C-87-m12-m13-m22-m23-m24-as-etapas-aparecem-s.md](C-87-m12-m13-m22-m23-m24-as-etapas-aparecem-s.md) |
| C-88 | Todas com ação | A barra é fixa, em vidro, e a rolagem ganha um respiro da altura dela no fim | [C-88-todas-com-acao-a-barra-e-fixa-em-vidro-e.md](C-88-todas-com-acao-a-barra-e-fixa-em-vidro-e.md) |
| C-89 | Todas | Corpo 16, secundário 14, nada abaixo de 13 a não ser o eyebrow de 12 em caixa alta | [C-89-todas-corpo-16-secundario-14-nada-abaixo.md](C-89-todas-corpo-16-secundario-14-nada-abaixo.md) |
| C-90 | Todas | O caminho feliz é com rede | [C-90-todas-o-caminho-feliz-e-com-rede.md](C-90-todas-o-caminho-feliz-e-com-rede.md) |
| C-91 | M08 | Saem do app | [C-91-m16-saem-do-app.md](C-91-m16-saem-do-app.md) |
| C-92 | M04, M05-02, M05-05, M11, M16 | Some o controle que não serve | [C-92-m08-m10-m11-m19-m20-some-o-controle-que.md](C-92-m08-m10-m11-m19-m20-some-o-controle-que.md) |
| C-93 | M01, M02-06, M03-02, M15-05 | A senha nunca aparece aberta | [C-93-m01-m04-m07-m31-a-senha-nunca-aparece-ab.md](C-93-m01-m04-m07-m31-a-senha-nunca-aparece-ab.md) |
| C-94 | Todas | Vale o mock da web | [C-94-todas-vale-o-mock-da-web.md](C-94-todas-vale-o-mock-da-web.md) |
| C-95 | M03-02 | Salvar a nova senha volta pro login, com o usuário lembrado e o toast de senha alterada… | [C-95-m07-salvar-a-nova-senha-volta-pro-login.md](C-95-m07-salvar-a-nova-senha-volta-pro-login.md) |
| C-96 | M05-02 | O M05-03 é a escolha de outro veículo | [C-96-m10-o-m10-01-e-a-escolha-de-outro-veicul.md](C-96-m10-o-m10-01-e-a-escolha-de-outro-veicul.md) |
| C-97 | M06 | Carga conferida (18 entregas em 10 paradas), Lacre fotografado (a foto fica na viagem) e… | [C-97-m12-carga-conferida-18-entregas-em-10-pa.md](C-97-m12-carga-conferida-18-entregas-em-10-pa.md) |
| C-98 | M06, M12, M14-06 | Sem GPS, a saída e a chegada não registram sozinhas | [C-98-m12-m22-m32-sem-gps-a-saida-e-a-chegada.md](C-98-m12-m22-m32-sem-gps-a-saida-e-a-chegada.md) |
| C-99 | M08-15 | O início das entregas é a chegada na cerca da 1ª parada, sem confirmação (revista em 23/11/2026) | [C-99-m13-sem-a-confirmacao-a-primeira-entrega.md](C-99-m13-sem-a-confirmacao-a-primeira-entrega.md) |
| C-100 | M07, M09 | Cheguei longe da cerca (mais de 300 m) pede confirmação e sobe pra torre como exceção | [C-100-m14-m17-cheguei-longe-da-cerca-mais-de-3.md](C-100-m14-m17-cheguei-longe-da-cerca-mais-de-3.md) |
| C-101 | M11 | Os 11 motivos de não-entrega do motorista em Parâmetros (parametros.json), os mais usados… | [C-101-m19-os-11-motivos-de-nao-entrega-do-moto.md](C-101-m19-os-11-motivos-de-nao-entrega-do-moto.md) |
| C-102 | M16-01 | A pausa prevista da R-014 (10:45 às 11:15, rotas.json) e a tolerância de 10 min da janela… | [C-102-m21-a-pausa-prevista-da-r-014-10-45-as-1.md](C-102-m21-a-pausa-prevista-da-r-014-10-45-as-1.md) |
| C-103 | M12, M13, M14-06 | O retorno final só abre com o desfecho da última parada | [C-103-m22-m24-m32-o-retorno-final-so-abre-com.md](C-103-m22-m24-m32-o-retorno-final-so-abre-com.md) |
| C-104 | M13, M13-02 | A fila de sincronização aparece como condição que avisa e não trava | [C-104-m24-m25-a-fila-de-sincronizacao-aparece.md](C-104-m24-m25-a-fila-de-sincronizacao-aparece.md) |
| C-105 | M17 | Na ordem do registro, com a hora do fato | [C-105-m26-na-ordem-do-registro-com-a-hora-do-f.md](C-105-m26-na-ordem-do-registro-com-a-hora-do-f.md) |
| C-106 | M14-01 | O tipo vem de Parâmetros, grupo ocorrência | [C-106-m28-o-tipo-vem-de-parametros-grupo-ocorr.md](C-106-m28-o-tipo-vem-de-parametros-grupo-ocorr.md) |
| C-107 | M08-05 | O dado da OC-2216 do mock | [C-107-m33-o-dado-da-oc-2216-do-mock.md](C-107-m33-o-dado-da-oc-2216-do-mock.md) |
| C-108 | Mapas do app | As linhas seguem as ruas da BH da web | [C-108-mapas-do-app-as-linhas-seguem-as-ruas-da.md](C-108-mapas-do-app-as-linhas-seguem-as-ruas-da.md) |
| C-109 | M07, M08, M09 | O pino da parada fica no endereço e o veículo para na rua da frente | [C-109-m14-m16-m17-o-pino-da-parada-fica-no-end.md](C-109-m14-m16-m17-o-pino-da-parada-fica-no-end.md) |
| C-110 | M07-02, M13-02 | O realizado do app inclui a passagem pela A-01 (10:16 a 10:22) e o desvio das 08:55 entre… | [C-110-m15-m25-o-realizado-do-app-inclui-a-pass.md](C-110-m15-m25-o-realizado-do-app-inclui-a-pass.md) |
| C-111 | M06, M08, M08-15, M12, M13-02 | Os números vêm do mock | [C-111-m12-m13-m16-m22-m25-os-numeros-vem-do-mo.md](C-111-m12-m13-m16-m22-m25-os-numeros-vem-do-mo.md) |
| C-112 | Canvas | Duas páginas novas no canvas do desenho | [C-112-canvas-duas-paginas-novas-no-canvas-do-d.md](C-112-canvas-duas-paginas-novas-no-canvas-do-d.md) |
| C-113 | M01 | A logo da marca, a mesma da web (mobs2 LOGISTICS), grande, de 200, no centro do espaço de… | [C-113-m01-a-logo-da-marca-a-mesma-da-web-mobs2.md](C-113-m01-a-logo-da-marca-a-mesma-da-web-mobs2.md) |
| C-114 | M05-02, M05-05, M11, M14-01, M15, M15-03, M14-06 | Escolha única com rádio no fim de toda linha, também no veículo (M05-02 e M15) | [C-114-m10-m11-m19-m28-m29-m30-m32-escolha-unic.md](C-114-m10-m11-m19-m28-m29-m30-m32-escolha-unic.md) |
| C-115 | M15, M15-03, M15-05 | Sem campo de hora | [C-115-m29-m30-m31-sem-campo-de-hora.md](C-115-m29-m30-m31-sem-campo-de-hora.md) |
| C-116 | M02-02, M03-01 | A tela diz quantas tentativas restam | [C-116-m03-m06-a-tela-diz-quantas-tentativas-re.md](C-116-m03-m06-a-tela-diz-quantas-tentativas-re.md) |
| C-117 | M05-02, M15 | A escolha e a troca listam só os veículos do modelo da rota (VUC 3/4) no CD de saída, com… | [C-117-m10-m29-a-escolha-e-a-troca-listam-so-os.md](C-117-m10-m29-a-escolha-e-a-troca-listam-so-os.md) |
| C-118 | M05-05, M15-03 | Quem está em outra viagem aparece travado, com onde está ("Na R-031, das 12:00 às 18:40",… | [C-118-m11-m30-quem-esta-em-outra-viagem-aparec.md](C-118-m11-m30-quem-esta-em-outra-viagem-aparec.md) |
| C-119 | M06, M12, M12-02 | A janela da rota aparece na agenda e no preview (06:00 a 12:40) | [C-119-m12-m22-m23-a-janela-da-rota-aparece-na.md](C-119-m12-m22-m23-a-janela-da-rota-aparece-na.md) |
| C-120 | M08 | Navegando, a chegada é pela cerca | [C-120-m16-navegando-a-chegada-e-pela-cerca.md](C-120-m16-navegando-a-chegada-e-pela-cerca.md) |
| C-121 | M07, M07-02 | O acompanhamento é consulta | [C-121-m14-m15-o-acompanhamento-e-consulta.md](C-121-m14-m15-o-acompanhamento-e-consulta.md) |
| C-122 | M10 | Sem observação | [C-122-m18-sem-observacao.md](C-122-m18-sem-observacao.md) |
| C-123 | M11 | Com o motivo que pede foto, as duas | [C-123-m19-com-o-motivo-que-pede-foto-as-duas.md](C-123-m19-com-o-motivo-que-pede-foto-as-duas.md) |
| C-124 | M16-01 | Só Retomar as entregas | [C-124-m21-so-retomar-as-entregas.md](C-124-m21-so-retomar-as-entregas.md) |
| C-125 | M13 | Encerrar a rota pede confirmação (M13-01) | [C-125-m24-encerrar-a-rota-pede-confirmacao-m24.md](C-125-m24-encerrar-a-rota-pede-confirmacao-m24.md) |
| C-126 | M12-02, M13 | A carga não entregue, conferida pela expedição, é condição do encerramento (M12-03,… | [C-126-m23-m24-a-carga-nao-entregue-conferida-p.md](C-126-m23-m24-a-carga-nao-entregue-conferida-p.md) |
| C-127 | M14-01 | O relato é obrigatório ("Falta a foto e o que aconteceu") | [C-127-m28-o-relato-e-obrigatorio-falta-a-foto.md](C-127-m28-o-relato-e-obrigatorio-falta-a-foto.md) |
| C-128 | M14-06 | Os motivos mostram o nome e a regra da foto | [C-128-m32-os-motivos-mostram-o-nome-e-a-regra.md](C-128-m32-os-motivos-mostram-o-nome-e-a-regra.md) |
| C-129 | M05 | O preview mostra também a pausa prevista e as 10 paradas na ordem | [C-129-m09-o-preview-mostra-tambem-a-pausa-prev.md](C-129-m09-o-preview-mostra-tambem-a-pausa-prev.md) |
| C-130 | M07, M07-02, M09, M16-01 | O app mostra o atraso ("6 min atrasado") e a janela que vai estourar ("Passa da janela") | [C-130-m14-m15-m17-m21-o-app-mostra-o-atraso-6.md](C-130-m14-m15-m17-m21-o-app-mostra-o-atraso-6.md) |
| C-131 | M13-02 | Alertas no dia (1 · área proibida, 10:16) | [C-131-m25-alertas-no-dia-1-area-proibida-10-16.md](C-131-m25-alertas-no-dia-1-area-proibida-10-16.md) |
| C-133 | M04-03 (nova) | O Perfil numa folha de baixo que sobe do avatar, com véu | [C-133-m34-nova-o-perfil-numa-folha-de-baixo-qu.md](C-133-m34-nova-o-perfil-numa-folha-de-baixo-qu.md) |
| C-134 | M04 | A ação da rota fica na barra de baixo, como em toda tela | [C-134-m08-a-acao-da-rota-fica-na-barra-de-baix.md](C-134-m08-a-acao-da-rota-fica-na-barra-de-baix.md) |
| C-135 | M13-02, M07-02 | A linha do tempo e as 10 paradas logo depois dos quatro números, onde o olho está | [C-135-m25-m15-a-linha-do-tempo-e-as-10-paradas.md](C-135-m25-m15-a-linha-do-tempo-e-as-10-paradas.md) |
| C-136 | M08, M16-01, M12 | O mesmo padrão do alerta de área (D-15) | [C-136-m16-m21-m22-o-mesmo-padrao-do-alerta-de.md](C-136-m16-m21-m22-o-mesmo-padrao-do-alerta-de.md) |
| C-137 | M04 | Reprogramada | [C-137-m08-reprogramada.md](C-137-m08-reprogramada.md) |
| C-138 | M08 | Saindo do caminho, a manobra dá lugar ao Recalculando a rota, em vidro neutro, e o painel… | [C-138-m16-saindo-do-caminho-a-manobra-da-lugar.md](C-138-m16-saindo-do-caminho-a-manobra-da-lugar.md) |
| C-139 | M10, M11, M14-01 | As duas câmeras da não-entrega e a da ocorrência no molde da M10-01, com o guia e a frase… | [C-139-m18-m19-m28-as-duas-cameras-da-nao-entre.md](C-139-m18-m19-m28-as-duas-cameras-da-nao-entre.md) |
| C-140 | Todas | Os estados de sistema que não ganharam quadro ficam pro produto, com a regra escrita | [C-140-todas-os-estados-de-sistema-que-nao-ganh.md](C-140-todas-os-estados-de-sistema-que-nao-ganh.md) |
| C-141 | M09, M10, M11 | A parada é a unidade e o pedido é a escolha | [C-141-m09-m10-m11-a-parada-e-a-unidade-e-o-pedido.md](C-141-m09-m10-m11-a-parada-e-a-unidade-e-o-pedido.md) |
| C-142 | M10 | Um canhoto por pedido | [C-142-m10-um-canhoto-por-pedido.md](C-142-m10-um-canhoto-por-pedido.md) |
| C-143 | M10 | Quem recebeu, com o nome obrigatório e sem documento | [C-143-m10-quem-recebeu-com-nome-obrigatorio.md](C-143-m10-quem-recebeu-com-nome-obrigatorio.md) |
| C-144 | M11 | A parada inteira não entregue, de uma vez | [C-144-m11-a-parada-inteira-nao-entregue.md](C-144-m11-a-parada-inteira-nao-entregue.md) |
| C-145 | M09, M07-02 | O Voltar da parada abre o acompanhamento, com a parada em destaque | [C-145-m09-m07-02-o-voltar-da-parada-no-acompanhamento.md](C-145-m09-m07-02-o-voltar-da-parada-no-acompanhamento.md) |
| C-146 | M07 | A previsão é só de direção | [C-146-m07-a-previsao-so-de-direcao.md](C-146-m07-a-previsao-so-de-direcao.md) |
| C-147 | M07, M16-01 | A faixa da refeição, com o veículo parado | [C-147-m07-m16-01-a-faixa-da-refeicao.md](C-147-m07-m16-01-a-faixa-da-refeicao.md) |
| C-148 | M07, M09 | O Cheguei longe com o seguro em destaque | [C-148-m07-o-cheguei-longe-com-o-seguro-em-destaque.md](C-148-m07-o-cheguei-longe-com-o-seguro-em-destaque.md) |
| C-149 | M07-02 | Registro não se corrige no app | [C-149-m07-02-registro-nao-se-corrige-no-app.md](C-149-m07-02-registro-nao-se-corrige-no-app.md) |
| C-150 | Todas | Sem rede, no lugar de offline | [C-150-todas-sem-rede-no-lugar-de-offline.md](C-150-todas-sem-rede-no-lugar-de-offline.md) |
| C-151 | Todas | A folga de 12 no topo | [C-151-todas-a-folga-de-12-no-topo.md](C-151-todas-a-folga-de-12-no-topo.md) |
| C-152 | Todas com vidro | O espaçamento do vidro numa régua só | [C-152-todas-o-espacamento-do-vidro-numa-regua-so.md](C-152-todas-o-espacamento-do-vidro-numa-regua-so.md) |
| C-153 | Todas com vidro | O material sólido como alternativa ao vidro, com o mesmo desenho | [C-153-todas-o-material-solido-como-alternativa.md](C-153-todas-o-material-solido-como-alternativa.md) |
| C-157 | M07, M07-02 | O botão Paradas no cartão da próxima parada, sem alça | [C-157-m07-o-botao-paradas-no-cartao-sem-alca.md](C-157-m07-o-botao-paradas-no-cartao-sem-alca.md) |
| C-158 | M10, M10-02, M10-13 | A câmera do próximo canhoto mostra o que ficou | [C-158-m10-a-camera-do-proximo-canhoto-mostra-o-que-ficou.md](C-158-m10-a-camera-do-proximo-canhoto-mostra-o-que-ficou.md) |
| C-159 | M01, M01-06, M03-03 | O nome do login no escuro, na cor do ícone | [C-159-m01-o-nome-do-login-no-escuro-na-cor-do-icone.md](C-159-m01-o-nome-do-login-no-escuro-na-cor-do-icone.md) |
| C-200 | Todas | O cheio da marca e o vazio, no claro e no escuro | [C-200-todas-o-cheio-da-marca-e-o-vazio.md](C-200-todas-o-cheio-da-marca-e-o-vazio.md) |
| C-201 | M10-02, M11-12, M11-13, M14-10, M09 | As três conferências com quadro, e a origem da não-entrega numa linha | [C-201-m10-m11-m14-as-tres-conferencias-com-quadro.md](C-201-m10-m11-m14-as-tres-conferencias-com-quadro.md) |
| C-202 | M01, M03-03 | O nome do login no escuro, no branco do texto | [C-202-m01-o-nome-do-login-no-escuro-no-branco-do-texto.md](C-202-m01-o-nome-do-login-no-escuro-no-branco-do-texto.md) |
| C-203 | M10-05 | A tecla OK no nome de quem recebeu | [C-203-m10-a-tecla-ok-no-nome-de-quem-recebeu.md](C-203-m10-a-tecla-ok-no-nome-de-quem-recebeu.md) |
| C-204 | M08, M06-02, M06-03 | Os três números na barra da navegação | [C-204-m08-os-tres-numeros-na-barra-da-navegacao.md](C-204-m08-os-tres-numeros-na-barra-da-navegacao.md) |
| C-205 | M08-08 | O aviso do sem GPS numa linha | [C-205-m08-o-aviso-do-sem-gps-numa-linha.md](C-205-m08-o-aviso-do-sem-gps-numa-linha.md) |
| C-206 | M07, M12 e as telas que mostram o cartão | Os três números no cartão da próxima parada | [C-206-m07-os-tres-numeros-no-cartao-da-proxima-parada.md](C-206-m07-os-tres-numeros-no-cartao-da-proxima-parada.md) |
| C-207 | M05, M15-03 | A linha travada sem transparência | [C-207-m05-m15-a-linha-travada-sem-transparencia.md](C-207-m05-m15-a-linha-travada-sem-transparencia.md) |
| C-208 | M08, M06-02, M06-03, M12-01, M12-06, M14-08 | O nome da rua em 22 na manobra | [C-208-m08-o-nome-da-rua-em-22-na-manobra.md](C-208-m08-o-nome-da-rua-em-22-na-manobra.md) |
| C-209 | M08, M06-02, M06-03 | O Mais ações na navegação | [C-209-m08-o-mais-acoes-na-navegacao.md](C-209-m08-o-mais-acoes-na-navegacao.md) |
| C-210 | M10-05 | O vidro da folha curta | [C-210-m10-o-vidro-da-folha-curta.md](C-210-m10-o-vidro-da-folha-curta.md) |
