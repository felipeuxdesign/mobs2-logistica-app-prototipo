// O app do motorista: roda dentro do aparelho e não sabe do palco (PA-01). Recebe o mundo pela porta (mundo.js),
// guarda o estado único (loja.js) e mostra a pilha de telas com a troca da A05.
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { redutor, LojaContexto, topo } from './estado/loja.js';
import { mundo, useMundo } from '../mundo/mundo.js';
import { BarraDeStatus, Indicador } from './casca/casca.jsx';
import { TELAS, refDaEntrada } from './telas/index.js';
import { ligarOMundo } from './estado/acoes.js';
import { ms } from './ds/movimento.js';
import { TecladoDesenhado } from './ds/teclado.jsx';

const cx = (...c) => c.filter(Boolean).join(' ');
const DUR = () => ms('--dur-slow'); // a troca de tela (A05), do token

import { temaDe } from './temas.js';
export { temaDe };

function TelaHost({ e, ativa, despachar }) {
  const def = TELAS[e.tela];
  const setLocal = useCallback((patch) => despachar({ tipo: 'local', id: e.id, patch }), [despachar, e.id]);
  if (!def) return null;
  const C = def.Componente;
  return <C local={e.local} setLocal={setLocal} entrada={e} ativa={ativa} />;
}

// as camadas à vista: a última tela cheia e o que está por cima dela (folhas)
function camadasVisiveis(pilha) {
  let i = pilha.length - 1;
  while (i > 0 && pilha[i].modo === 'folha') i--;
  return pilha.slice(i);
}

// estatico: um estado tocado na coluna do palco (PA-05). É uma foto: não responde ao toque, nada anda sozinho e o
// mundo não chega; só o fluxo anda.
export default function App({ estadoInicial, onMudou, cheio, soApp, estatico = false, material = 'vidro' }) {
  const [estado, despachar] = useReducer(redutor, estadoInicial);
  const estadoRef = useRef(estado);
  estadoRef.current = estado;
  const m = useMundo();

  // a troca de tela: o que sai fica à vista pelo --dur-slow (220 ms), com o movimento
  const [saindo, setSaindo] = useState(null);
  const anterior = useRef(estado.pilha);
  const fimDaTroca = useRef(null);
  useLayoutEffect(() => {
    const antes = anterior.current;
    anterior.current = estado.pilha;
    const mv = estado.movimento;
    if (antes === estado.pilha) return;
    const topoAntes = antes[antes.length - 1];
    const topoAgora = estado.pilha[estado.pilha.length - 1];
    // o estado local de uma tela muda a pilha sem trocar de tela: a troca que estava em curso termina no tempo dela.
    // Antes, essa mudança cancelava o fim da troca, e o que saía (a folha fechada, com o véu) ficava por cima, sem aparecer,
    // segurando o toque (PA-41)
    if (!topoAntes || topoAntes.id === topoAgora.id) return;
    clearTimeout(fimDaTroca.current);
    // uma troca sem movimento encerra na hora a que estava em curso: nada fica por cima da tela nova
    if (!mv || mv === 'nenhum') {
      setSaindo(null);
      return;
    }
    setSaindo({ camadas: camadasVisiveis(antes), mv, novo: topoAgora.id });
    fimDaTroca.current = setTimeout(() => setSaindo(null), DUR());
  }, [estado.pilha, estado.movimento]);
  useEffect(() => () => clearTimeout(fimDaTroca.current), []);

  // conta pra quem está em volta (o endereço e o palco) onde o app está
  useEffect(() => {
    onMudou?.(estado);
  }, [estado, onMudou]);

  // o mundo: os eventos chegam ao app pela porta e viram fatos (acoes.js)
  useEffect(() => (estatico ? undefined : ligarOMundo(() => estadoRef.current, despachar)), []);
  const aparelho = useRef(null);
  useLayoutEffect(() => {
    if (estatico) aparelho.current?.setAttribute('inert', '');
    else aparelho.current?.removeAttribute('inert');
  }, [estatico]);

  // o teclado do aparelho, no celular de verdade (PA-10): aberto, o app fica na altura que sobra acima dele
  // (visualViewport), e a barra de ação e o que está em foco ficam à vista
  useEffect(() => {
    const vv = window.visualViewport;
    const el = aparelho.current;
    if (!cheio || !vv || !el) return undefined;
    const f = () => {
      const aberto = vv.height < window.innerHeight - 150;
      el.classList.toggle('teclado-aberto', aberto);
      el.style.height = aberto ? `${Math.round(vv.height)}px` : '';
      if (aberto) window.scrollTo(0, 0);
    };
    vv.addEventListener('resize', f);
    return () => { vv.removeEventListener('resize', f); el.classList.remove('teclado-aberto'); el.style.height = ''; };
  }, [cheio]);

  // foto: o estado parado no palco ou o aparelho sozinho dos testes (?so-app=1). Nela, o campo em foco é desenhado como
  // no quadro, com o cursor; no fluxo, o campo é o de verdade e o teclado desenhado sobe com o foco (PA-10)
  const api = useMemo(() => ({ estado, despachar, estadoRef, estatico, foto: estatico || !!soApp }), [estado, estatico, soApp]);
  const tema = temaDe(estado.aparencia, m.temaDoCelular);
  const vis = camadasVisiveis(estado.pilha);
  const t = topo(estado);
  const defTopo = TELAS[t.tela];
  const barraClara = defTopo?.barraClara?.(t.local, estado.dia) ?? false;
  const sobreMapa = defTopo?.sobreMapa?.(t.local, estado.dia) ?? false;

  // o que entra e o que sai, com o movimento de cada um (A05, Troca de tela)
  const classeDoNovo = (e) => {
    if (!saindo || e.id !== saindo.novo) return '';
    return { avancar: 'mv-entra-direita', voltar: 'mv-volta-terco', subir: e.modo === 'folha' ? 'entrando-folha' : 'mv-sobe' }[saindo.mv] ?? '';
  };
  const classeDoQueSai = (e) =>
    ({ avancar: 'mv-sai-terco', voltar: 'mv-sai-direita', descer: e.modo === 'folha' ? 'saindo-folha' : 'mv-desce' })[saindo.mv] ?? '';
  const visIds = new Set(vis.map((e) => e.id));
  const fantasmas = saindo ? saindo.camadas.filter((e) => !visIds.has(e.id)) : [];
  const fantasmasPorCima = saindo && (saindo.mv === 'voltar' || saindo.mv === 'descer');
  const renderFantasmas = () =>
    fantasmas.map((e) => (
      <div key={`f-${e.id}`} className={cx('camada', e.modo === 'folha' && 'camada-folha', classeDoQueSai(e))} aria-hidden="true">
        <TelaHost e={e} ativa={false} despachar={() => {}} />
      </div>
    ));

  return (
    <LojaContexto.Provider value={api}>
      {/* o teclado do iPhone é desenhado no aparelho do palco; no celular de verdade, o teclado é o do aparelho (PA-10) */}
      <TecladoDesenhado.Provider value={!cheio}>
      <div ref={aparelho} className={cx('aparelho', cheio && 'cheio', soApp && 'so-app', estatico && 'estatico')} data-tema={tema} data-material={material} data-ref={refDaEntrada(t, estado.dia)}>
        {!fantasmasPorCima && renderFantasmas()}
        {vis.map((e, i) => (
          <div key={e.id} className={cx('camada', e.modo === 'folha' && 'camada-folha', classeDoNovo(e))}>
            <TelaHost e={e} ativa={i === vis.length - 1} despachar={despachar} />
          </div>
        ))}
        {fantasmasPorCima && renderFantasmas()}
        {/* a barra de status desenhada mostra 9:41, fixa, a de mock de aparelho (A04, PA-02): a hora do mundo fica dentro das telas */}
        {!cheio && <BarraDeStatus hora="9:41" rede={m.rede} clara={barraClara} sobreMapa={sobreMapa} />}
        {!cheio && <Indicador clara={barraClara} />}
      </div>
      </TecladoDesenhado.Provider>
    </LojaContexto.Provider>
  );
}
