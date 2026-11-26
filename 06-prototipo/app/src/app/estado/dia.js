// O dia da R-014 em qualquer hora: o que já aconteceu no caminho feliz, tirado das horas do mock (app.json e a web).
// É daqui que nascem as 86 referências do dia e a semente de cada caminho; os casos mudam o dado por cima (referencias.js).
import { MOCK, paradas as PARADAS } from '../dados/mock.js';
import { seg } from '../dados/formatos.js';

const A = MOCK.app;
export const H = {
  login: seg(A.login.logado_em), // 06:31
  preRota: seg('06:33'), // Iniciar a pré-rota (M05-00)
  veiculo: seg('06:35'), // Confirmar o veículo (M05-05)
  equipe: seg('06:38'), // Confirmar a equipe (M06-00)
  checklist: seg('06:40'), // 2 de 2 (M06-01)
  deslocamento: seg('06:41'), // Iniciar o deslocamento (M06-02)
  saida: seg(MOCK.viagem?.realizado?.saida_uo ?? '06:42'),
  inicio: seg(A.inicio_entregas), // 07:05
  pausaInicio: seg(A.pausa.inicio),
  pausaFim: seg(A.pausa.fim),
  areaEntrada: seg(A.area.entrada),
  areaAlerta: seg(A.area.alerta),
  areaSaida: seg(A.area.saida),
  redeCai: seg(A.rede.cai),
  redeVolta: seg(A.rede.volta),
  chegadaUo: seg(A.chegada_uo),
  hodometro: seg('12:49'), // Ir para o encerramento (M13-00)
  carga: seg(A.carga_conferida),
  encerrada: seg(A.encerrada),
};
// a hora em que a fila esvazia, depois que a rede volta (M17-02): 12:21
H.filaVazia = H.redeVolta + 60;

const P = (n) => PARADAS.find((p) => p.n === n);

// a hora do fato de cada entrega no caminho feliz
export function horaDaEntrega(parada, pedido) {
  const ne = A.nao_entrega;
  if (parada.n === ne.parada) {
    // na parada 3, a PED-88206 sai às 08:06 e a não-entrega da PED-88207 às 08:09 (M07-05)
    return pedido === ne.pedido ? seg(ne.hora) : seg(ne.hora) - 3 * 60;
  }
  return seg(parada.registro);
}

export function entregaInicial(parada, pedido) {
  return { pedido, desfecho: null, hora: null, motivo: null, fotos: [], canhoto: false, assinatura: false };
}

// o dia no caminho feliz, às T segundos
export function diaNaHora(T) {
  const fezAte = (h) => T >= h;
  const paradas = PARADAS.map((p) => {
    const chegou = fezAte(seg(p.chegada));
    const entregas = p.pedidos.map((pedido) => {
      const e = entregaInicial(p, pedido);
      const h = horaDaEntrega(p, pedido);
      if (fezAte(h)) {
        const nao = p.n === A.nao_entrega.parada && pedido === A.nao_entrega.pedido;
        Object.assign(e, nao
          ? { desfecho: 'nao_entregue', hora: h, motivo: A.nao_entrega.motivo_id, fotos: ['situacao', 'fachada'] }
          : { desfecho: 'entregue', hora: h, canhoto: true, assinatura: true });
      }
      return e;
    });
    return {
      n: p.n,
      chegada: chegou ? { hora: seg(p.chegada), modo: 'cerca' } : null,
      entregas,
      saida: fezAte(seg(p.saida)) ? seg(p.saida) : null,
    };
  });

  const ultima = paradas[paradas.length - 1];
  const fimEntregas = ultima.entregas.every((e) => e.desfecho) ? seg(PARADAS[PARADAS.length - 1].saida) : null;
  let etapa = 'pre';
  if (fezAte(H.equipe)) etapa = 'saida';
  if (fezAte(H.inicio)) etapa = 'entregas';
  if (fimEntregas != null) etapa = 'retorno';
  if (fezAte(H.hodometro)) etapa = 'encerramento';
  if (fezAte(H.encerrada)) etapa = 'encerrada';

  return {
    sessao: { empresa: MOCK.base.empresa.codigo, usuario: A.login.usuario, logadoEm: fezAte(H.login) ? H.login : null },
    motorista: A.motorista,
    motoristas: [{ m: A.motorista, desde: H.login }],
    veiculo: A.veiculo,
    veiculos: [{ c: A.veiculo, desde: H.saida }],
    hodometroSaida: A.hodometro.saida,
    auxiliares: [A.auxiliar],
    preRota: fezAte(H.preRota),
    veiculoConfirmado: fezAte(H.veiculo),
    equipeConfirmada: fezAte(H.equipe),
    etapa,
    status: etapa === 'encerrada' ? 'concluida' : fezAte(H.saida) ? 'em_andamento' : 'nao_iniciada',
    checklist: [fezAte(H.checklist), fezAte(H.checklist)],
    deslocamento: fezAte(H.deslocamento),
    saida: fezAte(H.saida) ? { hora: H.saida, modo: 'cerca' } : null,
    inicioEntregas: fezAte(H.inicio) ? { hora: H.inicio, modo: 'cerca' } : null,
    paradas,
    pausas: fezAte(H.pausaInicio)
      ? [{ tipo: A.pausa.tipo, inicio: H.pausaInicio, fim: fezAte(H.pausaFim) ? H.pausaFim : null }]
      : [],
    area: fezAte(H.areaEntrada)
      ? { codigo: A.area.codigo, oc: A.area.oc, entrada: H.areaEntrada, alerta: fezAte(H.areaAlerta) ? H.areaAlerta : null, saida: fezAte(H.areaSaida) ? H.areaSaida : null }
      : null,
    retornoInicio: fimEntregas,
    chegadaUo: fezAte(H.chegadaUo) ? { hora: H.chegadaUo, modo: 'cerca' } : null,
    hodometroChegada: fezAte(H.hodometro) ? A.hodometro.chegada : null,
    cargaConferida: fezAte(H.carga) ? H.carga : null,
    encerrada: fezAte(H.encerrada) ? H.encerrada : null,
    trocas: [],
    ocorrencias: [],
    retornosMeio: [],
    fila: filaDoDia(T),
  };
}

// a fila do dia: a do mock (app.json, fila), com o estado de cada item na hora T (C-105). A rede cai às 12:05 e volta
// às 12:20; dali a fila sobe um por vez e esvazia às 12:21 (M17-00 a M17-02). O que o motorista registra fora do dia
// do mock (ocorrência, troca, retorno no meio do dia) entra no fim, pela loja.
export function filaDoDia(T) {
  const itens = A.fila
    .filter((f) => seg(f.h) <= T)
    .map((f, i) => {
      const h = seg(f.h);
      const ficou = h >= H.redeCai && T < H.filaVazia;
      return { id: `dia-${i}`, t: f.t, h, sub: f.sub, det: f.det, st: ficou ? 'aparelho' : 'enviado' };
    });
  if (T >= H.redeVolta && T < H.filaVazia) {
    const primeiro = itens.find((i) => i.st === 'aparelho');
    if (primeiro) primeiro.st = 'enviando';
  }
  return itens;
}

// as contas que várias telas repetem
export function contagem(dia) {
  let feitas = 0, nao = 0, total = 0, comDesfecho = 0;
  for (const p of dia.paradas) {
    let todas = true;
    for (const e of p.entregas) {
      total++;
      if (e.desfecho === 'entregue') feitas++;
      else if (e.desfecho === 'nao_entregue') nao++;
      if (!e.desfecho) todas = false;
    }
    if (todas) comDesfecho++;
  }
  return { feitas, nao, total, comDesfecho, desfecho: feitas + nao, paradas: dia.paradas.length };
}

// a próxima parada sem desfecho (a que o motorista está ou vai)
export const temDesfecho = (p) => p.entregas.every((e) => e.desfecho);
export function proximaParada(dia) {
  return dia.paradas.find((p) => !temDesfecho(p)) ?? null;
}

export function pausaAberta(dia) {
  const p = dia.pausas[dia.pausas.length - 1];
  return p && p.fim == null ? p : null;
}

export const paradaDoMock = P;

// o estado de cada parada no mapa e na lista (A07, A08): entregue, não entregue, a atual, a próxima, fora da janela, pendente
export function estadoDaParada(dia, n) {
  const p = dia.paradas.find((x) => x.n === n);
  const mp = P(n);
  const prox = proximaParada(dia);
  if (p.saida != null || p.entregas.every((e) => e.desfecho)) {
    return p.entregas.some((e) => e.desfecho === 'nao_entregue') ? 'nao_entregue' : 'entregue';
  }
  if (p.chegada) return 'atual';
  if (prox && prox.n === n) return 'proxima';
  if (seg(mp.chegada) > seg(mp.janela[1])) return 'fora_da_janela';
  return 'pendente';
}
