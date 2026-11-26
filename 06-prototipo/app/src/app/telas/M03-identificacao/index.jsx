// M03 · Recuperar · identificação: os três dados têm que bater com o cadastro; o erro não diz qual (segurança): os três
// ficam marcados e o aviso fica embaixo do último, como no login (M01). Com o telefone em foco, o teclado numérico do iPhone
// sobe no palco, com o Continuar colado nele, e o corpo sobe pra o campo ficar à vista (M03-00, PA-10).
import { Tela, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { CabecaDoAcesso } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';
import { MOCK } from '../../dados/mock.js';

const EMPRESA = MOCK.base.empresa.codigo;

// o telefone aberto, como se digita (formatos.md): (31) 99734-4408
const fmtTelefone = (d) => {
  const x = d.slice(0, 11);
  if (x.length <= 2) return x.length ? `(${x}` : '';
  if (x.length <= 7) return `(${x.slice(0, 2)}) ${x.slice(2)}`;
  return `(${x.slice(0, 2)}) ${x.slice(2, 7)}-${x.slice(7)}`;
};

export default function M03({ local, setLocal }) {
  const app = useApp();
  const { empresa = EMPRESA, usuario = MOCK.app.login.usuario, telefone = '', erro = false, foco = null } = local;
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco;
  const digitos = telefone.replace(/\D/g, '');
  const confere = empresa.trim().toUpperCase() === EMPRESA && usuario.trim() === MOCK.app.login.usuario && digitos.endsWith(MOCK.app.login.telefone_final) && digitos.length >= 10;
  const continuar = () => (confere ? app.ir('M03-01', { sms: true }) : setLocal({ erro: true }));
  const botao = telefone ? <Botao iconeDepois="arrow-right" onClick={continuar}>Continuar</Botao> : <Botao variante="dis">Falta o telefone</Botao>;
  return (
    <Tela rotulo="Recuperar · identificação">
      <CabecaDoAcesso titulo="Recuperar a senha" passo={1} />
      <div className="bd">
        <div className="sc rola" style={{ top: tecladoDesenhado && emFoco === 'telefone' ? -34 : undefined, paddingTop: 8, gap: 18, paddingBottom: 118, paddingLeft: 16, paddingRight: 16 }} {...eventos}>
          {!erro && <p style={{ font: '400 17px/26px Inter, system-ui, sans-serif', margin: 0 }}>Os três têm que bater com o seu cadastro. O código vai por SMS pro telefone.</p>}
          <Campo id="m03-empresa" nome="empresa" rotulo="Código da empresa" icone="building-2" valor={empresa} retorno="next" erro={erro}
            conferido={!erro && empresa.trim().toUpperCase() === EMPRESA} nw emFoco={emFoco === 'empresa'} aoMudar={(v) => setLocal({ empresa: v.toUpperCase(), erro: false })} />
          <Campo id="m03-usuario" nome="usuario" rotulo="Usuário" icone="user" valor={usuario} placeholder="Seu usuário" retorno="next" erro={erro}
            emFoco={emFoco === 'usuario'} aoMudar={(v) => setLocal({ usuario: v, erro: false })} />
          <Campo id="m03-telefone" nome="telefone" rotulo="Telefone do cadastro" icone="smartphone" tipo="tel" modoTeclado="tel" autoComplete="tel-national" valor={telefone} placeholder="(31) 9____-____" retorno="go"
            erro={erro ? 'Os dados não conferem com o cadastro. Confira os três ou fale com o gestor.' : null} erroPequeno
            emFoco={emFoco === 'telefone'} aoMudar={(v) => setLocal({ telefone: fmtTelefone(v.replace(/\D/g, '')), erro: false })} aoEnter={telefone ? continuar : undefined} />
        </div>
        {tecladoDesenhado ? (
          <TecladoComBarra
            teclado={emFoco === 'telefone' ? { tipo: 'numerico' } : { tipo: 'alfabetico', retorno: 'seguinte' }} barra={botao}
            aoDigito={(d) => setLocal({ telefone: fmtTelefone(digitos + d), erro: false })}
            aoApagar={() => setLocal({ telefone: fmtTelefone(digitos.slice(0, -1)), erro: false })}
          />
        ) : (
          <BarraDeAcao solida>{botao}</BarraDeAcao>
        )}
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.erro ? 'M03-04' : 'M03-00') };
