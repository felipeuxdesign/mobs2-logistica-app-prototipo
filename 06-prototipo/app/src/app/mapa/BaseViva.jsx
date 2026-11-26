// A base viva: a BH do dia desenhada pelas vias (vias.json), com a largura de cada classe pelo zoom (mapa.md),
// as quadras a partir de 380 px por km e os nomes de via e de bairro por vista. É ela que aparece quando o mapa
// anda (a navegação, os mini mapas, o arrastar e o pinçar); a vista parada de cada referência é a do quadro.
import { useEffect, useMemo, useState } from 'react';
import { P, PXKM } from './geo.js';
import rotulos from './vistas/rotulos.json';

let vias = null;
let carregando = null;
function carregarVias() {
  if (vias) return Promise.resolve(vias);
  if (!carregando) {
    carregando = import('@recursos/mapa/vias.json').then((m) => {
      const d = m.default;
      const conv = (lista) => lista.map((pts) => {
        const xy = pts.map(([a, b]) => P(a, b));
        const xs = xy.map((p) => p[0]), ys = xy.map((p) => p[1]);
        return { xy, bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
      });
      vias = {
        vias: d.vias.map((v) => {
          const [c] = conv([v.pontos]);
          return { classe: v.classe, hw: v.meia_largura_m, ...c };
        }),
        verde: conv(d.verde),
        // a água: a lagoa é área; o Arrudas é linha
        agua: conv(Object.entries(d.agua).filter(([k]) => k !== 'arrudas').map(([, v]) => v)),
        rio: d.agua.arrudas ? conv([d.agua.arrudas]) : [],
      };
      return vias;
    });
  }
  return carregando;
}
export function useVias() {
  const [v, setV] = useState(vias);
  useEffect(() => {
    if (!vias) carregarVias().then(setV);
  }, []);
  return v;
}

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const corta = (bb, cx) => bb[2] >= cx[0] && bb[0] <= cx[2] && bb[3] >= cx[1] && bb[1] <= cx[3];
const d = (xy) => 'M' + xy.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');

// as larguras de tela por classe (o preenchimento e o contorno), pelos metros, com piso e teto (mapa.md)
function larguras(zoom) {
  const m = (metros) => (metros * zoom) / 1000;
  const w = (metros, lo, hi) => clamp(m(metros) * 0.62, lo, hi);
  const cidade = zoom < 160;
  return {
    local: [w(12, 0.6, 9), zoom > 300 ? 1 : 0],
    street: [w(14, 0.8, 10), zoom > 300 ? 1 : 0],
    avenue: [w(28, 1.6, 17), zoom > 200 ? 1.2 : 0.6],
    a: [w(30, cidade ? 2.2 : 2.6, 18), 1.2],
    s: [w(20, 1.4, 12), 1],
    h: [w(42, 3.2, 22), 1.4],
  };
}
const COR = {
  local: ['--x-mapa-local', '--x-mapa-local-contorno', 1],
  street: ['--x-mapa-rua', '--x-mapa-rua-contorno', 2],
  avenue: ['--x-mapa-avenida', '--x-mapa-avenida-contorno', 3],
  s: ['--x-mapa-avenida', '--x-mapa-avenida-contorno', 5],
  a: ['--x-mapa-arterial', '--x-mapa-arterial-contorno', 6],
  h: ['--x-mapa-rodovia', '--x-mapa-rodovia-contorno', 7],
};

// a base em coordenada de base, dentro do <g> com a matriz da vista: a largura em px de tela vira base dividindo pela escala
export function CamadaBase({ vista, dados }) {
  const chave = `${Math.round(vista.cx / 40)}|${Math.round(vista.cy / 40)}|${Math.round(vista.zoom)}|${Math.round(vista.rot / 15)}`;
  return useMemo(() => {
    if (!dados) return null;
    const s = vista.s;
    const cx = vista.caixa(220);
    const quadras = vista.zoom >= 380;
    const [x0, y0, x1, y1] = cx;
    const fundo = <rect x={x0 - 400} y={y0 - 400} width={x1 - x0 + 800} height={y1 - y0 + 800} fill={quadras ? 'var(--x-mapa-quadra)' : 'var(--map-land)'} />;
    const verdes = dados.verde.filter((g) => corta(g.bb, cx)).map((g, i) => <path key={`v${i}`} d={d(g.xy) + ' Z'} fill="var(--x-mapa-verde)" />);
    const aguas = [
      ...dados.agua.filter((g) => corta(g.bb, cx)).map((g, i) => <path key={`a${i}`} d={d(g.xy) + ' Z'} fill="var(--x-mapa-agua)" />),
      ...dados.rio.filter((g) => corta(g.bb, cx)).map((g, i) => <path key={`r${i}`} d={d(g.xy)} stroke="var(--x-mapa-agua)" strokeWidth={clamp((18 * vista.zoom) / 1000, 2, 12) / s} fill="none" strokeLinecap="round" strokeLinejoin="round" />),
    ];
    const nas = dados.vias.filter((v) => corta(v.bb, cx));
    if (quadras) {
      // as quadras: o fundo na cor da quadra e as vias na cor da rua, com a largura de verdade (2 × a meia largura)
      const porLargura = new Map();
      for (const v of nas) {
        const k = v.hw;
        porLargura.set(k, (porLargura.get(k) ?? '') + d(v.xy));
      }
      return (
        <>
          {fundo}
          {verdes}
          {aguas}
          {[...porLargura.entries()].map(([hw, dd]) => (
            <path key={`q${hw}`} d={dd} stroke="var(--x-mapa-rua)" strokeWidth={(2 * hw * PXKM) / 1000} fill="none" strokeLinecap="square" strokeLinejoin="miter" strokeMiterlimit="3" />
          ))}
        </>
      );
    }
    const W = larguras(vista.zoom);
    const camadas = [];
    for (const classe of ['local', 'street', 'avenue', 's', 'a', 'h']) {
      if (classe === 'local' && vista.zoom < 90) continue;
      if (classe === 'street' && vista.zoom < 70) continue;
      const dd = nas.filter((v) => v.classe === classe).map((v) => d(v.xy)).join('');
      if (!dd) continue;
      const [lw, lc] = W[classe];
      const [cf, cc, ordem] = COR[classe];
      const op = classe === 'local' || classe === 'street' ? (vista.zoom >= 220 ? 1 : 0.6) : 1;
      const cap = classe === 'street' || classe === 'avenue' ? 'butt' : 'round';
      camadas.push({ ordem, contorno: lc ? <path key={`c${classe}`} d={dd} stroke={`var(${cc})`} strokeWidth={(lw + 2 * lc) / s} fill="none" strokeLinecap={cap} strokeLinejoin="round" opacity={op} /> : null, cheio: <path key={`f${classe}`} d={dd} stroke={`var(${cf})`} strokeWidth={lw / s} fill="none" strokeLinecap={cap} strokeLinejoin="round" opacity={op} /> });
    }
    camadas.sort((a, b) => a.ordem - b.ordem);
    return (
      <>
        {fundo}
        {verdes}
        {aguas}
        {camadas.map((c) => c.contorno)}
        {camadas.map((c) => c.cheio)}
      </>
    );
  }, [chave, dados, vista.s]);
}

// os nomes de via e de bairro por vista: em pé, inteiros, fora do que flutua e sem cobrir uma marca (mapa.md)
const larguraDoTexto = (t, fs, fw, maius) => t.length * (maius ? 0.69 : 0.556) * fs * (fw >= 600 ? 1.025 : 1);
const emPe = (a) => {
  let x = ((a % 360) + 360) % 360;
  if (x > 90 && x <= 270) x -= 180;
  if (x > 180) x -= 360;
  return x;
};
export function Nomes({ vista, obstaculos = [] }) {
  const ocupados = [...obstaculos];
  const out = [];
  const ordenados = rotulos
    .filter((r) => Math.abs(Math.log2(vista.zoom / r.z)) < 1.6)
    .sort((a, b) => (a.papel === 'nome-forte' ? -1 : 0) - (b.papel === 'nome-forte' ? -1 : 0));
  const vistos = new Set();
  for (const r of ordenados) {
    if (vistos.has(r.t)) continue;
    const [x, y] = vista.xy(r.x, r.y);
    const maius = r.papel === 'bairro';
    const lw = larguraDoTexto(r.t, r.fs, r.fw, maius) + 8;
    const lh = r.fs + 6;
    const ang = emPe(r.a - vista.rot);
    const rad = (ang * Math.PI) / 180;
    const hw = (Math.abs(Math.cos(rad)) * lw + Math.abs(Math.sin(rad)) * lh) / 2;
    const hh = (Math.abs(Math.sin(rad)) * lw + Math.abs(Math.cos(rad)) * lh) / 2;
    const caixa = [x - hw, y - hh, x + hw, y + hh];
    if (caixa[0] < 4 || caixa[1] < 4 || caixa[2] > vista.w - 4 || caixa[3] > vista.h - 4) continue;
    if (ocupados.some((o) => caixa[0] < o[2] && caixa[2] > o[0] && caixa[1] < o[3] && caixa[3] > o[1])) continue;
    ocupados.push(caixa);
    vistos.add(r.t);
    const cor = { nome: '--x-mapa-nome', 'nome-forte': '--x-mapa-nome-forte', bairro: '--x-mapa-bairro', 'verde-rotulo': '--x-mapa-verde-rotulo', 'agua-rotulo': '--x-mapa-agua-rotulo' }[r.papel];
    const halo = r.papel === 'bairro' ? '--x-mapa-bairro-halo' : '--x-mapa-nome-halo';
    out.push(
      <text key={r.t} x={x.toFixed(1)} y={y.toFixed(1)} transform={ang ? `rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})` : undefined} textAnchor="middle" dominantBaseline="central" fontFamily="Inter, system-ui, sans-serif" fontSize={r.fs} fontWeight={r.fw} letterSpacing={r.ls ?? undefined} fill={`var(${cor})`} stroke={`var(${halo})`} strokeWidth={r.papel === 'bairro' ? 3 : 3.4} strokeLinejoin="round" paintOrder="stroke">
        {r.t}
      </text>,
    );
  }
  return <>{out}</>;
}
