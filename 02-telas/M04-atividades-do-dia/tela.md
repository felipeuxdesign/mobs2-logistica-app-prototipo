# M04 · Atividades do dia

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Atividades do dia (M04-00) e Perfil (M04-03).

## Atividades do dia · M04

A casa do app. Um cartão por rota do dia, com o status, o progresso por entregas, a equipe e quem publicou a escala. O botão muda com o status: Iniciar a pré-rota, Continuar a rota ou Ver o resumo, e fica na barra de baixo, como em toda tela (C-134). Com mais de uma rota, uma por vez, na ordem do dia: a próxima inteira e as outras curtas, e o botão diz qual (Iniciar a pré-rota da R-017 na M04-10, da R-041 na M04-11). O filtro por situação só aparece com 4 rotas ou mais em mais de uma situação (M04-13); a busca, com 8 ou mais. Os estados do mundo moram aqui também: a rota reprogramada pela torre, com o que mudou (M04-14); a cancelada, sem a ação e sem o motivo (M04-15); o celular sem a localização, com a barra nos ajustes (M04-16); e a agenda que não carrega (M04-17).

Fluxo: Atividades e pré-rota · Quadros: 16 · No protótipo: caminho feliz

### Elemento-assinatura

O cartão da R-014 com o progresso por entregas; embaixo, a ação do status.

### Casca

Saudação grande no topo e o avatar, que abre o Perfil (M04-03); sem voltar. A ação da rota no dock. Sem rede, a faixa da fila embaixo do cabeçalho.

### Semente

Com que dado a tela abre no protótipo:

programacao.json 17/09: R-014 06:00 a 12:40, 142,0 km, 10 paradas, 18 entregas, V-014 e 30112, publicada por Thacyo Lima em 16/09 às 18:36.

## Perfil · M04-03

Quem está no aparelho, a jornada do dia, a aparência e o Sair, numa folha que sobe do avatar da agenda. A spec não tem essa tela: o wireframe do PM deixou o recado no avatar ("Perfil, jornada e sair ficam neste menu") e o desenho fez, com as peças que o app já tem. Entra na fileira de Atividades com o número 34, sem renumerar, como a 32 e a 33 entraram nas Ações. Com a rota em andamento ou registro no aparelho, o Sair trava e diz por quê.

Fluxo: Atividades e pré-rota · Quadros: 5 · No protótipo: caminho feliz, no fim do dia (o Sair)

### Elemento-assinatura

A jornada como mostrador (5h42 de 8h, sem a pausa) e a aparência em três escolhas, com o Automático seguindo o celular.

### Casca

Folha de escolha sobre a agenda, com véu: alça, título com o x, a pessoa, a jornada, a aparência e o Sair embaixo. O tema muda na hora, com a folha aberta.

### Semente

Com que dado a tela abre no protótipo:

base.json: 20418 - Anderson Ribeiro, motorista, CNH D, Log Minas Transportes, CD Barreiro; login às 06:31 (aovivo.json); pausa de 10:42 a 11:20 (viagens.json); jornada máxima de 8h na linha VUC 3/4 · 2022 · urbana (parametros.json); sessão de 30 dias (T04 · Identidade e acesso).

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M04-00 | Atividades do dia | tela | 06:32, a R-014 não iniciada | [png](quadros/claro/png/00-tela-atividades-do-dia-06-32-a-r-014-nao-iniciada.png) · [html](quadros/claro/html/00-tela-atividades-do-dia-06-32-a-r-014-nao-iniciada.html) | [png](quadros/escuro/png/00-tela-atividades-do-dia-06-32-a-r-014-nao-iniciada.png) · [html](quadros/escuro/html/00-tela-atividades-do-dia-06-32-a-r-014-nao-iniciada.html) |
| M04-01 | Atividades do dia | momento | 11:21, em andamento | [png](quadros/claro/png/01-momento-11-21-em-andamento.png) · [html](quadros/claro/html/01-momento-11-21-em-andamento.html) | [png](quadros/escuro/png/01-momento-11-21-em-andamento.png) · [html](quadros/escuro/html/01-momento-11-21-em-andamento.html) |
| M04-02 | Atividades do dia | momento | 12:51, concluída | [png](quadros/claro/png/02-momento-12-51-concluida.png) · [html](quadros/claro/html/02-momento-12-51-concluida.html) | [png](quadros/escuro/png/02-momento-12-51-concluida.png) · [html](quadros/escuro/html/02-momento-12-51-concluida.html) |
| M04-03 | Perfil | tela | 12:51, a rota concluída | [png](quadros/claro/png/03-tela-perfil-12-51-a-rota-concluida.png) · [html](quadros/claro/html/03-tela-perfil-12-51-a-rota-concluida.html) | [png](quadros/escuro/png/03-tela-perfil-12-51-a-rota-concluida.png) · [html](quadros/escuro/html/03-tela-perfil-12-51-a-rota-concluida.html) |
| M04-04 | Perfil | momento | Escuro escolhido | [png](quadros/claro/png/04-momento-escuro-escolhido.png) · [html](quadros/claro/html/04-momento-escuro-escolhido.html) | [png](quadros/escuro/png/04-momento-escuro-escolhido.png) · [html](quadros/escuro/html/04-momento-escuro-escolhido.html) |
| M04-05 | Perfil | momento | sair, confirmar | [png](quadros/claro/png/05-momento-sair-confirmar.png) · [html](quadros/claro/html/05-momento-sair-confirmar.html) | [png](quadros/escuro/png/05-momento-sair-confirmar.png) · [html](quadros/escuro/html/05-momento-sair-confirmar.html) |
| M04-06 | Atividades do dia | estado | sem rede, 2 na fila | [png](quadros/claro/png/06-estado-sem-rede-2-na-fila.png) · [html](quadros/claro/html/06-estado-sem-rede-2-na-fila.html) | [png](quadros/escuro/png/06-estado-sem-rede-2-na-fila.png) · [html](quadros/escuro/html/06-estado-sem-rede-2-na-fila.html) |
| M04-07 | Atividades do dia | estado | sem rota hoje | [png](quadros/claro/png/07-estado-sem-rota-hoje.png) · [html](quadros/claro/html/07-estado-sem-rota-hoje.html) | [png](quadros/escuro/png/07-estado-sem-rota-hoje.png) · [html](quadros/escuro/html/07-estado-sem-rota-hoje.html) |
| M04-08 | Atividades do dia | estado | carregando | [png](quadros/claro/png/08-estado-carregando.png) · [html](quadros/claro/html/08-estado-carregando.html) | [png](quadros/escuro/png/08-estado-carregando.png) · [html](quadros/escuro/html/08-estado-carregando.html) |
| M04-09 | Atividades do dia | estado | viagem já assumida | [png](quadros/claro/png/09-estado-viagem-ja-assumida.png) · [html](quadros/claro/html/09-estado-viagem-ja-assumida.html) | [png](quadros/escuro/png/09-estado-viagem-ja-assumida.png) · [html](quadros/escuro/html/09-estado-viagem-ja-assumida.html) |
| M04-10 | Atividades do dia | estado | três rotas no dia | [png](quadros/claro/png/10-estado-tres-rotas-no-dia.png) · [html](quadros/claro/html/10-estado-tres-rotas-no-dia.html) | [png](quadros/escuro/png/10-estado-tres-rotas-no-dia.png) · [html](quadros/escuro/html/10-estado-tres-rotas-no-dia.html) |
| M04-11 | Atividades do dia | estado | cinco rotas, nenhuma iniciada | [png](quadros/claro/png/11-estado-cinco-rotas-nenhuma-iniciada.png) · [html](quadros/claro/html/11-estado-cinco-rotas-nenhuma-iniciada.html) | [png](quadros/escuro/png/11-estado-cinco-rotas-nenhuma-iniciada.png) · [html](quadros/escuro/html/11-estado-cinco-rotas-nenhuma-iniciada.html) |
| M04-12 | Atividades do dia | estado | cinco rotas, o fim da lista | [png](quadros/claro/png/12-estado-cinco-rotas-o-fim-da-lista.png) · [html](quadros/claro/html/12-estado-cinco-rotas-o-fim-da-lista.html) | [png](quadros/escuro/png/12-estado-cinco-rotas-o-fim-da-lista.png) · [html](quadros/escuro/html/12-estado-cinco-rotas-o-fim-da-lista.html) |
| M04-13 | Atividades do dia | estado | cinco rotas, com o filtro | [png](quadros/claro/png/13-estado-cinco-rotas-com-o-filtro.png) · [html](quadros/claro/html/13-estado-cinco-rotas-com-o-filtro.html) | [png](quadros/escuro/png/13-estado-cinco-rotas-com-o-filtro.png) · [html](quadros/escuro/html/13-estado-cinco-rotas-com-o-filtro.html) |
| M04-14 | Atividades do dia | estado | reprogramada | [png](quadros/claro/png/14-estado-reprogramada.png) · [html](quadros/claro/html/14-estado-reprogramada.html) | [png](quadros/escuro/png/14-estado-reprogramada.png) · [html](quadros/escuro/html/14-estado-reprogramada.html) |
| M04-15 | Atividades do dia | estado | rota cancelada | [png](quadros/claro/png/15-estado-rota-cancelada.png) · [html](quadros/claro/html/15-estado-rota-cancelada.html) | [png](quadros/escuro/png/15-estado-rota-cancelada.png) · [html](quadros/escuro/html/15-estado-rota-cancelada.html) |
| M04-16 | Atividades do dia | estado | sem a localização | [png](quadros/claro/png/16-estado-sem-a-localizacao.png) · [html](quadros/claro/html/16-estado-sem-a-localizacao.html) | [png](quadros/escuro/png/16-estado-sem-a-localizacao.png) · [html](quadros/escuro/html/16-estado-sem-a-localizacao.html) |
| M04-17 | Atividades do dia | estado | a agenda não carrega | [png](quadros/claro/png/17-estado-a-agenda-nao-carrega.png) · [html](quadros/claro/html/17-estado-a-agenda-nao-carrega.html) | [png](quadros/escuro/png/17-estado-a-agenda-nao-carrega.png) · [html](quadros/escuro/html/17-estado-a-agenda-nao-carrega.html) |
| M04-18 | Perfil | estado | rota em andamento | [png](quadros/claro/png/18-estado-rota-em-andamento.png) · [html](quadros/claro/html/18-estado-rota-em-andamento.html) | [png](quadros/escuro/png/18-estado-rota-em-andamento.png) · [html](quadros/escuro/html/18-estado-rota-em-andamento.html) |
| M04-19 | Perfil | estado | registros no aparelho | [png](quadros/claro/png/19-estado-registros-no-aparelho.png) · [html](quadros/claro/html/19-estado-registros-no-aparelho.html) | [png](quadros/escuro/png/19-estado-registros-no-aparelho.png) · [html](quadros/escuro/html/19-estado-registros-no-aparelho.html) |
| M04-20 | Atividades do dia | estado | rota com coleta pelo embarcado | [png](quadros/claro/png/20-estado-rota-com-coleta-pelo-embarcado.png) · [html](quadros/claro/html/20-estado-rota-com-coleta-pelo-embarcado.html) | [png](quadros/escuro/png/20-estado-rota-com-coleta-pelo-embarcado.png) · [html](quadros/escuro/html/20-estado-rota-com-coleta-pelo-embarcado.html) |

A M04-04 é escura nos dois temas: escolher Escuro troca o tema na hora, e o quadro mostra o resultado. Com Claro escolhido, o app fica claro mesmo com o celular no escuro; no Automático, segue o celular.

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
