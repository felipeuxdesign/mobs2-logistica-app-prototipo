// M11 · Registro de não-entrega: os motivos de Parâmetros, os mais usados primeiro; o da torre não aparece (C-101).
// A busca aparece porque são 11 (C-92). O motivo que pede foto abre as duas fotos, a situação e a fachada (C-123), e
// cada uma abre a câmera com o guia, no molde da M10-01 (M11-03, M11-04, C-139), e passa pela conferência, com o título de
// quem é a foto e a pergunta do que tem que aparecer (M11-12, M11-13, C-201); a foto aberta pela miniatura não tem quadro na
// M11 e fica no endereço da câmera dela. O motivo sem foto diz isso e libera o
// registro na hora (M11-08). A observação (opcional) e o Trocar o motivo ficam na tela desde a escolha do motivo. Com mais
// de um pedido por fazer, a parada inteira (C-144): os pedidos marcados em cima dos motivos (M11-09); escolhido o motivo,
// eles recolhem numa linha, com o Trocar os pedidos (M11-10); um motivo, um jogo de fotos e uma observação valem pra
// todos, e cada pedido recebe o seu registro (M11-11).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Radio, Txt, Caixa } from '../../ds/pecas.jsx';
import { Busca, Campo } from '../../ds/campos.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import Icone from '../../ds/Icone.jsx';
import { Miniatura, Camera } from '../../ds/evidencia.jsx';
import { useApp } from '../../estado/acoes.js';
import { registrarNaoEntregas } from '../../estado/registros.js';
import { motivos, paradaDe, MOCK } from '../../dados/mock.js';
import { emSequencia } from '../../dados/formatos.js';
import { hora as fmtHora, mb, seg } from '../../dados/formatos.js';

const MOTIVOS = motivos('nao_entrega');
const FOTOS = [['situacao', 'Situação', 'O que impediu', 1.4], ['fachada', 'Fachada', 'A frente do local', 1.1]];
// a câmera de cada foto (C-139): a situação é o portão fechado e o interfone; a fachada, a frente com o nome
const CAMERAS = {
  situacao: { titulo: 'Foto da situação', guia: [40, 150, 370, 600], dicaTopo: 98, dica: 'Mostre o que impediu a entrega', apoio: 'A foto vai pra torre com a hora e a posição' },
  fachada: { titulo: 'Foto da fachada', guia: [16, 160, 374, 620], dicaTopo: 108, dica: 'Enquadre a frente do local, com o nome', apoio: 'Mostra que você esteve no endereço' },
};
// a conferência de cada foto, depois do disparo (a regra 4 da M10 vale pras três câmeras, M11-12 e M11-13, C-201): a
// pergunta do que tem que aparecer, no molde da do canhoto
const CONFERIR = { situacao: 'O que impediu a entrega aparece?', fachada: 'A frente do local e o nome aparecem?' };
const apoioDoMotivo = (x) => (x.foto_obrigatoria ? 'Pede 2 fotos' : 'Sem foto');

function FotoVazia({ titulo, apoio, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Fotografar: ${titulo}`} className="toque"
      style={{ height: 128, borderRadius: 'var(--radius-md)', background: 'var(--surface-muted)', boxShadow: 'inset 0 0 0 1.5px var(--border-strong)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '23px 16px 0', gap: 6, textAlign: 'center', border: 0 }}>
      <span style={{ color: 'var(--primary)' }}><Icone nome="camera" tamanho={28} /></span>
      <b style={{ font: '600 16px/22px Inter, system-ui, sans-serif', color: 'var(--primary)' }}>{titulo}</b>
      <span className="t-sec">{apoio}</span>
    </button>
  );
}

export default function M11({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const n = local.n ?? 3;
  const mp = paradaDe(n);
  const p = dia.paradas.find((x) => x.n === n);
  const { busca = '', motivo = null, fotos = {}, buscando = false, camera = null, foco = null, revisao = null, parada = false, desmarcados = [], trocandoPedidos = false } = local;
  // a parada inteira: os pedidos por fazer, marcados; o desmarcado sai deste registro e segue a fazer na parada
  const pendentes = p.entregas.filter((e) => !e.desfecho);
  const marcados = parada ? pendentes.filter((e) => !desmarcados.includes(e.pedido)).map((e) => e.pedido) : [];
  const pedido = parada ? marcados[0] : local.pedido ?? pendentes[0]?.pedido;
  const pedidos = parada ? marcados : [pedido];
  // o teclado do iPhone, no palco, com a busca ou a observação em foco (M11-01 e M11-05, PA-10)
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos, foto } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco;
  const m = MOTIVOS.find((x) => x.id === motivo);
  const lista = busca ? MOTIVOS.filter((x) => x.nome.toLowerCase().includes(busca.toLowerCase())) : MOTIVOS;
  // a não-entrega do dia (a PED-88207 na parada 3): as fotos e o registro na hora do mock (08:09), nunca antes do relógio
  const ehDoDia = n === MOCK.app.nao_entrega.parada && pedido === MOCK.app.nao_entrega.pedido;
  const horaDoFato = () => Math.max(app.agora(), ehDoDia ? seg(MOCK.app.nao_entrega.hora) : 0);
  // o disparo para a foto pra conferir; Usar a foto põe a miniatura, Tirar outra volta pra câmera
  // o local da parada nas cenas da câmera: o letreiro é a primeira palavra do nome, e o número, o do endereço
  const lugar = { letreiro: mp.nome.split(' ')[0].toLocaleUpperCase('pt-BR'), numero: mp.endereco.split(', ').pop() };
  const tirar = (k) => { const h = horaDoFato(); app.fato(h); setLocal({ camera: null, revisao: { k, modo: 'conferir', h } }); };
  const faltam = m?.foto_obrigatoria ? FOTOS.filter(([k]) => !fotos[k]) : [];
  const registrar = () => {
    const h = horaDoFato();
    app.fato(h);
    const d = registrarNaoEntregas(app.dia, n, pedidos, motivo, Object.keys(fotos), h, app.rede(), local.observacao ?? null);
    app.mudarDia(() => d);
    // as paradas puladas (PA-21) e a última parada: o relógio vai pra saída (a da última pulada, ou o fim das entregas)
    const ate = d.pulouAte ?? (d.etapa === 'retorno' ? d.retornoInicio : null);
    if (ate != null) setTimeout(() => app.fato(ate), 0);
    if (d.etapa === 'retorno') app.substituir('M04', 'M12', {});
    else if (!d.paradas.find((x) => x.n === n).entregas.every((e) => e.desfecho)) app.substituir('M04', 'M09', { n });
    else app.substituir('M04', 'M07', { toast: pedidos.length > 1 ? { tipo: 'nao-entregas', k: pedidos.length } : { tipo: 'nao-entrega', pedido } }, 'descer');
  };
  if (revisao) {
    const { k, modo, h } = revisao;
    const [, rotuloFoto, , tam] = FOTOS.find(([x]) => x === k);
    // o título da conferência diz de quem é a foto: o pedido, ou, na parada inteira com mais de um marcado, quantos (C-201)
    const de = pedidos.length > 1 ? `${pedidos.length} pedidos` : pedido;
    const rotuloConferencia = `${CAMERAS[k].titulo} · ${de}`;
    return (
      <Tela rotulo={modo === 'conferir' ? rotuloConferencia : rotuloFoto} barraAbsoluta>
        {modo === 'conferir' ? (
          <Camera modo="conferir" cena={k} local={lugar} titulo={<>{`${CAMERAS[k].titulo} · `}<span className="nw">{de}</span></>} rotulo={rotuloConferencia} dica={CONFERIR[k]} apoio="Se ficou tremida ou cortada, tire outra"
            aoFechar={() => setLocal({ revisao: null })} aoTirarOutra={() => setLocal({ revisao: null, camera: k })}
            aoUsar={() => setLocal({ revisao: null, fotos: { ...fotos, [k]: h } })} />
        ) : (
          <Camera modo="aberta" cena={k} local={lugar} titulo={rotuloFoto} dica={`Tirada às ${fmtHora(fotos[k])} · ${mb(tam)}`} apoio="A foto nova troca esta"
            aoFechar={() => setLocal({ revisao: null })} aoTirarOutra={() => setLocal({ revisao: null, camera: k })} />
        )}
      </Tela>
    );
  }
  if (camera) {
    const c = CAMERAS[camera];
    return (
      <Tela rotulo={c.titulo} barraAbsoluta>
        <Camera cena={camera} local={lugar} titulo={c.titulo} guia={c.guia} dicaTopo={c.dicaTopo} dica={c.dica} apoio={c.apoio} aoFechar={() => setLocal({ camera: null })} aoDisparar={() => tirar(camera)} />
      </Tela>
    );
  }
  let botao;
  if (!m) botao = <Botao variante="dis">Falta o motivo</Botao>;
  else if (faltam.length) botao = <Botao variante="dis">{faltam.length === 2 ? 'Falta a foto da situação e da fachada' : `Falta a foto da ${faltam[0][1].toLowerCase()}`}</Botao>;
  else botao = <Botao icone="check" onClick={registrar}>{pedidos.length > 1 ? <span>{`Registrar ${pedidos.length} `}<span className="nw">não-entregas</span></span> : 'Registrar a não-entrega'}</Botao>;
  // a parada inteira, em cima dos motivos: os pedidos marcados (M11-09); com o motivo escolhido, recolhidos numa linha (M11-10)
  // sem pedido não há não-entrega: o último marcado não desmarca (o desenho não tem o texto do nenhum marcado aqui)
  const alternar = (pd) => {
    if (desmarcados.includes(pd)) setLocal({ desmarcados: desmarcados.filter((x) => x !== pd) });
    else if (marcados.length > 1) setLocal({ desmarcados: [...desmarcados, pd] });
  };
  // a linha recolhida: com todos os por fazer, As 2 entregas da parada; com um só, a posição dele, como na lista
  const doRecolhido = marcados.length === 1
    ? `Entrega ${p.entregas.findIndex((e) => e.pedido === marcados[0]) + 1} de ${p.entregas.length}`
    : `As ${marcados.length} entregas da parada`;
  const osPedidos = parada && (m && !trocandoPedidos ? (
    <>
      <Eyebrow>{`Não entregues · ${marcados.length}`}</Eyebrow>
      <div className="cd"><div className="ls">
        <Linha titulo={<>{emSequencia(marcados.map((x) => <span key={x} className="nw">{x}</span>))}</>} rotulo={emSequencia(marcados).join('')}
          apoio={doRecolhido} />
      </div></div>
      <button type="button" className="lnk" style={{ margin: '-15px 4px -7px', padding: '11px 0', fontSize: 16, textAlign: 'left', alignSelf: 'flex-start' }} onClick={() => setLocal({ trocandoPedidos: true })}>Trocar os pedidos</button>
    </>
  ) : (
    <>
      <Eyebrow>Não entregues nesta parada</Eyebrow>
      <div className="cd"><div className="ls" role="group" aria-label="Não entregues nesta parada">
        {pendentes.map((e) => {
          const on = !desmarcados.includes(e.pedido);
          return <Linha key={e.pedido} titulo={e.pedido} apoio={`Entrega ${p.entregas.indexOf(e) + 1} de ${p.entregas.length}`} fim={<Caixa on={on} />} papel="checkbox" marcado={on} rotulo={`${e.pedido}, não entregue`} onClick={() => alternar(e.pedido)} />;
        })}
      </div></div>
      <div className="t-sec" style={{ margin: '-4px 4px 0' }}>Desmarque a que foi entregue.</div>
    </>
  ));
  return (
    <Tela rotulo="Não-entrega">
      <Cabecalho fechar={() => app.voltar()} titulo="Não-entrega" subtitulo={<Txt>{parada ? `Parada ${n} · ${mp.nome}` : `${pedido} · ${mp.nome}`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ top: tecladoDesenhado && emFoco === 'obs' ? -100 : undefined, paddingTop: 8, gap: 12, paddingBottom: 118 }} {...eventos}>
          {osPedidos}
          {m ? (
            <>
              <Eyebrow>Motivo</Eyebrow>
              <div className="cd"><div className="ls">
                <Linha titulo={m.nome} apoio={apoioDoMotivo(m)} fim={<Radio on />} sel papel="radio" marcado />
              </div></div>
              {/* o link de texto com 44 de altura, a folga devolvida na margem (A01) */}
              <button type="button" className="lnk" style={{ margin: '-15px 4px -7px', padding: '11px 0', fontSize: 16, textAlign: 'left', alignSelf: 'flex-start' }} onClick={() => setLocal({ motivo: null, fotos: {} })}>Trocar o motivo</button>
              {!m.foto_obrigatoria && (
                <>
                  <Eyebrow>Evidência</Eyebrow>
                  <div className="t-sec" style={{ margin: '-4px 4px 0' }}>Este motivo não pede foto. A torre recebe com a hora e a posição.</div>
                </>
              )}
              {m.foto_obrigatoria && (
                <>
                  <Eyebrow>Evidência · obrigatória pra esse motivo</Eyebrow>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {FOTOS.map(([k, t, a, tam]) => (fotos[k]
                      ? <Miniatura key={k} foto={k} rotulo={t} apoio={`${fmtHora(fotos[k])} · ${mb(tam).replace(/ /g, ' ')}`} estilo={{ animation: 'aparece var(--dur-base) var(--ease) backwards' }}
                          aoTocar={() => setLocal({ revisao: { k, modo: 'aberta' } })} />
                      : <FotoVazia key={k} titulo={t} apoio={a} onClick={() => setLocal({ camera: k })} />))}
                  </div>
                </>
              )}
              <Campo id="m11-obs" nome="obs" emFoco={emFoco === 'obs'} rotulo="Observação" area valor={local.observacao ?? ''} placeholder="Opcional: o que você viu no local" aoMudar={(v) => setLocal({ observacao: v })} />
            </>
          ) : (
            <>
              <Eyebrow>{busca || buscando ? 'Motivo' : 'Motivo · os mais usados primeiro'}</Eyebrow>
              <Busca nome="busca" valor={busca} aoMudar={(v) => setLocal({ busca: v })} placeholder="Buscar motivo" foco={buscando || !!busca}
                cursorDesenhado={foto && emFoco === 'busca'} aoTocar={() => setLocal({ buscando: true })} />
              <div className="cd"><div className="ls" role="radiogroup" aria-label="Motivo da não-entrega">
                {lista.map((x) => (
                  <Linha key={x.id} titulo={x.nome} apoio={apoioDoMotivo(x)} fim={<Radio />} papel="radio" marcado={false} onClick={() => setLocal({ motivo: x.id, busca: '', buscando: false })} />
                ))}
              </div></div>
              {busca && <div className="t-sec" style={{ margin: '-2px 4px 0' }}>{`${lista.length} de ${MOTIVOS.length} motivos`}</div>}
            </>
          )}
        </div>
        {tecladoDesenhado
          ? <TecladoComBarra teclado={{ tipo: 'alfabetico', retorno: emFoco === 'busca' ? 'buscar' : 'retorno' }} barra={botao} />
          : <BarraDeAcao>{botao}</BarraDeAcao>}
      </div>
    </Tela>
  );
}

export const meta = {
  barraClara: (l) => !!l.camera || !!l.revisao,
  refDe: (l) => {
    // a foto parada pra conferir tem o quadro dela (M11-12 e M11-13, C-201); a aberta pela miniatura não tem quadro na M11 e
    // fica na câmera da foto
    if (l.revisao?.modo === 'conferir') return l.revisao.k === 'fachada' ? 'M11-13' : 'M11-12';
    const foto = l.camera ?? l.revisao?.k;
    if (foto) return foto === 'fachada' ? 'M11-04' : 'M11-03';
    if (l.parada) return l.motivo && !l.trocandoPedidos ? 'M11-10' : 'M11-09';
    if (l.motivo && !MOTIVOS.find((x) => x.id === l.motivo)?.foto_obrigatoria) return 'M11-08';
    if (l.motivo) return Object.keys(l.fotos ?? {}).length === 2 ? (l.foco === 'obs' ? 'M11-05' : 'M11-06') : 'M11-02';
    if (l.busca) return 'M11-01';
    return 'M11-00';
  },
};
