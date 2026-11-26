// M04-03 · Perfil (C-133): a folha que sobe do avatar da agenda, com véu, por cima da agenda e da barra dela. Quem está no aparelho, a jornada do dia
// (do login até agora, sem a pausa, contra a jornada máxima da linha do veículo), a Aparência e o Sair.
// O Sair trava com a rota em andamento e com registro no aparelho; o tema muda na hora, com a folha aberta (PA-11).
import { Folha, Veu, Dialogo } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Aviso, Nw, Txt } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { MOCK, pessoaDe, linhaDoAtivo, rota as ROTA } from '../../dados/mock.js';
import { pessoa, iniciais, duracao, hora as fmtHora } from '../../dados/formatos.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const APARENCIAS = [['auto', 'Automático'], ['claro', 'Claro'], ['escuro', 'Escuro']];

export default function M04_03({ local, setLocal }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const { confirmar = false } = local;
  const p = pessoaDe(dia.motorista);
  const login = dia.sessao.logadoEm ?? m.hora;
  const pausaS = dia.pausas.reduce((s, x) => s + ((x.fim ?? m.hora) - x.inicio), 0);
  const jornadaMin = Math.max(0, (m.hora - login - pausaS) / 60);
  const maxH = (linhaDoAtivo(dia.veiculo)?.jornada_max_s ?? 28800) / 3600;
  const pausa = dia.pausas[dia.pausas.length - 1];
  const noAparelho = dia.fila.filter((f) => f.st !== 'enviado').length;
  const emAndamento = dia.status === 'em_andamento';
  const fechar = () => app.voltar();
  const sair = () => app.substituir(null, 'M01', {}, 'voltar');

  let pe;
  if (emAndamento) {
    pe = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
        <Aviso tom="wa" icone="lock"><b>A <Nw>{ROTA.codigo}</Nw> está em andamento.</b> Pra sair, encerre a rota. Se outro motorista vai seguir com ela, use o Trocar motorista, no Mais ações.</Aviso>
        <Botao variante="dis">Rota em andamento</Botao>
      </div>
    );
  } else if (noAparelho > 0) {
    pe = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
        <Aviso tom="wa" icone="cloud-off"><b>{`${noAparelho} ${noAparelho === 1 ? 'registro ainda no aparelho.' : 'registros ainda no aparelho.'}`}</b> {noAparelho === 1 ? 'Saia quando a rede voltar e ele subir.' : 'Saia quando a rede voltar e eles subirem.'}</Aviso>
        <Botao variante="dis" icone="cloud-off">Aguardando a rede</Botao>
      </div>
    );
  } else {
    pe = (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
        <Botao variante="sec" icone="log-out" onClick={() => setLocal({ confirmar: true })}>Sair</Botao>
        <span className="t-sec" style={{ textAlign: 'center' }}>{`A sessão fica aberta ${MOCK.parametros.identidade_e_acesso.sessao_no_aparelho_dias} dias neste aparelho.`}</span>
      </div>
    );
  }

  return (
    <>
      {!confirmar && <Veu aoTocar={fechar} />}
      <Folha titulo="Perfil" aoFechar={fechar}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '0 16px' }}>
          <div className="row" style={{ gap: 14, alignItems: 'center' }}>
            <div className="av" style={{ width: 56, height: 56, flex: '0 0 56px', margin: 0, boxShadow: 'none', font: 'var(--t-titulo)' }} aria-hidden="true">{iniciais(dia.motorista)}</div>
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <b className="t-tsm"><Nw>{pessoa(dia.motorista)}</Nw></b>
              <span className="t-sec">{`${p.papel === 'motorista' ? 'Motorista' : 'Auxiliar'} · CNH ${p.cnh}`}</span>
              <span className="t-sec">{`${MOCK.base.empresa.nome} · ${UO}`}</span>
            </div>
          </div>
          <div className="gap8" style={{ gap: 12 }}>
            <Eyebrow>Jornada de hoje</Eyebrow>
            {/* cartão dentro de folha não tem sombra: a folha já é a camada de cima; leva a linha --border (notas de construção) */}
            <div className="cd pd" style={{ padding: pausa ? '14px 16px 4px' : '14px 16px', boxShadow: 'none', borderColor: 'var(--border)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div className="row" style={{ alignItems: 'baseline', gap: 8 }}>
                  <b className="t-num">{duracao(jornadaMin).replace(/ /g, ' ')}</b>
                  <span className="t-sec" style={{ fontSize: 16, lineHeight: '24px' }}>{`de ${maxH}h`}</span>
                </div>
                <span className="t-sec">{`Desde o login, às ${fmtHora(login)}, sem a pausa`}</span>
                {pausa && (
                  <div className="kv" style={{ marginTop: 6, borderTop: '1px solid var(--border)' }}>
                    <div><span>Pausa</span><span>{pausa.fim ? `${duracao((pausa.fim - pausa.inicio) / 60)}, das ${fmtHora(pausa.inicio)} às ${fmtHora(pausa.fim)}` : `desde ${fmtHora(pausa.inicio)}`}</span></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="gap8" style={{ gap: 12 }}>
            <Eyebrow>Aparência</Eyebrow>
            <div className="chs" role="radiogroup" aria-label="Aparência">
              {APARENCIAS.map(([v, n]) => {
                const on = (app.estado.aparencia ?? 'auto') === v;
                return (
                  <button key={v} type="button" className={`chc alvo48${on ? ' on' : ''}`} role="radio" aria-checked={on ? 'true' : 'false'} onClick={() => app.aparencia(v)}>
                    {on && <span className="tick"><Icone nome="check" tamanho={18} traco={2.6} /></span>}
                    {n}
                  </button>
                );
              })}
            </div>
            <span className="t-sec" style={{ marginTop: -6 }}>No Automático, o app segue o tema do celular.</span>
          </div>
          {pe}
        </div>
      </Folha>
      {confirmar && (
        <>
          <Veu top aoTocar={() => setLocal({ confirmar: false })} />
          <Dialogo titulo="Sair do app?" acoes={<><Botao onClick={sair}>Sair</Botao><Botao variante="ghost" onClick={() => setLocal({ confirmar: false })}>Agora não</Botao></>}>
            <p>Na próxima vez, você entra com a senha. O código da empresa e o usuário ficam gravados neste aparelho.</p>
          </Dialogo>
        </>
      )}
    </>
  );
}

export const meta = {
  refDe: (l, dia) => {
    if (l.confirmar) return 'M04-05';
    if (dia.status === 'em_andamento') return 'M04-18';
    if (dia.fila.some((f) => f.st !== 'enviado')) return 'M04-19';
    return 'M04-03';
  },
};
