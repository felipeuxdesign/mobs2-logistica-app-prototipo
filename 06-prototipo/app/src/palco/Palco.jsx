// O palco (A09, A10, palco.md): a moldura escura em volta do aparelho. O botão do canto abre o painel (as 17 linhas, em
// "O caminho" e "Fora do caminho", e no pé o Modo escuro e o Material); a coluna do lado
// mostra os quadros da linha em que o app está, na ordem que faz sentido, em grupos e sem número, e, nas telas em que o
// veículo anda, o player da perna (PA-25). Como a do palco do Configurador, que é a referência (revisão de 23/11/2026,
// pedida pelo diretor), a coluna tem a altura do aparelho e o conteúdo fica no meio dela; com muitos quadros, ela rola
// inteira. É moldura, não produto: sempre no escuro (PA-01).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid, Moon, Pause, Layers, Undo2, Wifi } from 'lucide-react';
import { proximaParada } from '../app/estado/dia.js';
import { hora as fmtHora } from '../app/dados/formatos.js';
import { ICONES } from '../app/ds/icones.js';
import { telaDaRef, linhaDaTela, LINHAS } from '../app/estado/quadros.js';
import { LINHAS_DO_CAMINHO, LINHAS_FORA_DO_CAMINHO } from '../app/estado/caminhos.js';
import { topo } from '../app/estado/loja.js';
import { secoesDaLinha, rotuloDoEstado } from './ordemDosEstados.js';
import { mundo, useMundo } from '../mundo/mundo.js';
import { RITMOS, modoDaSimulacao, pernaNoMapa, aplicarModo } from './andaSozinha.js';
import { useSaltoDoDia } from './saltoDoDia.js';
import { ms } from '../app/ds/movimento.js';

const cx = (...c) => c.filter(Boolean).join(' ');
// os ícones do palco: os do app e os que só o palco usa (A09, o pausar da perna e o material)
const DO_PALCO = { ...ICONES, 'chevron-down': ChevronDown, 'layout-grid': LayoutGrid, moon: Moon, pause: Pause, layers: Layers, 'undo-2': Undo2, wifi: Wifi };
const Ic = ({ n, t = 16 }) => {
  const C = DO_PALCO[n];
  return <C size={t} strokeWidth={2} aria-hidden="true" />;
};
const ATUALIZADO = 'Atualizado em 26/11/2026';
// o iPhone 14 (A09, P1): 886 de altura por fora; os botões [lado, topo, altura], contados do topo do aparelho
const ALTURA_DO_APARELHO = 886;
const BOTOES_DO_APARELHO = [['l', 160, 30], ['l', 228, 56], ['l', 300, 56], ['r', 236, 92]];
// a aba do palco no celular: na borda direita, longe do voltar do Safari, que é o gesto da borda esquerda (palco.md)
const LADO_DA_ABA = 'direita';

// a tela do palco: a do estado parado, ou a que está à vista no app
function telaDoPalco(estado, parado) {
  if (parado) return telaDaRef(parado);
  return topo(estado)?.tela ?? 'M01';
}

// tocar no app com um estado parado: o palco pede a volta ao fluxo por um instante (o botão e a frase se acendem)
function usePedidoDoFluxo(parado) {
  const [ativo, setAtivo] = useState(false);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);
  useEffect(() => { if (!parado) setAtivo(false); }, [parado]);
  const pedir = () => {
    if (!parado) return;
    setAtivo(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setAtivo(false), ms('--dur-slow') * 12);
  };
  return { ativo, pedir };
}

// --- o painel: as 17 linhas, na ordem da numeração: as do caminho (um fluxo só, que anda) e, embaixo, as de fora dele
// (o primeiro acesso, a recuperação, o Mais ações, as trocas e a fila), como as consultas do palco do Configurador. A
// linha aberta fica realçada ---
function ListaDeLinhas({ atual, aoEscolher, linhaClasse = 'pl-nv' }) {
  const linha = (codigo) => {
    const on = codigo === atual;
    return (
      <button key={codigo} type="button" className={cx(linhaClasse, on && 'on')} aria-current={on ? 'true' : undefined} onClick={() => aoEscolher(codigo)}>
        <span className="c">{codigo}</span>
        {LINHAS[codigo].nome}
      </button>
    );
  };
  return (
    <>
      <div className="pl-sl"><span className="pl-eb">O caminho</span></div>
      {LINHAS_DO_CAMINHO.map(linha)}
      <div className="pl-sl"><span className="pl-eb">Fora do caminho</span></div>
      {LINHAS_FORA_DO_CAMINHO.map(linha)}
    </>
  );
}

function ModoEscuro({ ligado, aoMudar }) {
  return (
    <div className="pl-mode">
      <Ic n="moon" t={18} />
      Modo escuro
      <button type="button" className={cx('pl-sw', ligado && 'on')} role="switch" aria-checked={ligado ? 'true' : 'false'} aria-label="Modo escuro" onClick={() => aoMudar(!ligado)}>
        <i />
      </button>
    </div>
  );
}

// o material (PA-38): Vidro ou Sólido, um controle de duas opções; vale no aparelho inteiro, na hora
function Material({ valor, aoMudar }) {
  return (
    <div className="pl-mode pl-mat">
      <Ic n="layers" t={18} />
      Material
      <div className="pl-seg" role="radiogroup" aria-label="Material">
        {[['vidro', 'Vidro'], ['solido', 'Sólido']].map(([v, n]) => (
          <button key={v} type="button" role="radio" aria-checked={valor === v ? 'true' : 'false'} className={cx(valor === v && 'on')} onClick={() => aoMudar(v)}>{n}</button>
        ))}
      </div>
    </div>
  );
}

// o pé do painel e da gaveta: o Modo escuro e o Material. O Recomeçar o dia saiu em 23/11/2026, a pedido do diretor:
// tocar em M01 no painel (ou na escolha da tela da gaveta) faz o mesmo, o login com o mock do começo
function PeDoPainel({ acoes, tema, material, classe = 'pl-sf' }) {
  return (
    <div className={classe}>
      <ModoEscuro ligado={tema === 'escuro'} aoMudar={acoes.modoEscuro} />
      <Material valor={material} aoMudar={acoes.material} />
      <div className="pl-upd">{ATUALIZADO}</div>
    </div>
  );
}

// --- a coluna: o título, o lugar fixo da dica e a lista dos quadros da linha, sem número, com o que nasce de outro quadro
// recuado embaixo dele ---
const FRASE_DO_PARADO = 'Um estado é só pra ver. Pra tocar no app, volte ao fluxo.';

function Estados({ linha, parado, fluxo, acoes, pedido, lista }) {
  const secoes = secoesDaLinha(linha);
  const linhaDoEstado = ({ q, recuo }) => {
    const on = parado === q.ref;
    const rotulo = rotuloDoEstado(q);
    return (
      <button key={q.ref} type="button" role="listitem" className={cx('pl-st', on && 'on', recuo && 'recuo')} aria-pressed={on ? 'true' : 'false'}
        aria-label={`${rotulo}, ${q.ref}`} onClick={() => acoes.pararEm(q.ref)} title={q.ref} data-ref={q.ref} data-fluxo={fluxo === q.ref ? '' : undefined}>
        <i />
        <span className="r">{rotulo}</span>
      </button>
    );
  };
  // o estado aberto (ou, no fluxo, o quadro da tela à vista) fica à vista quando a coluna rola; o primeiro de um grupo
  // leva o nome do grupo junto
  useEffect(() => {
    const el = lista.current?.querySelector('.pl-st.on') ?? lista.current?.querySelector('.pl-st[data-fluxo]');
    if (!el) return;
    const primeiro = el.parentElement?.firstElementChild === el;
    const alvo = primeiro ? el.closest('.pl-sec') ?? el : el;
    alvo.scrollIntoView?.({ block: 'nearest' });
  }, [parado, fluxo, linha, lista]);
  return (
    <>
      <div className="pl-cab">
        <div className="pl-eb">Estados desta tela</div>
        <div className="pl-ttl">{linha} · {LINHAS[linha].nome}</div>
        {/* um lugar fixo de 34, como no palco do Configurador: no fluxo, a dica; num estado, o Voltar ao fluxo. Tocar num
            estado não mexe na lista */}
        <div className="pl-topo">
          {parado ? (
            // o estado é uma foto (PA-05): tocar no app parado acende o Voltar ao fluxo, que é onde se volta a tocar. A
            // frase é pro leitor de tela: a descrição do botão e, no pedido, dita uma vez
            <>
              <button type="button" className={cx('pl-back', pedido && 'pede')} onClick={acoes.voltarAoFluxo} aria-describedby="pl-parado">
                <Ic n="undo-2" />
                Voltar ao fluxo
              </button>
              <span id="pl-parado" className="pl-so-leitor">{FRASE_DO_PARADO}</span>
              <span className="pl-so-leitor" role="status">{pedido ? FRASE_DO_PARADO : ''}</span>
            </>
          ) : (
            <div className="pl-hint">no fluxo · toque num estado pra ver</div>
          )}
        </div>
      </div>
      <div ref={lista} className="pl-lista">
        {secoes.length === 1 ? (
          <div className="pl-ls" role="list">{secoes[0].quadros.map(linhaDoEstado)}</div>
        ) : secoes.map((s) => (
          <div key={s.tela} className="pl-sec" role="group" aria-label={s.nome}>
            <div className="pl-eb">{s.nome}</div>
            <div className="pl-ls" role="list">{s.quadros.map(linhaDoEstado)}</div>
          </div>
        ))}
      </div>
    </>
  );
}

// --- o player da perna (revisão de 22/11/2026, pedida pelo diretor): só aparece com o veículo andando no mapa (a saída
// do pátio, a navegação até a parada, a volta à UO, o retorno no meio do dia), como um player de vídeo: pra onde ele vai
// e a hora em que chega, a linha do tempo da perna, que enche até a cerca e acaba nela, o tocar e pausar (também na
// barra de espaço) e a velocidade num botão só (PA-25). Sem o pular, e sem atalho de cerca: o veículo chega sozinho, e o
// 2× encurta a espera (PA-36). Com um estado parado, nada disso aparece, mas o lugar dele fica ---
const VELOCIDADE = { devagar: '0,5×', normal: '1×', rapido: '2×' };
const minuscula = (s) => s.charAt(0).toLowerCase() + s.slice(1);

function Player({ tela, estadoApp, alvo }) {
  const m = useMundo();
  const p = estadoApp.dia ? proximaParada(estadoApp.dia) : null;
  const destino = tela === 'M06' ? 'Saindo pela cerca da UO' : tela === 'M14-06' || !p ? 'Rumo à UO' : `Rumo à parada ${p.n}`;
  // de onde a perna sai: a hora do primeiro desenho dela (aberta no meio, pelo endereço, ela começa dali)
  const inicio = useRef({ alvo: null, hora: 0 });
  if (inicio.current.alvo !== alvo) inicio.current = { alvo, hora: Math.min(m.hora, alvo) };
  const total = alvo - inicio.current.hora;
  const feito = total > 0 ? Math.max(0, Math.min(1, (m.hora - inicio.current.hora) / total)) : 1;
  const tocar = () => (m.tocando ? mundo.pausar() : aplicarModo(modoDaSimulacao(estadoApp)));
  const velocidade = () => {
    const j = RITMOS.findIndex((r) => r.id === m.ritmo);
    mundo.escolherRitmo(RITMOS[(j + 1) % RITMOS.length].id);
    if (m.tocando) aplicarModo(modoDaSimulacao(estadoApp)); // o ritmo novo vale do ponto em que a perna está
  };
  // a barra de espaço toca e pausa, fora dos campos e do app
  const tocarRef = useRef(tocar);
  tocarRef.current = tocar;
  useEffect(() => {
    const f = (e) => {
      if (e.code !== 'Space' || e.repeat) return;
      if (e.target?.closest?.('.aparelho, input, textarea, select, button, [contenteditable="true"]')) return;
      e.preventDefault();
      tocarRef.current();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  const ritmo = RITMOS.find((r) => r.id === m.ritmo) ?? RITMOS[1];
  return (
    <div className="pl-pl" role="group" aria-label={`O veículo no mapa: ${minuscula(destino)}`}>
      <div className="pl-pl-cab">
        <span className="pl-pl-dest">{destino}</span>
        <span className="pl-pl-hora">{`chega ${fmtHora(alvo)}`}</span>
      </div>
      <div className="pl-pl-linha" role="progressbar" aria-label="A perna até a cerca" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(feito * 100)}>
        <i style={{ transform: `scaleX(${feito.toFixed(3)})` }} />
      </div>
      <div className="pl-pl-bt">
        <button type="button" className="pl-play" onClick={tocar} aria-label={m.tocando ? 'Pausar o veículo' : 'Continuar a perna'}>
          <Ic n={m.tocando ? 'pause' : 'play'} t={18} />
        </button>
        <span className="pl-pl-dica">{m.tocando ? 'o espaço pausa' : 'pausado · o espaço continua'}</span>
        <button type="button" className="pl-vel" onClick={velocidade} aria-label={`Velocidade: ${ritmo.nome}. Tocar troca`}>
          {VELOCIDADE[ritmo.id]}
        </button>
      </div>
    </div>
  );
}

// o lugar do player, embaixo da lista, só nas telas em que o veículo anda no mapa (a saída do pátio, a navegação e o
// retorno no meio do dia): nelas ele existe sempre, e o player entra e sai sem mexer na coluna; nas outras, nem o lugar
const TELAS_COM_PERNA = ['M06', 'M08', 'M14-06'];
function Pe({ tela, parado, estadoApp }) {
  useMundo(); // a hora muda a perna
  if (!TELAS_COM_PERNA.includes(tela)) return null;
  const modo = parado ? null : modoDaSimulacao(estadoApp);
  const anda = modo && pernaNoMapa(modo);
  return (
    <div className="pl-pe">
      {anda && (
        <>
          <div className="pl-div" />
          <Player tela={tela} estadoApp={estadoApp} alvo={modo.alvo} />
        </>
      )}
    </div>
  );
}

function Coluna({ estado, parado, fluxo, acoes, pedido, lista }) {
  const tela = telaDoPalco(estado, parado);
  return (
    <>
      <Estados linha={linhaDaTela(tela)} parado={parado} fluxo={fluxo} acoes={acoes} pedido={pedido} lista={lista} />
      <Pe tela={tela} parado={parado} estadoApp={estado} />
    </>
  );
}

// o aviso do salto do dia (PA-35), por 8 s ou até um clique, por cima e sem empurrar nada: no computador, no alto da
// coluna, fora da rolagem dela; no celular, no alto da tela, com a gaveta aberta ou fechada
function AvisoDoSalto({ salto, classe = 'pl-salto-lugar' }) {
  return (
    <div className={classe} aria-live="polite">
      {salto.aviso && (
        <button key={salto.aviso.id} type="button" className="pl-salto" onClick={salto.fechar}>
          {salto.aviso.texto}
        </button>
      )}
    </div>
  );
}

// o aviso some num clique em qualquer lugar (ou em 8 s)
function useFechaNoClique(salto) {
  useEffect(() => {
    if (!salto.aviso) return undefined;
    const f = () => salto.fechar();
    window.addEventListener('pointerdown', f, true);
    return () => window.removeEventListener('pointerdown', f, true);
  }, [salto.aviso, salto.fechar]);
}

// --- o palco no computador ---
function PalcoComputador({ children, estado, parado, fluxo, estadoDoFluxo, acoes, tema, material, chave }) {
  const [aberto, setAberto] = useState(false);
  const [escala, setEscala] = useState(1);
  const pedido = usePedidoDoFluxo(parado);
  const painel = useRef(null);
  const botao = useRef(null);
  const lista = useRef(null);
  const tela = telaDoPalco(estado, parado);
  const salto = useSaltoDoDia(estadoDoFluxo?.dia ?? estado.dia, chave);
  useFechaNoClique(salto);

  // o aparelho cabe na janela; a coluna tem a altura dele, com o conteúdo no meio, e rola inteira quando não cabe
  useLayoutEffect(() => {
    const f = () => setEscala(Math.min(1, (window.innerHeight - 32) / (ALTURA_DO_APARELHO + 16)));
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  // o teclado do palco (palco.md): Esc fecha o painel ou volta ao fluxo; ↑ e ↓ andam nos estados da tela, e o
  // Enter abre o que está em foco. Nada dispara com o foco num campo (do app ou do palco), nem com a tecla que o app já
  // usou (a alça da lista de paradas anda nas alturas com as setas); o espaço é o do player
  useEffect(() => {
    const f = (e) => {
      if (e.defaultPrevented) return;
      if (e.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'Escape') {
        if (aberto) { e.preventDefault(); setAberto(false); botao.current?.focus(); return; }
        if (parado) { e.preventDefault(); acoes.voltarAoFluxo(); }
        return;
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !aberto) {
        const itens = [...(lista.current?.querySelectorAll('.pl-st') ?? [])];
        if (!itens.length) return;
        e.preventDefault();
        const i = itens.indexOf(document.activeElement);
        const marcado = itens.findIndex((x) => x.classList.contains('on'));
        const doFluxo = itens.findIndex((x) => x.hasAttribute('data-fluxo'));
        const de = i >= 0 ? i : marcado >= 0 ? marcado : doFluxo;
        const prox = i < 0 && de >= 0 ? de : Math.max(0, Math.min(itens.length - 1, (de < 0 ? -1 : de) + (e.key === 'ArrowDown' ? 1 : -1)));
        itens[prox].focus();
        itens[prox].scrollIntoView?.({ block: 'nearest' });
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [aberto, parado, acoes]);
  useEffect(() => {
    if (aberto) painel.current?.querySelector('.pl-nv.on, .pl-nv')?.focus();
  }, [aberto]);

  // tocar dentro do painel não fecha ele (revisão do diretor de 23/11/2026): dá pra trocar de linha uma atrás da outra
  // com ele aberto, e a M01 recomeça o dia. Ele fecha no x, no Esc, no botão do canto ou clicando fora
  const escolher = (linha) => acoes.irParaLinha(linha);

  return (
    <div className="palco" data-tema="escuro">
      <button ref={botao} type="button" className="pl-cnr" aria-label={aberto ? 'Fechar o painel do protótipo' : 'Abrir o painel do protótipo'} aria-expanded={aberto ? 'true' : 'false'} onClick={() => setAberto((a) => !a)} style={{ left: 16, top: 16 }}>
        <Ic n="layout-grid" t={20} />
      </button>
      <div className="palco-centro">
        <div className="palco-grupo" style={{ transform: escala < 1 ? `scale(${escala})` : undefined }}>
          <div className="pl-dev" onPointerDown={pedido.pedir}>
            {BOTOES_DO_APARELHO.map(([lado, top, height]) => <i key={`${lado}${top}`} className={`pl-bt ${lado}`} style={{ top, height }} aria-hidden="true" />)}
            <div className="pl-gl">{children}</div>
          </div>
          <AvisoDoSalto salto={salto} />
          <section className="pl-col" aria-label="Estados e o veículo no mapa" style={{ height: ALTURA_DO_APARELHO }}>
            <Coluna estado={estado} parado={parado} fluxo={fluxo} acoes={acoes} pedido={pedido.ativo} lista={lista} />
          </section>
        </div>
      </div>
      {aberto && <div className="pl-fora" onClick={() => setAberto(false)} aria-hidden="true" />}
      <nav ref={painel} className={cx('pl-side', aberto && 'aberto')} aria-label="Painel do protótipo" aria-hidden={aberto ? undefined : 'true'} inert={aberto ? undefined : ''}>
        <div className="pl-sh">
          <div><div className="pl-eb">Protótipo</div><h3>Telas</h3></div>
          <button type="button" className="pl-x" aria-label="Fechar o painel" onClick={() => setAberto(false)}><Ic n="x" t={18} /></button>
        </div>
        <div className="pl-sb">
          <ListaDeLinhas atual={linhaDaTela(tela)} aoEscolher={escolher} />
          <div style={{ height: 40 }} />
        </div>
        <PeDoPainel acoes={acoes} tema={tema} material={material} />
      </nav>
    </div>
  );
}

// --- no celular de verdade: o app em tela cheia; com ?palco=1, a aba e a gaveta (PA-01) ---
function PalcoCelular({ children, estado, parado, fluxo, estadoDoFluxo, acoes, tema, material, gaveta, chave }) {
  const [aberta, setAberta] = useState(false);
  const pedido = usePedidoDoFluxo(parado);
  const lista = useRef(null);
  const linha = linhaDaTela(telaDoPalco(estado, parado));
  const salto = useSaltoDoDia(estadoDoFluxo?.dia ?? estado.dia, chave);
  // as 17 linhas, como o painel do computador: as do caminho e as de fora dele
  const opcoes = [
    ...LINHAS_DO_CAMINHO.map((l) => ({ v: l, n: `${l} · ${LINHAS[l].nome}`, g: 'O caminho' })),
    ...LINHAS_FORA_DO_CAMINHO.map((l) => ({ v: l, n: `${l} · ${LINHAS[l].nome}`, g: 'Fora do caminho' })),
  ];
  const grupos = [...new Set(opcoes.map((o) => o.g))];
  const arrasto = useRef(null);
  // a aba abre puxando da borda dela pra dentro da tela
  const puxou = (dx) => (LADO_DA_ABA === 'direita' ? -dx : dx) > 24;
  return (
    // no celular, tocar no app parado (o toque passa por ele e chega no fundo do palco) abre a gaveta, com o Voltar ao fluxo
    <div className="palco palco-celular" data-tema="escuro" onPointerDown={(e) => { if (parado && gaveta && !aberta && e.target === e.currentTarget) { pedido.pedir(); setAberta(true); } }}>
      {children}
      {gaveta && (
        <button type="button" className={cx('pl-tab', LADO_DA_ABA)} aria-label="Abrir o palco do protótipo" onClick={() => setAberta(true)}
          onPointerDown={(e) => { arrasto.current = e.clientX; e.currentTarget.setPointerCapture?.(e.pointerId); }}
          onPointerUp={(e) => { if (arrasto.current != null && puxou(e.clientX - arrasto.current)) setAberta(true); arrasto.current = null; }} />
      )}
      {/* o aviso do salto do dia, sem a gaveta aberta: em cima do app, some sozinho ou no toque (PA-35) */}
      {gaveta && !aberta && salto.aviso && (
        <div className="pl-salto-cel" aria-live="polite">
          <button type="button" className="pl-salto" onClick={salto.fechar}>{salto.aviso.texto}</button>
        </div>
      )}
      {gaveta && aberta && (
        <>
          <div className="pl-scrim" onClick={() => setAberta(false)} aria-hidden="true" />
          <div className="pl-dr" role="dialog" aria-modal="true" aria-label="Palco do protótipo"
            onPointerDown={(e) => { arrasto.current = e.clientY; }}
            onPointerUp={(e) => { if (arrasto.current != null && e.clientY - arrasto.current > 80) setAberta(false); arrasto.current = null; }}>
            {/* o aviso do salto, no alto da tela, em cima do véu, onde ele fica com a gaveta fechada: a lista não se mexe */}
            <AvisoDoSalto salto={salto} classe="pl-salto-gaveta" />
            <div className="grip" aria-hidden="true" />
            <div className="pl-sh">
              <div><div className="pl-eb">Protótipo</div><h3>App do motorista</h3></div>
              <button type="button" className="pl-x" aria-label="Fechar o palco" onClick={() => setAberta(false)}><Ic n="x" t={20} /></button>
            </div>
            <div className="pl-dsb rola-gaveta">
              <label className="pl-row">
                <Ic n="smartphone" t={18} />
                Tela
                <span className="r">
                  <select value={linha} aria-label="Tela" onChange={(e) => { setAberta(false); acoes.irParaLinha(e.target.value); }}>
                    {grupos.map((g) => (
                      <optgroup key={g} label={g}>
                        {opcoes.filter((o) => o.g === g).map((o) => <option key={o.v} value={o.v}>{o.n}</option>)}
                      </optgroup>
                    ))}
                  </select>
                  <Ic n="chevron-down" t={18} />
                </span>
              </label>
              <div className="pl-tch">
                <div style={{ height: 16 }} />
                <Coluna estado={estado} parado={parado} fluxo={fluxo} acoes={acoes} pedido={pedido.ativo} lista={lista} />
              </div>
              <PeDoPainel acoes={acoes} tema={tema} material={material} classe="pl-dft" />
              <div style={{ height: 40 }} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function Palco(props) {
  return props.celular ? <PalcoCelular {...props} /> : <PalcoComputador {...props} />;
}
