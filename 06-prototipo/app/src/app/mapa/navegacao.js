// O que a navegação e o cartão da próxima parada mostram (PA-07): em cada referência, o de app.json (navegacao), que é
// o que o quadro mostra; entre duas referências, sai da posição: a manobra e a distância pela geometria do dia, a chegada
// e o que falta pelas âncoras de tempo, e o limite da via o do quadro mais perto no tempo. A distância que a tela escreve
// é a da geometria escalada na ida e na volta, e só nelas (C-111, distanciaNaTela).
import { MOCK, navegacao as NAV, relogio, paradas as PARADAS } from '../dados/mock.js';
import { seg } from '../dados/formatos.js';
import { kmNaHora, pontoNoKm, rumoNoKm, trecho, KM_DA_CHEGADA, metrosDoKm, PARADAS_GEO, UO, velocidadeNaHora, kmTotal } from './geo.js';
import rotulos from './vistas/rotulos.json';

// o alvo da perna: a próxima parada, ou a UO na volta
export function alvoDaPerna(dia) {
  const p = dia.paradas.find((x) => !x.entregas.every((e) => e.desfecho));
  if (p) {
    const m = PARADAS.find((x) => x.n === p.n);
    return { tipo: 'parada', n: p.n, nome: m.nome, rotulo: `Parada ${p.n} · ${m.nome}`, km: KM_DA_CHEGADA[p.n], chega: seg(m.chegada), pino: PARADAS_GEO[p.n].pinoXy, entregas: m.entregas, janela: m.janela };
  }
  return { tipo: 'uo', nome: UO.nome, rotulo: `${UO.nome} · retorno à UO`, km: KM_DA_CHEGADA.UO, chega: seg(MOCK.app.chegada_uo), pino: UO.xy };
}

// A distância na tela (C-111; 05-recursos/mapa/mapa.md e disp_km em fonte/aday.py). O km da geometria só desenha: o que
// a tela escreve (o que falta e a distância da manobra) é escalado pra fechar no mock, na ida e na volta. A ida conta de
// onde a linha cruza a cerca da UO (0,130 km depois da portaria, onde a saída registra às 06:42 com 9,2 km pela frente):
// dali à parada 1, cada km da linha vale 9,2 / 1,836 na tela; no pátio, antes da cerca, 9,2 mais o metro de verdade até
// ela. A volta vale 10,4 / 9,696. O resto do dia, o km da linha. A manobra é o que falta agora menos o que vai faltar nela.
const CERCA_DA_UO_KM = 0.130;
const kmDaLinha = (km) => metrosDoKm(km) / 1000;
const IDA = { linha: kmDaLinha(KM_DA_CHEGADA[1]) - kmDaLinha(CERCA_DA_UO_KM), tela: MOCK.app.km.ocioso_ida };
const VOLTA = { linha: kmDaLinha(kmTotal) - kmDaLinha(KM_DA_CHEGADA[10]), tela: MOCK.app.km.ocioso_volta };
const pernaDe = (alvo) => (alvo.tipo === 'uo' ? 'volta' : alvo.n === 1 ? 'ida' : null);
// o km que a pessoa lê pra `falta` km de linha ainda pela frente na perna
function kmNaTela(perna, falta) {
  if (perna === 'ida') return falta > IDA.linha ? IDA.tela + (falta - IDA.linha) : falta * (IDA.tela / IDA.linha);
  if (perna === 'volta') return falta * (VOLTA.tela / VOLTA.linha);
  return falta;
}
// o que falta até o alvo e até a manobra, em metros, como a tela escreve
export function distanciaNaTela(alvo, km, manobraM = null) {
  const perna = pernaDe(alvo);
  const falta = Math.max(0, kmDaLinha(alvo.km) - kmDaLinha(km));
  const restante = kmNaTela(perna, falta) * 1000;
  if (manobraM == null) return { restante };
  return { restante, manobra: restante - kmNaTela(perna, Math.max(0, falta - manobraM / 1000)) * 1000 };
}

const ICONE_DO_DEPOIS = (t) => {
  if (!t) return null;
  if (t.startsWith('Depois, a parada')) return 'map-pin';
  if (t.startsWith('A área proibida')) return 'log-out';
  if (t.startsWith('Depois, a portaria')) return 'warehouse';
  if (t.startsWith('Siga')) return 'route';
  return 'corner-up-left';
};

// os estados de um caso que não é o dia da R-014 (o fora da janela, o Recalculando, a via sem limite) não emprestam a
// velocidade nem o limite pra perna que anda
const FORA_DO_DIA = ['M08-10', 'M08-11', 'M08-12'];
// as referências com leitura de navegação, por hora (pra achar a mais perto no tempo)
const LEITURAS = Object.entries(NAV)
  .filter(([k, v]) => k !== '_sobre' && !FORA_DO_DIA.includes(k) && v.manobra && v.manobra.distancia_m != null)
  .map(([k, v]) => ({ ref: k, t: seg(relogio[k]), ...v }));

// as manobras que os quadros do dia já dizem, por perna: o que vai faltar quando o veículo chegar nelas (o que falta no
// quadro menos a distância da manobra). Entre dois quadros, a manobra é o que falta agora menos isso (C-111): a mesma
// conta da tela, sem depender de onde a geometria acha a curva
const MANOBRAS_DO_DIA = LEITURAS
  .filter((x) => x.alvo && x.restante_m != null)
  .map((x) => ({ alvo: x.alvo, naManobra: x.restante_m - x.manobra.distancia_m, rua: x.manobra.rua, glifo: x.manobra.glifo, depois: /^(Depois|Siga)/.test(x.manobra.depois ?? '') ? x.manobra.depois : null }));
function manobraConhecida(alvo, restante) {
  const adiante = MANOBRAS_DO_DIA.filter((x) => x.alvo === alvo.rotulo && x.naManobra < restante - 5);
  return adiante.length ? adiante.reduce((a, b) => (b.naManobra > a.naManobra ? b : a)) : null;
}

function nomeDaRuaPerto(xy, raioM = 70) {
  let melhor = null, d0 = Infinity;
  for (const r of rotulos) {
    if (r.papel !== 'nome' && r.papel !== 'nome-forte') continue;
    const d = (Math.hypot(r.x - xy[0], r.y - xy[1]) / 64) * 1000;
    if (d < raioM && d < d0) { d0 = d; melhor = r.t; }
  }
  return melhor;
}

const lado = (a, b) => (b - a + 540) % 360 - 180; // a diferença de rumo, de -180 a 180 (positivo é à direita)
function glifoDaVirada(delta) {
  const a = Math.abs(delta);
  if (a > 150) return 'retorno';
  if (a >= 60) return delta > 0 ? 'direita' : 'esquerda';
  if (a >= 22) return delta > 0 ? 'leve-direita' : 'leve-esquerda';
  return 'frente';
}

// a próxima manobra pela geometria: a primeira virada de mais de 22 graus no caminho até o alvo
export function manobraPelaGeometria(km, alvo) {
  const pts = trecho(km, alvo.km);
  let acum = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    acum += (Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / 64) * 1000;
    const r1 = (Math.atan2(pts[i][0] - pts[i - 1][0], -(pts[i][1] - pts[i - 1][1])) * 180) / Math.PI;
    // o rumo de saída, olhando uns 25 m à frente
    let j = i + 1, dist = 0;
    while (j < pts.length - 1 && dist < 25) { dist += (Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]) / 64) * 1000; j++; }
    const r2 = (Math.atan2(pts[j][0] - pts[i][0], -(pts[j][1] - pts[i][1])) * 180) / Math.PI;
    const d = lado(r1, r2);
    if (Math.abs(d) >= 22 && acum > 12) {
      const rua = nomeDaRuaPerto(pts[Math.min(j, pts.length - 1)]);
      return { distancia_m: acum, glifo: glifoDaVirada(d), rua, ponto: pts[i] };
    }
  }
  const total = (metrosDoKm(alvo.km) - metrosDoKm(km));
  return { distancia_m: Math.max(0, total), glifo: 'frente', rua: null, ponto: alvo.pino };
}

// de que lado da rua o alvo fica, no fim do caminho
function ladoDoAlvo(alvo) {
  if (alvo.tipo !== 'parada') return null;
  const a = pontoNoKm(alvo.km - 0.03), b = pontoNoKm(alvo.km);
  const p = alvo.pino;
  const cruz = (b[0] - a[0]) * (p[1] - b[1]) - (b[1] - a[1]) * (p[0] - b[0]);
  return cruz > 0 ? 'esquerda' : 'direita';
}

// a leitura da navegação: numa referência, a do mock; fora dela, a da posição
export function leitura(dia, hora, ref) {
  const alvo = alvoDaPerna(dia);
  const km = kmNaHora(hora);
  const n = ref ? NAV[ref] : null;
  if (n && n.manobra) {
    return {
      alvo,
      km,
      manobra: { ...n.manobra, iconeDoDepois: ICONE_DO_DEPOIS(n.manobra.depois) },
      velocidade: n.velocidade_kmh,
      limite: n.limite_kmh,
      restante_m: n.restante_m,
      faltam_min: n.faltam_min,
      chega: n.chega,
      alvoRotulo: n.alvo ?? alvo.rotulo,
    };
  }
  const perto = LEITURAS.reduce((a, b) => (Math.abs(b.t - hora) < Math.abs(a.t - hora) ? b : a), LEITURAS[0]);
  const geo = manobraPelaGeometria(km, alvo);
  const naTela = distanciaNaTela(alvo, km, geo.distancia_m);
  const conhecida = manobraConhecida(alvo, naTela.restante);
  const m = conhecida ? { ...conhecida, distancia_m: naTela.restante - conhecida.naManobra } : { ...geo, distancia_m: naTela.manobra };
  const proxima = m.glifo === 'frente' && m.rua == null;
  const ld = ladoDoAlvo(alvo);
  const depois = conhecida?.depois ?? (proxima
    ? (alvo.tipo === 'parada' ? `Depois, a parada ${alvo.n} fica à ${ld}` : 'Depois, a portaria do CD Barreiro')
    : alvo.tipo === 'parada' && m.distancia_m > naTela.restante - 80
      ? `Depois, a parada ${alvo.n} fica à ${ld}`
      : alvo.tipo === 'uo' ? 'Depois, a portaria do CD Barreiro' : `Depois, a parada ${alvo.n} fica à ${ld}`);
  // numa referência sem a manobra (o Recalculando, M08-11), a velocidade e o limite são os do quadro
  const vel = n?.velocidade_kmh != null ? n.velocidade_kmh : Math.abs(perto.t - hora) < 600 ? perto.velocidade_kmh : Math.round(velocidadeNaHora(hora));
  return {
    alvo,
    km,
    manobra: { distancia_m: m.distancia_m, rua: m.rua ?? perto.manobra.rua, glifo: m.glifo, depois, iconeDoDepois: ICONE_DO_DEPOIS(depois) },
    velocidade: vel,
    limite: n && 'limite_kmh' in n ? n.limite_kmh : perto.limite_kmh,
    restante_m: naTela.restante,
    faltam_min: Math.max(0, Math.ceil((alvo.chega - hora) / 60)),
    chega: `${String(Math.floor(alvo.chega / 3600)).padStart(2, '0')}:${String(Math.floor(alvo.chega / 60) % 60).padStart(2, '0')}`,
    alvoRotulo: alvo.rotulo,
  };
}

export { rumoNoKm, pontoNoKm, kmNaHora, trecho };

// o cartão da próxima parada (M07): numa referência, o do mock; fora dela, a distância e o que falta pela posição,
// e o atraso o da referência mais perto no tempo, da mesma parada (o atraso que a torre vê, C-130)
const PROXIMAS = Object.entries(NAV)
  .filter(([k, v]) => k !== '_sobre' && v.restante_m != null && !v.manobra)
  .map(([k, v]) => ({ ref: k, t: seg(relogio[k]), ...v }));
export function leituraDaProxima(dia, hora, ref) {
  const alvo = alvoDaPerna(dia);
  const n = ref ? NAV[ref] : null;
  const base = n && n.restante_m != null && !n.manobra ? n : null;
  const mesma = PROXIMAS.filter((x) => x.parada === alvo.n);
  const perto = mesma.length ? mesma.reduce((a, b) => (Math.abs(b.t - hora) < Math.abs(a.t - hora) ? b : a)) : null;
  const km = kmNaHora(hora);
  const restante = base ? base.restante_m : distanciaNaTela(alvo, km).restante;
  const faltam = base ? base.faltam_min : Math.max(0, Math.ceil((alvo.chega - hora) / 60));
  const chega = base ? base.chega : `${String(Math.floor(alvo.chega / 3600)).padStart(2, '0')}:${String(Math.floor(alvo.chega / 60) % 60).padStart(2, '0')}`;
  const atraso = base ? base.atraso_min ?? null : perto?.atraso_min ?? null;
  const passa = alvo.tipo === 'parada' && seg(chega) > seg(alvo.janela[1]);
  return { alvo, restante, faltam, chega, atraso, passa, rotuloDaChegada: base?.rotulo_da_chegada };
}
