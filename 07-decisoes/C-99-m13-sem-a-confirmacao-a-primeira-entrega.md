# C-99 · O início das entregas é a chegada na cerca da 1ª parada, sem confirmação

Seção: Telas

## Contexto

M08-15. A spec ou o wireframe dizia: D-14: a chegada na cerca da 1ª parada pede pra confirmar o início das entregas; a primeira entrega fecha a etapa se ele esquecer

## Decisão

O início das entregas é da cerca: entrar na cerca da 1ª parada fecha o km ocioso e abre a etapa das entregas, com a hora da cerca, sem cartão e sem confirmação. Fora da cerca (a chegada pelo Cheguei), vale a hora do Registrar a chegada. A 1ª parada chega como as outras, com o Você chegou e o Abrir a parada 1; a única diferença é a linha do km ocioso fechado no cartão (M08-15). O evento continua na linha do tempo (M13-03) e na torre, com a hora da cerca

## Por quê

Na avaliação do protótipo 1.5, o cartão Início das entregas não mudava nada no dia: o início já era a hora da cerca, com ou sem o toque, e o Agora não levava pro mesmo lugar. A hora da cerca é o fato; a confirmação só repetia o fato e segurava o motorista na 1ª parada

## Onde aparece

M08-15 · M13-03

## A revisão de 23/11/2026 (versão 1.6)

Até a 1.5, a chegada na 1ª parada abria o cartão Início das entregas, com o Iniciar as entregas e o Agora não (o M09-00 da 1.5), e sem a confirmação a primeira entrega (ou não-entrega) fechava a etapa com a hora da cerca (o M09-03 da 1.5). O cartão e os dois quadros saíram; a D-14 está reescrita em `01-produto/dominio.md`.
