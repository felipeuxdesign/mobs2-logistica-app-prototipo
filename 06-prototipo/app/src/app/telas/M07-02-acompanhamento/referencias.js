import { EMBARCADO } from '../../dados/mock.js';
import { seg } from '../../dados/formatos.js';
const base = [['M04', {}], ['M07', {}]];
// caso coleta-pelo-embarcado: a parada 4 fechada pelo embarcado, as três entregas na hora do caso
const peloEmbarcado = (dia, n) => {
  const h = seg(EMBARCADO.paradas[n].fechou);
  return { ...dia, paradas: dia.paradas.map((p) => (p.n !== n ? p : { ...p, entregas: p.entregas.map((e) => ({ ...e, desfecho: 'entregue', hora: h, origem: 'embarcado', canhoto: false, assinatura: false })) })) };
};
export default {
  'M07-02': () => ({ pilha: [...base, ['M07-02', { refInicial: 'M07-02.0' }]] }),
  'M07-03': () => ({ pilha: [...base, ['M07-02', { altura: 196, refInicial: 'M07-03.0' }]] }),
  'M07-04': () => ({ pilha: [...base, ['M07-02', { altura: 736, refInicial: 'M07-04.0' }]] }),
  // a parada 3 tocada no mapa: o mapa centra nela e a lista abre a linha dela
  'M07-05': () => ({ pilha: [...base, ['M07-02', { aberta: 3, altura: 430, refInicial: 'M07-05.0' }]] }),
  // a folha cheia da M07-04 (o mapa é o mesmo), com a marca na parada 4
  'M07-07': ({ dia }) => ({ pilha: [...base, ['M07-02', { altura: 736, refInicial: 'M07-07.0' }]], dia: peloEmbarcado(dia, 4) }),
  // o Voltar da parada 9, às 11:32: a lista no meio, com a 9 em destaque (C-145)
  'M07-10': () => ({ pilha: [['M04', {}], ['M07-02', { naParada: 9, refInicial: 'M07-10.0' }]] }),
};
