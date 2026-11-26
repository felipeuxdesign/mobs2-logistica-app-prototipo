// M04 · Atividades do dia: a casa do app. Um cartão por rota do dia; a ação da rota muda com o status e mora na barra
// de baixo, como em toda tela (C-134). Com várias rotas (os estados M04-10 a M04-12, app.json, agendas), uma por vez, na
// ordem do dia: a próxima inteira, as outras curtas, e a barra diz qual. O filtro por situação (C-92, M04-13) o protótipo
// não monta: saiu em 19/10. Os estados do
// mundo moram aqui também (C-137): a reprogramada (M04-14), a cancelada (M04-15), sem a localização (M04-16) e a agenda
// que não carrega (M04-17).
import { useLayoutEffect, useRef } from 'react';
import { Tela, FaixaDaFila, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Aviso, Nw } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { CartaoDaRota, CartaoDaRotaCurta, Publicada, Reprogramada, acaoDaRota } from '../../ds/execucao.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { telaDaExecucao } from '../../estado/fluxo.js';
import { MOCK, rota as ROTA } from '../../dados/mock.js';
import { dataSaudacao, primeiroNome, iniciais, faixa, km, hora as fmtHora, seg } from '../../dados/formatos.js';
import { contagem } from '../../estado/dia.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const AGENDAS = MOCK.app.agendas;
const usuario = (id) => MOCK.base.usuarios.find((u) => u.id === id).nome;
const horaIso = (iso) => iso.slice(11, 16);
// a R-031 cancelada (M04-15): a escala dela na programação e a rota no cadastro
const CANCELADA = (() => {
  const c = AGENDAS['rota-cancelada'];
  const [diaC, codigo] = c.viagem.split('/');
  const esc = MOCK.programacao.dias[diaC].escalas.find((e) => e.id === c.viagem);
  const r = MOCK.rotas.rotas.find((x) => x.codigo === codigo);
  const v = MOCK.viagens.viagens.find((x) => x.id === c.viagem);
  return { ...c, esc, rota: { code: codigo, nome: r.nome, janela: faixa(esc.inicio, esc.fim), km: km(esc.km_previsto), paradas: esc.qtd_locais, entregas: v.entregas.previstas, st: 'cancelada' } };
})();

export function saudacao(segundos) {
  const h = segundos / 3600;
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export default function M04({ local, setLocal }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  // estado: 'carregando' · 'erro' · 'sem-rota' · 'assumida' · 'sem-localizacao'; agenda: uma das agendas de app.json
  const { estado = null, agenda: idAgenda = null, rolada = false } = local;
  const reprogramada = idAgenda === 'agenda-reprogramada' ? AGENDAS[idAgenda] : null;
  const cancelada = idAgenda === 'rota-cancelada' ? CANCELADA : null;
  const agenda = idAgenda && !reprogramada && !cancelada ? AGENDAS[idAgenda] : null;
  const sc = useRef(null);
  // a M04-12 é a mesma lista rolada até o fim
  useLayoutEffect(() => {
    if (rolada && sc.current) sc.current.scrollTop = sc.current.scrollHeight;
  }, [rolada]);
  const motorista = cancelada ? cancelada.motorista : dia.motorista;
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  const data = dataSaudacao(local.data ?? reprogramada?.dia ?? MOCK.base.dia_nominal);
  const nome = `${saudacao(m.hora)}, ${primeiroNome(motorista)}`;
  const avatar = (
    <button type="button" className="av alvo48" aria-label="Abrir o Perfil" style={{ border: 0 }} onClick={() => app.folha('M04-03')}>
      {iniciais(motorista)}
    </button>
  );
  const agir = () => {
    if (dia.status === 'nao_iniciada') {
      app.fato(seg('06:33'));
      app.mudarDia((d) => ({ ...d, preRota: true }));
      app.ir('M05');
    } else if (dia.status === 'concluida') app.ir('M13-02', { daAgenda: true });
    else {
      const [t, l] = telaDaExecucao(dia);
      app.ir(t, l);
    }
  };

  // o cabeçalho de toda agenda: a saudação e o avatar numa linha, a data embaixo (também sem rota e sem resposta, M04-07)
  const cabecalho = (
    <div className="hdx" style={{ flexDirection: 'column', gap: 0 }}>
      <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
        <h1>{nome}</h1>
        {avatar}
      </div>
      <p>{`${data} · ${UO}`}</p>
    </div>
  );

  if (estado === 'sem-rota' || estado === 'erro') {
    const erro = estado === 'erro';
    return (
      <Tela rotulo={erro ? 'Atividades do dia · não carregou' : 'Atividades do dia · sem rota hoje'}>
        {cabecalho}
        <div className="bd">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10, padding: '72px 24px 0' }}>
            <span className={`pc ${erro ? 'da' : 'ne'}`} style={{ width: 64, height: 64, borderRadius: 'var(--radius-nav)' }}><Icone nome={erro ? 'cloud-alert' : 'calendar-x'} tamanho={30} /></span>
            <b style={{ font: 'var(--t-titulo)', marginTop: 6 }}>{erro ? 'A agenda não carregou' : 'Nenhuma rota pra você hoje'}</b>
            <span className="t-sec" style={{ fontSize: 16, lineHeight: '24px' }}>
              {erro ? 'O sistema não respondeu. A sua rota continua lá: tente de novo em instantes.' : 'A programação de 21/09 ainda não foi publicada. Quando a torre publicar, a sua rota aparece aqui.'}
            </span>
            {erro
              ? <Botao variante="sec" icone="refresh-cw" className="w-auto" estilo={{ marginTop: 14 }} onClick={() => setLocal({ estado: null })}>Tentar de novo</Botao>
              : <Botao variante="sec" icone="refresh-cw" className="w-auto" estilo={{ marginTop: 14 }} onClick={() => setLocal({ estado: 'sem-rota' })}>Atualizar</Botao>}
          </div>
        </div>
      </Tela>
    );
  }

  const c = contagem(dia);
  // a agenda com várias rotas: a próxima é a primeira que não está concluída
  const proxima = agenda ? agenda.rotas.find((r) => r.st !== 'concluida') : null;
  let linha;
  if (agenda) {
    const total = agenda.rotas.reduce((t, r) => t + r.entregas, 0);
    linha = `${agenda.rotas.length} rotas hoje · ${total} entregas · ${agenda.rotas[0].janela.split(' a ')[0]} a ${agenda.rotas[agenda.rotas.length - 1].janela.split(' a ')[1]}`;
  } else if (cancelada) {
    linha = `1 rota hoje · cancelada às ${cancelada.cancelada.em}`;
  } else {
    linha = dia.status === 'concluida'
      ? `1 rota hoje · encerrada às ${fmtHora(dia.encerrada)}`
      : `1 rota hoje · ${c.total} entregas · ${faixa(ROTA.inicio, ROTA.fim)}`;
  }
  let acao;
  if (agenda) acao = acaoDaRota(proxima.st, { codigo: proxima.code });
  else if (cancelada) acao = acaoDaRota('cancelada');
  // sem a localização a rota não começa: a barra leva aos ajustes do celular (C-137)
  else if (estado === 'sem-localizacao') acao = { texto: 'Abrir os ajustes do celular', icone: 'settings' };
  else acao = acaoDaRota(dia.status, { assumida: estado === 'assumida' });
  const rep = reprogramada?.reprogramada;
  return (
    <Tela rotulo="Atividades do dia">
      {cabecalho}
      {noAparelho > 0 && <FaixaDaFila n={noAparelho} aoVer={() => app.ir('M17')} />}
      <div className="bd">
        <div ref={sc} className="sc rola" style={{ paddingTop: 0, gap: 14, paddingBottom: 118 }}>
          {estado === 'carregando' ? (
            <>
              <div className="t-sec" style={{ margin: '-4px 4px 0' }}><span className="sk" style={{ width: '60%', height: 14, borderRadius: 'var(--radius-check)' }} /></div>
              <Eyebrow>Hoje</Eyebrow>
              <Esqueletos />
            </>
          ) : agenda ? (
            <>
              <div className="gap4" style={{ gap: 6, margin: '-4px 4px 0' }}>
                <span className="t-sec">{linha}</span>
                <Publicada />
              </div>
              <Eyebrow>Hoje</Eyebrow>
              {agenda.rotas.map((r, i) =>
                r === proxima
                  ? <CartaoDaRota key={r.code} dia={dia} rota={r} comPublicada={false} />
                  : <CartaoDaRotaCurta key={r.code} rota={r} anterior={agenda.rotas[i - 1]?.code} />,
              )}
            </>
          ) : cancelada ? (
            <>
              <div className="t-sec" style={{ margin: '-4px 4px 0' }}>{linha}</div>
              <Eyebrow>Hoje</Eyebrow>
              <CartaoDaRota
                dia={dia} rota={cancelada.rota} veiculo={cancelada.esc.veiculo} auxiliares={[cancelada.esc.auxiliar]}
                aviso={<Aviso tom="wa" icone="calendar-x"><b>{`A torre cancelou esta rota às ${cancelada.cancelada.em}.`}</b> Ela não sai hoje.</Aviso>}
              />
            </>
          ) : (
            <>
              <div className="t-sec" style={{ margin: noAparelho > 0 ? '8px 4px 0' : '-4px 4px 0' }}>{linha}</div>
              {estado === 'sem-localizacao' && (
                <Aviso tom="wa" icone="map-pin-off"><b>Sem acesso à localização.</b> A saída, as chegadas e a pausa registram pela posição: sem ela, a rota não começa.</Aviso>
              )}
              <Eyebrow>Hoje</Eyebrow>
              {rep ? (
                <CartaoDaRota
                  dia={dia} veiculo={rep.veiculo.depois}
                  aviso={<Aviso tom="in" icone="calendar-clock"><b>{`A rota mudou às ${horaIso(rep.em)}.`}</b> O <Nw>{rep.veiculo.antes}</Nw> foi pra revisão, e a viagem sai no <Nw>{rep.veiculo.depois}</Nw>.</Aviso>}
                  rodape={<Reprogramada por={usuario(rep.por)} hora={horaIso(rep.em)} />}
                />
              ) : (
                <CartaoDaRota dia={dia} assumidaPor={estado === 'assumida' ? { m: '20486', desde: '06:20' } : null} />
              )}
            </>
          )}
        </div>
        <BarraDeAcao>
          {estado === 'carregando' ? (
            <span className="sk" style={{ display: 'block', width: '100%', height: 56, borderRadius: 'var(--radius-md)' }} />
          ) : (
            // na agenda com várias rotas (só estados), o caminho segue com a R-014: a barra mostra a ação da próxima
            <Botao variante={acao.variante} icone={acao.icone} iconeDepois={acao.iconeDepois} onClick={acao.variante === 'dis' || agenda || rep || estado === 'sem-localizacao' ? undefined : agir}>{acao.texto}</Botao>
          )}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

// carregando: o esqueleto no formato do cartão
function Esqueletos() {
  const sk = (w, h, r = 7) => <span className="sk" style={{ width: w, height: h, borderRadius: r }} />;
  return (
    <div className="cd pd" style={{ padding: 16 }} aria-busy="true" aria-label="Carregando a agenda">
      <div className="gap16">
        <div className="row" style={{ gap: 12 }}>
          {sk(40, 40, 12)}
          <div className="gap8" style={{ flex: 1 }}>{sk('40%', 16)}{sk('70%', 14)}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 16px' }}>
          {[0, 1, 2, 3].map((i) => <div key={i} className="gap8">{sk('50%', 14)}{sk('70%', 16)}</div>)}
        </div>
        {sk('100%', 16)}
        {sk('100%', 16)}
      </div>
    </div>
  );
}

export const meta = {
  refDe: (l, dia) => {
    if (l.estado === 'carregando') return 'M04-08';
    if (l.estado === 'erro') return 'M04-17';
    if (l.estado === 'sem-localizacao') return 'M04-16';
    if (l.agenda === 'agenda-reprogramada') return 'M04-14';
    if (l.agenda === 'rota-cancelada') return 'M04-15';
    if (l.estado === 'sem-rota') return 'M04-07';
    if (l.estado === 'assumida') return 'M04-09';
    if (l.agenda === 'agenda-tres-rotas') return 'M04-10';
    if (l.agenda === 'agenda-cinco-rotas') return l.rolada ? 'M04-12' : 'M04-11';
    if (dia.fila.some((f) => f.st !== 'enviado')) return 'M04-06';
    if (dia.status === 'concluida') return 'M04-02';
    if (dia.status === 'em_andamento') return 'M04-01';
    if (dia.coleta === 'embarcado') return 'M04-20';
    return 'M04-00';
  },
};
