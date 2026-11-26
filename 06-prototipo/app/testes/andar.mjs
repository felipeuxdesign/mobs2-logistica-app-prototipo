// Anda pelo protótipo como uma pessoa: toca nos botões do app e do palco e espera o app chegar em cada referência.
// Uso: node testes/andar.mjs <roteiro.json | caminho-feliz | primeiro-acesso | esqueci-a-senha | retorno-no-meio-do-dia> [--ver]
// Cada passo: { app: 'texto do botão' } | { palco: 'nome do botão' } | { campo: 'rótulo', valor } | { chega: 'M08-03', ate: 60000 }
// (a referência exata) | { naTela: 'M07' } (a tela, em qualquer quadro dela; a tela de cada quadro vem de 02-telas/quadros.json)
// | { ve: 'texto' } (à vista no app) | { naoVe: 'texto' } (fora do app) | { palcoVe: 'texto' } (à vista no palco) |
// { tecla: 'Escape' } | { endereco: 'material=solido' } (no endereço) | { material: 'solido' } (o do aparelho) |
// { espera: ms } | { foto: 'nome' }. Precisa do servidor de desenvolvimento em http://localhost:5180.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import * as require_fs from 'node:fs';
import { ROTEIROS } from './roteiros.mjs';

const BASE = process.env.BASE ?? 'http://localhost:5180';
const nome = process.argv[2] ?? 'caminho-feliz';
const ver = process.argv.includes('--ver');
const roteiro = ROTEIROS[nome] ?? JSON.parse(readFileSync(nome, 'utf8'));
const TELA_DA_REF = Object.fromEntries(JSON.parse(readFileSync(new URL('../../../02-telas/quadros.json', import.meta.url))).map((q) => [q.ref, q.tela]));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const erros = [];
page.on('pageerror', (e) => erros.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
await page.goto(`${BASE}/${roteiro.endereco ?? ''}`);
await page.waitForSelector('.aparelho');

const refAgora = () => page.evaluate(() => document.querySelector('.aparelho')?.dataset.ref);
const app = page.locator('.aparelho');
let falhou = null;
const t0 = Date.now();
for (const [i, p] of roteiro.passos.entries()) {
  const rotulo = JSON.stringify(p);
  try {
    if (p.app) {
      const b = app.locator('button:visible, [role="button"]:visible, a:visible').filter({ hasText: p.exato ? new RegExp(`^\\s*${p.app}\\s*$`) : p.app });
      const porNome = app.getByRole(p.papel ?? 'button', { name: p.app, exact: !!p.exato });
      const alvo = (await b.count()) ? (p.ultimo ? b.last() : b.first()) : porNome.first();
      await alvo.click({ timeout: 8000 });
    } else if (p.palco) {
      // os botões do palco: os eventos e os estados são itens de lista; o resto, botão
      const fora = page.locator(`button:visible:not(.aparelho button)`).filter({ hasText: p.palco });
      const alvo = (await fora.count()) ? fora.first() : page.getByRole(p.papel ?? 'button', { name: p.palco }).first();
      await alvo.click({ timeout: 8000 });
    } else if (p.campo) {
      await app.locator('input, textarea').and(app.getByLabel(p.campo)).first().fill(p.valor, { timeout: 8000 });
    } else if (p.vai) {
      await page.goto(`${BASE}/${p.vai}`);
      await page.waitForSelector('.aparelho');
    } else if (p.assina) {
      // um traço no papel da assinatura, com o mouse
      const b = await app.locator('svg[aria-label^="Área da assinatura"]').boundingBox();
      await page.mouse.move(b.x + 60, b.y + 190);
      await page.mouse.down();
      for (const [dx, dy] of [[90, 150], [120, 200], [160, 160], [200, 195], [260, 170]]) await page.mouse.move(b.x + dx, b.y + dy, { steps: 4 });
      await page.mouse.up();
    } else if (p.arrasta) {
      // arrasta com o mouse o que tem esse nome (a alça da lista de paradas), dy em pé: negativo é pra cima
      const b = await app.getByRole(p.papel ?? 'slider', { name: p.arrasta }).boundingBox();
      const x = b.x + b.width / 2, y = b.y + b.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x, y + p.dy, { steps: 10 });
      await page.mouse.up();
    } else if (p.digita) {
      await page.keyboard.type(p.digita, { delay: 30 });
    } else if (p.chega) {
      // a referência exata
      await page.waitForFunction((r) => document.querySelector('.aparelho')?.dataset.ref === r, p.chega, { timeout: p.ate ?? 20000 });
    } else if (p.naTela) {
      // a tela, em qualquer quadro dela
      await page.waitForFunction(([t, mapa]) => mapa[document.querySelector('.aparelho')?.dataset.ref ?? ''] === t, [p.naTela, TELA_DA_REF], { timeout: p.ate ?? 20000 });
    } else if (p.filme) {
      // grava a tela do aparelho em quadros, pra ver a animação
      const ap = page.locator('.aparelho');
      for (let k = 0; k < (p.quadros ?? 12); k++) {
        await ap.screenshot({ path: `testes/resultados/filme-${p.filme}-${String(k).padStart(2, '0')}.png`, scale: 'css' });
        await page.waitForTimeout(p.cada ?? 500);
      }
    } else if (p.angulos) {
      // mede o rumo do mapa (a rotação da vista) e a posição a cada 50 ms, pra achar salto
      const am = await page.evaluate(async (n) => {
        const out = [];
        for (let k = 0; k < n; k++) {
          const g = document.querySelector('.aparelho .map svg g');
          const t = g?.getAttribute('transform') ?? '';
          const r = t.match(/rotate\(([-\d.]+)\)/), c = [...t.matchAll(/translate\(([-\d.]+) ([-\d.]+)\)/g)].pop();
          if (r && c) out.push([Math.round(Number(r[1])), Math.round(Number(c[1])), Math.round(Number(c[2]))]);
          await new Promise((r) => setTimeout(r, 50));
        }
        return out;
      }, p.angulos);
      require_fs.writeFileSync(`testes/resultados/angulos-${p.nome}.json`, JSON.stringify(am));
    } else if (p.marca) {
      // só anota a hora: o passo seguinte espera o fluxo andar sozinho
      console.log(`     ${String(i + 1).padStart(3)} ${await refAgora()}  (sem o Avançar: ${p.marca})`);
    } else if (p.ve) {
      await app.getByText(p.ve).first().waitFor({ state: 'visible', timeout: p.ate ?? 8000 });
    } else if (p.palcoVe) {
      await page.locator('.palco').getByText(p.palcoVe).first().waitFor({ state: 'visible', timeout: p.ate ?? 8000 });
    } else if (p.tecla) {
      await page.keyboard.press(p.tecla);
    } else if (p.endereco) {
      await page.waitForFunction((s) => window.location.search.includes(s), p.endereco, { timeout: 4000 });
    } else if (p.material) {
      await page.waitForFunction((v) => document.querySelector('.aparelho')?.dataset.material === v, p.material, { timeout: 4000 });
    } else if (p.naoVe) {
      if (await app.getByText(p.naoVe).count()) throw new Error(`à vista, e não devia: ${p.naoVe}`);
    } else if (p.espera) {
      await page.waitForTimeout(p.espera);
    } else if (p.foto) {
      await page.screenshot({ path: `testes/resultados/andar-${p.foto}.png` });
    }
    await page.waitForTimeout(p.depois ?? 350);
    if (ver || p.chega || p.naTela) console.log(`ok   ${String(i + 1).padStart(3)} ${await refAgora()}  ${rotulo}  ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  } catch (e) {
    falhou = { i, rotulo, ref: await refAgora(), msg: String(e.message).split('\n')[0] };
    await page.screenshot({ path: `testes/resultados/andar-falhou.png` });
    const botoes = await app.locator('button:visible').evaluateAll((bs) => bs.map((b) => b.innerText.trim() || `[${b.getAttribute('aria-label') ?? ''}]`));
    console.log(`FALHA ${i + 1} ${falhou.ref} ${rotulo}\n  ${falhou.msg}\n  botões à vista: ${botoes.map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ')}`);
    break;
  }
}
if (erros.length) console.log('erros no console:\n  ' + erros.slice(0, 8).join('\n  '));
console.log(falhou ? `\n${nome}: parou no passo ${falhou.i + 1}` : `\n${nome}: do começo ao fim, ${roteiro.passos.length} passos, termina em ${await refAgora()}`);
await browser.close();
process.exit(falhou || erros.length ? 1 : 0);
