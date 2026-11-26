// a fila do dia: às 12:12 sem rede (2 no aparelho), às 12:20 enviando, às 12:21 tudo enviado; o caso fila-falhou às 12:22
export default {
  'M17-00': () => ({ pilha: [['M04', {}], ['M12', {}], ['M17', {}]], mundo: { rede: false } }),
  'M17-01': () => ({ pilha: [['M04', {}], ['M12', {}], ['M17', {}]] }),
  'M17-02': () => ({ pilha: [['M04', {}], ['M12', {}], ['M17', {}]] }),
  'M17-03': ({ dia }) => {
    let primeiro = true;
    const fila = dia.fila.map((f) => {
      if (f.h < 12 * 3600 + 5 * 60) return f;
      const r = { ...f, st: primeiro ? 'falhou' : 'aparelho', fixo: primeiro };
      primeiro = false;
      return r;
    });
    return { pilha: [['M04', {}], ['M12', {}], ['M17', {}]], dia: { ...dia, fila } };
  },
};
