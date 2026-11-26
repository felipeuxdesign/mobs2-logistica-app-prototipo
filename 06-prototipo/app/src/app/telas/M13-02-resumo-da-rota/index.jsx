// M13-02 · Resumo da rota: o turno em quatro números; logo depois, onde o olho está, a linha do tempo (os mesmos eventos,
// com a hora do fato, que a torre lê) e as 10 paradas; o mapa do dia e o km embaixo (C-135). As 10 paradas abrem numa
// tela, irmã da linha do tempo, com o desfecho e a hora de cada uma (M13-04); o toque no mapa abre a mesma tela.
// Encerrado sem rede, o resumo fecha no aparelho e diz o que ainda não subiu (M13-06, C-104).
import { Tela, Cabecalho, FaixaDaFila, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Linha, Poco, Seta, Aviso, Nw, Txt } from '../../ds/pecas.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { contagem } from '../../estado/dia.js';
import { MOCK, rota as ROTA, paradaDe, motivos } from '../../dados/mock.js';
import { hora as fmtHora, duracao, kmNum, km as fmtKm, milhar, hodometro, pessoa, plural, seg } from '../../dados/formatos.js';
import { ParadaNaLista } from '../M07-02-acompanhamento/index.jsx';

const MOTIVO = Object.fromEntries(motivos('nao_entrega').map((m) => [m.id, m.nome]));
const sp = (s) => s.replace(/ /g, ' ');

// os eventos do dia, com a hora do fato (A07, a linha do tempo)
export function eventosDoDia(dia) {
  const ev = [];
  const add = (h, t, sub, cor = 'primary') => h != null && ev.push({ h, t, sub, cor });
  add(dia.saida?.hora, 'Saída da UO', dia.saida?.modo === 'manual' ? 'Manual, sem a posição da cerca' : 'Cerca da portaria');
  add(dia.inicioEntregas?.hora, 'Início das entregas', paradaDe(1).nome);
  for (const p of dia.paradas) for (const e of p.entregas) if (e.desfecho === 'nao_entregue') add(e.hora, `Não-entrega na parada ${p.n}`, `${e.pedido} · ${(MOTIVO[e.motivo] ?? '').toLowerCase()}`, 'destructive');
  if (dia.area) {
    add(dia.area.entrada, 'Entrada na área proibida', `${MOCK.app.area.nome}${dia.area.alerta ? ` · alerta às ${fmtHora(dia.area.alerta)}` : ''}`, 'destructive');
    if (dia.area.saida) add(dia.area.saida, 'Saída da área', `${Math.round((dia.area.saida - dia.area.entrada) / 60)} min dentro`);
  }
  for (const p of dia.pausas) add(p.inicio, `Pausa · ${p.tipo.toLowerCase()}`, p.fim ? `${Math.round((p.fim - p.inicio) / 60)} min, até ${fmtHora(p.fim)}` : 'em andamento', 'warning');
  for (const p of dia.paradas) {
    const mp = paradaDe(p.n);
    if (p.chegada && p.chegada.hora > seg(mp.janela[1])) add(p.chegada.hora, `Parada ${p.n} fora da janela`, `${Math.round((p.chegada.hora - seg(mp.janela[1])) / 60)} min depois das ${mp.janela[1]}`, 'warning');
  }
  if (dia.retornoInicio) add(dia.retornoInicio, 'Fim das entregas', paradaDe(dia.paradas[dia.paradas.length - 1].n).nome);
  add(dia.chegadaUo?.hora, 'Chegada na UO', dia.chegadaUo?.modo === 'manual' ? 'Manual, sem a posição da cerca' : 'Cerca da portaria');
  const carga = dia.paradas.flatMap((p) => p.entregas.filter((e) => e.desfecho === 'nao_entregue').map((e) => e.pedido));
  if (carga.length) add(dia.cargaConferida, 'Carga conferida', `${carga.join(', ')}, pela expedição`, 'success');
  const c = contagem(dia);
  add(dia.encerrada, 'Rota encerrada', `${c.feitas} de ${c.total} entregas · ${sp(fmtKm(MOCK.app.km.total))}`, 'success');
  return ev.sort((a, b) => a.h - b.h);
}

function LinhaDoTempo({ eventos }) {
  return (
    <div className="cd"><div style={{ padding: '4px 0' }}>
      {eventos.map((e, i) => (
        <div key={i} style={{ position: 'relative', display: 'flex', gap: 12, padding: '9px 16px 9px' }}>
          {i < eventos.length - 1 && <span style={{ position: 'absolute', left: 73, top: 27, bottom: -9, width: 2, background: 'var(--border)' }} />}
          <span className="num" style={{ width: 44, flex: '0 0 44px', font: '600 15px/22px Inter, system-ui, sans-serif', color: 'var(--muted-foreground)' }}>{fmtHora(e.h)}</span>
          <span style={{ width: 12, height: 12, flex: '0 0 12px', borderRadius: '50%', background: `var(--${e.cor})`, marginTop: 5, boxShadow: '0 0 0 3px var(--surface)', position: 'relative', zIndex: 1 }} />
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}><b style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{e.t}</b><span className="t-sec"><Txt>{e.sub}</Txt></span></div>
        </div>
      ))}
    </div></div>
  );
}

const Indicador = ({ rotulo, valor, apoio }) => (
  <div className="cd" style={{ padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
    <span className="t-sec" style={{ fontSize: 14 }}>{rotulo}</span>
    <b className="t-num" style={{ color: 'var(--foreground)' }}>{valor}</b>
    <span className="t-sec" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{apoio}</span>
  </div>
);

export default function M13_02({ local, setLocal }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const c = contagem(dia);
  const eventos = eventosDoDia(dia);
  if (local.paradas) {
    return (
      <Tela rotulo={`As ${c.paradas} paradas`}>
        <Cabecalho voltar={() => setLocal({ paradas: false, aberta: null })} titulo={`As ${c.paradas} paradas`} subtitulo={<><Nw>{ROTA.codigo}</Nw>{' · 17/09'}</>} />
        <div className="bd"><div className="sc rola" style={{ paddingTop: 8, gap: 12, paddingBottom: 40 }}>
          <div className="cd"><div className="ls">
            {dia.paradas.map((p) => (
              <ParadaNaLista key={p.n} dia={dia} p={p} encerrada aberta={local.aberta === p.n} aoTocar={() => setLocal({ aberta: local.aberta === p.n ? null : p.n })} />
            ))}
          </div></div>
        </div></div>
      </Tela>
    );
  }
  if (local.linha) {
    return (
      <Tela rotulo="Linha do tempo">
        <Cabecalho voltar={() => setLocal({ linha: false })} titulo="Linha do tempo" subtitulo={<><Nw>{ROTA.codigo}</Nw>{' · 17/09'}</>} />
        <div className="bd"><div className="sc rola" style={{ paddingTop: 8, gap: 12, paddingBottom: 40 }}><LinhaDoTempo eventos={eventos} /></div></div>
      </Tela>
    );
  }
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  const pausaMin = dia.pausas.reduce((s, p) => s + ((p.fim ?? p.inicio) - p.inicio), 0) / 60;
  const fimRota = dia.chegadaUo?.hora ?? dia.encerrada;
  const emRota = dia.saida ? (fimRota - dia.saida.hora) / 60 - pausaMin : 0;
  const [p0, p1] = ROTA.plano.pausa;
  const prevPausa = (seg(p1) - seg(p0)) / 60;
  return (
    <Tela rotulo="Resumo da rota">
      <div className="hdx" style={{ flexDirection: 'column', gap: 2 }}>
        <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
          <h1>Resumo da rota</h1>

        </div>
        <p><Nw>{ROTA.codigo}</Nw>{` · encerrada às ${fmtHora(dia.encerrada)}`}</p>
        <p style={{ marginTop: 0 }}><Nw>{pessoa(dia.motorista)}</Nw></p>
      </div>
      {noAparelho > 0 && <FaixaDaFila n={noAparelho} aoVer={() => app.ir('M17')} />}
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 4, gap: 14, paddingBottom: 118 }}>
          {noAparelho > 0 && <Aviso tom="wa" icone="cloud-off">{`A rota encerrou no aparelho às ${fmtHora(dia.encerrada)}. A torre vê o encerramento quando ${noAparelho === 1 ? 'o registro subir' : `os ${noAparelho} registros subirem`}.`}</Aviso>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Indicador rotulo="Entregas" valor={`${c.feitas} de ${c.total}`} apoio={plural(c.nao, 'não entregue', 'não entregues')} />
            <Indicador rotulo="Km rodado" valor={kmNum(MOCK.app.km.total)} apoio={`previsto ${kmNum(ROTA.km_previsto)}`} />
            <Indicador rotulo="Tempo em rota" valor={duracao(emRota)} apoio={`das ${fmtHora(dia.saida?.hora ?? 0)} às ${fmtHora(fimRota)}, sem a pausa`} />
            <Indicador rotulo="Pausa" valor={sp(duracao(pausaMin))} apoio={`prevista de ${prevPausa}`} />
          </div>
          <div className="cd" style={{ padding: 0 }}><div className="ls">
            <Linha poco={<Poco icone="list-checks" />} titulo="Linha do tempo" apoio={`${eventos.length} eventos, os mesmos da torre`} fim={<Seta />} onClick={() => setLocal({ linha: true })} />
            <Linha poco={<Poco icone="map-pin" />} titulo={`As ${c.paradas} paradas`} apoio={`${c.feitas} entregues · ${plural(c.nao, 'não entregue', 'não entregues')}`} fim={<Seta />} onClick={() => setLocal({ paradas: true })} />
          </div></div>
          {/* o mapa do dia abre as 10 paradas; grupos de paradas que se encostam viram um ("2 a 10"), no formato da M05 */}
          <button type="button" className="cd" aria-label={`Mapa do dia. Abre as ${c.paradas} paradas`} style={{ height: 180, overflow: 'hidden', padding: 0, position: 'relative', display: 'block', width: '100%' }} onClick={() => setLocal({ paradas: true })}>
            <Mapa w={356} h={180} inicial="M13-02.0" rotulo="O mapa do dia: o realizado da R-014" />
          </button>
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Km ocioso</span><span>{`${sp(fmtKm(MOCK.app.km.ocioso_total))} · ida ${kmNum(MOCK.app.km.ocioso_ida)} e volta ${kmNum(MOCK.app.km.ocioso_volta)}`}</span></div>
              <div><span>Hodômetro</span><span>{`${milhar(dia.hodometroSaida)} a ${hodometro(dia.hodometroChegada ?? MOCK.app.hodometro.chegada)}`}</span></div>
              <div><span>Alertas no dia</span><span>{dia.area ? `1 · área proibida, ${fmtHora(dia.area.entrada)}` : 'Nenhum'}</span></div>
            </div>
          </div>
        </div>
        <BarraDeAcao><Botao icone="house" onClick={() => app.substituir(null, 'M04', {}, 'voltar')}>Voltar ao início</Botao></BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l, dia) => (l.paradas ? 'M13-04' : l.linha ? 'M13-03' : dia.fila.some((f) => f.st !== 'enviado') ? 'M13-06' : 'M13-02') };
