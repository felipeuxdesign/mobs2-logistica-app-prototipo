// A medida: abre o quadro (o HTML de 02-telas) e a referência no app, lado a lado, e compara cada texto: a caixa (onde
// está) e o estilo (tamanho, peso, altura de linha e cor). Diz onde o app está fora do lugar, em px, antes de olhar imagem.
// uso: node testes/medir.mjs M01-00 [claro|escuro] [--url=http://localhost:5180]
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const TELAS = join(AQUI, '..', '..', '..', '02-telas');
const quadros = JSON.parse(readFileSync(join(TELAS, 'quadros.json'), 'utf8'));
const args = process.argv.slice(2);
const [ref, tema = 'claro'] = args.filter((a) => !a.startsWith('--'));
const URL_BASE = args.find((a) => a.startsWith('--url='))?.split('=')[1] ?? 'http://localhost:5180';
const q = quadros.find((x) => x.ref === ref);
const html = join(TELAS, q[tema].replace('/png/', '/html/').replace('.png', '.html'));

const textos = () => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.textContent.trim();
    if (!t || n.parentElement.closest('svg, script, style')) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    const b = r.getBoundingClientRect();
    if (b.width === 0) continue;
    const cs = getComputedStyle(n.parentElement);
    out.push({ t, x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10, w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10,
      f: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight}`, c: cs.color });
  }
  // os campos de verdade (input e textarea): o valor ou o placeholder
  for (const el of document.querySelectorAll('input:not([type=hidden]), textarea')) {
    const b = el.getBoundingClientRect();
    if (!b.width || el.closest('[hidden]')) continue;
    const cs = getComputedStyle(el);
    out.push({ t: el.value || el.placeholder, x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10, w: 0, h: Math.round(b.height * 10) / 10, campo: true, f: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight}`, c: cs.color });
  }
  return out;
};

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
const p1 = await ctx.newPage();
await p1.goto(pathToFileURL(html).href);
await p1.evaluate(() => document.fonts.ready);
const a = await p1.evaluate(textos);
const p2 = await ctx.newPage();
await p2.goto(`${URL_BASE}/?ref=${ref}&so-app=1${tema === 'escuro' ? '&tema=auto&celular=escuro' : '&tema=auto&celular=claro'}`, { waitUntil: 'networkidle' });
await p2.evaluate(() => document.fonts.ready);
await p2.waitForTimeout(300);
const c = await p2.evaluate(textos);
await b.close();

const usados = new Set();
for (const t of a) {
  const i = c.findIndex((x, k) => !usados.has(k) && (x.t === t.t || (x.campo && t.t.replace(/•/g, '').length === 0 && /^•+$/.test(t.t))));
  if (i < 0) { console.log(`FALTA   "${t.t}" (${t.x}, ${t.y}) ${t.f}`); continue; }
  usados.add(i);
  const m = c[i];
  const dx = Math.round((m.x - t.x) * 10) / 10, dy = Math.round((m.y - t.y) * 10) / 10, dw = m.campo ? 0 : Math.round((m.w - t.w) * 10) / 10;
  if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6 || Math.abs(dw) > 1) console.log(`DESVIO  "${t.t.slice(0, 40)}" dx ${dx} dy ${dy} dw ${dw}  (quadro ${t.x},${t.y} · app ${m.x},${m.y})`);
  if (!m.campo && m.f !== t.f) console.log(`ESTILO  "${t.t.slice(0, 40)}" quadro ${t.f} · app ${m.f}`);
  if (!m.campo && m.c !== t.c) console.log(`COR     "${t.t.slice(0, 40)}" quadro ${t.c} · app ${m.c}`);
}
c.forEach((m, k) => { if (!usados.has(k)) console.log(`SOBRA   "${m.t.slice(0, 40)}" (${m.x}, ${m.y})`); });
console.log(`${a.length} textos no quadro, ${c.length} no app`);
