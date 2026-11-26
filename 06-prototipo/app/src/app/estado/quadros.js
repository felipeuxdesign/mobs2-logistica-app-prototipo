// O índice do desenho (02-telas/quadros.json): cada quadro com a tela e a linha dele. A tela de uma referência e o
// quadro em que uma tela começa saem daqui, nunca do nome: a M08-06 é da tela M08-05 (o Alerta de área), que começa no
// quadro M08-05; a tela M08 (a Navegação no mapa) começa no M08-00. As linhas, o nome de cada uma e as telas dela vêm do
// índice das linhas (02-telas/de-para.json, linhas), o mesmo do 02-telas/README.md.
import quadros from '../../../../../02-telas/quadros.json';
import dePara from '../../../../../02-telas/de-para.json';

const PELA_REF = new Map(quadros.map((q) => [q.ref, q]));
const INICIO = new Map(quadros.filter((q) => q.kind === 'tela').map((q) => [q.tela, q.ref]));

export const QUADROS = quadros;
export const quadro = (ref) => PELA_REF.get(ref) ?? null;
export const telaDaRef = (ref) => PELA_REF.get(ref)?.tela ?? null;
export const linhaDaRef = (ref) => PELA_REF.get(ref)?.linha ?? null;
// o número do quadro na linha (o 07 da M08-07): é como o arquivo dele começa
export const numeroDoQuadro = (ref) => PELA_REF.get(ref)?.file.slice(0, 2) ?? null;
// o quadro em que a tela começa: o dela que é tela (não momento nem estado)
export const quadroDaTela = (tela) => INICIO.get(tela) ?? null;

// as 17 linhas: o nome e as telas de cada uma, na ordem da numeração
export const LINHAS = Object.fromEntries(Object.entries(dePara.linhas).map(([codigo, l]) => [codigo, { codigo, nome: l.nome, telas: l.telas.map((t) => t.codigo) }]));
const LINHA_DA_TELA = new Map(Object.values(LINHAS).flatMap((l) => l.telas.map((t) => [t, l.codigo])));
export const linhaDaTela = (tela) => LINHA_DA_TELA.get(tela) ?? null;
// o nome curto da tela, como o índice chama (Telefone, Código, Senha)
const NOME_DA_TELA = new Map(Object.values(dePara.linhas).flatMap((l) => l.telas.map((t) => [t.codigo, t.tela])));
export const nomeDaTela = (tela) => NOME_DA_TELA.get(tela) ?? null;
