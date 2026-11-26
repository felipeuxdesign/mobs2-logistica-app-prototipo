// Evidência (A07): a miniatura conferida, o lugar vazio que diz o que fotografar, a câmera do app (escura nos dois
// temas, PA-09) e o papel da assinatura, que desenha de verdade com o dedo ou o mouse.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { ms, token, reduz } from './movimento.js';
import canhoto from '@recursos/fotos/canhoto.svg?raw';
import canhoto2 from '@recursos/fotos/canhoto-2.svg?raw';
import assinatura from '@recursos/fotos/assinatura.svg?raw';
import situacao from '@recursos/fotos/situacao.svg?raw';
import fachada from '@recursos/fotos/fachada.svg?raw';
import painel from '@recursos/fotos/painel.svg?raw';
import cenaCanhoto from '@recursos/fotos/camera-canhoto.svg?raw';
import cenaCanhoto2 from '@recursos/fotos/camera-canhoto-2.svg?raw';
import cenaSituacao from '@recursos/fotos/camera-situacao.svg?raw';
import cenaFachada from '@recursos/fotos/camera-fachada.svg?raw';
import cenaPainel from '@recursos/fotos/camera-painel.svg?raw';

// a foto entra como SVG embutido, cortada no meio (xMidYMid slice), como no quadro
const miolo = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect width="96" height="72"/, '<rect width="100%" height="88"');
// cada canhoto da parada tem a sua foto (PA-39): o do 1º pedido é o canhoto, o do 2º o canhoto2, e assim alternando
export const FOTOS = Object.fromEntries(Object.entries({ canhoto, canhoto2, assinatura, situacao, fachada, painel }).map(([k, v]) => [k, miolo(v)]));
// o traço do recebedor no papel, como o quadro M10-04 mostra (a assinatura do mock, no tamanho do papel)
export const TRACO_DO_QUADRO = 'M58 176 c14 -44 30 -58 34 -30 c4 22 -10 38 -6 16 c4 -26 22 -48 30 -24 c6 16 4 26 12 6 c8 -22 18 -16 20 0 c3 14 10 12 18 -6 c6 -14 14 -10 14 4';
export const CENAS = { canhoto: cenaCanhoto, canhoto2: cenaCanhoto2, situacao: cenaSituacao, fachada: cenaFachada, painel: cenaPainel };
// o desenho da cena sem a caixa de fora, pra entrar num SVG de outro tamanho (a miniatura da câmera do próximo, o voo)
const dentroDaCena = (cena) => CENAS[cena].replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

// a miniatura: 88 de altura, raio 12, a foto cortada no meio, o contorno por dentro e o sinal de conferido. Com aoTocar,
// ela abre a foto inteira (M10-08)
export function Miniatura({ foto, traco, rotulo, rotuloAcessivel, apoio, estilo, aoTocar }) {
  const nome = rotuloAcessivel ?? rotulo;
  const Caixa = aoTocar ? 'button' : 'div';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...estilo }}>
      <Caixa {...(aoTocar ? { type: 'button', onClick: aoTocar, 'aria-label': `Abrir a foto: ${nome}` } : {})}
        style={{ borderRadius: 'var(--radius-well)', overflow: 'hidden', height: 88, boxShadow: 'inset 0 0 0 1px var(--border)', position: 'relative', display: 'block', width: '100%', padding: 0, border: 0 }}>
        {traco ? (
          <svg width="100%" height="88" viewBox={traco.viewBox} preserveAspectRatio="xMidYMid meet" aria-label={nome} role="img" style={{ display: 'block', background: 'var(--x-papel)' }}>
            {traco.caminhos.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="var(--x-papel-tinta)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        ) : (
          <svg width="100%" height="88" viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" role="img" aria-label={nome} dangerouslySetInnerHTML={{ __html: FOTOS[foto] }} />
        )}
        <span style={{ position: 'absolute', right: 6, top: 6, width: 26, height: 26, borderRadius: '50%', background: 'var(--success)', color: 'var(--on-signal)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 2px var(--surface)' }} aria-label="Conferida" role="img">
          <Icone nome="check" tamanho={15} traco={3} />
        </span>
      </Caixa>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <b style={{ font: '600 15px/20px Inter, system-ui, sans-serif' }}>{rotulo}</b>
        {apoio && <span className="t-sec num" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500 }}>{apoio}</span>}
      </div>
    </div>
  );
}

// o lugar vazio: diz o que fotografar e como
export function LugarVazio({ icone, titulo, apoio, altura = 128, onClick, rotulo }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={rotulo ?? titulo}
      className="toque"
      style={{ height: altura, borderRadius: 'var(--radius-md)', background: 'var(--surface-muted)', boxShadow: 'inset 0 0 0 1.5px var(--border-strong)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', gap: 6, textAlign: 'center', width: '100%', border: 0 }}
    >
      <span style={{ color: 'var(--primary)' }}>
        <Icone nome={icone} tamanho={28} />
      </span>
      <b style={{ font: '600 16px/22px Inter, system-ui, sans-serif', color: 'var(--primary)' }}>{titulo}</b>
      <span className="t-sec">{apoio}</span>
    </button>
  );
}

// a pinça, o toque duplo e o arrasto na foto (regra 4 da M10, PA-29), na conferência e na foto aberta, nas três câmeras:
// de 1 a 4 vezes, em volta do ponto entre os dedos; o toque duplo leva a 2 vezes no ponto tocado, e outro toque duplo volta
// a 1; aproximada, um dedo arrasta, preso nas bordas da foto. Abaixo de 1, a pinça volta pra 1 ao soltar. No computador, o
// duplo clique é o toque duplo, e a roda com o Ctrl (o que a pinça do trackpad manda) aproxima. A pinça e o arrasto seguem
// o dedo, sem animar; o toque duplo anima em --dur-slow e --ease, e com o reduzir movimento vai direto. Cada foto abre em 1
const LARG = 390, ALT = 700, MAXIMO = 4, DUPLO = 2;
// o que é do gesto, não do movimento (decisões de 24/11/2026): a pinça desce até a metade antes de voltar a 1; o toque duplo
// são dois toques em até 300 ms e a 30 um do outro; o dedo que anda até 10 ainda é toque; a roda anda 1% por unidade
const MINIMO_NA_PINCA = 0.5, JANELA_DO_DUPLO = 300, DISTANCIA_DO_DUPLO = 30, FOLGA_DO_TOQUE = 10, RODA = 0.01;
function useAproxima(ativo, chave) {
  const caixa = useRef(null);
  const cena = useRef(null);
  const z = useRef({ s: 1, x: 0, y: 0 });
  const dedos = useRef(new Map());
  const gesto = useRef(null);
  const toque = useRef(null);
  const tipo = useRef('mouse');
  const preso = ({ s, x, y }) => (s <= 1
    ? { s, x: (LARG - LARG * s) / 2, y: (ALT - ALT * s) / 2 }
    : { s, x: Math.min(0, Math.max(LARG - LARG * s, x)), y: Math.min(0, Math.max(ALT - ALT * s, y)) });
  const css = ({ s, x, y }) => (s === 1 && !x && !y ? 'none' : `translate(${x}px, ${y}px) scale(${s})`);
  const poe = (novo, anima) => {
    const el = cena.current;
    const de = css(z.current);
    z.current = novo;
    if (!el) return;
    el.style.transform = css(novo);
    if (anima && !reduz()) el.animate([{ transform: de }, { transform: css(novo) }], { duration: ms('--dur-slow'), easing: token('--ease') });
  };
  // a escala nova em volta de um ponto da caixa: o ponto da foto que está embaixo dele fica onde está
  const emVolta = (s1, [cx, cy], de = z.current) => preso({ s: s1, x: cx - (cx - de.x) * (s1 / de.s), y: cy - (cy - de.y) * (s1 / de.s) });
  const alterna = (p) => poe(z.current.s > 1 ? { s: 1, x: 0, y: 0 } : emVolta(DUPLO, p), true);
  const ponto = (e) => {
    const r = caixa.current.getBoundingClientRect();
    const k = LARG / (r.width || LARG);
    return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
  };
  const dois = () => {
    const [a, b] = [...dedos.current.values()];
    return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
  };
  const arrasto = (p, t, moveu) => ({ arrasto: true, p0: p, z0: { ...z.current }, t0: t, moveu });
  // cada foto abre em 1: a foto nova, o modo novo ou a câmera, sem nada aproximado
  useLayoutEffect(() => {
    z.current = { s: 1, x: 0, y: 0 };
    dedos.current.clear();
    gesto.current = null;
    toque.current = null;
    if (cena.current) cena.current.style.transform = 'none';
  }, [chave, ativo]);
  // a roda do computador: só com o Ctrl, que é o que a pinça do trackpad manda; sem ele, a página fica como está
  useEffect(() => {
    const el = caixa.current;
    if (!ativo || !el) return undefined;
    const roda = (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const s1 = Math.min(MAXIMO, Math.max(1, z.current.s * Math.exp(-e.deltaY * RODA)));
      poe(s1 === 1 ? { s: 1, x: 0, y: 0 } : emVolta(s1, ponto(e)), false);
    };
    el.addEventListener('wheel', roda, { passive: false });
    return () => el.removeEventListener('wheel', roda);
  }, [ativo, chave]);
  if (!ativo) return { caixa, cena, eventos: {} };
  const eventos = {
    onPointerDown: (e) => {
      tipo.current = e.pointerType;
      try { caixa.current.setPointerCapture?.(e.pointerId); } catch { /* o dedo já saiu */ }
      dedos.current.set(e.pointerId, ponto(e));
      if (dedos.current.size >= 2) {
        const { d, m } = dois();
        gesto.current = { pinca: true, d0: d, m0: m, z0: { ...z.current } };
        toque.current = null;
      } else gesto.current = arrasto(ponto(e), e.timeStamp, false);
    },
    onPointerMove: (e) => {
      if (!dedos.current.has(e.pointerId)) return;
      const p = ponto(e);
      dedos.current.set(e.pointerId, p);
      const g = gesto.current;
      if (g?.pinca && dedos.current.size >= 2) {
        const { d, m } = dois();
        const s1 = Math.min(MAXIMO, Math.max(MINIMO_NA_PINCA, g.z0.s * (d / g.d0)));
        // a escala em volta do ponto entre os dedos, e a foto anda com ele
        poe(preso({ s: s1, x: m[0] - (g.m0[0] - g.z0.x) * (s1 / g.z0.s), y: m[1] - (g.m0[1] - g.z0.y) * (s1 / g.z0.s) }), false);
      } else if (g?.arrasto) {
        const dx = p[0] - g.p0[0], dy = p[1] - g.p0[1];
        if (Math.hypot(dx, dy) > FOLGA_DO_TOQUE) g.moveu = true;
        if (g.z0.s > 1) poe(preso({ s: g.z0.s, x: g.z0.x + dx, y: g.z0.y + dy }), false);
      }
    },
    onPointerUp: (e) => soltar(e, true),
    onPointerCancel: (e) => soltar(e, false),
    // o duplo clique do mouse é o toque duplo; o do dedo já foi contado no toque
    onDoubleClick: (e) => { if (tipo.current === 'mouse') alterna(ponto(e)); },
  };
  function soltar(e, valeToque) {
    if (!dedos.current.has(e.pointerId)) return;
    const p = dedos.current.get(e.pointerId);
    dedos.current.delete(e.pointerId);
    const g = gesto.current;
    if (dedos.current.size === 1) {
      // saiu um dedo da pinça: o outro segue arrastando, sem virar toque
      gesto.current = arrasto([...dedos.current.values()][0], e.timeStamp, true);
      return;
    }
    if (dedos.current.size) return;
    gesto.current = null;
    if (z.current.s < 1) { poe({ s: 1, x: 0, y: 0 }, true); return; }
    if (!valeToque || !g?.arrasto || g.moveu || e.pointerType === 'mouse') return;
    const t = toque.current;
    if (t && e.timeStamp - t.t <= JANELA_DO_DUPLO && Math.hypot(p[0] - t.p[0], p[1] - t.p[1]) <= DISTANCIA_DO_DUPLO) {
      toque.current = null;
      alterna(p);
    } else toque.current = { t: e.timeStamp, p };
  }
  return { caixa, cena, eventos };
}

// a câmera do app, por cima da câmera do aparelho, nunca a pronta do sistema (08-handoff/stack.md, A câmera): a cena nos
// 700 de cima, o véu de 45% fora do guia, os cantos brancos, o pé de 190 e o disparo.
// A foto passa pela conferência (M10-02): depois do disparo, ela fica parada na tela, sem o guia, com o Tirar outra e o
// Usar a foto, com o véu da câmera no topo, de 0 a 160 (C-201: as quatro conferências, M10-02, M11-12, M11-13 e M14-10);
// aberta pela miniatura (M10-08), mostra a hora em que foi tirada e o Tirar outra, que troca a anterior. Na conferência e
// na foto aberta, a pinça e o toque duplo aproximam a foto (useAproxima).
// modo: camera, conferir ou aberta. O local é o da parada: o letreiro da fachada e o número do portão da situação saem
// do nome e do endereço dela (o desenho é o da parada 3, HORTIFRUTI e 99).
// A câmera do próximo canhoto (M10-13, C-158) mostra o que ficou: com o guardado ({ cena, pedido, aoAbrir }), a miniatura
// do canhoto guardado à esquerda do disparo, que abre a foto dele, e a linha do guardado no lugar do apoio. Com o voo (o
// que a conferência mostrava: { cena, titulo, dica, apoio }), a foto encolhe até a miniatura em --dur-slow, o texto da
// conferência sai em --dur-fast e o da câmera entra em --dur-base, 40 ms depois; com o reduzir movimento, a troca é direta.
// focar: o título (a emenda, regra 16 da M10) ou a miniatura (de volta da foto aberta)
const DO_DESENHO = { letreiro: '>HORTIFRUTI<', numero: '>99<' };
export function cenaDoLocal(cena, local) {
  let h = CENAS[cena];
  if (local?.letreiro) h = h.replace(DO_DESENHO.letreiro, `>${local.letreiro}<`);
  if (local?.numero) h = h.replace(DO_DESENHO.numero, `>${local.numero}<`);
  return h;
}
const BOTAO_DA_CONFERENCIA = { flex: 1, height: 56, borderRadius: 'var(--radius-md)', font: '600 17px/24px Inter, system-ui, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 0, padding: 0 };
const TIRAR_OUTRA = { ...BOTAO_DA_CONFERENCIA, boxShadow: 'inset 0 0 0 1.5px var(--x-camera-contorno)', color: 'var(--x-camera-texto)', background: 'none' };
const USAR_A_FOTO = { ...BOTAO_DA_CONFERENCIA, background: 'var(--x-camera-botao)', color: 'var(--x-camera-botao-texto)' };
const CABECALHO = { position: 'absolute', left: 0, right: 0, top: 44, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px 0 16px', color: 'var(--x-camera-texto)' };
const GUIA = { position: 'absolute', left: 24, right: 24, textAlign: 'center', color: 'var(--x-camera-texto)', font: '500 16px/22px Inter, system-ui, sans-serif', textShadow: 'var(--x-camera-sombra-texto)', pointerEvents: 'none' };
const PE = { position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, paddingTop: 18 };
const APOIO = { font: '400 14px/20px Inter, system-ui, sans-serif', color: 'var(--x-camera-apoio)' };
export function Camera({ cena, titulo, rotulo, rotuloTitulo, guia, dica, apoio, aoFechar, aoDisparar, dicaTopo, modo = 'camera', aoUsar, aoTirarOutra, local, guardado, voo, focar }) {
  const [x0, y0, x1, y1] = guia ?? [0, 0, 0, 0];
  const c = 28;
  const camera = modo === 'camera';
  const { caixa, cena: cenaRef, eventos } = useAproxima(!camera, `${modo}|${cena}`);
  const tituloRef = useRef(null);
  const miniaturaRef = useRef(null);
  const camadaRef = useRef(null);
  // o voo é de quando a câmera abre: guarda o que a conferência mostrava, e com o reduzir movimento não voa
  const [deOnde] = useState(() => (voo && !reduz() ? voo : null));
  const [voando, setVoando] = useState(!!deOnde);
  useLayoutEffect(() => {
    if (!deOnde || !camadaRef.current) return undefined;
    // a caixa vai de 0, 0, 390 × 700 ao lugar da miniatura, 50, 716, 56 × 56, com o raio indo a 12 e a foto cortada no meio
    const a = camadaRef.current.animate([
      { left: '0px', top: '0px', width: `${LARG}px`, height: `${ALT}px`, borderRadius: '0px' },
      { left: '50px', top: '716px', width: '56px', height: '56px', borderRadius: token('--radius-well') },
    ], { duration: ms('--dur-slow'), easing: token('--ease'), fill: 'forwards' });
    a.onfinish = () => setVoando(false);
    return () => a.cancel();
  }, [deOnde]);
  useEffect(() => {
    if (focar === 'titulo') tituloRef.current?.focus({ preventScroll: true });
    else if (focar === 'miniatura') miniaturaRef.current?.focus({ preventScroll: true });
  }, []);
  const entra = deOnde ? 'mv-texto-entra' : undefined;
  return (
    <div className="cam" role="dialog" aria-label={rotulo ?? (typeof titulo === 'string' ? titulo : undefined)}>
      <div ref={caixa} {...eventos} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: ALT, overflow: 'hidden', touchAction: camera ? undefined : 'none' }}>
        {/* a cena entra como SVG embutido: o texto dela usa a Inter do app, como no quadro */}
        <div ref={cenaRef} aria-hidden="true" style={{ width: LARG, height: ALT, transformOrigin: '0 0' }} dangerouslySetInnerHTML={{ __html: cenaDoLocal(cena, local) }} />
      </div>
      {/* na conferência, o topo da foto leva o véu da câmera, de 0 a 160, pro título e a pergunta lerem em qualquer foto (C-201) */}
      {modo === 'conferir' && <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 160, background: 'var(--x-camera-veu)', pointerEvents: 'none' }} />}
      {camera && (
        <svg width="390" height="700" style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden="true">
          <path d={`M0 0 H390 V700 H0 Z M${x0} ${y0} V${y1} H${x1} V${y0} Z`} fill="var(--x-camera-veu)" fillRule="evenodd" />
          <path d={`M${x0} ${y0 + c} V${y0} H${x0 + c}`} fill="none" stroke="var(--x-camera-texto)" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${x1 - c} ${y0} H${x1} V${y0 + c}`} fill="none" stroke="var(--x-camera-texto)" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${x1} ${y1 - c} V${y1} H${x1 - c}`} fill="none" stroke="var(--x-camera-texto)" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${x0 + c} ${y1} H${x0} V${y1 - c}`} fill="none" stroke="var(--x-camera-texto)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}
      <div style={CABECALHO}>
        <button type="button" className="ib" style={{ color: 'var(--x-camera-texto)' }} aria-label={camera ? 'Fechar a câmera' : 'Fechar a foto'} onClick={aoFechar}>
          <Icone nome="x" tamanho={26} />
        </button>
        <b ref={tituloRef} className={entra} tabIndex={focar === 'titulo' ? -1 : undefined} role="heading" aria-level={1} aria-label={rotuloTitulo} style={{ font: 'var(--t-titulo)', flex: 1 }}>{titulo}</b>
        {camera && (
          <span className={`ib ${entra ?? ''}`.trim()} style={{ color: 'var(--x-camera-texto)' }} aria-label="Flash desligado" role="img">
            <Icone nome="zap-off" tamanho={24} />
          </span>
        )}
      </div>
      <div className={entra} style={{ ...GUIA, top: dicaTopo ?? 116 }}>{dica}</div>
      <div style={{ ...PE, background: 'var(--x-camera-pe)' }}>
        {guardado ? (
          // a linha do guardado, no lugar do apoio, até o disparo: o check de 16 e o texto num span só (com o pedido solto,
          // o vão do flex separava o pedido das palavras do lado)
          <span className={entra} style={{ display: 'flex', alignItems: 'center', gap: 6, font: '400 14px/20px Inter, system-ui, sans-serif', color: 'var(--x-camera-texto)' }}>
            <Icone nome="check" tamanho={16} traco={3} />
            <span>{'Canhoto do '}<span className="nw">{guardado.pedido}</span>{' guardado'}</span>
          </span>
        ) : (
          <span className={entra} style={APOIO}>{apoio}</span>
        )}
        {camera ? (
          <div style={{ position: 'relative', width: '100%', height: 76, display: 'flex', justifyContent: 'center' }}>
            {guardado && (
              // a miniatura do guardado: 56 × 56, a 50 da borda e 10 abaixo do topo da fileira, com a cena dele cortada no meio,
              // o fio de 1 por dentro e o sinal de conferido de 20, 6 pra fora; abre a foto (M10-08)
              <button ref={miniaturaRef} type="button" onClick={guardado.aoAbrir} aria-label={`Abrir o canhoto do ${guardado.pedido}`}
                style={{ position: 'absolute', left: 50, top: 10, width: 56, height: 56, padding: 0, border: 0, background: 'none', visibility: voando ? 'hidden' : undefined }}>
                <span style={{ position: 'absolute', inset: 0, borderRadius: 'var(--radius-well)', overflow: 'hidden', display: 'block' }}>
                  <svg width="56" height="56" viewBox="0 0 390 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: 'block' }} dangerouslySetInnerHTML={{ __html: dentroDaCena(guardado.cena) }} />
                  <span style={{ position: 'absolute', inset: 0, borderRadius: 'var(--radius-well)', boxShadow: 'inset 0 0 0 1px var(--x-camera-fio)' }} />
                </span>
                <span style={{ position: 'absolute', right: -6, top: -6, width: 20, height: 20, borderRadius: '50%', background: 'var(--success)', color: 'var(--on-signal)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 2px var(--x-camera-pe)' }}>
                  <Icone nome="check" tamanho={12} traco={3.5} />
                </span>
              </button>
            )}
            <button type="button" onClick={aoDisparar} aria-label="Fotografar" style={{ width: 76, height: 76, borderRadius: '50%', boxShadow: 'inset 0 0 0 4px var(--x-camera-texto)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 0, padding: 0 }} className={`disparo ${entra ?? ''}`.trim()}>
              <span style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--x-camera-texto)' }} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 12, width: '100%', boxSizing: 'border-box', padding: '0 16px' }}>
            <button type="button" onClick={aoTirarOutra} style={TIRAR_OUTRA}>Tirar outra</button>
            {modo === 'conferir' && (
              <button type="button" onClick={aoUsar} style={USAR_A_FOTO}>Usar a foto</button>
            )}
          </div>
        )}
      </div>
      {voando && (
        // o que a conferência mostrava sai por dentro, no mesmo lugar, enquanto a foto dela voa até a miniatura
        <div aria-hidden="true" style={{ pointerEvents: 'none' }}>
          <div className="mv-texto-sai" style={CABECALHO}>
            <span className="ib" style={{ visibility: 'hidden' }} />
            <b style={{ font: 'var(--t-titulo)', flex: 1 }}>{deOnde.titulo}</b>
          </div>
          <div className="mv-texto-sai" style={{ ...GUIA, top: 116 }}>{deOnde.dica}</div>
          <div className="mv-texto-sai" style={PE}>
            <span style={APOIO}>{deOnde.apoio}</span>
            <div style={{ display: 'flex', gap: 12, width: '100%', boxSizing: 'border-box', padding: '0 16px' }}>
              <span style={TIRAR_OUTRA}>Tirar outra</span>
              <span style={USAR_A_FOTO}>Usar a foto</span>
            </div>
          </div>
          <div ref={camadaRef} style={{ position: 'absolute', left: 0, top: 0, width: LARG, height: ALT, overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 390 700" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} dangerouslySetInnerHTML={{ __html: dentroDaCena(deOnde.cena) }} />
          </div>
        </div>
      )}
    </div>
  );
}

// o papel da assinatura: 280 de altura, raio 16, a linha tracejada e o "Assine na linha"; desenha com o dedo ou o mouse
export function PapelDaAssinatura({ tracos, aoMudar, inicial, margem = '4px 16px 0' }) {
  const ref = useRef(null);
  const desenhando = useRef(null);
  const [vivo, setVivo] = useState(null);
  const ponto = (e) => {
    const r = ref.current.getBoundingClientRect();
    const escala = 358 / r.width;
    return [Math.round((e.clientX - r.left) * escala * 10) / 10, Math.round((e.clientY - r.top) * escala * 10) / 10];
  };
  const comeca = (e) => {
    e.preventDefault();
    ref.current.setPointerCapture?.(e.pointerId);
    desenhando.current = [ponto(e)];
    setVivo(desenhando.current.slice());
  };
  const move = (e) => {
    if (!desenhando.current) return;
    desenhando.current.push(ponto(e));
    setVivo(desenhando.current.slice());
  };
  const acaba = () => {
    if (!desenhando.current) return;
    const pts = desenhando.current;
    desenhando.current = null;
    setVivo(null);
    if (pts.length > 1) aoMudar([...(tracos ?? []), 'M' + pts.map((p) => p.join(' ')).join(' L')]);
  };
  useEffect(() => () => { desenhando.current = null; }, []);
  const todos = [...(tracos ?? []), ...(vivo && vivo.length > 1 ? ['M' + vivo.map((p) => p.join(' ')).join(' L')] : [])];
  return (
    <div style={{ margin: margem, height: 280, borderRadius: 'var(--radius-band)', background: 'var(--x-papel)', boxShadow: 'inset 0 0 0 1.5px var(--border-strong)', position: 'relative', overflow: 'hidden', touchAction: 'none' }}>
      <svg
        ref={ref}
        width="358"
        height="280"
        viewBox="0 0 358 280"
        style={{ display: 'block', cursor: 'crosshair', touchAction: 'none' }}
        onPointerDown={comeca}
        onPointerMove={move}
        onPointerUp={acaba}
        onPointerCancel={acaba}
        onPointerLeave={acaba}
        role="img"
        aria-label={todos.length ? 'Assinatura feita' : 'Área da assinatura, vazia'}
      >
        <path d="M40 196 H318" stroke="var(--x-papel-linha)" strokeWidth="1.5" strokeDasharray="6 6" />
        {inicial}
        {todos.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--x-papel-tinta)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
      <span style={{ position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', font: '400 14px/20px Inter, system-ui, sans-serif', color: 'var(--x-papel-texto)', pointerEvents: 'none' }}>Assine na linha</span>
    </div>
  );
}
