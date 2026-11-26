import { seg } from '../../dados/formatos.js';
const base = [['M04', {}]];
const vazio = (dia) => ({ ...dia, checklist: [false, false] });
export default {
  'M06-00': ({ dia }) => ({ pilha: [...base, ['M06', {}]], dia: vazio(dia) }),
  'M06-01': () => ({ pilha: [...base, ['M06', {}]] }),
  'M06-02': ({ dia }) => ({ pilha: [...base, ['M06', { refInicial: { ref: 'M06-02', hora: seg('06:41'), vista: 'M06-02.0' } }]], dia: { ...dia, deslocamento: true } }),
  'M06-03': ({ dia }) => ({ pilha: [...base, ['M06', { refInicial: { ref: 'M06-03', hora: seg('06:42'), vista: 'M06-03.0' } }]], dia: { ...dia, deslocamento: true } }),
  // caso saida-sem-gps: a saída manual, com o diálogo
  'M06-04': ({ dia }) => ({ pilha: [...base, ['M06', { manual: true }]], dia: { ...dia, saida: null, deslocamento: false, status: 'nao_iniciada' }, mundo: { gps: false } }),
};
