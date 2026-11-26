// a senha de 6 caracteres com maiúscula, minúscula e número (3 de 5) e a de 9 com as cinco (o quadro mostra 9 pontos)
// a senha nova do caso, com as cinco regras: no fluxo ela já vem preenchida (PA-22)
export const SENHA_NOVA = 'Minas#226';
const base = [['M01', { senha: 'provisoria' }], ['M02', {}], ['M02-02', { parado: true }]];
const r = (local) => () => ({ pilha: [...base, ['M02-06', local]], cenario: 'primeiro-acesso' });
export default {
  'M02-06': r({}),
  // a senha em foco, com o teclado do iPhone
  'M02-07': r({ senha: 'Abcde1', teclado: 'senha' }),
  'M02-08': r({ senha: 'Minas#226', repetir: 'Minas#226', foco: 'repetir' }),
  // caso senhas-diferentes
  'M02-12': r({ senha: 'Minas#226', repetir: 'Minas#262' }),
};
