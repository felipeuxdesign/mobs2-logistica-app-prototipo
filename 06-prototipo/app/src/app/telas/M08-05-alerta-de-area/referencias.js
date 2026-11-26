// o alerta aberto pela faixa da navegação (M08-07): às 10:21 dentro da A-01; às 10:22, já fora
const pilha = (ref) => [['M04', {}], ['M07', {}], ['M08', {}], ['M08-05', { refInicial: ref }]];
export default {
  'M08-05': () => ({ pilha: pilha('M08-05'), mundo: { naArea: true } }),
  'M08-06': () => ({ pilha: pilha('M08-06') }),
};
