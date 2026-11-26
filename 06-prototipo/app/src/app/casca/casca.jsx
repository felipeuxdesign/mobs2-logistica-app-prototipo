// A casca da A04: o que envolve toda tela. A barra de status e o indicador de início são do aparelho (App.jsx),
// por cima de tudo; aqui ficam o quadro da tela, os cabeçalhos, o corpo que rola, a barra de ação, as faixas,
// a folha, o diálogo e o toast. As medidas são as dos quadros (estilo/quadro.css).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icone from '../ds/Icone.jsx';
import { usePassaPorBaixo } from './passaPorBaixo.js';
import { BotaoIcone } from '../ds/pecas.jsx';
import { useLoja } from '../estado/loja.js';

const cx = (...c) => c.filter(Boolean).join(' ');

// o quadro da tela: 390 × 844, a barra de status (vazia: o texto é o do aparelho) e o resto
export function Tela({ children, rotulo, sobreMapa, barraAbsoluta, className, estilo }) {
  return (
    <div className={cx('ph', className)} style={estilo} aria-label={rotulo} role="group">
      <div
        className={cx('sb', 'vazio', sobreMapa && 'on-map')}
        style={barraAbsoluta ? { position: 'absolute', left: 0, right: 0, top: 0 } : undefined}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

// o cabeçalho de 64: voltar (ou fechar), o título numa linha, o subtítulo e a ação. Sem pill de offline: sem rede, o
// sinal é a faixa embaixo do cabeçalho (C-90)
export function Cabecalho({ voltar, fechar, titulo, subtitulo, mais, linha, rotuloTitulo, semVoltar, acao }) {
  return (
    <header className={cx('hd', linha && 'ln')}>
      {!semVoltar && (voltar || fechar) && (
        <BotaoIcone icone={fechar ? 'x' : 'chevron-left'} rotulo={fechar ? 'Fechar' : 'Voltar'} onClick={voltar || fechar} />
      )}
      <div className={cx('tt', semVoltar && 'np')}>
        <h1 aria-label={rotuloTitulo}>{titulo}</h1>
        {subtitulo != null && <span>{subtitulo}</span>}
      </div>
      {mais && <BotaoIcone icone="ellipsis" rotulo="Mais ações" onClick={mais} />}
      {acao}
    </header>
  );
}

// a barra dos passos do primeiro acesso e da recuperação
// os passos do primeiro acesso e da recuperação: o feito em primary, o que falta em --border. O quadro pinta o que falta
// em --surface-sunken, que no escuro fica mais escuro que o fundo e some; o --border fica igual no claro (5 de 255 de
// diferença) e aparece no escuro (revisão do diretor de 23/11/2026, CHANGELOG)
export function Passos({ atual, total = 3 }) {
  return (
    <div style={{ display: 'flex', gap: 6, padding: '0 20px 12px' }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} style={{ flex: 1, height: 4, borderRadius: 'var(--radius-full)', background: i < atual ? 'var(--primary)' : 'var(--border)' }} />
      ))}
    </div>
  );
}

// o corpo: rola por baixo da barra de ação e termina com o respiro da altura dela (C-88)
export function Corpo({ children, estilo, className, rola = true, bdEstilo, bdClasse, scRef }) {
  return (
    <div className={cx('bd', bdClasse)} style={bdEstilo}>
      <div ref={scRef} className={cx('sc', rola && 'rola', className)} style={estilo}>
        {children}
      </div>
    </div>
  );
}

// a barra de ação fixa no pé (notas de construção, "O vidro"): em repouso, sem nada passando por baixo, não tem vidro nem
// sombra (rp); quando o conteúdo rola por baixo dela, vira o painel de vidro, com a borda de rolagem atrás. Quem decide é o
// conteúdo: a barra mede o corpo que rola ao lado dela e vira vidro quando alguma coisa dele passa por trás do painel.
// A sólida (o login e o acesso) faz o mesmo, com o fundo da tela no lugar do vidro.
export function BarraDeAcao({ children, solida, estilo, className }) {
  const ref = useRef(null);
  const porBaixo = usePassaPorBaixo(ref);
  return (
    <div ref={ref} className={cx('dk', solida ? 'so' : 'gl', !porBaixo && 'rp', className)} style={estilo}>
      {children}
    </div>
  );
}
export const LadoALado = ({ children }) => <div className="rw">{children}</div>;

// a faixa da fila: só com registro no aparelho (C-90); o Ver fila abre a fila
// sem rede, o único sinal (C-90): com registro no aparelho, leva à fila; sem registro ainda, vem sem o Ver fila (M10-09)
export function FaixaDaFila({ n, aoVer, texto, estilo }) {
  return (
    <div className="fila" role="status" style={estilo}>
      <Icone nome="cloud-off" tamanho={20} />
      <span className="tx">{texto ?? <><b>{`Sem rede · ${n}`}</b> {n === 1 ? 'registro no aparelho. Sobe quando voltar.' : 'registros no aparelho. Sobem quando voltar.'}</>}</span>
      {aoVer && (
        <button type="button" className="lk alvo48" onClick={aoVer} style={{ border: 0, background: 'none' }}>
          Ver fila
          <Icone nome="chevron-right" tamanho={18} />
        </button>
      )}
    </div>
  );
}

// a barra da pausa: em toda tela da execução enquanto a pausa corre (M16-02)
export function BarraDaPausa({ minutos, tipo, aoRetomar, passou }) {
  return (
    <div className="pz" role="status">
      <Icone nome={passou ? 'clock-alert' : 'coffee'} tamanho={20} />
      <span className="tx">
        <b>{`Em pausa · ${minutos} min`}</b>{` · ${tipo.toLowerCase()}`}
      </span>
      <button type="button" className="btp alvo48" onClick={aoRetomar} style={{ border: 0 }}>
        <Icone nome="play" tamanho={16} />
        Retomar
      </button>
    </div>
  );
}

// a folha de baixo: alça, título com o x, o conteúdo; com véu atrás
// pe: o respiro de 26 no pé (C-152); a folha que rola por dentro põe o respiro no fim da rolagem e passa pe={false}
export function Folha({ titulo, aoFechar, children, estilo, semAlca, rotulo, className, cabeca, pe = true }) {
  const ref = useRef(null);
  const estatico = useLoja()?.estatico;
  useEffect(() => {
    const f = (e) => {
      if (e.key === 'Escape' && aoFechar && !estatico) aoFechar();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [aoFechar]);
  return (
    <div ref={ref} className={cx('sh', className)} style={estilo} role="dialog" aria-modal="true" aria-label={rotulo ?? titulo}>
      {!semAlca && <div className="grip" aria-hidden="true" />}
      {cabeca ?? (
        titulo != null && (
          <div className="shh">
            <h2>{titulo}</h2>
            {aoFechar && <BotaoIcone icone="x" rotulo="Fechar" tamanho={24} mu onClick={aoFechar} />}
          </div>
        )
      )}
      {children}
      {pe && <div className="pe" aria-hidden="true" />}
    </div>
  );
}

export function Veu({ aoTocar, top }) {
  return <div className={cx('scrim', top && 'top')} onClick={aoTocar} aria-hidden="true" />;
}

// o diálogo: só quando a ação não volta atrás ou vira exceção na torre. Fica no meio da tela inteira, na altura e na
// largura, como o alerta do sistema: a conta é da altura da tela (844 no aparelho), nunca do corpo em que ele mora
export function Dialogo({ titulo, children, acoes, rotulo }) {
  const ref = useRef(null);
  const [top, setTop] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const tela = el?.closest('.aparelho'); // a tela inteira do aparelho, também pro diálogo que mora numa camada (M04-03)
    const pai = el?.offsetParent;
    if (!el || !tela || !pai) return;
    // o palco pode encolher o aparelho (scale): a distância medida volta pra medida da tela
    const escala = tela.getBoundingClientRect().height / tela.offsetHeight || 1;
    const acima = (pai.getBoundingClientRect().top - tela.getBoundingClientRect().top) / escala;
    // o meio da tela inteira, (844 menos a altura) / 2, com a altura de antes do vidro: o fio de 1 px em volta saiu com o
    // vidro (A01) e os quadros de 20/11 guardaram o topo em 282 (o diálogo de 278 fica 1 px acima do meio exato)
    setTop(Math.floor((tela.offsetHeight - el.offsetHeight - 2) / 2 - acima));
  });
  return (
    <div ref={ref} className="dlg" role="alertdialog" aria-modal="true" aria-label={rotulo ?? (typeof titulo === 'string' ? titulo : undefined)} style={{ top: top ?? 0, visibility: top == null ? 'hidden' : undefined }}>
      <h2>{titulo}</h2>
      {children}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>{acoes}</div>
    </div>
  );
}

// o toast: confirma sem parar o trabalho; some sozinho em 4 s
export function Toast({ icone = 'circle-check', corIcone = 'var(--success)', titulo, texto, posicao, vidro = true, acao, aoSumir, fixo }) {
  // os 4 s contam de quando o toast aparece, mesmo com a tela redesenhando (o relógio andando)
  const sumir = useRef(aoSumir);
  sumir.current = aoSumir;
  const loja = useLoja();
  const parado = fixo || !!loja?.estatico; // num estado do palco, o toast fica
  useEffect(() => {
    if (parado) return undefined;
    const t = setTimeout(() => sumir.current?.(), 4000);
    return () => clearTimeout(t);
  }, [parado]);
  return (
    // tocar no toast adianta: some na hora (e o que vem depois dele, como a navegação da M06, já vem)
    <div className={cx('toast', vidro ? 'gl' : 'cd', 'mv-toast')} role="status" style={posicao}
      onClick={(e) => { if (!parado && !e.target.closest('button')) sumir.current?.(); }}>
      <span style={{ color: corIcone, display: 'inline-flex' }}>
        <Icone nome={icone} tamanho={24} />
      </span>
      {/* o título é um bloco e o apoio vem embaixo, sempre: o trecho que não quebra (o código, a hora) fica no título (A04) */}
      <div className="tx">
        <div>{titulo}</div>
        {texto && <span>{texto}</span>}
      </div>
      {acao}
    </div>
  );
}

// a barra de status do aparelho: a hora fixa de 9:41 (PA-02), o sinal, o Wi-Fi do iOS e a bateria; sem rede, apagam
export function BarraDeStatus({ hora, rede = true, clara, sobreMapa }) {
  const o = (on) => (rede || on ? 1 : 0.3);
  return (
    <div className={cx('sb', 'barra-global', clara && 'clara', sobreMapa && 'on-map')} aria-label={`${hora}${rede ? '' : ', sem rede'}`} role="img">
      <span>{hora}</span>
      <span className="ico">
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" opacity="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" opacity={o(false)} />
          <rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" opacity={o(false)} />
          <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity={o(false)} />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" aria-hidden="true" opacity={rede ? undefined : 0.35}>
          <path d="M8.5 11.4L6.31 9.21A3.1 3.1 0 0 1 10.69 9.21Z" fill="currentColor" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" />
          <path d="M4.47 7.37A5.70 5.70 0 0 1 12.53 7.37" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M1.78 4.68A9.50 9.50 0 0 1 15.22 4.68" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="16" height="9" rx="2" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

export function Indicador({ clara }) {
  return <div className={cx('hi', 'global', clara && 'clara')} aria-hidden="true" />;
}
