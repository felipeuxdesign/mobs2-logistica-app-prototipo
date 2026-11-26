// M02 · Primeiro acesso · telefone: a senha provisória leva pra cá; o telefone vem do cadastro, mascarado,
// e quem corrige é o gestor. Sem telefone no cadastro, o primeiro acesso não segue (M02-09).
import { useEffect, useRef } from 'react';
import { Tela, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Aviso } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { CabecaDoAcesso } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';
import { ms } from '../../ds/movimento.js';
import { MOCK } from '../../dados/mock.js';

export default function M02({ local, setLocal }) {
  const app = useApp();
  const { enviando = false, semTelefone = false } = local;
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);
  const enviar = () => {
    setLocal({ enviando: true });
    t.current = setTimeout(() => app.ir('M02-02', { sms: true }), ms('--dur-slow') * 4);
  };
  return (
    <Tela rotulo="Primeiro acesso · telefone">
      <CabecaDoAcesso titulo="Primeiro acesso" passo={1} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 20, paddingBottom: 118, paddingLeft: 16, paddingRight: 16 }}>
          {semTelefone ? (
            <Aviso tom="wa" icone="phone-off"><b>Seu cadastro não tem telefone.</b> Fale com o gestor pra cadastrar o número no sistema e tente de novo.</Aviso>
          ) : (
            <p style={{ font: '400 17px/26px Inter, system-ui, sans-serif', margin: 0 }}>Sua senha é a provisória que o gestor passou. Pra criar a sua, confirme o telefone do cadastro: o código vai por SMS.</p>
          )}
          <Campo rotulo="Telefone" icone="smartphone" soLeitura valor={semTelefone ? <span className="mu">Sem telefone no cadastro</span> : MOCK.app.login.telefone}
            ajuda={semTelefone ? null : 'Número errado? Só o gestor corrige, no cadastro.'} />
        </div>
        <BarraDeAcao solida>
          {semTelefone ? (
            <Botao variante="sec" icone="arrow-left" onClick={() => app.voltar({ ate: 'M01' })}>Voltar ao login</Botao>
          ) : enviando ? (
            <Botao carregando>Enviando o código</Botao>
          ) : (
            <Botao icone="send" onClick={enviar}>Enviar o código</Botao>
          )}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.semTelefone ? 'M02-09' : l.enviando ? 'M02-01' : 'M02-00') };
