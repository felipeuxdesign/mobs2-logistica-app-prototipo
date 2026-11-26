// A ponte com o mock: o que a web publica (04-dados/mock/web) e o que só o app mostra (app.json), mais os casos.
// Nada aqui é digitado: toda tela tira o dado daqui, por estas funções.
import app from '@dados/mock/app.json';
import casos from '@dados/mock/casos.json';
import base from '@dados/mock/web/base.json';
import rotas from '@dados/mock/web/rotas.json';
import viagens from '@dados/mock/web/viagens.json';
import programacao from '@dados/mock/web/programacao.json';
import parametros from '@dados/mock/web/parametros.json';
import alertas from '@dados/mock/web/alertas.json';
import areas from '@dados/mock/web/areas.json';
import aovivo from '@dados/mock/web/aovivo.json';

export const MOCK = { app, casos, base, rotas, viagens, programacao, parametros, alertas, areas, aovivo };

export const DIA = base.dia_nominal; // 2026-09-17
export const empresa = base.empresa;

export const pessoaDe = (matricula) => base.pessoas.find((p) => p.matricula === matricula);
export const ativoDe = (codigo) => base.ativos.find((a) => a.codigo === codigo);
export const uoDe = (id) => base.uos.find((u) => u.id === id);

export const rota = rotas.rotas.find((r) => r.codigo === app.rota || r.id === app.rota);
export const viagem = viagens.viagens.find((v) => v.id === `${DIA}/${app.rota}`);

export const paradas = app.paradas;

// o caso coleta-pelo-embarcado (casos.json): o selo da rota publicada, a permanência na cerca que fecha a parada e as
// paradas que o embarcado fechou (a 4 no acompanhamento, M07-07; a 9 na parada, M09-06). O caso é texto: lido aqui, uma vez
export const EMBARCADO = (() => {
  const c = casos.casos.find((x) => x.id === 'coleta-pelo-embarcado');
  const selo = c.dado[0].match(/selo (.+)$/)[1];
  const permanencia = Number(c.descricao[0].match(/(\d+) minutos de permanência/)[1]);
  const [, n4, fechou4] = c.dado[1].match(/parada (\d+), .*às (\d\d:\d\d)$/);
  const [, n9, chegou9, fechou9] = c.dado[2].match(/parada (\d+), .*chegou às (\d\d:\d\d) e fechou pelo embarcado às (\d\d:\d\d)/);
  return { selo, permanencia, paradas: { [n4]: { fechou: fechou4 }, [n9]: { chegou: chegou9, fechou: fechou9 } } };
})();
export const paradaDe = (n) => app.paradas.find((p) => p.n === n);
export const totalEntregas = app.paradas.reduce((s, p) => s + p.entregas, 0);

// os motivos de Parâmetros, como o app vê (C-101, divergencias.md): ativos, do motorista, pelos usos de 30 dias
export function motivos(grupo) {
  return parametros.motivos.itens
    .filter((m) => m.grupo === grupo && m.status === 'ativo' && (m.quem_escolhe === 'motorista' || m.quem_escolhe == null))
    .sort((a, b) => (b.usos_30_dias ?? 0) - (a.usos_30_dias ?? 0));
}

// a linha de Modelos de ativo do veículo (jornada máxima, pausa mínima)
export function linhaDoAtivo(codigo) {
  return parametros.modelos_de_ativo.linhas.find((l) => l.ativos.includes(codigo));
}

// a janela do CD pro modelo do veículo (a tolerância da pausa, C-102)
export function janelaDoCd(uo, modelo) {
  const itens = parametros.janelas_de_atividade.itens.filter((j) => j.uo === uo && j.status === 'ativa');
  return itens.find((j) => j.modelo === modelo) ?? itens.find((j) => j.modelo == null);
}

export const relogio = app.relogio;
export const navegacao = app.navegacao;
export const caso = (id) => casos.casos.find((c) => c.id === id);
export const casoDaReferencia = (ref) => casos.casos.find((c) => c.referencias.includes(ref));
