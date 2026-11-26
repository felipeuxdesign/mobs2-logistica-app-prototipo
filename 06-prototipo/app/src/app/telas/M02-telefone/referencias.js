const base = [['M01', { senha: 'provisoria' }]];
export default {
  'M02-00': () => ({ pilha: [...base, ['M02', {}]], cenario: 'primeiro-acesso' }),
  'M02-01': () => ({ pilha: [...base, ['M02', { enviando: true }]], cenario: 'primeiro-acesso' }),
  // caso sem-telefone-no-cadastro
  'M02-09': () => ({ pilha: [...base, ['M02', { semTelefone: true }]], cenario: 'primeiro-acesso' }),
};
