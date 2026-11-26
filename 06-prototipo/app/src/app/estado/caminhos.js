// O caminho do protótipo (PA-04): um fluxo só, o dia da R-014, que abre sempre. O painel lista só as linhas dele, na ordem
// da numeração (PA-24, palco.md).
// As sementes dos antigos cenários seguem aqui pro ?caminho= e pros roteiros de teste.
import { montarReferencia } from './referencias.js';
import { quadroDaTela, LINHAS } from './quadros.js';
import { SENHA } from '../telas/M01-login/referencias.js';

// as 12 linhas do caminho, como o painel lista (a Pausa no fim: a lista segue o código, A09)
// o caminho do painel, na ordem em que o dia acontece, não na do número (PA-40): a pausa vem no meio das entregas, antes da
// volta
export const LINHAS_DO_CAMINHO = ['M01', 'M04', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11', 'M16', 'M12', 'M13'];
// as outras cinco, que o painel lista embaixo, em "Fora do caminho" (revisão de 22/11/2026: o painel lista todas, como o do
// Configurador): o primeiro acesso, a recuperação, o Mais ações, as trocas e a fila
export const LINHAS_FORA_DO_CAMINHO = Object.keys(LINHAS).filter((l) => !LINHAS_DO_CAMINHO.includes(l));
// o caminho feliz passa por três paradas, a 1, a 2 e a 9 (PA-21): a não-entrega (M11) e o alerta de área (M08-05) ficam fora
export const CAMINHO_FELIZ = ['M01', 'M04', 'M05', 'M05-02', 'M05-05', 'M06', 'M08', 'M09', 'M10', 'M07', 'M16', 'M16-01', 'M12', 'M12-02', 'M13', 'M13-02', 'M04-03'];
export const CENARIOS = [
  { id: 'primeiro-acesso', nome: 'Primeiro acesso', telas: ['M01', 'M02', 'M02-02', 'M02-06'] },
  { id: 'esqueci-a-senha', nome: 'Esqueci a senha', telas: ['M01', 'M03', 'M03-01', 'M03-02'] },
  { id: 'retorno-no-meio-do-dia', nome: 'Retorno no meio do dia', telas: ['M14', 'M14-06'] },
];
export const CONSULTAS = ['M07-02', 'M17', 'M14', 'M14-01', 'M15', 'M15-03', 'M15-05'];

// a referência em que o caminho passa por cada tela (tocar numa tela no painel leva o app pra ela, nesse ponto)
const PONTO_NO_CAMINHO = {
  M01: 'M01-00', M08: 'M08-01', M09: 'M09-00', M07: 'M07-00', M11: 'M11-00', 'M08-05': 'M08-05',
};
export const pontoNoCaminho = (tela) => PONTO_NO_CAMINHO[tela] ?? quadroDaTela(tela);
// tocar numa linha no painel: o ponto em que o caminho passa pela primeira tela dela (a M08 na navegação ociosa até a
// 1ª parada; a M12 no rumo ao CD, como era a tela dela)
export const pontoDaLinha = (linha) => pontoNoCaminho(LINHAS[linha].telas[0]);

// a semente de cada cenário: a primeira tela do grupo dele
export function sementeDoCenario(id, tela) {
  if (id === 'primeiro-acesso') {
    if (!tela || tela === 'M01') {
      // a semente: o login com a senha provisória do gestor (PA-15)
      const m = montarReferencia('M01-00', undefined, 'primeiro-acesso');
      m.estado.pilha[0].local = { senha: 'provisoria' };
      return m;
    }
    return montarReferencia(quadroDaTela(tela), undefined, 'primeiro-acesso');
  }
  if (id === 'esqueci-a-senha') {
    if (!tela || tela === 'M01') return comSenha(montarReferencia('M01-00', undefined, 'esqueci-a-senha'));
    return montarReferencia(quadroDaTela(tela), undefined, 'esqueci-a-senha');
  }
  if (id === 'retorno-no-meio-do-dia') {
    // começa às 09:40, depois da parada 6, no Mais ações (PA-04)
    const base = montarReferencia('M14-06', undefined, 'retorno-no-meio-do-dia');
    if (tela !== 'M14-06') {
      const p = base.estado.pilha;
      base.estado.pilha = p.slice(0, -1).concat([{ ...p[p.length - 1], tela: 'M14', local: {}, modo: 'folha' }]);
    }
    return base;
  }
  return null;
}

// o caminho feliz abre direto no login, com a senha já preenchida: um toque no Entrar e o dia começa (PA-20).
export function sementeDoCaminhoFeliz() {
  return comSenha(montarReferencia('M01-00'));
}
// o login do fluxo com a senha preenchida; a M01-00 sem ela é só a foto do quadro, parada no palco
export function comSenha(m) {
  m.estado.pilha[0].local = { ...m.estado.pilha[0].local, senha: SENHA };
  return m;
}
