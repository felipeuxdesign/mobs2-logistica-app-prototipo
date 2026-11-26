// M07 · Em deslocamento: a tela pra onde o app volta depois de cada parada. Em cima, o mapa com a perna da vez;
// embaixo, fixo, o cartão da próxima parada com Cheguei e Navegar. O cabeçalho diz o progresso por entregas (C-87).
// Cheguei longe da cerca (mais de 300 m) pede confirmação, com o seguro em destaque, e vira exceção na torre (C-100,
// C-148). O botão Paradas do cartão abre a lista de paradas (C-157); a previsão é só de direção, e a refeição prevista entra no chip dela
// (C-146); parado perto da hora, a faixa da refeição, com o Iniciar pausa (C-147).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Tela, Cabecalho, BarraDaPausa, FaixaDaFila, Veu, Dialogo, Toast } from '../../casca/casca.jsx';
import { Botao, Nw } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { CartaoDaProximaParada } from '../../ds/execucao.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { leituraDaProxima } from '../../mapa/navegacao.js';
import { enquadrar, pontoNoKm, kmNaHora, metrosEntre, PARADAS_GEO } from '../../mapa/geo.js';
import { cenaDaRota } from '../comum/CenaDaRota.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo, mundo } from '../../../mundo/mundo.js';
import { contagem, pausaAberta, proximaParada } from '../../estado/dia.js';
import { refeicaoNaRota } from '../../estado/refeicao.js';
import { chegouNaParada } from '../../estado/acoes.js';
import { iniciarPausa } from '../../estado/registros.js';
import { paradaDe, rota as ROTA, relogio } from '../../dados/mock.js';
import { distancia, entregasDe, paradasDe, seg } from '../../dados/formatos.js';
import { TOASTS } from '../comum/toasts.jsx';
import { retomarPausa } from '../../estado/registros.js';

export function CabecalhoDaRota({ dia, voltar, mais }) {
  const c = contagem(dia);
  return (
    <Cabecalho voltar={voltar} titulo={<>Rota <Nw>{ROTA.codigo}</Nw></>} rotuloTitulo={`Rota ${ROTA.codigo}`} subtitulo={`${entregasDe(c.feitas, c.total)} · ${paradasDe(c.comDesfecho, c.paradas)}`} mais={mais} />
  );
}

// a barra da pausa em cima de toda tela da execução, enquanto a pausa corre (M16-02)
export function BarraDaPausaAberta({ dia }) {
  const app = useApp();
  const m = useMundo();
  const p = pausaAberta(dia);
  if (!p) return null;
  const min = Math.floor((m.hora - p.inicio) / 60);
  const prevista = seg(ROTA.plano.pausa[1]);
  const retomar = () => {
    const r = retomarPausa(app.dia, app.agora(), app.rede());
    app.fato(r.hora);
    app.mudarDia(() => r.dia);
    app.praRota({ toast: { tipo: 'pausa', fim: r.hora, pausa: r.pausa } }, 'nenhum');
  };
  return <BarraDaPausa minutos={min} tipo={p.tipo} passou={m.hora > prevista} aoRetomar={retomar} />;
}

export default function M07({ local, setLocal, ativa }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const [recentrar, setRecentrar] = useState(0);
  const { longe = null, toast = null } = local;
  const ref = local.refInicial && Math.abs(m.hora - local.refInicial.hora) < 1 && !m.tocando ? local.refInicial : null;
  const r = leituraDaProxima(dia, m.hora, ref?.leitura ?? ref?.ref);
  const mp = paradaDe(r.alvo.n);
  const pausa = pausaAberta(dia);
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  // o mapa ganha o que a folha deixa, e passa 28 por baixo do topo arredondado dela (os quadros de 23/11)
  const [alturaDaFolha, setAlturaDaFolha] = useState(259);
  const alturaMapa = 736 - (pausa ? 56 : 0) - (noAparelho ? 56 : 0) - alturaDaFolha + 20;
  const km = kmNaHora(m.hora);
  const veic = pontoNoKm(km);
  const alvoXy = PARADAS_GEO[r.alvo.n]?.pinoXy;
  const vista = { ...enquadrar([veic, alvoXy], 390, alturaMapa, { folga: [44, 70, 24 + 40, 56], zMax: 900 }), recentrar };

  // Cheguei: na cerca, abre a parada; longe dela, pede confirmação (M07-01). A distância do aviso é a do cartão (C-148)
  const cheguei = () => {
    if (r.restante > 300 || local.longe) setLocal({ longe: { distancia: local.longe?.distancia ?? Math.round(r.restante / 100) * 100 } });
    else registrarChegada('cerca');
  };
  // na cerca da parada (o veículo chegou), a parada abre, como o Cheguei dentro da cerca; na 1ª, a chegada já é o início
  // das entregas (C-99)
  const chegou = proximaParada(dia)?.chegada;
  useEffect(() => {
    if (!ativa || app.estatico || !chegou || local.longe) return;
    app.ir('M09', { n: proximaParada(dia).n });
  }, [ativa, chegou]);

  // o mundo pede a chegada longe (PA-06): é o Cheguei tocado antes da cerca. Na perna da 9, no ponto do caso
  // (o V-014 a 600 m dela às 11:26, M07-01); nas outras, onde o veículo estiver
  useEffect(() => {
    if (!ativa) return undefined;
    return mundo.ouvir((ev) => {
      if (ev.tipo !== 'chegou-longe') return;
      const alvo = leituraDaProxima(app.dia, mundo.estado.hora).alvo;
      if (alvo.tipo !== 'parada') return;
      if (alvo.n === 9) mundo.avancarPara(seg(relogio['M07-01']));
      const d = leituraDaProxima(app.dia, mundo.estado.hora).restante;
      if (d > 300) setLocal({ longe: { distancia: Math.round(d / 100) * 100 } });
    });
  }, [ativa]);
  const registrarChegada = (modo, dist) => {
    const h = app.agora();
    app.mudarDia((d) => chegouNaParada(d, r.alvo.n, { hora: h, modo, distancia_m: dist }));
    setLocal({ longe: null });
    app.ir('M09', { n: r.alvo.n });
  };
  const t = toast ? TOASTS[toast.tipo]?.(toast, dia) : null;
  // a refeição prevista (C-146, C-147): o chip, com a chegada já contando com ela; parado perto da hora, a faixa
  const rf = refeicaoNaRota(dia, m.hora, r, ref?.ref);
  const iniciarARefeicao = () => {
    const p = iniciarPausa(app.dia, 'Refeição', app.agora(), app.rede());
    app.fato(p.hora);
    app.mudarDia(() => p.dia);
    app.substituir('M04', 'M16-01', {});
  };
  const controles = useRef(null);
  useLayoutEffect(() => {
    const mc = controles.current;
    const el = mc?.parentElement?.querySelector(':scope > .toast');
    const por = () => { if (mc) mc.style.top = `${el ? el.offsetTop + el.offsetHeight + 12 : 12}px`; };
    por();
    // o texto do toast só quebra de vez com a fonte carregada: a altura muda depois do primeiro desenho
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(por);
    ro.observe(el);
    return () => ro.disconnect();
  });
  return (
    <Tela rotulo="Em deslocamento">
      <CabecalhoDaRota dia={dia} voltar={() => app.voltar()} mais={() => app.folha('M14')} />
      <BarraDaPausaAberta dia={dia} />
      {noAparelho > 0 && <FaixaDaFila n={noAparelho} aoVer={() => app.ir('M17')} />}
      <div className="bd">
        <div className="map" style={{ height: alturaMapa }}>
          <Mapa w={390} h={alturaMapa} inicial={ref ? ref.vista : null} vivo={!ref} vista={vista} interativo rotulo={`Mapa da perna até a parada ${r.alvo.n}: arraste pra mover, pince pra aproximar`}
            cena={cenaDaRota({ dia, hora: m.hora, semGps: !m.gps })} />
        </div>
        {/* o controle desce pra baixo do toast, com o respiro de 12 (92 com o toast de uma linha, 112 com o de duas) */}
        <div ref={controles} className="mc" style={{ top: t ? 92 : 12 }}>
          <button type="button" className="gl" aria-label="Centralizar no veículo" onClick={() => setRecentrar((x) => x + 1)}><Icone nome="locate-fixed" tamanho={24} /></button>
        </div>
        {/* os três números (C-206): a chegada, os minutos de direção (sem a refeição prevista, C-146) e a distância; na
            pausa, a chegada é a prevista e os minutos saem (M16-02) */}
        <CartaoDaProximaParada rotuloDaChegada={r.rotuloDaChegada ?? (pausa ? 'prevista' : 'chegada')} n={r.alvo.n} total={dia.paradas.length} nome={mp.nome} endereco={`${mp.endereco} · ${mp.bairro}`}
          restante={r.restante} faltam={pausa ? null : rf.faltam ?? r.faltam ?? null} chega={r.chega} atraso={rf.chip || rf.faixa ? null : r.atraso} passaDaJanela={r.passa}
          entregas={mp.entregas} janelaAte={mp.janela[1]} refeicao={rf.chip} faixaDaRefeicao={rf.faixa}
          aoCheguei={cheguei} aoNavegar={() => app.ir('M08')} aoParadas={() => app.ir('M07-02')} aoIniciarPausa={iniciarARefeicao} aoMedir={setAlturaDaFolha} />
        {t && <Toast {...t} posicao={{ top: 12 }} aoSumir={() => setLocal({ toast: null })} fixo={local.toastFixo} />}
        {longe && (
          <>
            <Veu top aoTocar={() => setLocal({ longe: null })} />
            {/* o seguro em destaque: o Ainda não cheguei é o primário; registrar a exceção é a segunda ação (C-148) */}
            <Dialogo titulo={`Você está a ${distancia(longe.distancia).replace(/ /g, ' ')} da parada`}
              acoes={<><Botao onClick={() => setLocal({ longe: null })}>Ainda não cheguei</Botao><Botao variante="ghost" onClick={() => registrarChegada('longe', longe.distancia)}>Registrar a chegada assim mesmo</Botao></>}>
              <p>{`A chegada fora da cerca vai pra torre como exceção. Só registre se já está na ${mp.nome}.`}</p>
            </Dialogo>
          </>
        )}
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => {
    if (l.longe) return 'M07-01';
    if (l.toast?.ref) return l.toast.ref;
    if (pausaAberta(dia)) return 'M16-02';
    const p = proximaParada(dia);
    if (p && p.n === 10) return 'M07-06';
    // a refeição prevista: parado perto da hora, a faixa (M07-09); antes dela, o chip (M07-08)
    const h = mundo.estado.hora;
    const ri = l.refInicial && Math.abs(h - l.refInicial.hora) < 1 ? l.refInicial : null;
    const rf = refeicaoNaRota(dia, h, leituraDaProxima(dia, h, ri?.leitura ?? ri?.ref), ri?.ref);
    if (rf.faixa) return 'M07-09';
    if (rf.chip) return 'M07-08';
    return 'M07-00';
  },
};
