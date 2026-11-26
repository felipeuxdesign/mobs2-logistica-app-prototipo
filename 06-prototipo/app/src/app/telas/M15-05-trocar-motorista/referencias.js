import { seg } from '../../dados/formatos.js';
// caso troca-motorista: 20461 - Josué Martins assume depois da parada 9 (a senha tem 8 caracteres, como o quadro)
const base = [['M04', {}], ['M07', {}]];
export default {
  'M15-05': () => ({ pilha: [...base, ['M15-05', { usuario: 'josue.martins', senha: 'jm-20461' }, 'tarefa']] }),
  // a senha em foco, com o teclado do iPhone
  'M15-06': () => ({ pilha: [...base, ['M15-05', { usuario: 'josue.martins', senha: 'jm-20461', foco: 'senha' }, 'tarefa']] }),
  'M15-09': () => ({ pilha: [...base, ['M15-05', { usuario: 'josue.martins', senha: 'jm-20416', erro: true }, 'tarefa']] }),
  'M15-07': ({ dia }) => ({
    pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M15-07', hora: seg('11:43'), vista: 'M15-07.0', leitura: 'M15-07' }, toast: { tipo: 'troca-motorista', hora: seg('11:43'), rota: 'R-014', antes: '20418', ref: 'M15-07' }, toastFixo: true }]],
    dia: { ...dia, motorista: '20461' },
  }),
};
