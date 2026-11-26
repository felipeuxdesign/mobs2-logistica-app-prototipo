import { seg } from '../../dados/formatos.js';
// a parada 3 às 08:07: a PED-88206 entregue às 08:06 e a PED-88207 a registrar
const base = [['M04', {}], ['M07', {}], ['M09', { n: 3 }]];
const n19 = (local) => () => ({ pilha: [...base, ['M11', { n: 3, pedido: 'PED-88207', ...local }, 'tarefa']] });
export default {
  'M11-00': n19({}),
  // a busca em foco, com o teclado do iPhone
  'M11-01': n19({ busca: 'aus', foco: 'busca' }),
  'M11-02': n19({ motivo: 'cliente-ausente' }),
  'M11-06': n19({ motivo: 'cliente-ausente', fotos: { situacao: seg('08:09'), fachada: seg('08:09') }, observacao: 'Portão fechado, ninguém atendeu o interfone.' }),
  // a mesma, com o teclado na observação
  'M11-05': n19({ motivo: 'cliente-ausente', fotos: { situacao: seg('08:09'), fachada: seg('08:09') }, observacao: 'Portão fechado, ninguém atendeu o interfone.', foco: 'obs' }),
  // Situação e Fachada, na M11-02: a câmera de cada uma, com o guia (C-139)
  'M11-03': n19({ motivo: 'cliente-ausente', camera: 'situacao' }),
  'M11-04': n19({ motivo: 'cliente-ausente', camera: 'fachada' }),
  // a foto de cada uma parada pra conferir, às 08:09 (C-201): a situação, e a fachada com a situação já tirada
  'M11-12': n19({ motivo: 'cliente-ausente', revisao: { k: 'situacao', modo: 'conferir', h: seg('08:09') } }),
  'M11-13': n19({ motivo: 'cliente-ausente', fotos: { situacao: seg('08:09') }, revisao: { k: 'fachada', modo: 'conferir', h: seg('08:09') } }),
  // caso motivo-sem-foto: a parada 10 às 12:03, passada da janela (M09-05), e o cliente recusa
  'M11-08': () => ({ pilha: [['M04', {}], ['M07', {}], ['M09', { n: 10 }], ['M11', { n: 10, pedido: 'PED-88231', motivo: 'janela-de-entrega-estourada' }, 'tarefa']] }),
  // registrado às 08:09: a M07 rumo à parada 4, com o toast
  'M11-07': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M11-07', hora: seg('08:09'), vista: 'M11-07.0', leitura: 'M11-07' }, toast: { tipo: 'nao-entrega', pedido: 'PED-88207', ref: 'M11-07' }, toastFixo: true }]] }),
  // caso parada-inteira-nao-entregue: a parada 9 às 11:33, os dois pedidos marcados (M11-09) e, com o motivo, recolhidos
  'M11-09': () => ({ pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9 }], ['M11', { n: 9, parada: true }, 'tarefa']] }),
  'M11-10': () => ({ pilha: [['M04', {}], ['M07', {}], ['M09', { n: 9 }], ['M11', { n: 9, parada: true, motivo: 'estabelecimento-fechado', fotos: { situacao: seg('11:33'), fachada: seg('11:33') }, observacao: 'Portas fechadas, sem aviso na fachada.' }, 'tarefa']] }),
  // registrada às 11:33: a M07 rumo à parada 10, com o toast das duas não-entregas
  'M11-11': ({ dia }) => ({
    pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M11-11', hora: seg('11:33'), vista: 'M11-11.0', leitura: 'M11-11' }, toast: { tipo: 'nao-entregas', k: 2, ref: 'M11-11' }, toastFixo: true }]],
    dia: { ...dia, paradas: dia.paradas.map((p) => (p.n !== 9 ? p : { ...p, entregas: p.entregas.map((e) => ({ ...e, desfecho: 'nao_entregue', hora: seg('11:33'), motivo: 'estabelecimento-fechado', fotos: ['situacao', 'fachada'] })), saida: seg('11:33') })) },
  }),
};
