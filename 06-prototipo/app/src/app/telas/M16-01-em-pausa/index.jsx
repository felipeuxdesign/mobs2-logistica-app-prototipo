// M16-01 · Em pausa: a pausa é estado, não passagem. O cronômetro diz quanto passou; passou da prevista, fica âmbar e diz
// até quando vai a tolerância (C-102); passou da tolerância, fica vermelho e diz desde quando está fora da janela: a
// torre já recebeu (M16-05, C-136). Só Retomar as entregas (C-124); a ocorrência fica no Mais ações.
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Aviso } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo, mundo } from '../../../mundo/mundo.js';
import { pausaAberta, proximaParada } from '../../estado/dia.js';
import { retomarPausa } from '../../estado/registros.js';
import { MOCK, rota as ROTA, paradaDe, janelaDoCd, ativoDe } from '../../dados/mock.js';
import { hora as fmtHora, cronometro, seg } from '../../dados/formatos.js';

const ICONE = Object.fromEntries(MOCK.app.pausas.map((p) => [p.tipo, p.icone]));

export default function M16_01() {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const p = pausaAberta(dia) ?? dia.pausas[dia.pausas.length - 1];
  const [p0, p1] = ROTA.plano.pausa;
  const ini = seg(p0), fimPrev = seg(p1);
  const previstaMin = Math.round((fimPrev - ini) / 60);
  const decorrido = m.hora - p.inicio;
  const passou = m.hora > fimPrev;
  const tolerancia = (janelaDoCd(ROTA.uo, ativoDe(dia.veiculo).modelo)?.tolerancia_s ?? 600);
  const fora = m.hora > fimPrev + tolerancia;
  const cor = fora ? 'var(--destructive)' : passou ? 'var(--warning-fg)' : null;
  const pct = passou ? 100 : Math.min(100, (Math.floor(decorrido / 60) / Math.round((fimPrev - p.inicio) / 60)) * 100);
  const prox = proximaParada(dia);
  const retomar = () => {
    const r = retomarPausa(app.dia, app.agora(), app.rede());
    app.fato(r.hora);
    app.mudarDia(() => r.dia);
    app.praRota({ toast: { tipo: 'pausa', fim: r.hora, pausa: r.pausa } }, 'voltar');
  };
  return (
    <Tela rotulo="Em pausa">
      <Cabecalho voltar={() => app.voltar()} titulo="Em pausa" subtitulo={`${p.tipo} · desde ${fmtHora(p.inicio)}`} mais={() => app.folha('M14')} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
          <div className="cd" style={{ padding: '24px 20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }} role="timer" aria-label={`Pausa de ${cronometro(decorrido)}`}>
            <span className={`pc${fora ? ' da' : passou ? ' wa' : ''}`} style={{ width: 56, height: 56, flex: '0 0 56px', borderRadius: 'var(--radius-lg)', marginBottom: 8 }}><Icone nome={ICONE[p.tipo] ?? 'coffee'} tamanho={28} /></span>
            <b className="num" style={{ font: '600 56px/64px Inter, system-ui, sans-serif', letterSpacing: '-0.02em', color: cor ?? 'var(--foreground)' }}>{cronometro(decorrido)}</b>
            <span className="t-sec" style={{ color: cor ?? 'var(--muted-foreground)' }}>{passou ? `${Math.floor((m.hora - fimPrev) / 60)} min além da prevista` : `de pausa · prevista de ${previstaMin} min`}</span>
            <div style={{ width: '100%', marginTop: 16, height: 8, borderRadius: 'var(--radius-2xs)', background: 'var(--surface-sunken)', overflow: 'hidden' }}>
              <i style={{ display: 'block', height: 8, width: `${pct.toFixed(2)}%`, background: fora ? 'var(--destructive)' : passou ? 'var(--warning)' : 'var(--primary)', borderRadius: 'var(--radius-2xs)' }} />
            </div>
            <div className="row t-sec num" style={{ width: '100%', justifyContent: 'space-between', fontSize: 13, lineHeight: '18px', fontWeight: 500, marginTop: 6 }}>
              <span>{`Começou ${fmtHora(p.inicio)}`}</span><span>{`Prevista até ${p1}`}</span>
            </div>
          </div>
          {fora
            ? <Aviso tom="da" icone="clock-alert"><b>{`Fora da janela desde ${fmtHora(fimPrev + tolerancia)}.`}</b> A tolerância da pausa venceu, e a torre recebeu o alerta junto com você.</Aviso>
            : passou && <Aviso tom="wa" icone="clock-alert">A tolerância vai até <b>{fmtHora(fimPrev + tolerancia)}</b>. Passou disso, a torre recebe a pausa como fora da janela.</Aviso>}
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Rastreamento</span><span>Ligado · o GPS não para</span></div>
              {prox && <div><span>Próxima parada</span><span>{`${prox.n} · ${paradaDe(prox.n).nome}`}</span></div>}
              <div><span>Pausa prevista</span><span>{`${p0} a ${p1}`}</span></div>
            </div>
          </div>
        </div>
        <BarraDeAcao><Botao icone="play" onClick={retomar}>Retomar as entregas</Botao></BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => {
    const p = pausaAberta(dia);
    if (!p) return 'M16-03';
    return mundo.estado.hora > seg(ROTA.plano.pausa[1]) + (janelaDoCd(ROTA.uo, ativoDe(dia.veiculo).modelo)?.tolerancia_s ?? 600) ? 'M16-05' : 'M16-01';
  },
};
