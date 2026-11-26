// As referências do M01: a tela com o código gravado e o usuário lembrado, e os momentos e estados pelos casos.
export const SENHA = 'senhadia01'; // dez caracteres, como o quadro (a senha nunca aparece aberta)
export default {
  // a foto do quadro: a senha vazia, com o Falta a senha. No fluxo, o login abre com ela preenchida (PA-20)
  'M01-00': () => ({ pilha: [['M01', { senha: '' }]] }),
  // o teclado na senha: o ícone e o nome encolhem e ficam lado a lado; os campos e o Entrar sobem com o teclado (PA-10)
  'M01-01': () => ({ pilha: [['M01', { senha: '', foco: 'senha' }]] }),
  'M01-02': () => ({ pilha: [['M01', { senha: SENHA, estado: 'entrando' }]] }),
  'M01-03': () => ({ pilha: [['M01', { senha: SENHA, estado: 'credencial' }]] }),
  // caso codigo-nao-encontrado: o aparelho sem código gravado e o LOGMINAS-1 digitado
  'M01-04': () => ({ pilha: [['M01', { empresa: 'LOGMINAS-1', usuario: '', senha: '', erroEmpresa: true }]] }),
  // caso login-sem-rede
  'M01-05': () => ({ pilha: [['M01', { senha: SENHA, estado: 'sem-rede' }]], mundo: { rede: false } }),
};
