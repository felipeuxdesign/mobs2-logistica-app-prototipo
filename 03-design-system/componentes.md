# Componentes

O catálogo das peças do app, folha por folha, como estão desenhadas na página App · Design system. É o texto das folhas: onde ele e a folha discordarem, vale a folha (`folhas/png/` e `folhas/html/`), e o catálogo é corrigido no mesmo ciclo. A rodada de 20/11/2026 trouxe o vidro (A01), o teclado do iPhone (A06), a origem do registro e a conferência da foto (A07), o palco por linhas (A09) e as duas folhas novas, no fim. Cada peça aparece no claro (à esquerda) e no escuro (à direita) na folha; aqui vai o nome, o que ela é e as regras escritas junto dela. A medida exata está na folha (`folhas/png/`) e no CSS dos quadros (`../05-recursos/quadros/app.css`), que é referência de medida, não código. Antes de construir uma peça, abra a folha onde ela mora.

## A01 · Fundamentos e tokens

Os tokens do app nos dois temas, com o papel de cada um. O claro é o padrão dos quadros; o escuro sai dos mesmos tokens, sem desenhar nada de novo.

A folha: [`folhas/png/A01-fundamentos-e-tokens.png`](folhas/png/A01-fundamentos-e-tokens.png) · [`html`](folhas/html/A01-fundamentos-e-tokens.html)

### Identidade

**O app em três frases**: o que decide quando o resto não decide

### Cor

**Os papéis de cor**: os nomes são os da web quando o papel é o mesmo · cada token com o claro e o escuro · os do mapa estão na A08

### Tipo, espaço e forma

**Escala tipográfica**: Inter em nove degraus · o corpo é 16

- Número sempre tabular: hora, km, contagem e código alinham na coluna e não pulam quando mudam.
- Corpo de 16, um degrau acima da web: o celular é lido a um braço de distância, às vezes com o veículo andando.
- Nada abaixo de 13. O eyebrow de 12 é o único, em caixa alta e espaçado.
- Peso: 600 em título, número e botão; 500 na legenda; 400 no corpo e no apoio.
- Uma família só: Inter, a mesma da web, com os números tabulares ligados onde é número.

**Espaço, tamanho, raio e toque**: escala de 4 · toque de 48 · botão e campo de 56 · linha de 64

### Vidro, sombra e movimento

**Vidro e sombra**: o vidro só no que flutua · o resto é cartão sólido · no iOS, o Liquid Glass

- Vidro sobre o mapa · claro: vidro neutro a 26% com desfoque de 12; a manobra é vidro na cor da marca
- Vidro sobre o mapa · escuro: surface a 44% com desfoque de 14; o fio de luz nos cantos faz o contorno
- Vidro só no que flutua sobre o mapa ou sobre a rolagem: manobra, controles, velocímetro, painel da chegada, barra de ação e toast.
- O resto é cartão sólido: surface com raio 18; no claro, shadow-card; no escuro, a borda card-brd.
- A manobra é a única peça na cor da marca sobre o mapa: é o que o motorista lê num relance.
- Contraste mínimo de 4,5:1, medido com o que passa embaixo, no pior ponto (A02). Se não fecha, a peça usa o vidro denso antes de mudar o texto.
- Cor no vidro só onde ela é o recado: a manobra no primary, o alerta no destructive e a atenção no âmbar suave.
- Sem vidro sobre vidro: o botão dentro de uma peça de vidro é preenchimento, sem borda.
- Uma margem e um vão: tudo que flutua fica a 8 da borda e a 12 da peça vizinha, inclusive o velocímetro, que fica a 12 da barra da navegação. Com cabeçalho na tela, os controles do mapa se alinham com o círculo dele, a 16. As barras ficam a 26 do pé, que é a área do indicador (34) menos 8, e o botão de baixo, ou a última linha, fica sempre a 34 do pé: na barra, no painel, na folha e no cartão sobre o mapa (C-152).
- Controle redondo de vidro tem 48: no mapa, no cabeçalho, no fechar da folha e na câmera.
- Painel grande desfoca mais que controle pequeno.
- A folha no claro é translúcida, não branca.
- No app nativo o material é do sistema: o Liquid Glass vem pronto no iOS 26. Os valores da tabela são a versão do protótipo web.
- A montagem inteira está em `notas-de-construcao.md`, "O vidro".
- O véu (scrim) fica atrás da folha e do diálogo; o que está embaixo apaga junto, cabeçalho e barras.

**Os tokens do vidro e da sombra**: claro e escuro de cada um · os do vidro são a versão do protótipo web

## A03 · Ícones

Os 76 ícones que os quadros do app usam e o olho aberto, que só o app mostra, nos tamanhos e traços do app, e os glifos da manobra nos dois temas.

A folha: [`folhas/png/A03-icones.png`](folhas/png/A03-icones.png) · [`html`](folhas/html/A03-icones.html)

### Ícones

**Os ícones do app**: Lucide 0.460, o pacote da web, um por conceito · 76 ícones nos quadros e o eye, só no app · cada um com as telas onde aparece (contado dos quadros)

**Tamanho e traço**: um degrau acima da web: o celular é lido de mais longe e com o veículo andando · traço 2 de 20 pra cima, 2,2 abaixo

### Manobra

**Os glifos da manobra**: desenhados pro app: traço de 4,2 e leitura num relance · a curva leve vale de 22 a 60 graus; acima de 150 é retorno

## A04 · Casca do app

O que envolve toda tela: o quadro, a barra de status, os cabeçalhos, as etapas, as faixas, a barra de ação, a folha, o toast e o diálogo.

A folha: [`folhas/png/A04-casca-do-app.png`](folhas/png/A04-casca-do-app.png) · [`html`](folhas/html/A04-casca-do-app.html)

### O quadro

**A anatomia de toda tela**: no M09-00, a parada 9

- M09-00 · claro: M09-00
- M09-00 · escuro: M09-00
- 390 × 844 é o aparelho. Todo quadro tem a barra de status, o cabeçalho (ou o mapa) e, quando tem ação, a barra de ação.
- O cabeçalho não rola. O conteúdo rola por baixo da barra de ação e ganha um respiro da altura dela no fim.
- A barra de ação: 12 em cima, 56 por botão, 8 entre eles e 34 embaixo pro indicador de início. Em repouso é sólida; com conteúdo passando por baixo, vira painel de vidro, a 8 das bordas e a 26 do pé.
- Sobre o mapa, a barra de status fica por cima do mapa, sem fundo, e o cabeçalho vira vidro ou sai.
- A margem é 16 dos dois lados; cartão, aviso e botão ficam com 358.

### Barras e cabeçalhos

**Barra de status**: 44 · a hora é fixa, 9:41, a de mock de aparelho

- Com rede: sinal, wi-fi e bateria
- Sem rede: o sinal e o wi-fi apagam; a faixa sem rede entra embaixo do cabeçalho

**Cabeçalhos**: diz onde a pessoa está e como sai dali · voltar no caminho, fechar na tarefa, três pontos na execução

- Topo da casa, sem voltar: saudação, data e UO; o avatar abre o Perfil (M04-03)
- Voltar e subtítulo: o caminho de volta e onde a pessoa está
- Fechar: o registro é uma tarefa: o x fecha a tarefa e volta pra parada
- Mais ações na execução: os três pontos abrem a folha de Mais ações
- Sem rede embaixo do cabeçalho: a faixa ocupa a largura toda; o título e o subtítulo seguem inteiros
- Passo do cadastro: a barra conta os passos do primeiro acesso
- Etapas da rota: só nas telas de transição de etapa

**Etapas da rota**: pré-rota, saída da UO, entregas, retorno e encerrada · a etapa que a torre vê vem daqui

- Na pré-rota
- Na saída da UO
- Nas entregas
- No retorno
- No encerramento
- Encerrada

**Faixas**: avisam sem tomar a tela · âmbar, que é o tom de atenção

- Faixa da fila: só com registro no aparelho; o Ver fila abre a fila
- Faixa da pausa: em toda tela da execução enquanto a pausa corre; o Retomar com 44 de toque, a 6 da borda
- Faixa sem rede: o único jeito de dizer que o app está sem rede, embaixo do cabeçalho; sobre o mapa, o cartão âmbar no lugar do alerta (M08-09)

### Ação e retorno

**Barra de ação**: uma ação principal por tela, embaixo · a segunda do lado, quando avança, ou embaixo, como texto, quando sai do caminho

- Uma ação: a principal, em primary, a 56
- Principal e saída do caminho: a segunda embaixo, como texto, quando sai do caminho
- Duas que avançam: lado a lado; a principal à direita
- Travado: o botão diz o que falta, nunca um cinza mudo

**Folha de baixo**: três alturas no acompanhamento · nas escolhas, do tamanho do conteúdo, com véu

- Espiando · 196: o mapa grande; arrastar a alça pra cima
- No meio · 400: a altura com que a folha abre
- Cheia · 760: a lista inteira; o cabeçalho fica
- Folha de escolha: véu atrás, alça e fechar; do tamanho do conteúdo
- No meio · escuro: a folha é vidro denso; a alça, border-strong
- Folha de escolha · escuro: o véu é mais fundo no escuro (60%)

**Toast e diálogo**: o toast confirma; o diálogo pergunta só quando não tem volta

- Toast: confirma sem parar o trabalho; some sozinho em 4 s · o título numa linha só, num bloco dele; o apoio embaixo, em até duas
- Diálogo: só quando a ação não volta atrás ou vira exceção na torre; no meio da tela, na altura e na largura

## A06 · Componentes

As peças que as telas montam, cada uma nos estados que usa, nos dois temas.

A folha: [`folhas/png/A06-componentes.png`](folhas/png/A06-componentes.png) · [`html`](folhas/html/A06-componentes.html)

### Entrada

**Botões e campos**: botão de 56 com raio 14 · campo de 56 com o rótulo em cima e o erro embaixo

- Botões: principal · pressionado · carregando · secundário · texto · travado dizendo o que falta · os dois pequenos do cartão
- Campos: vazio · conferido · em foco, com a senha escondida · a senha à mostra · com erro dizendo o que fazer · texto longo

**Código, teclado e senha**: o código de 6 dígitos, o teclado do iPhone e a senha do primeiro acesso

- Código de 6 dígitos: vazio com o cursor · digitando · conferido · errado
- Teclado do código: o numérico do iPhone, que acompanha o tema · o SMS que chega vira sugestão em cima dele
- Ação em cima do teclado: a barra de ação sobe com o teclado e o campo em foco fica à vista · em campo de senha, sem emoji e sem microfone
- Regras da senha: marcam enquanto a pessoa digita; o âmbar conta as que faltam
- Senha forte: as cinco marcadas; o botão destrava
- A tecla de retorno: diz o que faz · seguinte, quando vem outro campo · OK, quando a digitação acaba, no azul do iPhone (M10-05)

**Busca e escolha**: a busca só aparece com 8 itens ou mais · rádio, caixa e chips

- Busca: só com 8 itens ou mais · vazia e digitando
- Escolha única: rádio no fim de toda linha · a marcada ganha o primary-soft até a borda, no canto do cartão, e o ícone fica no surface
- Escolha múltipla e travado: caixa no fim do nome · quem não pode trava, com o porquê, sem transparência: o nome na cor do texto de apoio e o cadeado no lugar da caixa (C-207)
- Veículo e chips: rádio também no veículo, com o previsto já marcado · chips quando são poucas opções curtas

### Conteúdo

**Linhas, etiquetas e avisos**: linha de 64 · aviso com o tom do status

- Linhas: poço com ícone ou número da parada, título de 16, apoio de 14 e o fim (hora, etiqueta, seta)
- Etiquetas: com ponto é status; com ícone, informação; contorno é o calculado
- Avisos de informação e sucesso: sinal, fundo, texto e borda do status
- Avisos de atenção e erro: o erro diz o que fazer, em uma frase

**Cartões, indicadores e progresso**: parada não é entrega: o progresso conta entregas

- Indicadores e progresso: o progresso conta entregas; a não entregue fica em vermelho no fim da barra
- Cartão de chave e valor: rótulo à esquerda, valor à direita, inteiro

**Estados do conteúdo**: no lugar e no tamanho do que substituem

- Vazio: sem rota hoje: o que acontece e quando muda
- Carregando: o esqueleto no formato do cartão
- Sem rede: o aviso diz o que precisa e o botão tenta de novo
- Busca: a lista encolhe e o contador diz quantos de quantos
- Travado: o botão diz quantas condições faltam e a lista diz quais
- O estado mora no lugar e no tamanho do que ele substitui: o esqueleto tem a forma do cartão.
- Vazio explica o que acontece e quando muda.
- Erro de rede diz o que precisa e oferece o tentar de novo; o que já foi digitado fica.
- Travado diz o que falta: o botão conta e a lista aponta.

## A07 · Peças da execução

As peças que só o dia de rota tem, desenhadas com o dado da R-014, nos dois temas.

A folha: [`folhas/png/A07-pecas-da-execucao.png`](folhas/png/A07-pecas-da-execucao.png) · [`html`](folhas/html/A07-pecas-da-execucao.html)

### Rota e parada

**Cartão da rota**: a casa do app: status, progresso por entregas, janela, km, paradas, equipe e quem publicou; o botão do status fica na barra de baixo

- Não iniciada: o que a rota prevê; o Iniciar a pré-rota fica na barra de baixo
- Em andamento: o progresso por entregas; o Continuar na barra
- Concluída: o desfecho do dia; o Ver o resumo na barra

**Próxima parada**: no pé do deslocamento, na altura do conteúdo, fixo e sem alça: a chegada, os minutos e a distância em números (C-206), e o atraso e a janela em etiqueta · o Cheguei e o Navegar são o pé dele, a 34 do pé, como em toda barra (o cartão flutua a 8, com 26 de respiro embaixo) · no canto de cima, o botão Paradas, o mesmo da navegação (redondo de 52, o list de 26, --glass-fill sem sombra, a 16 do topo e da direita), abre a lista de paradas no meio (C-157)

- Atrasada: a etiqueta âmbar diz quanto
- Passa da janela: a chegada prevista cai depois da janela
- A previsão é só de direção: os minutos contam o veículo andando, e a refeição prevista antes da chegada entra na etiqueta dela, com a xícara (M07-08, C-146)
- Parado perto da refeição: a faixa Refeição às 10:45, com o Iniciar pausa, no lugar da etiqueta (M07-09, C-147)
- Na 1ª parada, o cartão da chegada ganha a linha do km ocioso fechado, com o traço do realizado na frente (M08-15)

**A parada nos estados**: o mesmo número na lista e no mapa

- Na lista: o número da parada no poço, com o estado
- No mapa: o mesmo número e a mesma cor: a leitura não muda de um pro outro

### Saída, entrega e evidência

**Checklist e entregas**: o checklist trava o deslocamento até os dois itens · na parada, uma linha por pedido, com a origem do registro

- Antes de sair · 0 de 3: o deslocamento trava até os três
- Antes de sair · 3 de 3: o Iniciar o deslocamento destrava
- Entregas da parada · a fazer: uma linha por pedido
- Entregas da parada · uma entregue: a etiqueta verde com a hora; o 1 de 2 registrada entra ao lado do chip da janela, e o botão conta o que falta

**Evidência**: a miniatura conferida e o lugar vazio

- Miniaturas conferidas: foto é foto: a mesma nos dois temas · o sinal verde diz que está ok
- Lugar vazio: uma vaga por pedido, e o nome junto da assinatura (C-142, C-143)

**Câmera, conferência, assinatura e cronômetro**: telas cheias, de captura

- Canhoto: o guia de cantos do papel inteiro; o título conta (Canhoto 1 de 2) e o guia diz o pedido
- Conferência: a foto parada: usar ou tirar outra
- Foto aberta: pela miniatura, com o pedido no título e o Tirar outra
- Assinatura: o nome e a assinatura de quem recebeu, na folha Quem recebeu
- Cronômetro: a pausa correndo
- Passou da prevista: âmbar, com a tolerância dita antes
- A câmera é escura nos dois temas: o que importa é a foto; o fechar e o flash ficam em círculos de vidro claro, a variante de foto e vídeo, de 48.
- A foto passa pela conferência: usar a foto ou tirar outra; no formulário, a miniatura abre a foto com o Tirar outra.
- Entregas da parada · pelo embarcado: a parada fechou sozinha: sem canhoto e sem assinatura. Na lista, a marca fica ao lado do desfecho, discreta.
- O guia diz o enquadramento do que vai ser fotografado: o papel inteiro.
- A assinatura é na tela, com a linha e o apagar; o recebedor escreve o nome e assina com o dedo. Documento não se pede.
- O cronômetro é o maior número do app (56/64), tabular; passou da prevista, vira âmbar e diz a tolerância.

### Fechamento

**Condições e linha do tempo**: o encerramento lista o que falta; a linha do tempo conta o dia

- Condições do encerramento: cada uma diz o que falta · a fila avisa e não trava
- Linha do tempo: os mesmos eventos que a torre lê, na hora do fato

**Fila e carga**: a fila tem quatro sinais · a carga não entregue volta com a pessoa

- Fila de sincronização: enviado · enviando · no aparelho · não subiu
- Carga que volta: a não entregue volta com a pessoa e a expedição confere na UO

## A08 · Mapa do app

O mapa é a superfície do app: a base, as marcas da operação e as peças que flutuam sobre ele, nos dois temas.

A folha: [`folhas/png/A08-mapa-do-app.png`](folhas/png/A08-mapa-do-app.png) · [`html`](folhas/html/A08-mapa-do-app.html)

### O palco

**O mapa nas telas**: a navegação e o acompanhamento, nos dois temas

- M08-00 · navegação · claro: M08-00
- M07-02 · acompanhamento · claro: M07-02
- M08-00 · navegação · escuro: M08-00
- M07-02 · acompanhamento · escuro: M07-02
- O mapa é o palco; o que flutua fica nas bordas: manobra em cima, controles à direita, velocímetro à esquerda, o painel embaixo.
- Na navegação o mapa gira com o rumo e o veículo fica no terço de baixo; no acompanhamento, norte pra cima.
- Nada cobre a marca: o nome de rua desvia do que flutua e da linha; o que não cabe inteiro não entra.
- A parada tem a mesma leitura no mapa e na lista: número, cor e anel.
- O veículo desliza até a posição nova em 1 s, linear; com movimento reduzido, troca no lugar.
- Sangrado, sem canto e sem borda: todo mapa do app vai de borda a borda. Se um dia entrar como cartão dentro da tela, leva o canto e o contorno do cartão, como na web (folha 09).

### A base

**A base nos dois temas**: a mesma BH da web (bh.py), em escala de rua ou de cidade · os nomes ficam sobre a via e inteiros

- Rua · claro: 1450 px/km: quarteirão entre as vias e o nome da grade do centro
- Cidade · claro: 120 px/km: as vias por classe, as avenidas com nome, os bairros, o parque e o rio
- Rua · escuro: a terra azulada e a via mais clara que ela
- Cidade · escuro: a hierarquia das vias pelo claro, não pela cor

**As cores do mapa**: a paleta da base (amap.py) e os tokens do que pousa nela

### Peças

**Marcadores**: tudo o que pousa no mapa, em tamanho real, com o dado do dia · a spec de cada marca mora aqui

- Veículo · em rota: primary com a seta no rumo e o halo da precisão · 34 no mapa da rota
- Veículo · na navegação: 48 na navegação · o mapa gira com o rumo · aqui em 40
- Veículo · sem GPS: cinza: a última posição conhecida, com a hora na manobra
- Veículo · na parada: para na rua da frente; o pino fica no endereço · cerca de 45 m
- Veículo · longe da parada: fora da cerca: linha pontilhada âmbar até a parada e a distância
- Veículo · no pátio: dentro da cerca de 130 m da UO; a saída nasce dela
- Veículo · em área proibida: contorno e fundo destructive · a faixa avisa
- UO: quadrada, pra nunca parecer a parada · map-uo-bg
- Parada · pendente: 28 a 34 · número da ordem · anel neutro
- Parada · próxima: anel primary e halo · a próxima da rota
- Parada · atual: cheia em primary: a pessoa está nela
- Parada · entregue: success: todas as entregas da parada feitas
- Parada · não entregue: destructive: ao menos uma não entregue
- Parada · fora da janela: anel e número destructive · a chegada passa da janela
- Grupo · paradas perto: a menos de 44 px viram uma pílula com o intervalo · aqui a 35 px/km
- Grupo · entregues: todas entregues: a pílula fica verde
- Rota · navegação: map-route 10 com contorno · o caminho que falta
- Feito · navegação: o que já passou fica cinza-azulado (map-done)
- Realizado: primary contínuo · o caminho do dia
- Previsto: accent tracejado · o que a web planejou
- Km ocioso: primary pontilhado · da UO à 1ª parada e na volta
- Nome de rua: sobre a via, inteiro na vista e fora do que flutua
- Bairro: caixa alta espaçada, apagado
- Chip de distância: vidro com o número: a distância até a parada
- Veículo · em rota · escuro: primary com a seta no rumo e o halo da precisão · 34 no mapa da rota
- Veículo · na navegação · escuro: 48 na navegação · o mapa gira com o rumo · aqui em 40
- Veículo · na parada · escuro: para na rua da frente; o pino fica no endereço · cerca de 45 m
- Veículo · em área proibida · escuro: contorno e fundo destructive · a faixa avisa
- Parada · próxima · escuro: anel primary e halo · a próxima da rota
- Parada · não entregue · escuro: destructive: ao menos uma não entregue
- Realizado · escuro: primary contínuo · o caminho do dia
- Previsto · escuro: accent tracejado · o que a web planejou

**O que flutua**: cada peça onde mora, sobre o mapa de verdade · tudo a 8 da borda e a 12 da peça vizinha; com cabeçalho, os controles a 16, alinhados com o círculo dele

- Andando · claro: manobra, faixa de alerta, controles, velocímetro acima do limite e o painel
- Chegando · claro: a chegada, o chip do km ocioso e o cartão de chegada
- Andando · escuro: a manobra clareia; a faixa segue destructive
- Chegando · escuro: o cartão de chegada é vidro, com o botão em primary
- Andando, nada toma a tela: alerta é faixa, que abre o detalhe quando a pessoa toca ou para.
- A manobra tem duas linhas: a distância e a via, em 22 (C-208); embaixo, o que vem depois (a parada, a próxima manobra). O nome que não cabe numa linha quebra em duas, e a manobra cresce.
- Na navegação, a pilha dos controles tem o norte, o zoom e os três pontos, que abrem o Mais ações (C-209).
- O velocímetro mostra o limite da via; acima dele, o fundo vira destructive.
- O painel de baixo tem a chegada e a distância, o fechar e a lista das paradas.

**Os estados do que flutua**: o fora da janela, o recalculando e a via sem limite, cada um onde mora

- Fora da janela · M08-10: M08-10
- Recalculando · M08-11: M08-11
- Via sem limite · M08-12: M08-12
- Fora da janela · escuro: a faixa segue destructive
- Recalculando · escuro: o vidro no escuro
- Via sem limite · escuro
- A faixa vermelha é alerta que a torre já recebeu (a área, o fora da janela); o âmbar fica pro que ainda dá pra corrigir.
- Saiu do caminho, a manobra dá lugar ao Recalculando, sem número: a chegada só volta com o caminho novo.
- Sem limite conhecido, o velocímetro fica sozinho: placa sem número não existe.

## A02 · Tema claro e escuro

O claro é o padrão (o dia do motorista é de sol); o escuro sai dos tokens, sem desenhar nada de novo. A prova está aqui: o contraste medido e as telas inteiras.

A folha: [`folhas/png/A02-tema-claro-e-escuro.png`](folhas/png/A02-tema-claro-e-escuro.png) · [`html`](folhas/html/A02-tema-claro-e-escuro.html)

### Paletas

**As duas paletas**: os papéis principais lado a lado · o escuro não é o claro invertido: superfícies azuladas, a marca clara no traço e na letra e cheia no azul do ícone, sinais mais acesos e a borda de volta no cartão

### Contraste

**Contraste medido**: todos os pares passam nos dois temas

- WCAG 2.1, calculado dos tokens. Texto pede 4,5:1; contorno, ícone e texto grande, 3:1.
- O vidro é medido sobre a terra do mapa, que é o fundo que ele mais tem embaixo.
- O corpo passa de 7:1 nos dois temas: o claro foi feito pro sol.
- Mudou um token, a tabela se refaz: ela sai do mesmo arquivo que pinta as telas.

### Telas

**Telas inteiras nos dois temas**: os mesmos quadros, só trocando a classe do tema · cada tela com o claro e o escuro lado a lado

- M04-01 · claro: M04-01
- M04-01 · escuro: M04-01
- M07-00 · claro: M07-00
- M07-00 · escuro: M07-00
- M08-00 · claro: M08-00
- M08-00 · escuro: M08-00
- M10-07 · claro: M10-07
- M10-07 · escuro: M10-07
- M09-00 · claro: M09-00
- M09-00 · escuro: M09-00
- M16-02 · claro: M16-02
- M16-02 · escuro: M16-02
- M13-02 · claro: M13-02
- M13-02 · escuro: M13-02
- M08-05 · claro: M08-05
- M08-05 · escuro: M08-05

## A05 · Leis e movimento

O que vale em toda tela do app, com o porquê, e a tabela do movimento.

A folha: [`folhas/png/A05-leis-e-movimento.png`](folhas/png/A05-leis-e-movimento.png) · [`html`](folhas/html/A05-leis-e-movimento.html)

### Leis

**As leis do app**: desempatam qualquer dúvida de desenho · cada uma com onde aparece nas telas

### Movimento

**Movimento**: uma curva, três durações e o veículo linear · com o reduzir movimento do sistema, tudo vira troca direta

## A09 · Palco · o palco inteiro

A moldura que apresenta o protótipo no computador, igual à do Configurador: o aparelho no meio, do lado os estados desta tela e o player da perna, e o resto atrás do botão do canto. As composições são fotos do protótipo, que é a fonte do palco. O palco no celular e as regras estão na A10.

A folha: [`folhas/png/A09-palco.png`](folhas/png/A09-palco.png) · [`html`](folhas/html/A09-palco.html)

### O palco

**O palco inteiro**: 1440 × 1024, com o aparelho em 100%

- P1, o caminho feliz rodando na M08 (11:23), no Automático com o celular no escuro.
- O aparelho: no meio do palco, em 100%: o iPhone 14 dos quadros, sem o entalhe. Em tela mais baixa, encolhe por inteiro; nunca corta.
- Do lado: a coluna Estados desta tela, centrada no aparelho: os quadros da linha na ordem do dia, sem número, em grupos pelo que o motorista está fazendo, com o recuo da família, como no palco do Configurador.
- O player da perna: com o veículo andando, embaixo da lista: o destino, a hora, a linha do tempo, o play e o ritmo, que começa em 2× no computador. O veículo chega sozinho; não tem Avançar. O lugar do player fica reservado nas telas em que o veículo anda.
- O fundo: é o do escuro do app, sempre: o palco é moldura, não produto.
- P2, o painel aberto, e o Modo escuro desligado: o app no claro.
- O painel: atrás do botão do canto, com 300: as 17 linhas, em O caminho e Fora do caminho. O caminho segue o dia, não o número: a M16 Pausa fica entre a M11 e a M12, e a M02, a M03, a M14, a M15 e a M17 ficam fora.
- Tocar numa linha: leva o app pra ela, e o painel fica aberto, com a linha marcada. A M01 Login recomeça o dia. Fecha no x, no Esc, no botão do canto ou clicando fora.
- No pé: o Modo escuro, a mesma chave da Aparência do Perfil (PA-11); o Material, Vidro ou Sólido; e a data da versão.
- P3, um estado parado: M08-09, sem rede.
- Tocar num estado: mostra o quadro parado, só pra ver: o fluxo é o único lugar que anda.
- Voltar ao fluxo: no lugar fixo de 34 da dica, com 14 até a lista: a coluna não pula entre o fluxo e o estado. A frase do estado parado fica só pro leitor de tela.
- P4, o login, no Automático com o celular no escuro.
- A coluna do login: só os quadros da M01. O primeiro acesso (M02) e a recuperação (M03) são linhas do painel, em Fora do caminho, porque não estão no caminho de quem já tem senha.

## A10 · Palco · no celular e as regras

O palco quando o protótipo abre no celular de verdade, e as regras que valem em qualquer palco. As composições são fotos do protótipo; o palco inteiro está na A09.

A folha: [`folhas/png/A10-palco-no-celular.png`](folhas/png/A10-palco-no-celular.png) · [`html`](folhas/html/A10-palco-no-celular.html)

### No celular

**No celular de verdade**: com `?palco=1` no endereço · a M08 no caminho feliz (P5 fechada, só a aba, na borda direita; P6 aberta, no topo; P7 aberta, rolada até o fim)

- Abaixo de 600 de largura: o app ocupa a tela inteira e o palco some (PA-01).
- Com `?palco=1`: fica a aba na borda direita: a esquerda é o voltar do Safari. Tocar nela, ou puxar da borda, abre a gaveta por cima do app, com véu.
- A gaveta: a Tela (a escolha da linha), os estados desta tela em grupos, o player da perna, o Modo escuro e o Material. O ritmo começa em 1×. Escolher a tela fecha a gaveta, porque ela cobre o app; escolher a M01 recomeça o dia.
- Rola por dentro: a cabeça fica; a lista rola. Fecha no x, puxando pra baixo ou tocando no véu.
- A barra de status e o indicador de início são os do celular: o app usa as margens seguras do sistema no lugar dos 44 e dos 34.

### Regras

**O que vale no palco**: pro desenho e pro código

- Moldura, não produto: o palco é sempre escuro, nos tokens do escuro do app, e o aparelho fica no tema dele. O app abre no Automático, com o celular do mundo no claro, o tema aprovado do desenho; `?celular=escuro` faz o Automático cair no escuro (PA-11).
- Um lugar pra cada coisa: o que se olha o tempo todo fica do lado do aparelho (os estados e o player); o que se escolhe de vez em quando fica atrás do botão do canto (as 17 linhas, o Modo escuro e o Material).
- Um fluxo só: o fluxo é o único lugar que anda; o estado é só pra ver. O caminho passa pelas paradas 1, 3, 9 e 10, e as outras se registram sozinhas (PA-21).
- A perna anda sozinha: nas partes de mapa, o veículo anda até a cerca no ritmo do player, e o mapa gira suave nas curvas; na cerca, o app espera o toque. Onde o app espera um toque (o Navegar da M07, o Navegar até a UO da M12), nada anda (PA-25, PA-36).
- O caminho segue o dia: no painel e na gaveta, a Pausa (M16) fica entre a M11 e a M12: acontece no meio das entregas, antes da volta (PA-40).
- O mundo não entra no app: nenhum controle do palco entra no aparelho, e nada do app vaza pro palco (C-91).
- Os endereços: `?ref=` abre o app na referência; `?palco=1` abre a gaveta no celular; `?so-app=1` deixa só o aparelho; `?tema=auto`, com `?celular=claro` ou `?celular=escuro`, dá o tema da fidelidade (PA-03).
- Teclado e leitor de tela: tudo no palco tem nome acessível e anda no Tab. Esc volta ao fluxo e fecha o painel; as setas andam nos estados; Enter abre; o espaço pausa a perna. O palco não usa as teclas que o app usa.
- Igual ao Configurador: o mesmo palco do outro protótipo da casa: o botão do canto, o painel, a coluna do lado e a aba do celular.

O texto inteiro do palco está em `06-prototipo/palco.md`.

## A11 · O ícone e a marca do app

O ícone do app, o nome e o texto do app fora do app: a tela de início, a tela bloqueada e a central de notificações. Quem desenha o aviso é o celular.

A folha: [`folhas/png/A11-o-icone-e-a-marca.png`](folhas/png/A11-o-icone-e-a-marca.png) · [`html`](folhas/html/A11-o-icone-e-a-marca.html)

- O ícone: 88 no login, com raio 20 e sem sombra: o desenho de sempre, igual nos dois temas, com o canto feito pela tela. Na tela de início, a aparência é a que o iPhone escolher. Com o teclado aberto, 44, com raio 10.
- O nome: o LOGISTICS da marca, desenhado, com 152,7 de largura, 18 embaixo do ícone; com o teclado, 107,3, 12 do lado dele. A cor é o token `logo-type`: o azul-noite das bordas do ícone no claro e o branco do texto no escuro, o mesmo do M e da letra do Entrar.
- No login: o ícone em 88 com o LOGISTICS embaixo, no centro do espaço de cima; com o teclado, 44 e o nome do lado · o por mobs2 assina no pé, embaixo do botão.
- Os avisos do sistema: os quadros ficam nos estados da tela dona, M08-13 e M08-14. A tela bloqueada é cenário, como a tela de início (M01-06). Com as notificações desligadas, o Perfil avisa que os dois alertas não chegam com o app fechado (C-140).
- As cores e os arquivos: as cores do desenho moram no arquivo do ícone e não viram token; em `05-recursos/marca`, tudo sai do mesmo desenho: o principal, as duas camadas e as aparências escura e tingida do iOS, as lojas, as três camadas do Android, o ícone pequeno da barra de status e o nome e o mobs2 do login. A logo antiga, mobs2 LOGISTICS, sai do app.
- Decisão a confirmar: que outros avisos o app manda? Rota reprogramada, rota cancelada e registro que não subiu ainda não têm decisão. Até fechar, só os dois alertas viram aviso do sistema, e o aviso some da central quando o alerta fecha.

## A12 · O material sólido

O mesmo app sem o vidro: o que flutua fica opaco, e nada mais muda. O vidro continua o padrão; o sólido é a alternativa desenhada, pra quando o vidro não existe ou não é o certo (C-153). As regras e a tabela dos valores estão em `notas-de-construcao.md`, O sólido.

A folha: [`folhas/png/A12-o-material-solido.png`](folhas/png/A12-o-material-solido.png) · [`html`](folhas/html/A12-o-material-solido.html)

- Em três linhas: quando entra (no Android, no iPhone antes do iOS 26, com Reduzir transparência ligado num vidro que o app desenha, ou se o time decidir trocar de vez), o que muda (o fundo do que flutua fica opaco, na cor do papel; saem a lente e o fio de luz da borda; fica o fio de 1) e o que fica igual (medida, espaçamento, a margem de 8, raio, sombra, texto, ícone, cor de papel, ordem e comportamento).
- Lado a lado: M08-00, M07-00 e M09-00, no vidro e no sólido, no claro e no escuro.
- Os tokens do sólido: o que cada peça usa no vidro e passa a usar no sólido; nenhum token novo.
- O contraste no sólido: o texto sobre o fundo de cada peça, todos acima de 4,5:1.
- Como trocar: no canvas e na pasta, a classe `.sd` na tela, junto da `.lq`; no protótipo, o atributo no aparelho e a chave do palco, Vidro ou Sólido; no app, decide o aparelho.

## A13 · O sólido, peça por peça

Cada peça que hoje é vidro, ao lado do gêmeo sólido, no claro e no escuro, recortada do quadro de verdade. A medida é a mesma; só o material muda.

A folha: [`folhas/png/A13-o-solido-peca-por-peca.png`](folhas/png/A13-o-solido-peca-por-peca.png) · [`html`](folhas/html/A13-o-solido-peca-por-peca.html)

- O cabeçalho e a barra de ação: o círculo do cabeçalho (M09-00) e a barra de ação com conteúdo por baixo (M11-00).
- Sobre o mapa: a manobra, com instrução e sem ela (M08-00, M08-08); as faixas, o alerta e a atenção (M08-07, M08-09); o chip e os controles (M08-01); o velocímetro e a barra da navegação, também acima do limite (M08-00, M08-02); o cartão sobre o mapa, com o botão Paradas (M07-00).
- Por cima da tela: a folha com o véu atrás (M16-00), o diálogo e o toast (M07-01, M10-09).
- A câmera: o fechar e o flash, iguais nos dois temas (M10-01).
