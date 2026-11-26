# Divergências e avisos

Onde o app e a web contam o mesmo fato de jeitos diferentes e o que vale, o que nenhum mock tem e de onde veio, e os avisos pro código. A regra é uma só: **onde a web já diz, vale a web** (C-94); o que só o app mostra completa sem brigar.

## Entre o app e a web

| Assunto | A web | O app | O que vale |
|---|---|---|---|
| A hora do dia | parada às 11:20 (o relógio da web) | anda o dia inteiro: cada quadro tem a hora dele, de 06:24 a 12:51 | os dois: a web é o dia às 11:20; o app é o dia visto do aparelho, e às 11:20 os dois batem (14 de 18, rumo à 9, 6 min de atraso) |
| As horas das paradas 1 a 5 | a viagem não traz a chegada das paradas 1 a 5 (só o status) | 07:05, 07:46, 08:03, 08:24 e 08:44, com o registro e a saída de cada uma | o app (`app.json`, `paradas`); a web tem as da 6, 7 e 8 (09:31, 10:02, 10:33), e o app usa essas |
| Os pedidos | a web mostra dois (PED-88207 na 3, PED-88214 na 4) | os 18 pedidos, um por entrega | o app; os dois da web ficam iguais |
| Depois das 11:20 | a 9 prevista às 11:31, a 10 fora da janela, a volta sem dado | a 9 às 11:31, a 10 às 12:02, a volta com 10,4 km de ocioso, a chegada às 12:43, a carga conferida às 12:48, o encerramento às 12:50 | o app; nada disso briga com a web, que para antes |
| O km do dia | 128,4 km às 11:20, 9,2 de ocioso na ida | 141,8 km no fim: 128,4 + 1,2 até a 9 + 1,8 até a 10 + 10,4 de ocioso na volta | os dois; o gate confere a soma |
| O km do mapa | (a web desenha a R-014 simplificada) | as linhas pelas ruas da BH desenhada; o traçado é escalado só na ida e na volta pra fechar em 9,2 e 10,4 (C-111) | o número da tela é o do mock; o km da geometria (`linhas-do-dia.json`) é só pra desenhar |
| O realizado no mapa | a linha simplificada | inclui a passagem pela A-01 (10:16 a 10:22) e o desvio das 08:55 entre a 5 e a 6 (C-110) | o app mostra o caminho que o veículo fez |

## O que veio de fora do mock da web

| Dado | De onde veio | Onde aparece |
|---|---|---|
| O usuário `anderson.ribeiro` e o telefone com final 4408 | o wireframe do PM (a base da web não tem login nem telefone) | M01, M02, M03 |
| O código de 6 dígitos 461027 | o desenho (o caso do código conferido) | M02-02, M03-01 |
| Os dois itens do checklist de saída (o lacre se confere na operação, fora do app) | o desenho, no lugar do romaneio e dos DACTEs (escopo sem fiscal, C-97) | M06 |
| Os três tipos de pausa (refeição, descanso, abastecimento) | o wireframe do PM | M16 |
| Os motivos da troca de veículo (pane mecânica, acidente, determinação do gestor, outro) | o wireframe do PM (tela 29); não estão em Parâmetros | M15 |
| A queda da rede das 12:05 às 12:20 | o desenho, pra fila ter o que mostrar no caminho feliz | M08-09, M10-12, M17, M13-06 |
| A hora de cada quadro | o desenho (a barra de status de cada quadro) | `app.json`, `relogio` |
| O nome de quem recebeu em cada parada (Carla Nunes na 9, Rita Lopes na 10, e um nome em cada uma das outras) | o desenho (a rodada de 23/11/2026, C-143): a web ainda não mostra quem recebeu; quando mostrar, vale o dela | `app.json`, `paradas` (`recebedor`); M10-04 a M10-07, M10-10 e M10-12 |
| O canhoto de cada pedido, com a hora e o tamanho (na parada 9, 11:34 e 1,2 MB no PED-88228 e 11:35 e 1,1 MB no PED-88229; 12:04 na 10) | o desenho (C-142, C-158): a web guarda a prova por entrega, sem a hora da foto | `app.json`, `paradas` (`comprovante`); M10 |
| A parada 9 inteira não entregue, estabelecimento fechado, às 11:33, com a observação | o desenho, como estado (o caso `parada-inteira-nao-entregue`); no dia da R-014, a 9 foi entregue | `casos.json`; M11-09, M11-10 e M11-11 |
| O que a navegação mostra: a distância da manobra e do alvo, os minutos, a velocidade e o limite da via | o desenho: a distância sai da geometria do dia na hora do quadro; a velocidade e o limite (40 no pátio, no centro e na volta pela Tereza Cristina; 60 nas avenidas da saída e na Via do Minério) foram postos no desenho, e o limite depende do serviço de limite (spec) | `app.json`, `navegacao` (M06-02, M06-03, M07, M08, M10-09, M11-07, M16-00, M16-01, M12-00, M14-00, M14-05, M15-02, M15-07) |
| O raio das cercas (130 m na UO, 45 m na parada) e os 300 m do Cheguei longe | o desenho (A08, C-100); a cerca da UO mora no Configurador do M2 | M06, M07-01, M08-03, M09, A08 |

Os dois que vieram do wireframe e não estão em Parâmetros (os tipos de pausa e os motivos da troca) e os valores que o desenho pôs (o limite da via, o raio das cercas, os 300 m) estão em `08-handoff/o-que-o-produto-decide.md`: no produto, a dúvida é onde cada um vira cadastro ou parâmetro.

## Avisos pro código

- **O mock da web não muda aqui.** `mock/web/` é cópia; o gate confere o hash. Precisou mudar, muda na web e copia de novo.
- **A atribuição segue quem estava com a viagem** no instante do fato (regra 6 da spec): depois da troca de motorista (M15-05), o que se registra é do 20461 - Josué Martins; o que já foi registrado continua do 20418.
- **A chegada nasce da cerca.** O Cheguei longe da cerca (mais de 300 m) não é chegada normal: pede confirmação e sobe como exceção (C-100).
- **O motivo "rota cancelada pela torre"** existe em Parâmetros, mas é da torre: não aparece pro motorista (C-101). O filtro é `grupo = nao_entrega`, `quem_escolhe = motorista`, `status = ativo`, ordenado pelos usos dos últimos 30 dias.
- **A fila sobe na ordem do registro** e mostra a hora do fato, não a do envio (C-105).
