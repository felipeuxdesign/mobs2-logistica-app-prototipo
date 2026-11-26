import { seg } from '../../dados/formatos.js';
// a folha por cima da tela de deslocamento, às 10:41, rumo à parada 9
export default {
  'M14-00': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M14-00', hora: seg('10:41'), vista: 'M14-00.0' } }], ['M14', {}, 'folha']] }),
};
