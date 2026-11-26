// A geometria do mapa (05-recursos/mapa/mapa.md): a projeção plana de 64 px por km, a vista (centro, zoom, rumo,
// ancoragem) e o dia em geometria (linhas-do-dia.json): onde o V-014 está em cada hora, pelas âncoras (PA-07).
import linhas from '@recursos/mapa/linhas-do-dia.json';

export const PXKM = 64;
export const P = (lat, lng) => [(lng - -44.085) * 6698.24, (-19.835 - lat) * 7088.0];
export const PP = (pts) => pts.map(([a, b]) => P(a, b));

// a vista: base -> tela e tela -> base
export function criarVista({ cx, cy, zoom, w, h, rot = 0, ax = 0.5, ay = 0.5 }) {
  const s = zoom / PXKM;
  const r = (rot * Math.PI) / 180;
  const ca = Math.cos(r), sa = Math.sin(r);
  const axp = ax * w, ayp = ay * h;
  const xy = (x, y) => {
    const dx = (x - cx) * s, dy = (y - cy) * s;
    return [dx * ca + dy * sa + axp, -dx * sa + dy * ca + ayp];
  };
  const inv = (sx, sy) => {
    const dx = sx - axp, dy = sy - ayp;
    return [(dx * ca - dy * sa) / s + cx, (dx * sa + dy * ca) / s + cy];
  };
  // a transformação SVG que leva a base pra tela (pra desenhar a base inteira de uma vez)
  const matriz = `translate(${axp} ${ayp}) rotate(${-rot}) scale(${s}) translate(${-cx} ${-cy})`;
  const m = (metros) => (metros * zoom) / 1000; // metros -> px de tela
  // a caixa da vista na base, com folga (pra cortar o que não aparece)
  const caixa = (folga = 60) => {
    const cs = [[-folga, -folga], [w + folga, -folga], [w + folga, h + folga], [-folga, h + folga]].map(([a, b]) => inv(a, b));
    const xs = cs.map((c) => c[0]), ys = cs.map((c) => c[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  };
  return { cx, cy, zoom, w, h, rot, ax, ay, s, xy, inv, matriz, m, caixa, ll: (lat, lng) => xy(...P(lat, lng)) };
}

// encaixa pontos na vista, com as folgas (o que flutua não cobre a marca)
export function enquadrar(pts, w, h, { folga = [28, 28, 28, 28], zMax = 2000, zMin = 10, rot = 0 } = {}) {
  const [ft, fr, fb, fl] = folga;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const lw = Math.max(1, w - fl - fr), lh = Math.max(1, h - ft - fb);
  const zoom = Math.max(zMin, Math.min(zMax, PXKM * Math.min(lw / Math.max(1e-6, x1 - x0), lh / Math.max(1e-6, y1 - y0))));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  // o centro cai no meio da área livre; sem área livre (a lista das paradas aberta inteira deixa o mapa com 24, e a vista
  // com 0, M07-04), no meio do mapa, em vez de dividir por zero
  const ax = w > fl + fr ? (fl + lw / 2) / w : 0.5, ay = h > ft + fb ? (ft + lh / 2) / h : 0.5;
  return { cx, cy, zoom, w, h, rot, ax, ay };
}

// --- o dia em geometria ---
export const LINHAS = linhas;
export const UO = { ...linhas.uo, xy: P(...linhas.uo.ponto), portariaXy: P(...linhas.uo.portaria) };
export const PARADAS_GEO = Object.fromEntries(linhas.paradas.map((p) => [p.n, { ...p, pinoXy: P(...p.pino), acessoXy: P(...p.acesso) }]));
export const A01 = { ...linhas.a01, xy: PP(linhas.a01.pontos) };

const R = PP(linhas.realizado_dia);
const ACUM = [0];
for (let i = 1; i < R.length; i++) ACUM.push(ACUM[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
const COMP = ACUM[ACUM.length - 1];
const seg = (h) => { const [a, b] = h.split(':').map(Number); return a * 3600 + b * 60; };
const ANCORAS = linhas.ancoras_do_realizado.ancoras.map((a) => ({ t: seg(a.hora), km: a.km_ao_longo }));
const KM_TOTAL = ANCORAS[ANCORAS.length - 1].km;
export const REALIZADO = R;

// o km ao longo do realizado do dia, numa hora: entre duas âncoras, por distância e em velocidade constante
export function kmNaHora(t) {
  if (t <= ANCORAS[0].t) return ANCORAS[0].km;
  for (let i = 1; i < ANCORAS.length; i++) {
    const a = ANCORAS[i - 1], b = ANCORAS[i];
    if (t <= b.t) return b.t === a.t ? b.km : a.km + ((t - a.t) / (b.t - a.t)) * (b.km - a.km);
  }
  return KM_TOTAL;
}
// a velocidade média entre as âncoras, em km/h (o velocímetro entre dois quadros)
export function velocidadeNaHora(t) {
  for (let i = 1; i < ANCORAS.length; i++) {
    const a = ANCORAS[i - 1], b = ANCORAS[i];
    if (t >= a.t && t <= b.t && b.t > a.t) return ((b.km - a.km) / ((b.t - a.t) / 3600));
  }
  return 0;
}
const alvoDoKm = (km) => (km / KM_TOTAL) * COMP;
function indice(alvo) {
  let lo = 1, hi = ACUM.length - 1;
  while (lo < hi) { const m = (lo + hi) >> 1; if (ACUM[m] < alvo) lo = m + 1; else hi = m; }
  return lo;
}
export function pontoNoKm(km) {
  const alvo = alvoDoKm(Math.max(0, Math.min(KM_TOTAL, km)));
  const i = indice(alvo);
  const f = (alvo - ACUM[i - 1]) / (ACUM[i] - ACUM[i - 1] || 1);
  return [R[i - 1][0] + f * (R[i][0] - R[i - 1][0]), R[i - 1][1] + f * (R[i][1] - R[i - 1][1])];
}
// o rumo (graus, 0 é norte, horário) da linha logo à frente do km
export function rumoNoKm(km, adiante = 0.06) {
  const a = pontoNoKm(km);
  let b = pontoNoKm(km + adiante);
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5) b = pontoNoKm(km + adiante * 4);
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5) { const c = pontoNoKm(km - adiante); return (Math.atan2(a[0] - c[0], -(a[1] - c[1])) * 180) / Math.PI; }
  return (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI;
}
// a espera do realizado logo adiante: se, saindo da hora t, o veículo anda pouco (menos de 200 m, em até 2 min) e fica
// parado 5 min ou mais (o almoço do mock, das 10:42 às 11:19, no caminho da 8 pra 9), a hora em que ele volta a andar;
// senão, a própria t. A perna do protótipo pula essa espera, que é de quem não fez a pausa no app (PA-25)
export function fimDaEsperaAdiante(t) {
  const km0 = kmNaHora(t);
  for (let i = 1; i < ANCORAS.length; i++) {
    const a = ANCORAS[i - 1], b = ANCORAS[i];
    if (b.t <= t) continue;
    if (a.t - t > 120 || a.km - km0 > 0.2) return t;
    if (a.km === b.km && b.t - a.t >= 300) return Math.max(t, b.t);
  }
  return t;
}
// o trecho do realizado entre dois km (pra desenhar o realizado até agora e a rota à frente)
export function trecho(kmA, kmB) {
  const a = alvoDoKm(Math.max(0, kmA)), b = alvoDoKm(Math.min(KM_TOTAL, kmB));
  if (b <= a) return [pontoNoKm(kmA)];
  const out = [pontoNoKm(kmA)];
  for (let i = indice(a); i < ACUM.length && ACUM[i] < b; i++) out.push(R[i]);
  out.push(pontoNoKm(kmB));
  return out;
}
export const kmTotal = KM_TOTAL;
// o km do realizado em que o V-014 chega em cada parada (a âncora da chegada) e o km da volta à UO
export const KM_DA_CHEGADA = (() => {
  const o = {};
  const chegadas = linhas.paradas.map((p) => p.n);
  let n = 0;
  for (let i = 1; i < ANCORAS.length; i++) {
    if (ANCORAS[i].t === ANCORAS[i - 1].t && ANCORAS[i].km === ANCORAS[i - 1].km && n < chegadas.length) o[chegadas[n++]] = ANCORAS[i].km;
  }
  o.UO = KM_TOTAL;
  return o;
})();
// a volta à UO no meio do dia (M14-06, PA-36): o realizado do dia não passa pela UO no meio da manhã, então a perna é
// outra: do ponto em que o veículo está até a perna da volta do realizado (a da parada 10 pra UO), pelo ponto mais perto
// dela, e por ela até a portaria. O tempo é o da volta do mock, na mesma medida do desenho
const VOLTA = trecho(KM_DA_CHEGADA[10], KM_TOTAL);
const comprimento = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const COMP_DA_VOLTA = comprimento(VOLTA);
export function caminhoAteUo(xy) {
  let melhor = { d: Infinity, i: 1, p: VOLTA[0] };
  for (let i = 1; i < VOLTA.length; i++) {
    const a = VOLTA[i - 1], b = VOLTA[i];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((xy[0] - a[0]) * dx + (xy[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    const p = [a[0] + t * dx, a[1] + t * dy];
    const d = Math.hypot(p[0] - xy[0], p[1] - xy[1]);
    if (d < melhor.d) melhor = { d, i, p };
  }
  const pontos = [xy, melhor.p, ...VOLTA.slice(melhor.i)];
  const acum = pontos.map((p, i) => (i ? comprimento(pontos.slice(0, i + 1)) : 0));
  const comp = acum[acum.length - 1];
  // a fração da volta do mock que esse caminho mede: o tempo dele é essa fração do tempo da volta
  return { pontos, acum, comp, daVolta: comp / COMP_DA_VOLTA };
}
// o ponto e o rumo numa fração (0 a 1) do caminho
export function noCaminho(c, f) {
  const alvo = Math.max(0, Math.min(1, f)) * c.comp;
  let i = 1;
  while (i < c.acum.length - 1 && c.acum[i] < alvo) i++;
  const a = c.pontos[i - 1], b = c.pontos[i];
  const k = (alvo - c.acum[i - 1]) / (c.acum[i] - c.acum[i - 1] || 1);
  const xy = [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])];
  const rumo = (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI;
  return { xy, rumo, resto: [xy, ...c.pontos.slice(i)] };
}

// a distância em metros, na base (64 px por km)
export const metrosEntre = (a, b) => (Math.hypot(a[0] - b[0], a[1] - b[1]) / PXKM) * 1000;
export const metrosDoKm = (km) => (alvoDoKm(km) / PXKM) * 1000;

export function posicaoNaHora(t) {
  const km = kmNaHora(t);
  return { km, xy: pontoNoKm(km), rumo: rumoNoKm(km) };
}
