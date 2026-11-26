import { seg } from '../../dados/formatos.js';
export default {
  'M13-00': () => ({ pilha: [['M04', {}], ['M12-02', { parado: true }], ['M13', {}]] }),
  'M13-01': () => ({ pilha: [['M04', {}], ['M12-02', { parado: true }], ['M13', { confirmar: true }]] }),
  // caso encerrar-travado: a parada 10 sem desfecho e a carga ainda não conferida, às 12:46
  'M13-05': ({ dia }) => ({
    pilha: [['M04', {}], ['M12-02', { parado: true }], ['M13', {}]],
    dia: { ...dia, cargaConferida: null, chegadaUo: { hora: seg('12:43'), modo: 'cerca' }, paradas: dia.paradas.map((p) => (p.n === 10 ? { ...p, entregas: p.entregas.map((e) => ({ ...e, desfecho: null, hora: null })), saida: null } : p)) },
  }),
};
