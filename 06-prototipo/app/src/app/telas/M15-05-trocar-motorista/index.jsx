// M15-05 · Trocar motorista: quem assume entra com a credencial dele (não PIN), no mesmo aparelho. A viagem continua de
// onde parou; a atribuição segue quem estava com a viagem no instante do fato (D-20). A senha nunca aparece aberta (C-93).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Ativo, Nw, Txt } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { rota as ROTA } from '../../dados/mock.js';
import { pessoa } from '../../dados/formatos.js';
import { contagem } from '../../estado/dia.js';

const QUEM_ASSUME = '20461'; // o caso troca-motorista: 20461 - Josué Martins (PA-15: qualquer credencial não vazia)

export default function M15_05({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const { usuario = '', senha = '', erro = false, foco = null } = local;
  // o teclado do iPhone, no palco, com um campo em foco: na senha, o corpo sobe pra ela ficar à vista (M15-06, PA-10)
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco;
  const c = contagem(dia);
  const assumir = () => {
    const h = app.agora();
    const antes = dia.motorista;
    app.mudarDia((d) => naFila({ ...d, motorista: QUEM_ASSUME, motoristas: [...d.motoristas, { m: QUEM_ASSUME, desde: h }], trocas: [...d.trocas, { tipo: 'motorista', de: antes, para: QUEM_ASSUME, hora: h }] },
      { t: 'Troca de motorista', h, sub: `${antes} pro ${QUEM_ASSUME}` }, app.rede()));
    app.praRota({ toast: { tipo: 'troca-motorista', hora: h, rota: ROTA.codigo, antes } }, 'descer');
  };
  const pode = usuario.trim() && senha;
  return (
    <Tela rotulo="Trocar motorista">
      <Cabecalho fechar={() => app.voltar()} titulo="Trocar motorista" subtitulo={<Txt>{`${ROTA.codigo} · em viagem`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ top: tecladoDesenhado && emFoco === 'senha' ? -56 : undefined, paddingTop: 8, gap: 14, paddingBottom: 118 }} {...eventos}>
          <Eyebrow>Fica com a viagem</Eyebrow>
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Veículo</span><span><Ativo codigo={dia.veiculo} /></span></div>
              <div><span>Auxiliar</span><span>{dia.auxiliares.length ? <Nw>{pessoa(dia.auxiliares[0])}</Nw> : 'Sem auxiliar'}</span></div>
              <div><span>Paradas fechadas</span><span>{`${c.comDesfecho} de ${c.paradas}`}</span></div>
            </div>
          </div>
          {/* usuário ou senha errados: os dois campos ficam marcados e o aviso fica embaixo da senha, sem dizer qual (como a M01-03) */}
          <Campo id="m15-usuario" nome="usuario" emFoco={emFoco === 'usuario'} rotulo="Usuário de quem assume" icone="user-round" valor={usuario} placeholder="Usuário da plataforma" autoComplete="off" retorno="next" erro={erro} aoMudar={(v) => setLocal({ usuario: v, erro: false })} />
          <Campo id="m15-senha" nome="senha" emFoco={emFoco === 'senha'} rotulo="Senha" tipo="password" pontosSimples icone="lock" valor={senha} placeholder="Senha de quem assume" autoComplete="off" retorno="go"
            erro={erro ? 'Usuário ou senha não conferem. Confira os dois.' : null} erroPequeno aoMudar={(v) => setLocal({ senha: v, erro: false })} />
          <Eyebrow>Como fica</Eyebrow>
          <div className="cd pd" style={{ padding: '6px 16px' }}>
            <div className="kv">
              <div><span>Até agora</span><span><Nw>{pessoa(dia.motorista)}</Nw></span></div>
              <div><span>Daqui pra frente</span><span>quem assumir</span></div>
              <div><span>Violação e km</span><span>de quem estava, na hora</span></div>
            </div>
          </div>
        </div>
        {(() => {
          const botao = pode ? <Botao icone="log-in" onClick={assumir}>Assumir a viagem</Botao> : <Botao variante="dis">{!usuario.trim() && !senha ? 'Falta o usuário e a senha' : !usuario.trim() ? 'Falta o usuário' : 'Falta a senha'}</Botao>;
          return tecladoDesenhado
            ? <TecladoComBarra teclado={{ tipo: 'alfabetico', retorno: emFoco === 'senha' ? 'ir' : 'seguinte', senha: emFoco === 'senha' }} barra={botao} />
            : <BarraDeAcao>{botao}</BarraDeAcao>;
        })()}
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.erro ? 'M15-09' : l.foco === 'senha' ? 'M15-06' : 'M15-05') };
