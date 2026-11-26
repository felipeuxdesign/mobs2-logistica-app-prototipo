// M15-03 · Trocar auxiliar: quem sai e quem entra, ou seguir sem auxiliar. Quem está em outra viagem aparece travado,
// com onde está (C-118). Vale na hora; o que já foi registrado fica com a equipe de antes (D-20).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Radio, Cadeado, Txt } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { MOCK, rota as ROTA } from '../../dados/mock.js';
import { pessoa, hora as fmtHora } from '../../dados/formatos.js';

const SEM = 'sem';

export default function M15_03({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const sai = dia.auxiliares[0] ?? null;
  const opcoes = MOCK.app.auxiliares.filter((a) => !dia.auxiliares.includes(a.m)).map((a) => ({ ...a, sub: a.m === MOCK.app.auxiliar ? 'Livre hoje' : a.sub, ok: a.m === MOCK.app.auxiliar ? true : a.ok }));
  const primeiroLivre = opcoes.find((a) => a.ok)?.m ?? SEM;
  const { entra = primeiroLivre } = local;
  const trocar = () => {
    const h = app.agora();
    const novos = entra === SEM ? dia.auxiliares.slice(1) : [entra, ...dia.auxiliares.slice(1)];
    app.mudarDia((d) => naFila({ ...d, auxiliares: novos, trocas: [...d.trocas, { tipo: 'auxiliar', de: sai, para: entra === SEM ? null : entra, hora: h }] },
      { t: 'Troca de auxiliar', h, sub: entra === SEM ? 'segue sem auxiliar' : `${sai ?? 'ninguém'} pro ${entra}` }, app.rede()));
    app.praRota({ toast: { tipo: 'troca-auxiliar', hora: h, auxiliar: entra === SEM ? null : entra } }, 'descer');
  };
  return (
    <Tela rotulo="Trocar auxiliar">
      <Cabecalho fechar={() => app.voltar()} titulo="Trocar auxiliar" subtitulo={<Txt>{`${ROTA.codigo} · em viagem`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
          {sai && (
            <>
              <Eyebrow>Sai da viagem</Eyebrow>
              <div className="cd"><div className="ls"><Linha poco={<Poco icone="user-round-x" />} titulo={pessoa(sai)} apoio={`Auxiliar desde ${fmtHora(dia.saida?.hora ?? 0)}`} /></div></div>
            </>
          )}
          <Eyebrow>Entra na viagem</Eyebrow>
          <div className="cd"><div className="ls" role="radiogroup" aria-label="Quem entra">
            {opcoes.map((a) => (
              <Linha key={a.m} poco={<Poco icone="user-round" tom={a.ok ? undefined : 'ne'} />} titulo={pessoa(a.m)} apoio={a.sub} fim={a.ok ? <Radio on={entra === a.m} /> : <Cadeado />}
                sel={entra === a.m} off={!a.ok} papel="radio" marcado={a.ok ? entra === a.m : undefined} desabilitada={!a.ok} rotulo={`${pessoa(a.m)}, ${a.sub}`} onClick={a.ok ? () => setLocal({ entra: a.m }) : undefined} />
            ))}
            <Linha poco={<Poco icone="user-round-minus" tom="ne" />} titulo="Seguir sem auxiliar" apoio="As entregas ficam só com você" fim={<Radio on={entra === SEM} />} sel={entra === SEM} papel="radio" marcado={entra === SEM} onClick={() => setLocal({ entra: SEM })} />
          </div></div>
          <div className="t-sec" style={{ margin: '-6px 4px 0' }}>A troca vale na hora. O que já foi registrado fica com a equipe de antes.</div>
        </div>
        <BarraDeAcao>
          {entra === SEM ? <Botao icone="check" onClick={trocar}>Seguir sem auxiliar</Botao> : <Botao icone="replace" onClick={trocar}>{`Trocar pro ${pessoa(entra)}`}</Botao>}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.entra === SEM ? 'M15-08' : 'M15-03') };
