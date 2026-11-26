// o Perfil sobe por cima da agenda, com véu
import { H } from '../../estado/dia.js';
const filaNoAparelho = (dia) => ({
  ...dia,
  fila: [
    { id: 'e1', t: 'Encerramento da rota', h: H.encerrada, sub: '17 de 18 entregas · 141,8 km', st: 'aparelho' },
    { id: 'e2', t: 'Chegada na UO', h: H.chegadaUo, sub: 'cerca da portaria do CD Barreiro', st: 'aparelho' },
  ],
});
export default {
  'M04-03': () => ({ pilha: [['M04', {}], ['M04-03', {}, 'folha']] }),
  'M04-04': () => ({ pilha: [['M04', {}], ['M04-03', {}, 'folha']], aparencia: 'escuro' }),
  'M04-05': () => ({ pilha: [['M04', {}], ['M04-03', { confirmar: true }, 'folha']] }),
  'M04-18': () => ({ pilha: [['M04', {}], ['M04-03', {}, 'folha']] }),
  // caso encerrar-offline: a rota encerrada sem rede, com 2 registros no aparelho
  'M04-19': ({ dia }) => ({ pilha: [['M04', {}], ['M04-03', {}, 'folha']], dia: filaNoAparelho(dia), mundo: { rede: false } }),
};
