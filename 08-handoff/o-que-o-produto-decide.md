# O que o produto decide

Pra quem decide o produto: o que o desenho pôs ou decidiu e o produto ainda precisa confirmar, e o que vale até decidir. Nada disso muda o desenho das telas; muda o cadastro, a regra ou o texto de uma linha. O que o desenho ainda vai desenhar está em `02-telas/pendencias-do-desenho.md`.

## Os valores que pedem um lugar no cadastro

| O que | Onde está hoje | Até decidir |
|---|---|---|
| **Os tipos de pausa** (refeição, descanso, abastecimento, M16) e **os motivos da troca de veículo** (pane mecânica, acidente, determinação do gestor, outro, M15) | vêm do wireframe do PM e não estão em Parâmetros (`04-dados/divergencias.md`) | valem as listas do desenho; a sugestão é virarem grupos de motivo em Parâmetros → Motivos, como os outros (regra 7 da spec) |
| **O raio das cercas e a distância do Cheguei longe** (130 m na UO, 45 m na parada, 300 m, C-100) | a cerca da UO mora no Configurador do M2; a da parada e os 300 m não têm lugar | valem os números do desenho; a sugestão é pôr os dois em Parâmetros, por operação |
| **O limite da via** (40 e 60, M08) | posto no desenho; depende do serviço de limite (spec) | vale a placa do desenho, e a via sem limite conhecido mostra o velocímetro sem a placa (M08-12); falta confirmar o serviço |
| **As três tentativas do código** (M02-11, C-116) | a sessão de 30 dias vem da web (T04 · Identidade e acesso); as tentativas vêm do desenho | valem as três; a sugestão é pôr as tentativas na mesma aba da sessão |

## As decisões que mexem em regra

O desenho decidiu pela usabilidade e, na dúvida, pela opção mais segura, que é a regra do projeto. Estas dez mexem em regra, então o produto precisa saber delas. Até decidir, vale o que o desenho decidiu; o porquê de cada uma está em `07-decisoes/`.

| # | O que vale até decidir | Se o produto decidir diferente |
|---|---|---|
| C-116 | o terceiro código errado trava, e o gestor destrava | sai a M02-11 e o "Restam 2 tentativas" da M02-10 |
| C-117 | a escolha e a troca de veículo só com o modelo da rota | a troca por outro modelo pede a regra do custo pela linha do novo ativo (D-18) e outro quadro na M15 |
| C-118 | o auxiliar que está em outra viagem aparece travado | ele volta a ser escolhível, e o conflito aparece na torre |
| C-122 | a entrega não tem observação | volta o campo opcional na M10, e a web ganha onde mostrar |
| C-123 | o motivo que pede foto pede a situação e a fachada | a fachada vira opcional e o botão da M11-02 só pede a situação |
| C-126 | a carga conferida pela expedição trava o encerramento | a carga volta a ser aviso, e a M13-05 passa a contar só as paradas e o veículo na UO |
| C-127 | o relato da ocorrência é obrigatório | o botão da M14-01 libera com o tipo e a foto |
| C-133 | o Sair trava com a rota em andamento e com registro no aparelho; a jornada do Perfil conta do login, sem a pausa, contra a jornada máxima da linha do veículo em Parâmetros | o Sair libera com aviso e a M04-18 e a M04-19 viram aviso; a jornada muda a conta e a linha embaixo do número |
| C-136 | o fora da janela é alerta no app e na torre, sem justificativa no app: a faixa vermelha navegando (M08-10), o tempo vermelho na pausa (M16-05) e o cartão na chegada (M12-06); justificar fica com a torre | o app ganha a justificativa (o cartão do wireframe, com Registrar ocorrência) na M16-05 e na M12-06, e a torre recebe o texto junto do alerta |
| C-140 | os estados de sistema sem quadro ficam com a regra escrita: localização só durante o uso, economia de energia, câmera sem permissão, armazenamento cheio, notificações desligadas, versão mínima e sessão vencida | o que o produto quiser ver ganha quadro no molde da M04-16: o aviso que diz o que falta e a ação na barra |

## O que a spec deixou em aberto

| O que | Até decidir |
|---|---|
| **O formato de pessoa e ativo no app**: a spec deixou "aplicar se a regra valer no app" (o pendente de 02/10) | vale o formato aplicado pelo desenho (C-84); se a regra não valer no app, muda só a função de formato (`04-dados/formatos.md`) |
| **As matrículas e o modelo**: as matrículas do protótipo são fictícias, e o modelo é o tipo do ativo (VUC 3/4, Van, Toco, Truck), os dois em aberto na spec | valem os do mock; trocar pelo cadastro real quando ele vier, e a tela não muda |

## Os avisos do sistema

Na A11, marcada em âmbar desde 20/11/2026: que outros avisos o app manda? Rota reprogramada, rota cancelada e registro que não subiu ainda não têm decisão. Até decidir, só os dois alertas viram aviso do sistema (o de área e o de fora da janela), e o aviso some da central quando o alerta fecha.
