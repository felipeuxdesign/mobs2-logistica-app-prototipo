// M08 · Navegação no mapa: a perna até a próxima parada (ou a volta à UO). A chegada é pela cerca (C-120): o cartão
// de chegada abre a parada; na 1ª, abre o início das entregas (M09). Andando, a A-01 é faixa (D-15); o detalhe abre no toque.
// O fora da janela é a mesma faixa, sem detalhe (C-136); sem rede, o cartão âmbar no lugar dela (C-90). Fora do caminho,
// o Recalculando (C-138); na via sem limite conhecido, o velocímetro sem a placa (M08-12).
import { useEffect } from 'react';
import Navegacao from '../comum/Navegacao.jsx';
import Icone from '../../ds/Icone.jsx';
import { useApp, chegouNaParada } from '../../estado/acoes.js';
import { useMundo, mundo } from '../../../mundo/mundo.js';
import { proximaParada } from '../../estado/dia.js';
import { hora as fmtHora, seg, km, minutos } from '../../dados/formatos.js';
import { MOCK, rota as ROTA, janelaDoCd, ativoDe } from '../../dados/mock.js';

export default function M08({ local, setLocal, ativa }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const p = proximaParada(dia);
  const naUo = !p;
  const chegada = naUo ? null : p.chegada;
  // a perna até a 1ª parada é a do km ocioso: o chip, andando; na chegada, a linha do km ocioso fechado no cartão (M08-15)
  const ida = p && p.n === 1;

  // na cerca da UO, a chegada (M12). Na cerca de uma parada, a chegada é o cartão daqui, com o Abrir a parada; na 1ª, o
  // mesmo cartão, sem confirmação: o início das entregas já é a hora da cerca (C-99)
  useEffect(() => {
    if (!ativa || app.estatico) return;
    if (naUo && dia.chegadaUo) app.substituir('M04', 'M12', {});
  }, [ativa, naUo, dia.chegadaUo]);
  const minOcioso = chegada && ida ? Math.round((chegada.hora - (dia.saida?.hora ?? chegada.hora)) / 60) : null;

  const area = dia.area && dia.area.alerta && !dia.area.saida ? dia.area : null;
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  let faixa = null;
  if (area) faixa = { icone: 'ban', titulo: `Área proibida · ${MOCK.app.area.nome}`, texto: `Desde ${fmtHora(area.entrada)} · a torre recebeu às ${fmtHora(area.alerta)}`, aoTocar: () => app.ir('M08-05') };
  else if (local.foraDaJanela) {
    // a janela da rota fecha no fim previsto, mais a tolerância do CD pro modelo (parametros.json)
    const tolerancia = janelaDoCd(ROTA.uo, ativoDe(dia.veiculo).modelo)?.tolerancia_s ?? 0;
    faixa = { icone: 'clock-alert', titulo: 'Fora da janela da rota', texto: `Desde ${fmtHora(seg(ROTA.fim) + tolerancia)} · a torre recebeu junto` };
  } else if (!m.rede) {
    faixa = noAparelho
      ? { ambar: true, icone: 'cloud-off', titulo: `Sem rede · ${noAparelho} ${noAparelho === 1 ? 'registro' : 'registros'} no aparelho`, texto: noAparelho === 1 ? 'Sobe quando a rede voltar' : 'Sobem quando a rede voltar', aoTocar: () => app.ir('M17') }
      : { ambar: true, icone: 'cloud-off', titulo: 'Sem rede', texto: 'O registro fica no aparelho e sobe quando a rede voltar' };
  }
  const chip = ida && !chegada ? (
    <div className="chip-m gl" style={{ left: 8, top: 188, color: 'var(--foreground)' }}>
      <Icone nome="gauge" tamanho={18} cor="var(--primary)" />
      Km ocioso · até a 1ª parada
    </div>
  ) : null;
  return (
    <Navegacao
      dia={dia}
      refInicial={local.refInicial}
      chegada={chegada ?? null}
      ocioso={minOcioso != null ? { km: km(MOCK.app.km.ocioso_ida).replace(/ /g, ' '), min: minutos(minOcioso).replace(/ /g, ' ') } : null}
      semGps={!m.gps}
      recalculando={!!local.recalculando}
      chip={chip}
      faixa={faixa}
      topoControles={faixa ? 262 : chip ? 236 : 188}
      aoSair={() => app.voltar()}
      aoParadas={() => app.ir('M07-02')}
      aoMais={() => app.folha('M14')}
      aoAbrirParada={() => app.substituir('M04', 'M09', { n: p.n })}
      aoCheguei={() => {
        const h = app.agora();
        app.mudarDia((d) => chegouNaParada(d, p.n, { hora: h, modo: 'manual' }));
        app.substituir('M04', 'M09', { n: p.n });
      }}
    />
  );
}

export const meta = {
  sobreMapa: () => true,
  refDe: (l, dia) => {
    const p = proximaParada(dia);
    // sem GPS e sem rede são estados do mundo (PA-05): valem antes da referência de partida
    if (!p?.chegada && !dia.chegadaUo && !mundo.estado.gps) return 'M08-08';
    if (!p?.chegada && !dia.chegadaUo && !mundo.estado.rede) return 'M08-09';
    if (p?.chegada) return p.n === 1 ? 'M08-15' : 'M08-03';
    if (l.foraDaJanela) return 'M08-10';
    if (l.recalculando) return 'M08-11';
    if (l.refInicial?.ref) return l.refInicial.ref;
    if (!p) return 'M08-04';
    if (p.n === 1) return 'M08-01';
    if (dia.area && dia.area.alerta && !dia.area.saida) return 'M08-07';
    return 'M08-00';
  },
};
