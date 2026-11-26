// As varreduras do protótipo (abertura, C7): cor, duração ou sombra fora de token no app; travessão em qualquer texto;
// dado guardado no navegador; o relógio do computador decidindo a tela; controle do mundo dentro do app; chamada pra fora;
// hover no app; e o que é do sistema fora do protótipo (PA-26), igual no índice do desenho e no app. O alvo de 48, o nome acessível e o texto cortado são conferidos no app montado (testes/acessivel.mjs).
// Sai com código 1 se alguma reprova. Roda de 06-prototipo/app/: node scripts/varredura.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAIZ = join(APP, '..', '..');
const falhas = [];
const oks = [];

function arquivos(dir, filtro, fora = ['node_modules', 'dist', '.git', 'resultados', '_fontes-v1', 'vistas']) {
  const out = [];
  for (const n of readdirSync(dir)) {
    if (fora.includes(n)) continue;
    const p = join(dir, n);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...arquivos(p, filtro, fora));
    else if (filtro(p)) out.push(p);
  }
  return out;
}

// 1. cor, sombra e duração soltas no app (fora do arquivo das exceções nomeadas e do mapa base das vistas)
const SRC = join(APP, 'src');
const codigo = arquivos(SRC, (p) => ['.css', '.jsx', '.js'].includes(extname(p)));
const EXCECOES = ['src/estilo/excecoes.css'];
const corLiteral = /(?<![\w#])#[0-9A-Fa-f]{3,8}\b(?![\w-])|rgba?\(\s*\d/g; // o # colado numa letra é texto (a senha Minas#226), não cor
const duracao = /\b\d+(?:\.\d+)?m?s\b(?=[^\n]*(?:transition|animation))|(?:transition|animation)[^;\n]*\b\d+m?s\b/g;
let nCor = 0, nDur = 0;
for (const p of codigo) {
  const r = relative(APP, p);
  if (EXCECOES.includes(r)) continue;
  const linhas = readFileSync(p, 'utf8').split('\n');
  linhas.forEach((l, i) => {
    const sem = l.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
    if (/x-literal-permitido/.test(l)) return;
    const cores = sem.match(corLiteral);
    if (cores && !/^\s*(\*|\/\/)/.test(l)) { falhas.push(`${r}:${i + 1}: cor fora de token (${cores.join(', ')})`); nCor++; }
    if (/(transition|animation)\s*:/.test(sem) && /\b\d+(\.\d+)?m?s\b/.test(sem.replace(/\d+(\.\d+)?ms\s*!important/g, '')) && !/1ms !important/.test(sem)) {
      falhas.push(`${r}:${i + 1}: duração fora de token`); nDur++;
    }
  });
}
if (!nCor) oks.push(`${codigo.length} arquivos do app sem cor solta fora das exceções nomeadas`);
if (!nDur) oks.push('nenhuma duração solta: só --dur-*');

// 2. travessão (U+2014) em qualquer texto do repositório
const textos = arquivos(RAIZ, (p) => ['.md', '.js', '.jsx', '.json', '.css', '.html', '.mjs'].includes(extname(p)) && !p.includes('/02-telas/') && !p.includes('/03-design-system/folhas/'));
let nTr = 0;
for (const p of textos) {
  const t = readFileSync(p, 'utf8');
  if (t.includes(String.fromCharCode(0x2014))) { falhas.push(`${relative(RAIZ, p)}: tem travessão`); nTr++; }
}
if (!nTr) oks.push(`${textos.length} arquivos de texto sem travessão`);

// 3. nada guardado no navegador, nenhum relógio do computador, nenhuma chamada pra fora
let n3 = 0;
for (const p of codigo) {
  const t = readFileSync(p, 'utf8').replace(/\/\/.*$/gm, '');
  const r = relative(APP, p);
  if (/\b(localStorage|sessionStorage|indexedDB)\b/.test(t)) { falhas.push(`${r}: guarda dado no navegador`); n3++; }
  if (/new Date\(\s*\)|Date\.now\(\)/.test(t)) { falhas.push(`${r}: lê o relógio do computador`); n3++; }
  if (/fetch\(\s*['"`]https?:|https?:\/\/(?!localhost)[a-z]/i.test(t.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, ''))) { falhas.push(`${r}: chamada pra fora`); n3++; }
}
if (!n3) oks.push('nada no navegador, nenhum relógio do computador, nenhuma chamada pra fora');

// 4. controle do mundo dentro do app (C-91): o app não importa o palco nem manda evento do mundo
let n4 = 0;
for (const p of codigo.filter((p) => p.includes(`${join('src', 'app')}`))) {
  const t = readFileSync(p, 'utf8');
  if (/from ['"].*palco/.test(t)) { falhas.push(`${relative(APP, p)}: o app importa o palco`); n4++; }
  if (/definirRede|definirGps|definirArea|definirVelocidade|\.tocar\(\)/.test(t) && !p.endsWith('acoes.js')) { falhas.push(`${relative(APP, p)}: o app mexe no mundo`); n4++; }
}
if (!n4) oks.push('nenhum controle do mundo dentro do app');

// 5. hover no app: é aparelho de toque, nada aparece só com o mouse em cima (o palco pode, A09)
let n5 = 0;
for (const p of codigo.filter((p) => p.includes(join('src', 'app')) || p.includes(join('src', 'estilo')))) {
  readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
    if (/:hover|onMouseEnter|onMouseOver|\btitle=/.test(l)) { falhas.push(`${relative(APP, p)}:${i + 1}: hover no app`); n5++; }
  });
}
if (!n5) oks.push('nenhum hover no app');

// 6. o que é do sistema fica de fora (PA-26): todo quadro marcado fora_do_prototipo no índice do desenho está na lista do
// app (foraDoPrototipo.js), e a lista só tem quadro que existe
{
  const { FORA_DO_PROTOTIPO } = await import('../src/app/estado/foraDoPrototipo.js');
  const indice = JSON.parse(readFileSync(join(APP, '..', '..', '02-telas', 'quadros.json'), 'utf8'));
  const marcados = indice.filter((q) => q.fora_do_prototipo).map((q) => q.ref);
  const faltam = marcados.filter((r) => !FORA_DO_PROTOTIPO.includes(r));
  const sobram = FORA_DO_PROTOTIPO.filter((r) => !indice.some((q) => q.ref === r));
  for (const r of faltam) falhas.push(`${r}: marcado fora do protótipo no índice e montado pelo app`);
  for (const r of sobram) falhas.push(`${r}: na lista de fora do protótipo, mas não existe no índice`);
  if (!faltam.length && !sobram.length) oks.push(`${marcados.length} quadros do sistema fora do protótipo (${marcados.join(', ')}), e ${FORA_DO_PROTOTIPO.length - marcados.length} desvio nomeado (${FORA_DO_PROTOTIPO.filter((r) => !marcados.includes(r)).join(', ')})`);
}

for (const o of oks) console.log(`ok   ${o}`);
for (const f of falhas) console.log(`FALHA ${f}`);
console.log(falhas.length ? `\nreprovado: ${falhas.length}` : '\naprovado');
process.exit(falhas.length ? 1 : 0);
