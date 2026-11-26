// o reenvio de cada quadro: 0:30, 0:21, 0:17 e 0:12; o 461027 do mock e o 461072 do caso codigo-errado
const base = [['M01', { senha: 'provisoria' }], ['M02', {}]];
const r = (local) => () => ({ pilha: [...base, ['M02-02', { parado: true, ...local }]], cenario: 'primeiro-acesso' });
export default {
  'M02-02': r({ restante: 30 }),
  'M02-03': r({ digitos: '461', restante: 21 }),
  'M02-04': r({ digitos: '461027', estado: 'conferindo', restante: 17 }),
  'M02-10': r({ digitos: '461072', estado: 'erro', tentativas: 2, restante: 12 }),
  'M02-11': r({ estado: 'travado', tentativas: 0 }),
  'M02-05': r({ restante: 0 }),
};
