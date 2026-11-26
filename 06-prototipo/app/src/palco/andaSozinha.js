// A simulação anda sozinha no fluxo (PA-19), no ritmo de apresentação (PA-25): nas partes de mapa em que o veículo vai
// pra uma cerca (a saída da UO depois do Iniciar, a navegação até a parada e a volta à UO), cada perna anda no ritmo
// escolhido no palco (Devagar, Normal ou Rápido: uns 14, 7 ou 3,5 s numa perna de 2 km), com o tempo do mock acelerado, e o veículo chega
// sozinho; na cerca, para e espera o toque. O play do palco pausa e continua a perna, sem pular: o 2× encurta a espera. Na pausa, o
// cronômetro corre no tempo de verdade. Onde o veículo está parado, ou onde o app espera um toque (o deslocamento,
// a M07, e o retorno, a M12, antes do Navegar), a simulação para; com uma folha aberta por cima da perna (o Mais ações
// na navegação), a perna espera a folha fechar (PA-41). Montado pelo endereço ou parado num estado, nada toca sozinho.
import { mundo } from '../mundo/mundo.js';
import { topo } from '../app/estado/loja.js';
import { proximaParada, pausaAberta, H } from '../app/estado/dia.js';
import { paradas as PARADAS } from '../app/dados/mock.js';
import { seg } from '../app/dados/formatos.js';
import { fimDaEsperaAdiante, kmNaHora, caminhoAteUo, pontoNoKm } from '../app/mapa/geo.js';

// os ritmos do palco, pela distância: quantos km do mock passam em 1 s de tela, com um mínimo e um teto por perna. Numa
// perna de uns 2 km (entre as paradas), o Normal leva uns 7 s; a volta à UO, de quase 10 km, chega no teto, uns 18 s,
// em vez de correr cinco vezes mais. A saída do pátio (uns 130 m) tem o tempo dela
export const RITMOS = [
  { id: 'devagar', nome: 'Devagar', kmPorS: 0.13, min: 6, max: 36, patio: 6 },
  { id: 'normal', nome: 'Normal', kmPorS: 0.26, min: 3, max: 18, patio: 3 },
  { id: 'rapido', nome: 'Rápido', kmPorS: 0.52, min: 1.5, max: 9, patio: 1.5 }, // o dobro do Normal: o 2× do botão do dia
];
const doRitmo = () => RITMOS.find((r) => r.id === mundo.estado.ritmo) ?? RITMOS[1];

// o modo e, quando anda até uma cerca, a hora do mock em que o veículo chega nela
export function modoDaSimulacao(estado) {
  const e = topo(estado);
  const d = estado.dia;
  if (!e?.tela || !d) return { modo: 'neutro' };
  if (pausaAberta(d)) return { modo: 'anda' };
  // uma folha aberta por cima da perna que anda (o Mais ações na navegação, C-209): a perna espera, e continua de onde
  // estava quando a folha fecha. No produto a navegação não para; aqui o tempo da perna é acelerado, e a folha pede
  // leitura (PA-41). Por cima das outras telas, a folha não muda nada
  if (e.modo === 'folha') {
    const debaixo = estado.pilha[estado.pilha.length - 2];
    return debaixo && pernaNoMapa(modoDaTela(debaixo.tela, d)) ? { modo: 'para' } : { modo: 'neutro' };
  }
  return modoDaTela(e.tela, d);
}

function modoDaTela(t, d) {
  const p = proximaParada(d);
  switch (t) {
    case 'M06':
      return d.deslocamento && !d.saida ? { modo: 'anda', alvo: H.saida, patio: true } : { modo: 'neutro' };
    case 'M08':
      if (p) return p.chegada ? { modo: 'para' } : { modo: 'anda', alvo: seg(PARADAS.find((x) => x.n === p.n).chegada) };
      return d.chegadaUo ? { modo: 'para' } : { modo: 'anda', alvo: H.chegadaUo };
    case 'M07':
    case 'M12':
    case 'M09':
    case 'M10':
    case 'M11':
    case 'M12-02':
    case 'M13':
    case 'M13-02':
      return { modo: 'para' };
    case 'M14-06': {
      // a ida até a UO no meio do dia anda como as outras pernas, pelo caminho dela (PA-36): o realizado do dia não passa
      // pela UO no meio da manhã
      const r = d.retornoMeio;
      if (!r) return { modo: 'neutro' };
      if (r.chegada != null || r.chega == null) return { modo: 'para' };
      // os km da perna, na medida da volta do realizado (o ritmo do palco conta pela distância)
      const c = caminhoAteUo(pontoNoKm(kmNaHora(r.inicio)));
      return { modo: 'anda', alvo: r.chega, km: c.daVolta * (kmNaHora(H.chegadaUo) - kmNaHora(seg(PARADAS.find((x) => x.n === 10).saida))), desde: r.inicio, proprio: true };
    }
    default:
      return { modo: 'neutro' };
  }
}

// a perna que anda até uma cerca: é nela que o palco mostra o play e o ritmo
export function pernaNoMapa(m) {
  return m.modo === 'anda' && m.alvo != null;
}

// toca no ritmo da perna: o que falta até a cerca, no tempo do ritmo escolhido; sem cerca (a pausa), no tempo de verdade
export function aplicarModo(m) {
  if (m.modo === 'anda') {
    // o veículo parado no meio da perna, numa espera do mock que a pessoa não fez (o almoço), pularia uns 5 s parado
    if (m.alvo != null && !m.proprio) {
      const anda = fimDaEsperaAdiante(mundo.estado.hora);
      if (anda < m.alvo) mundo.avancarPara(anda);
    }
    const falta = m.alvo != null ? m.alvo - mundo.estado.hora : 0;
    const r = doRitmo();
    // o que falta da perna, em km: pelo realizado, ou pela fração do caminho próprio (o retorno no meio do dia)
    const km = m.alvo == null ? 0 : m.proprio ? m.km * Math.max(0, m.alvo - mundo.estado.hora) / Math.max(1, m.alvo - (m.desde ?? mundo.estado.hora)) : kmNaHora(m.alvo) - kmNaHora(mundo.estado.hora);
    const segundos = m.patio ? r.patio : Math.min(r.max, Math.max(r.min, km / r.kmPorS));
    mundo.definirRitmo(falta > 0 ? Math.max(1, falta / segundos) : 1);
    mundo.tocar();
  } else if (m.modo === 'para') {
    mundo.pausar();
    mundo.definirRitmo(1);
  }
}

// chamado a cada mudança do app: toca ou para só quando o modo (ou a cerca da perna) muda
export function criarAndaSozinha(estadoInicial) {
  const chave = (m) => `${m.modo}|${m.alvo ?? ''}`;
  let anterior = chave(modoDaSimulacao(estadoInicial));
  return (estado) => {
    const m = modoDaSimulacao(estado);
    if (chave(m) === anterior) return;
    anterior = chave(m);
    aplicarModo(m);
  };
}
