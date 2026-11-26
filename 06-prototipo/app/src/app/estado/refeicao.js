// A refeição prevista da rota no cartão da próxima parada (C-146, C-147). A previsão é só de direção: o chip de distância
// e tempo conta o veículo andando; com a pausa prevista antes da chegada, entra o chip da refeição, e a hora da chegada já
// conta com ela (M07-08). Parado, de 10 min antes da pausa prevista até o fim da janela dela, o cartão troca o chip pela
// faixa da refeição, com o Iniciar pausa (M07-09). Andando, a faixa não aparece; depois da pausa feita, nem um nem outro.
// Parado é o que o mundo diz: o veículo do dia (o realizado do mock) não anda no próximo minuto (PA-34).
import { MOCK, navegacao as NAV } from '../dados/mock.js';
import { seg, minutos } from '../dados/formatos.js';
import { kmNaHora } from '../mapa/geo.js';
import { pausaAberta } from './dia.js';

const [INI, FIM] = MOCK.app.previsto.pausa.map(seg);
const PREVISTA_MIN = MOCK.app.pausa.prevista_min;

// o veículo do mundo está parado: nada anda no minuto seguinte (menos de 3 m)
export const parado = (hora) => kmNaHora(hora + 60) - kmNaHora(hora) < 0.003;

export function refeicaoNaRota(dia, hora, leitura, ref) {
  const nada = { chip: null, faixa: null, faltam: null };
  if (!dia || pausaAberta(dia)) return nada;
  if (dia.pausas.some((p) => p.tipo === 'Refeição' && p.fim != null)) return nada;
  const alvo = leitura?.alvo;
  const chega = leitura?.chega ? seg(leitura.chega) : alvo?.chega;
  if (alvo && alvo.tipo !== 'parada') return nada;
  // a pausa prevista ainda está à frente, e começa antes da chegada
  if (!(FIM > hora && INI < (chega ?? Infinity))) return nada;
  const janela = { inicio: MOCK.app.previsto.pausa[0], fim: MOCK.app.previsto.pausa[1] };
  const faixa = parado(hora) && hora >= INI - 600 && hora <= FIM ? { ...janela, min: minutos(PREVISTA_MIN) } : null;
  // numa referência, o que falta é o do mock (já sem a refeição); fora dela, o tempo até a chegada menos a refeição
  const base = ref ? NAV[ref] : null;
  let faltam = null;
  if (!(base && base.faltam_min != null) && chega != null) {
    const total = Math.max(0, Math.ceil((chega - hora) / 60));
    faltam = Math.max(0, total - Math.round((FIM - Math.max(hora, INI)) / 60));
  }
  return { chip: janela, faixa, faltam };
}
