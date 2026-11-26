// Entrada (A06): o campo de 56 com o rótulo em cima e o erro embaixo, a senha (nunca aberta, só no olho, C-93),
// o código de 6 dígitos, as regras da senha e a busca (só com 8 itens ou mais). O teclado é o do iPhone (ds/teclado.jsx).
// O campo em foco (emFoco): na foto (o estado parado no palco, o ?so-app=1 dos testes) ele é desenhado como no quadro, com
// o anel do foco e o cursor (antes do exemplo, ou depois do que já foi digitado); no fluxo, é o campo de verdade, com o foco.
import { useEffect, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { useLoja } from '../estado/loja.js';

const cx = (...c) => c.filter(Boolean).join(' ');

export function Campo({
  rotulo, rotuloLinha, icone, valor, aoMudar, placeholder, foco, erro, ajuda, conferido, soLeitura, area, sufixo,
  tipo = 'text', modoTeclado, id, autoComplete, rotuloAcessivel, inputRef, estiloFd, estiloFi, maxLength, aoEnter, nw, semOlho, pontosSimples,
  emFoco, nome, retorno, erroPequeno,
}) {
  const [aberto, setAberto] = useState(false);
  const senha = tipo === 'password';
  const vazio = !valor;
  const foto = !!useLoja()?.foto;
  const desenhado = emFoco && foto && !soLeitura;
  // no fluxo, o campo que abre em foco (a referência pelo endereço) recebe o foco de verdade
  const proprio = useRef(null);
  const ref = inputRef ?? proprio;
  useEffect(() => { if (emFoco && !foto && !soLeitura) ref.current?.focus({ preventScroll: true }); }, []);
  const inputProps = {
    id, className: 'vl', value: valor ?? '', placeholder, autoComplete, maxLength,
    'aria-label': rotuloAcessivel ?? (typeof rotulo === 'string' ? rotulo : undefined),
    'aria-invalid': erro ? 'true' : undefined,
    inputMode: modoTeclado,
    onChange: (e) => aoMudar?.(e.target.value),
    onKeyDown: (e) => { if (e.key === 'Enter' && aoEnter) aoEnter(); },
    ref,
    'data-campo': nome,
    enterKeyHint: retorno,
  };
  // os pontos da senha, como o quadro desenha (20 de tamanho e 3 de espaço; ou simples, como a troca de motorista)
  const pontos = '•'.repeat((valor ?? '').length);
  const conteudoDesenhado = vazio
    ? <span className="ph-t"><span className="caret" />{placeholder}</span>
    : <span className="vl">{senha ? (pontosSimples ? pontos : <span style={{ letterSpacing: 3, fontSize: 20 }}>{pontos}</span>) : valor}<span className="caret" /></span>;
  return (
    <div className="fd" style={estiloFd}>
      {rotuloLinha ?? (rotulo != null && <label htmlFor={id}>{rotulo}</label>)}
      {/* a caixa inteira (56) é o alvo: tocar fora do texto põe o cursor no campo */}
      <div className={cx('fi', (foco || desenhado) && 'fc', erro && 'err', soLeitura && 'ro', area && 'ta')} style={estiloFi}
        onMouseDown={(e) => { if (soLeitura || e.target.closest('input, textarea, button')) return; const c = e.currentTarget.querySelector('input, textarea'); if (c) { e.preventDefault(); c.focus(); } }}>
        {icone && <Icone nome={icone} tamanho={20} />}
        {soLeitura ? (
          <span className="vl">{nw ? <span className="nw">{valor}</span> : valor}</span>
        ) : desenhado ? (
          conteudoDesenhado
        ) : area ? (
          <textarea {...inputProps} rows={3} />
        ) : senha ? (
          <input {...inputProps} type={aberto ? 'text' : 'password'} className={cx('vl', !aberto && !vazio && !pontosSimples && 'pontos')} />
        ) : (
          <input {...inputProps} type={tipo} />
        )}
        {conferido && (
          <span style={{ color: 'var(--success)', display: 'inline-flex' }} aria-label="Conferido" role="img">
            <Icone nome="circle-check" tamanho={22} />
          </span>
        )}
        {senha && !semOlho && (
          // o olho diz como a senha está: riscado com ela escondida, aberto com ela à mostra (revisão do diretor de
          // 23/11/2026; o quadro desenha o olho aberto com a senha escondida, CHANGELOG)
          <button type="button" className="olho" aria-label={aberto ? 'Esconder a senha' : 'Mostrar a senha'} aria-pressed={aberto ? 'true' : 'false'} onClick={() => setAberto((a) => !a)}>
            <Icone nome={aberto ? 'eye' : 'eye-off'} tamanho={22} />
          </button>
        )}
        {sufixo}
      </div>
      {ajuda && <span className="hp">{ajuda}</span>}
      {erro && typeof erro !== 'boolean' && (
        erroPequeno ? (
          // o aviso que vale pra mais de um campo (usuário ou senha que não conferem): o ícone de 16, o texto inteiro
          <span className="er" role="alert"><Icone nome="circle-alert" tamanho={16} traco={2} />{erro}</span>
        ) : (
          <span className="er" role="alert">
            <Icone nome="circle-alert" tamanho={18} />
            <span>{erro}</span>
          </span>
        )
      )}
    </div>
  );
}

// o código de 6 dígitos: vazio com o cursor, digitando, conferido, errado
export function Codigo({ digitos, estado, rotulo = 'Código de 6 dígitos' }) {
  const cursor = !estado ? digitos.length : -1;
  return (
    <div className="otp" role="group" aria-label={`${rotulo}: ${digitos.length} de 6`}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={cx(i === cursor && 'fc', estado === 'ok' && 'ok', estado === 'erro' && 'err')}>
          {digitos[i] ?? (i === cursor ? <span className="caret" style={{ height: 28 }} /> : null)}
        </div>
      ))}
    </div>
  );
}

// o teclado do código: do app, teclas de 56, o zero no meio e o apagar à direita
// as cinco regras da senha (a política do M2): marcam enquanto a pessoa digita; o âmbar conta as que faltam
export const REGRAS = [
  ['Pelo menos 8 caracteres', (s) => s.length >= 8],
  ['Uma letra maiúscula', (s) => /[A-ZÀ-Ý]/.test(s)],
  ['Uma letra minúscula', (s) => /[a-zà-ÿ]/.test(s)],
  ['Um número', (s) => /\d/.test(s)],
  ['Um caractere especial', (s) => /[^A-Za-zÀ-ÿ0-9\s]/.test(s)],
];
export const regrasCumpridas = (s) => REGRAS.map(([, f]) => f(s ?? ''));

export function RegrasDaSenha({ cumpridas }) {
  const n = cumpridas.filter(Boolean).length;
  const forte = n === REGRAS.length;
  return (
    <div className="cd" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }} aria-live="polite">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="t-sec" style={{ color: 'var(--foreground)' }}>{forte ? 'Senha forte' : `${n} de 5 regras`}</span>
      </div>
      <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
        {REGRAS.map((_, i) => (
          <i key={i} style={{ flex: 1, height: 6, borderRadius: 'var(--radius-full)', background: i < n ? (forte ? 'var(--success)' : 'var(--warning)') : 'var(--surface-sunken)' }} />
        ))}
      </div>
      <div className="gap4" style={{ gap: 6 }}>
        {REGRAS.map(([nome], i) => (
          <div key={nome} className="row" style={{ gap: 10, color: cumpridas[i] ? 'var(--success-fg)' : 'var(--muted-foreground)', font: '400 15px/22px Inter, system-ui, sans-serif' }}>
            <span style={{ color: cumpridas[i] ? 'var(--success)' : 'var(--subtle-foreground)', display: 'inline-flex' }}>
              <Icone nome={cumpridas[i] ? 'circle-check' : 'circle'} tamanho={20} />
            </span>
            {nome}
          </div>
        ))}
      </div>
    </div>
  );
}

// a busca: só aparece com 8 itens ou mais (C-92)
// com o cursor desenhado (a referência parada, como o quadro), o campo mostra o texto e o cursor; o toque abre o campo
export function Busca({ valor, aoMudar, placeholder, foco, rotulo, cursorDesenhado, aoTocar, nome }) {
  if (cursorDesenhado) {
    return (
      <div className={cx('se', foco && 'fc')} onClick={aoTocar} role="searchbox" aria-label={rotulo ?? placeholder} tabIndex={0}>
        <Icone nome="search" tamanho={20} />
        <span className="vl">{valor}<span className="caret" /></span>
      </div>
    );
  }
  return (
    <div className={cx('se', foco && 'fc')} onMouseDown={(e) => { if (e.target.closest('input, button')) return; const c = e.currentTarget.querySelector('input'); if (c) { e.preventDefault(); c.focus(); } }}>
      <Icone nome="search" tamanho={20} />
      <input className="vl" value={valor} placeholder={placeholder} aria-label={rotulo ?? placeholder} onChange={(e) => aoMudar(e.target.value)} autoFocus={foco}
        data-campo={nome} enterKeyHint="search" />
    </div>
  );
}
