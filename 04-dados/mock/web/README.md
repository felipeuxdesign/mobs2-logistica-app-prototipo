# O mock da web

Os arquivos do mock da web que o app lê, **iguais** aos de `mobs2-logistica-web-prototipo/04-dados/mock/`. A web é a dona deles: o app não muda nenhum. Se um valor precisar mudar, muda na web, roda o gate de lá, e o arquivo é copiado de novo pra cá (o `_hashes.json` diz se ficou igual).

| Arquivo | O que o app tira dele |
|---|---|
| `base.json` | a empresa, as pessoas (matrícula e nome), os ativos (código, placa, modelo, ano) e as UOs |
| `rotas.json` | a R-014: os 10 locais, o plano (horários, pausa prevista), o km previsto |
| `programacao.json` | a escala de 17/09: quem e qual veículo, publicada por Thacyo Lima em 16/09 às 18:36; os auxiliares do CD Barreiro e onde estão |
| `viagens.json` | a viagem 2026-09-17/R-014: as paradas, as entregas, a não-entrega do PED-88207, o realizado até 11:20, a pausa |
| `aovivo.json` | o V-014 às 11:20: logado desde 06:31, hodômetro, a próxima parada, o atraso |
| `alertas.json` | a OC-2216: a passagem pela A-01 de 10:16 a 10:22 |
| `areas.json` | a A-01 Hipercentro BH, o lote 1 e a regra (seg a sex, 07:00 às 19:00, tolerância de 5 min) |
| `parametros.json` | os motivos (não-entrega, retorno à UO, ocorrência) com a regra da foto e quem escolhe; a janela do CD Barreiro |
| `registros.json` | os registros de área do dia |
| `documentos.json` | o Boletim da R-014, de onde vem o resumo |
