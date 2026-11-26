const base = [['M01', {}], ['M03', { telefone: '(31) 99734-4408' }], ['M03-01', { parado: true }]];
export default {
  'M03-02': () => ({ pilha: [...base, ['M03-02', { senha: 'Minas#226', repetir: 'Minas#226', foco: 'repetir' }]], cenario: 'esqueci-a-senha' }),
  // de volta ao login, com o toast da senha alterada (fica à vista no quadro)
  'M03-03': () => ({ pilha: [['M01', { toast: 'senha-alterada', toastFixo: true, senha: '' }]], cenario: 'esqueci-a-senha' }),
};
