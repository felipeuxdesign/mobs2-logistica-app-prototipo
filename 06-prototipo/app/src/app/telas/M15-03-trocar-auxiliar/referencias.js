import { seg } from '../../dados/formatos.js';
import { MOCK } from '../../dados/mock.js';
// caso troca-auxiliar: os auxiliares do CD Barreiro e onde estão em 17/09, às 10:10
const base = [['M04', {}], ['M07', {}]];
// quem entra: o primeiro livre que não está na viagem (o mesmo que a M15-03 já marca)
const entra = (dia) => MOCK.app.auxiliares.find((a) => a.ok && !dia.auxiliares.includes(a.m)).m;
export default {
  'M15-03': () => ({ pilha: [...base, ['M15-03', {}, 'tarefa']] }),
  'M15-08': () => ({ pilha: [...base, ['M15-03', { entra: 'sem' }, 'tarefa']] }),
  // Trocar: de volta ao deslocamento, rumo à parada 8, com o toast e a equipe nova
  'M15-04': ({ dia }) => {
    const m = entra(dia);
    return {
      pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M15-04', hora: seg('10:10'), vista: 'M15-04.0', leitura: 'M15-04' }, toast: { tipo: 'troca-auxiliar', hora: seg('10:10'), auxiliar: m, ref: 'M15-04' }, toastFixo: true }]],
      dia: { ...dia, auxiliares: [m, ...dia.auxiliares.slice(1)] },
    };
  },
};
