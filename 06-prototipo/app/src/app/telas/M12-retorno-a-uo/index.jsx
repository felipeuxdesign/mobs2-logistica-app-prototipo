// M12 · Retorno à UO: o desfecho da última parada abre a perna de volta (C-103). A chegada é cerca: entrar na portaria
// registra sozinho (M12-01). A carga não entregue volta com o motorista. Sem GPS, a chegada manual, marcada (C-98).
// Passada a janela da rota com a tolerância, o cartão diz por quanto, e o alerta fecha com a chegada (M12-06, C-136).
import { useState } from 'react';
import { Tela, Cabecalho, FaixaDaFila, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Etiqueta, Aviso, Etapas, Linha, Poco } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import Manobra from '../../ds/Manobra.jsx';
import { NumerosDoCartao } from '../../ds/execucao.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { enquadrar, pontoNoKm, kmNaHora, UO, rumoNoKm, trecho, KM_DA_CHEGADA } from '../../mapa/geo.js';
import { Linha as LinhaDoMapa, Uo, Veiculo, Cerca } from '../../mapa/marcas.jsx';
import { leituraDaProxima } from '../../mapa/navegacao.js';
import { useApp } from '../../estado/acoes.js';
import { useMundo, mundo } from '../../../mundo/mundo.js';
import { naFila } from '../../estado/registros.js';
import { MOCK, rota as ROTA, paradaDe, motivos, janelaDoCd, ativoDe } from '../../dados/mock.js';
import { hora as fmtHora, minutos, plural, seg } from '../../dados/formatos.js';
import { H } from '../../estado/dia.js';

const UO_NOME = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const MOTIVO = Object.fromEntries(motivos('nao_entrega').map((m) => [m.id, m.nome]));

export function CargaQueVolta({ dia }) {
  const itens = dia.paradas.flatMap((p) => p.entregas.filter((e) => e.desfecho === 'nao_entregue').map((e) => ({ ...e, n: p.n })));
  return { itens, lista: itens.map((e) => (
    <Linha key={e.pedido} estilo={{ alignItems: 'flex-start', paddingTop: 14, paddingBottom: 14 }} poco={<Poco icone="package-x" tom="ne" />} titulo={e.pedido} apoioClasse="wr"
      apoio={<>{`Parada ${e.n} · ${paradaDe(e.n).nome}`}<br />{`Não entregue às ${fmtHora(e.hora)} · ${(MOTIVO[e.motivo] ?? '').toLowerCase()}`}</>} />
  )) };
}

export default function M12({ local }) {
  const app = useApp();
  const m = useMundo();
  const [recentrar, setRecentrar] = useState(0);
  const noAparelho = app.dia.fila.filter((f) => f.st !== 'enviado').length;
  const dia = app.dia;
  const ref = local.refInicial && Math.abs(m.hora - local.refInicial.hora) < 1 ? local.refInicial : null;
  const r = leituraDaProxima(dia, m.hora, ref?.ref);
  const { itens, lista } = CargaQueVolta({ dia });
  const km = dia.chegadaUo ? KM_DA_CHEGADA.UO : kmNaHora(m.gps ? m.hora : m.gpsHora ?? m.hora);
  const veic = pontoNoKm(km);

  if (dia.chegadaUo) {
    // a janela da rota fecha no fim previsto, mais a tolerância do CD pro modelo (parametros.json)
    const fecha = seg(ROTA.fim) + (janelaDoCd(ROTA.uo, ativoDe(dia.veiculo).modelo)?.tolerancia_s ?? 0);
    const fora = dia.chegadaUo.hora > fecha ? Math.round((dia.chegadaUo.hora - fecha) / 60) : 0;
    const vista = enquadrar([UO.xy, veic], 390, 844, { folga: [180, 60, 300, 60], zMax: 1300 });
    const cena = (v) => ({ tela: <><Cerca vista={v} xy={UO.xy} raioM={130} /><Uo vista={v} xy={UO.xy} /><Veiculo vista={v} xy={veic} rumo={rumoNoKm(km - 0.01)} tamanho={44} /></> });
    return (
      <Tela rotulo="Chegada na UO" sobreMapa>
        <div className="bd" style={{ position: 'absolute', inset: 0 }}>
          <div className="map"><Mapa w={390} h={844} inicial={ref ? `${ref.ref}.0` : null} vivo={!ref} vista={vista} cena={cena} rotulo="A chegada na cerca da UO" /></div>
          <div className="mn" style={{ top: 52 }} role="status">
            <div className="m1"><Manobra glifo="chegada" /><div style={{ minWidth: 0 }}><div className="d">Chegou</div><div className="s">{UO_NOME}</div></div></div>
          </div>
          <div className="eta gl" style={{ padding: '16px 12px 12px' }}>
            <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <span className="pc ok"><Icone nome="warehouse" tamanho={24} /></span>
              <div style={{ flex: 1 }}>
                <div className="eb pr" style={{ margin: '0 0 2px' }}>{`Chegada registrada · ${fmtHora(dia.chegadaUo.hora)}`}</div>
                <div className="t-tit">{UO_NOME}</div>
                <div className="t-sec">{`${dia.chegadaUo.modo === 'manual' ? 'Manual, sem a posição da cerca' : 'Pela cerca da portaria'} · ${plural(itens.length, 'entrega', 'entregas')} pra conferir`}</div>
              </div>
            </div>
            {fora > 0 && (
              <div style={{ marginTop: 16 }}>
                <Aviso tom="da" icone="clock-alert"><b>{`Fora da janela por ${minutos(fora)}.`}</b>{` A rota fechava às ${ROTA.fim}, com tolerância até ${fmtHora(fecha)}; o alerta fechou com a chegada.`}</Aviso>
              </div>
            )}
            <div style={{ marginTop: 16 }}><Botao iconeDepois="arrow-right" onClick={() => app.substituir('M04', 'M12-02', {})}>Concluir a chegada</Botao></div>
          </div>
        </div>
      </Tela>
    );
  }

  const semGps = !m.gps;
  // o respiro em cima e à direita: o halo do veículo não encosta no Centralizar. Com os três números no cartão (C-206), o
  // mapa perdeu 18 de altura e o desenho subiu 10, como nos quadros (M12-00 e M12-04): a vista é a mesma, 10 acima
  const enq = enquadrar([veic, UO.xy], 390, semGps ? 212 : 300, { folga: [100, 96, 40, 40], zMax: 900 });
  const vista = { ...enq, ay: semGps ? enq.ay : enq.ay - 10 / 300, recentrar };
  const cena = (v) => ({
    base: <><LinhaDoMapa vista={v} pts={trecho(0, km)} tipo="realizado" /><LinhaDoMapa vista={v} pts={trecho(km, KM_DA_CHEGADA.UO)} tipo="rota" /></>,
    tela: <><Uo vista={v} xy={UO.xy} /><Veiculo vista={v} xy={veic} rumo={rumoNoKm(km)} tamanho={36} semGps={semGps} /></>,
  });
  const manual = () => {
    const h = app.agora();
    app.mudarDia((d) => naFila({ ...d, chegadaUo: { hora: h, modo: 'manual' } }, { t: 'Chegada na UO', h, sub: 'manual' }, app.rede()));
  };
  return (
    <Tela rotulo="Retorno à UO">
      <Cabecalho voltar={() => app.voltar()} titulo="Retorno à UO" subtitulo={`${UO_NOME} · chega ${r.chega}`} mais={() => app.folha('M14')} />
      <Etapas atual="retorno" />
      {/* com registro no aparelho, a faixa da fila (C-90) embaixo das etapas (M12-04): o Ver fila abre a fila (PA-24); com
          a rede de volta, a faixa some (M12-00) */}
      {noAparelho > 0 && <FaixaDaFila n={noAparelho} aoVer={() => app.ir('M17')} />}
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 0, gap: 14, paddingBottom: semGps ? 200 : 118 }}>
          {/* o quadro corta o mapa (que segue com a altura dele, preso no topo): em 160 sem GPS, pro aviso subir (M12-05), em
              222 com a faixa da fila em cima (M12-04) e, no resto, em 282, pra a carga que volta continuar na primeira tela
              (regra 12, C-206) */}
          <div style={{ position: 'relative', height: semGps ? 160 : noAparelho > 0 ? 222 : 282, margin: '0 -16px', overflow: 'hidden' }}>
            <Mapa w={390} h={semGps ? 212 : 300} inicial={ref ? `${ref.ref}.0` : null} vivo={!ref} vista={vista} cena={cena} interativo rotulo="A perna de volta até o CD Barreiro: arraste pra mover, pince pra aproximar" />
            <div className="mc" style={{ top: 12 }}><button type="button" className="gl" aria-label="Centralizar no veículo" onClick={() => setRecentrar((x) => x + 1)}><Icone nome="locate-fixed" tamanho={24} /></button></div>
          </div>
          <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
            <span className="pc "><Icone nome="warehouse" tamanho={22} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="eb" style={{ margin: '0 0 2px' }}>{`Fim das entregas às ${fmtHora(dia.retornoInicio ?? H.saida)}`}</div>
              <div className="t-tit">{UO_NOME}</div>
              <div className="t-sec">A chegada registra na cerca da portaria</div>
            </div>
          </div>
          {/* os três números, como no cartão da próxima parada (C-206); sem GPS, no lugar deles, a última posição */}
          {semGps ? (
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <Etiqueta tom="wa" icone="satellite-dish">{`Última posição às ${fmtHora(m.gpsHora ?? m.hora)}`}</Etiqueta>
            </div>
          ) : (
            <NumerosDoCartao chega={r.chega} faltam={r.faltam} restante={r.restante} />
          )}
          {semGps && <Aviso tom="wa" icone="satellite-dish"><b>{`Sem sinal de GPS desde ${fmtHora(m.gpsHora ?? m.hora)}.`}</b> A chegada não vai registrar sozinha.</Aviso>}
          {itens.length > 0 && <Eyebrow>{`Volta com você · ${plural(itens.length, 'entrega', 'entregas')}`}</Eyebrow>}
          {itens.length > 0 && <div className="cd"><div className="ls">{lista}</div></div>}
        </div>
        <BarraDeAcao>
          {/* o primário em cima e o secundário embaixo, os dois na largura toda (19/10) */}
          <Botao icone="navigation" onClick={() => app.ir('M08')}>Navegar até a UO</Botao>
          {semGps && <Botao variante="ghost" icone="map-pin" onClick={manual}>Registrar a chegada manual</Botao>}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  sobreMapa: (l, dia) => !!dia.chegadaUo,
  refDe: (l, dia) => (dia.chegadaUo ? (l.refInicial?.ref === 'M12-06' ? 'M12-06' : 'M12-01') : !mundo.estado.gps ? 'M12-05' : dia.fila.some((f) => f.st !== 'enviado') ? 'M12-04' : 'M12-00'),
};
