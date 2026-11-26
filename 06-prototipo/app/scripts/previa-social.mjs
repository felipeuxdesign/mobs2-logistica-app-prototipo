// A capa do repositório e a imagem da prévia do link do protótipo, em 1280 × 640: o ícone do app e o LOGISTICS, o nome,
// a frase do produto e três telas no claro, o tema padrão do app (o cartão da próxima parada, a navegação e o registro da
// entrega), sobre o azul da marca, o degradê do ícone. Sai em 05-recursos/readme/previa-social.png e, igual, em
// public/previa-social.png, que o build publica na raiz do site (as marcações da prévia estão no index.html). As cores
// são as do tokens.css, e as telas são fotos do protótipo.
// Uso, de 06-prototipo/app/, com o npm run dev ligado: node scripts/previa-social.mjs
import { chromium } from '@playwright/test';
import { readFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAIZ = join(APP, '..', '..');
const BASE = process.env.BASE ?? 'http://localhost:5180';
const SAIDA = join(RAIZ, '05-recursos', 'readme', 'previa-social.png');

// as cores do tokens.css: o fundo é o degradê do ícone (a ponta clara, o azul da marca e o azul-noite das bordas), e o
// texto vai no branco
const tokens = readFileSync(join(RAIZ, '03-design-system', 'tokens.css'), 'utf8');
const inicioDoEscuro = tokens.indexOf('[data-tema="escuro"] {');
const ler = (trecho, nome) => trecho.match(new RegExp(`--${nome}:\\s*(#[0-9A-Fa-f]{6})`))[1];
const claro = (nome) => ler(tokens.slice(0, inicioDoEscuro), nome);
const escuro = (nome) => ler(tokens.slice(inicioDoEscuro), nome);
const comAlfa = (hex, a) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ')} / ${a})`;
const BRANCO = claro('surface');
const NOITE = claro('logo-type'); // o azul-noite das bordas do ícone: a luz de baixo e as sombras
const FUNDO = [
  `radial-gradient(circle 620px at 22% 12%, ${escuro('primary-fill')}, transparent)`,
  `radial-gradient(circle 700px at 90% 100%, ${NOITE}, transparent)`,
  claro('primary'),
].join(', ');

const navegador = await chromium.launch();

// as telas: a referência aberta no claro, sozinha, como a fidelidade fotografa
const fotos = await (await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })).newPage();
const foto = async (ref) => {
  await fotos.goto(`${BASE}/?ref=${ref}&so-app=1&tema=auto&celular=claro`, { waitUntil: 'networkidle' });
  await fotos.evaluate(() => document.fonts.ready);
  await fotos.waitForTimeout(800);
  const tema = await fotos.evaluate(() => document.querySelector('.aparelho')?.getAttribute('data-tema'));
  if (tema !== 'claro') throw new Error(`${ref} abriu no ${tema}, não no claro`);
  return `data:image/png;base64,${(await fotos.screenshot()).toString('base64')}`;
};
const cartao = await foto('M07-00');
const navegacao = await foto('M08-00');
const registro = await foto('M10-07');

// a capa, em 640 × 320 com o dobro de pixels: o texto à esquerda e as três telas à direita, a navegação na frente
const icone = readFileSync(join(RAIZ, '05-recursos', 'marca', 'icone-do-app.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/width="1024" height="1024"/, 'width="44" height="44"');
// o LOGISTICS é o traço da marca, e o ícone e o nome ficam lado a lado como no login com o teclado aberto (M01-01): o
// ícone de 44, raio 10, 12 de vão e o nome com 107,3; sobre o azul, o nome vai no branco
const nome = readFileSync(join(RAIZ, '05-recursos', 'marca', 'logistics-nome.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/width="152.7" height="24.7"/, `width="107.3" height="${Math.round(((107.3 * 314) / 1938) * 10) / 10}"`);
const inter = readFileSync(join(RAIZ, '05-recursos', 'fontes', 'inter.css'), 'utf8');
const texto = `<div style="position:absolute;left:44px;top:50%;transform:translateY(-50%);width:276px;color:${BRANCO}">
  <div style="display:flex;align-items:center;gap:12px">
    <div style="width:44px;height:44px;border-radius:10px;overflow:hidden;display:block;box-shadow:0 10px 28px -10px ${comAlfa(NOITE, 0.8)}, 0 0 0 1px ${comAlfa(BRANCO, 0.22)}">${icone}</div>
    <div style="display:block;color:${BRANCO}">${nome}</div>
  </div>
  <div style="font:700 31px/34px Inter,system-ui,sans-serif;letter-spacing:-0.02em;margin-top:18px">App do Motorista<br>SGF Logística</div>
  <div style="font:500 13px/19px Inter,system-ui,sans-serif;color:${comAlfa(BRANCO, 0.78)};margin-top:10px">Executa no celular a rota que a torre publicou e devolve o realizado e a prova de cada entrega.</div>
  <div style="display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:5px 10px 5px 8px;border-radius:999px;font:600 11px/14px Inter,system-ui,sans-serif;background:${comAlfa(BRANCO, 0.12)};box-shadow:inset 0 0 0 1px ${comAlfa(BRANCO, 0.22)}"><span style="width:6px;height:6px;border-radius:50%;background:${escuro('success')}"></span>Protótipo navegável</div>
</div>`;
const aparelho = (src, largura, estilo) => `<img src="${src}" width="${largura}" height="${Math.round((largura * 844) / 390)}" style="position:absolute;display:block;border-radius:${Math.round(largura * 0.115)}px;box-shadow:0 24px 60px ${comAlfa(NOITE, 0.55)}, 0 0 0 1px ${comAlfa(BRANCO, 0.18)};${estilo}">`;
const telas = aparelho(cartao, 112, 'left:338px;top:52px') + aparelho(registro, 112, 'left:516px;top:52px') + aparelho(navegacao, 132, 'left:417px;top:17px');

const capa = await (await navegador.newContext({ viewport: { width: 640, height: 320 }, deviceScaleFactor: 2 })).newPage();
await capa.setContent(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${inter}</style></head>
<body style="margin:0;width:640px;height:320px;overflow:hidden;background:${FUNDO};font-family:Inter,system-ui,sans-serif">
<div style="position:relative;width:640px;height:320px;overflow:hidden">${texto}${telas}</div></body></html>`, { waitUntil: 'load' });
await capa.evaluate(() => document.fonts.ready);
await capa.screenshot({ path: SAIDA });
await navegador.close();

// a mesma imagem viaja com o protótipo publicado: é a prévia do link
mkdirSync(join(APP, 'public'), { recursive: true });
copyFileSync(SAIDA, join(APP, 'public', 'previa-social.png'));
console.log('capa em 1280 × 640: 05-recursos/readme/previa-social.png e 06-prototipo/app/public/previa-social.png');
