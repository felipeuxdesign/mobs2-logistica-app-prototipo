// O teclado do iPhone (PA-10, A06): a peça do sistema que os quadros desenham pra mostrar o que sobe com ele (a barra de
// ação colada nele e o campo em foco à vista: a lei "O teclado nunca cobre a ação"). O protótipo desenha no palco, com
// um campo em foco, como nos quadros: o numérico em telefone, hodômetro e código; o alfabético no resto. No celular de
// verdade não é desenhado: o teclado é o do aparelho (useTeclado().desenha).
// No numérico, as teclas digitam com o clique, pra o caminho andar com o mouse; no código, a sugestão do SMS aparece em
// cima dele e preenche os seis. No alfabético, as teclas são cenário: digita-se no teclado físico. As cores são as do iOS,
// claro e escuro (excecoes.css, "o teclado do iPhone").
import { createContext, useContext, useRef, useState } from 'react';
import { usePassaPorBaixo } from '../casca/passaPorBaixo.js';
import { useLoja } from '../estado/loja.js';

// quem desenha o teclado: o aparelho do palco (e o ?so-app=1 dos testes); no celular de verdade, ninguém
export const TecladoDesenhado = createContext(true);
export const useTecladoDesenhado = () => useContext(TecladoDesenhado);

const segura = (e) => e.preventDefault(); // a tecla não tira o foco do campo

const APAGAR = (
  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8.2 1.5h12.3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8.2L1.5 9Z" />
    <path d="m12 6 5 6m0-6-5 6" />
  </svg>
);
const MAIUSCULA = (
  <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 1.5 18.2 9.6h-4.4V16H6.2V9.6H1.8Z" />
  </svg>
);
const EMOJI = (
  <svg width="27" height="27" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="13.5" cy="13.5" r="11.5" />
    <path d="M8.5 16c1.2 2 2.9 3 5 3s3.8-1 5-3" />
    <path d="M9.6 10.2v1.4m7.8-1.4v1.4" />
  </svg>
);
const MICROFONE = (
  <svg width="18" height="27" viewBox="0 0 18 27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <rect x="5.2" y="1.5" width="7.6" height="15" rx="3.8" />
    <path d="M1.5 12.5a7.5 7.5 0 0 0 15 0M9 20v5.5M5 25.5h8" />
  </svg>
);

const LINHAS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

// o alfabético: a tecla de retorno diz o que faz (ir, seguinte, buscar, retorno); o OK, que acaba a digitação, é a tecla de
// concluir do iPhone, em azul (C-203). Em campo de senha, sem emoji e sem microfone
export function TecladoAlfabetico({ retorno = 'retorno', senha = false }) {
  const letra = (l) => <div key={l} className="tki-k">{l}</div>;
  return (
    <div className="tki" role="img" aria-label="Teclado do iPhone">
      <div className="tki-r">{[...LINHAS[0]].map(letra)}</div>
      <div className="tki-r">{[...LINHAS[1]].map(letra)}</div>
      <div className="tki-r">
        <div className="tki-k f w1">{MAIUSCULA}</div>
        <div className="tki-g" />
        {[...LINHAS[2]].map(letra)}
        <div className="tki-g" />
        <div className="tki-k f w1">{APAGAR}</div>
      </div>
      <div className="tki-r">
        <div className="tki-k f w2">123</div>
        <div className="tki-k sp">espaço</div>
        <div className={retorno === 'OK' ? 'tki-k f w2 ok' : 'tki-k f w2'}>{retorno}</div>
      </div>
      <div className="tk-pe">{!senha && <>{EMOJI}{MICROFONE}</>}</div>
    </div>
  );
}

const LETRAS = { 2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ' };

// o numérico: as teclas digitam com o clique
export function TecladoNumerico({ aoDigito, aoApagar, rotulo = 'Teclado numérico do iPhone' }) {
  const tecla = (n) => (
    <button key={n} type="button" className="tkn-k" onMouseDown={segura} onClick={() => aoDigito?.(String(n))} aria-label={String(n)} tabIndex={-1}>
      {n}
      {LETRAS[n] && <small>{LETRAS[n]}</small>}
    </button>
  );
  return (
    <div className="tkn" role="group" aria-label={rotulo}>
      <div className="tkn-g">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(tecla)}
        <div className="tkn-k v" />
        {tecla(0)}
        <button type="button" className="tkn-k v" onMouseDown={segura} onClick={() => aoApagar?.()} aria-label="Apagar" tabIndex={-1}>{APAGAR}</button>
      </div>
    </div>
  );
}

// a sugestão do SMS, em cima do numérico, no código de 6 dígitos: tocar nela preenche os seis
export function SugestaoDoSms({ codigo, aoTocar }) {
  return (
    <button type="button" className="tkq" onMouseDown={segura} onClick={aoTocar} aria-label={`Preencher o código ${codigo}, das Mensagens`}>
      <small>Das Mensagens</small>
      <b>{codigo}</b>
    </button>
  );
}

// o campo em foco da tela: na foto (o estado parado, o ?so-app=1), o do quadro (local.foco); no fluxo, o do foco de
// verdade. Os campos dizem quem são pelo data-campo (o nome do Campo); os eventos vão no contêiner dos campos
export function useCampoEmFoco(focoDoQuadro) {
  const loja = useLoja();
  const foto = !!loja?.foto;
  const [real, setReal] = useState(null);
  const eventos = {
    onFocus: (e) => { const n = e.target?.dataset?.campo; if (n) setReal(n); },
    onBlur: (e) => { if (e.target?.dataset?.campo) setReal(null); },
  };
  return { emFoco: foto ? (focoDoQuadro ?? null) : real, eventos, foto };
}

// o teclado do campo em foco, no pé, com a barra de ação colada em cima (tkw): o que o campo pede (numérico ou
// alfabético, a tecla de retorno, senha). Tocar na barra não tira o foco do campo: o teclado fica e o botão responde. A
// barra ganha o fio de cima quando o corpo que rola passa por baixo dela, como a barra de ação
export function TecladoComBarra({ teclado, barra, aoDigito, aoApagar }) {
  const ref = useRef(null);
  const porBaixo = usePassaPorBaixo(ref);
  return (
    <div ref={ref} className="tkw">
      <div className={`tkw-b${porBaixo ? '' : ' rp'}`} onMouseDown={segura}>{barra}</div>
      {teclado.tipo === 'numerico'
        ? <TecladoNumerico aoDigito={aoDigito} aoApagar={aoApagar} />
        : <TecladoAlfabetico retorno={teclado.retorno} senha={teclado.senha} />}
    </div>
  );
}
