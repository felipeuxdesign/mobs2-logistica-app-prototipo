const base = [['M04', {}], ['M05', {}]];
export default {
  'M05-02': () => ({ pilha: [...base, ['M05-02', {}]] }),
  // caso outro-veiculo: o V-017 no lugar do V-014
  'M05-03': () => ({ pilha: [...base, ['M05-02', { escolhido: 'V-017' }]] }),
  // o V-017 escolhido, sem hodômetro no sistema: o teclado numérico no hodômetro
  'M05-04': () => ({ pilha: [...base, ['M05-02', { escolhido: 'V-017', foco: 'hodo' }]] }),
  // caso hodometro-fora: 184.175 contra 184.075
  'M05-08': () => ({ pilha: [...base, ['M05-02', { hodo: 184175 }]] }),
  // a mesma, com o teclado na justificativa
  'M05-09': () => ({ pilha: [...base, ['M05-02', { hodo: 184175, foco: 'just' }]] }),
  // caso v017-em-viagem: com 20486 - Marcos Leal
  'M05-10': () => ({ pilha: [...base, ['M05-02', { emViagem: { c: 'V-017', com: '20486 - Marcos Leal' } }]] }),
};
