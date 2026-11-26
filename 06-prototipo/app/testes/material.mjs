// O sólido não move nada (A12, regra 3): em cada referência, nos dois temas, as caixas de tudo que está no aparelho no
// vidro e no sólido, comparadas uma a uma (a posição e o tamanho); e, no sólido, nenhuma peça com desfoque e nenhum fundo
// translúcido nas peças que flutuam (o estilo computado, também nas camadas ::before e ::after que existem).
// uso: node testes/material.mjs [M07 | M07-00 ...] [--url=http://localhost:5180]. Precisa do servidor de desenvolvimento.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { FORA_DO_PROTOTIPO } from '../src/app/estado/foraDoPrototipo.js';

const args = process.argv.slice(2);
const URL_BASE = args.find((a) => a.startsWith('--url='))?.split('=')[1] ?? 'http://localhost:5180';
const alvo = args.filter((a) => !a.startsWith('--'));
const quadros = JSON.parse(readFileSync(new URL('../../../02-telas/quadros.json', import.meta.url), 'utf8'))
  .filter((q) => !FORA_DO_PROTOTIPO.includes(q.ref))
  .filter((q) => !alvo.length || alvo.some((a) => q.ref === a || q.linha === a || q.tela === a));
// as peças da tabela da A12: o neutro, o círculo do cabeçalho, a manobra, o alerta, a atenção e o botão sobre a câmera
const PECAS = '.gl:not(.dk.gl.rp):not(.sh .dk.gl), .sh, .toast, .dlg, .mn, .band, .hd .ib, .cam .ib, .spd .v.ov';

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const p = await ctx.newPage();
const caixas = () => p.evaluate(() => [...document.querySelectorAll('.aparelho *')].map((e) => {
  const r = e.getBoundingClientRect();
  return `${e.tagName}.${typeof e.className === 'string' ? e.className : ''}|${r.x.toFixed(2)},${r.y.toFixed(2)},${r.width.toFixed(2)},${r.height.toFixed(2)}`;
}));
const doSolido = (pecas) => p.evaluate((sel) => {
  const ruins = [];
  for (const e of document.querySelectorAll('.aparelho, .aparelho *')) {
    for (const ps of [null, '::before', '::after']) {
      const cs = getComputedStyle(e, ps);
      if (ps && (cs.content === 'none' || cs.content === 'normal')) continue;
      const f = cs.backdropFilter && cs.backdropFilter !== 'none' ? cs.backdropFilter : cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none' ? cs.webkitBackdropFilter : null;
      if (f) ruins.push(`desfoque ${e.className}${ps ?? ''}: ${f}`);
    }
  }
  for (const e of document.querySelectorAll(sel.split(', ').map((s) => `.aparelho ${s}`).join(', '))) {
    const c = getComputedStyle(e).backgroundColor;
    const m = c.match(/rgba?\(([^)]+)\)/);
    const a = m ? (m[1].split(',').length === 4 ? Number(m[1].split(',')[3]) : 1) : 1;
    if (a < 1) ruins.push(`fundo translúcido ${e.className}: ${c}`);
  }
  return ruins;
}, pecas);

let total = 0, mudaram = 0, problemas = 0;
const linhas = [];
for (const q of quadros) for (const tema of ['claro', 'escuro']) {
  const url = (m) => `${URL_BASE}/?ref=${q.ref}&so-app=1${tema === 'escuro' ? '&tema=auto&celular=escuro' : '&tema=auto&celular=claro'}&material=${m}`;
  await p.goto(url('vidro'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(350);
  const v = await caixas();
  await p.goto(url('solido'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(350);
  const s = await caixas();
  const ruins = await doSolido(PECAS);
  total += v.length;
  const dif = v.length !== s.length ? [`${v.length} caixas no vidro, ${s.length} no sólido`] : v.map((x, i) => (x === s[i] ? null : `${x} → ${s[i].split('|')[1]}`)).filter(Boolean);
  mudaram += v.length !== s.length ? Math.abs(v.length - s.length) : dif.length;
  problemas += ruins.length;
  if (dif.length || ruins.length) linhas.push(`${q.ref} ${tema}: ${dif.length} caixas mudaram${dif.length ? ` (${dif.slice(0, 2).join(' · ')})` : ''}${ruins.length ? ` · ${ruins.slice(0, 3).join(' · ')}` : ''}`);
}
await b.close();
for (const l of linhas) console.log(l);
console.log(`\n${quadros.length} referências nos dois temas · ${total} caixas comparadas · ${mudaram} mudaram de lugar ou de tamanho · ${problemas} peças com desfoque ou fundo translúcido no sólido`);
process.exit(mudaram || problemas ? 1 : 0);
