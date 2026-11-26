// O mapa do app: a vista parada de cada referência é a do quadro (vistas/, mapa.md "Pra a fidelidade"); quando alguma
// coisa anda (a navegação, o mini mapa com a simulação, o arrastar e o pinçar), o mapa vivo desenha pelas vias.
// Arrastar e pinçar movem e aproximam; recentrar anda em 220 ms, na curva única (PA-13).
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLoja } from '../estado/loja.js';
import { temaDe } from '../temas.js';
import { useMundo } from '../../mundo/mundo.js';
import { criarVista } from './geo.js';
import { ms } from '../ds/movimento.js';
import { CamadaBase, Nomes, useVias } from './BaseViva.jsx';
import VISTAS from './vistas/vistas.json';

const arquivos = import.meta.glob('./vistas/*.svg', { query: '?raw', import: 'default' });
const cache = new Map();
function useVistaDoQuadro(chave, tema) {
  const nome = chave ? `./vistas/${chave.replace('.', `.${tema}.`)}.svg` : null;
  const [svg, setSvg] = useState(() => (nome ? cache.get(nome) ?? null : null));
  useEffect(() => {
    if (!nome || !arquivos[nome]) { setSvg(null); return undefined; }
    if (cache.has(nome)) { setSvg(cache.get(nome)); return undefined; }
    let vivo = true;
    arquivos[nome]().then((t) => { cache.set(nome, t); if (vivo) setSvg(t); });
    return () => { vivo = false; };
  }, [nome]);
  return svg;
}
export const vistaDoQuadro = (chave) => VISTAS[chave] ?? null;

// a vista inicial de um quadro, como parâmetros (pra o mapa vivo começar onde o quadro está)
export function parametrosDoQuadro(chave) {
  const v = VISTAS[chave];
  if (!v) return null;
  return { cx: v.cx, cy: v.cy, zoom: v.zoom, w: v.w, h: v.h, rot: v.rot, ax: 0.5, ay: 0.5 };
}

const ease = (t) => 1 - Math.pow(1 - t, 4); // a curva única, perto o bastante no tempo de 220 ms

export default function Mapa({ w, h, inicial, vivo, vista: vistaParams, cena, obstaculos, interativo, aoMexer, estilo, className, rotulo = 'Mapa', children }) {
  const { estado } = useLoja();
  const tema = temaDe(estado.aparencia, useMundo((e) => e.temaDoCelular));
  const svgDoQuadro = useVistaDoQuadro(!vivo ? inicial : null, tema);
  const dados = useVias();
  const [arrasto, setArrasto] = useState(null); // a vista mexida pelo dedo
  const ponteiros = useRef(new Map());
  const [anim, setAnim] = useState(null);

  // recentrar: anda de onde está até a vista nova em 220 ms
  const alvo = vistaParams;
  const atual = arrasto ?? alvo;
  useEffect(() => {
    setArrasto(null);
  }, [alvo?.recentrar]);

  const params = anim ?? atual;
  const vista = useMemo(() => (params ? criarVista({ w, h, ...params }) : null), [params, w, h]);

  const mostrarQuadro = !vivo && svgDoQuadro && !arrasto;
  const comecarArrasto = (e) => {
    if (!interativo || !vista) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    ponteiros.current.set(e.pointerId, [e.clientX, e.clientY]);
  };
  const mover = (e) => {
    if (!interativo || !ponteiros.current.has(e.pointerId) || !vista) return;
    const antes = new Map(ponteiros.current);
    ponteiros.current.set(e.pointerId, [e.clientX, e.clientY]);
    const base = arrasto ?? atual;
    if (ponteiros.current.size === 1) {
      const [x0, y0] = antes.get(e.pointerId);
      const dx = e.clientX - x0, dy = e.clientY - y0;
      const v = criarVista({ w, h, ...base });
      const [a, b] = v.inv(w * base.ax - dx, h * base.ay - dy);
      const novo = { ...base, cx: a, cy: b };
      setArrasto(novo);
      aoMexer?.(novo);
    } else if (ponteiros.current.size === 2) {
      const [p1, p2] = [...antes.values()];
      const [q1, q2] = [...ponteiros.current.values()];
      const d0 = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), d1 = Math.hypot(q1[0] - q2[0], q1[1] - q2[1]);
      if (d0 > 0) {
        const novo = { ...base, zoom: Math.max(30, Math.min(2000, base.zoom * (d1 / d0))) };
        setArrasto(novo);
        aoMexer?.(novo);
      }
    }
  };
  const soltar = (e) => ponteiros.current.delete(e.pointerId);
  const roda = (e) => {
    if (!interativo || !vista) return;
    const base = arrasto ?? atual;
    const novo = { ...base, zoom: Math.max(30, Math.min(2000, base.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15))) };
    setArrasto(novo);
    aoMexer?.(novo);
  };

  // anima a troca da vista pedida pela tela (o localizar, tocar numa parada, o aproximar e o afastar, a chegada na cerca).
  // A animação só começa e só para quando o pedido muda (recentrar): a tela redesenha muitas vezes por segundo com o
  // relógio andando, e antes cada redesenho cancelava a animação no meio, deixando o mapa parado entre as duas vistas.
  // De onde ela sai é a vista do último desenho antes do pedido; pra onde ela vai é sempre a vista mais nova
  const anterior = useRef(alvo);
  const maisNovo = useRef(alvo);
  maisNovo.current = alvo;
  useEffect(() => {
    const de = anterior.current;
    if (!de || !alvo || !alvo.recentrar || de.recentrar === alvo.recentrar) return undefined;
    const reduz = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduz) return undefined;
    const t0 = performance.now();
    const dur = ms('--dur-slow');
    let raf;
    const passo = (t) => {
      const f = Math.min(1, (t - t0) / dur);
      const k = ease(f);
      const para = maisNovo.current;
      setAnim({ ...para, cx: de.cx + (para.cx - de.cx) * k, cy: de.cy + (para.cy - de.cy) * k, zoom: de.zoom * Math.pow(para.zoom / de.zoom, k) });
      if (f < 1) raf = requestAnimationFrame(passo);
      else setAnim(null);
    };
    raf = requestAnimationFrame(passo);
    return () => { cancelAnimationFrame(raf); setAnim(null); };
  }, [alvo?.recentrar]);
  // depois de cada desenho, a vista dele vira o ponto de partida da próxima troca
  useEffect(() => { anterior.current = alvo; });

  const c = vista && !mostrarQuadro && cena ? cena(vista) : null;
  return (
    <div
      className={className}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', touchAction: interativo ? 'none' : undefined, ...estilo }}
      onPointerDown={comecarArrasto}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onWheel={roda}
      role={interativo ? 'group' : 'img'}
      aria-label={rotulo}
    >
      {mostrarQuadro ? (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svgDoQuadro }} />
      ) : vista ? (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }} aria-hidden="true">
          <g transform={vista.matriz}>
            <CamadaBase vista={vista} dados={dados} />
            {c?.base}
          </g>
          <Nomes vista={vista} obstaculos={[...(obstaculos ?? []), ...(c?.ocupado ?? [])]} />
          {c?.tela}
        </svg>
      ) : null}
      {children}
    </div>
  );
}
