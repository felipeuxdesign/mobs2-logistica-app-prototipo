// O gate do mock do app: confere o contrato antes de qualquer tela usar o dado.
// Roda da raiz do repositório: node 04-dados/gate/gate.mjs
// Sai com código 1 se alguma conferência reprova. Não precisa instalar nada.
// Confere o mock, os números da versão, o travessão e a palavra offline na pasta inteira, e os links dos documentos.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DADOS = join(HERE, '..');
const MOCK = join(DADOS, 'mock');
const TELAS = join(DADOS, '..', '02-telas');
const fails = [], oks = [];
const fail = (m) => fails.push(m), ok = (m) => oks.push(m);
const read = (p) => readFileSync(p, 'utf8');

// 1. os arquivos abrem, dizem o que são e não têm travessão
const J = {};
for (const [dir, key] of [[MOCK, ''], [join(MOCK, 'web'), 'web/']]) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) {
    const raw = read(join(dir, f));
    if (raw.includes('\u2014')) fail(`${key}${f}: tem travessão`);
    try { J[key + f.replace('.json', '')] = JSON.parse(raw); } catch (e) { fail(`${key}${f}: JSON inválido (${e.message})`); continue; }
    if (!('_sobre' in J[key + f.replace('.json', '')])) fail(`${key}${f}: falta o _sobre`);
  }
}
for (const e of ['app', 'casos', 'web/base', 'web/viagens', 'web/rotas', 'web/parametros', 'web/alertas', 'web/aovivo', 'web/areas', 'web/programacao']) if (!J[e]) fail(`falta mock/${e}.json`);
ok(`${Object.keys(J).length} arquivos abrem`);

// 2. o mock da web está igual ao da web
const H = JSON.parse(read(join(MOCK, 'web', '_hashes.json'))).arquivos;
for (const [f, h] of Object.entries(H)) {
  const got = createHash('sha256').update(readFileSync(join(MOCK, 'web', f))).digest('hex');
  if (got !== h) fail(`web/${f}: mudou em relação à web (o app não muda o mock da web)`);
}
ok(`${Object.keys(H).length} arquivos da web iguais aos da web`);

const A = J.app, V = J['web/viagens'], B = J['web/base'], P = J['web/parametros'];
const v14 = V.viagens.find((v) => v.id === '2026-09-17/R-014');
if (!v14) fail('viagens: falta a 2026-09-17/R-014');

// 3. o dia fecha: paradas, entregas, horas em ordem
if (A.paradas.length !== 10) fail(`app: ${A.paradas.length} paradas, esperado 10`);
const ent = A.paradas.reduce((s, p) => s + p.entregas, 0);
if (ent !== 18) fail(`app: ${ent} entregas, esperado 18`);
let last = '06:42';
for (const p of A.paradas) {
  if (p.pedidos.length !== p.entregas) fail(`parada ${p.n}: ${p.pedidos.length} pedidos pra ${p.entregas} entregas`);
  if (!(p.chegada <= p.registro && p.registro <= p.saida)) fail(`parada ${p.n}: chegada, registro e saída fora de ordem`);
  if (p.chegada < last) fail(`parada ${p.n}: chega antes da saída da anterior`);
  last = p.saida;
  const w = v14.paradas.find((x) => x.numero === p.n);
  if (!w || w.local !== p.nome) fail(`parada ${p.n}: o nome não bate com a viagem da web`);
}
for (const n of [6, 7, 8]) {
  const w = v14.paradas.find((x) => x.numero === n), p = A.paradas.find((x) => x.n === n);
  if (w.realizado !== p.chegada) fail(`parada ${n}: a web diz ${w.realizado}, o app ${p.chegada}`);
}
ok('10 paradas, 18 entregas, as horas em ordem e as da web iguais');

// 4. os números-âncora
const km = Math.round((A.km.as_11_20 + A.km.ate_9 + A.km.de_9_a_10 + A.km.ocioso_volta) * 10) / 10;
if (km !== A.km.total || km !== 141.8) fail(`km do dia: ${km}, esperado 141,8`);
if (A.hodometro.chegada !== Math.round(A.hodometro.saida + A.km.total)) fail('hodômetro da chegada não fecha com a saída e o km');
if (v14.realizado.saida_uo !== '06:42') fail('saída da UO não é 06:42');
const pz = v14.realizado.pausa;
if (pz[0] !== A.pausa.inicio || pz[1] !== A.pausa.fim) fail('a pausa não bate com a web');
const oc = J['web/alertas'].alertas.find((a) => a.id === 'OC-2216');
if (!oc || !oc.inicio.endsWith(A.area.entrada) || !oc.fim.endsWith(A.area.saida)) fail('a passagem pela A-01 não bate com a OC-2216');
const ne = v14.paradas[2].entregas.find((e) => e.pedido === 'PED-88207');
if (!ne || ne.registro !== A.nao_entrega.hora) fail('a não-entrega do PED-88207 não bate com a web');
ok('141,8 km, hodômetro, saída 06:42, pausa, A-01 e a não-entrega iguais à web');

// 5. as pessoas e os ativos existem no cadastro
const pes = new Set(B.pessoas.map((p) => p.matricula)), atv = new Set(B.ativos.map((a) => a.codigo));
for (const m of [A.motorista, A.auxiliar, ...A.auxiliares.map((a) => a.m)]) if (!pes.has(m)) fail(`pessoa ${m} fora do base.json`);
for (const c of [A.veiculo, ...A.veiculos.map((v) => v.c)]) if (!atv.has(c)) fail(`ativo ${c} fora do base.json`);
ok('pessoas e ativos no cadastro');

// 6. os motivos são os de Parâmetros
const mot = P.motivos.itens;
const ne11 = mot.filter((m) => m.grupo === 'nao_entrega' && m.quem_escolhe === 'motorista' && m.status === 'ativo');
if (ne11.length !== 11) fail(`motivos de não-entrega do motorista: ${ne11.length}, esperado 11`);
if (mot.filter((m) => m.grupo === 'retorno_uo').length !== 5) fail('motivos de retorno à UO: esperado 5');
if (mot.filter((m) => m.grupo === 'ocorrencia').length !== 1) fail('motivos de ocorrência: esperado 1');
ok('11 motivos de não-entrega, 5 de retorno e 1 de ocorrência');

// 7. cada referência tem o dado: um caso ou o dia, e a hora do quadro
const Q = JSON.parse(read(join(TELAS, 'quadros.json')));
const C = J.casos;
const inCase = new Map();
for (const c of C.casos) for (const r of c.referencias) inCase.set(r, c.id);
const inDia = new Set(C.dia.map((d) => d.referencia));
for (const q of Q) {
  if (!inCase.has(q.ref) && !inDia.has(q.ref)) fail(`${q.ref}: sem caso e fora do dia`);
  const h = A.relogio[q.ref];
  if (!/^\d\d:\d\d$/.test(h || '')) fail(`${q.ref}: sem a hora do quadro`);
  for (const t of ['claro', 'escuro']) if (!existsSync(join(TELAS, q[t]))) fail(`${q.ref}: falta o quadro ${t}`);
}
for (const r of [...inCase.keys(), ...inDia]) if (!Q.find((q) => q.ref === r)) fail(`${r}: no mock, mas sem quadro`);
ok(`${Q.length} referências, ${C.casos.length} casos, ${C.dia.length} do dia, cada uma com a hora e os dois temas`);

// 8. os números da versão (1.6, com as rodadas de 24 e 25/11/2026): 169 quadros (33 telas, 72 momentos e 64 estados), 338 nos dois temas, e 13 folhas
const NUMEROS = { quadros: 169, tela: 33, momento: 72, estado: 64, folhas: 13 };
if (Q.length !== NUMEROS.quadros) fail(`quadros: ${Q.length}, esperado ${NUMEROS.quadros}`);
for (const k of ['tela', 'momento', 'estado']) {
  const n = Q.filter((q) => q.kind === k).length;
  if (n !== NUMEROS[k]) fail(`${k}s: ${n}, esperado ${NUMEROS[k]}`);
}
const RAIZ = join(DADOS, '..');
const FOLHAS = join(RAIZ, '03-design-system', 'folhas');
const fPng = readdirSync(join(FOLHAS, 'png')).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4));
const fHtml = readdirSync(join(FOLHAS, 'html')).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
if (fPng.length !== NUMEROS.folhas || fHtml.length !== NUMEROS.folhas || fPng.some((f) => !fHtml.includes(f))) fail(`folhas: ${fPng.length} png e ${fHtml.length} html, esperado ${NUMEROS.folhas} de cada, com o mesmo nome`);
ok(`${Q.length} quadros (${NUMEROS.tela} telas, ${NUMEROS.momento} momentos e ${NUMEROS.estado} estados) e ${NUMEROS.folhas} folhas, os números da versão`);

// 9. a pasta inteira: sem travessão em texto nenhum, sem a palavra offline nas telas e com os links inteiros
const FORA = new Set(['node_modules', 'dist', '.git', '_fontes-v1', 'resultados', 'vistas', '.claude', '.vercel']);
const arquivos = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  if (e.name.startsWith('_') && dir === RAIZ) return []; // as pastas de fora (_fontes-v1 e as de consumo) não são a pasta
  if (FORA.has(e.name)) return [];
  const p = join(dir, e.name);
  return e.isDirectory() ? arquivos(p) : [p];
});
const todos = arquivos(RAIZ);
const textos = todos.filter((p) => /\.(md|json|html|css|js|jsx|mjs|py)$/.test(p));
let tr = 0;
for (const p of textos) if (read(p).includes(String.fromCharCode(0x2014))) { fail(`${p.slice(RAIZ.length + 1)}: tem travessão`); tr++; }
if (!tr) ok(`${textos.length} arquivos de texto sem travessão`);
// a palavra offline não aparece em tela nenhuma: nos quadros, nos textos das fichas e nos textos do app
let off = 0;
const semMarcacao = (h) => h.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ');
for (const p of todos.filter((p) => p.includes(`${join('02-telas')}`) && p.endsWith('.html'))) {
  if (/offline/i.test(semMarcacao(read(p)))) { fail(`${p.slice(RAIZ.length + 1)}: a tela diz offline`); off++; }
}
for (const p of todos.filter((p) => p.endsWith('textos.md'))) {
  if (/offline/i.test(read(p))) { fail(`${p.slice(RAIZ.length + 1)}: o texto da tela diz offline`); off++; }
}
if (!off) ok('nenhuma tela diz offline: os quadros e os textos das fichas dizem sem rede');
// os links relativos de todo .md levam a um arquivo ou pasta que existe
let ql = 0, nl = 0;
for (const p of todos.filter((p) => p.endsWith('.md'))) {
  const t = read(p).replace(/```[\s\S]*?```/g, '');
  for (const m of t.matchAll(/\]\(([^)\s]+)\)/g)) {
    const alvo = m[1].split('#')[0];
    if (!alvo || /^[a-z]+:/i.test(alvo)) continue;
    nl++;
    if (!existsSync(join(dirname(p), decodeURIComponent(alvo)))) { fail(`${p.slice(RAIZ.length + 1)}: o link ${m[1]} não leva a nada`); ql++; }
  }
}
if (!ql) ok(`${nl} links dos documentos, todos inteiros`);

for (const o of oks) console.log('ok   ' + o);
for (const f of fails) console.log('FALHA ' + f);
console.log(fails.length ? `\n${fails.length} falha(s): o mock não está pronto` : '\naprovado');
process.exit(fails.length ? 1 : 0);
