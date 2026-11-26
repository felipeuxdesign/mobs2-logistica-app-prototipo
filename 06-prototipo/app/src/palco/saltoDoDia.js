// O salto do dia dito (palco.md, PA-35): quando o protótipo pula o relógio sozinho, o palco avisa no alto da coluna
// (no celular, no alto da tela), por 8 s ou até um clique. O app não sabe do palco (PA-01): o palco olha o mundo (a
// hora e a rede) e o dia que o app conta (onMudou), e o texto sai do dado: a hora e o que aconteceu no pulo.
// Os pulos que o protótipo faz: as paradas que se registram sozinhas com o mock (PA-21), a rede que volta às 12:20 na
// fila (PA-24), a refeição do dia que fecha às 11:20 (registros.js) e a espera do mock que a perna pula (PA-25). Um
// pulo é a hora andar 10 min ou mais de uma vez; a hora do fato de um registro (poucos minutos, PA-02) não conta.
import { useEffect, useRef, useState } from 'react';
import { useMundo } from '../mundo/mundo.js';
import { hora as fmtHora } from '../app/dados/formatos.js';
import { fimDaEsperaAdiante } from '../app/mapa/geo.js';
import { ms } from '../app/ds/movimento.js';

const PULO = 600;

// as paradas fechadas pelo mock: todas as entregas com desfecho e nenhuma registrada pelo app nem pelo embarcado
const fechadasPeloMock = (dia) => new Set((dia?.paradas ?? [])
  .filter((p) => p.entregas.length && p.entregas.every((e) => e.desfecho && !e.origem))
  .map((p) => p.n));
const pausasFechadas = (dia) => (dia?.pausas ?? []).filter((p) => p.fim != null);

// "3 a 8", "10", "3 a 8 e a 10": as paradas em faixas
function emFaixas(ns) {
  const f = [];
  for (const n of [...ns].sort((a, b) => a - b)) {
    const u = f[f.length - 1];
    if (u && n === u[1] + 1) u[1] = n;
    else f.push([n, n]);
  }
  const txt = f.map(([a, b]) => (a === b ? `${a}` : b === a + 1 ? `${a} e ${b}` : `${a} a ${b}`));
  return txt.length === 1 ? txt[0] : `${txt.slice(0, -1).join(', ')} e a ${txt[txt.length - 1]}`;
}

export function textoDoSalto({ hora, antes, novas, redeVoltou, pausa }) {
  const ate = `O dia andou até ${fmtHora(hora)}.`;
  if (novas.length) {
    return novas.length === 1
      ? `${ate} A parada ${novas[0]} foi registrada com o mock.`
      : `${ate} As paradas ${emFaixas(novas)} foram registradas com o mock.`;
  }
  if (redeVoltou) return `${ate} A rede voltou, como no mock.`;
  if (pausa) return `${ate} A ${pausa.tipo.toLowerCase()} durou ${Math.round((pausa.fim - pausa.inicio) / 60)} min, como no mock.`;
  if (Math.abs(fimDaEsperaAdiante(antes) - hora) < 1) return `${ate} O veículo do mock ficou parado das ${fmtHora(antes)} às ${fmtHora(hora)}.`;
  return ate;
}

// o aviso do pulo: a montagem nova (o endereço, o painel, o Voltar ao fluxo) é o ponto de partida, sem
// aviso. O dia e a hora chegam ao palco em ordem qualquer (as paradas puladas antes, o relógio no tique seguinte; ou o
// contrário): o texto do pulo se refaz com o dia que chegar, até a hora andar de novo
export function useSaltoDoDia(dia, chave) {
  const m = useMundo();
  const [aviso, setAviso] = useState(null);
  const base = useRef(null);
  const relogio = useRef(null);
  useEffect(() => () => clearTimeout(relogio.current), []);
  useEffect(() => {
    let b = base.current;
    if (!b || b.chave !== chave) {
      base.current = { chave, hora: m.hora, semRede: !m.rede, vistas: fechadasPeloMock(dia), pausas: pausasFechadas(dia).length, salto: null };
      clearTimeout(relogio.current);
      setAviso(null);
      return;
    }
    const fechar = () => {
      if (!b.salto) return;
      b.vistas = new Set([...b.vistas, ...b.salto.novas]);
      b.pausas = pausasFechadas(dia).length;
      b.semRede = !m.rede;
      b.salto = null;
    };
    if (m.hora - b.hora >= PULO) {
      fechar();
      b.salto = { hora: m.hora, antes: b.hora, semRede: b.semRede, pausas: b.pausas, novas: [], fechado: false };
      clearTimeout(relogio.current);
      relogio.current = setTimeout(() => { if (base.current?.salto) base.current.salto.fechado = true; setAviso(null); }, ms('--dur-marker') * 8);
    } else if (b.salto && m.hora !== b.salto.hora) {
      fechar();
    }
    b.hora = m.hora;
    if (!m.rede) b.semRede = true;
    const s = b.salto;
    if (!s || s.fechado) return;
    s.novas = [...fechadasPeloMock(dia)].filter((n) => !b.vistas.has(n));
    const ps = pausasFechadas(dia);
    const pausa = ps.length > s.pausas && Math.abs(ps[ps.length - 1].fim - m.hora) < 1 ? ps[ps.length - 1] : null;
    const texto = textoDoSalto({ hora: m.hora, antes: s.antes, novas: s.novas, redeVoltou: s.semRede && m.rede, pausa });
    setAviso((a) => (a && a.id === s.hora && a.texto === texto ? a : { texto, id: s.hora }));
  }, [m.hora, m.rede, dia, chave]);
  const fechar = () => {
    clearTimeout(relogio.current);
    if (base.current?.salto) base.current.salto.fechado = true;
    setAviso(null);
  };
  return { aviso, fechar };
}
