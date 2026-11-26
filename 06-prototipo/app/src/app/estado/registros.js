// Os registros da execução: o que muda no dia quando o motorista registra (a entrega, a não-entrega, a saída da parada),
// sempre com a hora do fato; e o registro na fila (C-105): com rede, sobe na hora; sem rede, fica no aparelho.
import { paradas as PARADAS, MOCK } from '../dados/mock.js';
import { seg } from '../dados/formatos.js';
import { temDesfecho, horaDaEntrega } from './dia.js';

let seq = 1;
export function naFila(dia, item, rede) {
  if (dia.fila.some((f) => f.t === item.t && f.h === item.h && f.sub === item.sub)) return dia;
  return { ...dia, fila: [...dia.fila, { id: `r${seq++}`, ...item, st: rede ? 'enviado' : 'aparelho' }] };
}

// o item das entregas na fila, como o mock (app.json, fila): o que é na linha de cima, o detalhe embaixo (M17)
const itemDasEntregas = (n, h, pe) => (pe.length > 1
  ? { t: `Entregas da parada ${n}`, h, sub: `${pe.length} entregas`, det: `${pe.slice(0, -1).join(', ')} e ${pe[pe.length - 1]}` }
  : { t: `Entrega da parada ${n}`, h, sub: pe[0], det: 'Canhoto e assinatura' });

// a hora do fato no caminho feliz: a do mock pra essa parada, se o relógio ainda não passou dela (PA-02)
export const horaDoMock = (n, campo) => seg(PARADAS.find((p) => p.n === n)[campo]);

// o início das entregas: a hora da chegada na 1ª parada (a cerca, ou o Registrar a chegada fora dela), sem confirmação
// (C-99). Fecha o km ocioso e abre a etapa das entregas
export function comInicio(dia, hora) {
  const c = dia.paradas[0].chegada;
  return { ...dia, inicioEntregas: { hora: c?.hora ?? hora, modo: c?.modo ?? 'cerca' }, etapa: dia.etapa === 'saida' || dia.etapa === 'pre' ? 'entregas' : dia.etapa };
}

// registra as entregas marcadas, com o comprovante: o canhoto de cada pedido e o nome e a assinatura de quem recebeu, um
// nome e uma assinatura por registro, valendo pra todos os marcados (C-142, C-143); a parada fecha quando todas têm desfecho
export function registrarEntregas(dia, n, pedidos, hora, rede, comprovante = {}) {
  const { recebedor = null, canhotos = {}, assinatura = null } = comprovante;
  let d = {
    ...dia,
    paradas: dia.paradas.map((p) => (p.n !== n ? p : {
      ...p,
      entregas: p.entregas.map((e) => (pedidos.includes(e.pedido)
        ? { ...e, desfecho: 'entregue', hora, canhoto: canhotos[e.pedido] ?? true, assinatura: assinatura ?? true, recebedor, origem: 'app' }
        : e)),
    })),
  };
  // o início das entregas é a chegada na 1ª parada (C-99): ela já fechou a etapa; uma referência aberta sem ele leva a
  // hora da chegada
  if (!d.inicioEntregas) d = comInicio(d, hora);
  const p = d.paradas.find((x) => x.n === n);
  const pe = p.entregas.filter((e) => pedidos.includes(e.pedido)).map((e) => e.pedido);
  d = naFila(d, itemDasEntregas(n, hora, pe), rede);
  return fecharParada(d, n, hora, rede);
}

// a não-entrega: um motivo, um jogo de fotos e uma observação pros pedidos marcados; cada pedido recebe o seu registro,
// com a mesma evidência e a mesma hora (C-144). Com um pedido só, é a não-entrega dele
export function registrarNaoEntregas(dia, n, pedidos, motivo, fotos, hora, rede, observacao = null) {
  let d = {
    ...dia,
    paradas: dia.paradas.map((p) => (p.n !== n ? p : {
      ...p,
      entregas: p.entregas.map((e) => (pedidos.includes(e.pedido) ? { ...e, desfecho: 'nao_entregue', hora, motivo, fotos, observacao, origem: 'app' } : e)),
    })),
  };
  if (!d.inicioEntregas) d = comInicio(d, hora);
  for (const pedido of pedidos) d = naFila(d, { t: `Não-entrega na parada ${n}`, h: hora, sub: pedido }, rede);
  return fecharParada(d, n, hora, rede);
}
export const registrarNaoEntrega = (dia, n, pedido, motivo, fotos, hora, rede, observacao) => registrarNaoEntregas(dia, n, [pedido], motivo, fotos, hora, rede, observacao);

// com todas as entregas com desfecho, a parada fecha; na última, abre o retorno (C-103)
function fecharParada(d, n, hora, rede) {
  const p = d.paradas.find((x) => x.n === n);
  if (!temDesfecho(p)) return d;
  const ultima = d.paradas.every(temDesfecho);
  // a saída é quando o veículo deixa a parada: no caminho feliz, a hora do mock (o veículo fica parado até ela)
  const saida = Math.max(hora, horaDoMock(n, 'saida'));
  let r = { ...d, paradas: d.paradas.map((x) => (x.n === n ? { ...x, saida: x.saida ?? saida } : x)) };
  if (ultima) {
    r = { ...r, etapa: 'retorno', retornoInicio: saida };
    r = naFila(r, { t: `Saída da parada ${n}`, h: saida, sub: 'fim das entregas' }, rede);
    return r;
  }
  return pularParadas(r, rede);
}

// o caminho feliz passa só pelas três paradas em que a entrega dá certo do começo ao fim (PA-21): a 1 (o primeiro
// registro, com o início das entregas), a 2 (a parada de sempre, logo depois da 1) e a 9 (a dos quadros da entrega, M10).
// As outras se registram sozinhas, com as horas e os desfechos do mock (a não-entrega da PED-88207 na 3; a 10 depois da
// janela), e o relógio vai pra saída da última delas (pulouAte); a passagem pela A-01, no caminho da 8, fica no dia
// inteira. A não-entrega, o sem rede e o fora da janela ficam nos estados da coluna. Quando a última se registra sozinha,
// o retorno abre na saída dela (C-103).
export const PARADAS_DO_CAMINHO = [1, 2, 9];
function pularParadas(dia, rede) {
  let r = { ...dia, pulouAte: null };
  const NE = MOCK.app.nao_entrega;
  for (;;) {
    const p = r.paradas.find((x) => !temDesfecho(x));
    if (!p) {
      if (r.etapa !== 'retorno' && r.pulouAte != null) {
        const ultima = r.paradas[r.paradas.length - 1].n;
        r = { ...r, etapa: 'retorno', retornoInicio: r.pulouAte };
        r = naFila(r, { t: `Saída da parada ${ultima}`, h: r.pulouAte, sub: 'fim das entregas' }, rede);
      }
      return r;
    }
    if (PARADAS_DO_CAMINHO.includes(p.n)) return r;
    const m = PARADAS.find((x) => x.n === p.n);
    const nao = p.n === NE.parada ? NE.pedido : null;
    r = {
      ...r,
      paradas: r.paradas.map((x) => (x.n !== p.n ? x : {
        ...x,
        chegada: x.chegada ?? { hora: seg(m.chegada), modo: 'cerca' },
        entregas: x.entregas.map((e) => {
          if (e.desfecho) return e;
          const h = horaDaEntrega(m, e.pedido);
          return e.pedido === nao
            ? { ...e, desfecho: 'nao_entregue', hora: h, motivo: NE.motivo_id, fotos: ['situacao', 'fachada'] }
            : { ...e, desfecho: 'entregue', hora: h, canhoto: true, assinatura: true };
        }),
        saida: seg(m.saida),
      })),
      pulouAte: seg(m.saida),
    };
    const pe = m.pedidos.filter((x) => x !== nao);
    if (pe.length) r = naFila(r, itemDasEntregas(p.n, horaDaEntrega(m, pe[0]), pe), rede);
    if (nao) r = naFila(r, { t: `Não-entrega na parada ${p.n}`, h: seg(NE.hora), sub: nao }, rede);
    if (p.n === 8 && !r.area) {
      const A = MOCK.app.area;
      r = { ...r, area: { codigo: A.codigo, oc: A.oc, entrada: H.areaEntrada, alerta: H.areaAlerta, saida: H.areaSaida } };
    }
  }
}

// a pausa: começa com o tipo e a hora; Retomar fecha com a duração (M16-03). No caminho feliz, a refeição é a das
// 10:42 às 11:20 (o mock), quando ela cai depois da parada 8.
import { H } from './dia.js';
export function iniciarPausa(dia, tipo, agora, rede) {
  const doDia = tipo === 'Refeição' && dia.paradas.slice(0, 8).every((p) => p.entregas.every((e) => e.desfecho)) && !dia.paradas[8].entregas.some((e) => e.desfecho);
  const inicio = doDia ? Math.max(agora, H.pausaInicio) : agora;
  const d = { ...dia, pausas: [...dia.pausas, { tipo, inicio, fim: null }] };
  return { dia: naFila(d, { t: `Pausa · ${tipo.toLowerCase()}`, h: inicio, sub: 'início' }, rede), hora: inicio };
}
export function retomarPausa(dia, agora, rede) {
  const p = dia.pausas[dia.pausas.length - 1];
  const doDia = p.inicio === H.pausaInicio;
  const fim = doDia ? Math.max(agora, H.pausaFim) : agora;
  const d = { ...dia, pausas: dia.pausas.map((x, i) => (i === dia.pausas.length - 1 ? { ...x, fim } : x)) };
  return { dia: naFila(d, { t: `Fim da pausa · ${p.tipo.toLowerCase()}`, h: fim, sub: `${Math.round((fim - p.inicio) / 60)} min` }, rede), hora: fim, pausa: { ...p, fim } };
}
