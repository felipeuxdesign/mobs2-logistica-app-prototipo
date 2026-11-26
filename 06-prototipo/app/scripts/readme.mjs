// As capturas das imagens do README, com o aparelho do palco (o iPhone 14 da A09) em volta da tela.
// Uso, de 06-prototipo/app/, com o npm run dev ligado: node scripts/readme.mjs <pasta de saída>
// Sai: as telas paradas (tela-<ref>-<tema>.png, o aparelho sem fundo) e o filme do caminho (filme/NNNN.png, o aparelho
// com a margem do palco, e filme.json com o tempo de cada quadro). O readme-imagens.py, nesta mesma pasta, monta o GIF e as faixas.
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROTEIROS } from '../testes/roteiros.mjs';

const BASE = process.env.BASE ?? 'http://localhost:5180';
const SAIDA = process.argv[2];
if (!SAIDA) { console.log('uso: node scripts/readme.mjs <pasta de saída>'); process.exit(1); }
const PARADAS = [['M04-00', 'claro'], ['M08-00', 'claro'], ['M10-07', 'claro'], ['M13-02', 'claro'], ['M08-00', 'escuro']];
const MARGEM = 28; // a margem do palco em volta do aparelho, no filme
const TELA_DA_REF = Object.fromEntries(JSON.parse(readFileSync(new URL('../../../02-telas/quadros.json', import.meta.url))).map((q) => [q.ref, q.tela]));

const browser = await chromium.launch();

// as telas paradas: o estado tocado na coluna, que é uma foto (PA-05), sem o palco em volta
const fotos = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
mkdirSync(SAIDA, { recursive: true });
for (const [ref, tema] of PARADAS) {
  await fotos.goto(`${BASE}/?ref=${ref}&tema=${tema}`);
  await fotos.waitForSelector('.aparelho');
  await fotos.locator(`.pl-st[title="${ref}"]`).click();
  await fotos.waitForFunction((r) => document.querySelector('.aparelho')?.dataset.ref === r, ref);
  await fotos.addStyleTag({ content: 'html, body, .palco { background: transparent !important; }' });
  await fotos.waitForTimeout(1200);
  const b = await fotos.locator('.pl-dev').boundingBox();
  await fotos.screenshot({ path: join(SAIDA, `tela-${ref}-${tema}.png`), omitBackground: true, clip: { x: b.x - 4, y: b.y - 4, width: b.width + 8, height: b.height + 8 } });
  console.log('tela', ref, tema);
}

// o filme: o caminho feliz até o resumo, tocado como uma pessoa, com o aparelho fotografado sem parar
const FILME = join(SAIDA, 'filme');
rmSync(FILME, { recursive: true, force: true });
mkdirSync(FILME, { recursive: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const passos = ROTEIROS['caminho-feliz'].passos;
const ate = passos.findIndex((p) => p.chega === 'M13-02');
const roteiro = passos.slice(0, ate + 1).filter((p) => !p.foto);
await page.goto(`${BASE}/?tema=claro`);
await page.waitForSelector('.aparelho');
const app = page.locator('.aparelho');
const caixa = await page.locator('.pl-dev').boundingBox();
const clip = { x: caixa.x - MARGEM, y: caixa.y - MARGEM, width: caixa.width + 2 * MARGEM, height: caixa.height + 2 * MARGEM };

// o registro da parada 2 repete o da 1: o filme mostra a ida e a chegada e corta do Abrir a parada 2 até a volta à M07, já
// depois dela (as marcas do roteiro)
const corte = [roteiro.findIndex((p) => p.filme === 'corta'), roteiro.findIndex((p) => p.filme === 'volta')];
const quadros = [];
let gravando = true;
let pausado = false;
const t0 = Date.now();
const gravar = (async () => {
  while (gravando) {
    if (pausado) { await page.waitForTimeout(50); continue; }
    const t = Date.now() - t0;
    const png = await page.screenshot({ clip });
    quadros.push({ t, png });
  }
})();

// os passos do roteiro, como em testes/andar.mjs
for (const [i, p] of roteiro.entries()) {
  pausado = i >= corte[0] && i < corte[1];
  if (p.app) {
    const b = app.locator('button:visible, [role="button"]:visible, a:visible').filter({ hasText: p.exato ? new RegExp(`^\\s*${p.app}\\s*$`) : p.app });
    const alvo = (await b.count()) ? (p.ultimo ? b.last() : b.first()) : app.getByRole('button', { name: p.app, exact: !!p.exato }).first();
    await alvo.click({ timeout: 8000 });
  } else if (p.palco) {
    // pelo texto e, sem ele (a velocidade mostra só o "1×"), pelo nome acessível, como em testes/andar.mjs
    const fora = page.locator('button:visible:not(.aparelho button)').filter({ hasText: p.palco });
    const alvo = (await fora.count()) ? fora.first() : page.getByRole(p.papel ?? 'button', { name: p.palco }).first();
    await alvo.click({ timeout: 8000 });
  } else if (p.assina) {
    const b = await app.locator('svg[aria-label^="Área da assinatura"]').boundingBox();
    await page.mouse.move(b.x + 60, b.y + 190);
    await page.mouse.down();
    for (const [dx, dy] of [[90, 150], [120, 200], [160, 160], [200, 195], [260, 170]]) await page.mouse.move(b.x + dx, b.y + dy, { steps: 4 });
    await page.mouse.up();
  } else if (p.campo) {
    // o nome de quem recebeu e o Enter que fecha o teclado (C-203): o caminho escreve num campo e digita
    await app.locator('input, textarea').and(app.getByLabel(p.campo)).first().fill(p.valor, { timeout: 8000 });
  } else if (p.digita) {
    await page.keyboard.type(p.digita, { delay: 30 });
  } else if (p.tecla) {
    await page.keyboard.press(p.tecla);
  } else if (p.ve) {
    await app.getByText(p.ve).first().waitFor({ state: 'visible', timeout: p.ate ?? 8000 });
  } else if (p.chega) {
    await page.waitForFunction((r) => document.querySelector('.aparelho')?.dataset.ref === r, p.chega, { timeout: p.ate ?? 20000 });
  } else if (p.naTela) {
    await page.waitForFunction(([t, mapa]) => mapa[document.querySelector('.aparelho')?.dataset.ref ?? ''] === t, [p.naTela, TELA_DA_REF], { timeout: p.ate ?? 20000 });
  } else if (p.espera) {
    await page.waitForTimeout(p.espera);
  }
  await page.waitForTimeout(p.depois ?? 700);
}
await page.waitForTimeout(2000);
gravando = false;
await gravar;

const tempos = [];
quadros.forEach((q, i) => {
  const nome = `${String(i).padStart(4, '0')}.png`;
  writeFileSync(join(FILME, nome), q.png);
  tempos.push({ quadro: nome, ms: (quadros[i + 1]?.t ?? q.t + 2000) - q.t });
});
writeFileSync(join(SAIDA, 'filme.json'), JSON.stringify(tempos));
console.log('filme', quadros.length, 'quadros em', ((Date.now() - t0) / 1000).toFixed(1), 's');
await browser.close();
