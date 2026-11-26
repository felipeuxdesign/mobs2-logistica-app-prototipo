import { seg } from '../../dados/formatos.js';
// caso ocorrencia-veiculo: rumo à parada 7, a luz do freio no painel
const base = [['M04', {}], ['M07', {}]];
export default {
  'M14-01': () => ({ pilha: [...base, ['M14-01', {}, 'tarefa']] }),
  // o relato em foco, com o teclado do iPhone
  'M14-02': () => ({ pilha: [...base, ['M14-01', { foco: 'relato' }, 'tarefa']] }),
  'M14-04': () => ({ pilha: [...base, ['M14-01', { foto: seg('09:46'), relato: 'Luz do freio acesa no painel desde a parada 6. Sigo devagar até a 7 e aguardo a torre.' }, 'tarefa']] }),
  // Fotografar, na M14-01: a câmera do painel, com o guia (C-139)
  'M14-03': () => ({ pilha: [...base, ['M14-01', { camera: true }, 'tarefa']] }),
  // a foto do painel parada pra conferir, às 09:46 (C-201)
  'M14-10': () => ({ pilha: [...base, ['M14-01', { revisao: { modo: 'conferir', h: seg('09:46') } }, 'tarefa']] }),
  // Justificar, no alerta de área (M08-05): o relato vai junto com o alerta e não apaga a infração
  'M14-09': () => ({ pilha: [['M04', {}], ['M07', {}], ['M08', {}], ['M08-05', {}], ['M14-01', { justificar: true, relato: 'A R. dos Guajajaras estava fechada pra obra. Saí pela Afonso Pena, o caminho mais curto pra fora da área.' }, 'tarefa']] }),
  'M14-05': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M14-05', hora: seg('09:47'), vista: 'M14-05.0', leitura: 'M14-05' }, toast: { tipo: 'ocorrencia', hora: seg('09:47'), ref: 'M14-05' }, toastFixo: true }]] }),
};
