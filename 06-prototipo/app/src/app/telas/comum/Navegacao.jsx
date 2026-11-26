// A navegação (M08 e a saída da M06): o mapa com o rumo pra cima, a manobra em vidro na cor da marca, os controles (o
// norte, o zoom e o Mais ações, C-209), o velocímetro com a placa do limite e o painel da chegada. Andando, nada toma a
// tela: o que avisa é faixa ou chip.
// Na referência parada, o mapa é a vista do quadro; quando a simulação anda, o mapa vivo segue o veículo (PA-07).
// A faixa de cima é uma só peça (A08): a área proibida e o fora da janela em vermelho, que a torre já recebeu (C-136), e
// sem rede o cartão âmbar com o que está no aparelho (C-90). Fora do caminho, o Recalculando (C-138).
import { cloneElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Tela, Toast } from '../../casca/casca.jsx';
import { Botao } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import Manobra, { NOMES_DA_MANOBRA } from '../../ds/Manobra.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { Linha, Parada, Veiculo, Uo, Area, Cerca } from '../../mapa/marcas.jsx';
import { leitura } from '../../mapa/navegacao.js';
import { pontoNoKm, rumoNoKm, trecho, kmNaHora, A01, UO, PARADAS_GEO, KM_DA_CHEGADA } from '../../mapa/geo.js';
import { useMundo } from '../../../mundo/mundo.js';
import { distancia, duracao, tempoDaBarra, distanciaDaBarra, hora as fmtHora } from '../../dados/formatos.js';

// o km em que a perna começa (a saída da parada de antes, ou a portaria)
function inicioDaPerna(alvo) {
  if (alvo.tipo === 'uo') return KM_DA_CHEGADA[10];
  return alvo.n === 1 ? 0 : KM_DA_CHEGADA[alvo.n - 1];
}

// o rumo do mapa acompanha o veículo aos poucos: nas curvas ele gira suave, em vez de saltar de um quadro pro outro
// (a perna anda acelerada, PA-25). Parado, o rumo é o da posição, e a referência fica igual ao quadro.
function useRumoSuave(alvo) {
  const [r, setR] = useState(alvo);
  const alvoRef = useRef(alvo);
  alvoRef.current = alvo;
  const rRef = useRef(alvo);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let t0 = performance.now();
    const passo = (t) => {
      const dt = Math.min(0.1, (t - t0) / 1000);
      t0 = t;
      const d = ((alvoRef.current - rRef.current + 540) % 360) - 180;
      if (Math.abs(d) < 0.3) {
        if (rRef.current !== alvoRef.current) { rRef.current = alvoRef.current; setR(alvoRef.current); }
      } else {
        rRef.current += d * (1 - Math.exp(-dt / 0.3));
        setR(rRef.current);
      }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, []);
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? alvo : r;
}

// a manobra com o nome da rua numa linha e a seguinte embaixo: é dela que a faixa, o chip, o toast e os controles contam
const ALTURA_DA_MANOBRA = 124;

// o zoom da chegada na parada: 45 m da cerca em 85,5 px de raio, como o M08-03 (zoom em px por km)
const ZOOM_DA_CHEGADA = (85.5 / 45) * 1000;

// a barra da navegação com os três números (C-204, regra 9 da M08): a chegada, os minutos e a distância lado a lado, cada
// um com o nome embaixo. O leitor de tela diz a chegada primeiro, numa frase só; os três blocos são só pra quem vê
function NumerosDaBarra({ chega, faltam, restante }) {
  const [tempo, nomeDoTempo] = tempoDaBarra(faltam);
  const [dist, unidade] = distanciaDaBarra(restante);
  return (
    <div className="mid tres">
      <span className="so-leitor">{`Chegada às ${chega}, em ${duracao(faltam)}, a ${distancia(restante)}`}</span>
      <div aria-hidden="true"><b>{chega}</b><span>chegada</span></div>
      <div aria-hidden="true"><b>{tempo}</b><span>{nomeDoTempo}</span></div>
      <div aria-hidden="true"><b>{dist}</b><span>{unidade}</span></div>
    </div>
  );
}

export default function Navegacao({
  dia, refInicial, refLeitura, chegada, semGps, semGpsSaida, recalculando, chip, faixa, toast, aoFecharToast, aoSair, aoParadas, aoAbrirParada, aoCheguei, aoMais, ocioso,
  topoControles = 188, zoomVivo = 820,
}) {
  const m = useMundo();
  const [norte, setNorte] = useState(false);
  const [zoom, setZoom] = useState(zoomVivo);
  const horaPos = semGps && m.gpsHora != null ? m.gpsHora : m.hora;
  const parada = refInicial && Math.abs(m.hora - (refInicial.hora ?? -1)) < 1 && !m.tocando;
  const l = leitura(dia, horaPos, parada ? refInicial.ref : refLeitura ?? null);
  // chegou: o veículo acabou de entrar na cerca da parada, 40 m antes do pino, como o M08-03 (o pino fica à vista, com o
  // trecho que falta até ele); na cerca da UO, no fim da perna
  const km = chegada ? l.alvo.km - (l.alvo.tipo === 'parada' ? 0.04 : 0) : kmNaHora(horaPos);
  const xy = pontoNoKm(km);
  // o rumo olha uns 60 m adiante; perto da cerca, esse olhar não passa do fim da perna: senão ele pega a perna seguinte
  // (da 10, a volta à UO) e o mapa gira na chegada, com o veículo parado
  const fimDaPerna = l.alvo?.km ?? Infinity;
  const rumo = useRumoSuave(rumoNoKm(Math.max(0, Math.min(km - 0.01, fimDaPerna - 0.07))));
  const vivo = !parada || !refInicial.vista;
  // chegou na cerca da parada: o mapa sai da câmera de navegação e enquadra a cerca, como o M08-03 desenha (a parada a 384
  // do topo, a cerca de 45 m com 85,5 de raio, o veículo dentro dela); antes, a chegada viva ficava no zoom de navegação,
  // com a cerca do tamanho do halo do veículo
  const naCerca = chegada && l.alvo?.tipo === 'parada';
  const vista = naCerca
    ? { cx: l.alvo.pino[0], cy: l.alvo.pino[1], zoom: ZOOM_DA_CHEGADA, rot: norte ? 0 : rumo, ax: 0.5, ay: 384 / 844, recentrar: `chegada|${norte}|${l.alvo.n}` }
    : { cx: xy[0], cy: xy[1], zoom, rot: norte ? 0 : rumo, ax: 0.5, ay: 0.735, recentrar: `${norte}|${zoom}` };
  const acima = l.velocidade != null && l.limite != null && l.velocidade > l.limite;

  const cena = (v) => {
    const k0 = inicioDaPerna(l.alvo);
    return {
      base: (
        <>
          <Linha vista={v} pts={trecho(k0, km)} tipo="feito" />
          <Linha vista={v} pts={trecho(km, l.alvo.km)} tipo="rota" />
        </>
      ),
      tela: (
        <>
          <Area vista={v} pts={A01.xy} />
          {chegada && <Cerca vista={v} xy={l.alvo.pino} raioM={l.alvo.tipo === 'uo' ? 130 : 45} />}
          {l.alvo.tipo === 'uo' ? <Uo vista={v} xy={UO.xy} /> : <Parada vista={v} xy={PARADAS_GEO[l.alvo.n].pinoXy} n={l.alvo.n} estado={chegada ? 'atual' : 'proxima'} tamanho={chegada ? 28 : 34} />}
          <Veiculo vista={v} xy={xy} rumo={rumo} tamanho={48} semGps={semGps} />
        </>
      ),
    };
  };

  // chegou na cerca: o cartão de cima diz Chegou com o nome do lugar, como o M08-03, em qualquer parada
  const md = chegada && !l.manobra.texto ? { texto: 'Chegou', rua: l.alvo.nome, glifo: 'chegada' } : l.manobra;
  // o nome da rua que não cabe numa linha quebra em duas, e a manobra cresce a altura dessa linha: a faixa, o chip, o toast
  // e os controles descem junto (regra 2 da M08, C-208). No mock todos os nomes cabem; a medida é a da manobra desenhada
  const manobra = useRef(null);
  const [desce, setDesce] = useState(0);
  useLayoutEffect(() => {
    const el = manobra.current;
    if (!el) { setDesce(0); return undefined; }
    const medir = () => setDesce(Math.max(0, el.offsetHeight - ALTURA_DA_MANOBRA));
    medir();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [recalculando, semGps]);
  return (
    <Tela rotulo="Navegação no mapa" sobreMapa>
      <div className="bd" style={{ position: 'absolute', inset: 0 }}>
        <div className="map">
          <Mapa w={390} h={844} inicial={!vivo ? refInicial.vista : null} vivo={vivo} vista={vista} cena={cena} rotulo={`Mapa da navegação até ${l.alvoRotulo}`} />
        </div>
        {recalculando ? (
          <div className="mn gl" style={{ top: 52, color: 'var(--foreground)' }} role="status">
            <div className="m1">
              <span style={{ color: 'var(--primary)', display: 'inline-flex' }}><Icone nome="loader-circle" tamanho={40} /></span>
              <div>
                <div className="d" style={{ fontSize: 22, lineHeight: '28px' }}>Recalculando a rota</div>
                {/* a frase do aviso fica em 18: os 22 são do nome da rua, na manobra (C-208) */}
                <div className="s" style={{ color: 'var(--muted-foreground)', fontSize: 18 }}>Você saiu do caminho previsto</div>
              </div>
            </div>
          </div>
        ) : semGps ? (
          <div className="mn gl" style={{ top: 52, color: 'var(--foreground)' }} role="status">
            <div className="m1">
              <span style={{ color: 'var(--warning)', display: 'inline-flex' }}><Icone nome="satellite-dish" tamanho={40} /></span>
              <div>
                <div className="d" style={{ fontSize: 22, lineHeight: '28px' }}>Procurando o GPS</div>
                <div className="s" style={{ color: 'var(--muted-foreground)', fontSize: 18 }}>{`Última posição às ${fmtHora(m.gpsHora ?? m.hora)}`}</div>
              </div>
            </div>
          </div>
        ) : (
          <div ref={manobra} className="mn" style={{ top: 52 }} role="status" aria-label={chegada ? `Chegou, ${md.rua}` : `${NOMES_DA_MANOBRA[md.glifo]} em ${distancia(md.distancia_m)}, ${md.rua}`}>
            <div className="m1">
              <Manobra glifo={md.glifo} />
              <div style={{ minWidth: 0 }}>
                <div className="d">{md.texto ?? distancia(md.distancia_m).replace(/ /g, ' ')}</div>
                <div className="s">{md.rua}</div>
              </div>
            </div>
            {md.depois && (
              <div className="m2">
                <Icone nome={md.iconeDoDepois} tamanho={18} />
                {md.depois}
              </div>
            )}
          </div>
        )}
        {chip && desce ? cloneElement(chip, { style: { ...chip.props.style, top: (chip.props.style?.top ?? 0) + desce } }) : chip}
        {faixa && <Faixa {...faixa} desce={desce} />}
        {!chegada && (
          <div className="mc" style={{ top: (semGps || recalculando ? 146 : topoControles) + desce }}>
            <button type="button" className="gl" aria-label={norte ? 'Rumo pra cima' : 'Norte pra cima'} aria-pressed={norte ? 'true' : 'false'} onClick={() => setNorte((x) => !x)} style={{ border: 0 }}>
              <Icone nome="compass" tamanho={24} />
            </button>
            <div className="gl grp">
              <button type="button" aria-label="Aproximar" onClick={() => setZoom((z) => Math.min(1900, z * 1.25))}><Icone nome="plus" tamanho={24} /></button>
              <button type="button" aria-label="Afastar" onClick={() => setZoom((z) => Math.max(400, z / 1.25))}><Icone nome="minus" tamanho={24} /></button>
            </div>
            {/* o Mais ações (C-209, regra 10 da M08): os três pontos embaixo do zoom abrem a mesma folha das outras telas,
                por cima da navegação, que não para */}
            <button type="button" className="gl" aria-label="Mais ações" onClick={aoMais}><Icone nome="ellipsis" tamanho={24} /></button>
          </div>
        )}
        {!chegada && !semGps && l.velocidade != null && (
          // na via sem limite conhecido, o velocímetro fica sozinho, sem a placa e sem o vermelho (M08-12); ele fica 12 acima
          // da barra da navegação (a régua do vidro, C-152)
          <div className="spd" style={{ left: 8, top: 630 }} aria-label={l.limite != null ? `${l.velocidade} km/h, limite da via ${l.limite}` : `${l.velocidade} km/h`} role="img">
            <div className={`v gl${acima ? ' ov' : ''}`}><b>{l.velocidade}</b><span>km/h</span></div>
            {l.limite != null && <div className="lim">{l.limite}</div>}
          </div>
        )}
        {chegada ? (
          <div className="eta gl" style={{ padding: '16px 12px 12px' }}>
            <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <span style={{ width: 44, height: 44, flex: '0 0 44px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: '700 14px/18px Inter, system-ui, sans-serif', fontVariantNumeric: 'tabular-nums', background: 'var(--primary-fill)', color: 'var(--primary-foreground)' }}>{l.alvo.n}</span>
              <div style={{ flex: 1 }}>
                <div className="eb pr" style={{ margin: '0 0 2px' }}>{`Você chegou · ${fmtHora(chegada.hora)}`}</div>
                <div className="t-tit">{l.alvo.nome}</div>
                <div className="t-sec">{`${l.alvo.entregas} ${l.alvo.entregas === 1 ? 'entrega' : 'entregas'} · janela até ${l.alvo.janela[1]}`}</div>
              </div>
            </div>
            {/* na 1ª parada, a chegada é como nas outras, com o km ocioso fechado: o início das entregas é a hora da cerca
                (M08-15, C-99) */}
            {ocioso && (
              <div className="row" style={{ gap: 8, marginTop: 14, padding: '10px 12px', borderRadius: 'var(--radius-well)', background: 'var(--surface-muted)' }}>
                <svg width="26" height="6" aria-hidden="true"><path d="M2 3 H24" stroke="var(--map-realizado)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 8" /></svg>
                <span style={{ font: '400 15px/20px Inter, system-ui, sans-serif', color: 'var(--muted-foreground)' }}>{'Km ocioso fechado · '}<b style={{ fontWeight: 600, color: 'var(--foreground)' }}>{`${ocioso.km} · ${ocioso.min}`}</b>{' desde a UO'}</span>
              </div>
            )}
            <div style={{ marginTop: ocioso ? 14 : 16 }}><Botao iconeDepois="arrow-right" onClick={aoAbrirParada}>{`Abrir a parada ${l.alvo.n}`}</Botao></div>
          </div>
        ) : semGps ? (
          <div className="eta gl">
            <div className="rw" style={{ paddingTop: 6 }}>
              <button type="button" className="ib2" aria-label="Sair da navegação" style={{ borderRadius: '50%', width: 52, height: 52 }} onClick={aoSair}><Icone nome="x" tamanho={26} /></button>
              <div className="mid"><b>Sem sinal de GPS</b><span>{semGpsSaida ? 'A saída não registra sozinha' : 'A chegada não registra sozinha'}</span></div>
              <button type="button" className="ib2" aria-label="Paradas" style={{ borderRadius: '50%', width: 52, height: 52 }} onClick={aoParadas}><Icone nome="list" tamanho={26} /></button>
            </div>
            <div style={{ padding: '10px 4px 0' }}>{semGpsSaida
              ? <Botao variante="sec" icone="satellite-dish" onClick={aoCheguei}>Registrar a saída manual</Botao>
              : <Botao variante="sec" icone="map-pin" onClick={aoCheguei}>Cheguei</Botao>}</div>
          </div>
        ) : (
          <div className="eta gl">
            <div style={{ font: '400 14px/20px Inter, system-ui, sans-serif', color: 'var(--muted-foreground)', textAlign: 'center', padding: '2px 0 6px' }}>{l.alvoRotulo}</div>
            <div className="rw">
              <button type="button" className="ib2" aria-label="Sair da navegação" style={{ borderRadius: '50%', width: 52, height: 52 }} onClick={aoSair}><Icone nome="x" tamanho={26} /></button>
              {recalculando ? (
                // a chegada pelo caminho velho seria mentira: o painel espera o caminho novo (C-138)
                <div className="mid"><b>Recalculando</b><span>a chegada volta em instantes</span></div>
              ) : (
                <NumerosDaBarra chega={l.chega} faltam={l.faltam_min} restante={l.restante_m} />
              )}
              <button type="button" className="ib2" aria-label="Paradas" style={{ borderRadius: '50%', width: 52, height: 52 }} onClick={aoParadas}><Icone nome="list" tamanho={26} /></button>
            </div>
          </div>
        )}
        {toast && <Toast {...toast} posicao={desce && toast.posicao?.top != null ? { ...toast.posicao, top: toast.posicao.top + desce } : toast.posicao} aoSumir={aoFecharToast} />}
      </div>
    </Tela>
  );
}

// a faixa de cima (A08): vermelha, alerta que a torre já recebeu (a área, que abre o detalhe; o fora da janela, que não
// tem detalhe e vem sem a seta); âmbar, sem rede, com o que está no aparelho, que leva à fila
function Faixa({ titulo, texto, icone, ambar, aoTocar, desce = 0 }) {
  const conteudo = (
    <>
      <span style={{ display: 'inline-flex', color: ambar ? 'var(--warning)' : undefined }}><Icone nome={icone} tamanho={26} /></span>
      <div className="tx"><b>{titulo}</b><span style={ambar ? { opacity: 1 } : undefined}>{texto}</span></div>
      {aoTocar && <Icone nome="chevron-right" tamanho={24} />}
    </>
  );
  // a faixa âmbar é a mesma peça no vidro de atenção (band wn); a vermelha, no vidro de alerta
  const estilo = { top: 188 + desce, border: 0, textAlign: 'left', ...(ambar ? { color: 'var(--warning-fg)' } : {}) };
  const classe = ambar ? 'band wn' : 'band';
  return aoTocar
    ? <button type="button" className={classe} style={estilo} role={ambar ? 'status' : 'alert'} onClick={aoTocar}>{conteudo}</button>
    : <div className={classe} style={estilo} role="alert">{conteudo}</div>;
}
