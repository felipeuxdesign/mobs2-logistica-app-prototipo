# O palco

O palco é a moldura de apresentação do protótipo no computador, igual à do Configurador: o aparelho no meio, um iPhone 14 no tamanho real; do lado, os estados desta tela e o mundo dela; o resto atrás do botão do canto. Ele é **moldura, não produto**: sempre escuro, nos tokens do escuro do app, e não muda com o tema do aparelho, nem a moldura do aparelho (o celular de verdade não muda de cor quando o motorista liga o escuro). O app abre no claro, no Automático, como se o celular do motorista preferisse o claro, o tema aprovado do desenho (PA-11, revisão de 26/11/2026; as fotos da A09 e da A10 são de antes e mostram o app no escuro): a moldura do iPhone e o aro de metal separam o aparelho do palco.

O desenho está em duas folhas: a A09 (`../03-design-system/folhas/png/A09-palco.png`), com o palco inteiro em 1440 × 1024 (P1 a P4), e a A10 (`../03-design-system/folhas/png/A10-palco-no-celular.png`), com a gaveta do celular (P5 a P7) e as regras. Desde 25/11/2026, as composições das duas são fotos do protótipo, que é a fonte do palco: a coluna sem número, em grupos e com o recuo da família, o player da perna, o painel com as 17 linhas e a Pausa no lugar do dia, o Material e a aba na borda direita. Mudou o palco, muda este documento no mesmo ciclo, e a folha é refeita das fotos. Em 26/11/2026, as fotos P1, P2, P3, P5, P6 e P7 foram refeitas com o protótipo do dia: a navegação com os três números, a rua em 22 e o Mais ações (C-204, C-208 e C-209), a coluna da M10 com a câmera do segundo canhoto e a data do pé. A P3 passou a ser o estado parado de verdade, tocado na coluna, com o Voltar ao fluxo no lugar da dica, como a legenda dela diz; antes, era a referência aberta pelo endereço.

## Um lugar pra cada coisa

O que se olha o tempo todo fica do lado do aparelho: os estados desta tela, o aviso do salto do dia e, com o veículo andando, o player da perna. O que se escolhe de vez em quando fica atrás do botão do canto: as linhas, as do caminho e as de fora dele, o Modo escuro e o Material. O resto do palco fica vazio, no fundo liso do escuro do app: nada compete com o app.

## O aparelho

- O app roda num quadro de **390 × 844**, o do iPhone 12, 13 e 14, com a barra de status de 44 e o indicador de início de 34 dentro dele (C-85).
- No meio do palco, em 100%: um **iPhone 14 sem o entalhe** (A09, P1), pra nada do aparelho cobrir a tela. A tela de 390 × 844 com canto de 47,33; a borda preta de 15 (canto de 62,33); o aro de 6 em degradê de metal (canto de 68,33 por fora); 432 × 886 por fora. Os quatro botões têm 4 de largura e raio 2 e saem 3 do aro: à esquerda a ação (topo em 160, 30 de altura) e os dois de volume (228 e 300, 56 cada), à direita o lateral (236, 92). As cores e as sombras do aparelho são exceções nomeadas (`06-prototipo/app/src/estilo/excecoes.css`). Em tela mais baixa, ele encolhe por inteiro (a escala conta os 886); nunca corta. Antes era a moldura lisa de 8 do Configurador.
- Fora da moldura não tem nada do app: nenhum botão do app vaza pro palco, e nenhum controle do palco entra no aparelho (C-91).
- O canto redondo fica só na tela do aparelho. Um segundo corte com canto redondo em volta dela (o palco com `overflow: hidden` e raio) faz o desfoque do vidro do app vazar nos cantos de baixo da tela, no Chrome: o palco tem canto reto.

## O botão do canto e o painel

- **O botão do canto**: 44 × 44, a 16 do canto de cima, à esquerda. É a única coisa do palco fora da coluna. Abre o painel.
- **O painel** abre da esquerda, por cima, com 300: o aparelho não se mexe (A09, P2). O Configurador tem 280; aqui, a linha mais comprida (M08 Em deslocamento · a navegação, 218 em negrito, com a linha marcada) encostava na borda, e com 300 ela fica a 22 dela, a folga da esquerda (revisão do diretor de 23/11/2026; a letra não muda). Fecha no x, no Esc, no botão do canto ou clicando fora, e só aí: **tocar dentro dele não fecha ele**, e dá pra trocar de linha uma atrás da outra com ele aberto (revisão do diretor de 23/11/2026; até ali, escolher uma linha fechava o painel). A cabeça (o nome e o x) e o pé ficam; a lista rola entre eles.
- **Uma lista só, com as 17 linhas**, em linhas de 34 com o código da linha, em duas seções (revisão de 22/11/2026, pedida pelo diretor, como o palco do Configurador):
  1. **O caminho**: as linhas do caminho feliz, na ordem do dia, não na do número: M01 Login, M04 Atividades do dia, M05 Pré-rota, M06 Saída da UO, M07 Em deslocamento, M08 Em deslocamento · a navegação, M09 Na parada, M10 Na parada · a entrega, M11 Na parada · a não-entrega, M16 Pausa, M12 Retorno à UO e M13 Encerramento. A Pausa acontece no meio das entregas (10:42), antes da volta: no fim, depois do Encerramento, ela parecia vir depois do dia fechado (PA-40; até 25/11/2026 ela ficava no fim, pelo código);
  2. **Fora do caminho**: as outras cinco, na ordem da numeração: M02 Login · o primeiro acesso, M03 Login · recuperar a senha, M14 Mais ações, M15 Mais ações · as trocas e M17 Fila de sincronização. Elas também se vivem pelo fluxo, tocando no app (o Esqueci minha senha, o Mais ações e as ações dele, a faixa da fila); no painel, ficam a um toque, e a lista não pula códigos.
- **Tocar numa linha** leva o app pra ela, no primeiro ponto em que o caminho passa por ela, e o fluxo segue dali; o painel fica aberto. **Tocar em M01 Login recomeça o dia**: o login com o mock do começo, sem recarregar a página e sem confirmação, com o tema, o material e o ritmo como estão (PA-37). A linha aberta na coluna fica marcada, com o filete de 2: a linha que junta mais de uma tela fica marcada em qualquer uma delas (a M05, do preview à equipe; a M04, da agenda ao Perfil). A lista rola; a cabeça e o pé ficam.
- **A história do painel** (PA-24): antes ele teve os cenários e depois as "outras telas"; os dois saíram na revisão de 18/10/2026. Na rodada de 20/11/2026 a lista passou das telas pras linhas e mostrava só as 12 do caminho, com o primeiro acesso como estados na coluna do login; desde 22/11/2026 ela lista as 17, e o primeiro acesso é a própria linha M02.
- **No pé**, debaixo de um traço, em linhas de 26 com alvo de 44 (revisão de 23/11/2026):
  1. **Modo escuro**: uma lua pequena e o interruptor.
  2. **Material**: as camadas e a escolha **Vidro · Sólido**, duas opções na altura da linha (PA-38).
  3. "Atualizado em DD/MM/AAAA", em 12 e no cinza apagado.

  Duas coisas saíram do pé a pedido do diretor, no mesmo dia em que entraram (23/11/2026): o **Recomeçar o dia**, que vinha antes do Modo escuro, porque tocar em M01 Login faz o mesmo; e a **linha dos atalhos**, que ficava entre o Material e a data: os atalhos valem, sem estar escritos no palco.

## A coluna do lado

Como a do palco do Configurador, que é a referência (revisão de 23/11/2026, pedida pelo diretor): a 32 do aparelho, com 300 de largura, **com a altura do aparelho (886) e o conteúdo no meio dela**. Com mais quadros do que cabem, ela começa no topo e rola inteira, com o fio fino; com os vãos de hoje, as 17 linhas cabem, e a maior, a M04 (20 quadros em quatro grupos), fica a 16 do topo e do pé. É uma região com nome, "Estados e o veículo no mapa". De cima pra baixo:

1. **A cabeça**: "Estados desta tela", o título da linha em que o app está ("M08 · Em deslocamento · a navegação") e, 14 abaixo, **um lugar fixo de 34**, como o do Configurador: no fluxo, a dica "no fluxo · toque num estado pra ver"; num estado parado, o Voltar ao fluxo. Tocar num estado ou voltar ao fluxo não mexe na lista.
2. **A lista**, 14 abaixo do lugar da dica, com os quadros da linha, em linhas de 32. O nome do grupo fica 10 abaixo do último quadro do grupo de cima e 2 acima do primeiro do dele, sem vão a mais entre os grupos, como no Configurador. Quando a coluna rola, o estado aberto (ou, no fluxo, o quadro da tela à vista) fica à vista, e o primeiro de um grupo leva o nome do grupo junto.
3. **O lugar do player**, embaixo da lista, só nas telas em que o veículo anda no mapa (a saída do pátio, a navegação e o retorno no meio do dia): nelas ele existe sempre (123: o traço de 41 e o player de 82), e o player entra e sai sem mexer na coluna; nas outras, nem o lugar.

Medido no navegador, a 1440 × 1000: o centro do conteúdo da coluna cai no centro do aparelho, ao pixel, nas 17 linhas, a M04 também; tocar num estado e voltar ao fluxo não move a lista em nenhuma delas; e a M08 com o player (a M08-00) e sem ele (a M08-03) fica igual. Até esta revisão, a coluna ficou ancorada no topo do aparelho, com a lista rolando por dentro (do pacote de 23/11/2026); antes disso, até a 1.5, ela já era centrada.

- **Estados desta tela**: a lista traz os quadros da linha (as telas, os momentos e os estados), **na ordem que faz sentido pra quem apresenta, sem número na frente**, como a do Configurador. Até seis quadros, a lista corrida; com mais, grupos pelo que o motorista está fazendo, com o nome do grupo em cima. Dentro do grupo, a história: o caminho, na ordem do dia, com as esperas onde elas acontecem, e depois os desvios. O que nasce de outro quadro vem logo depois dele, **recuado embaixo dele**, com o quadrado alinhado ao nome de cima e sem linhas ligando (a família). Os grupos e a ordem de cada linha:
  - **M01**, **M03**, **M06**, **M09**, **M16** e **M17**: a lista corrida, do caminho aos desvios (na M09, a parada, a uma de duas registrada, e depois o fora da cerca, o fora da janela e a fechada pelo embarcado);
  - **M02**: O telefone · O código (com as três tentativas recuadas embaixo do código errado) · A senha nova;
  - **M04**: A rota do dia (o carregando, a não iniciada, a em andamento e a concluída) · A escala (sem rota, três rotas, cinco rotas, com o fim da lista recuado, a coleta pelo embarcado, a reprogramada, a cancelada e a viagem já assumida) · Os avisos (a agenda que não carrega, sem a localização, sem rede) · O Perfil;
  - **M05**: A rota · O veículo (com a justificativa recuada embaixo do hodômetro fora da conta) · A equipe;
  - **M07**: Em deslocamento (a refeição prevista, com o parado perto da hora recuado embaixo dela, às 10:41 e 10:44; o rumo à parada 9, depois da pausa; o cheguei longe; a próxima que passa da janela) · Acompanhamento (a lista no meio, recolhida e aberta, a parada tocada, a parada depois do Voltar e a fechada pelo embarcado);
  - **M08**: Navegação no mapa (a perna da 1ª parada, com o ocioso e a chegada nela; a da 9, com o acima do limite e a chegada na cerca; a volta; e os desvios: a via sem limite, o recalculando, o fora da janela, sem GPS e sem rede) · Alerta de área (a faixa andando, dentro da A-01 e a saída);
  - **M10**: O comprovante (com a câmera do segundo canhoto logo depois da foto pra conferir, e a foto aberta recuada embaixo do pronto pra registrar) · O registro · Parcial, nenhuma e sem rede;
  - **M11**: Um pedido (a câmera de cada foto com a foto pra conferir logo depois dela: a situação e depois a fachada) · A parada inteira;
  - **M12**: A volta · A chegada na UO · **M13**: Encerrar a rota · O resumo;
  - **M14**: O menu · A ocorrência (a câmera do painel com a foto pra conferir logo depois dela) · O retorno à UO · **M15**: Trocar o veículo · Trocar o auxiliar · Trocar o motorista.

  O nome é o `desc` do índice (`02-telas/quadros.json`), sem a hora na frente; quatro nomes compridos ganham rótulo curto, só no palco: M01-01 "teclado na senha", M01-06 "antes de abrir: o ícone na tela de início", M08-13 "alerta de área com o app fechado" e M08-14 "fora da janela com o app fechado" (as três últimas não entram no protótipo, PA-26, mas o rótulo fica pronto). O código do quadro fica no nome acessível e na dica do item. Nome comprido quebra em duas linhas dentro da linha dele. O código está em `06-prototipo/app/src/palco/ordemDosEstados.js`, que confere, ao abrir, que cada quadro montado está uma vez na linha dele e que só a linha de mais de seis tem grupos. Até esta revisão, a coluna seguia a ordem dos números, com o número na frente (revisão de 22/11/2026): a história embaralhava os números; sem eles, ela lê como o dia.
- **Tocar num estado** para o app nele, montado com o caso: o quadrado enche, a linha fica em negrito e o endereço ganha o `?ref=`. **Voltar ao fluxo** entra no lugar da dica e devolve o percurso guardado (PA-05). A frase "Um estado é só pra ver. Pra tocar no app, volte ao fluxo." é do leitor de tela: é a descrição do botão, e ele a diz a cada pedido. Parado, o app é uma foto: tocar nele acende o anel do botão (no celular, abre a gaveta), e o app não muda. Quatro quadros não entram na coluna: a M01-06, a M08-13 e a M08-14 são cenário do sistema (a tela de início e a tela bloqueada, PA-26), e a M04-13, a agenda com o filtro, segue fora do protótipo (o desvio está no `CHANGELOG.md`).
- **O aviso do salto do dia** (PA-35): quando o protótipo pula o relógio sozinho, o palco diz, no alto da coluna (a 8 do topo do aparelho, na largura dela), por cima e fora da rolagem, por 8 s ou até um clique: "O dia andou até 10:41. As paradas 3 a 8 foram registradas com o mock." O texto sai do dado: a hora e o que aconteceu (as paradas que o mock registrou, a rede que voltou às 12:20, a refeição que fechou às 11:20, a espera do mock que a perna pulou). Ele aparece e some sem mexer em nada. Pro leitor de tela, `aria-live="polite"`.
- **O player da perna**, embaixo da lista, só com o veículo andando no mapa: a saída do pátio (M06, depois do Iniciar o deslocamento), a navegação até a parada, a volta à UO (M08) e o retorno no meio do dia (M14-06, desde 23/11/2026). É como um player de vídeo (revisão de 22/11/2026, pedida pelo diretor, a partir do player do palco do Fretamento): em cima, pra onde o veículo vai ("Rumo à parada 9", "Saindo pela cerca da UO", "Rumo à UO") e, do lado, a hora em que chega ("chega 11:31"); embaixo, a linha do tempo da perna, que enche no primary até a cerca e acaba nela; e os botões: o **play** (36, no primary) toca e pausa o veículo, e a barra de espaço também, fora dos campos e do app; uma dica curta ("o espaço pausa", "pausado · o espaço continua"); e a **velocidade** num botão só, à direita ("0,5×", "1×", "2×": Devagar, Normal e Rápido, PA-25). No computador, o palco abre no **2×**; no celular, no 1× (PA-36). Sem pular e **sem atalho de cerca**: o veículo chega sozinho na cerca, o que no produto vem do GPS (PA-06), e o 2× encurta a espera. O último atalho, o Chegar na cerca da UO do retorno no meio do dia, saiu em 23/11/2026: a ida até a UO anda no mapa como as outras pernas (PA-36). Na cerca, a perna acaba e o player sai: o app para e espera o toque. Rede, GPS, a A-01 e a chegada longe não estão aqui: são estados da tela, na lista, só pra ver; no caminho, a A-01 acontece sozinha, na hora do mock, e a rede não cai: o sem rede fica nos estados (PA-21).
- **Com um estado parado**, o player sai, e o lugar dele fica: o estado é uma foto, nada anda, e ele volta com o fluxo (A09). Fora disso, nenhum botão do palco fica ligado sem fazer nada.

O palco do Configurador é a referência da coluna (revisão de 23/11/2026, pedida pelo diretor): a coluna no meio do aparelho, a ordem da história, os grupos pelo que a pessoa está fazendo, o recuo da família, o lugar fixo da dica e do Voltar ao fluxo e os vãos (14, 34 e 14 da cabeça à lista; o nome do grupo com 10 em cima e 2 embaixo), sem número e sem ponto. Do palco do Fretamento vem o player da perna.

## O interruptor do Modo escuro

- Troca **só o aparelho** de tema (`data-tema="escuro"`), nunca o palco nem a moldura.
- O palco é sempre escuro: lá o interruptor segue os tokens do escuro.
- A escolha vai no endereço (`?tema=escuro`), não no navegador (PA-08).
- O tema e o material são chaves separadas: trocar um não mexe no outro.
- Vale também num estado parado, como o material: o palco monta o mesmo estado de novo, na aparência escolhida, e a escolha segue na volta ao fluxo (PA-05).
- Serve pra quem apresenta mostrar o escuro e pra conferir toda tela nova no segundo tema. É a mesma chave da Aparência do Perfil (M04-03): desligar aqui escolhe Claro lá; ligar escolhe Escuro (com o celular no escuro, o `?celular=escuro`, ligar volta ao Automático, que já é o escuro); escolher lá liga ou desliga aqui (PA-11).

## A chave do Material

- O vidro é o padrão; o sólido é a alternativa desenhada, com o mesmo desenho (A12, A13, C-153). O palco é onde se compara os dois, ao vivo.
- **Trocar vale na hora**, no aparelho inteiro, na tela que estiver aberta, no fluxo ou num estado parado: sem recarregar, sem mexer no fluxo, sem animar a troca. Só o material muda (`data-material` no aparelho, PA-38).
- **O endereço leva a escolha**: `?material=solido` ou `?material=vidro`, ao lado do `?ref=` e do `?tema=`, e continua nele quando o endereço acompanha a tela. Um link com `?material=solido` abre no sólido, também no celular sem palco: é assim que se testa o sólido com gente. Sem `material` no endereço, vale o do sistema: o vidro, ou o sólido quando o navegador conta que a pessoa pediu menos transparência. Nada guardado no navegador.
- **Dentro do app não existe a chave**: o material é do aparelho, não do motorista. Nada no Perfil, nada na Aparência.

## No celular de verdade

- Abaixo de 600 de largura, o app ocupa a tela inteira e o palco some (PA-01). É assim que se testa com gente no aparelho: o caminho feliz, sem palco.
- Com `?palco=1`, fica uma aba de 6 × 44 **na borda direita**, no meio da altura (o toque pega 24 × 64). Tocar nela, ou puxar da borda pra dentro, abre a gaveta de baixo, por cima do app, com véu. Até a 1.5 ela ficava na borda esquerda, que no Safari do iPhone é o gesto do voltar do navegador: aberto de um link, puxar a aba voltava pra página de antes. Na direita, o gesto do Safari é o do avançar, que só existe depois de voltar. Conferido no WebKit com o iPhone 14 emulado (tocar e puxar da borda direita abrem a gaveta); no Safari de um iPhone de verdade, pendente.
- A gaveta tem os mesmos grupos do palco, na mesma ordem (A10): a tela (uma escolha só, com a lista do painel: as linhas do caminho e as de fora dele; escolher M01 recomeça o dia), os estados desta tela (na mesma ordem, com o lugar fixo da dica e os 14 até a lista) e o player da perna, e no pé o Modo escuro e o Material. Linhas de 44 e 48, pro dedo. Sem abrir a gaveta, a perna anda sozinha no Normal. O aviso do salto fica no alto da tela, a 12 da borda, com a gaveta fechada (em cima do app) ou aberta (em cima do véu, fora da lista, que não se mexe), até sumir sozinho ou num toque.
- Ela rola por dentro: a cabeça fica; a lista rola e se apaga na borda. Fecha no x, puxando pra baixo ou tocando no véu.
- A barra de status e o indicador de início desenhados saem: o celular tem os dele. O app usa as margens seguras do sistema (`env(safe-area-inset-top)` e `env(safe-area-inset-bottom)`) no lugar dos 44 e dos 34, e a hora do mock continua dentro das telas, onde ela já aparece. No palco, a barra de status desenhada mostra 9:41, fixa (A04, PA-02).

## Teclado e leitor de tela

Tudo no palco tem nome acessível e anda no Tab, com o foco à vista (o anel de 2 em primary com o halo de 4). Os atalhos (desde 23/11/2026; nenhum texto do palco lista eles):

- **Esc** volta ao fluxo, com um estado aberto, e fecha o painel, quando aberto;
- **↑ e ↓** andam nos estados da tela, a partir do aberto ou do quadro do fluxo; **Enter** abre o que está em foco;
- **espaço** toca e pausa a perna.

Nenhum dispara com o foco num campo, do app ou do palco, nem com a tecla que o app já usou: com o foco na alça da lista das paradas (M07-02), as setas sobem e descem a lista, e o Enter e o espaço passam pra altura seguinte (C-157).

## O que não fazer

- Esconder estado atrás de uma escolha ("escolha o veículo V-017 pra ver o erro"): o estado vem da coluna do palco, nunca do item tocado.
- Deixar um evento ligado numa tela que não responde a ele: o botão que não faz nada ensina que o palco não funciona.
- Colar foto de tela no palco: ela desatualiza. O palco mostra o app rodando.
- Pôr controle do mundo dentro do app (C-91): velocidade, desvio e evento de cerca são do palco.
- Pôr atalho de cerca no palco: desde 23/11/2026, toda perna anda até a cerca e chega sozinha.
- Deixar este documento divergir do palco construído: mudou o palco, muda aqui no mesmo ciclo, e o que ficou diferente da A09 vai pro `CHANGELOG.md`, com o porquê.
