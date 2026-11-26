import { seg } from '../../dados/formatos.js';
import { diaNaHora } from '../../estado/dia.js';
// os segundos do cronômetro são os dos quadros: 00:18:24 às 11:00 e 00:36:05 às 11:18
export default {
  'M16-01': () => ({ pilha: [['M04', {}], ['M07', {}], ['M16-01', {}]], hora: seg('11:00:24') }),
  // a barra da pausa em cima da tela de deslocamento, às 11:05
  'M16-02': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M16-02', hora: seg('11:05'), vista: 'M16-02.0', leitura: 'M16-02' } }]] }),
  'M16-04': () => ({ pilha: [['M04', {}], ['M07', {}], ['M16-01', {}]], hora: seg('11:18:05') }),
  // caso pausa-fora-da-janela: às 11:31, ainda em pausa, passada a tolerância (11:25); os segundos são os do quadro
  'M16-05': () => ({ pilha: [['M04', {}], ['M07', {}], ['M16-01', {}]], dia: diaNaHora(seg('11:18')), hora: seg('11:31:10') }),
  // retomada às 11:20: a pausa fecha com 38 min e a tela de deslocamento volta, rumo à 9
  'M16-03': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M16-03', hora: seg('11:20'), vista: 'M16-03.0', leitura: 'M16-03' }, toast: { tipo: 'pausa', fim: seg('11:20'), pausa: { tipo: 'Refeição', inicio: seg('10:42'), fim: seg('11:20') }, ref: 'M16-03' }, toastFixo: true }]] }),
};
