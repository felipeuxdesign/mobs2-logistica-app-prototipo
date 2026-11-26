// M01 · Login (A11, C-113): o ícone do app e o LOGISTICS no centro do espaço de cima, o formulário perto do polegar e o por
// mobs2 no pé. Com o teclado aberto, o ícone e o nome encolhem e ficam lado a lado no topo, e os três campos e o Entrar
// ficam acima dele (M01-01). O código da empresa fica gravado no aparelho e resolve a base; a senha nunca aparece aberta
// (C-93); o botão diz o que falta. Credencial errada não diz qual dos dois: os dois campos ficam marcados.
import { useEffect, useRef, useState } from 'react';
import { Tela, Toast, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Aviso } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { MarcaDoApp, PorMobs2 } from '../../ds/Logo.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { useApp } from '../../estado/acoes.js';
import { useDesliza, ms } from '../../ds/movimento.js';
import { MOCK } from '../../dados/mock.js';
import { TELEFONE } from '../M03-identificacao/referencias.js'; // o telefone do cadastro, já preenchido (PA-22)
import { H } from '../../estado/dia.js';
import { SENHA } from './referencias.js';

const EMPRESA = MOCK.base.empresa;

export default function M01({ local, setLocal, ativa }) {
  const app = useApp();
  const {
    // no fluxo, o login sempre abre com a senha preenchida (PA-20): um toque no Entrar. A senha vazia é só a foto da M01-00
    empresa = EMPRESA.codigo, usuario = MOCK.app.login.usuario, senha = SENHA, estado = null,
    erroEmpresa = false, toast = null, foco = null,
  } = local;
  const logo = useDesliza(`${estado}|${erroEmpresa}`);
  const [teclado, setTeclado] = useState(false); // o teclado do aparelho, no celular de verdade
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco; // o teclado do iPhone, desenhado no palco com o campo em foco (PA-10)
  const compacto = teclado || tecladoDesenhado;
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // o teclado do sistema, no celular de verdade (PA-10): o ícone vai a 44, com o nome do lado, no topo
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const f = () => setTeclado(window.innerWidth < 600 && vv.height < window.innerHeight - 150);
    vv.addEventListener('resize', f);
    return () => vv.removeEventListener('resize', f);
  }, []);

  const empresaOk = empresa.trim().toUpperCase() === EMPRESA.codigo;
  const entrar = () => {
    if (!app.rede()) { setLocal({ estado: 'sem-rede' }); return; }
    setLocal({ estado: 'entrando' });
    timer.current = setTimeout(() => {
      app.fato(H.login);
      app.mudarDia((d) => ({ ...d, sessao: { ...d.sessao, logadoEm: Math.max(app.agora(), H.login) } }));
      if (app.estado.cenario === 'primeiro-acesso') app.ir('M02');
      else { app.cenario('feliz'); app.substituir(null, 'M04', {}, 'avancar'); }
    }, ms('--dur-slow') * 4);
  };
  const conferirEmpresa = () => setLocal({ erroEmpresa: empresa.trim().length > 0 && !empresaOk });

  let botao;
  if (estado === 'entrando') botao = <Botao carregando>Entrando</Botao>;
  else if (estado === 'sem-rede') botao = <Botao icone="refresh-cw" onClick={entrar}>Tentar de novo</Botao>;
  else if (erroEmpresa) botao = <Botao variante="dis">Confira o código da empresa</Botao>;
  else if (!senha) botao = <Botao variante="dis">Falta a senha</Botao>;
  else botao = <Botao onClick={entrar}>Entrar</Botao>;

  const credencial = estado === 'credencial';
  return (
    <Tela rotulo="Entrar">
      <div className="bd" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: '1 1 0', minHeight: compacto ? 56 : 96, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div ref={logo} style={{ display: 'flex' }}>
            <MarcaDoApp lado={compacto} />
          </div>
        </div>
        <h1 className="so-leitor">Entrar</h1>
        <form
          style={{ flex: '0 0 auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 18 }}
          onSubmit={(e) => { e.preventDefault(); if (senha && !erroEmpresa && estado !== 'entrando') entrar(); }}
          {...eventos}
        >
          {estado === 'sem-rede' && (
            <div className="mv-aviso"><Aviso tom="wa" icone="wifi-off"><b>Sem rede.</b> Pra entrar, o app precisa de rede uma vez. Depois disso, ele trabalha mesmo sem ela.</Aviso></div>
          )}
          <Campo
            id="m01-empresa" nome="empresa" rotulo="Código da empresa" icone="building-2" valor={empresa} autoComplete="organization" retorno="next"
            aoMudar={(v) => setLocal({ empresa: v.toUpperCase(), erroEmpresa: false })}
            conferido={empresaOk && !erroEmpresa}
            erro={erroEmpresa ? 'Código não encontrado. Ele é o mesmo do sistema; confira com o gestor.' : null}
            ajuda={empresaOk && !erroEmpresa ? `${EMPRESA.nome} · fica salvo neste aparelho` : null}
            emFoco={emFoco === 'empresa'}
            nw
          />
          <EnviarAoSair onBlur={conferirEmpresa} />
          <Campo id="m01-usuario" nome="usuario" rotulo="Usuário" icone="user" valor={usuario} placeholder="Seu usuário" autoComplete="username" retorno="next"
            aoMudar={(v) => setLocal({ usuario: v, estado: credencial ? null : estado })} erro={credencial} emFoco={emFoco === 'usuario'} />
          <Campo
            id="m01-senha" nome="senha" tipo="password" icone="lock" valor={senha} placeholder="Sua senha" autoComplete="current-password" retorno="go"
            rotuloAcessivel="Senha"
            aoMudar={(v) => setLocal({ senha: v, estado: estado === 'sem-rede' ? estado : null })}
            erro={credencial ? 'Usuário ou senha não conferem. Confira os dois.' : null} erroPequeno
            emFoco={emFoco === 'senha'}
            rotuloLinha={
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 20 }}>
                <label htmlFor="m01-senha" style={{ font: '500 15px/20px Inter, system-ui, sans-serif' }}>Senha</label>
                <button type="button" className="lnk" style={{ fontSize: 15, lineHeight: '20px', padding: '12px 0', margin: '-12px 0', border: 0, background: 'none' }}
                  onClick={() => { app.cenario('esqueci-a-senha'); app.ir('M03', { telefone: TELEFONE }); }}>
                  Esqueci minha senha
                </button>
              </div>
            }
          />
          <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
        </form>
        <div style={{ flex: tecladoDesenhado ? '0 0 388px' : '0 0 169px' }} />
        {tecladoDesenhado ? (
          // o teclado do iPhone, com o Entrar colado em cima: o teclado nunca cobre a ação
          <TecladoComBarra teclado={{ tipo: 'alfabetico', retorno: emFoco === 'senha' ? 'ir' : 'seguinte', senha: emFoco === 'senha' }} barra={botao} />
        ) : (
          <BarraDeAcao solida estilo={{ paddingBottom: 30 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%' }}>
              {botao}
              <PorMobs2 />
            </div>
          </BarraDeAcao>
        )}
        {toast === 'senha-alterada' && (
          <Toast vidro={false} titulo="Senha alterada" texto="Entre com a senha nova." posicao={{ top: 12 }} aoSumir={() => setLocal({ toast: null })} fixo={local.toastFixo} />
        )}
      </div>
    </Tela>
  );
}

// confere o código da empresa quando o campo perde o foco
function EnviarAoSair({ onBlur }) {
  useEffect(() => {
    const el = document.getElementById('m01-empresa');
    if (!el) return undefined;
    el.addEventListener('blur', onBlur);
    return () => el.removeEventListener('blur', onBlur);
  }, [onBlur]);
  return null;
}

export const meta = {
  refDe: (l) => {
    if (l.toast === 'senha-alterada') return 'M03-03';
    if (l.estado === 'entrando') return 'M01-02';
    if (l.estado === 'credencial') return 'M01-03';
    if (l.erroEmpresa) return 'M01-04';
    if (l.estado === 'sem-rede') return 'M01-05';
    if (l.foco) return 'M01-01';
    return 'M01-00';
  },
};
