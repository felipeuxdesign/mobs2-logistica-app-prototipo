import { seg } from '../../dados/formatos.js';
// a folha por cima da tela de deslocamento, às 10:42, rumo à parada 9
export default {
  'M16-00': ({ dia }) => ({ dia: { ...dia, pausas: [] }, pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M16-00', hora: seg('10:42'), vista: 'M16-00.0' } }], ['M16', {}, 'folha']] }),
};
