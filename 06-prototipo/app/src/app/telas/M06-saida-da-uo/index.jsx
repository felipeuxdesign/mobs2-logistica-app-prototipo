// M06 · Saída da UO: o checklist de dois itens trava o deslocamento (C-97, revista em 20/11/2026: o lacre se confere na
// operação, fora do app). A saída não é o botão: nasce quando o
// veículo cruza a cerca da portaria (M06-03). Sem GPS, a saída manual, que sobe marcada (C-98).
import { useEffect } from 'react';
import { Tela, Cabecalho, Veu, Dialogo, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Caixa, Etapas, Aviso } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import Navegacao from '../comum/Navegacao.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { MOCK, rota as ROTA, paradaDe } from '../../dados/mock.js';
import { hora as fmtHora, seg } from '../../dados/formatos.js';
import { ms } from '../../ds/movimento.js';
import { H } from '../../estado/dia.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const ITENS = MOCK.app.checklist;
const ICONES = ['package-check', 'file-text'];

export default function M06({ local, setLocal, ativa }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const { manual = false, toastSaida = false } = local;
  const feitos = dia.checklist.filter(Boolean).length;
  const marcar = (i) => app.mudarDia((d) => ({ ...d, checklist: d.checklist.map((x, j) => (j === i ? !x : x)) }));

  // a saída registrou na cerca: o toast confirma e, quando some, a navegação segue até a 1ª parada (M08)
  useEffect(() => {
    if (ativa && !app.estatico && dia.saida && dia.deslocamento && !toastSaida && !local.refInicial) setLocal({ toastSaida: true });
  }, [ativa, dia.saida]);
  // com a folha do Mais ações aberta por cima da navegação (C-209), a troca espera a folha fechar e descer (o tempo da
  // troca de tela, do token): senão a pilha trocava com a folha na tela, e ela sumia sozinha
  const seguir = () => (ativa ? app.substituir('M04', 'M08', {}, 'nenhum') : setLocal({ seguirDepois: true }));
  useEffect(() => {
    if (!ativa || !local.seguirDepois || app.estatico) return undefined;
    const t = setTimeout(() => app.substituir('M04', 'M08', {}, 'nenhum'), ms('--dur-slow'));
    return () => clearTimeout(t);
  }, [ativa, local.seguirDepois]);

  if (dia.deslocamento) {
    const saiu = !!dia.saida;
    const chip = !saiu ? (
      <div className="chip-m gl" style={{ left: 8, right: 8, top: 188, justifyContent: 'center', color: 'var(--foreground)' }}>
        <Icone nome="radar" tamanho={18} cor="var(--primary)" />
        A saída registra quando cruzar a cerca
      </div>
    ) : null;
    const toast = saiu && (toastSaida || local.refInicial?.ref === 'M06-03')
      ? { titulo: `Saída da UO registrada às ${fmtHora(dia.saida.hora)}`, texto: dia.saida.modo === 'manual' ? 'Manual, sem a posição da cerca' : `Cerca da portaria do ${UO}`, posicao: { top: 188 }, fixo: local.refInicial?.ref === 'M06-03' }
      : null;
    return (
      <Navegacao dia={dia} refInicial={local.refInicial} refLeitura={!saiu ? 'M06-02' : m.hora === H.saida ? 'M06-03' : null} chip={chip} toast={toast}
        aoFecharToast={seguir} topoControles={chip ? 236 : toast ? 268 : 188} semGps={!m.gps && !saiu}
        semGpsSaida aoSair={() => app.mudarDia((d) => ({ ...d, deslocamento: !!d.saida }))} aoParadas={() => app.ir('M07-02')} aoMais={() => app.folha('M14')}
        aoCheguei={() => { app.mudarDia((d) => ({ ...d, deslocamento: false })); setLocal({ manual: true }); }} />
    );
  }

  const registrarManual = () => {
    const h = Math.max(app.agora(), H.saida);
    app.fato(h);
    app.mudarDia((d) => ({ ...d, deslocamento: true, saida: { hora: h, modo: 'manual' }, status: 'em_andamento' }));
    setLocal({ manual: false, toastSaida: true });
  };
  const iniciar = () => {
    app.fato(H.deslocamento);
    app.mudarDia((d) => ({ ...d, deslocamento: true }));
  };
  return (
    <Tela rotulo="Saída da UO">
      <Cabecalho voltar={() => app.voltar()} titulo="Saída da UO" subtitulo={`${UO} · ${ROTA.codigo}`} />
      <Etapas atual="saida" />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 0, gap: 12, paddingBottom: 118 }}>
          <div style={{ position: 'relative', height: 236, overflow: 'hidden', margin: '0 -16px' }}>
            <Mapa w={390} h={236} inicial="M06-00.0" rotulo="O pátio do CD Barreiro, com a cerca, a portaria e o veículo" />
            <div className="chip-m gl" style={{ left: 8, top: 12, color: 'var(--foreground)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 0 4px var(--primary-soft)' }} />
              No pátio · dentro da cerca
            </div>
          </div>
          {!m.gps && <Aviso tom="wa" icone="satellite-dish"><b>Sem sinal de GPS.</b> A saída não vai registrar sozinha na cerca.</Aviso>}
          <div className="row t-sec" style={{ gap: 8, margin: '-2px 4px 0' }}>
            <Icone nome="flag" tamanho={18} />
            <span>{`1ª parada: ${paradaDe(1).nome}`}</span>
          </div>
          <Eyebrow>{`Antes de sair · ${feitos} de ${ITENS.length}`}</Eyebrow>
          <div className="cd"><div className="ls" role="group" aria-label="Checklist de saída">
            {ITENS.map((it, i) => (
              <Linha key={it.item} poco={<Poco icone={ICONES[i]} tom={dia.checklist[i] ? 'ok' : 'ne'} />} titulo={it.item} apoio={it.detalhe} fim={<Caixa on={dia.checklist[i]} />}
                papel="checkbox" marcado={dia.checklist[i]} rotulo={`${it.item}, ${it.detalhe}`}
                onClick={() => marcar(i)} />
            ))}
          </div></div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button type="button" className="bt ghost w-auto mu" style={{ padding: '0 12px' }} onClick={() => setLocal({ manual: true })}>
              <Icone nome="satellite-dish" tamanho={20} />
              Sem GPS? Registrar a saída manual
            </button>
          </div>
        </div>
        <BarraDeAcao>
          {feitos < ITENS.length ? <Botao variante="dis">{ITENS.length - feitos === 1 ? 'Falta 1 item pra sair' : `Faltam ${ITENS.length - feitos} itens pra sair`}</Botao> : <Botao icone="navigation" onClick={iniciar}>Iniciar o deslocamento</Botao>}
        </BarraDeAcao>
        {manual && (
          <>
            <Veu top aoTocar={() => setLocal({ manual: false })} />
            <Dialogo titulo="Registrar a saída manual?" acoes={<><Botao onClick={registrarManual}>Registrar a saída manual</Botao><Botao variante="ghost" onClick={() => setLocal({ manual: false })}>Esperar o GPS</Botao></>}>
              <p>{`A torre recebe a saída às ${fmtHora(Math.max(m.hora, H.saida))} como manual, sem a posição da cerca. Use só se o GPS não voltar.`}</p>
            </Dialogo>
          </>
        )}
      </div>
    </Tela>
  );
}

export const meta = {
  sobreMapa: (l, dia) => dia.deslocamento,
  refDe: (l, dia) => {
    if (l.manual) return 'M06-04';
    if (dia.deslocamento) return dia.saida ? 'M06-03' : 'M06-02';
    return dia.checklist.every(Boolean) ? 'M06-01' : 'M06-00';
  },
};
