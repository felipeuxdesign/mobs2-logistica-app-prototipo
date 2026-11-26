// M07-02 · Acompanhamento: um mapa e uma lista, com uma seleção só (C-121, é consulta). A folha tem três alturas
// (espiando 196, no meio 400, cheia 736); tocar numa parada no mapa centra nela e abre a linha dela na lista (M07-05).
// O realizado do dia aparece inteiro, com a passagem pela A-01 e o desvio das 08:55 (C-110). O Voltar da parada abre aqui,
// com a parada em destaque (M07-10, C-145): um toque na linha dela volta pra parada. O detalhe de uma parada diz que
// registro errado se resolve com a torre (C-149).
import { useEffect, useRef, useState } from 'react';
import { Tela, Cabecalho } from '../../casca/casca.jsx';
import { Etiqueta, Txt } from '../../ds/pecas.jsx';
import { ProgressoDasEntregas } from '../../ds/execucao.jsx';
import Icone from '../../ds/Icone.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { enquadrar, PARADAS_GEO, pontoNoKm, kmNaHora } from '../../mapa/geo.js';
import { cenaDaRota } from '../comum/CenaDaRota.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { contagem, estadoDaParada, proximaParada } from '../../estado/dia.js';
import { paradaDe, rota as ROTA, motivos } from '../../dados/mock.js';
import { hora as fmtHora, plural } from '../../dados/formatos.js';
import { alvoDaPerna } from '../../mapa/navegacao.js';
import { ms } from '../../ds/movimento.js';

const ALTURAS = [196, 400, 736];
const CORPO = 736;
const MOTIVO = Object.fromEntries(motivos('nao_entrega').map((m) => [m.id, m.nome]));

function PocoDaParada({ n, est }) {
  const base = { width: 32, height: 32, flex: '0 0 32px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: '700 14px/18px Inter, system-ui, sans-serif', fontVariantNumeric: 'tabular-nums' };
  const v = {
    entregue: { background: 'var(--success)', color: 'var(--on-signal)' },
    nao_entregue: { background: 'var(--destructive)', color: 'var(--on-signal)' },
    proxima: { background: 'var(--surface)', color: 'var(--primary)', boxShadow: 'inset 0 0 0 2.5px var(--primary), 0 0 0 4px var(--primary-soft)' },
    // na parada, a linha leva o anel da próxima: ela ainda é a parada da vez (M07-10)
    atual: { background: 'var(--surface)', color: 'var(--primary)', boxShadow: 'inset 0 0 0 2.5px var(--primary), 0 0 0 4px var(--primary-soft)' },
    fora_da_janela: { background: 'var(--surface)', color: 'var(--destructive)', boxShadow: 'inset 0 0 0 2.5px var(--destructive)' },
    pendente: { background: 'var(--surface)', color: 'var(--foreground)', boxShadow: 'inset 0 0 0 2px var(--map-stop-brd)' },
  }[est];
  return <span style={{ ...base, ...v }}>{n}</span>;
}

// a linha de cada parada, com o desfecho e a hora; tocada, abre os pedidos dela (M07-05). A mesma lista mora no resumo,
// na versão encerrada (M13-04, C-135)
export function ParadaNaLista({ dia, p, sel, aberta, aoTocar, encerrada }) {
  const mp = paradaDe(p.n);
  const est = estadoDaParada(dia, p.n);
  const ok = p.entregas.filter((e) => e.desfecho === 'entregue');
  const nao = p.entregas.filter((e) => e.desfecho === 'nao_entregue');
  const ultima = Math.max(...p.entregas.map((e) => e.hora ?? 0));
  // a parada que o embarcado fechou leva a marca ao lado do desfecho, pro motorista não procurar o que já está resolvido
  const peloEmbarcado = p.entregas.length > 0 && p.entregas.every((e) => e.desfecho && e.origem === 'embarcado');
  let sub, fim;
  if (est === 'entregue') { sub = `${ok.length} de ${p.entregas.length} ${ok.length === 1 ? 'entregue' : 'entregues'}`; fim = <b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{fmtHora(ultima)}</b>; }
  // a parada com não-entrega numa linha; os códigos abrem com a parada (C-135)
  else if (est === 'nao_entregue') { sub = `${ok.length} de ${p.entregas.length} entregue · ${plural(nao.length, 'não entregue', 'não entregues')}`; fim = <b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{fmtHora(ultima)}</b>; }
  // na parada: o que falta registrar e a hora em que chegou (M07-10)
  else if (est === 'atual') { const falta = p.entregas.filter((e) => !e.desfecho).length; sub = `Na parada · ${falta} por registrar`; fim = <><b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif', color: 'var(--primary)' }}>{fmtHora(p.chegada.hora)}</b><span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>chegou</span></>; }
  else if (est === 'proxima') { sub = `Próxima · ${plural(p.entregas.length, 'entrega', 'entregas')}`; fim = <><b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif', color: 'var(--primary)' }}>{mp.chegada}</b><span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{`previsto ${mp.previsto}`}</span></>; }
  else if (est === 'fora_da_janela') { sub = `Passa da janela · ${plural(p.entregas.length, 'entrega', 'entregas')}`; fim = <><b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif', color: 'var(--destructive)' }}>{mp.chegada}</b><span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{`janela até ${mp.janela[1]}`}</span></>; }
  else { sub = plural(p.entregas.length, 'entrega', 'entregas'); fim = <><b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{mp.chegada}</b><span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{`previsto ${mp.previsto}`}</span></>; }
  return (
    <>
      <button type="button" data-parada={p.n} className={`rw1 toque${sel ? ' sl' : ''}`} aria-expanded={aberta ? 'true' : 'false'} onClick={aoTocar}>
        <PocoDaParada n={p.n} est={est} />
        <div className="tx"><b>{mp.nome}</b>{peloEmbarcado
          ? <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{sub}<Etiqueta tom="ol" estilo={{ height: 22, padding: '0 8px' }}>pelo embarcado</Etiqueta></span>
          : <span>{sub}</span>}</div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>{fim}</div>
      </button>
      {aberta && p.entregas.some((e) => e.desfecho) && (
        <div style={{ margin: '-4px 16px 8px 62px', padding: '10px 12px', borderRadius: 'var(--radius-well)', background: 'var(--surface-muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {p.entregas.map((e) => (
            <div key={e.pedido} className="row" style={{ justifyContent: 'space-between' }}>
              <span><span className="nw">{e.pedido}</span></span>
              {e.desfecho === 'entregue' ? <Etiqueta tom="ok" ponto>{`Entregue ${fmtHora(e.hora)}`}</Etiqueta> : e.desfecho === 'nao_entregue' ? <Etiqueta tom="da" ponto>{`Não entregue ${fmtHora(e.hora)}`}</Etiqueta> : <Etiqueta tom="ne" ponto>A fazer</Etiqueta>}
            </div>
          ))}
          {nao.map((e) => <span key={e.pedido} className="t-sec" style={{ fontSize: 14 }}>{MOTIVO[e.motivo] ?? e.motivo}{e.fotos?.length ? <><br />Fotos da situação e da fachada</> : null}</span>)}
          {/* o app não corrige registro feito: quem corrige é a torre (C-149); no resumo, a rota já está encerrada */}
          {!encerrada && <span className="t-sec" style={{ fontSize: 14, borderTop: '1px solid var(--border)', paddingTop: 6 }}>Registrou errado? Fale com a torre.</span>}
        </div>
      )}
    </>
  );
}

export default function M07_02({ local, setLocal, ativa }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const prox = proximaParada(dia);
  const { altura = 400, aberta = null, recentrar = 0, naParada = null } = local;
  // o Voltar da parada (M07-10): a parada em destaque, com a de antes à vista; um toque na linha dela volta pra parada
  const selecionada = aberta ?? naParada ?? prox?.n ?? null;
  const lista = useRef(null);
  const [arrasto, setArrasto] = useState(null);
  const alturaVisivel = arrasto ?? altura;
  const alturaMapa = Math.max(24, CORPO - alturaVisivel + 24);
  const c = contagem(dia);
  const alvo = alvoDaPerna(dia);

  // a lista abre na parada da vez (a próxima, ou a tocada), com a de antes à vista
  useEffect(() => {
    const el = lista.current;
    if (!el || selecionada == null) return;
    if (altura >= 736) { el.scrollTop = 0; return; }
    const antes = el.querySelector(`[data-parada="${Math.max(1, selecionada - 1)}"]`);
    el.scrollTop = antes ? antes.offsetTop - el.offsetTop : 0;
  }, [selecionada, altura]);

  const tocarParada = (n) => setLocal({ aberta: n, altura: 430, recentrar: recentrar + 1 });
  const todas = Object.values(PARADAS_GEO).map((p) => p.pinoXy);
  const veic = pontoNoKm(kmNaHora(m.hora));
  const vista = aberta
    ? { ...enquadrar([PARADAS_GEO[aberta].pinoXy], 390, alturaMapa - 24, { zMax: 260, zMin: 260 }), recentrar }
    : { ...enquadrar([...todas, veic], 390, alturaMapa - 24, { folga: [24, 72, 24, 24], zMax: 900 }), recentrar };

  // a alça só muda a altura, e nenhuma alça abre outra tela (regras 9 e 12, C-157): arrastando, a folha segue o dedo e
  // assenta na altura mais perto; um toque (o dedo andou menos de 8 em pé) passa pra seguinte, e da aberta volta pra
  // recolhida. O toque é a alternativa de um gesto só ao arrasto (WCAG 2.2, 2.5.7); o Enter e o Espaço fazem o mesmo
  const maisPerto = (h) => ALTURAS.reduce((a, b) => (Math.abs(b - h) < Math.abs(a - h) ? b : a));
  const seguinte = () => setLocal({ altura: ALTURAS[(ALTURAS.indexOf(maisPerto(altura)) + 1) % ALTURAS.length] });
  const ini = useRef(null);
  const comeca = (e) => { e.currentTarget.setPointerCapture?.(e.pointerId); ini.current = { y: e.clientY, h: alturaVisivel }; };
  const move = (e) => { if (ini.current) setArrasto(Math.max(196, Math.min(736, ini.current.h - (e.clientY - ini.current.y)))); };
  const solta = (e) => {
    if (!ini.current) return;
    const toque = e.type === 'pointerup' && Math.abs(e.clientY - ini.current.y) < 8;
    const h = arrasto ?? altura;
    ini.current = null;
    setArrasto(null);
    if (toque) seguinte();
    else setLocal({ altura: maisPerto(h) });
  };
  const tecla = (e) => {
    const i = ALTURAS.indexOf(maisPerto(altura));
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (e.key === 'ArrowUp' && i < ALTURAS.length - 1) setLocal({ altura: ALTURAS[i + 1] });
      if (e.key === 'ArrowDown' && i > 0) setLocal({ altura: ALTURAS[i - 1] });
    }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); seguinte(); }
  };

  return (
    <Tela rotulo="Acompanhamento">
      <Cabecalho voltar={() => app.voltar()} titulo="Acompanhamento"
        subtitulo={<Txt>{prox?.chegada ? `${ROTA.codigo} · na parada ${prox.n} desde ${fmtHora(prox.chegada.hora)}` : prox ? `${ROTA.codigo} · próxima: parada ${alvo.n} às ${fmtHora(alvo.chega)}` : `${ROTA.codigo} · retorno à UO`}</Txt>}
        mais={() => app.folha('M14')} />
      <div className="bd">
        <div className="map" style={{ height: alturaMapa }}>
          <Mapa w={390} h={alturaMapa} inicial={local.refInicial ?? null} vivo={!local.refInicial} vista={vista} interativo rotulo="Mapa das paradas: arraste pra mover, pince pra aproximar"
            aoMexer={() => local.refInicial && setLocal({ refInicial: null })}
            cena={cenaDaRota({ dia, hora: m.hora, previsto: true, rota: false, tamanhoVeiculo: 34, tamanhoParada: 30, aoTocarParada: tocarParada })} />
          <div className="mc" style={{ top: 12 }}>
            <div className="gl grp">
              <button type="button" aria-label="Aproximar" onClick={() => setLocal({ refInicial: null, recentrar: recentrar + 1 })}><Icone nome="plus" tamanho={24} /></button>
              <button type="button" aria-label="Afastar" onClick={() => setLocal({ refInicial: null, recentrar: recentrar + 1 })}><Icone nome="minus" tamanho={24} /></button>
            </div>
            <button type="button" className="gl" aria-label="Centralizar no veículo" onClick={() => setLocal({ aberta: null, refInicial: null, recentrar: recentrar + 1 })}><Icone nome="locate-fixed" tamanho={24} /></button>
          </div>
        </div>
        {/* cheia, a folha deixa de flutuar: encosta nas bordas e no pé, sólida, como a M07-04 desenha */}
        <div className={`sh om${alturaVisivel >= 736 ? ' ch' : ''}`} style={{ height: alturaVisivel, transition: arrasto == null ? `height ${ms('--dur-slow')}ms var(--ease)` : undefined }}>
          {/* o alvo de 48 por fora do traço (.alvo48), sem mudar o que se vê */}
          <div className="grip alvo48" role="slider" aria-label="Altura da folha das paradas" aria-valuemin={196} aria-valuemax={736} aria-valuenow={alturaVisivel} tabIndex={0}
            style={{ touchAction: 'none', cursor: 'grab' }}
            onPointerDown={comeca} onPointerMove={move} onPointerUp={solta} onPointerCancel={solta} onKeyDown={tecla} />
          <div style={{ padding: '2px 16px 10px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ margin: 0, font: 'var(--t-titulo)' }}>Paradas</h2>
              <span className="t-sec num">{`${c.comDesfecho} de ${c.paradas} com desfecho`}</span>
            </div>
            <div className="pg">
              <div className="top"><b>{`${c.feitas} de ${c.total} entregas`}</b><span>{c.nao === 1 ? '1 não entregue' : `${c.nao} não entregues`}</span></div>
              <div className="bar" role="progressbar" aria-valuenow={c.feitas} aria-valuemax={c.total}>
                <i className="ok" style={{ width: `${((c.feitas / c.total) * 100).toFixed(2)}%` }} />
                <i className="da" style={{ width: `${((c.nao / c.total) * 100).toFixed(2)}%` }} />
              </div>
            </div>
          </div>
          {alturaVisivel > 196 && <div ref={lista} className="ls rola" style={{ overflowY: 'auto', flex: 1, minHeight: 0, paddingBottom: 200 }}>
            {dia.paradas.map((p) => (
              <ParadaNaLista key={p.n} dia={dia} p={p} sel={selecionada === p.n} aberta={aberta === p.n}
                aoTocar={naParada === p.n ? () => app.substituir('M04', 'M09', { n: p.n }) : () => setLocal({ aberta: aberta === p.n ? null : p.n, recentrar: recentrar + 1, refInicial: null })} />
            ))}
          </div>}
          {/* cheia, a lista some no pé, embaixo do indicador (M07-04) */}
          {alturaVisivel >= 736 && <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, background: 'linear-gradient(to bottom, transparent, var(--surface) 62%)', pointerEvents: 'none' }} />}
        </div>
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => {
    if (l.aberta) return 'M07-05';
    if (l.naParada) return 'M07-10';
    if (l.altura === 196) return 'M07-03';
    if (l.altura === 736) return dia?.paradas.some((p) => p.entregas.length && p.entregas.every((e) => e.origem === 'embarcado')) ? 'M07-07' : 'M07-04';
    return 'M07-02';
  },
};
