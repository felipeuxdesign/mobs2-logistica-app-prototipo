export default {
  'M04-00': () => ({ pilha: [['M04', {}]] }),
  'M04-01': () => ({ pilha: [['M04', {}]] }),
  'M04-02': () => ({ pilha: [['M04', {}]] }),
  // caso rede-caiu: às 12:12, a entrega e a saída da parada 10 no aparelho
  'M04-06': () => ({ pilha: [['M04', {}]], mundo: { rede: false } }),
  // a programação de 21/09 ainda não gerada (programacao.json)
  'M04-07': () => ({ pilha: [['M04', { estado: 'sem-rota', data: '2026-09-21' }]] }),
  'M04-08': () => ({ pilha: [['M04', { estado: 'carregando' }]] }),
  // caso viagem-ja-assumida: 20486 - Marcos Leal desde 06:20
  'M04-09': () => ({ pilha: [['M04', { estado: 'assumida' }]] }),
  // casos agenda-tres-rotas e agenda-cinco-rotas (app.json, agendas): só estados; o caminho segue com a R-014
  'M04-10': () => ({ pilha: [['M04', { agenda: 'agenda-tres-rotas' }]] }),
  'M04-11': () => ({ pilha: [['M04', { agenda: 'agenda-cinco-rotas' }]] }),
  // a M04-11 rolada até o fim: no ?ref=, a lista abre no fim
  'M04-12': () => ({ pilha: [['M04', { agenda: 'agenda-cinco-rotas', rolada: true }]] }),
  // caso agenda-reprogramada: a escala de 18/09, o V-014 na revisão e a R-014 no V-019
  'M04-14': () => ({ pilha: [['M04', { agenda: 'agenda-reprogramada' }]] }),
  // caso rota-cancelada: a R-031 vista por 20433 - Douglas Pinto, cancelada às 11:20, sem o motivo
  'M04-15': () => ({ pilha: [['M04', { agenda: 'rota-cancelada' }]] }),
  // caso sem-localizacao: a permissão negada no celular
  'M04-16': () => ({ pilha: [['M04', { estado: 'sem-localizacao' }]] }),
  // caso agenda-erro: o sistema não respondeu
  'M04-17': () => ({ pilha: [['M04', { estado: 'erro' }]] }),
  // caso coleta-pelo-embarcado: a R-014 publicada com o selo da coleta pelo embarcado
  'M04-20': ({ dia }) => ({ pilha: [['M04', {}]], dia: { ...dia, coleta: 'embarcado' } }),
};
