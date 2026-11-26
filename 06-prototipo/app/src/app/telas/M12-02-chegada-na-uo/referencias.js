export default {
  'M12-02': () => ({ pilha: [['M04', {}], ['M12-02', { parado: true }]] }),
  'M12-03': () => ({ pilha: [['M04', {}], ['M12-02', { parado: true, toast: true, toastFixo: true }]] }),
  // caso nada-a-devolver: as 18 entregas feitas, nenhuma carga volta pra UO
  'M12-07': ({ dia }) => ({
    pilha: [['M04', {}], ['M12-02', { parado: true }]],
    dia: { ...dia, paradas: dia.paradas.map((p) => ({ ...p, entregas: p.entregas.map((e) => (e.desfecho === 'nao_entregue' ? { ...e, desfecho: 'entregue', motivo: null, fotos: null } : e)) })) },
  }),
};
