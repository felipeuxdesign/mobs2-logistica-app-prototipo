// A fidelidade: cada referência aberta pelo ?ref= com ?so-app=1, em 390 × 844, fotografada e comparada com o quadro.
// A régua é a da exportação dos quadros (08-handoff/conferir-contra-o-design.md): até 48 em 255 é antisserrilhado e passa;
// mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença de verdade.
// O PNG foi exportado noutro ambiente: aberto aqui, o próprio quadro HTML já difere do PNG no antisserrilhado da fonte
// (testes/calibrar.mjs). Por isso a régua roda contra o quadro HTML fotografado neste mesmo navegador (o mesmo quadro,
// solto, tela.md), e o PNG entra no relatório junto com a diferença que o próprio quadro tem contra ele aqui.
//
// uso: node testes/fidelidade.mjs [M08 | M08-05 | M08-06 ...] (a linha, a tela ou a referência) [--tema=claro|escuro|ambos]
// [--material=vidro|solido] [--url=http://localhost:5180] [--paralelo=4] [--diff]. Com --paralelo, várias abas fotografam
// ao mesmo tempo, cada uma com o app e o quadro dela; o relatório sai na ordem dos quadros.
// No sólido (A12, A13), o app abre com ?material=solido, e o quadro é o mesmo HTML com a classe sd na tela, como a pasta
// manda conferir (03-design-system/notas-de-construcao.md, O sólido): o PNG exportado é o do vidro e não entra na conta.
import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..', '..', '..');
const TELAS = join(RAIZ, '02-telas');
const SAIDA = join(AQUI, 'resultados');
import { FORA_DO_PROTOTIPO } from '../src/app/estado/foraDoPrototipo.js';
// as referências que o protótipo não monta ficam de fora (foraDoPrototipo.js)
const quadros = JSON.parse(readFileSync(join(TELAS, 'quadros.json'), 'utf8')).filter((q) => !FORA_DO_PROTOTIPO.includes(q.ref));

const args = process.argv.slice(2);
const opt = (k, d) => (args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d);
const URL_BASE = opt('url', 'http://localhost:5180');
const TEMAS = { claro: ['claro'], escuro: ['escuro'], ambos: ['claro', 'escuro'] }[opt('tema', 'claro')];
const SOLIDO = opt('material', 'vidro') === 'solido';
const alvo = args.filter((a) => !a.startsWith('--'));
const comDiff = args.includes('--diff') || true;

const DESVIOS = JSON.parse(readFileSync(join(AQUI, 'desvios.json'), 'utf8'));
const lista = quadros.filter((q) => !alvo.length || alvo.some((a) => q.ref === a || q.tela === a || q.linha === a));
const PARALELO = Math.max(1, Number(opt('paralelo', '1')) || 1);

function comparar(a, b, area) {
  let acima48 = 0, acima96 = 0, max = 0, fora = 0;
  const diff = new PNG({ width: a.width, height: a.height });
  for (let i = 0; i < a.data.length; i += 4) {
    const d = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
    if (d > max) max = d;
    if (d > 48) acima48++;
    if (d > 96) acima96++;
    if (area && d > 48) {
      // a área nomeada é um retângulo [x0, y0, x1, y1] ou uma lista deles
      const px = (i / 4) % a.width, py = Math.floor(i / 4 / a.width);
      const areas = Array.isArray(area[0]) ? area : [area];
      if (!areas.some((r) => px >= r[0] && py >= r[1] && px <= r[2] && py <= r[3])) fora++;
    }
    const v = d > 96 ? [255, 0, 0] : d > 48 ? [255, 160, 0] : [Math.round(b.data[i] * 0.25 + 190), Math.round(b.data[i + 1] * 0.25 + 190), Math.round(b.data[i + 2] * 0.25 + 190)];
    diff.data[i] = v[0]; diff.data[i + 1] = v[1]; diff.data[i + 2] = v[2]; diff.data[i + 3] = 255;
  }
  return { acima48, acima96, max, passa: acima48 <= 8 && max <= 96, desvio: !!area && fora <= 8, diff };
}

const navegador = await chromium.launch();
const erros = [];
mkdirSync(SAIDA, { recursive: true });

const tarefas = lista.flatMap((q) => TEMAS.map((tema) => ({ q, tema })));
const ordem = [...tarefas];
const feitas = new Map();
async function trabalhador() {
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const pagina = await ctx.newPage();
  pagina.on('pageerror', (e) => erros.push(String(e)));
  const paginaQ = await ctx.newPage();
  for (let t = tarefas.shift(); t; t = tarefas.shift()) {
    try { await uma(t); } catch (e) {
      // uma referência que não abre (a página travou, o print não saiu) não derruba as outras: vira reprovação com o erro
      feitas.set(t, { r: { ref: t.q.ref, tema: t.tema, passa: false, erro: String(e).split('\n')[0] }, linha: `REPROVA ${t.q.ref} ${t.tema.padEnd(6)} erro: ${String(e).split('\n')[0]}` });
      await pagina.goto('about:blank').catch(() => {});
    }
  }
  await ctx.close();

  async function uma(t) {
    const { q, tema } = t;
    // os quadros mostram o Automático (PA-11): o escuro é o do celular no escuro, o claro é o do celular no claro
    const url = `${URL_BASE}/?ref=${q.ref}&so-app=1${tema === 'escuro' ? '&tema=auto&celular=escuro' : '&tema=auto&celular=claro'}${SOLIDO ? '&material=solido' : '&material=vidro'}`;
    // o servidor de desenvolvimento pode recarregar a página no primeiro acesso (o Vite otimizando): tenta de novo
    for (let k = 0; ; k++) {
      try {
        await pagina.goto(url, { waitUntil: 'networkidle' });
        await pagina.evaluate(() => document.fonts.ready);
        break;
      } catch (e) { if (k >= 2) throw e; await pagina.waitForTimeout(1000); }
    }
    await pagina.waitForTimeout(450);
    const foto = PNG.sync.read(await pagina.screenshot({ clip: { x: 0, y: 0, width: 390, height: 844 } }));
    const arq = join(TELAS, q[tema]);
    if (!existsSync(arq)) { feitas.set(t, { r: { ref: q.ref, tema, erro: 'sem PNG' } }); return; }
    await paginaQ.goto(pathToFileURL(arq.replace('/png/', '/html/').replace('.png', '.html')).href);
    await paginaQ.evaluate(() => document.fonts.ready);
    if (SOLIDO) await paginaQ.evaluate(() => document.querySelector('.ph.lq')?.classList.add('sd'));
    await paginaQ.waitForTimeout(150);
    const quadroAqui = PNG.sync.read(await paginaQ.screenshot({ clip: { x: 0, y: 0, width: 390, height: 844 } }));
    const gab = PNG.sync.read(readFileSync(arq));
    const dv = DESVIOS[`${q.ref} ${tema}`];
    const r = comparar(foto, quadroAqui, dv?.area);
    const rp = comparar(foto, gab);
    const base = comparar(quadroAqui, gab);
    const sufixo = SOLIDO ? '-solido' : '';
    if (!r.passa && comDiff) {
      writeFileSync(join(SAIDA, `${q.ref}-${tema}${sufixo}-print.png`), PNG.sync.write(foto));
      writeFileSync(join(SAIDA, `${q.ref}-${tema}${sufixo}-quadro.png`), PNG.sync.write(quadroAqui));
      writeFileSync(join(SAIDA, `${q.ref}-${tema}${sufixo}-diff.png`), PNG.sync.write(r.diff));
    }
    feitas.set(t, {
      r: { ref: q.ref, tema, passa: r.passa, desvio: !r.passa && r.desvio ? dv.porque : null, acima48: r.acima48, acima96: r.acima96, max: r.max, png: { acima48: rp.acima48, acima96: rp.acima96, max: rp.max }, quadroContraPng: { acima48: base.acima48, max: base.max } },
      linha: `${r.passa ? 'passa ' : r.desvio ? 'desvio ' : 'REPROVA'} ${q.ref} ${tema.padEnd(6)} >48:${String(r.acima48).padStart(6)} >96:${String(r.acima96).padStart(6)} max:${String(r.max).padStart(3)}${SOLIDO ? '  · no sólido' : `  · contra o PNG >48:${rp.acima48} (o quadro aqui: ${base.acima48})`}`,
    });
  }
}
await Promise.all(Array.from({ length: Math.min(PARALELO, tarefas.length) }, trabalhador));
const resultado = [];
for (const t of ordem) {
  const x = feitas.get(t);
  resultado.push(x.r);
  if (x.linha) console.log(x.linha);
}
await navegador.close();
const nome = `fidelidade-${alvo.length ? `${alvo.join('_')}-` : ''}${TEMAS.join('_')}${SOLIDO ? '-solido' : ''}.json`;
writeFileSync(join(SAIDA, nome), JSON.stringify({ resultado, erros }, null, 1));
const ok = resultado.filter((r) => r.passa).length;
const dv = resultado.filter((r) => r.desvio).length;
console.log(`\n${ok} de ${resultado.length} passam, ${dv} com desvio nomeado${erros.length ? ` · ${erros.length} erros na página: ${erros.slice(0, 3).join(' | ')}` : ''}`);
