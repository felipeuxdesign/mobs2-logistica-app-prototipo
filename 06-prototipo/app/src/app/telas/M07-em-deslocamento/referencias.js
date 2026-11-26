import { seg } from '../../dados/formatos.js';
import { relogio } from '../../dados/mock.js';
const r = (ref, extra = {}) => ({ refInicial: { ref, hora: seg(relogio[ref]), vista: `${ref}.0` }, ...extra });
export default {
  'M07-00': () => ({ pilha: [['M04', {}], ['M07', r('M07-00')]] }),
  // V-014 a 600 m da parada 9 às 11:26: o Cheguei pede confirmação
  'M07-01': () => ({ pilha: [['M04', {}], ['M07', r('M07-01', { longe: { distancia: 600 } })]] }),
  'M07-06': () => ({ pilha: [['M04', {}], ['M07', r('M07-06')]] }),
  // caso antes-da-refeicao: às 10:41, saindo da 8, a refeição prevista das 10:45 às 11:15 antes da chegada na 9 (C-146)
  'M07-08': () => ({ pilha: [['M04', {}], ['M07', r('M07-08')]] }),
  // caso parado-perto-da-refeicao: às 10:44, parado, sem a pausa começada: a faixa da refeição (C-147)
  'M07-09': ({ dia }) => ({ pilha: [['M04', {}], ['M07', r('M07-09')]], dia: { ...dia, pausas: [] } }),
};
