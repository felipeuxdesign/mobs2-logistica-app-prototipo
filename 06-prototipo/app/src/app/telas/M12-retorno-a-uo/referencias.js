import { seg } from '../../dados/formatos.js';
import { diaNaHora } from '../../estado/dia.js';
const HORA = { 'M12-00': '12:22', 'M12-01': '12:43', 'M12-05': '12:42', 'M12-04': '12:09', 'M12-06': '13:01' };
const r = (ref) => ({ refInicial: { ref, hora: seg(HORA[ref]), vista: `${ref}.0` } });
export default {
  'M12-00': () => ({ pilha: [['M04', {}], ['M12', r('M12-00')]] }),
  'M12-01': () => ({ pilha: [['M04', {}], ['M12', r('M12-01')]] }),
  // caso chegada-sem-gps: o último sinal às 12:40
  'M12-05': () => ({ pilha: [['M04', {}], ['M12', { ...r('M12-05'), semGps: true }]], mundo: { gps: false, gpsHora: seg('12:40') } }),
  // caso rede-caiu: a entrega da parada 10 (12:06) e a saída (12:09) no aparelho; a rede volta às 12:20
  'M12-04': () => ({ pilha: [['M04', {}], ['M12', r('M12-04')]], mundo: { rede: false } }),
  // caso volta-fora-da-janela: a chegada na cerca às 13:01, com a janela fechada às 12:50 (12:40 e a tolerância); o dia
  // é o da chegada, antes da conferência
  'M12-06': () => {
    const dia = diaNaHora(seg(HORA['M12-01']));
    return { pilha: [['M04', {}], ['M12', r('M12-06')]], dia: { ...dia, chegadaUo: { ...dia.chegadaUo, hora: seg('13:01') } } };
  },
};
