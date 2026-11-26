// O que as telas fazem com o estado: navegar, registrar, mudar o dia. E o que o mundo manda (a porta), virando fato.
import { useMemo } from 'react';
import { useLoja, topo } from './loja.js';
import { mundo } from '../../mundo/mundo.js';
import { H, proximaParada, pausaAberta } from './dia.js';
import { paradas as PARADAS, MOCK } from '../dados/mock.js';
import { comInicio } from './registros.js';
import { telaDaRota } from './fluxo.js';

const AREA = MOCK.app.area;
import { seg } from '../dados/formatos.js';

export function useApp() {
  const { estado, despachar, estadoRef, estatico, foto } = useLoja();
  return useMemo(() => {
    const api = {
      estado,
      estatico: !!estatico, // um estado do palco: nada anda sozinho
      foto: !!foto, // o estado parado ou o aparelho sozinho dos testes: o campo em foco desenhado, como no quadro
      dia: estado.dia,
      despachar,
      // navegar (A05): avançar, a tarefa que sobe do pé, a folha com véu, voltar
      ir: (tela, local = {}) => despachar({ tipo: 'empilhar', tela, local, modo: 'tela' }),
      tarefa: (tela, local = {}) => despachar({ tipo: 'empilhar', tela, local, modo: 'tarefa' }),
      folha: (tela, local = {}) => despachar({ tipo: 'empilhar', tela, local, modo: 'folha' }),
      trocarTopo: (tela, local = {}, modo = 'tarefa') => despachar({ tipo: 'trocarTopo', tela, local, modo }),
      voltar: (opcoes = {}) => despachar({ tipo: 'voltar', ...opcoes }),
      substituir: (base, tela, local = {}, movimento) => despachar({ tipo: 'substituir', base, tela, local, movimento }),
      // o fim de uma ação que saiu da execução (o Mais ações, regra 1 da M14): o app volta pra tela da rota, com a agenda
      // embaixo. É a M07 nas entregas, a M12 na volta à UO e a M06 antes de a saída registrar (PA-41)
      praRota: (local = {}, movimento) => despachar({ tipo: 'substituir', base: 'M04', tela: telaDaRota(estado.dia), local, movimento }),
      montar: (novo) => despachar({ tipo: 'montar', estado: novo }),
      mudarDia: (fn) => despachar({ tipo: 'dia', fn }),
      aparencia: (valor) => despachar({ tipo: 'aparencia', valor }),
      cenario: (valor) => despachar({ tipo: 'cenario', valor }),
      // o relógio: a hora do mundo; o fluxo leva o relógio pra hora do fato do mock (PA-02), nunca pra trás
      agora: () => mundo.estado.hora,
      fato: (hora) => {
        if (hora != null) mundo.avancarPara(hora);
        return mundo.estado.hora;
      },
      rede: () => mundo.estado.rede,
      gps: () => mundo.estado.gps,
      atual: () => estadoRef.current,
    };
    return api;
  }, [estado, despachar, estadoRef, estatico, foto]);
}

// um registro entra na fila com a hora do fato: com rede, sobe na hora; sem rede, fica no aparelho (C-105)
let filaSeq = 1;
export function registroNaFila(t, h, sub) {
  return { id: `r-${filaSeq++}`, t, h, sub, st: mundo.estado.rede ? 'enviado' : 'aparelho' };
}

// o envio da fila: sobe quando a rede volta; o Tentar agora da M17 chama o mesmo envio (PA-14)
let enviarAgora = () => {};
export const tentarAgora = () => enviarAgora();

// a porta: os eventos do mundo viram fatos no dia; as telas leem o dia e respondem do jeito delas
export function ligarOMundo(lerEstado, despachar) {
  const mudarDia = (fn) => despachar({ tipo: 'dia', fn });
  let subindo = null;

  // a fila sobe sozinha quando a rede volta: um por vez, na ordem; o que falha segura os de depois (PA-14)
  const subir = () => {
    if (subindo) return;
    const passo = () => {
      const d = lerEstado().dia;
      if (!mundo.estado.rede) { subindo = null; return; }
      const i = d.fila.findIndex((f) => f.st !== 'enviado');
      if (i < 0) { subindo = null; return; }
      const item = d.fila[i];
      if (item.st === 'falhou') {
        // o que falha fica e segura os de depois; o app tenta de novo sozinho (C-105)
        subindo = null;
        if (!item.fixo) setTimeout(() => { mudarDia((dd) => ({ ...dd, fila: dd.fila.map((f) => (f.st === 'falhou' ? { ...f, st: 'aparelho' } : f)) })); subir(); }, 6000);
        return;
      }
      if (item.st === 'enviando') {
        mudarDia((dd) => ({ ...dd, fila: dd.fila.map((f, j) => (j === i ? { ...f, st: 'enviado' } : f)) }));
      } else {
        mudarDia((dd) => ({ ...dd, fila: dd.fila.map((f, j) => (j === i ? { ...f, st: 'enviando' } : f)) }));
      }
      subindo = setTimeout(passo, 700);
    };
    subindo = setTimeout(passo, 400);
  };

  enviarAgora = () => {
    mudarDia((dd) => ({ ...dd, fila: dd.fila.map((f) => (f.st === 'falhou' ? { ...f, st: 'aparelho', fixo: false } : f)) }));
    // sem rede, o Tentar enviar agora é o que faz a rede voltar no protótipo (PA-24): no caminho, ela volta às 12:20 do
    // mock, então o relógio vai até lá (nunca pra trás, PA-02); passado disso, ela volta na hora. A volta sobe a fila
    if (!mundo.estado.rede) {
      mundo.avancarPara(H.redeVolta);
      mundo.definirRede(true);
      return;
    }
    subir();
  };
  const fora = mundo.ouvir((ev) => {
    const est = lerEstado();
    const d = est.dia;
    switch (ev.tipo) {
      case 'rede-volta':
        subir();
        break;
      case 'aparencia':
        despachar({ tipo: 'aparencia', valor: ev.valor });
        break;
      case 'cerca-uo': {
        // a saída nasce do cruzamento da cerca (M06-03); a chegada na UO também (M12-01, M14-08)
        if (!d.saida && d.deslocamento) {
          const h = Math.max(ev.hora, H.saida);
          mundo.avancarPara(h);
          mudarDia((dd) => ({ ...dd, saida: { hora: h, modo: 'cerca' }, status: 'em_andamento' }));
        } else if (d.etapa === 'retorno' && !d.chegadaUo) {
          const h = Math.max(ev.hora, H.chegadaUo);
          mundo.avancarPara(h);
          mudarDia((dd) => ({ ...dd, chegadaUo: { hora: h, modo: 'cerca' } }));
        } else if (d.retornoMeio && !d.retornoMeio.chegada) {
          const h = mundo.estado.hora;
          mudarDia((dd) => ({ ...dd, retornoMeio: { ...dd.retornoMeio, chegada: h } }));
        }
        break;
      }
      case 'area-entra': {
        // o palco põe o veículo dentro da A-01: a entrada vale a hora do relógio; o alerta, depois da tolerância
        mudarDia((dd) => (dd.area && dd.area.saida == null ? dd : { ...dd, area: { codigo: AREA.codigo, oc: AREA.oc, entrada: ev.hora, alerta: null, saida: null } }));
        break;
      }
      case 'area-sai': {
        // a saída fecha o alerta com a duração (M08-06); no caminho feliz, não antes da hora do mock (PA-02)
        if (!d.area || d.area.saida != null) break;
        const h = d.area.entrada === H.areaEntrada ? Math.max(ev.hora, H.areaSaida) : ev.hora;
        mundo.avancarPara(h);
        mudarDia((dd) => ({ ...dd, area: { ...dd.area, alerta: dd.area.alerta ?? (h - dd.area.entrada >= AREA.tolerancia_min * 60 ? dd.area.entrada + AREA.tolerancia_min * 60 : null), saida: h } }));
        break;
      }
      case 'cerca-parada': {
        // a chegada nasce da cerca da parada (M08-03); na 1ª, ela fecha o km ocioso e abre as entregas, com a hora da
        // cerca, sem confirmação (M08-15, C-99)
        const p = proximaParada(d);
        if (!p || p.chegada || pausaAberta(d)) break;
        const mockP = PARADAS.find((x) => x.n === p.n);
        const h = Math.max(ev.hora, seg(mockP.chegada));
        mundo.avancarPara(h);
        mudarDia((dd) => chegouNaParada(dd, p.n, { hora: h, modo: 'cerca' }));
        break;
      }
      default:
        break;
    }
  });

  // o caminho feliz manda os eventos sozinho, na hora do mock (PA-06): a A-01 de 10:16 a 10:22 e as cercas quando o
  // veículo chega nelas. A rede não cai no caminho feliz (PA-21, 22/11/2026): a queda do mock, das 12:05 às 12:20, fica
  // nos estados (M04-06, M08-09, M10-09, M12-04, M13-06 e a fila, M17)
  const passou = (a, b, h) => a < h && b >= h;
  const cercas = new Set();
  const fora2 = mundo.aoPassarDaHora((a, b) => {
    const d = lerEstado().dia;
    if (passou(a, b, H.areaEntrada) && proximaParada(d)?.n === 8 && !d.area) {
      // o relógio pode pular a passagem inteira (a chegada na 8 às 10:33): a entrada, o alerta e a saída vêm juntos
      const saiu = b >= H.areaSaida;
      mudarDia((dd) => ({ ...dd, area: { codigo: AREA.codigo, oc: AREA.oc, entrada: H.areaEntrada, alerta: b >= H.areaAlerta ? H.areaAlerta : null, saida: saiu ? H.areaSaida : null } }));
      if (!saiu) mundo.definirArea(true);
    }
    if (d.area && !d.area.alerta && d.area.saida == null) {
      const alerta = d.area.entrada + AREA.tolerancia_min * 60;
      if (b >= alerta) mudarDia((dd) => ({ ...dd, area: { ...dd.area, alerta } }));
    }
    if (passou(a, b, H.areaSaida) && d.area && d.area.entrada === H.areaEntrada && !d.area.saida) {
      mundo.definirArea(false);
      mudarDia((dd) => ({ ...dd, area: { ...dd.area, saida: H.areaSaida } }));
    }
    // a cerca dispara quando o relógio chega na hora do mock e o fato ainda não aconteceu (uma vez por cerca):
    // se o motorista demorou na parada e o relógio passou da hora da próxima, o veículo chega assim mesmo
    if (mundo.estado.gps) {
      const uma = (chave) => (cercas.has(chave) ? false : (cercas.add(chave), true));
      if (b >= H.saida && d.deslocamento && !d.saida && uma('saida')) mundo.emitir({ tipo: 'cerca-uo' });
      const p = proximaParada(d);
      // no retorno no meio do dia, o veículo vai pra UO: a cerca da próxima parada espera a saída de novo (PA-36)
      if (p && !p.chegada && (d.saida || p.n > 1) && !pausaAberta(d) && !d.retornoMeio) {
        const mp = PARADAS.find((x) => x.n === p.n);
        if (b >= seg(mp.chegada) && uma(`parada-${p.n}`)) mundo.emitir({ tipo: 'cerca-parada' });
      }
      if (b >= H.chegadaUo && d.etapa === 'retorno' && !d.chegadaUo && uma('chegada-uo')) mundo.emitir({ tipo: 'cerca-uo' });
      // o retorno no meio do dia chega na cerca da portaria na hora da perna dele (PA-36)
      const rm = d.retornoMeio;
      if (rm && rm.chegada == null && rm.chega != null && b >= rm.chega && uma(`retorno-meio-${rm.inicio}`)) mundo.emitir({ tipo: 'cerca-uo' });
    }
  });

  return () => {
    fora();
    fora2();
    if (subindo) clearTimeout(subindo);
  };
}

export { topo };

// a chegada numa parada (pela cerca, pelo Cheguei longe dela ou manual): na 1ª, ela é o início das entregas (C-99)
export function chegouNaParada(dia, n, chegada) {
  const d = { ...dia, paradas: dia.paradas.map((x) => (x.n === n ? { ...x, chegada } : x)) };
  return n === 1 && !d.inicioEntregas ? comInicio(d, chegada.hora) : d;
}
