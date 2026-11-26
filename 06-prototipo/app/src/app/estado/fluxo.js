// Pra onde o app volta na execução: a tela que a etapa da rota pede (o Continuar a rota da agenda, o fim de uma ação).
import { proximaParada, pausaAberta } from './dia.js';

export function telaDaExecucao(dia) {
  if (dia.etapa === 'encerrada') return ['M13-02', {}];
  if (dia.etapa === 'encerramento') return ['M13', {}];
  if (dia.etapa === 'retorno') return dia.chegadaUo ? ['M12-02', {}] : ['M12', {}];
  if (!dia.saida) return dia.equipeConfirmada ? ['M06', {}] : dia.veiculoConfirmado ? ['M05-05', {}] : dia.preRota ? ['M05', {}] : ['M04', {}];
  if (pausaAberta(dia)) return ['M16-01', {}];
  const p = proximaParada(dia);
  if (p && p.chegada) return ['M09', { n: p.n }];
  return ['M07', {}];
}

// a pilha da execução, pra uma referência montada pelo endereço ter o voltar certo
export function pilhaDaExecucao(dia, topo) {
  const base = [['M04', {}]];
  return topo ? [...base, ...topo] : [...base, telaDaExecucao(dia)];
}

// o fim de uma ação que sai da execução e volta pra ela (o Mais ações, regra 1 da M14): a tela da rota. Nas entregas, a
// M07; na volta à UO, a M12, que é a rota dali; antes de a saída registrar, a M06, onde mora a navegação da saída. Desde
// que o Mais ações abre também da navegação (C-209), a ação pode começar em qualquer uma das três (PA-41)
export function telaDaRota(dia) {
  if (dia.etapa === 'retorno') return 'M12';
  if (!dia.saida) return 'M06';
  return 'M07';
}
