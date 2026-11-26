// As peças da execução (A07): só o dia de rota tem. Cada uma é construída aqui uma vez e as telas usam.
// A vitrine mostra cada uma com o dado do dia (PECAS_DA_EXECUCAO).
import { useLayoutEffect, useRef } from 'react';
import Icone from './Icone.jsx';
import { Botao, Etiqueta, Aviso, Ativo, Barra, Nw } from './pecas.jsx';
import { MOCK, rota as ROTA, EMBARCADO } from '../dados/mock.js';
import { km, faixa, pessoa, entregasDe, paradasDe, distancia, duracao, tempoDaBarra, distanciaDaBarra } from '../dados/formatos.js';
import { contagem, diaNaHora } from '../estado/dia.js';

const STATUS = {
  nao_iniciada: ['ne', 'Não iniciada'],
  em_andamento: ['in', 'Em andamento'],
  concluida: ['ok', 'Concluída'],
  cancelada: ['ne', 'Cancelada'], // a etiqueta neutra da web (C-137)
};

const Dado = ({ rotulo, valor }) => (
  <div className="gap4" style={{ gap: 2 }}>
    <span className="t-sec">{rotulo}</span>
    <b className="num" style={{ font: '600 16px/22px Inter, system-ui, sans-serif' }}>{valor}</b>
  </div>
);

// o progresso por entregas: a entregue em verde, a não entregue em vermelho no fim da barra
// prog: o de outra rota da agenda (app.json, agendas: entregas feitas, entregas, paradas feitas, paradas)
export function ProgressoDasEntregas({ dia, forcarZero, prog }) {
  const c = prog ? { feitas: prog[0], total: prog[1], nao: 0, comDesfecho: prog[2], paradas: prog[3] } : contagem(dia);
  const f = forcarZero ? 0 : c.feitas, n = forcarZero ? 0 : c.nao, p = forcarZero ? 0 : c.comDesfecho;
  return (
    <div className="pg">
      <div className="top">
        <b>{entregasDe(f, c.total)}</b>
        <span>{paradasDe(p, c.paradas)}</span>
      </div>
      <div className="bar" role="progressbar" aria-valuenow={f} aria-valuemax={c.total} aria-label={`${entregasDe(f, c.total)}, ${n} não entregue`}>
        <i className="ok" style={{ width: `${((f / c.total) * 100).toFixed(2)}%` }} />
        <i className="da" style={{ width: `${((n / c.total) * 100).toFixed(2)}%` }} />
      </div>
    </div>
  );
}

// a linha de quem publicou a escala, com o calendário
export function Publicada() {
  const publicada = MOCK.app.publicada;
  return (
    <div className="row t-sec" style={{ gap: 8, fontSize: 14 }}>
      <Icone nome="calendar-check" tamanho={18} />
      <span>{`Publicada por ${publicada.por}, ${publicada.em} às ${publicada.hora}`}</span>
    </div>
  );
}

// a reprogramada: no rodapé do cartão, quem mudou a rota e quando, no lugar do Publicada por (A07, C-137)
export function Reprogramada({ por, hora }) {
  return (
    <div className="row t-sec" style={{ gap: 8, fontSize: 14 }}>
      <Icone nome="calendar-clock" tamanho={18} />
      <span>{`Reprogramada por ${por} às ${hora}`}</span>
    </div>
  );
}

// a ação da rota, que mora na barra de baixo da agenda (C-134): muda com a etapa; com várias rotas, diz qual
export function acaoDaRota(status, { assumida, codigo } = {}) {
  const da = codigo ? ` da ${codigo}` : '';
  if (assumida) return { variante: 'dis', texto: 'Rota com outro motorista' };
  if (status === 'cancelada') return { variante: 'dis', texto: 'Rota cancelada' };
  if (status === 'nao_iniciada') return { texto: `Iniciar a pré-rota${da}`, iconeDepois: 'arrow-right' };
  if (status === 'em_andamento') return { texto: `Continuar a rota${da}`, iconeDepois: 'arrow-right' };
  return { variante: 'sec', texto: `Ver o resumo${da}`, iconeDepois: 'arrow-right' };
}

// o cartão da rota: a casa do app (M04). Só o dado: a ação fica na barra de baixo (C-134). A rota do caminho é a
// R-014, com o dado do dia; numa agenda com várias rotas (app.json, agendas), a próxima vem inteira com o dado dela
// veiculo e auxiliares: os de outra escala (a reprogramada, a cancelada); aviso: o que a torre mudou (C-137);
// rodape: no lugar do Publicada por, quem reprogramou e quando (A07)
export function CartaoDaRota({ dia, assumidaPor, rota, comPublicada = true, veiculo = dia.veiculo, auxiliares = dia.auxiliares, aviso, rodape }) {
  const status = assumidaPor ? 'em_andamento' : rota ? rota.st : dia.status;
  // a rota publicada com coleta pelo embarcado (M04, regra 11): a faixa no cartão e o selo junto de quem publicou
  const embarcado = !rota && dia.coleta === 'embarcado';
  const [tom, nome] = STATUS[status];
  const r = rota ?? { code: ROTA.codigo, nome: ROTA.nome, janela: faixa(ROTA.inicio, ROTA.fim), km: km(ROTA.km_previsto), paradas: ROTA.qtd_locais, entregas: contagem(dia).total };
  return (
    <div className="cd pd" style={{ padding: 16 }}>
      <div className="gap16">
        <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
          <span className="pc "><Icone nome="route" tamanho={22} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="t-tsm"><Nw>{r.code}</Nw></div>
            <div className="t-sec">{r.nome}</div>
          </div>
          <Etiqueta tom={tom} ponto>{nome}</Etiqueta>
        </div>
        {assumidaPor && (
          <div className="nt wa" role="status">
            <Icone nome="lock" tamanho={20} />
            <div><b>A <Nw>{r.code}</Nw> já está com <Nw>{pessoa(assumidaPor.m)}</Nw></b>, desde {assumidaPor.desde}. Pra você assumir, ele faz a troca de motorista no app dele.</div>
          </div>
        )}
        {aviso}
        {embarcado && (
          <Aviso tom="in" icone="radio"><b>Coleta pelo embarcado.</b>{` A parada fecha sozinha pela cerca do ponto, com ${EMBARCADO.permanencia} min de permanência. O app segue valendo pra canhoto e foto.`}</Aviso>
        )}
        {status !== 'nao_iniciada' && status !== 'cancelada' && <ProgressoDasEntregas dia={dia} forcarZero={!!assumidaPor} prog={rota?.prog} />}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 16px' }}>
          <Dado rotulo="Janela" valor={r.janela} />
          <Dado rotulo="Km previsto" valor={r.km} />
          <Dado rotulo="Paradas" valor={r.paradas} />
          <Dado rotulo="Entregas" valor={r.entregas} />
        </div>
        <div className="kv">
          <div><span>Veículo</span><span><Ativo codigo={veiculo} /></span></div>
          <div><span>{auxiliares.length > 1 ? 'Auxiliares' : 'Auxiliar'}</span><span>{auxiliares.length ? auxiliares.map((m, i) => <span key={m}>{i > 0 && <br />}<Nw>{pessoa(m)}</Nw></span>) : 'Sem auxiliar'}</span></div>
        </div>
        {embarcado && !rodape ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
            {comPublicada && <Publicada />}
            <Etiqueta tom="ne">{EMBARCADO.selo}</Etiqueta>
          </div>
        ) : (rodape ?? (comPublicada && <Publicada />))}
      </div>
    </div>
  );
}

// a rota curta da agenda com várias (M04-10 a M04-12): a concluída leva ao resumo; a de depois diz quando libera
export function CartaoDaRotaCurta({ rota, anterior, aoAbrir }) {
  const [tom, nome] = STATUS[rota.st];
  const feita = rota.st === 'concluida';
  return (
    <div className="cd pd" style={{ padding: 16 }} {...(feita ? { role: 'button', tabIndex: 0, 'aria-label': `Ver o resumo da ${rota.code}`, onClick: aoAbrir } : {})}>
      <div className="gap16" style={{ gap: 12 }}>
        <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
          <span className="pc "><Icone nome="route" tamanho={22} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="t-tsm"><Nw>{rota.code}</Nw></div>
            <div className="t-sec">{rota.nome}</div>
          </div>
          <Etiqueta tom={tom} ponto>{nome}</Etiqueta>
        </div>
        {feita ? (
          <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
            <span className="t-sec num">{`${rota.entregas} de ${rota.entregas} entregas · encerrada às ${rota.fim}`}</span>
            <span className="mu" style={{ display: 'inline-flex' }}><Icone nome="chevron-right" tamanho={22} /></span>
          </div>
        ) : (
          <div className="gap4" style={{ gap: 6 }}>
            <span className="t-sec num">{`${rota.janela} · ${rota.paradas} paradas · ${rota.entregas} entregas`}</span>
            <div className="row t-sec" style={{ gap: 8, fontSize: 14 }}>
              <Icone nome="lock" tamanho={18} traco={2.2} />
              <span>Libera quando a <Nw>{anterior}</Nw> encerrar</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// o número da parada no poço redondo (a próxima com o anel e o halo; a atual cheia)
export function NumeroDaParada({ n, atual, tamanho = 40 }) {
  return (
    <span style={{ width: tamanho, height: tamanho, flex: `0 0 ${tamanho}px`, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: '700 14px/18px Inter, system-ui, sans-serif', fontVariantNumeric: 'tabular-nums',
      ...(atual ? { background: 'var(--primary-fill)', color: 'var(--primary-foreground)' } : { background: 'var(--surface)', color: 'var(--primary)', boxShadow: 'inset 0 0 0 2.5px var(--primary), 0 0 0 4px var(--primary-soft)' }) }}>{n}</span>
  );
}

// os três números do cartão da próxima parada e da volta à UO (C-206, regra 2 da M07): a chegada, os minutos e a distância
// lado a lado, cada um com o nome embaixo, como na barra da navegação (C-204). Na pausa, a chegada é a prevista e os
// minutos saem (M16-02): faltam vem vazio. O leitor de tela ouve a chegada primeiro, numa frase só; os blocos são só
// pra quem vê
export function NumerosDoCartao({ rotulo = 'chegada', chega, faltam, restante }) {
  const tempo = faltam != null ? tempoDaBarra(faltam) : null;
  const [dist, unidade] = distanciaDaBarra(restante);
  const frase = tempo
    ? `Chegada às ${chega}, em ${duracao(faltam)}, a ${distancia(restante)}`
    : `Chegada ${rotulo === 'prevista' ? 'prevista ' : ''}às ${chega}, a ${distancia(restante)}`;
  return (
    <div className="nm3">
      <span className="so-leitor">{frase}</span>
      <div aria-hidden="true"><b>{chega}</b><span>{rotulo}</span></div>
      {tempo && <div aria-hidden="true"><b>{tempo[0]}</b><span>{tempo[1]}</span></div>}
      <div aria-hidden="true"><b>{dist}</b><span>{unidade}</span></div>
    </div>
  );
}

// a próxima parada (A07): no pé do deslocamento, na altura do conteúdo, fixa e sem alça: a chegada, os minutos e a
// distância em números (C-206), e o atraso e a janela em etiqueta; o Cheguei e o Navegar são o pé dela, a 34 do pé, como
// em toda barra (o cartão flutua a 8, com 26 de respiro, C-152). No canto de cima, o botão Paradas, o mesmo da navegação,
// abre a lista de paradas no meio (M07-02, C-157). A previsão é só de direção: os minutos contam o veículo andando, e a
// refeição prevista antes da chegada entra na etiqueta dela (M07-08, C-146); parado perto da hora, a faixa da refeição,
// com o Iniciar pausa, no lugar da etiqueta (M07-09, C-147). aoMedir conta a altura pra o mapa ganhar o resto (notas de
// construção, A folha sobre o mapa)
export function CartaoDaProximaParada({ rotuloDaChegada = 'chegada', n, total, nome, endereco, restante, faltam, chega, atraso, passaDaJanela, entregas, janelaAte, refeicao, faixaDaRefeicao, aoCheguei, aoNavegar, aoParadas, aoIniciarPausa, estilo, aoMedir }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (aoMedir && ref.current) aoMedir(ref.current.offsetHeight);
  });
  // o cartão muda de altura sem o React desenhar de novo quando a fonte chega e o nome, com 226, quebra em duas linhas
  // (C-157): a medida acompanha o tamanho, senão o mapa fica com a altura do cartão de uma linha
  useLayoutEffect(() => {
    const el = ref.current;
    if (!aoMedir || !el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => aoMedir(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [aoMedir]);
  return (
    <div ref={ref} className="sh" style={estilo}>
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
          <NumeroDaParada n={n} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eb" style={{ margin: '0 0 2px' }}>{`Próxima parada · ${n} de ${total}`}</div>
            <div className="t-tit">{nome}</div>
            <div className="t-sec">{endereco}</div>
          </div>
          {/* o botão Paradas, a mesma peça da barra da navegação (M08): a 16 do topo e da direita, alinhado em cima com o
              número da parada; o fundo plano, sem sombra, vem do vidro.css (.sh .ib2) */}
          <button type="button" className="ib2" aria-label="Paradas" style={{ borderRadius: '50%', width: 52, height: 52, flex: '0 0 52px' }} onClick={aoParadas}><Icone nome="list" tamanho={26} /></button>
        </div>
        <NumerosDoCartao rotulo={rotuloDaChegada} chega={chega} faltam={faltam} restante={restante} />
        {/* o que avisa fica em etiqueta, na linha de baixo; sem aviso, a linha não existe */}
        {atraso || passaDaJanela || (refeicao && !faixaDaRefeicao) ? (
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {atraso ? <Etiqueta tom="wa" ponto>{`${atraso} min atrasado`}</Etiqueta> : null}
            {passaDaJanela ? <Etiqueta tom="da" icone="calendar-x">Passa da janela</Etiqueta> : null}
            {refeicao && !faixaDaRefeicao ? <Etiqueta tom="ne" icone="coffee" traco={2}>{`Refeição ${refeicao.inicio} a ${refeicao.fim}`}</Etiqueta> : null}
          </div>
        ) : null}
        <div className="t-sec" style={{ color: 'var(--foreground)' }}>{`${entregas} ${entregas === 1 ? 'entrega' : 'entregas'} · janela até ${janelaAte}`}</div>
        {faixaDaRefeicao && (
          <div className="row" style={{ gap: 12, padding: '4px 4px 4px 12px', borderRadius: 'var(--radius-well)', background: 'var(--surface-muted)' }}>
            <span style={{ color: 'var(--muted-foreground)', display: 'inline-flex' }}><Icone nome="coffee" tamanho={22} /></span>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              <b style={{ font: '600 15px/20px Inter, system-ui, sans-serif' }}>{`Refeição às ${faixaDaRefeicao.inicio}`}</b>
              <span className="t-sec" style={{ fontSize: 13, lineHeight: '18px' }}>{`${faixaDaRefeicao.min} · até ${faixaDaRefeicao.fim}`}</span>
            </div>
            <button type="button" className="lnk" style={{ height: 48, display: 'inline-flex', alignItems: 'center', padding: '0 12px', border: 0, background: 'none' }} onClick={aoIniciarPausa}>Iniciar pausa</button>
          </div>
        )}
        <div className="dk" style={{ position: 'static', padding: '2px 0 var(--glass-bar-bottom)', background: 'none', border: 0, boxShadow: 'none' }}>
          <div className="rw">
            <Botao variante="sec" icone="map-pin" onClick={aoCheguei}>Cheguei</Botao>
            <Botao icone="navigation" onClick={aoNavegar}>Navegar</Botao>
          </div>
        </div>
      </div>
    </div>
  );
}

const amostra = (h) => diaNaHora(Number(h.split(':')[0]) * 3600 + Number(h.split(':')[1]) * 60);
export const PECAS_DA_EXECUCAO = [
  {
    titulo: 'Cartão da rota',
    nota: 'A07 · não iniciada, em andamento, concluída',
    Amostra: () => (
      <>
        <CartaoDaRota dia={amostra('06:32')} />
        <CartaoDaRota dia={amostra('11:21')} />
        <CartaoDaRota dia={amostra('12:51')} />
        <CartaoDaRotaCurta rota={MOCK.app.agendas['agenda-tres-rotas'].rotas[0]} />
        <CartaoDaRotaCurta rota={MOCK.app.agendas['agenda-tres-rotas'].rotas[2]} anterior="R-017" />
      </>
    ),
  },
];
