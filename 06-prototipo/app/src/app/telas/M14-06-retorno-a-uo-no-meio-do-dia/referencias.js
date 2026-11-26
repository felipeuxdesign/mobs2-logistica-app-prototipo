import { seg } from '../../dados/formatos.js';
// caso retorno-meio-do-dia: às 09:40, depois da parada 6; o reabastecimento; no pátio às 10:12
const base = [['M04', {}], ['M07', {}]];
export default {
  'M14-06': () => ({ pilha: [...base, ['M14-06', {}, 'tarefa']], cenario: 'retorno-no-meio-do-dia' }),
  'M14-07': () => ({ pilha: [...base, ['M14-06', { motivo: 'reabastecimento' }, 'tarefa']], cenario: 'retorno-no-meio-do-dia' }),
  'M14-08': ({ dia }) => {
    // o dia parado depois da parada 6: a 7 em diante seguem em aberto
    const d = { ...dia, paradas: dia.paradas.map((p) => (p.n >= 7 ? { ...p, chegada: null, saida: null, entregas: p.entregas.map((e) => ({ ...e, desfecho: null, hora: null })) } : p)), area: null, retornoMeio: { motivo: 'reabastecimento', inicio: seg('09:41'), chegada: seg('10:12') } };
    return { pilha: [...base, ['M14-06', { motivo: 'reabastecimento', refInicial: true }, 'tarefa']], dia: d, cenario: 'retorno-no-meio-do-dia' };
  },
};
