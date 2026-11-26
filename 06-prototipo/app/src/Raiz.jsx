// A raiz junta as duas coisas separadas (PA-01): o palco (a moldura, o mundo, os caminhos) e o app (o produto).
// O app não sabe do palco: recebe o estado inicial, avisa onde está (onMudou) e lê o mundo pela porta.
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import App, { temaDe } from './app/App.jsx';
import Palco from './palco/Palco.jsx';
import Vitrine from './palco/Vitrine.jsx';
import { mundo } from './mundo/mundo.js';
import { montarReferencia, existe } from './app/estado/referencias.js';
import { sementeDoCaminhoFeliz, sementeDoCenario, comSenha, CENARIOS, pontoDaLinha } from './app/estado/caminhos.js';
import { refDaEntrada } from './app/telas/index.js';
import { topo } from './app/estado/loja.js';
import { criarAndaSozinha, modoDaSimulacao, aplicarModo } from './palco/andaSozinha.js';

const AppMemo = memo(App);
const APARENCIA_INICIAL = 'auto'; // o Automático, com o celular no claro: o app abre no claro, o tema aprovado do desenho (PA-11)
const MATERIAIS = ['vidro', 'solido'];
// sem material no endereço, o do sistema: com menos transparência pedida, onde o navegador conta, o sólido (PA-38)
const PEDE_MENOS_TRANSPARENCIA = '(prefers-reduced-transparency: reduce)';
const doSistema = () => (typeof window.matchMedia === 'function' && window.matchMedia(PEDE_MENOS_TRANSPARENCIA).matches ? 'solido' : 'vidro');

function lerEndereco() {
  const q = new URLSearchParams(window.location.search);
  return {
    ref: q.get('ref'),
    caminho: q.get('caminho'),
    tema: q.get('tema'),
    celular: q.get('celular'), // o tema do celular, que o Automático segue: claro, ou escuro com ?celular=escuro (PA-11)
    soApp: q.get('so-app') === '1',
    palco: q.get('palco') === '1',
    vitrine: q.get('vitrine') === '1',
    material: MATERIAIS.includes(q.get('material')) ? q.get('material') : null, // o vidro ou o sólido (PA-38)
  };
}

// a montagem de partida: a referência do endereço, o cenário pedido ou a semente do caminho feliz
function montagemInicial(end) {
  // o app abre no Automático, e o celular prefere o claro (PA-11); o ?tema= escolhe Claro ou Escuro na Aparência
  const aparencia = ['escuro', 'claro', 'auto'].includes(end.tema) ? end.tema : APARENCIA_INICIAL;
  let m;
  if (end.ref && existe(end.ref)) {
    m = montarReferencia(end.ref, aparencia, CENARIOS.some((c) => c.id === end.caminho) ? end.caminho : null);
    // aberto pelo endereço no palco, o login é o do fluxo: com a senha (PA-20). Com ?so-app=1, é a foto do quadro
    if (end.ref === 'M01-00' && !end.soApp && end.caminho !== 'primeiro-acesso') comSenha(m);
  }
  else if (end.caminho && CENARIOS.some((c) => c.id === end.caminho)) m = sementeDoCenario(end.caminho);
  else m = sementeDoCaminhoFeliz();
  if (!m.estado.aparenciaFixa) m.estado.aparencia = aparencia;
  // o palco do computador abre no 2×; o celular sem palco segue no 1×, mais perto do real (PA-36)
  const computador = !end.soApp && window.innerWidth >= 600;
  m.mundo = { ...m.mundo, temaDoCelular: end.celular === 'escuro' ? 'escuro' : 'claro', ritmo: computador ? 'rapido' : 'normal' };
  return { ...m, parado: null };
}

// o endereço acompanha o app, sem criar entrada nova no histórico (PA-03); o material escolhido vai junto (PA-38)
function escreverEndereco(estado, extra) {
  const q = new URLSearchParams(window.location.search);
  const ref = refDaEntrada(topo(estado), estado.dia);
  if (ref) q.set('ref', ref);
  if (estado.cenario && estado.cenario !== 'feliz') q.set('caminho', estado.cenario);
  else q.delete('caminho');
  // o Automático é o de partida: fica fora do endereço; o Claro e o Escuro vão nele, pra o recarregar não perder a escolha
  if (estado.aparencia === APARENCIA_INICIAL) q.delete('tema');
  else q.set('tema', estado.aparencia ?? 'auto');
  for (const [k, v] of Object.entries(extra ?? {})) (v == null ? q.delete(k) : q.set(k, v));
  const novo = `${window.location.pathname}?${q.toString()}`;
  if (novo !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(null, '', novo);
}

export default function Raiz() {
  const end = useMemo(lerEndereco, []);
  const [montagem, setMontagem] = useState(() => {
    const m = montagemInicial(end);
    mundo.reiniciar(m.mundo);
    return { ...m, chave: 1 };
  });
  const [estadoApp, setEstadoApp] = useState(montagem.estado);
  const [largura, setLargura] = useState(window.innerWidth);
  const percurso = useRef(null); // o percurso guardado, pro Voltar ao fluxo (PA-05)
  // o material: o escolhido (o endereço ou a chave do palco) ou, sem escolha, o do sistema; nada guardado no navegador
  const [escolhido, setEscolhido] = useState(end.material);
  const [sistema, setSistema] = useState(doSistema);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const q = window.matchMedia(PEDE_MENOS_TRANSPARENCIA);
    const f = () => setSistema(q.matches ? 'solido' : 'vidro');
    q.addEventListener?.('change', f);
    return () => q.removeEventListener?.('change', f);
  }, []);
  const material = escolhido ?? sistema;
  const escolhidoRef = useRef(escolhido);
  escolhidoRef.current = escolhido;
  const ultimoEstado = useRef(montagem.estado);
  const andaSozinha = useRef(null); // a simulação que anda sozinha no fluxo (PA-19); nada toca sozinho num estado parado
  if (!andaSozinha.current || andaSozinha.current.chave !== montagem.chave) {
    andaSozinha.current = { chave: montagem.chave, f: montagem.parado || end.soApp ? () => {} : criarAndaSozinha(montagem.estado) };
  }

  useEffect(() => {
    const f = () => setLargura(window.innerWidth);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);

  const onMudou = useCallback(
    (estado) => {
      ultimoEstado.current = estado;
      setEstadoApp(estado);
      andaSozinha.current.f(estado);
      if (!end.soApp && !end.vitrine) escreverEndereco(estado, { material: escolhidoRef.current });
    },
    [end.soApp, end.vitrine],
  );

  // montar o app de novo: uma referência, um cenário, o caminho feliz (o mundo volta junto)
  const montar = useCallback((m, opcoes = {}) => {
    mundo.reiniciar(m.mundo);
    setMontagem((a) => ({ ...m, parado: opcoes.parado ?? null, chave: a.chave + 1 }));
  }, []);

  const acoes = useMemo(
    () => ({
      // tocar num estado: para o app nele, com o caso; guarda o percurso pra voltar (PA-05)
      pararEm(ref) {
        if (!montagem.parado) percurso.current = { estado: ultimoEstado.current, mundo: { ...mundo.estado } };
        const m = montarReferencia(ref, ultimoEstado.current.aparencia, ultimoEstado.current.cenario === 'feliz' ? null : ultimoEstado.current.cenario);
        montar(m, { parado: ref });
      },
      voltarAoFluxo() {
        const p = percurso.current;
        percurso.current = null;
        if (p) montar({ estado: { ...p.estado, movimento: null }, mundo: { ...p.mundo, tocando: false } });
        else montar({ estado: { ...ultimoEstado.current, movimento: null }, mundo: { ...mundo.estado, tocando: false } });
      },
      // tocar numa linha do caminho no painel: o app vai pra ela, no primeiro ponto em que o caminho passa, e segue no fluxo.
      // A M01 recomeça o dia (PA-37): o login do caminho feliz, com o mock do começo, sem recarregar; o tema, o material,
      // o tema do celular e o ritmo ficam (o mundo novo só traz a hora, a rede e o GPS da referência)
      irParaLinha(linha) {
        percurso.current = null;
        const ap = ultimoEstado.current.aparencia;
        const m = linha === 'M01' ? sementeDoCaminhoFeliz() : montarReferencia(pontoDaLinha(linha), ap);
        m.estado.aparencia = ap;
        montar(m);
        // escolhida no painel, a linha segue no fluxo: onde o app espera o mundo, a simulação já anda (PA-19)
        aplicarModo(modoDaSimulacao(m.estado));
      },
      // a chave do material (PA-38): vale na hora, no aparelho inteiro, sem mexer no fluxo; o endereço leva a escolha
      material(valor) {
        setEscolhido(valor);
        escolhidoRef.current = valor;
        if (!end.soApp && !end.vitrine) escreverEndereco(ultimoEstado.current, { material: valor });
      },
      modoEscuro(ligado) {
        // a mesma chave da Aparência do Perfil (PA-11): desligar escolhe Claro; ligar volta ao Automático, que com o
        // celular no escuro é o escuro (com o celular no claro, ligar escolhe Escuro)
        const valor = ligado ? (mundo.estado.temaDoCelular === 'escuro' ? 'auto' : 'escuro') : 'claro';
        // parado num estado, o app é uma foto e o mundo não chega nele (PA-05): o palco monta o mesmo estado de novo, na
        // aparência escolhida, e guarda a escolha no percurso, pra ela seguir na volta ao fluxo
        if (montagem.parado) {
          if (percurso.current) percurso.current = { ...percurso.current, estado: { ...percurso.current.estado, aparencia: valor } };
          const cenario = ultimoEstado.current.cenario === 'feliz' ? null : ultimoEstado.current.cenario;
          montar(montarReferencia(montagem.parado, valor, cenario), { parado: montagem.parado });
          return;
        }
        mundo.emitir({ tipo: 'aparencia', valor });
      },
    }),
    [montagem.parado, montar, end.soApp, end.vitrine],
  );
  // onde o fluxo está: a referência da tela à vista, ou, com um estado parado, a do percurso guardado (o ponto do palco)
  const fluxo = montagem.parado
    ? (percurso.current ? refDaEntrada(topo(percurso.current.estado), percurso.current.estado.dia) : null)
    : refDaEntrada(topo(estadoApp), estadoApp.dia);
  const estadoDoFluxo = montagem.parado ? percurso.current?.estado ?? null : estadoApp;

  const tema = temaDe(estadoApp.aparencia, mundo.estado.temaDoCelular);

  if (end.vitrine) return <Vitrine />;

  const app = (
    <AppMemo key={montagem.chave} estadoInicial={montagem.estado} onMudou={onMudou} estatico={!!montagem.parado} soApp={end.soApp} cheio={!end.soApp && largura < 600} material={material} />
  );

  if (end.soApp) return app;
  return (
    <Palco estado={estadoApp} parado={montagem.parado} acoes={acoes} celular={largura < 600} gaveta={end.palco} tema={tema}
      material={material} fluxo={fluxo} estadoDoFluxo={estadoDoFluxo} chave={montagem.chave}>
      {app}
    </Palco>
  );
}
