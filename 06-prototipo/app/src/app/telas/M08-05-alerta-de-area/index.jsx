// M08-05 · Alerta de área: o detalhe que a faixa da navegação abre (D-15). A área no mapa, a regra do lote do veículo,
// a tolerância e o caminho pra justificar. A saída da área fecha a infração com a duração (M08-06); o relato do
// Justificar vai junto com o alerta e não apaga a infração (M14-09).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Aviso, Ativo, Nw } from '../../ds/pecas.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { enquadrar, A01, pontoNoKm, kmNaHora } from '../../mapa/geo.js';
import { cenaDaRota } from '../comum/CenaDaRota.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { MOCK } from '../../dados/mock.js';
import { hora as fmtHora, faixa } from '../../dados/formatos.js';

const AREA = MOCK.areas.areas.find((a) => a.codigo === MOCK.app.area.codigo);
const A = MOCK.app.area;
// a regra do lote em que o veículo da rota está (areas.json)
const loteDe = (ativo) => AREA.lotes.find((l) => l.ativos.includes(ativo)) ?? AREA.lotes[0];
const regraDe = (l) => `Lote ${l.numero} · ${A.dias}, ${faixa(l.das, l.ate)}`;

export default function M08_05({ local }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const area = dia.area ?? { entrada: null, alerta: null, saida: null };
  const ref = meta.refDe(local, dia);
  const veic = pontoNoKm(kmNaHora(m.hora));
  const vista = enquadrar([...A01.xy, veic], 390, 196, { folga: [20, 20, 20, 20], zMax: 900 });
  const cena = cenaDaRota({ dia, hora: m.hora, tamanhoVeiculo: 36, semGps: !m.gps });
  const dentro = area.saida != null && area.entrada != null ? Math.round((area.saida - area.entrada) / 60) : null;
  return (
    <Tela rotulo="Alerta de área">
      <Cabecalho voltar={() => app.voltar()} titulo="Alerta de área" subtitulo={`${A.nome} · área proibida`} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 0, gap: 14, paddingBottom: 200 }}>
          {/* dentro da área, o quadro corta o mini mapa em 176 (o mapa segue com 196, preso no topo); fora, 196 (M08-05 e M08-06) */}
          <div style={{ position: 'relative', height: area.saida != null ? 196 : 176, margin: '0 -16px', overflow: 'hidden' }}>
            <Mapa w={390} h={196} inicial={local.refInicial ? `${ref}.0` : null} vivo={!local.refInicial} vista={vista} cena={cena} rotulo={`A área ${A.codigo} e o veículo`} />
          </div>
          {area.saida != null ? (
            <Aviso tom="ok" icone="log-out"><b>{`Você saiu da área às ${fmtHora(area.saida)}.`}</b>{` Foram ${dentro} min dentro. O alerta fechou com a duração.`}</Aviso>
          ) : (
            <Aviso tom="da" icone="ban"><b>Você está numa área proibida.</b>{area.alerta != null
              ? ` Entrou às ${fmtHora(area.entrada)}; a tolerância de ${A.tolerancia_min} min venceu às ${fmtHora(area.alerta)} e a torre recebeu o alerta. Siga a rota pra sair.`
              : ` Entrou às ${fmtHora(area.entrada)}; a torre recebe o alerta se passar de ${A.tolerancia_min} min dentro. Siga a rota pra sair.`}</Aviso>
          )}
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Área</span><span><Nw>{A.codigo}</Nw>{` · ${A.nome}`}</span></div>
              <div><span>Regra do seu veículo</span><span>{regraDe(loteDe(dia.veiculo))}</span></div>
              <div><span>Tolerância</span><span>{`${A.tolerancia_min} min dentro`}</span></div>
              <div><span>Veículo</span><span><Ativo codigo={dia.veiculo} /></span></div>
            </div>
          </div>
        </div>
        <BarraDeAcao>
          <Botao icone="navigation" onClick={() => app.voltar()}>Voltar à navegação</Botao>
          <Botao variante="ghost" icone="message-square-text" onClick={() => app.tarefa('M14-01', { justificar: true })}>Justificar</Botao>
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => (dia.area?.saida != null ? 'M08-06' : 'M08-05'),
};
