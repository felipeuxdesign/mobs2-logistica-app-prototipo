import { seg } from '../../dados/formatos.js';
import { EMBARCADO } from '../../dados/mock.js';
export default {
  'M09-00': () => ({ pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9, refInicial: 'M09-00.0' }]] }),
  // caso chegada-fora-da-cerca: 600 m, às 11:26
  'M09-02': ({ dia }) => ({
    pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9, refInicial: 'M09-02.0' }]],
    dia: { ...dia, paradas: dia.paradas.map((p) => (p.n === 9 ? { ...p, chegada: { hora: seg('11:26'), modo: 'longe', distancia_m: 600 } } : p)) },
  }),
  // PED-88228 entregue às 11:36; PED-88229 a fazer
  'M09-01': ({ dia }) => ({
    pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9, refInicial: 'M09-01.0' }]],
    dia: { ...dia, paradas: dia.paradas.map((p) => (p.n === 9 ? { ...p, entregas: p.entregas.map((e, i) => (i === 0 ? { ...e, desfecho: 'entregue', hora: seg('11:36'), canhoto: true, assinatura: true } : e)) } : p)) },
  }),
  'M09-03': () => ({ pilha: [['M04', {}], ['M07', {}], ['M09', { n: 10, refInicial: 'M09-03.0' }]] }),
  // caso coleta-pelo-embarcado: a parada 9 chegou às 11:31 e o embarcado fechou às 11:34, as duas entregas sem evidência
  'M09-04': ({ dia }) => {
    const c = EMBARCADO.paradas[9];
    return {
      pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9, refInicial: 'M09-04.0' }]],
      dia: { ...dia, paradas: dia.paradas.map((p) => (p.n !== 9 ? p : {
        ...p, chegada: { hora: seg(c.chegou), modo: 'cerca' },
        entregas: p.entregas.map((e) => ({ ...e, desfecho: 'entregue', hora: seg(c.fechou), origem: 'embarcado', canhoto: false, assinatura: false })),
      })) },
    };
  },
};
