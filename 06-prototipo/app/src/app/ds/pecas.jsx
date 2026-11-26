// As peças do app, uma vez cada, com os estados delas (folhas A04 a A07). As telas só usam.
// A marcação e as classes são as dos quadros (estilo/quadro.css), pra a medida ser a do gabarito.
import { forwardRef } from 'react';
import Icone from './Icone.jsx';
import { pessoa } from '../dados/formatos.js';
import { ativoDe } from '../dados/mock.js';

const cx = (...c) => c.filter(Boolean).join(' ');

// texto que não quebra no meio (código, pessoa, número com unidade)
export const Nw = ({ children }) => <span className="nw">{children}</span>;

// texto com os códigos e as pessoas inteiros: cada um num bloco que não quebra (C-84), como o quadro faz
const RE_CODIGO = /(\d{5} - [A-ZÀ-Ú][a-zà-ú]+(?: (?:d[aeo]s? )?[A-ZÀ-Ú][a-zà-ú]+)*|\b[A-Z]{1,8}-\d+[A-Z0-9]*\b)/g;
export function Txt({ children }) {
  if (typeof children !== 'string') return children;
  const partes = children.split(RE_CODIGO);
  if (partes.length === 1) return children;
  return partes.map((p, i) => (i % 2 ? <span key={i} className="nw">{p}</span> : p || null));
}

// ativo em dois blocos que só quebram entre eles (C-84)
export function Ativo({ codigo }) {
  const a = ativoDe(codigo);
  if (!a) return <span className="nw">{codigo}</span>;
  return (
    <span>
      <span className="nw"><span className="nw">{a.codigo}</span> - <span className="nw">{a.placa}</span> -</span>{' '}
      <span className="nw">{`${a.modelo} - ${a.ano}`}</span>
    </span>
  );
}
export const Pessoa = ({ m }) => <span className="nw">{pessoa(m)}</span>;

// botões: principal, secundário, texto, travado (diz o que falta), destrutivo, pequenos do cartão
export const Botao = forwardRef(function Botao(
  { variante = 'pri', icone, iconeDepois, carregando, sm, className, children, onClick, rotulo, estilo, tamanhoIcone, ...resto },
  ref,
) {
  const travado = variante === 'dis';
  const ti = tamanhoIcone ?? (sm ? 20 : 22);
  return (
    <button
      ref={ref}
      type="button"
      className={cx('bt', variante, sm && 'sm', className)}
      aria-disabled={travado || carregando ? 'true' : undefined}
      aria-label={rotulo}
      aria-busy={carregando ? 'true' : undefined}
      onClick={travado || carregando ? undefined : onClick}
      style={estilo}
      {...resto}
    >
      {carregando ? <span className="spin" aria-hidden="true" /> : icone && <Icone nome={icone} tamanho={ti} />}
      {children}
      {iconeDepois && !carregando && <Icone nome={iconeDepois} tamanho={ti} />}
    </button>
  );
});

// o botão só com ícone (voltar, fechar, Mais ações), alvo de 48
export function BotaoIcone({ icone, rotulo, tamanho = 26, mu, onClick, estilo, className }) {
  return (
    <button type="button" className={cx('ib', mu && 'mu', className)} aria-label={rotulo} onClick={onClick} style={estilo}>
      <Icone nome={icone} tamanho={tamanho} />
    </button>
  );
}

// rótulo de grupo, em caixa alta
export const Eyebrow = ({ children, pr, estilo, className }) => (
  <div className={cx('eb', pr && 'pr', className)} style={estilo}>
    {children}
  </div>
);

// etiqueta: com ponto é status; com ícone, informação; contorno é o calculado
export function Etiqueta({ tom = 'ne', ponto, icone, traco, children, estilo }) {
  return (
    <span className={cx('tg', tom)} style={estilo}>
      {ponto && <i />}
      {icone && <Icone nome={icone} tamanho={15} traco={traco} />}
      {children}
    </span>
  );
}

// aviso: informação, atenção, erro, sucesso; o erro diz o que fazer
const ICONE_DO_AVISO = { in: 'info', wa: 'triangle-alert', da: 'circle-alert', ok: 'circle-check' };
export function Aviso({ tom = 'in', icone, children, estilo, papel }) {
  return (
    <div className={cx('nt', tom)} style={estilo} role={papel ?? (tom === 'da' ? 'alert' : 'status')}>
      <Icone nome={icone ?? ICONE_DO_AVISO[tom]} tamanho={20} />
      <div>{children}</div>
    </div>
  );
}

export const Cartao = ({ children, pd, sel, dim, className, estilo, ...resto }) => (
  <div className={cx('cd', pd && 'pd', sel && 'sel', dim && 'dim', className)} style={estilo} {...resto}>
    {children}
  </div>
);

// o poço do ícone da linha
export function Poco({ icone, tom, children, estilo }) {
  return (
    <span className={cx('pc', tom)} style={estilo}>
      {icone ? <Icone nome={icone} tamanho={22} /> : children}
    </span>
  );
}

// a linha de lista: poço, título de 16, apoio de 14 e o fim (hora, etiqueta, rádio, seta)
export function Linha({ poco, titulo, apoio, fim, sel, off, onClick, rotulo, papel, marcado, className, estilo, apoioClasse, desabilitada, embaixo }) {
  const tocavel = !!onClick;
  const Tag = tocavel ? 'button' : 'div';
  return (
    <Tag
      type={tocavel ? 'button' : undefined}
      className={cx('rw1', sel && 'sl', off && 'off', tocavel && 'toque', className)}
      onClick={desabilitada ? undefined : onClick}
      aria-label={rotulo}
      role={papel}
      aria-checked={marcado == null ? undefined : marcado ? 'true' : 'false'}
      aria-disabled={desabilitada ? 'true' : undefined}
      style={embaixo ? { flexWrap: 'wrap', rowGap: 2, ...estilo } : estilo}
    >
      {poco}
      <div className="tx">
        <b><Txt>{titulo}</Txt></b>
        {apoio != null && <span className={apoioClasse ?? ''}><Txt>{apoio}</Txt></span>}
      </div>
      {fim}
      {embaixo && <span className="t-sec" style={{ flex: '0 0 100%', paddingLeft: 54 }}>{embaixo}</span>}
    </Tag>
  );
}

export const Radio = ({ on }) => <span className={cx('rad', on && 'on')} aria-hidden="true" />;
export const Caixa = ({ on }) => (
  <span className={cx('chk', on && 'on')} aria-hidden="true">
    {on && <Icone nome="check" tamanho={16} traco={3} />}
  </span>
);
export const Seta = () => (
  <span className="mu" style={{ display: 'inline-flex' }}>
    <Icone nome="chevron-right" tamanho={22} />
  </span>
);
export const Cadeado = () => (
  <span className="mu" style={{ display: 'inline-flex' }}>
    <Icone nome="lock" tamanho={20} />
  </span>
);

// o chip de escolha (os motivos da troca, a Aparência)
export function Chip({ on, children, onClick, icone }) {
  return (
    <button type="button" className={cx('chc', 'alvo48', on && 'on')} aria-pressed={on ? 'true' : 'false'} onClick={onClick}>
      {on && (
        <span className="tick">
          <Icone nome="check" tamanho={18} traco={2.6} />
        </span>
      )}
      {icone && !on && <Icone nome={icone} tamanho={18} />}
      {children}
    </button>
  );
}

// chave e valor: rótulo à esquerda, valor à direita, inteiro
export function ChaveValor({ itens, estilo }) {
  return (
    <div className="kv" style={estilo}>
      {itens.filter(Boolean).map(([k, v], i) => (
        <div key={i}>
          <span>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}

// progresso por entregas: a não entregue em vermelho no fim da barra
export function Barra({ partes, estilo }) {
  return (
    <div className="bar" style={estilo}>
      {partes.map(([tom, pct], i) => (
        <i key={i} className={tom} style={{ width: `${pct}%` }} />
      ))}
    </div>
  );
}

// as etapas da rota (só nas telas de transição, C-87)
export const ETAPAS = [
  ['pre', 'Pré-rota'],
  ['saida', 'Saída da UO'],
  ['entregas', 'Entregas'],
  ['retorno', 'Retorno'],
  ['encerrada', 'Encerrada'],
];
export function Etapas({ atual, encerrada }) {
  const i = ETAPAS.findIndex(([k]) => k === atual);
  return (
    <nav className="stp" aria-label="Etapas da rota">
      {ETAPAS.map(([k, nome], j) => {
        const feita = encerrada || j < i;
        const cur = !encerrada && j === i;
        return (
          <div key={k} className={cx(feita && 'dn', cur && 'cu')} aria-current={cur ? 'step' : undefined}>
            <span className="d">{feita && <Icone nome="check" tamanho={15} traco={3} />}</span>
            {nome}
          </div>
        );
      })}
    </nav>
  );
}

export const Esqueleto = ({ l, a, estilo }) => <span className="sk" style={{ width: l, height: a, ...estilo }} aria-hidden="true" />;
