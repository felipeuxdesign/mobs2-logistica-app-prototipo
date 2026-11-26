# Os formatos

Como cada dado vira texto na tela do app. Uma função por tipo, no `06-prototipo/app/src/app/dados/`; nenhuma tela monta texto de número na mão. Os exemplos são do mock.

| Tipo | Regra | Exemplo |
|---|---|---|
| Pessoa | `matrícula - nome` (regra 10 da spec, C-84), com hífen entre espaços | `20418 - Anderson Ribeiro` |
| Ativo, em texto, cartão e formulário | `código - placa - modelo - ano`, em dois blocos que não quebram no meio; se não cabe, quebra entre eles | `V-014 - MOB-4C21 -` / `VUC 3/4 - 2022` |
| Ativo, na linha de escolha (M05-02, M15) | o título é `código - placa`; o subtítulo começa com `modelo - ano` e segue com a situação do veículo | `V-014 - MOB-4C21` / `VUC 3/4 - 2022 · previsto na rota` |
| Ativo, no subtítulo do cabeçalho | só o código, depois da rota | `R-014 · V-014` |
| Rota | código e nome, com o ponto do meio | `R-014 · BH Sul · carteira A` |
| Hora | `HH:MM`, 24 h, sempre com dois dígitos | `06:42` · `12:50` |
| Faixa de horário | "a" por extenso, sem traço | `06:00 a 12:40` · `das 10:45 às 11:15` |
| Data na saudação | dia da semana, dia e mês por extenso | `Quinta, 17 de setembro` |
| Data e hora no apoio | `DD/MM às HH:MM` | `16/09 às 18:36` |
| Duração | minutos com `min`; de uma hora pra cima, horas e minutos juntos, no número grande do resumo | `6 min` · `38 min` · `5h23` |
| Cronômetro da pausa | `HH:MM:SS` grande, tabular | `00:18:24` |
| Distância na navegação | abaixo de 1 km em metros, arredondado de 10 em 10; acima, km com uma casa | `860 m` · `1,1 km` |
| Chegada, tempo e distância na barra da navegação e no cartão da próxima parada | o número em cima e o nome embaixo (C-204 e C-206): a hora com `chegada` e, no cartão, durante a pausa, com `prevista`; os minutos com `min` e, de uma hora pra cima, horas e minutos juntos com `tempo`; a distância com `m` ou, de 1 km pra cima, `km` | `11:31` / `chegada` · `8` / `min` · `1h05` / `tempo` · `860` / `m` · `1,1` / `km` |
| Quilometragem | km com uma casa e vírgula | `142,0 km` · `141,8 km` |
| Hodômetro | inteiro com ponto no milhar | `184.075 km` |
| Velocidade | inteiro e `km/h` embaixo | `38` / `km/h` |
| Limite da via | o número dentro da placa, sem a unidade | `40` |
| Contagem de entregas | `X de Y entregas`; paradas em linha secundária | `14 de 18 entregas` · `8 de 10 paradas` |
| O que falta, no botão | o botão travado diz o que falta, em vez de só ficar cinza | `Falta a senha` · `Faltam 3 dígitos` · `Faltam 2 condições pra encerrar` |
| Pedido | o código como vem; vários, separados por vírgula e o último por "e" | `PED-88207` · `PED-88228 e PED-88229` · `PED-88208, PED-88209 e PED-88210` |
| Quem recebeu | o nome como foi escrito, sem matrícula; no comprovante, o título da miniatura da assinatura (C-143) | `Carla Nunes` |
| Telefone do cadastro | mascarado, só o final aberto, quando o app mostra (M02); o que o motorista digita fica aberto (M03) | `(31) 9••••-4408` |
| Tamanho de foto | MB com uma casa | `1,4 MB` |
| Código da empresa | caixa alta, como vem | `LOGMINAS-01` |

## As regras de escrita

- **Número sempre tabular** (`font-variant-numeric: tabular-nums`): hora, km, contagem e código alinham e não pulam quando mudam.
- **Texto que não quebra no meio**: código, número e unidade inteiros (`142,0 km`, `PED-88207`, `M13-04`); pessoa e ativo quebram só entre os blocos (lei da A05, C-84).
- **Sem travessão** (U+2014) em lugar nenhum. Separador de itens na mesma linha é o ponto do meio (`·`).
- **"pra"** e não "para", e a voz do app é direta: "Falta a senha", "Cheguei", "Retomar".
- Hora do fato, não hora do envio: o que foi registrado sem rede mostra a hora em que aconteceu (C-105).
