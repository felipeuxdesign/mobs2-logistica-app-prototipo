import { H } from '../../estado/dia.js';
const filaNoAparelho = (dia) => ({
  ...dia,
  fila: [
    { id: 'e1', t: 'Chegada na UO', h: H.chegadaUo, sub: 'cerca da portaria do CD Barreiro', st: 'aparelho' },
    { id: 'e2', t: 'Rota encerrada', h: H.encerrada, sub: '17 de 18 entregas · 141,8 km', st: 'aparelho' },
  ],
});
export default {
  'M13-02': () => ({ pilha: [['M13-02', {}]] }),
  'M13-03': () => ({ pilha: [['M13-02', { linha: true }]] }),
  // As 10 paradas, no resumo, ou o toque no mapa do dia
  'M13-04': () => ({ pilha: [['M13-02', { paradas: true }]] }),
  // caso encerrar-offline: 2 registros no aparelho
  'M13-06': ({ dia }) => ({ pilha: [['M13-02', {}]], dia: filaNoAparelho(dia), mundo: { rede: false } }),
};
