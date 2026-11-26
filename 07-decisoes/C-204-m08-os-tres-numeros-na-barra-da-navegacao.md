# C-204 · Os três números na barra da navegação

Seção: Telas

## Contexto

M08 e, na saída da UO, M06-02 e M06-03, nos dois temas. A spec ou o wireframe dizia: (sem regra). A barra da navegação mostrava os minutos grandes (22) e, embaixo deles, a distância e a hora de chegada na letra pequena (14), no cinza: 8 min, e 860 m · chega 11:31. Na revisão do diretor de 25/11/2026, comparando com a navegação do Apple Maps, a hora de chegada, que o motorista confere contra a janela da parada, era o número mais difícil de ler de relance. O Piloto 12 mostrou a barra de antes, os três números lado a lado (o A) e os minutos e a chegada numa linha só (o B); o diretor escolheu o A, um degrau maior.

## Decisão

A barra da navegação mostra três números lado a lado, do mesmo tamanho, cada um com o nome embaixo: a hora de chegada (chegada), os minutos (min) e a distância (m ou, de 1 km pra cima, km). Os números vão em 600 24px/28px, tabulares; os nomes, na legenda (13), no `--muted-foreground`. De uma hora pra cima, o tempo vira 1h05, e o nome embaixo, tempo.

O resto da barra fica: o nome da parada em cima, o X à esquerda e as Paradas à direita, a altura (104), o vidro e o lugar. Sem alça: a barra não esconde nada. Recalculando (M08-11) e sem GPS (M08-08) seguem em duas linhas, com o título em 22.

O leitor de tela diz a chegada primeiro: Chegada às 11:31, em 8 min, a 860 m.

## Por quê

A hora de chegada passa de 14 pra 24 e lê de relance, junto dos minutos e da distância. Os números ficam um degrau acima dos minutos de antes, pra ler com o veículo andando, e a manobra, no topo, continua o maior número da tela (28).

Medido no quadro: o contraste dos números fica em 12:1 ou mais, e o da letra pequena, entre 5,0:1 e 6,8:1, nos dois temas, no vidro e no sólido. No caso mais largo, com o tempo em horas e a distância em dezenas de km, sobram 16 até cada botão.

Ficaram de fora: o B, porque o diretor preferiu os três números; e colunas de largura fixa e fios entre os números, que não melhoraram o desenho. A tela da rota (M07), que mostra os mesmos números em chips pequenos, fica pra outra decisão.

## Onde aparece

M08-00, M08-01, M08-02, M08-04, M08-07, M08-09, M08-10 e M08-12, e M06-02 e M06-03, claro e escuro. O `app.css` dos quadros (a peça barra-da-navegacao). As folhas A01 (o estilo dos números), A02, A08, A12 e A13 (a barra). A regra 9 da M08, com o bloco do alerta de área de 10 a 14; a ficha da M08 e os textos da M06 e da M08. Os formatos (`04-dados/formatos.md`) e as notas de construção (a barra da navegação e o estilo dela). A imagem do vidro e do sólido no README, que é um recorte da A12.
