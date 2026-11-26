// As peças que o primeiro acesso (M02, M02-02 e M02-06) e a recuperação (M03, M03-01 e M03-02) dividem: o cabeçalho com os passos,
// a tela do código de 6 dígitos (o teclado do iPhone, com a sugestão do SMS) e a tela da senha nova (as cinco regras).
import { useEffect, useRef } from 'react';
import { Tela, Cabecalho, Passos, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao } from '../../ds/pecas.jsx';
import { Campo, Codigo, RegrasDaSenha, regrasCumpridas } from '../../ds/campos.jsx';
import { TecladoNumerico, SugestaoDoSms, TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import Icone from '../../ds/Icone.jsx';
import { useApp } from '../../estado/acoes.js';
import { ms } from '../../ds/movimento.js';
import { MOCK } from '../../dados/mock.js';

export const CODIGO_CERTO = '461027'; // o código do mock (PA-15)
const FINAL = MOCK.app.login.telefone_final;

export function CabecaDoAcesso({ titulo, passo }) {
  const app = useApp();
  return (
    <>
      <Cabecalho voltar={() => app.voltar()} titulo={titulo} subtitulo={`Passo ${passo} de 3`} />
      <Passos atual={passo} />
    </>
  );
}

// o código: seis dígitos pelo teclado do iPhone (regra 6): o campo abre o numérico do aparelho, e o SMS que chega vira
// sugestão em cima dele (um toque preenche os seis). No palco, o teclado é desenhado e as teclas digitam com o clique; o
// teclado físico digita no campo. O sexto confere sozinho; três erros travam (C-116)
export function TelaDoCodigo({ local, setLocal, titulo, aoConferir, rotulo }) {
  const app = useApp();
  const desenha = useTecladoDesenhado();
  const { digitos = '', estado = null, tentativas = 3, restante = 30 } = local;
  const timer = useRef(null);
  const campo = useRef(null);

  // o reenvio só libera depois de 30 s (o relógio do aparelho, enquanto a tela está aberta)
  useEffect(() => {
    if (local.parado || app.estatico || restante <= 0 || estado === 'travado') return undefined;
    const t = setTimeout(() => setLocal({ restante: restante - 1 }), 1000);
    return () => clearTimeout(t);
  }, [restante, estado, local.parado, app.estatico, setLocal]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const digitar = (d) => {
    if (estado === 'conferindo' || estado === 'travado') return;
    const novo = (estado === 'erro' ? '' : digitos) + d;
    if (novo.length > 6) return;
    setLocal({ digitos: novo, estado: null });
    if (novo.length === 6) conferir(novo);
  };
  const conferir = (novo) => {
    setLocal({ digitos: novo, estado: 'conferindo', sms: false });
    timer.current = setTimeout(() => {
      if (novo === CODIGO_CERTO) { setLocal({ estado: 'ok' }); aoConferir(); }
      else if (tentativas - 1 <= 0) setLocal({ estado: 'travado', tentativas: 0 });
      else setLocal({ estado: 'erro', tentativas: tentativas - 1 });
    }, ms('--dur-slow') * 4);
  };
  // no fluxo, o código chega sozinho, como o celular preenche o código do SMS (PA-22): quem valida não precisa saber ele
  useEffect(() => {
    if (!local.sms || app.estatico || digitos || estado) return undefined;
    const t = setTimeout(() => conferir(CODIGO_CERTO), ms('--dur-slow') * 4);
    return () => clearTimeout(t);
  }, [local.sms]);
  const apagar = () => {
    if (estado === 'conferindo' || estado === 'travado') return;
    setLocal({ digitos: estado === 'erro' ? '' : digitos.slice(0, -1), estado: null });
  };
  // o campo de verdade: o teclado do aparelho, o físico, o colar e o preenchimento do código do SMS (one-time-code)
  const escrever = (bruto) => {
    if (estado === 'conferindo' || estado === 'travado') return;
    const v = bruto.replace(/\D/g, '').slice(0, 6);
    setLocal({ digitos: v, estado: null });
    if (v.length === 6) conferir(v);
  };

  if (estado === 'travado') {
    return (
      <Tela rotulo={rotulo}>
        <CabecaDoAcesso titulo={titulo} passo={2} />
        <div className="bd">
          <div className="sc" style={{ paddingTop: 8, gap: 20, paddingBottom: 118, paddingLeft: 16, paddingRight: 16 }}>
            <div className="nt da" role="alert">
              <Icone nome="shield-alert" tamanho={20} />
              <div><b>O código não conferiu três vezes.</b> Por segurança, o acesso travou. Fale com o gestor pra redefinir o seu acesso; ele manda uma senha provisória nova.</div>
            </div>
            <div style={{ opacity: 0.45 }}><Codigo digitos="" estado="travado" /></div>
          </div>
          <BarraDeAcao solida>
            <Botao variante="sec" icone="arrow-left" onClick={() => app.voltar({ ate: 'M01' })}>Voltar ao login</Botao>
          </BarraDeAcao>
        </div>
      </Tela>
    );
  }

  const falta = 6 - digitos.length;
  let botao;
  if (estado === 'conferindo') botao = <Botao carregando>Conferindo</Botao>;
  else if (estado === 'erro') botao = <Botao variante="dis">Corrija o código</Botao>;
  else botao = <Botao variante="dis">{falta === 1 ? 'Falta 1 dígito' : `Faltam ${falta} dígitos`}</Botao>;
  const mm = Math.floor(restante / 60), ss = String(restante % 60).padStart(2, '0');
  return (
    <Tela rotulo={rotulo}>
      <CabecaDoAcesso titulo={titulo} passo={2} />
      <div className="bd">
        <div style={{ padding: '8px 16px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p style={{ font: '400 17px/26px Inter, system-ui, sans-serif', margin: 0 }}>Mandamos 6 dígitos por SMS pro final <b className="num">{FINAL}</b>.</p>
          <div style={{ position: 'relative' }}>
            <Codigo digitos={digitos} estado={estado === 'erro' ? 'erro' : estado === 'ok' ? 'ok' : estado === 'conferindo' ? 'cheio' : null} />
            {/* invisível por cima das seis casas: tocar nelas põe o foco no campo, e o teclado do aparelho abre (PA-10) */}
            {!app.estatico && (
              <input ref={campo} className="otp-campo" inputMode="numeric" pattern="[0-9]*" autoComplete="one-time-code" maxLength={6}
                aria-label="Código de 6 dígitos" autoFocus readOnly={estado === 'conferindo'} value={estado === 'erro' ? '' : digitos}
                onChange={(e) => escrever(e.target.value)} onKeyDown={(e) => { if (e.key === 'Backspace' && estado === 'erro') apagar(); }} />
            )}
          </div>
          {estado === 'erro' && (
            <div className="row mv-aviso" role="alert" style={{ gap: 8, color: 'var(--destructive-fg)', font: '400 15px/22px Inter, system-ui, sans-serif', marginTop: -8 }}>
              <Icone nome="circle-alert" tamanho={18} cor="var(--destructive)" />
              {`Código não confere. ${tentativas === 1 ? 'Resta 1 tentativa.' : `Restam ${tentativas} tentativas.`}`}
            </div>
          )}
          <div className="row" style={{ gap: 8 }}>
            <span className="t-sec">Não chegou?</span>
            {restante > 0 ? (
              <span className="t-sec num">Reenviar em {mm}:{ss}</span>
            ) : (
              <button type="button" className="lnk" style={{ border: 0, background: 'none', padding: '11px 0', margin: '-11px 0' }} onClick={() => setLocal({ restante: 30, digitos: '', estado: null })}>Reenviar o código</button>
            )}
          </div>
        </div>
        {/* o botão colado no teclado; no palco, o teclado numérico do iPhone, com a sugestão do SMS enquanto o código não foi
            digitado (o reenvio liberado é o SMS que não chegou: sem sugestão) */}
        <div className="tkc" style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <div style={{ padding: '0 16px 12px' }}>{botao}</div>
          {desenha && !digitos && !estado && restante > 0 && <SugestaoDoSms codigo={CODIGO_CERTO} aoTocar={() => conferir(CODIGO_CERTO)} />}
          {desenha && <TecladoNumerico aoDigito={digitar} aoApagar={apagar} />}
        </div>
      </div>
    </Tela>
  );
}

// a senha nova: as cinco regras marcam enquanto digita; a repetição confere; o botão diz o que falta. Com um campo em
// foco, o teclado do iPhone sobe no palco, com o botão colado nele (M02-07); o foco parado sem o teclado (foco) é o anel só,
// como a M02-08 desenha
export function TelaDaSenha({ local, setLocal, titulo, rotuloBotao, iconeAntes, iconeDepois, aoSalvar, rotulo }) {
  const { senha = '', repetir = '', foco = null, teclado = null } = local;
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(teclado);
  const tecladoDesenhado = desenha && !!emFoco;
  const cumpridas = regrasCumpridas(senha);
  const faltam = cumpridas.filter((x) => !x).length;
  const diferentes = repetir.length > 0 && senha.length > 0 && repetir.length >= senha.length && repetir !== senha;
  const iguais = repetir.length > 0 && repetir === senha;
  let botao;
  if (!senha) botao = <Botao variante="dis">Falta a nova senha</Botao>;
  else if (faltam) botao = <Botao variante="dis">{faltam === 1 ? 'Falta 1 regra' : `Faltam ${faltam} regras`}</Botao>;
  else if (diferentes) botao = <Botao variante="dis">Repita a mesma senha</Botao>;
  else if (!iguais) botao = <Botao variante="dis">Falta repetir a senha</Botao>;
  else botao = <Botao icone={iconeAntes} iconeDepois={iconeDepois} onClick={aoSalvar}>{rotuloBotao}</Botao>;
  return (
    <Tela rotulo={rotulo}>
      <CabecaDoAcesso titulo={titulo} passo={3} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 16, paddingBottom: 118, paddingLeft: 16, paddingRight: 16 }} {...eventos}>
          <Campo id="senha-nova" nome="senha" rotulo="Nova senha" tipo="password" icone="lock" valor={senha} placeholder="Crie a sua senha" autoComplete="new-password" retorno="next"
            foco={foco === 'senha'} emFoco={emFoco === 'senha'} aoMudar={(v) => setLocal({ senha: v })} />
          <RegrasDaSenha cumpridas={cumpridas} />
          <Campo id="senha-repetir" nome="repetir" rotulo="Repetir a senha" tipo="password" semOlho icone="lock" valor={repetir} placeholder="Digite de novo" autoComplete="new-password" retorno="go"
            foco={foco === 'repetir'} emFoco={emFoco === 'repetir'} conferido={iguais} erro={diferentes ? 'As duas senhas não são iguais.' : null} aoMudar={(v) => setLocal({ repetir: v })} />
        </div>
        {tecladoDesenhado
          ? <TecladoComBarra teclado={{ tipo: 'alfabetico', retorno: emFoco === 'senha' ? 'seguinte' : 'ir', senha: true }} barra={botao} />
          : <BarraDeAcao solida>{botao}</BarraDeAcao>}
      </div>
    </Tela>
  );
}
