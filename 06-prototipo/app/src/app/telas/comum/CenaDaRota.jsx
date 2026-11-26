// A cena do mapa da rota nos mini mapas (M09, M07, M09-01, M12) e no acompanhamento (M07-02): o realizado até agora,
// a perna da vez, as paradas no estado delas (a mesma leitura da lista), a UO e o veículo.
import { Linha, Parada, Veiculo, Uo, Cerca, Area } from '../../mapa/marcas.jsx';
import { trecho, pontoNoKm, rumoNoKm, kmNaHora, PARADAS_GEO, UO, A01, LINHAS, PP } from '../../mapa/geo.js';
import { estadoDaParada } from '../../estado/dia.js';
import { alvoDaPerna } from '../../mapa/navegacao.js';

const PREVISTO = PP(LINHAS.previsto);

export function cenaDaRota({ dia, hora, previsto, rota = true, cerca, tamanhoParada = 32, tamanhoVeiculo = 40, aoTocarParada, semGps, kmFixo }) {
  const km = kmFixo ?? kmNaHora(hora);
  const xy = pontoNoKm(km);
  const rumo = rumoNoKm(Math.max(0, km - 0.01));
  const alvo = alvoDaPerna(dia);
  return (v) => ({
    base: (
      <>
        {previsto && <Linha vista={v} pts={PREVISTO} tipo="previsto" />}
        <Linha vista={v} pts={trecho(0, km)} tipo="realizado" />
        {rota && km < alvo.km - 0.005 && <Linha vista={v} pts={trecho(km, alvo.km)} tipo="rota" />}
      </>
    ),
    tela: (
      <>
        <Area vista={v} pts={A01.xy} />
        {cerca && <Cerca vista={v} xy={cerca.xy} raioM={cerca.raio} />}
        <Uo vista={v} xy={UO.xy} tamanho={28} />
        {Object.values(PARADAS_GEO).map((p) => {
          const est = estadoDaParada(dia, p.n);
          return (
            <Parada key={p.n} vista={v} xy={p.pinoXy} n={p.n} estado={est} tamanho={est === 'proxima' || est === 'atual' ? tamanhoParada : 26}
              onClick={aoTocarParada ? () => aoTocarParada(p.n) : undefined} rotulo={aoTocarParada ? `Parada ${p.n}` : undefined} />
          );
        })}
        <Veiculo vista={v} xy={xy} rumo={rumo} tamanho={tamanhoVeiculo} semGps={semGps} />
      </>
    ),
    veiculo: xy,
  });
}
