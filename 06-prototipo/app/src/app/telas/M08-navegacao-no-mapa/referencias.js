// cada referência da navegação: a hora do quadro, o dia naquela hora e a vista do quadro enquanto nada anda
import { seg } from '../../dados/formatos.js';
import { relogio } from '../../dados/mock.js';
import { diaNaHora } from '../../estado/dia.js';
const nav = (ref, mundo, local = {}, horaDoDia) => () => ({
  dia: horaDoDia ? diaNaHora(seg(horaDoDia)) : undefined,
  pilha: [['M04', {}], ['M07', {}], ['M08', { refInicial: { ref, hora: seg(relogio[ref]), vista: `${ref}.0` }, ...local }]],
  mundo,
});
export default {
  'M08-00': nav('M08-00'),
  'M08-02': nav('M08-02'),
  'M08-03': nav('M08-03'),
  // a chegada na cerca da 1ª parada às 07:05: o cartão de sempre, com o km ocioso fechado (C-99)
  'M08-15': nav('M08-15'),
  'M08-07': nav('M08-07', { naArea: true }),
  'M08-01': nav('M08-01'),
  'M08-04': nav('M08-04'),
  // caso nav-sem-gps: a última posição às 11:23
  'M08-08': nav('M08-08', { gps: false, gpsHora: seg('11:23') }),
  // caso rede-caiu: das 12:05 às 12:20
  'M08-09': nav('M08-09', { rede: false }),
  // caso volta-fora-da-janela: às 12:53, a 4,0 km do CD Barreiro, a janela fechou às 12:50 com a tolerância
  // (o dia da volta antes da chegada: no dia da R-014, às 12:53 ele já chegou)
  'M08-10': nav('M08-10', undefined, { foraDaJanela: true }, relogio['M08-04']),
  // caso desvio-de-rota: às 08:54, saindo do caminho entre a 5 e a 6
  'M08-11': nav('M08-11', undefined, { recalculando: true }),
  // caso via-sem-limite: o serviço de limite não tem a via (limite_kmh null em app.json)
  'M08-12': nav('M08-12'),
};
