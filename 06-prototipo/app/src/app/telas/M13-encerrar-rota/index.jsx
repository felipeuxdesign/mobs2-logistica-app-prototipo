// M13 · Encerrar rota: as quatro condições, cada uma com o que falta. O botão diz quantas faltam; voltar às entregas
// segue aberto e nada do que foi registrado reabre. A fila avisa e não trava (C-104); encerrar pede confirmação (C-125).
import { Tela, Cabecalho, Veu, Dialogo, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Etapas, Linha, Seta, Txt, Nw } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { PoçoDaParada } from '../M05-preview-da-rota/index.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { H, contagem, temDesfecho } from '../../estado/dia.js';
import { MOCK, rota as ROTA, paradaDe } from '../../dados/mock.js';
import { hora as fmtHora, km as fmtKm, kmNum, milhar, hodometro, plural } from '../../dados/formatos.js';

const UO_NOME = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;

function Condicao({ ok, aviso, titulo, apoio }) {
  return (
    <Linha estilo={{ alignItems: 'flex-start', paddingTop: 14, paddingBottom: 14 }} apoioClasse="wr" titulo={titulo} apoio={apoio}
      poco={<span style={{ color: ok ? 'var(--success)' : aviso ? 'var(--warning)' : 'var(--destructive)', display: 'inline-flex', alignSelf: 'flex-start', marginTop: 2 }}><Icone nome={ok ? 'circle-check' : aviso ? 'triangle-alert' : 'circle-x'} tamanho={24} /></span>} />
  );
}

export default function M13({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const c = contagem(dia);
  const sem = dia.paradas.filter((p) => !temDesfecho(p));
  const carga = dia.paradas.flatMap((p) => p.entregas.filter((e) => e.desfecho === 'nao_entregue').map((e) => e.pedido));
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  const conds = [
    { ok: !sem.length, titulo: `As ${c.paradas} paradas com desfecho`, apoio: !sem.length ? `${c.feitas} entregues e ${plural(c.nao, 'não entregue', 'não entregues')}` : `${plural(sem.length, 'parada sem desfecho', 'paradas sem desfecho')}: ${sem.map((p) => `a ${p.n}, ${paradaDe(p.n).nome}`).join('; ')}` },
    { ok: !!dia.chegadaUo, titulo: 'Veículo na cerca da UO', apoio: dia.chegadaUo ? `Desde ${fmtHora(dia.chegadaUo.hora)}, portaria do ${UO_NOME}` : `Fora da cerca da portaria do ${UO_NOME}` },
    { ok: !carga.length || !!dia.cargaConferida, titulo: 'Carga não entregue conferida', apoio: !carga.length ? 'Nenhuma carga volta' : dia.cargaConferida ? <>{<Nw>{carga.join(', ')}</Nw>}{`, pela expedição às ${fmtHora(dia.cargaConferida)}`}</> : <>{<Nw>{carga.join(', ')}</Nw>}{' aguardando a expedição'}</> },
    { ok: !noAparelho, aviso: !!noAparelho, titulo: 'Fila de sincronização', apoio: noAparelho ? `${plural(noAparelho, 'registro no aparelho', 'registros no aparelho')} · não trava` : 'Tudo enviado' },
  ];
  const faltam = conds.filter((x) => !x.ok && !x.aviso).length;
  const encerrar = () => {
    const h = Math.max(app.agora(), H.encerrada);
    app.fato(h);
    app.mudarDia((d) => naFila({ ...d, encerrada: h, etapa: 'encerrada', status: 'concluida' }, { t: 'Rota encerrada', h, sub: `${c.feitas} de ${c.total} entregas · ${fmtKm(MOCK.app.km.total)}` }, app.rede()));
    app.substituir(null, 'M13-02', {}, 'avancar');
  };
  return (
    <Tela rotulo="Encerrar rota">
      <Cabecalho voltar={() => app.voltar()} titulo="Encerrar rota" subtitulo={<Txt>{`${ROTA.codigo} · ${UO_NOME}`}</Txt>} />
      <Etapas atual="encerrada" />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: sem.length ? 200 : 118 }}>
          <Eyebrow>{`Pra encerrar · ${conds.filter((x) => x.ok || x.aviso).length} de 4`}</Eyebrow>
          <div className="cd"><div className="ls">{conds.map((x) => <Condicao key={x.titulo} {...x} />)}</div></div>
          {sem.length > 0 ? (
            <>
              <Eyebrow>Sem desfecho</Eyebrow>
              <div className="cd"><div className="ls">
                {sem.map((p) => <Linha key={p.n} poco={<PoçoDaParada n={p.n} />} titulo={paradaDe(p.n).nome} apoio={`${paradaDe(p.n).endereco} · ${plural(p.entregas.filter((e) => !e.desfecho).length, 'entrega', 'entregas')}`} fim={<Seta />} onClick={() => app.ir('M09', { n: p.n })} />)}
              </div></div>
              <div className="t-sec" style={{ margin: '-4px 4px 0' }}>{`Registre a entrega ou a não-entrega da ${sem.length === 1 ? `parada ${sem[0].n}` : 'parada'}. Nada do que já foi registrado reabre.`}</div>
            </>
          ) : (
            <>
              <Eyebrow>O dia</Eyebrow>
              <div className="cd pd" style={{ padding: '6px 16px' }}>
                <div className="kv">
                  <div><span>Entregas</span><span>{`${c.feitas} de ${c.total}`}</span></div>
                  <div><span>Km rodado</span><span>{`${fmtKm(MOCK.app.km.total).replace(/ /g, ' ')} · previsto ${kmNum(ROTA.km_previsto)}`}</span></div>
                  <div><span>Hodômetro</span><span>{`${milhar(dia.hodometroSaida)} a ${hodometro(dia.hodometroChegada ?? MOCK.app.hodometro.chegada)}`}</span></div>
                </div>
              </div>
            </>
          )}
        </div>
        <BarraDeAcao>
          {faltam ? <Botao variante="dis">{faltam === 1 ? 'Falta 1 condição pra encerrar' : `Faltam ${faltam} condições pra encerrar`}</Botao> : <Botao icone="flag" onClick={() => setLocal({ confirmar: true })}>Encerrar a rota</Botao>}
          {sem.length > 0 && <Botao variante="ghost" icone="arrow-left" onClick={() => app.ir('M09', { n: sem[0].n })}>Voltar às entregas</Botao>}
        </BarraDeAcao>
        {local.confirmar && (
          <>
            <Veu top aoTocar={() => setLocal({ confirmar: false })} />
            <Dialogo titulo={<>Encerrar a <Nw>{ROTA.codigo}</Nw>?</>} rotulo={`Encerrar a ${ROTA.codigo}?`}
              acoes={<><Botao onClick={encerrar}>Encerrar a rota</Botao><Botao variante="ghost" onClick={() => setLocal({ confirmar: false })}>Agora não</Botao></>}>
              <p>{`Depois de encerrar, a rota fecha e nada mais pode ser registrado nela. A torre vê o encerramento às ${fmtHora(Math.max(app.agora(), H.encerrada))}.`}</p>
            </Dialogo>
          </>
        )}
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => (l.confirmar ? 'M13-01' : dia.paradas.every(temDesfecho) && dia.cargaConferida ? 'M13-00' : 'M13-05'),
};
