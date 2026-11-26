// A vista inicial de cada referência com mapa (05-recursos/mapa/mapa.md, "Pra a fidelidade"): o SVG do mapa sai do
// quadro (claro e escuro) e vira a vista parada daquela referência; o que se mexe sai das vias (BaseViva).
// Daqui saem também a vista de cada quadro (centro, zoom, rumo), calculada pelas marcas de posição conhecida
// (as paradas, a UO, o veículo), e os nomes de via e de bairro de todos os quadros, em coordenada de base,
// pro mapa vivo pôr os nomes por vista.
//
// uso (de 06-prototipo/app/): node scripts/extrair-vistas.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAIZ = join(APP, '..', '..');
const TELAS = join(RAIZ, '02-telas');
const SAIDA = join(APP, 'src', 'app', 'mapa', 'vistas');
const quadros = JSON.parse(readFileSync(join(TELAS, 'quadros.json'), 'utf8'));
const linhas = JSON.parse(readFileSync(join(RAIZ, '05-recursos', 'mapa', 'linhas-do-dia.json'), 'utf8'));
const relogio = JSON.parse(readFileSync(join(RAIZ, '04-dados', 'mock', 'app.json'), 'utf8')).relogio;

// a projeção de mapa.md
const P = (lat, lng) => [(lng - -44.085) * 6698.24, (-19.835 - lat) * 7088.0];

// onde o V-014 está numa hora (aday.pos_at): pelas âncoras, ao longo do realizado do dia
const R = linhas.realizado_dia.map(([a, b]) => P(a, b));
const acum = [0];
for (let i = 1; i < R.length; i++) acum.push(acum[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
const kmBase = acum[acum.length - 1] / 64; // o comprimento em km na base (64 px por km)
const ancoras = linhas.ancoras_do_realizado.ancoras.map((a) => ({ t: seg(a.hora), km: a.km_ao_longo }));
function seg(h) { const [a, b] = h.split(':').map(Number); return a * 3600 + b * 60; }
function kmNaHora(t) {
  if (t <= ancoras[0].t) return ancoras[0].km;
  for (let i = 1; i < ancoras.length; i++) {
    const a = ancoras[i - 1], b = ancoras[i];
    if (t <= b.t) return b.t === a.t ? b.km : a.km + ((t - a.t) / (b.t - a.t)) * (b.km - a.km);
  }
  return ancoras[ancoras.length - 1].km;
}
const kmTotalAncoras = ancoras[ancoras.length - 1].km;
function pontoNoKm(km) {
  const alvo = (km / kmTotalAncoras) * acum[acum.length - 1];
  for (let i = 1; i < acum.length; i++) {
    if (acum[i] >= alvo) {
      const f = (alvo - acum[i - 1]) / (acum[i] - acum[i - 1] || 1);
      return [R[i - 1][0] + f * (R[i][0] - R[i - 1][0]), R[i - 1][1] + f * (R[i][1] - R[i - 1][1])];
    }
  }
  return R[R.length - 1];
}

const pino = Object.fromEntries(linhas.paradas.map((p) => [p.n, P(...p.pino)]));
const uo = P(...linhas.uo.ponto);

// o mínimo quadrado da semelhança: tela = A · (base) + B, com A e B complexos
function resolver(pares) {
  const n = pares.length;
  let mpx = 0, mpy = 0, mqx = 0, mqy = 0;
  for (const [p, q] of pares) { mpx += p[0]; mpy += p[1]; mqx += q[0]; mqy += q[1]; }
  mpx /= n; mpy /= n; mqx /= n; mqy /= n;
  let num_r = 0, num_i = 0, den = 0;
  for (const [p, q] of pares) {
    const px = p[0] - mpx, py = p[1] - mpy, qx = q[0] - mqx, qy = q[1] - mqy;
    // A = sum(q * conj(p)) / sum(|p|^2)
    num_r += qx * px + qy * py;
    num_i += qy * px - qx * py;
    den += px * px + py * py;
  }
  const Ar = num_r / den, Ai = num_i / den;
  const Br = mqx - (Ar * mpx - Ai * mpy), Bi = mqy - (Ar * mpy + Ai * mpx);
  const res = Math.max(...pares.map(([p, q]) => Math.hypot(Ar * p[0] - Ai * p[1] + Br - q[0], Ar * p[1] + Ai * p[0] + Bi - q[1])));
  return { Ar, Ai, Br, Bi, res };
}

const num = (s) => parseFloat(s);
function marcas(svg, ref) {
  const pares = [];
  // as paradas: o círculo com o número
  const reParada = /<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="var\(--(?:map-stop[^)]*|success|destructive|primary)\)" stroke="[^"]*" stroke-width="[\d.]+" style="filter[^"]*"><\/circle><text x="[\d.-]+" y="[\d.-]+"[^>]*>(\d+)<\/text>/g;
  for (const m of svg.matchAll(reParada)) pares.push([pino[+m[4]], [num(m[1]), num(m[2])], `p${m[4]}`]);
  // a UO: o quadrado
  const reUo = /<g transform="translate\(([\d.-]+) ([\d.-]+)\)"><rect [^>]*fill="var\(--map-uo-bg\)"/g;
  for (const m of svg.matchAll(reUo)) pares.push([uo, [num(m[1]), num(m[2])], 'uo']);
  // o veículo, na hora do quadro
  const reVeiculo = /<g transform="translate\(([\d.-]+) ([\d.-]+)\)"><circle r="[\d.]+" fill="var\(--(?:map-puck|subtle-foreground)\)"/g;
  const vs = [...svg.matchAll(reVeiculo)];
  return { pares, veiculo: vs.length ? [num(vs[0][1]), num(vs[0][2])] : null };
}

const ROTULO_ROLES = { '#4F5568': 'nome', '#2A2D3B': 'nome-forte', '#6A7083': 'bairro', '#3F7A4E': 'verde-rotulo', '#3B6597': 'agua-rotulo' };

rmSync(SAIDA, { recursive: true, force: true });
mkdirSync(SAIDA, { recursive: true });
const vistas = {};
const rotulos = new Map();
const relato = [];
for (const q of quadros) {
  for (const tema of ['claro', 'escuro']) {
    const html = readFileSync(join(TELAS, q[tema].replace('/png/', '/html/').replace('.png', '.html')), 'utf8');
    const re = /<svg width="(\d+(?:\.\d+)?)" height="(\d+(?:\.\d+)?)" viewBox="0 0 [\d.]+ [\d.]+"[^>]*>([\s\S]*?)<\/svg>/g;
    let i = 0;
    for (const m of html.matchAll(re)) {
      const [, w, h, corpo] = m;
      const ehMapa = +w > 200 && /^<rect x="0" y="0" width="[\d.]+" height="[\d.]+" fill="#[0-9A-F]{6}"(?:><\/rect>|\/>)/.test(corpo);
      if (!ehMapa) continue;
      const nome = `${q.ref}.${tema}.${i}`;
      writeFileSync(join(SAIDA, `${nome}.svg`), corpo);
      if (tema === 'claro') {
        // a vista do quadro, pelas marcas
        const { pares, veiculo } = marcas(corpo, q.ref);
        const t = seg(relogio[q.ref]);
        // a cerca dá o zoom (45 m na parada, 130 m na UO); o veículo, na hora do quadro, entra só pra fechar a conta
        const cercas = [...corpo.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="var\(--map-fence-fill\)"/g)];
        const usados = pares.slice();
        const navegacao = +h === 844;
        if (veiculo && usados.length < 2 && navegacao) usados.push([pontoNoKm(kmNaHora(t)), veiculo, 'veiculo']);
        let vista = null;
        let s = null;
        if (usados.length >= 2) s = resolver(usados.map(([p, qq]) => [p, qq]));
        else if (usados.length === 1 && cercas.length) {
          // rumo zero (norte pra cima) e o zoom da cerca: o raio em px pelo raio em metros
          const c = cercas.find((cc) => Math.hypot(+cc[1] - usados[0][1][0], +cc[2] - usados[0][1][1]) < 2) ?? cercas[0];
          const raioM = usados[0][2] === 'uo' ? 130 : 45;
          const zoom = (+c[3] / raioM) * 1000;
          const k = zoom / 64;
          s = { Ar: k, Ai: 0, Br: usados[0][1][0] - k * usados[0][0][0], Bi: usados[0][1][1] - k * usados[0][0][1], res: 0 };
          usados[0][2] += '+cerca';
        }
        const okZoom = s && Math.hypot(s.Ar, s.Ai) * 64 < 4000 && Math.hypot(s.Ar, s.Ai) * 64 > 10 && s.res < 2;
        if (okZoom) {
          const A = Math.hypot(s.Ar, s.Ai);
          const rot = (-Math.atan2(s.Ai, s.Ar) * 180) / Math.PI;
          // o centro: o ponto da base que cai no meio da tela
          const cx = +w / 2 - s.Br, cy = +h / 2 - s.Bi;
          const d = s.Ar * s.Ar + s.Ai * s.Ai;
          const bx = (cx * s.Ar + cy * s.Ai) / d, by = (cy * s.Ar - cx * s.Ai) / d;
          vista = { w: +w, h: +h, cx: bx, cy: by, zoom: A * 64, rot: ((rot % 360) + 360) % 360, res: Math.round(s.res * 10) / 10, marcas: usados.map((u) => u[2]) };
          // os nomes deste quadro, em coordenada de base
          const reTxt = /<text x="([\d.-]+)" y="([\d.-]+)"(?: transform="rotate\(([\d.-]+) [\d.-]+ [\d.-]+\)")? text-anchor="middle" dominant-baseline="central" font-family="[^"]*" font-size="(\d+)" font-weight="(\d+)"(?: letter-spacing="([^"]*)")? fill="(#[0-9A-F]{6})" stroke="[^"]*" stroke-width="[\d.]+" stroke-linejoin="round" paint-order="stroke">([^<]+)<\/text>/g;
          for (const tm of corpo.matchAll(reTxt)) {
            const [, x, y, ang = '0', fs, fw, ls, fill, texto] = tm;
            const papel = ROTULO_ROLES[fill];
            if (!papel) continue;
            const qx = +x - s.Br, qy = +y - s.Bi;
            const px = (qx * s.Ar + qy * s.Ai) / d, py = (qy * s.Ar - qx * s.Ai) / d;
            const chave = `${texto}|${Math.round(px / 4)}|${Math.round(py / 4)}`;
            if (!rotulos.has(chave)) rotulos.set(chave, { t: texto, x: Math.round(px * 100) / 100, y: Math.round(py * 100) / 100, a: Math.round(((+ang + vista.rot) % 360) * 10) / 10, fs: +fs, fw: +fw, ls: ls ?? null, papel, z: Math.round(vista.zoom) });
          }
        }
        vistas[nome.replace('.claro', '')] = vista;
        relato.push(`${nome.replace('.claro', '')} ${vista ? `zoom ${vista.zoom.toFixed(0)} rumo ${vista.rot.toFixed(1)} resíduo ${vista.res}px (${vista.marcas.join(',')})` : 'sem vista (menos de duas marcas)'}`);
      }
      i++;
    }
  }
}
writeFileSync(join(SAIDA, 'vistas.json'), JSON.stringify(vistas, null, 1));
writeFileSync(join(SAIDA, 'rotulos.json'), JSON.stringify([...rotulos.values()]));
console.log(relato.join('\n'));
console.log(`\n${Object.keys(vistas).length} vistas, ${rotulos.size} nomes; km da geometria ${kmBase.toFixed(2)} (âncoras ${kmTotalAncoras})`);
