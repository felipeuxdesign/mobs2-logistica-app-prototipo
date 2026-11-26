// A varredura do app montado (C7): em cada referência, no aparelho de 390 × 844, todo tocável à vista tem nome
// acessível e alvo de 48 (o próprio tamanho ou a área estendida do .alvo48); o link de texto (.lnk), 44 de altura, com a
// folga devolvida na margem: perto de um campo, 48 cobriria o vizinho (A01, notas de construção); e o texto cortado com
// reticências. O teclado desenhado do iPhone (PA-10) fica fora do alvo de 48: as teclas são as do sistema.
// Uso: node testes/acessivel.mjs [M08 M08-05 M08-06 ...] (a linha, a tela ou a referência). Precisa do servidor de
// desenvolvimento em http://localhost:5180.
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:5180';
import { FORA_DO_PROTOTIPO } from '../src/app/estado/foraDoPrototipo.js';
const quadros = JSON.parse(readFileSync(new URL('../../../02-telas/quadros.json', import.meta.url))).filter((q) => !FORA_DO_PROTOTIPO.includes(q.ref));
const filtro = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const refs = quadros.filter((q) => !filtro.length || filtro.some((f) => q.ref === f || q.tela === f || q.linha === f)).map((q) => q.ref);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const achados = [];
for (const ref of refs) {
  await page.goto(`${BASE}/?ref=${ref}&so-app=1`);
  await page.waitForSelector('.aparelho');
  await page.waitForTimeout(250);
  const r = await page.evaluate(() => {
    const vis = (el) => {
      const b = el.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) return null;
      if (b.bottom <= 0 || b.top >= 844 || b.right <= 0 || b.left >= 390) return null;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.pointerEvents === 'none' || +cs.opacity === 0) return null;
      if (el.closest('[aria-hidden="true"]')) return null;
      // coberto pelo véu ou por outra camada: o ponto do meio não chega nele
      const x = Math.min(389, Math.max(0, b.left + b.width / 2)), y = Math.min(843, Math.max(0, b.top + b.height / 2));
      const topo = document.elementFromPoint(x, y);
      if (topo && !el.contains(topo) && !topo.contains(el)) return null;
      return b;
    };
    const nome = (el) => (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby'))?.innerText || (el.labels && el.labels[0]?.innerText) || el.innerText || el.getAttribute('placeholder') || '').trim();
    const alvo = (el, b) => {
      // a área estendida do .alvo48 (o ::before de 48 no centro) conta como alvo
      const ext = el.closest('.alvo48') ? 48 : 0;
      // o campo: a caixa inteira (.fi, 56) põe o cursor no campo
      const fi = el.matches('input, textarea') ? (el.closest('.fi') ?? el.closest('.se'))?.getBoundingClientRect() : null;
      return { w: Math.max(b.width, ext, fi?.width ?? 0), h: Math.max(b.height, ext, fi?.height ?? 0) };
    };
    const tocaveis = [...document.querySelectorAll('.aparelho button, .aparelho a[href], .aparelho input, .aparelho textarea, .aparelho [role="button"], .aparelho [role="radio"], .aparelho [role="checkbox"], .aparelho [role="switch"], .aparelho [role="slider"], .aparelho [onclick]')];
    const out = { semNome: [], pequeno: [], cortado: [] };
    for (const el of tocaveis) {
      if (el.matches('[aria-disabled="true"]') && !el.innerText.trim()) continue;
      const b = vis(el);
      if (!b) continue;
      const n = nome(el);
      const id = `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} "${n.slice(0, 40).replace(/\s+/g, ' ')}"`;
      if (!n) out.semNome.push(id);
      // o teclado desenhado é o do iPhone (PA-10, PA-27): as teclas têm o tamanho do sistema, não o do app
      if (el.closest('.tkn, .tki, .tkq') || el.matches('.tkq')) continue;
      const a = alvo(el, b);
      const minimo = el.matches('.lnk') ? 44 : 48;
      if (a.w < minimo - 0.5 || a.h < minimo - 0.5) out.pequeno.push(`${id} ${Math.round(b.width)}×${Math.round(b.height)}`);
    }
    for (const el of document.querySelectorAll('.aparelho *')) {
      const cs = getComputedStyle(el);
      if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1 && vis(el)) out.cortado.push(el.innerText.slice(0, 50));
    }
    return out;
  });
  for (const [k, v] of Object.entries(r)) for (const x of v) achados.push({ ref, tipo: k, x });
}
await browser.close();
mkdirSync('testes/resultados', { recursive: true });
writeFileSync('testes/resultados/acessivel.json', JSON.stringify(achados, null, 1));
const por = {};
for (const a of achados) (por[`${a.tipo} ${a.x}`] ??= []).push(a.ref);
for (const [k, v] of Object.entries(por).sort()) console.log(`${k}\n    em ${v.length}: ${v.slice(0, 6).join(' ')}${v.length > 6 ? ' …' : ''}`);
console.log(`\n${refs.length} referências · ${achados.filter((a) => a.tipo === 'semNome').length} sem nome · ${achados.filter((a) => a.tipo === 'pequeno').length} alvos menores que 48 (44 no link de texto) · ${achados.filter((a) => a.tipo === 'cortado').length} textos com reticências`);
