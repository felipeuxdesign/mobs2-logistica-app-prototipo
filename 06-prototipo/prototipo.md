# Como o protótipo simula o app e o mundo

O protótipo é o app do motorista navegável, dentro de um **palco**: o celular no meio da tela do computador; do lado, os estados e o mundo da tela; atrás do botão do canto, os caminhos, as telas e o Modo escuro. O app roda no aparelho como se fosse o de verdade; o palco faz o papel do mundo (a cerca, a rede, o GPS, o relógio) e guarda os caminhos, as telas e os estados pra consulta. O palco está descrito em `palco.md` e desenhado na folha A09.

As decisões abaixo (PA-01 a PA-41) são do protótipo, não do produto. O que é de mentira está em `08-handoff/o-que-o-prototipo-simula.md`, pro dev não copiar a simulação. A numeração é PA (protótipo do app) pra não cruzar com as P-01 a P-14 do protótipo da web.

## PA-01 · Palco e app são duas coisas

- O **app** é o produto: roda dentro do aparelho de 390 × 844 e não sabe que o palco existe. Ele recebe o mundo como receberia do sistema operacional: a posição, a cerca cruzada, a rede caindo e voltando, a câmera, a hora.
- O **palco** é moldura: escuro sempre, não muda com o tema do app, e a moldura do aparelho também não. Ele manda os eventos do mundo pro app pela mesma porta (`src/mundo/`) que o produto real usaria.
- No celular de verdade (largura menor que 600), o app ocupa a tela inteira e o palco some; ele abre como gaveta de baixo com `?palco=1` no endereço. É assim que se testa com gente no aparelho: só o caminho feliz. A barra de status e o indicador desenhados saem, porque o celular tem os dele (`palco.md`).

## PA-02 · O dia e o relógio

- O dia é **quinta, 17/09/2026**, o mesmo da web. Nada lê o relógio do computador (mesma entrada, mesma saída).
- Cada referência tem a hora dela (`04-dados/mock/app.json`, `relogio`): é a hora do mundo, a que o app usa no que mostra dentro das telas. A barra de status desenhada não mostra essa hora: é fixa, 9:41, a de mock de aparelho (A04; revisão de 20/11/2026, antes ela mostrava a hora do quadro). No caminho feliz, o relógio do protótipo anda com o fluxo: abriu a M07-00, são 11:20; chegou na 9, 11:31.
- Entre duas referências, quando a simulação anda (a navegação, a pausa, a fila), o relógio corre na velocidade da simulação (PA-07). Parou a simulação, o relógio para.

## PA-03 · Os endereços

O protótipo é uma página só; o ponto em que se está mora no endereço, pra o link copiado abrir igual no computador e no celular:

| Parâmetro | Faz |
|---|---|
| `?ref=M07-00` | abre o app montado naquela referência, com o dado do caso, e o palco mostrando a tela dela |
| `?caminho=primeiro-acesso` | começa o cenário na semente dele (PA-04) |
| `?tema=escuro` | liga o escuro no aparelho (PA-11) |
| `?so-app=1` | o aparelho sozinho, sem palco e sem moldura, no tamanho 390 × 844: é o que os testes de fidelidade fotografam |
| `?palco=1` | no celular de verdade, abre a gaveta do palco |

Navegar dentro do app atualiza o `?ref=` sem criar entrada nova no histórico do navegador: o voltar do app é o do app, não o do navegador.

## PA-04 · Os caminhos: o caminho feliz e três cenários

> **Revista em 18/10/2026: um fluxo só.** O painel não tem mais os cenários nem as consultas: tem o caminho e as outras telas, que abrem paradas, só pra ver (PA-05, `palco.md`). A recuperação e o retorno no meio do dia se vivem pelo fluxo, tocando no app; o primeiro acesso fica como estados. O `?caminho=` continua abrindo as sementes abaixo, pros testes.

- **O protótipo abre sempre no caminho feliz**: o dia da R-014, do login (06:30) ao resumo (12:50) e à agenda com a rota concluída (12:51), de onde o Perfil fecha o dia com o Sair (M04-03), com a pausa e a passagem pela A-01, como aconteceu. A rede caindo às 12:05 fica nos estados, fora do caminho feliz (PA-21, revisão de 22/11/2026).
- Os **cenários** são jornadas inteiras com outra lógica, escolhidas de propósito no palco, nunca encontradas tocando num item. No painel do palco, cada cenário é um grupo da lista: tocar numa tela dele começa o cenário ali, com o dado do cenário, e a primeira tela do grupo é a semente:

| Cenário | Semente | Telas |
|---|---|---|
| Primeiro acesso | o login com a senha provisória do gestor | M01, M02, M02-02, M02-06 e a agenda (M04) |
| Esqueci a senha | o Esqueci minha senha do login | M01, M03, M03-01, M03-02 e o login de novo |
| Retorno no meio do dia | às 09:40, depois da parada 6, o Mais ações | M14, M14-06, a navegação até a portaria e a saída de novo pra parada 7 |

- Dentro de qualquer caminho, escolher outro item troca os nomes, nunca o caminho: outro veículo na M05-02 segue o mesmo dia no V-017; outro motivo de não-entrega registra aquele motivo.
- As **ações do Mais ações** (ocorrência, trocar veículo, auxiliar ou motorista) funcionam no caminho feliz: valem na hora, como no produto, e o que vem depois mostra o nome novo. Elas não são cenário porque não mudam o caminho.

## PA-05 · Os estados ficam do lado

- Tocar num estado, na coluna do lado do aparelho, mostra o app parado naquele ponto, montado com o caso (`04-dados/mock/casos.json`). "Voltar ao fluxo" devolve o percurso guardado.
- **O estado é só pra ver; o fluxo é o único lugar que anda.** Parado num estado, o app é uma foto: não responde ao toque nem ao teclado, nada anda sozinho (o toast fica, a contagem do reenviar código para, a conferência da carga não chega) e o mundo não chega. Tocar no app parado faz o palco pedir a volta: o Voltar ao fluxo ganha o anel, e o leitor de tela diz a frase "Um estado é só pra ver. Pra tocar no app, volte ao fluxo."; no celular, a gaveta abre nele. Revisão de 18/10/2026: estado e fluxo se misturavam quando dava pra sair de um estado tocando no app. Revisão de 23/11/2026, pedida pelo diretor com o palco do Configurador do lado: a frase saiu da tela, porque eram as duas linhas dela, embaixo do botão, que faziam o vão entre a cabeça da coluna e os estados; ela continua sendo a descrição do Voltar ao fluxo pro leitor de tela, e o anel diz onde tocar. Revisão de 26/11/2026, pedida pelo diretor: as duas chaves do pé do painel e da gaveta, o Modo escuro e o Material, valem também no estado parado. O Material já valia (PA-38); o Modo escuro não mudava nada, porque a chave chega ao app como evento do mundo, e o mundo não chega no parado. Agora o palco monta o mesmo estado de novo, na aparência escolhida, e guarda a escolha no percurso: ela segue na volta ao fluxo.
- Um estado é a própria tela com o dado do caso, nunca uma tela desenhada à parte.
- Os estados que o mundo produz no caminho feliz também acontecem sozinhos quando o palco manda o evento (o GPS some na M08): é a mesma tela, com o mesmo dado.

## PA-06 · O mundo, pelo palco

> **Revista em 18/10/2026: o grupo virou Avançar.** No palco, só fica o que leva o fluxo adiante nas partes de mapa, enquanto tem pra onde avançar: Cruzar a cerca da UO (M06 depois do Iniciar, M08 na volta, M12 e M14-06) e Chegar na cerca (M08). Rede, GPS, a A-01 e a chegada longe são estados da tela, na coluna, só pra ver (eles repetiam os estados que já estavam lá). No caminho, a rede cai às 12:05 e volta às 12:20 e a A-01 acontece sozinha, como abaixo. As tabelas abaixo ficam como registro do que o app sabe responder.

> **Revista em 22/11/2026: o veículo chega sozinho.** O Avançar saiu das partes de mapa: a perna anda até a cerca, e o player da perna, no pé da coluna, só toca, pausa e troca a velocidade (PA-25). O atalho da cerca ficou só no retorno no meio do dia (M14-06), onde a ida até a UO não tinha animação (PA-23). E a rede não cai mais no caminho: o sem rede fica nos estados (PA-21).
>
> **Revista em 23/11/2026: nenhum atalho de cerca.** O retorno no meio do dia anda no mapa como as outras pernas (PA-36), e o palco não tem mais nenhum evento de cerca. As tabelas abaixo ficam como registro do que o app sabe responder: hoje, cada cerca chega sozinha, na hora da perna.

O que no produto vem do mundo, no protótipo vem do grupo **Mundo**, na coluna do palco. O app nunca mostra esses controles (C-91).

| Evento | O que o app recebe | Onde se vê |
|---|---|---|
| Cruzar a cerca da UO | a saída, com hora e posição | M06-02 para M06-03; na volta, M12-01 |
| Chegar na cerca da parada | a chegada, com hora e posição | M08-03 e a parada (M09); a primeira, M08-15, com o km ocioso fechado |
| Chegar longe da cerca | a chegada pedida pelo Cheguei, a mais de 300 m | M07-01, M09-02 |
| Rede cai, rede volta | sem rede: grava no aparelho; com rede: a fila sobe | M10-12, M17-00, M17-01 e M17-02, M08-09 |
| GPS some, GPS volta | sem posição: a saída e a chegada manuais | M06-04, M08-08, M12-05 |
| Entrar e sair da A-01 | a faixa do alerta, andando; o detalhe parado | M08-07, M08-05, M08-06 |
| Desvio | o veículo sai do previsto (o das 08:55) | nenhuma tela responde na hora (quem vê é a torre); fica no realizado da M07-02 e na linha do tempo da M13-02 |

O caminho feliz manda esses eventos sozinho, na hora do mock; o palco deixa mandar na hora que quiser, pra mostrar ou testar.

**O mundo só onde responde** (A09): cada evento aparece no palco só na tela que tem resposta desenhada pra ele (um estado, um momento ou a próxima tela). Tela sem nenhum não mostra o grupo, e nenhum botão fica ligado sem fazer nada. Com um estado parado, o grupo fica apagado e volta com o fluxo. O mudado vira o desfazer: Rede volta, GPS volta, Sair da A-01.

| Tela | O mundo nesta tela | A resposta desenhada |
|---|---|---|
| M01 · Login | Rede cai | M01-05: o login confere a senha no servidor e pede a rede |
| M06 · Saída da UO | Cruzar a cerca da UO · GPS some | depois do Iniciar o deslocamento (M06-02), a saída registra (M06-03) · sem GPS, a saída manual (M06-04) |
| M07 · Em deslocamento | Chegar longe | o Cheguei a mais de 300 m pede confirmação (M07-01) e a parada abre como exceção (M09-02) |
| M08 · Navegação no mapa | Chegar na cerca · Rede cai · GPS some · Entrar na A-01 | a chegada (M08-03; na 1ª parada, M08-15) · M08-09 · M08-08 · a faixa do alerta (M08-07); na perna da volta, o Chegar na cerca vira Cruzar a cerca da UO, e a resposta é a chegada (M12-01) (PA-19) |
| M10 · Registro de entrega | Rede cai | o registro grava no aparelho e entra na fila (M10-12) |
| M12 · Retorno à UO | Cruzar a cerca da UO · GPS some | a chegada registra (M12-01) · sem GPS, a chegada manual (M12-05) |
| M17 · Fila de sincronização | Rede volta, no Tentar enviar agora (sem Avançar) | a fila sobe (M17-01) e esvazia (M17-02) |
| M14-06 · Retorno à UO no meio do dia | Cruzar a cerca da UO (desde 23/11/2026, sozinha, no fim da perna, PA-36) | a chegada registra e dá pra sair de novo (M14-08) |
| M08-05 · Alerta de área | Sair da A-01 | a saída fecha a infração com a duração (M08-06) |

Nas outras telas o grupo não aparece. O Desvio não aparece em nenhuma. Os estados que dependem da fila (M04-06, M13-06, M04-19) e os de tempo (a janela, a pausa passando da prevista) nascem do caso ou da simulação, não de um evento.

## PA-07 · A navegação anda

> **Revista em 18/10/2026: sem controle de simulação.** O tocar e pausar e as velocidades (1×, 3×, 8×) saíram do palco. O veículo anda sozinho no tempo do mock onde o app espera a cerca (PA-19), e o Avançar leva o fluxo adiante.

> **Revista em 19/10 e em 22/11/2026: o play voltou, sem o Avançar.** O play e a velocidade voltaram ao palco, no ritmo de apresentação (0,5×, 1× e 2×: Devagar, Normal e Rápido, PA-25), só enquanto o veículo anda até uma cerca. Desde 22/11, sem o Avançar: o veículo chega sozinho, e o 2× encurta a espera.

- Na M08 (e no mini mapa da M07 e da M09), o V-014 anda pelo realizado do dia (`05-recursos/mapa/linhas-do-dia.json`), pelas âncoras de tempo: entre duas, por distância e em velocidade constante.
- A velocidade da simulação é do palco: **1×, 3× e 8×**, com tocar e pausar. Ela só aparece onde alguma coisa anda: a navegação (M08), os mini mapas (M07 e M09), a pausa (M16-01) e a fila (M17). A manobra, a distância, a chegada prevista e o velocímetro saem da posição.
- Em cada referência, o que a navegação e o cartão da próxima parada mostram (a manobra, a velocidade, o limite da via, o que falta e a chegada) é o de `04-dados/mock/app.json`, `navegacao`: é o que o quadro mostra. Entre duas referências, sai da posição; o limite da via fica o do quadro mais perto no tempo do dia (os estados de outro caso, o fora da janela, o Recalculando e a via sem limite, M08-10, M08-11 e M08-12, não emprestam o deles).
- **A distância na tela (C-111, 19/10).** O km da geometria só desenha. O que a tela escreve entre duas referências (o que falta e a distância da manobra) é escalado na ida e na volta, e só nelas, pela conta de `05-recursos/mapa/mapa.md` (`disp_km` em `fonte/aday.py`): a ida conta da cerca da UO (0,130 km depois da portaria), com 9,2 km às 06:42, e cada km da linha até a parada 1 vale 9,2 / 1,836; no pátio, 9,2 mais o metro de verdade até a cerca; a volta vale 10,4 / 9,696. Abaixo de 1 km, arredonda pra 10 m; acima, uma casa (`mapa/navegacao.js`, `distanciaNaTela`).
- **A manobra entre dois quadros.** A curva que a geometria acha não cai no mesmo metro da manobra do quadro (a fonte do desenho não tem a conta da manobra, só o resultado). Por isso, na perna em que um quadro do dia já diz a manobra, ela é o que falta agora menos o que vai faltar nela: na ida, a R. Boa Vista fica a 6,0 km do fim (9,2 menos 3,2 às 06:42, 7,6 menos 1,6 às 06:46), e a manobra anda junto com o que falta. Passada essa manobra, a próxima sai da geometria. Conferido contra `navegacao`: 3,2 e 9,2 km (M06-03), 1,6 e 7,6 km (M08-01), 1,7 e 5,5 km (M08-04), 2,4 e 10,1 km (M08-09), 1,8 km e 7 min (M16-00), 750 m e 7 min (M15-02).
- Chegou na cerca da parada, a navegação vira a chegada (M08-03) e o painel abre a parada.

## PA-08 · Tudo funciona, nada se salva

- Dentro da sessão, tudo funciona de verdade: marcar o checklist, escolher o motivo, fotografar, assinar, registrar, pausar, trocar, encerrar. O que foi registrado aparece nas telas seguintes e na fila.
- **Recarregou, volta à semente.** Nada fica guardado no navegador (nem `localStorage`): o tema vai no endereço.
- Trocar de caminho no palco também volta à semente do caminho escolhido.

## PA-09 · A câmera e a assinatura

- A câmera é simulada: o quadro da câmera mostra a cena do mock com o guia de enquadramento e a frase do que enquadrar; tocar no disparo devolve a foto do mock (`05-recursos/fotos/`). São quatro, todas no molde da M10-01 (C-139): o canhoto (M10-01, um por pedido desde 23/11/2026, PA-30, com a cena de cada pedido, PA-39), a situação e a fachada da não-entrega (M11-03 e M11-04, revisto em 19/10: antes a foto vinha direto, sem câmera) e o painel da ocorrência (M14-03). O disparo abre a conferência de cada uma (M10-02, M11-12, M11-13 e M14-10, PA-29).
- **O local é o da parada** (23/11/2026): o letreiro da fachada é a primeira palavra do nome da parada, e o número no portão da situação é o do endereço dela. O desenho é o da parada 3 (HORTIFRUTI e 99); na 9, DROGARIA e 1500.
- Cada miniatura mostra a hora em que a foto foi feita. Nas paradas que os quadros mostram, a foto leva a hora do quadro e o relógio anda até ela (os canhotos às 11:34 e às 11:35 e a assinatura às 11:35 na parada 9; 12:04 e 12:05 na 10; a situação e a fachada da parada 3 às 08:09, a hora da não-entrega do mock); nas outras, a hora do relógio. O mock não tem a hora da foto por parada: ela vem dos quadros (M10-07, M10-10, M10-12, M11-06).
- A assinatura funciona com o dedo ou o mouse e desenha de verdade; qualquer traço vale como assinatura. Limpar apaga. No caminho, a miniatura é o traço que se fez; aberta pelo `?ref=`, é a do mock (`assinatura.svg`), como no quadro.

## PA-10 · O teclado é do sistema

- **O teclado é o do iPhone**, também no código de 6 dígitos: o teclado do app, o das teclas de 56, saiu na rodada de 20/11/2026. Os quadros desenham o teclado do sistema (a peça está na A06) pra mostrar o que sobe com ele: a barra de ação colada nele e o campo em foco à vista (a lei "O teclado nunca cobre a ação").
- **No celular de verdade** a peça não é desenhada: o teclado é o do aparelho, e o app reage à altura que sobra (`visualViewport`): na M01, o ícone vai a 44 com o nome do lado, no topo, e os três campos e o Entrar ficam acima do teclado. O login não tem título à vista (C-113): o nome da tela pro leitor de tela é Entrar.
- **No palco**, com um campo em foco, o protótipo desenha a peça do teclado no pé do aparelho, como nos quadros (o numérico em telefone, hodômetro e código; o alfabético no resto), e a tela se arruma como no quadro (M01-01, M05-04, M05-09, M11-05, M14-02 e M15-06). O teclado físico digita. Tirou o foco, a peça desce e tudo volta.
- **No numérico desenhado, as teclas digitam com o clique** (o código, o hodômetro e o telefone), pra o caminho andar com o mouse; no código, a sugestão do SMS aparece em cima do teclado, e tocar nela preenche os seis. No alfabético, as teclas são cenário: digita-se no teclado físico, e o que a pessoa não sabe já vem preenchido (PA-22).

## PA-11 · O tema

- No produto, o tema é a **Aparência** do Perfil (M04-03, C-133): Automático, o padrão, que segue o tema do celular; Claro ou Escuro, que ficam guardados no aparelho, seja qual for o do celular.
- No protótipo, **o celular do motorista prefere o claro**: o app abre no **Automático**, que segue o celular, então abre no claro, o tema aprovado do desenho (revisão de 26/11/2026, pedida pelo diretor; de 19/10/2026 até ali, o celular preferia o escuro, e o app abria no escuro). Quem abre o Perfil vê o Automático marcado; o Modo escuro do palco vem desligado. Escolher Claro ou Escuro troca o aparelho na hora (A05, Troca de tema) e vai pro endereço (`?tema=claro`, `?tema=escuro`), pra o recarregar não perder a escolha; sem o parâmetro, é o Automático. O tema do celular é do mundo, como a rede e o GPS (`mundo.js`, `temaDoCelular`): `?celular=escuro` faz o Automático cair no escuro. A fidelidade diz o celular no endereço, nos dois temas: o claro abre com `?tema=auto&celular=claro`, o Automático dos quadros claros, e o escuro com `?tema=auto&celular=escuro`, o Automático com o celular no escuro: os quadros escuros mostram o Automático marcado na Aparência (revisão de 21/11/2026; antes, ela abria com `?tema=escuro`, e o Perfil escuro marcava o Escuro).
- A linha **Modo escuro**, no pé do painel do palco, é a mesma chave: desligar escolhe Claro na Aparência; ligar escolhe Escuro (com o celular no escuro, ligar volta ao Automático, que já é o escuro). Ela troca só o aparelho (`data-tema="escuro"`), nunca o palco nem a moldura, e vale também num estado parado (PA-05).
- A M04-04 é escura nos dois temas: o quadro mostra a escolha.

## PA-12 · A vibração

Ao confirmar a foto do canhoto e ao registrar a entrega, o app vibra (`navigator.vibrate`) onde o aparelho deixa. No computador, nada.

## PA-13 · O mapa

- Código próprio sobre as bases em SVG de `05-recursos/mapa/` (cidade e rua, nos dois temas), com a projeção de `mapa.md`. Nada de tiles, Google ou Leaflet: tudo viaja no build.
- As linhas, as paradas, a UO, as cercas e a A-01 saem de `linhas-do-dia.json`; os nomes de via e de bairro vêm da base.
- Arrastar e pinçar movem e aproximam; o localizar e tocar numa parada recentram em 220 ms. Na navegação, o rumo fica pra cima (a base gira).

## PA-14 · A fila

- Sem rede, todo registro entra na fila com a hora do fato, na ordem do registro (C-105). As faixas da fila aparecem nas telas da execução enquanto houver item no aparelho.
- A rede volta, a fila sobe sozinha, um por vez (M17-01). Um item que falha fica, o app tenta de novo sozinho e o "Tentar agora" funciona; o que vem depois espera por ele (M17-03, pelo caso).

## PA-15 · O login e as credenciais

- No caminho feliz, o aparelho já tem o código LOGMINAS-01 gravado e o usuário anderson.ribeiro lembrado, e a senha já vem preenchida (PA-20); **qualquer senha entra** e leva à agenda (M04-00).
- A senha provisória do cenário Primeiro acesso é a do caso (qualquer senha também, mas o cenário já começa nela). O código de 6 dígitos que vale é o do mock (461027); outro dá o erro da M02-10, e três erros travam (M02-11).
- Na troca de motorista (M15-05), a credencial de quem assume é qualquer uma que não seja vazia; o erro da M15-09 é estado, do lado.
- Nada é enviado a lugar nenhum: o protótipo não tem servidor.

## PA-16 · O que a torre vê

O protótipo do app não mostra a web. Onde o app diz que a torre recebeu (o toast da ocorrência, a troca no Log), é texto do app. A ligação de verdade entre os dois está em `01-produto/fluxos.md` e no protótipo da web (`mobs2-logistica-web-prototipo`).

## PA-17 · O endereço abre no fluxo

- O `?ref=` monta o app naquele ponto, com o dado do caso, e o app segue no fluxo dali: o mundo e a simulação ficam ligados onde a tela responde.
- O estado parado (PA-05) é só o que se toca na coluna do palco: o quadrado enche, o mundo apaga e o Voltar ao fluxo devolve o percurso.
- Por quê: o endereço acompanha o app a cada tela (PA-03). Se o link copiado abrisse parado, toda referência aberta pelo endereço ficaria com o mundo apagado, e o caminho não andaria.

## PA-18 · A conferência da carga chega sozinha

- Na chegada na UO (M12-02), quem confere a carga não entregue é a expedição, no sistema. O protótipo não tem a expedição: uns 2 s depois (eram 4 s até a PA-23) de a tela abrir, a conferência chega sozinha, com a hora do mock (12:48) se o relógio ainda não passou dela, e o toast avisa.
- Por quê: sem isso, a M12-02 travaria o caminho feliz esperando alguém que não existe no protótipo; um botão de "conferir" dentro do app seria controle da simulação no app (C-91).

## PA-19 · A simulação anda sozinha no fluxo

- Onde o app espera o mundo, a simulação toca sozinha quando o caminho chega ali, na velocidade escolhida no palco (no computador, o 2× de partida; no celular, o 1×, PA-36): a saída depois do Iniciar o deslocamento (M06-02), o deslocamento (M07), a navegação até a cerca (M08), a volta à UO (M12), o retorno no meio do dia (M14-06) e a pausa (M16-01), que conta sozinha.
- Onde o veículo está parado (a chegada, a parada, o registro, a não-entrega, o pátio, a conferência e o encerramento), ela para. O palco continua mandando: pausar, 1×, 3× e 8×.
- Montado pelo endereço (`?ref=`) ou parado num estado, nada toca sozinho: a referência fica igual ao quadro até alguém tocar. Escolhida uma tela no painel, ela segue no fluxo e toca, se é tela que espera o mundo.
- A cerca dispara quando o relógio chega na hora do mock e o fato ainda não aconteceu, uma vez por cerca: se o motorista demora na parada e o relógio passa da hora da próxima, o veículo chega assim mesmo. Se o relógio pula a passagem inteira pela A-01 (a chegada na 8 às 10:33), a entrada, o alerta e a saída vêm juntos.
- Na M08, a perna da volta não tem parada: no palco, o Chegar na cerca vira Cruzar a cerca da UO, que é a cerca que responde ali.
- No retorno no meio do dia (M14-06), o realizado do dia não passa pela UO às 09:40, e o veículo andaria pro lado errado: desde 23/11/2026, a ida até a UO tem o caminho dela (PA-36), e a chegada é a cerca da portaria, sozinha, no fim da perna. Até a 1.5, a chegada era o Cruzar a cerca da UO do palco.
- Por quê: sem isso, quem testa sem o palco (o celular sem `?palco=1`) ficaria parado na M08 esperando uma cerca que não chega, e o toast da saída nunca sumiria. O 1× é o tempo de verdade, o do celular; quem apresenta, no computador, já começa no 2× (PA-36).

## PA-20 · O caminho feliz abre direto no login, com a senha preenchida

- Abrindo o protótipo (e escolhendo o Login no painel), o app já está no login (M01-00), com o código gravado, o usuário lembrado e a senha preenchida: um toque no Entrar e o dia começa. A abertura do sistema (a logo no centro subindo pro lugar) não roda na entrada; desde a rodada de 19/10 do desenho ela não tem quadro (a M01-05 da numeração de antes saiu): fica escrita na ficha da M01, na A05 e na C-113, e o protótipo não a anima.
- **No fluxo, o login sempre abre com a senha preenchida**: ao recarregar a página (o endereço fica no `?ref=M01-00`), depois do Sair (M04-03), no Voltar ao login e no começo do Esqueci a senha. Na volta da recuperação, ela vem com a senha nova. A senha vazia com o "Falta a senha" é só a foto do quadro: o estado 00 parado na coluna, a M01-04, a M03-03 e o `?so-app=1` da fidelidade. O primeiro acesso segue com a senha provisória (PA-15).
- Por quê (revisão de 18/10/2026): abrir o protótipo tem que ser rápido; a abertura e a senha por digitar seguravam quem chega, sem mostrar nada do produto. Em 19/10, a senha passou a vir preenchida em todo login, também depois de recarregar.

## PA-21 · O caminho feliz passa por três entregas

- O dia da R-014 tem 10 paradas, e numa apresentação isso fica repetitivo. O caminho é o feliz: passa só por três paradas em que a entrega dá certo do começo ao fim, a **1** (o primeiro registro; a chegada na cerca dela é o início das entregas, sem cartão, PA-33), a **2** (a parada de sempre, logo depois: chegar, registrar e seguir) e a **9** (a dos quadros da entrega, com os canhotos às 11:34 e às 11:35 e a assinatura às 11:35).
- Fechada a 2, as da 3 à 8 se registram sozinhas, com as horas e os desfechos do mock (na 3, a PED-88206 entregue às 08:06 e a não-entrega da PED-88207 às 08:09, cliente ausente, com as duas fotos), e o relógio vai pra saída da 8 (10:41). Fechada a 9, a 10 se registra sozinha (depois da janela, como no mock), e a volta abre na saída dela (12:09). A passagem pela A-01, no caminho da 8, fica no dia inteira (entrada 10:16, alerta 10:21, saída 10:22), e o resumo mostra as 10 paradas fechadas, com 17 de 18 entregues, como no mock.
- **A rede não cai no caminho feliz**: a queda do mock (12:05 às 12:20) e a fila no aparelho ficam nos estados (M04-06, M08-09, M10-12, M12-04, M13-06 e a fila, M17).
- O que fica fora do caminho é estado, só pra ver: a não-entrega (M11), o sem rede e a fila, o fora da janela (M09-03), a A-01 andando (M08-07), o alerta (M08-05), as paradas comuns no acompanhamento (M07-02). O app continua funcionando inteiro: na 1, na 2 ou na 9, o Não foi possível entregar abre a não-entrega de verdade, pra quem quiser mostrar ao vivo (com os dois pedidos por fazer, a da parada inteira, M11-09); e um estado aberto pelo endereço anda a partir dele (PA-17). Fechada a 9, a 10 se registra sozinha e a volta abre, sem o aviso do registro: o toast das entregas e das não-entregas aparece rumo à próxima parada do caminho (na 1 e na 2).
- A pausa é livre: Mais ações, Iniciar pausa, quando quiser. Depois da 2, ela cai na refeição do mock (10:42 às 11:20).
- O retorno no meio do dia, saindo de novo pra parada 7, registra a 7 normalmente; fechada a 7, a 8 se registra sozinha, e o caminho segue pra 9.
- Por quê (revisão de 18/10/2026): quem apresenta e quem valida tem que chegar ao fim do dia sem repetir dez vezes o mesmo registro. Revisão de 22/11/2026: o caminho passava também pela 3 (a não-entrega) e pela 10 (a rede caindo); o diretor preferiu o caminho feliz sem os desvios, que ficam como estado parado. Primeiro com duas entregas, a 1 e a 9; na mesma revisão, o diretor achou pouco, e entrou a 2: com uma parada comum logo depois da primeira, quem assiste vê o ciclo da parada se repetir (até 23/11/2026, também que a pergunta do início só vinha na 1; o cartão do início saiu, PA-33). A 2 não é uma das que saíram (a 3 e a 10 eram os desvios); é a única logo depois da 1, e o dia segue com um salto só, da 2 até a pausa.

## PA-22 · No acesso, o que a pessoa não sabe já vem preenchido

- **O telefone do cadastro** (M03, Esqueci minha senha): vem preenchido com o do quadro M03-00, (31) 99734-4408, e o Continuar passa.
- **O código de 6 dígitos** (M02-02 e M03-01): chega sozinho, como o celular preenche o código do SMS. A tela abre, o 461027 entra e confere, e o app segue pra senha nova.
- **A senha nova** (M02-06 e M03-02): vem preenchida com a do caso, Minas#226, que cumpre as cinco regras, nos dois campos; um toque salva. Na recuperação, o login volta já com ela.
- Pelo endereço, cada referência fica como o quadro (o telefone da M03-00, o código vazio da M02-02 e da M03-01, a senha vazia da M02-06). Os erros (telefone que não confere, código errado, senhas diferentes, o acesso travado) seguem como estados, na coluna.
- Por quê (revisão de 18/10/2026): quem valida o fluxo não sabe o telefone, o código nem as regras da senha, e ficaria errando.

## PA-23 · O Avançar diz o que faz, e o caminho não espera à toa

- **O Avançar diz a ação** (desde 22/11/2026, o Avançar sai das partes de mapa: o veículo chega sozinho, e o player da perna só toca, pausa e troca a velocidade; o atalho da cerca, com a ação, ficou só no retorno no meio do dia, M14-06, e saiu também de lá em 23/11/2026, PA-36): no palco, cada linha do Avançar diz o que acontece, com a seta no fim: "Sair pela cerca da UO" (M06, depois do Iniciar o deslocamento), "Chegar na cerca da parada 9" (M08), "Chegar na cerca da UO" (M08 na volta, M12 e M14-06). É a linha discreta da coluna, como os estados. Ele só aparece onde o próprio app não leva adiante: na M07, o Navegar já leva.
- **O toque adianta o toast**: tocar no aviso faz ele sumir na hora, e o que vem depois já vem (a navegação, depois da saída da UO).
- **Esperas mais curtas**: a conferência da carga chega em uns 2 s (PA-18), e o "gravado no aparelho" da M10-12 segue em uns 2 s (o toque no botão adianta).
- **A assinatura se desenha uma vez**: desde 23/11/2026, com o nome de quem recebeu, na folha Quem recebeu (PA-31): na primeira parada do dia, em branco; nas seguintes, no palco do computador, o nome e o traço já vêm, e é só usar. Nada se desenha sozinho.
- **Na M07, a cerca abre a parada**: quando a hora do mock chega na cerca com o app na M07, a parada abre sozinha, como o Cheguei dentro da cerca.
- Por quê (revisão de 18/10/2026): quem cai de paraquedas tem que ver onde o fluxo anda e o que acontece, sem esperar nem repetir à toa.

## PA-24 · O painel com as linhas do caminho e as de fora dele

- **O painel lista as 17 linhas, em duas seções** (revisão de 22/11/2026, pedida pelo diretor, com o palco do Configurador como modelo): **O caminho** (M01, M04 a M11, M16, M12 e M13, na ordem do dia, PA-40) e **Fora do caminho** (M02, M03, M14, M15 e M17, na ordem da numeração); a coluna traz os quadros da linha em que o app está, numa seção por tela, em ordem de número (`palco.md`). Tocar numa linha de fora do caminho abre a primeira tela dela, no fluxo: o primeiro acesso no cenário dele (`?caminho=primeiro-acesso`), a recuperação no do esqueci a senha. De 20/11 a 22/11/2026 o painel listou só as 12 do caminho, e as outras se alcançavam só tocando no próprio app:
  - a recuperação (M03, M03-01 e M03-02): o Esqueci minha senha do login;
  - o acompanhamento (M07-02): o Paradas da M07 e da navegação;
  - o Mais ações (M14) e as ações dele: a ocorrência (M14-01), as trocas (M15, M15-03 e M15-05) e o retorno no meio do dia (M14-06);
  - a fila (M17): a faixa da fila, que agora aparece também na volta à UO (M12), enquanto tem registro no aparelho.
- **O primeiro acesso é a linha M02**: ele começa na M01, com a senha provisória, e não se alcança pelo caminho de quem já tem senha; no painel, fica em Fora do caminho. De 20/11 a 22/11/2026 ele morava como um grupo de estados na coluna do login. O `?caminho=primeiro-acesso` segue andando ele inteiro, pros testes.
- **A fila sem rede**: desde 22/11/2026, a rede não cai no caminho feliz (PA-21), e a fila fica nos estados. Aberta pelo endereço (`?ref=M12-04`, `?ref=M17-00`), ela anda: a faixa "Sem rede · 2 registros no aparelho" leva à fila (M17; até 23/11/2026, "Offline", C-150), e lá o **Tentar enviar agora** faz a rede voltar: o relógio vai pras 12:20 do mock (nunca pra trás; passado disso, ela volta na hora), a rede volta e a fila sobe, um por vez (M17-01, M17-02). A fila não tem Avançar: o próprio app leva adiante, como o Navegar da M07 (revisão de 19/10/2026).
- Fechada a última parada, o relógio vai pro fim das entregas (a saída da 10, 12:09), como a volta à UO diz.
- Por quê (revisão de 18/10/2026): um palco mais limpo e liso, sem atalho pro que o fluxo já alcança, e a sincronização à vista no caminho. Revisão de 22/11/2026: o painel só com o caminho pulava códigos (M01, depois M04) e escondia cinco linhas; com as duas seções, tudo fica a um toque, e o caminho segue separado do resto.

## PA-25 · O ritmo de apresentação, com o play

- Nas partes de mapa em que o veículo vai pra uma cerca, cada perna anda sozinha no ritmo escolhido, que conta pela distância: **Normal**, o padrão, anda uns 0,26 km do mock por segundo de tela, então uma perna entre paradas (uns 2 km) leva uns 7 s, e a volta ao CD Barreiro (9,7 km) chega no teto de 18 s; **Devagar** anda a metade (uns 14 s entre paradas, teto de 36); **Rápido**, o dobro do Normal (uns 3,5 s entre paradas, teto de 9; até 22/11/2026, uns 0,6 km por segundo e teto de 8). A saída do pátio (uns 130 m) tem o tempo dela: 3 s no Normal, 6 no Devagar, 1,5 no Rápido. Antes, toda perna levava os mesmos 7 s, e a volta, cinco vezes mais longa, corria cinco vezes mais (visto na revisão de 19/10/2026). O tempo do mock acelera na medida da perna (a saída da UO depois do Iniciar, a navegação até cada parada, a volta à UO pela navegação), e o veículo chega sozinho. O relógio, a distância e a chegada prevista acompanham; os números seguem os do mock.
- **O play da perna** fica no player da perna, no pé da coluna do palco, que só aparece enquanto o veículo anda até uma cerca (desde 22/11/2026; antes, embaixo do Avançar): pra onde ele vai e a hora em que chega, a linha do tempo da perna, o tocar e pausar, que também anda na barra de espaço, e a velocidade num botão só (0,5×, 1×, 2×: Devagar, Normal, Rápido). Sem pular: o veículo chega sozinho na cerca, e o 2× encurta a espera. Pausar segura o veículo onde está, pra quem apresenta explicar; continuar retoma no ritmo escolhido; trocar o ritmo com a perna andando vale do ponto em que ela está. Aberto pelo endereço (`?ref=`) ou parado num estado, nada toca sozinho: o play espera o toque.
- Na cerca, o app para e espera o toque: o "Chegou" com o Abrir a parada, a chegada na UO. Nada avança sozinho dali.
- Onde o app espera um toque, a simulação não anda: no deslocamento (M07), até o Navegar; no retorno à UO (M12), até o Navegar até a UO, pra dar tempo de ver a fila. Na pausa, o cronômetro corre no tempo de verdade. Com a folha do Mais ações aberta por cima da navegação, a perna espera a folha fechar (PA-41).
- Nas curvas, o mapa gira suave, acompanhando o rumo aos poucos (uns 0,3 s), em vez de saltar de um quadro pro outro. O rumo olha uns 60 m adiante, mas nunca passa do fim da perna: perto da cerca, ele segue o último trecho dela, e o mapa não gira na chegada com o veículo parado.
- O Avançar da coluna, o atalho que levava direto até a cerca sem esperar a perna, saiu em 22/11/2026: o veículo chega sozinho, e o 2× encurta a espera. O último, no retorno no meio do dia (M14-06), saiu em 23/11/2026 (PA-36).
- **A espera do mock fica de fora**: o realizado tem o almoço do motorista no caminho da 8 pra 9 (das 10:42 às 11:19), com o veículo parado. Quem não fez a pausa no app via o veículo parado uns 5 s no começo da perna até a 9; agora, quando a perna começa e o veículo do mock vai ficar parado 5 min ou mais logo adiante, o relógio pula a espera. Quem fez a pausa não vê diferença: o relógio já passou dela.
- No celular sem o palco, a perna anda sozinha no Normal; com `?palco=1`, a gaveta tem o mesmo player da perna, com o play e a velocidade.
- Por quê (revisão de 18/10/2026): o ritmo de apresentação. no tempo de verdade, a perna até a 1ª parada levava 23 minutos e parecia parada, e no celular, sem o palco, o caminho travava. A rodada do desenho de 18/10 tirou a animação (a A09 diz "sem simulação nem animação"); a revisão de 19/10/2026 trouxe de volta: com as pernas já sem tranco, a animação fica, e o play volta, discreto, pra quem apresenta pausar e escolher o ritmo. O desvio da A09 está no `CHANGELOG.md`.

## PA-26 · O que é do sistema fica de fora

- A tela de início com o ícone (M01-06) e os dois avisos na tela bloqueada (M08-13, o alerta de área; M08-14, o fora da janela) são cenário do iPhone: do app, só o ícone, o nome e o texto do aviso (A11). O protótipo não monta os três: não entram na coluna do palco, no `?ref=` nem nas conferências (`fora_do_prototipo` em `02-telas/quadros.json`; no código, `src/app/estado/foraDoPrototipo.js`).
- O que é do sistema e aparece nos quadros do app, o protótipo desenha no palco e deixa pro aparelho no celular de verdade: a barra de status, com a hora fixa de 9:41 (PA-02), o indicador de início e o teclado (PA-10).
- Por quê (20/11/2026): o desenho passou a mostrar o app fora do app (A11), e o protótipo simula o app, não o iOS.

## PA-27 · O teclado desenhado, campo a campo

- Com um campo em foco, o palco desenha o teclado do iPhone que o campo pede (PA-10), com a barra de ação colada nele: o numérico no código, no telefone e no hodômetro; o alfabético no resto, com a tecla de retorno do campo (seguinte, ir, buscar, retorno) e, na senha, sem o emoji e o microfone, como os quadros desenham (M01-01, M02-07, M03-00, M05-04, M05-09, M11-01, M11-05, M14-02 e M15-06). Na foto (o estado parado e o `?so-app=1`), o campo em foco é o do quadro, desenhado com o anel e o cursor; no fluxo, é o foco de verdade, e o teclado desce quando ele sai.
- **No código de 6 dígitos** (M02-02 e M03-01) o teclado fica sempre: a tela é o teclado. A sugestão do SMS aparece em cima dele enquanto nenhum dígito foi digitado e o reenvio ainda conta (o SMS chegou); com o reenvio liberado, o SMS não chegou e a sugestão não aparece (M02-05). Tocar nela confere os seis. No fluxo, o código segue chegando sozinho (PA-22).
- **O corpo sobe com o teclado** o quanto o quadro mostra, pra o campo em foco ficar acima dele: 34 no telefone da M03-00, 90 no hodômetro da M05-04, 174 na justificativa da M05-09, 100 na observação da M11-05, 58 no relato da M14-02 e 56 na senha da M15-06, no estado e no fluxo.
- **A barra colada no teclado** ganha o fio de cima quando o corpo passa por baixo dela, como a barra de ação (M02-07, M14-02 e M15-06); encostar no pé já conta, porque o corpo tem a folga de baixo e rola por trás dele (a M06-04 desenha assim).
- **O anel sem o teclado** é só o anel: a M02-08 e a M03-02 desenham a repetição da senha com o anel, sem o cursor e sem o teclado.
- **No celular de verdade**, o código tem um campo de verdade, invisível por cima das seis casas, com o teclado numérico do aparelho e o preenchimento do código do SMS (`one-time-code`); e, com o teclado do aparelho aberto, o app fica na altura que sobra acima dele (`visualViewport`), com a barra de ação colada.
- Por quê (21/11/2026): o teclado do app saiu (PA-10), e o protótipo tinha que mostrar no palco o mesmo que os quadros sem atrapalhar o celular de verdade.

## PA-28 · A coleta pelo embarcado fica nos estados

- O caso `coleta-pelo-embarcado` é só estado, como as agendas: a rota com o selo (M04-20), a parada 4 fechada pelo embarcado na folha cheia do acompanhamento (M07-07, com o mapa e a folha da M07-04) e a parada 9 fechada às 11:34 (M09-04, com o mini mapa da M09-01). O caminho feliz segue com a coleta pelo app.
- A ponte lê o caso, que é texto, uma vez: o selo, os 3 min de permanência e as horas das paradas (`src/app/dados/mock.js`, `EMBARCADO`).
- Na M09-04, o Ver o registro abre a parada no acompanhamento, com a linha dela aberta (como a M07-05); o Registrar mesmo assim abre a entrega (M10) com os pedidos que o embarcado fechou, e o registro com o canhoto e a assinatura troca a origem pra app.
- A origem embaixo do pedido registrado (regra 10 da M09): "app · com canhoto e assinatura" e "embarcado · sem evidência", como os quadros. Na não-entrega pelo app, que nenhum quadro mostra, "app · com situação e fachada", que cabe numa linha (195 de 270), ou "app · sem foto" no motivo que não pede foto (C-201; até 25/11/2026, "app · com fotos da situação e da fachada", com 273, que quebrava).
- Por quê (21/11/2026): o desenho trouxe o caso em três estados, e o caminho do dia é o da coleta pelo app.

## PA-29 · A foto passa pela conferência nas três câmeras

- Depois do disparo, a foto fica parada pra conferir, com o Tirar outra e o Usar a foto (M10-02); a miniatura abre a foto inteira, com a hora em que foi tirada e o Tirar outra, e a foto nova troca a anterior (M10-08). A regra 4 da M10 vale pras três câmeras: o canhoto, a situação e a fachada da não-entrega (M11) e o painel da ocorrência (M14).
- A pinça e o toque duplo aproximam a foto, na conferência e na foto aberta, nas três câmeras (de 1 a 4 vezes; o toque duplo leva a 2 vezes, no ponto tocado, e outro volta; aproximada, um dedo arrasta). No computador, o duplo clique é o toque duplo, e a pinça do trackpad (ou a roda com o Ctrl) aproxima.
- As três têm quadro (C-201): a do canhoto (M10-02), a da situação e a da fachada (M11-12 e M11-13) e a da ocorrência (M14-10), cada uma com o `?ref=` dela. O título diz de quem é a foto (Canhoto 1 de 2 · PED-88228, Foto da situação · PED-88207, Foto da fachada · PED-88207, Foto da ocorrência · R-014; na parada inteira, com mais de um pedido marcado, o título conta os pedidos: Foto da situação · 2 pedidos); a pergunta diz o que ela tem que mostrar ("A assinatura e a data aparecem?", "O que impediu a entrega aparece?", "A frente do local e o nome aparecem?" e "O problema no veículo aparece?"), com o mesmo apoio ("Se ficou tremida ou cortada, tire outra"); e o topo da foto, de 0 a 160, leva o véu da câmera, pra o título e a pergunta lerem em qualquer foto. Até 25/11/2026, a M11 e a M14 não tinham quadro, e a pergunta começava com "Dá pra ver".
- Por quê (21/11/2026): a regra vale pras três câmeras. A pinça e o toque duplo, em 24/11/2026 (C-158): conferir a assinatura e a data pede chegar perto, e o toque duplo é o caminho de um dedo só. As três com quadro, em 25/11/2026 (C-201): a regra valia pras três, e só a do canhoto tinha desenho.

## PA-30 · A câmera do canhoto emenda, pedido a pedido

- Um canhoto por pedido (C-142): cada pedido marcado tem a vaga dele, e o Fotografar o canhoto abre a câmera do pedido ("Canhoto 1 de 2", "Enquadre o canhoto do PED-88228"). No fluxo, cada Fotografar e cada Usar a foto é um toque, como antes; a diferença é que, depois do Usar a foto, a câmera reabre sozinha no próximo pedido sem canhoto, mostrando o que ficou: a miniatura do guardado no canto do disparo e a linha Canhoto do PED-88228 guardado, até o disparo (M10-13, C-158); a foto encolhe até a miniatura em 220 ms, e com o reduzir movimento a troca é direta. Depois do último, a folha Quem recebeu abre sozinha (M10-04). Fechar a câmera no meio volta pro registro, com os canhotos já tirados.
- A hora de cada canhoto: na parada 9, o do PED-88228 às 11:34, com 1,2 MB, e o do PED-88229 às 11:35, com 1,1 MB, como o comprovante do mock; nas outras, a hora do relógio.
- Por quê (23/11/2026): na porta, o motorista fotografa os canhotos um atrás do outro; voltar pro formulário entre um e outro é um toque à toa. A miniatura e a linha, em 24/11/2026 (C-158): a câmera do segundo abria igual à primeira, e o motorista achava que a foto não tinha ficado.

## PA-31 · O nome e a assinatura prontos no palco, da 2ª parada em diante

- No palco do computador, da 2ª parada com entrega registrada pelo app em diante, a folha Quem recebeu abre com o nome de quem recebe (o `recebedor` da parada, no mock) e o traço do quadro: é só usar a assinatura. Na 1ª parada, a pessoa escreve o nome e assina. No celular sem o palco, sempre em branco: é onde se testa com gente. Nada se escreve nem se desenha sozinho depois que a folha abre.
- Por quê (23/11/2026): é o que a PA-23 fazia com o traço, agora com o nome: quem apresenta mostra o gesto uma vez, e o caminho não pede de novo.

## PA-32 · O teclado do nome

- Com o Nome de quem recebeu em foco, o palco desenha o alfabético do iPhone, com o OK, no azul do iPhone (C-203), e a folha sobe com ele (M10-05). As teclas são cenário (PA-27): digita-se no teclado físico, e o Enter fecha o teclado. No celular de verdade, é o teclado do aparelho.
- Por quê (23/11/2026): a M10-05 desenha o teclado no nome, e a regra do teclado desenhado é a da PA-27.

## PA-33 · O caminho feliz sem o cartão do início

- O caminho continua nas paradas 1, 2 e 9 (PA-21), sem o cartão Início das entregas: na cerca da 1, a navegação mostra a chegada com o km ocioso fechado (M08-15), e o Abrir a parada 1 abre a parada, como em todas. O início das entregas é a hora da cerca, 07:05 no caminho, e aparece na linha do tempo (M13-03); o Registrar a chegada assim mesmo, fora da cerca, também abre as entregas, com a hora do toque.
- O Voltar da parada abre o acompanhamento com a parada em destaque (M07-10, C-145); um toque na linha dela volta pra parada. Nunca abre as Atividades do dia direto.
- Por quê (23/11/2026): o desenho tirou o cartão e o Agora não (C-99), e a parada é a mesma o dia inteiro.

## PA-34 · A refeição prevista no cartão, e o veículo parado

- A etiqueta Refeição 10:45 a 11:15 entra no cartão da próxima parada quando a pausa prevista do mock começa antes da chegada e a refeição ainda não foi feita (M07-08). A hora da chegada já conta com ela, e os minutos do cartão são os da previsão menos a refeição: às 10:41, 50 min menos 30, 20 min.
- **Parado é o que o mundo diz**: o veículo do mock não anda no minuto seguinte (menos de 3 m). Parado, de 10 min antes da pausa prevista até o fim da janela dela (10:35 a 11:15), a etiqueta vira a faixa da refeição, com o Iniciar pausa, que abre a pausa já em Refeição, correndo (M16-01). No dia do mock, o veículo para às 10:42 pro almoço: é a faixa da M07-09, às 10:44. Andando, a faixa não aparece; feita a refeição, nem o chip nem a faixa.
- Com a refeição no cartão, a etiqueta do atraso não entra: a hora da chegada já explica a espera, como os quadros desenham.
- Por quê (23/11/2026): C-146 e C-147; o protótipo não tem GPS, então parado é o veículo do mock.

## PA-35 · O salto do dia é dito

- Quando o protótipo pula o relógio sozinho, o palco avisa no alto da coluna, por cima e fora da rolagem dela, sem empurrar nada (desde a segunda revisão do diretor de 23/11/2026; na primeira, embaixo da dica do fluxo, no bloco de altura fixa que saiu; antes, no pé da coluna, em cima do player), por 8 s ou até um clique: "O dia andou até 10:41. As paradas 3 a 8 foram registradas com o mock." O texto sai do dado: a hora e o que aconteceu no pulo. Os pulos que o protótipo faz: as paradas que se registram sozinhas (PA-21: a 3 à 8 depois da 2, a 10 depois da 9, a 8 depois da 7 no retorno no meio do dia), a rede que volta às 12:20 no Tentar enviar agora da fila (PA-24: "A rede voltou, como no mock."), a refeição do dia que fecha às 11:20 no Retomar ("A refeição durou 38 min, como no mock.") e a espera do mock que a perna pula (PA-25: "O veículo do mock ficou parado das 10:42 às 11:19.").
- Um pulo é a hora andar 10 min ou mais de uma vez: a hora do fato de um registro (poucos minutos, PA-02) não conta. Uma montagem nova (o endereço, o painel, o Voltar ao fluxo) é o ponto de partida, sem aviso.
- O app não sabe do palco (PA-01): o palco olha a hora e a rede do mundo e o dia que o app conta, e as paradas "registradas com o mock" são as que fecharam sem registro do app nem do embarcado. No celular com palco, o aviso fica no alto da tela, com a gaveta fechada (em cima do app) ou aberta (em cima do véu, sem mexer na lista); no celular sem palco, não aparece.
- Por quê (23/11/2026): fechada a parada 2, o relógio ia pra 10:41 e as paradas 3 a 8 apareciam registradas, sem ninguém dizer por quê (`palco.md`).

## PA-36 · O ritmo, e nenhuma perna depende do palco

- **O palco do computador abre no 2×** (o Rápido do player); o celular, com ou sem palco, no 1×, mais perto do real pro teste. Trocar no player vale como antes (PA-25). No caminho feliz, no 2×, nenhuma espera passa de 10 s: a perna mais longa, da 1 pra 2, leva uns 9 s.
- **O retorno no meio do dia anda no mapa**, como as outras pernas, e o atalho "Chegar na cerca da UO" saiu: o palco não tem mais nenhum atalho de cerca. Como o realizado do dia não passa pela UO no meio da manhã, a perna tem o caminho dela: do ponto em que o veículo está até a perna da volta do realizado (a da parada 10 pra UO), pelo ponto mais perto dela, e por ela até a portaria, com a rota à frente desenhada. A hora da chegada é a do quadro: saindo às 09:40, chega às 10:12 (a M14-08, "Reabastecimento · desde 10:12"); de outra hora, o caminho dela na mesma velocidade. Enquanto o veículo vai pra UO, a cerca da próxima parada espera a saída de novo.
- Saindo de novo depois das 10:02 (a chegada da 7 no mock), a 7 chega assim que a perna anda: o relógio já passou da hora dela, e o veículo chega assim mesmo (PA-19).
- Por quê (23/11/2026): a rodada do palco pediu o 2× de partida no computador e nenhuma perna dependendo de botão do palco (`palco.md`).

## PA-37 · Recomeçar o dia

- Tocar em M01 Login no painel (ou escolher M01 na tela da gaveta) recomeça o dia: volta ao login (M01-00) com o mock do começo, sem recarregar a página, como o caminho feliz abre (PA-20). O tema, o material, o tema do celular e o ritmo ficam como estão.
- Revista em 23/11/2026, a pedido do diretor: o botão Recomeçar o dia, no pé do painel e da gaveta (com a confirmação fora do login), saiu no mesmo dia em que entrou, porque a M01 do painel já faz o mesmo.
- Por quê (23/11/2026): depois do resumo, só recarregar a página devolvia o dia (`palco.md`).

## PA-38 · O material é do palco e do endereço, nunca do app

- O vidro é o padrão; o sólido (A12, A13, C-153) é a alternativa com o mesmo desenho, e o palco é onde se compara os dois. Quem decide, nesta ordem: o `?material=solido` ou `?material=vidro` do endereço (a chave **Material** do palco escreve aí); sem ele, a preferência do sistema, com o sólido quando o navegador conta que a pessoa pediu menos transparência (`prefers-reduced-transparency: reduce`); e, fora isso, o vidro.
- O material vai no aparelho (`data-material`, no mesmo elemento do `data-tema`) e vale na tela inteira, na hora, no fluxo ou num estado parado, sem recarregar e sem animar. O tema e o material são chaves separadas. Nada guardado no navegador: recarregar o mesmo endereço dá o mesmo material.
- Dentro do app não existe a chave: o material é do aparelho, não do motorista. No produto, quem escolhe é o aparelho (`08-handoff/stack.md`).
- O CSS é `src/app/ds/solido.css`, carregado logo depois do `vidro.css`: os mesmos seletores, com o aparelho marcado, e a peça `solido` do `05-recursos/quadros/app.css` como regra. A única exceção nova é o fio do botão sobre a câmera (`--x-camera-fio`, em `estilo/excecoes.css`).
- Conferido: no sólido, as 161 referências nos dois temas contra o HTML do quadro com a classe `sd` (318 iguais e os 4 desvios nomeados do vidro); trocar o material não moveu nenhuma das 37.150 caixas medidas; nenhuma peça com desfoque nem fundo translúcido; e o caminho feliz inteiro anda no sólido (`testes/material.mjs` e os roteiros).
- Por quê (23/11/2026): o palco é onde se compara os dois materiais, ao vivo (`palco.md`, e a seção O sólido de `03-design-system/notas-de-construcao.md`).

## PA-39 · A foto de cada canhoto

- O mock tem duas fotos de canhoto, de fornecedores diferentes, noutro papel (24/11/2026, C-158): o `canhoto.svg`, o formulário branco, e o `canhoto-2.svg`, a via amarela com o carimbo azul da drogaria, em cima da caixa entregue; cada uma com a cena da câmera dela (`camera-canhoto.svg` e `camera-canhoto-2.svg`).
- Quem escolhe é a ordem do pedido na parada: o 1º pedido usa a primeira, o 2º a segunda, o 3º volta à primeira, e assim por diante. Na parada 9, o PED-88228 e o PED-88229; na 10, o PED-88231, com a primeira. A foto de um pedido não muda se outro pedido da parada for desmarcado.
- A mesma foto vale em todo lugar: a cena na câmera, na conferência, na foto aberta e na miniatura da câmera do próximo; o desenho de 96 × 72 nas miniaturas do formulário e do comprovante.
- No produto, cada canhoto é a foto que o motorista tirou. A simulação só garante que dois canhotos da mesma parada não pareçam o mesmo (`08-handoff/o-que-o-prototipo-simula.md`).
- Por quê (24/11/2026): com a mesma foto nos dois, girada pro outro lado, o segundo canhoto parecia o primeiro de novo, na câmera e no comprovante.

## PA-40 · O caminho do painel segue o dia

- No painel e na gaveta, O caminho lista as linhas na ordem em que o dia acontece, não na do número: M01 Login, M04 Atividades do dia, M05 Pré-rota, M06 Saída da UO, M07 Em deslocamento, M08 Em deslocamento · a navegação, M09 Na parada, M10 Na parada · a entrega, M11 Na parada · a não-entrega, **M16 Pausa**, M12 Retorno à UO e M13 Encerramento. Fora do caminho continua na ordem da numeração (`palco.md`).
- Por quê (25/11/2026): a pausa acontece no meio das entregas, antes da volta; no fim, depois do Encerramento, ela parecia vir depois do dia fechado. O caminho segue o dia, não o número, como a M02 e a M03, que já ficam fora.

## PA-41 · O fim de uma ação volta pra rota, e a folha segura a perna

- O Mais ações abre também da navegação (C-209): da M08, em qualquer perna, e da navegação da saída (M06-02 e M06-03). A ação que começa ali segue como nas outras telas, e a navegação fecha: no fim, o app volta pra tela da rota, e o Navegar retoma.
- A tela da rota é a da etapa: a M07 nas entregas, a M12 na volta à UO e a M06 antes de a saída registrar (`telaDaRota`, em `src/app/estado/fluxo.js`, e o `app.praRota`). É pra ela que voltam a ocorrência, as três trocas e o Retomar da pausa. O toast da ação aparece na M07, como nos quadros (M14-05, M15-02, M15-04, M15-07 e M16-03); na M12 e na M06 não há quadro com o toast, e a ação fica na fila e na linha do tempo.
- A pausa abre por cima da tela da rota. Quando ela não está na pilha (a 1ª perna, que vem da saída direto pra navegação), fica a agenda embaixo: o Voltar da pausa leva pra ela, e o Continuar a rota reabre a pausa.
- Com a folha aberta por cima da perna que anda, a perna espera, e continua de onde estava quando a folha fecha. No produto a navegação não para (regra 10 da M08); aqui o tempo da perna é acelerado (PA-25), e a folha pede leitura: sem a espera, o veículo chegava na cerca atrás dela. Por cima das outras telas, a folha não muda nada.
- Na saída (M06-03), se a folha abre com o toast da saída na tela, a troca pra navegação da 1ª perna espera a folha fechar e descer.
- Três defeitos de antes saíram junto. Na volta à UO (M12), pausar e retomar, registrar ocorrência ou fazer uma troca levava pra M07 sem próxima parada, e o app quebrava. A pausa aberta da parada (M09) deixava a pilha só com a tela da pausa, e o Voltar não tinha pra onde ir. E, na troca de tela, o estado local de uma tela mudando no meio da troca cancelava o fim dela: a folha que saía ficava por cima, sem aparecer, segurando o toque.
- Conferido: o roteiro `mais-acoes-na-navegacao`, de 31 passos (a folha abre e fecha; com ela aberta, o veículo não chega; a pausa aberta dali fecha na M07 e, na volta, na M12).
- Por quê (26/11/2026): o botão novo abre a folha em telas que não têm a M07 embaixo, e a porta única (regra 1 da M14) volta pra rota em qualquer etapa.
