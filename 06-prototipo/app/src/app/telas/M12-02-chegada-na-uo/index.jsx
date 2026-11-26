// M12-02 · Chegada na UO: o hodômetro de chegada vem sugerido pelo km do dia e o motorista confere no painel.
// A carga não entregue espera a conferência da expedição; conferida, o encerramento libera (C-126). O dia sem
// não-entrega não tem carga a devolver, e o encerramento libera direto (M12-07).
import { useEffect } from 'react';
import { Tela, Cabecalho, Toast, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Etapas, Aviso, Linha, Poco, Etiqueta, Nw } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { H, contagem } from '../../estado/dia.js';
import { MOCK, rota as ROTA, paradaDe, motivos } from '../../dados/mock.js';
import { hora as fmtHora, km as fmtKm, milhar, plural } from '../../dados/formatos.js';
import { ms } from '../../ds/movimento.js';

const UO_NOME = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const MOTIVO = Object.fromEntries(motivos('nao_entrega').map((m) => [m.id, m.nome]));

export default function M12_02({ local, setLocal, ativa }) {
  const app = useApp();
  const dia = app.dia;
  const itens = dia.paradas.flatMap((p) => p.entregas.filter((e) => e.desfecho === 'nao_entregue').map((e) => ({ ...e, n: p.n })));
  const sugerido = dia.hodometroSaida + Math.round(MOCK.app.km.total);
  const hodo = local.hodo ?? sugerido;
  const conferida = dia.cargaConferida;

  // a expedição confere no sistema: no protótipo, a conferência chega sozinha, na hora do mock (12:48, PA-18)
  useEffect(() => {
    if (!ativa || conferida || !itens.length || local.parado || app.estatico) return undefined;
    const t = setTimeout(() => {
      const h = Math.max(app.agora(), H.carga);
      app.fato(h);
      app.mudarDia((d) => naFila({ ...d, cargaConferida: h }, { t: 'Carga conferida', h, sub: itens.map((e) => e.pedido).join(', ') }, app.rede()));
      setLocal({ toast: true });
    }, ms('--dur-slow') * 9);
    return () => clearTimeout(t);
  }, [ativa, conferida]);

  const ir = () => {
    app.fato(Math.max(app.agora(), H.hodometro));
    app.mudarDia((d) => ({ ...d, hodometroChegada: hodo, etapa: 'encerramento' }));
    app.ir('M13');
  };
  const ok = conferida || !itens.length;
  return (
    <Tela rotulo="Chegada na UO">
      <Cabecalho voltar={() => app.voltar()} titulo="Chegada na UO" subtitulo={`${UO_NOME} · ${fmtHora(dia.chegadaUo?.hora ?? H.chegadaUo)}`} />
      <Etapas atual="retorno" />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 16, paddingBottom: 118 }}>
          <Aviso tom="ok">Chegada às <b>{fmtHora(dia.chegadaUo?.hora ?? H.chegadaUo)}</b>{` ${dia.chegadaUo?.modo === 'manual' ? 'manual, sem a posição da cerca' : 'pela cerca da portaria'}. A volta deu ${fmtKm(MOCK.app.km.ocioso_volta).replace(/ /g, ' ')} de ocioso.`}</Aviso>
          <div className="fd">
            <label htmlFor="m23-hodo">Hodômetro de chegada</label>
            <div className="fi">
              <input id="m23-hodo" className="vl" inputMode="numeric" value={milhar(hodo)} onChange={(e) => { const n = e.target.value.replace(/\D/g, ''); setLocal({ hodo: n ? Number(n) : 0 }); }} />
              <span className="t-sec">km</span>
            </div>
            <span className="hp">{`Sugerido pelo km do dia: ${milhar(dia.hodometroSaida)} na saída + ${fmtKm(MOCK.app.km.total).replace(/ /g, ' ')}. Confira no painel.`}</span>
          </div>
          {itens.length === 0 && (
            <>
              <Eyebrow>Devolução de carga</Eyebrow>
              <div className="cd"><div className="ls">
                <Linha poco={<Poco icone="package-check" tom="ok" />} titulo="Nada a devolver" apoio={`As ${contagem(dia).total} entregas foram feitas`} />
              </div></div>
            </>
          )}
          {itens.length > 0 && (
            <>
              <Eyebrow>{`Devolução de carga · ${plural(itens.length, 'entrega', 'entregas')}`}</Eyebrow>
              <div className="cd"><div className="ls">
                {itens.map((e) => (
                  <Linha key={e.pedido} estilo={{ alignItems: 'flex-start', paddingTop: 14, paddingBottom: 14 }} poco={<Poco icone={conferida ? 'package-check' : 'package-x'} tom={conferida ? 'ok' : 'wa'} />} titulo={e.pedido} apoioClasse="wr"
                    apoio={<>{`Parada ${e.n} · ${paradaDe(e.n).nome}`}<br />{`Não entregue às ${fmtHora(e.hora)} · ${(MOTIVO[e.motivo] ?? '').toLowerCase()}`}<span style={{ display: 'flex', marginTop: 8 }}>{conferida ? <Etiqueta tom="ok" ponto>{`Conferida às ${fmtHora(conferida)}`}</Etiqueta> : <Etiqueta tom="wa" ponto>A conferir pela expedição</Etiqueta>}</span></>} />
                ))}
              </div></div>
              <div className="t-sec" style={{ margin: '-4px 4px 0' }}>{conferida ? `Conferida pela expedição às ${fmtHora(conferida)}.` : 'A expedição confere no sistema. Conferida, o encerramento libera.'}</div>
            </>
          )}
        </div>
        <BarraDeAcao>{ok ? <Botao iconeDepois="arrow-right" onClick={ir}>Ir pro encerramento</Botao> : <Botao variante="dis" icone="loader-circle">Aguardando a conferência da carga</Botao>}</BarraDeAcao>
        {local.toast && conferida && (
          <Toast titulo="Carga conferida pela expedição" texto={<><Nw>{itens.map((e) => e.pedido).join(', ')}</Nw>{` · ${fmtHora(conferida)}`}</>} posicao={{ bottom: 110 }} aoSumir={() => setLocal({ toast: false })} fixo={local.toastFixo} />
        )}
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l, dia) => (dia.cargaConferida ? 'M12-03' : !dia.paradas.some((p) => p.entregas.some((e) => e.desfecho === 'nao_entregue')) ? 'M12-07' : 'M12-02') };
