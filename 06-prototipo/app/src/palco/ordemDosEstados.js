// A coluna do palco (palco.md), como a do palco do Configurador, que é a referência (revisão de 23/11/2026, pedida pelo
// diretor): os quadros da linha em que o app está, na ordem que faz sentido pra quem apresenta, sem número na frente.
// - Até seis linhas, a lista corrida; com mais, grupos pelo que o motorista está fazendo, com o nome do grupo em cima.
// - Dentro do grupo, a história: o caminho, na ordem do dia, com as esperas onde elas acontecem, e depois os desvios.
// - O que nasce de outro quadro vem logo depois dele, recuado embaixo dele (R): a família.
// O nome de cada quadro é o `desc` do índice (02-telas/quadros.json), sem a hora na frente. Os quadros que o protótipo
// não monta ficam de fora (estado/foraDoPrototipo.js). Até 23/11/2026, a coluna seguia a ordem dos números, com o
// número na frente: a história embaralhava os números, e sem eles ela lê como o dia.
import { QUADROS } from '../app/estado/quadros.js';
import { FORA_DO_PROTOTIPO } from '../app/estado/foraDoPrototipo.js';

const MONTADOS = QUADROS.filter((q) => !FORA_DO_PROTOTIPO.includes(q.ref));
const R = (n) => ({ n, recuo: true });

// cada linha: os grupos, [nome, quadros], na ordem da coluna; sem nome, a lista corrida
const ORDEM = {
  M01: [[null, [0, 1, 2, 3, 4, 5]]],
  M02: [['O telefone', [0, 1, 9]], ['O código', [2, 3, 4, 5, 10, R(11)]], ['A senha nova', [6, 7, 8, 12]]],
  M03: [[null, [0, 1, 2, 3, 4, 5]]],
  M04: [
    ['A rota do dia', [8, 0, 1, 2]],
    ['A escala', [7, 10, 11, R(12), 20, 14, 15, 9]],
    ['Os avisos', [17, 16, 6]],
    ['O Perfil', [3, 4, 5, 18, 19]],
  ],
  M05: [['A rota', [0, 1]], ['O veículo', [2, 3, 4, 8, R(9), 10]], ['A equipe', [5, 6, 7]]],
  M06: [[null, [0, 1, 2, 3, 4]]],
  // a refeição vem antes, às 10:41; o rumo à 9 é depois da pausa, às 11:21
  M07: [['Em deslocamento', [8, R(9), 0, 1, 6]], ['Acompanhamento', [2, 3, 4, 5, 10, 7]]],
  // a perna da 1ª parada, a da 9 e a volta, e depois os desvios; o alerta de área é o que o motorista vive na A-01
  M08: [['Navegação no mapa', [1, 15, 0, 2, 3, 4, 12, 11, 10, 8, 9]], ['Alerta de área', [7, 5, 6]]],
  M09: [[null, [0, 1, 2, 3, 4]]],
  // a câmera do segundo canhoto vem logo depois da foto pra conferir, sem recuo: é o caminho, não um desvio (C-158)
  M10: [['O comprovante', [0, 1, 2, 13, 3, 4, 5, 6, 7, R(8)]], ['O registro', [9]], ['Parcial, nenhuma e sem rede', [10, 11, 12]]],
  // a câmera de cada foto com a foto pra conferir logo depois dela, sem recuo: é o caminho (C-201)
  M11: [['Um pedido', [0, 1, 2, 3, 12, 4, 13, 5, 6, 7, 8]], ['A parada inteira', [9, 10, 11]]],
  M12: [['A volta', [0, 1, 4, 5, 6]], ['A chegada na UO', [2, 3, 7]]],
  M13: [['Encerrar a rota', [0, 1, 5]], ['O resumo', [2, 3, 4, 6]]],
  M14: [['O menu', [0]], ['A ocorrência', [1, 2, 3, 10, 4, 5, 9]], ['O retorno à UO', [6, 7, 8]]],
  M15: [['Trocar o veículo', [0, 1, 2]], ['Trocar o auxiliar', [3, 4, 8]], ['Trocar o motorista', [5, 6, 7, 9]]],
  M16: [[null, [0, 1, 2, 3, 4, 5]]],
  M17: [[null, [0, 1, 2, 3]]],
};

// os quatro nomes compridos ganham rótulo curto, só no palco
const ROTULO_CURTO = {
  'M01-01': 'teclado na senha',
  'M01-06': 'antes de abrir: o ícone na tela de início',
  'M08-13': 'alerta de área com o app fechado',
  'M08-14': 'fora da janela com o app fechado',
};
// o nome do estado na coluna: o rótulo curto, ou o do índice sem a hora na frente ("06:32, a R-014 não iniciada"): a
// ordem já diz a parte do dia, e a hora fica no aparelho
export const rotuloDoEstado = (q) => ROTULO_CURTO[q.ref] ?? q.desc.replace(/^\d{2}:\d{2}, /, '');

const doNumero = (linha, n) => MONTADOS.find((q) => q.ref === `${linha}-${String(n).padStart(2, '0')}`) ?? null;

// os grupos de uma linha: { tela (a chave), nome (ou null), quadros: [{ q, recuo }] }
export function secoesDaLinha(linha) {
  return (ORDEM[linha] ?? []).map(([nome, itens]) => ({
    tela: `${linha}:${nome ?? 'todos'}`,
    nome,
    quadros: itens.map((i) => (typeof i === 'number' ? { q: doNumero(linha, i), recuo: false } : { q: doNumero(linha, i.n), recuo: true })).filter((x) => x.q),
  })).filter((s) => s.quadros.length);
}

// a conferência da ordem: cada quadro montado aparece uma vez, na linha dele; até seis, sem grupo; com mais, todos em
// grupo. Errou, o palco nem abre (o build e os testes pegam)
for (const [linha, grupos] of Object.entries(ORDEM)) {
  const nums = grupos.flatMap(([, itens]) => itens.map((i) => (typeof i === 'number' ? i : i.n)));
  const esperados = MONTADOS.filter((q) => q.linha === linha).map((q) => Number(q.ref.slice(4))).sort((a, b) => a - b);
  const vistos = [...nums].sort((a, b) => a - b);
  if (JSON.stringify(vistos) !== JSON.stringify(esperados)) throw new Error(`a ordem da ${linha} não bate com os quadros: ${vistos} · ${esperados}`);
  const corrida = grupos.length === 1 && grupos[0][0] === null;
  if (corrida !== esperados.length <= 6) throw new Error(`a ${linha} tem ${esperados.length} quadros: ${corrida ? 'precisa de grupos' : 'fica sem grupo'}`);
}
for (const linha of new Set(MONTADOS.map((q) => q.linha))) if (!ORDEM[linha]) throw new Error(`a ${linha} não tem ordem na coluna`);
