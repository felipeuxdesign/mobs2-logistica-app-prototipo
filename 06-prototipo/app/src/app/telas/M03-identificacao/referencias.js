// o telefone do cadastro, digitado aberto (formatos.md): (31) 99734-4408; o que não confere termina em 4480
export const TELEFONE = '(31) 99734-4408';
export default {
  'M03-00': () => ({ pilha: [['M01', {}], ['M03', { telefone: '(31) 99734-4408', foco: 'telefone' }]], cenario: 'esqueci-a-senha' }),
  // caso recuperar-dados-nao-conferem
  'M03-04': () => ({ pilha: [['M01', {}], ['M03', { telefone: '(31) 99734-4480', erro: true }]], cenario: 'esqueci-a-senha' }),
};
