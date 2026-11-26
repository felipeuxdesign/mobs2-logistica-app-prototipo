# Quem usa

## No veículo

| Quem | Papel | O que faz no app | No mock |
|---|---|---|---|
| Motorista | dono da viagem | entra, confere a escala do dia, escolhe o veículo e a equipe, faz o checklist e sai do pátio, navega, registra cada entrega e não-entrega, pausa, troca, volta à UO e encerra | `20418 - Anderson Ribeiro`, na R-014, no V-014 |
| Auxiliar | a equipe da viagem | vai na viagem com o motorista: entra pela escala (M05-05) e pode ser trocado no meio do dia (M15-03) | `30112 - Tiago Silva` |
| Quem assume a viagem | o motorista que entra na troca | entra com a credencial dele, no mesmo aparelho, e segue na parada em que a viagem estava (M15-05) | `20461 - Josué Martins`, no caso da troca |

## Na outra ponta

| Quem | Como aparece no app |
|---|---|
| A torre | publica a escala (Thacyo Lima, em 16/09 às 18:36) e recebe os eventos, as exceções e as ocorrências com a hora e a posição; não conversa pelo app |
| O gestor | é quem corrige o cadastro: o telefone ("Só o gestor corrige, no cadastro de funcionário", M02) e a senha travada depois de três códigos errados (M02-11) |
| A expedição | confere a carga que volta e libera o encerramento (M12-02) |
| Quem recebe | escreve o nome e assina com o dedo, na tela do motorista; documento não se pede (M10-04 a M10-06, C-143) |

## Onde e como

- **No pátio, de manhã**: o celular na mão, o veículo parado, com rede e com tempo pra conferir a escala, o veículo e o checklist.
- **Na cabine, andando**: o celular no suporte, lido de relance. Nada toma a tela, a manobra é grande e o toque é raro (lei "Andando, nada toma a tela").
- **Na calçada do cliente**: uma mão ocupada, sol na tela. O botão principal no alcance do polegar, a câmera com o guia de enquadramento e a assinatura com o dedo de quem recebe.
- **Sem rede**: garagem, túnel, região sem sinal. Tudo grava no aparelho com a hora do fato e sobe depois.
- **Visto por cima do ombro**: no pátio e na cabine, a senha nunca aparece aberta (C-93).

## O que atrapalha

- o sol na tela: por isso o claro é o padrão, com o corpo acima de 7:1 (C-85), e o escuro sai dos mesmos tokens;
- a pressa entre as paradas e a janela do cliente;
- a rede que cai no meio do registro;
- controle que não serve e aviso que aparece sempre: os dois ensinam a ignorar (C-90, C-92).

## A web

A torre usa a web (outro repositório, `mobs2-logistica-web-prototipo`). O que o app registra aparece lá: no Ao vivo, na Gestão de viagens, em Violações e ocorrências e no Log, inclusive as trocas.
