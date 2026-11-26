const base = [['M04', {}], ['M05', {}], ['M05-02', {}]];
export default {
  'M05-05': () => ({ pilha: [...base, ['M05-05', {}]] }),
  'M05-06': () => ({ pilha: [...base, ['M05-05', { marcados: ['30112', '30125'] }]] }),
  'M05-07': () => ({ pilha: [...base, ['M05-05', { marcados: [] }]] }),
};
