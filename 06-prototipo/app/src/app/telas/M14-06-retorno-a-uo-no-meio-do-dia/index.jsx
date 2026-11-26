// M14-06 · Retorno à UO no meio do dia: não é o retorno final; volta pra UO e sai de novo sem encerrar. O motivo é
// obrigatório e vem de Parâmetros, com o nome e a regra da foto (C-128). Cada ida e volta gera um par de cruzamentos
// de cerca e um trecho de km ocioso. A chegada é a cerca da portaria: o veículo anda até ela no mapa, como nas outras
// pernas, pelo caminho até a volta do realizado, no tempo da volta do mock (PA-36).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Radio, Aviso } from '../../ds/pecas.jsx';
import { LugarVazio, Miniatura } from '../../ds/evidencia.jsx';
import Icone from '../../ds/Icone.jsx';
import Manobra from '../../ds/Manobra.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { Uo, Veiculo, Cerca, Linha as LinhaDoMapa } from '../../mapa/marcas.jsx';
import { enquadrar, UO, pontoNoKm, kmNaHora, caminhoAteUo, noCaminho } from '../../mapa/geo.js';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { naFila } from '../../estado/registros.js';
import { proximaParada, temDesfecho } from '../../estado/dia.js';
import { MOCK, rota as ROTA, motivos, paradaDe } from '../../dados/mock.js';
import { hora as fmtHora, seg } from '../../dados/formatos.js';

const UO_NOME = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const MOTIVOS = motivos('retorno_uo');
const PRA = { reabastecimento: 'pra reabastecer', 'devolucao-de-carga': 'pra devolver a carga', 'recarga-de-mercadoria': 'pra recarregar', 'reparo-mecanico': 'pro reparo', 'sos-ou-emergencia': 'pela emergência' };
// o caminho até a UO, de onde o veículo estava na hora da saída, e a hora da chegada: a perna do quadro sai às 09:41 e
// chega às 10:12 (M14-08); de outra hora, o caminho dela na mesma velocidade. Saindo na hora do quadro (até 2 min de
// diferença), vale a chegada dele, como a hora do fato no caminho (PA-02)
export const caminhoDoRetorno = (inicio) => caminhoAteUo(pontoNoKm(kmNaHora(inicio)));
const PERNA_DO_QUADRO = { inicio: seg('09:41'), chegada: seg('10:12') };
export function chegadaDoRetorno(inicio) {
  const { inicio: i0, chegada: c0 } = PERNA_DO_QUADRO;
  if (Math.abs(inicio - i0) <= 120) return c0;
  return inicio + Math.round((c0 - i0) * (caminhoDoRetorno(inicio).comp / caminhoDoRetorno(i0).comp));
}
const ICONE = { reabastecimento: 'fuel', 'devolucao-de-carga': 'package-x', 'recarga-de-mercadoria': 'package-check', 'reparo-mecanico': 'wrench', 'sos-ou-emergencia': 'triangle-alert' };

export default function M14_06({ local, setLocal }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const { motivo = null, foto = null } = local;
  const r = dia.retornoMeio;
  const prox = proximaParada(dia);
  const abertas = dia.paradas.filter((p) => !temDesfecho(p)).length;
  const mt = MOTIVOS.find((x) => x.id === (r?.motivo ?? motivo));

  if (r && r.chegada != null) {
    const veic = UO.xy;
    const vista = enquadrar([UO.xy], 390, 844, { zMax: 1100, zMin: 1100, folga: [120, 40, 330, 40] });
    const cena = (v) => ({ tela: <><Cerca vista={v} xy={UO.xy} raioM={130} /><Uo vista={v} xy={UO.xy} /><Veiculo vista={v} xy={veic} rumo={0} tamanho={44} /></> });
    const sair = () => {
      const h = app.agora();
      app.mudarDia((d) => naFila({ ...d, retornoMeio: null, retornosMeio: [...d.retornosMeio, { ...r, saida: h }] }, { t: 'Saída da UO', h, sub: `de novo, rumo à parada ${prox?.n ?? ''}` }, app.rede()));
      app.cenario('feliz');
      app.substituir('M04', 'M07', {}, 'avancar');
    };
    return (
      <Tela rotulo="No pátio" sobreMapa>
        <div className="bd" style={{ position: 'absolute', inset: 0 }}>
          <div className="map"><Mapa w={390} h={844} inicial={local.refInicial ? 'M14-08.0' : null} vivo={!local.refInicial} vista={vista} cena={cena} rotulo="O pátio do CD Barreiro" /></div>
          <div className="mn gl" style={{ top: 52, color: 'var(--foreground)' }} role="status">
            <div className="m1"><Manobra glifo="chegada" cor="var(--foreground)" /><div style={{ minWidth: 0 }}><div className="d">No pátio</div><div className="s">{UO_NOME}</div></div></div>
          </div>
          <div className="eta gl" style={{ padding: '16px 12px 12px' }}>
            <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <span className="pc "><Icone nome={ICONE[mt?.id] ?? 'warehouse'} tamanho={24} /></span>
              <div style={{ flex: 1 }}>
                <div className="eb pr" style={{ margin: '0 0 2px' }}>{`${mt?.nome ?? ''} · desde ${fmtHora(r.chegada)}`}</div>
                <div className="t-tit">{prox ? `Próxima: parada ${prox.n}` : UO_NOME}</div>
                {prox && <div className="t-sec">{`${paradaDe(prox.n).nome} · ${paradaDe(prox.n).endereco}`}</div>}
              </div>
            </div>
            <div className="t-sec" style={{ margin: '12px 2px 0' }}>{prox ? `A saída registra na cerca. O trecho até a ${prox.n} conta como ocioso.` : 'A saída registra na cerca.'}</div>
            <div style={{ marginTop: 14 }}><Botao icone="navigation" onClick={sair}>{prox ? `Sair de novo pra parada ${prox.n}` : 'Sair de novo'}</Botao></div>
          </div>
        </div>
      </Tela>
    );
  }

  if (r) {
    // a caminho da portaria: o veículo anda até a cerca, e a chegada registra nela (PA-36)
    const c = caminhoDoRetorno(r.inicio);
    const chega = r.chega ?? chegadaDoRetorno(r.inicio);
    const pos = noCaminho(c, (m.hora - r.inicio) / Math.max(1, chega - r.inicio));
    const vista = enquadrar([pos.xy, UO.xy], 390, 500, { folga: [60, 60, 60, 60], zMax: 900 });
    const cena = (v) => ({ tela: <><LinhaDoMapa vista={v} pts={pos.resto} tipo="rota" /><Uo vista={v} xy={UO.xy} /><Veiculo vista={v} xy={pos.xy} rumo={pos.rumo} tamanho={36} /></> });
    return (
      <Tela rotulo="Voltar à UO">
        <Cabecalho fechar={() => app.voltar()} titulo="Voltar à UO" subtitulo="Sem encerrar a rota" />
        <div className="bd">
          <div className="map" style={{ height: 500 }}><Mapa w={390} h={500} vivo vista={vista} cena={cena} rotulo={`A caminho do ${UO_NOME}`} /></div>
          <div className="sh" style={{ height: 256 }}>
            <div style={{ padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
                <span className="pc "><Icone nome="warehouse" tamanho={22} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="eb" style={{ margin: '0 0 2px' }}>{`${mt?.nome ?? ''} · sem encerrar`}</div>
                  <div className="t-tit">{UO_NOME}</div>
                  <div className="t-sec">A chegada registra na cerca da portaria</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Tela>
    );
  }

  const voltar = () => {
    const h = app.agora();
    app.mudarDia((d) => naFila({ ...d, retornoMeio: { motivo, inicio: h, chega: chegadaDoRetorno(h), chegada: null, foto } }, { t: 'Retorno à UO', h, sub: mt.nome.toLowerCase() }, app.rede()));
  };
  return (
    <Tela rotulo="Voltar à UO">
      <Cabecalho fechar={() => app.voltar()} titulo="Voltar à UO" subtitulo="Sem encerrar a rota" />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
          <Aviso tom="in">{`Não é o retorno final: você vai ao ${UO_NOME} e sai de novo. As paradas que faltam continuam na rota.`}</Aviso>
          <Eyebrow>Motivo · obrigatório</Eyebrow>
          <div className="cd"><div className="ls" role="radiogroup" aria-label="Motivo do retorno">
            {MOTIVOS.map((x) => <Linha key={x.id} titulo={x.nome} apoio={x.foto_obrigatoria ? 'Pede foto' : null} fim={<Radio on={motivo === x.id} />} sel={motivo === x.id} papel="radio" marcado={motivo === x.id} onClick={() => setLocal({ motivo: x.id })} />)}
          </div></div>
          {mt?.foto_obrigatoria && (foto
            ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><Miniatura foto="painel" rotulo="Foto" apoio={fmtHora(foto)} /></div>
            : <LugarVazio icone="camera" titulo="Fotografar" apoio="O que mostra o problema" altura={116} onClick={() => setLocal({ foto: app.agora() })} />)}
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Destino</span><span>{UO_NOME}</span></div>
              <div><span>Paradas em aberto</span><span>{prox ? `${abertas} · a próxima é a ${prox.n}` : '0'}</span></div>
              <div><span>A rota</span><span>continua aberta</span></div>
            </div>
          </div>
        </div>
        <BarraDeAcao>
          {!mt ? <Botao variante="dis">Falta o motivo</Botao> : mt.foto_obrigatoria && !foto ? <Botao variante="dis">Falta a foto</Botao> : <Botao icone="navigation" onClick={voltar}>{`Voltar à UO ${PRA[mt.id] ?? ''}`.trim()}</Botao>}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  sobreMapa: (l, dia) => dia.retornoMeio?.chegada != null,
  refDe: (l, dia) => (dia.retornoMeio?.chegada != null ? 'M14-08' : l.motivo ? 'M14-07' : 'M14-06'),
};
