// o código errado do caso: 730158 (a ficha da M03-01)
const base = [['M01', {}], ['M03', { telefone: '(31) 99734-4408' }]];
export default {
  'M03-01': () => ({ pilha: [...base, ['M03-01', { parado: true, restante: 30 }]], cenario: 'esqueci-a-senha' }),
  'M03-05': () => ({ pilha: [...base, ['M03-01', { parado: true, digitos: '730158', estado: 'erro', tentativas: 2, restante: 9 }]], cenario: 'esqueci-a-senha' }),
};
