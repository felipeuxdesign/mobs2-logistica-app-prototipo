// A calibração da régua: fotografa o próprio quadro HTML neste navegador e compara com o PNG dele.
// Se o quadro, aberto aqui, já não bate com o PNG, a diferença é do ambiente (a fonte, o antisserrilhado), não do app.
import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const AQUI = dirname(fileURLToPath(import.meta.url));
const TELAS = join(AQUI, '..', '..', '..', '02-telas');
const quadros = JSON.parse(readFileSync(join(TELAS, 'quadros.json'), 'utf8'));
const alvo = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const tema = process.argv.find((a) => a.startsWith('--tema='))?.split('=')[1] ?? 'claro';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
for (const q of quadros.filter((x) => !alvo.length || alvo.some((a) => x.ref === a || x.tela === a || x.linha === a))) {
  await p.goto(pathToFileURL(join(TELAS, q[tema].replace('/png/', '/html/').replace('.png', '.html'))).href);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(150);
  const a = PNG.sync.read(await p.screenshot());
  const g = PNG.sync.read(readFileSync(join(TELAS, q[tema])));
  let n48 = 0, n96 = 0, max = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    const d = Math.max(Math.abs(a.data[i] - g.data[i]), Math.abs(a.data[i + 1] - g.data[i + 1]), Math.abs(a.data[i + 2] - g.data[i + 2]));
    if (d > max) max = d; if (d > 48) n48++; if (d > 96) n96++;
  }
  console.log(`${q.ref} ${tema} quadro aqui contra o PNG: >48 ${n48} >96 ${n96} max ${max}`);
}
await b.close();
