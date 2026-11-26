// M09 · Na parada: as entregas da parada, uma por pedido. A parada é a unidade e o pedido é a escolha (C-141): o botão
// principal conta os pedidos por fazer (Registrar 2 entregas) e abre o registro com eles marcados; a não-entrega é a
// segunda ação e, com mais de um por fazer, abre a parada inteira (M11-09). O mini mapa mostra a cerca de 45 m e o veículo
// na rua da frente (C-109). O chip da janela fica até o último pedido ter desfecho, e o 1 de 2 registrada entra ao lado
// dele. Chegou fora da cerca (C-100) ou da janela: a parada avisa e a torre recebe. Cada entrega registrada diz a origem,
// embaixo do pedido (regra 10); a parada que o embarcado fechou não pede registro (regra 11, M09-04). O Voltar abre o
// acompanhamento com a parada em destaque (M07-10, C-145).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Etiqueta, Aviso } from '../../ds/pecas.jsx';
import Mapa from '../../mapa/Mapa.jsx';
import { Parada, Veiculo, Cerca } from '../../mapa/marcas.jsx';
import { enquadrar, PARADAS_GEO, pontoNoKm, rumoNoKm, KM_DA_CHEGADA } from '../../mapa/geo.js';
import { BarraDaPausaAberta } from '../M07-em-deslocamento/index.jsx';
import { FaixaDaFila } from '../../casca/casca.jsx';
import { useApp } from '../../estado/acoes.js';
import { paradaDe } from '../../dados/mock.js';
import { hora as fmtHora, distancia, faixa, seg, plural } from '../../dados/formatos.js';

// o botão que conta: os pedidos por fazer da parada
export const registrarN = (n) => (n === 1 ? 'Registrar 1 entrega' : `Registrar ${n} entregas`);

export default function M09({ local }) {
  const app = useApp();
  const dia = app.dia;
  const n = local.n ?? dia.paradas.find((p) => p.saida == null)?.n ?? 1;
  const p = dia.paradas.find((x) => x.n === n);
  const mp = paradaDe(n);
  const g = PARADAS_GEO[n];
  const feitas = p.entregas.filter((e) => e.desfecho);
  const pendentes = p.entregas.filter((e) => !e.desfecho);
  const chegada = p.chegada ?? { hora: app.agora(), modo: 'cerca' };
  const depois = Math.round((chegada.hora - seg(mp.janela[1])) / 60);
  const foraDaJanela = depois > 0;
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  const kmV = KM_DA_CHEGADA[n];
  const veic = chegada.modo === 'longe' ? pontoNoKm(kmV - 0.6) : pontoNoKm(kmV);
  const vista = enquadrar([g.pinoXy, veic], 390, 176, { folga: [24, 60, 24, 60], zMax: 1450 });
  const cena = (v) => ({
    tela: (
      <>
        <Cerca vista={v} xy={g.pinoXy} raioM={45} />
        <Parada vista={v} xy={g.pinoXy} n={n} estado="atual" tamanho={30} />
        <Veiculo vista={v} xy={veic} rumo={rumoNoKm(kmV - 0.01)} tamanho={30} />
      </>
    ),
  });
  // fechada pelo embarcado: todas as entregas com o desfecho vindo dele, sem evidência
  const peloEmbarcado = p.entregas.length > 0 && p.entregas.every((e) => e.desfecho && e.origem === 'embarcado');
  const fechouEm = peloEmbarcado ? Math.max(...p.entregas.map((e) => e.hora)) : null;
  // o registro abre com os pedidos por fazer marcados (no Registrar mesmo assim, os que o embarcado fechou)
  const registrar = () => app.tarefa('M10', { n, ...(peloEmbarcado ? { mesmoAssim: true } : {}) });
  const verORegistro = () => app.ir('M07-02', { aberta: n, altura: 430 });
  const origem = (e) => {
    if (!e.desfecho) return null;
    if (e.origem === 'embarcado') return 'embarcado · sem evidência';
    if (e.desfecho === 'entregue') return 'app · com canhoto e assinatura';
    return e.fotos?.length ? 'app · com situação e fachada' : 'app · sem foto';
  };
  // a não-entrega: com mais de um por fazer, a parada inteira, com os pedidos marcados (M11-09); com um, a dele (M11-00)
  const naoEntregue = () => app.tarefa('M11', pendentes.length > 1 ? { n, parada: true } : { n, pedido: pendentes[0]?.pedido });
  // o Voltar abre o acompanhamento com a parada em destaque (M07-10): a de baixo é a casa do app, e um toque na linha
  // volta pra cá
  const voltar = () => app.substituir('M04', 'M07-02', { naParada: n }, 'voltar');

  const tags = [];
  tags.push(chegada.modo === 'longe'
    ? <Etiqueta key="c" tom="wa" ponto>{`Fora da cerca · ${fmtHora(chegada.hora)}`}</Etiqueta>
    : <Etiqueta key="c" tom="ok" ponto>{`Chegou ${fmtHora(chegada.hora)}`}</Etiqueta>);
  tags.push(foraDaJanela
    ? <Etiqueta key="j" tom="da" icone="calendar-x">{`${depois} min depois da janela`}</Etiqueta>
    : <Etiqueta key="j" tom="ne" icone="clock">{`Janela ${faixa(...mp.janela)}`}</Etiqueta>);
  if (feitas.length && pendentes.length) tags.push(<Etiqueta key="r" tom="pr" icone="package-check">{`${feitas.length} de ${p.entregas.length} registrada${feitas.length > 1 ? 's' : ''}`}</Etiqueta>);
  if (peloEmbarcado) tags.push(<Etiqueta key="e" tom="in" ponto>{`Fechada pelo embarcado ${fmtHora(fechouEm)}`}</Etiqueta>);
  return (
    <Tela rotulo={`Na parada ${n}`}>
      <Cabecalho voltar={voltar} titulo={`Parada ${n} de ${dia.paradas.length}`} subtitulo={mp.nome} mais={() => app.folha('M14')} />
      <BarraDaPausaAberta dia={dia} />
      {noAparelho > 0 && <FaixaDaFila n={noAparelho} aoVer={() => app.ir('M17')} />}
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 0, gap: 14, paddingBottom: 200 }}>
          <div style={{ position: 'relative', height: 176, margin: '0 -16px', overflow: 'hidden' }}>
            <Mapa w={390} h={176} inicial={local.refInicial ?? null} vivo={!local.refInicial} vista={vista} cena={cena} rotulo={`A parada ${n}, com a cerca de 45 m e o veículo`} />
          </div>
          <div className="gap4"><div className="t-tit">{mp.nome}</div><div className="t-sec">{`${mp.endereco} · ${mp.bairro}`}</div></div>
          <div className="row" style={{ flexWrap: 'wrap' }}>{tags}</div>
          {chegada.modo === 'longe' && (
            <Aviso tom="wa" icone="map-pin-off">Você registrou a chegada <b>{`a ${distancia(chegada.distancia_m ?? 600).replace(/ /g, ' ')} da parada`}</b>. A torre recebeu como chegada fora da cerca.</Aviso>
          )}
          {foraDaJanela && !feitas.length && (
            <Aviso tom="wa" icone="calendar-x">Você chegou <b>{`${depois} min depois da janela`}</b>{` (até ${mp.janela[1]}). Se o cliente receber, registre normalmente. Se recusar, é `}<span className="nw">não-entrega</span>.</Aviso>
          )}
          <Eyebrow>{plural(p.entregas.length, 'entrega', 'entregas')}</Eyebrow>
          <div className="cd"><div className="ls">
            {p.entregas.map((e, i) => (
              <Linha key={e.pedido} poco={<Poco icone="package" tom={e.desfecho === 'entregue' ? 'ok' : e.desfecho === 'nao_entregue' ? 'da' : undefined} />} titulo={e.pedido} apoio={`Entrega ${i + 1} de ${p.entregas.length}`}
                fim={e.desfecho === 'entregue' ? <Etiqueta tom="ok" ponto>{`Entregue ${fmtHora(e.hora)}`}</Etiqueta> : e.desfecho === 'nao_entregue' ? <Etiqueta tom="da" ponto>{`Não entregue ${fmtHora(e.hora)}`}</Etiqueta> : <Etiqueta tom="ne" ponto>A fazer</Etiqueta>}
                embaixo={origem(e)} />
            ))}
          </div></div>
        </div>
        <BarraDeAcao>
          {peloEmbarcado && <Botao onClick={verORegistro}>Ver o registro</Botao>}
          {peloEmbarcado && <Botao variante="ghost" onClick={registrar}>Registrar mesmo assim</Botao>}
          {pendentes.length > 0 && <Botao icone="package-check" onClick={registrar}>{registrarN(pendentes.length)}</Botao>}
          {pendentes.length > 0 && <Botao variante="ghost" icone="circle-x" onClick={naoEntregue}>Não foi possível entregar</Botao>}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => {
    const p = dia.paradas.find((x) => x.n === l.n);
    if (!p) return 'M09-00';
    if (p.chegada?.modo === 'longe') return 'M09-02';
    if (p.entregas.length && p.entregas.every((e) => e.desfecho && e.origem === 'embarcado')) return 'M09-04';
    if (p.entregas.some((e) => e.desfecho)) return 'M09-01';
    if (p.n === 10) return 'M09-03';
    return 'M09-00';
  },
};
