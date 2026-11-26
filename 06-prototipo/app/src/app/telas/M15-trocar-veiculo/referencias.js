import { seg } from '../../dados/formatos.js';
// caso troca-veiculo: depois da pausa; os VUC 3/4 livres no CD Barreiro
const base = [['M04', {}], ['M07', {}]];
export default {
  'M15-00': () => ({ pilha: [...base, ['M15', {}, 'tarefa']] }),
  'M15-01': () => ({ pilha: [...base, ['M15', { motivo: 'Pane mecânica', novo: 'V-017', hodo: 184203 }, 'tarefa']] }),
  'M15-02': ({ dia }) => ({
    pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M15-02', hora: seg('11:24'), vista: 'M15-02.0', leitura: 'M15-02' }, toast: { tipo: 'troca-veiculo', hora: seg('11:24'), veiculo: 'V-017', ref: 'M15-02' }, toastFixo: true }]],
    dia: { ...dia, veiculo: 'V-017' },
  }),
};
