// M17 · Fila de sincronização: nada se perde sem rede. O que está no aparelho vem primeiro, o que já subiu depois, na
// ordem do registro e com a hora do fato (C-105). Um item que falha fica, e o que vem depois espera por ele (M17-03).
// Cada item com a linha do que é (a hora e o resumo) e, quando tem, a do detalhe (app.json, fila, det).
import { useRef } from 'react';
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Etiqueta, Aviso, Txt } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useApp, tentarAgora } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { hora as fmtHora, plural } from '../../dados/formatos.js';

const SINAL = {
  enviado: ['circle-check', 'var(--success)', <Etiqueta tom="ok" ponto>Enviado</Etiqueta>],
  enviando: ['loader-circle', 'var(--primary)', <Etiqueta tom="pr">Enviando</Etiqueta>],
  aparelho: ['clock', 'var(--warning)', <Etiqueta tom="wa" ponto>No aparelho</Etiqueta>],
  falhou: ['circle-x', 'var(--destructive)', <Etiqueta tom="da" ponto>Não subiu</Etiqueta>],
};

function Item({ f }) {
  const [ic, cor, tag] = SINAL[f.st];
  return <Linha poco={<span style={{ color: cor, display: 'inline-flex' }}><Icone nome={ic} tamanho={24} className={f.st === 'enviando' ? 'gira' : undefined} /></span>} titulo={f.t} apoioClasse="wr" apoio={<><Txt>{`${fmtHora(f.h)} · ${f.sub}`}</Txt>{f.det && <><br /><Txt>{f.det}</Txt></>}</>} fim={tag} />;
}

export default function M17() {
  const app = useApp();
  const m = useMundo();
  const fila = app.dia.fila;
  const pend = fila.filter((f) => f.st !== 'enviado');
  const env = fila.filter((f) => f.st === 'enviado');
  const falhou = pend.find((f) => f.st === 'falhou');
  const enviando = pend.find((f) => f.st === 'enviando');
  const total = useRef(pend.length);
  if (pend.length > total.current) total.current = pend.length;
  const n = total.current - pend.length + 1;
  const ultimaEntrega = [...env].reverse().find((f) => f.t.startsWith('Entrega'));
  let sub, aviso, dock = null;
  if (!m.rede) {
    sub = plural(pend.length, 'registro no aparelho', 'registros no aparelho');
    aviso = <Aviso tom="wa" icone="cloud-off"><b>Sem rede.</b> Nada se perde: os registros ficam no aparelho e sobem sozinhos quando a rede voltar.</Aviso>;
    dock = <Botao variante="sec" icone="refresh-cw" onClick={tentarAgora}>Tentar enviar agora</Botao>;
  } else if (falhou) {
    sub = plural(pend.length, 'registro no aparelho', 'registros no aparelho');
    aviso = <Aviso tom="da"><b>{`A ${falhou.t.toLowerCase()} não subiu.`}</b> Ela continua no aparelho, e o que vem depois espera por ela. O app tenta de novo a cada minuto.</Aviso>;
    dock = <Botao icone="refresh-cw" onClick={tentarAgora}>Tentar de novo agora</Botao>;
  } else if (pend.length) {
    sub = `Enviando ${Math.min(n, total.current)} de ${total.current}`;
    aviso = <Aviso tom="in" icone="cloud-upload">A rede voltou. Enviando um por vez.</Aviso>;
  } else {
    sub = 'Tudo enviado';
    aviso = <Aviso tom="ok"><b>Tudo enviado.</b>{ultimaEntrega ? ` A torre já vê a ${ultimaEntrega.t.toLowerCase()}, com a hora do registro, ${fmtHora(ultimaEntrega.h)}.` : ' A torre já vê tudo o que foi registrado.'}</Aviso>;
  }
  return (
    <Tela rotulo="Fila de sincronização">
      <Cabecalho voltar={() => app.voltar()} titulo="Fila de sincronização" subtitulo={sub} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: dock ? 118 : 40 }}>
          {aviso}
          {pend.length > 0 && <><Eyebrow>{`No aparelho · ${pend.length}`}</Eyebrow><div className="cd"><div className="ls">{pend.map((f) => <Item key={f.id} f={f} />)}</div></div></>}
          {env.length > 0 && <><Eyebrow>{`Últimos enviados · ${env.length}`}</Eyebrow><div className="cd"><div className="ls">{env.map((f) => <Item key={f.id} f={f} />)}</div></div></>}
          <div className="t-sec" style={{ margin: '-2px 4px 0' }}>Sobe na ordem em que foi registrado. Vale a hora do fato, não a do envio.</div>
        </div>
        {dock && <BarraDeAcao>{dock}</BarraDeAcao>}
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l, dia) => {
    const pend = dia.fila.filter((f) => f.st !== 'enviado');
    if (pend.some((f) => f.st === 'falhou')) return 'M17-03';
    if (pend.some((f) => f.st === 'enviando')) return 'M17-01';
    if (!pend.length) return 'M17-02';
    return 'M17-00';
  },
};
