// Os formatos de 04-dados/formatos.md: uma função por tipo. Nenhuma tela monta texto de número na mão.
import { pessoaDe, ativoDe } from './mock.js';

const NB = ' '; // espaço que não quebra, entre o valor e a unidade

// hora: o relógio do protótipo anda em segundos desde a meia-noite do dia do mock
export const seg = (hhmm) => {
  const [h, m, s = 0] = hhmm.split(':').map(Number);
  return h * 3600 + m * 60 + s;
};
export const min = (hhmm) => Math.round(seg(hhmm) / 60);
const dd = (n) => String(n).padStart(2, '0');
export function hora(segundos) {
  const t = Math.floor(segundos / 60);
  return `${dd(Math.floor(t / 60) % 24)}:${dd(t % 60)}`;
}
export function cronometro(segundos) {
  const s = Math.max(0, Math.floor(segundos));
  return `${dd(Math.floor(s / 3600))}:${dd(Math.floor(s / 60) % 60)}:${dd(s % 60)}`;
}

export const pessoa = (matricula) => {
  const p = pessoaDe(matricula);
  return p ? `${p.matricula} - ${p.nome}` : matricula;
};
export const nomeDe = (matricula) => pessoaDe(matricula)?.nome ?? matricula;
export const primeiroNome = (matricula) => nomeDe(matricula).split(' ')[0];
export const iniciais = (matricula) => nomeDe(matricula).split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

// ativo: código - placa - modelo - ano, em dois blocos que só quebram entre eles
export function ativoBlocos(codigo) {
  const a = ativoDe(codigo);
  if (!a) return [codigo, ''];
  return [`${a.codigo} - ${a.placa} -`, `${a.modelo} - ${a.ano}`];
}
export const ativoTitulo = (codigo) => {
  const a = ativoDe(codigo);
  return a ? `${a.codigo} - ${a.placa}` : codigo;
};
export const ativoModelo = (codigo) => {
  const a = ativoDe(codigo);
  return a ? `${a.modelo} - ${a.ano}` : '';
};

export const rotaNome = (r) => `${r.codigo} · ${r.nome}`;

export const faixa = (a, b) => `${a} a ${b}`;
export const dasAs = (a, b) => `das ${a} às ${b}`;

const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
// a data do dia do mock (2026-09-17), sem ler o relógio do computador
export function dataSaudacao(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return `${DIAS[dow]}, ${d} de ${MESES[m - 1]}`;
}
export const dataHora = (ddmm, hhmm) => `${ddmm} às ${hhmm}`;

export function duracao(minutos) {
  const m = Math.round(minutos);
  if (m < 60) return `${m}${NB}min`;
  return `${Math.floor(m / 60)}h${dd(m % 60)}`;
}
export const minutos = (m) => `${Math.round(m)}${NB}min`;

export function distancia(metros) {
  if (metros < 1000) return `${Math.max(0, Math.round(metros / 10) * 10)}${NB}m`;
  return `${(metros / 1000).toFixed(1).replace('.', ',')}${NB}km`;
}
// a barra da navegação (C-204): o número em cima e o nome dele embaixo, separados: [o número, o nome]. O tempo, em
// minutos com min e, de uma hora pra cima, horas e minutos juntos com tempo; a distância, com m ou km
export function tempoDaBarra(min) {
  const m = Math.round(min);
  return m < 60 ? [String(m), 'min'] : [duracao(m), 'tempo'];
}
export const distanciaDaBarra = (metros) => distancia(metros).split(NB);
export const kmNum = (x) => x.toFixed(1).replace('.', ',');
export const km = (x) => `${kmNum(x)}${NB}km`;
export const milhar = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const hodometro = (n) => `${milhar(n)}${NB}km`;
export const mb = (x) => `${x.toFixed(1).replace('.', ',')}${NB}MB`;

export const entregasDe = (x, y) => `${x} de ${y} entregas`;
export const paradasDe = (x, y) => `${x} de ${y} paradas`;
export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export const faltam = (n, coisa, coisas) => (n === 1 ? `Falta 1 ${coisa}` : `Faltam ${n} ${coisas}`);

// a lista por extenso: "PED-88228 e PED-88229", "PED-88208, PED-88209 e PED-88210" (os itens podem ser texto ou elementos)
export function emSequencia(itens) {
  const out = [];
  itens.forEach((x, i) => {
    if (i > 0) out.push(i === itens.length - 1 ? ' e ' : ', ');
    out.push(x);
  });
  return out;
}
