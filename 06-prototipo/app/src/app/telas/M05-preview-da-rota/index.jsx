// M05 · Preview da rota: o dia inteiro antes de sair. O traçado previsto pelas ruas, as paradas (as próximas demais
// viram um grupo), a UO e o resumo do plano; as 10 paradas abrem numa folha (C-129).
import { Tela, Cabecalho, Folha, Veu, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Etiqueta, Nw } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { useApp } from '../../estado/acoes.js';
import { MOCK, rota as ROTA, paradas as PARADAS } from '../../dados/mock.js';
import { km, faixa, plural, seg } from '../../dados/formatos.js';
import { contagem } from '../../estado/dia.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;

export function PoçoDaParada({ n }) {
  return (
    <span style={{ width: 32, height: 32, flex: '0 0 32px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: '700 14px/18px Inter, system-ui, sans-serif', fontVariantNumeric: 'tabular-nums', background: 'var(--surface)', color: 'var(--foreground)', boxShadow: 'inset 0 0 0 2px var(--map-stop-brd)' }}>{n}</span>
  );
}

export default function M05({ local, setLocal }) {
  const app = useApp();
  const { lista = false } = local;
  const total = contagem(app.dia).total;
  const [p0, p1] = ROTA.plano.pausa;
  const escolher = () => { app.fato(seg('06:34')); app.ir('M05-02'); };
  return (
    <Tela rotulo="Preview da rota">
      <Cabecalho voltar={() => app.voltar()} titulo={<><Nw>{ROTA.codigo}</Nw>{` · ${ROTA.nome}`}</>} rotuloTitulo={`${ROTA.codigo} · ${ROTA.nome}`} subtitulo={`${ROTA.qtd_locais} paradas · ${total} entregas`} />
      <div className="bd">
        <div className="sc rola" style={{ padding: '0 0 118px', gap: 14 }}>
          <div style={{ position: 'relative', height: 300, overflow: 'hidden' }}>
            <Mapa w={390} h={300} inicial={lista ? 'M05-01.0' : 'M05-00.0'} rotulo="O traçado previsto da rota, com as paradas e a UO" />
            <div className="chip-m gl" style={{ left: 8, bottom: 12, color: 'var(--foreground)' }}>
              <svg width="26" height="6" aria-hidden="true"><path d="M1 3 H25" stroke="var(--map-previsto)" strokeWidth="3" strokeDasharray="6 4" /></svg>
              {`Previsto · ${km(ROTA.km_previsto)}`}
            </div>
          </div>
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="cd pd" style={{ padding: '6px 16px' }}>
              <div className="kv">
                <div><span>Km previsto</span><span><span className="row" style={{ gap: 8, justifyContent: 'flex-end' }}><Etiqueta tom="ol">Calculado</Etiqueta>{km(ROTA.km_previsto)}</span></span></div>
                <div><span>Saída prevista</span><span>{ROTA.inicio}</span></div>
                <div><span>Retorno previsto</span><span>{ROTA.fim}</span></div>
                <div><span>Pausa prevista</span><span>{faixa(p0, p1)}</span></div>
                <div><span>UO de saída</span><span>{UO}</span></div>
              </div>
            </div>
            {/* o link de texto com 44 de altura, a folga devolvida na margem (A01) */}
            <button type="button" className="row lnk" style={{ width: '100%', justifyContent: 'space-between', padding: '11px 4px', margin: '-9px 0' }} onClick={() => setLocal({ lista: true })}>
              {`Ver as ${ROTA.qtd_locais} paradas`}
              <Icone nome="chevron-right" tamanho={20} cor="var(--primary)" />
            </button>
          </div>
        </div>
        <BarraDeAcao><Botao iconeDepois="arrow-right" onClick={escolher}>Escolher o veículo</Botao></BarraDeAcao>
        {lista && (
          <>
            <Veu aoTocar={() => setLocal({ lista: false })} />
            <Folha titulo={`As ${ROTA.qtd_locais} paradas`} aoFechar={() => setLocal({ lista: false })} estilo={{ height: 560 }} className="mv-sobe-folha" pe={false}>
              <div className="ls rola" style={{ paddingBottom: 'var(--glass-bar-bottom)', overflowY: 'auto', flex: 1, minHeight: 0 }}>
                {PARADAS.map((p) => (
                  <div key={p.n} className="rw1">
                    <PoçoDaParada n={p.n} />
                    <div className="tx"><b>{p.nome}</b><span className="">{`${p.endereco} · ${plural(p.entregas, 'entrega', 'entregas')}`}</span></div>
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
                      <b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{p.previsto}</b>
                      <span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{faixa(...p.janela)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Folha>
          </>
        )}
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.lista ? 'M05-01' : 'M05-00') };
