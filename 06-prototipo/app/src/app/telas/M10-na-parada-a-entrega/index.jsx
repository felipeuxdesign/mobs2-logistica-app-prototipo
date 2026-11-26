// M10 · Registrar entrega: os pedidos por fazer da parada já marcados (desmarca a que não foi), um canhoto por pedido e o
// nome com a assinatura de quem recebeu (C-141, C-142, C-143). Cada vaga de canhoto diz o pedido; a câmera diz de qual
// pedido é e, depois do Usar a foto, abre a do próximo sem canhoto (PA-30), que mostra o que ficou: a miniatura do canhoto
// guardado e a linha do guardado (M10-13, C-158); fechar a câmera no meio volta pro formulário com as fotos já tiradas
// (M10-03). Cada canhoto tem a sua foto, pela ordem do pedido na parada (PA-39). Depois do último canhoto, a folha Quem recebeu abre sozinha, com o nome (obrigatório,
// 3 letras ou mais, sem documento) e o papel (M10-04 a M10-06). O botão diz o que falta e quantas registra. Com um
// desmarcado, a parcial registra os outros e abre a não-entrega dele (M10-10); com nenhum marcado, o botão abre a
// não-entrega da parada inteira (M10-11). Sem rede, grava no aparelho com a hora do registro (M10-12), com a faixa sem rede
// sem o Ver fila (C-90, C-150). Vibra ao confirmar o canhoto e ao registrar (PA-12). Sem observação (C-122).
import { useEffect, useRef } from 'react';
import { Tela, Cabecalho, Veu, Folha, Toast, FaixaDaFila, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Caixa } from '../../ds/pecas.jsx';
import Icone from '../../ds/Icone.jsx';
import { Campo } from '../../ds/campos.jsx';
import { TecladoAlfabetico, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { Camera, Miniatura, LugarVazio, PapelDaAssinatura, TRACO_DO_QUADRO } from '../../ds/evidencia.jsx';
import { useApp } from '../../estado/acoes.js';
import { useMundo } from '../../../mundo/mundo.js';
import { registrarEntregas, horaDoMock } from '../../estado/registros.js';
import { paradaDe } from '../../dados/mock.js';
import { hora as fmtHora, mb, seg } from '../../dados/formatos.js';
import { ms } from '../../ds/movimento.js';

const vibrar = (p) => { try { navigator.vibrate?.(p); } catch { /* o computador não vibra */ } };
// a hora e o tamanho de cada canhoto e a hora da assinatura, nas paradas que os quadros mostram (app.json, comprovante: a 9
// e a 10): no caminho, a foto leva essa hora, e o relógio anda até ela; nas outras, a hora do relógio (PA-09)
const doMock = (n) => paradaDe(n).comprovante ?? null;
const horaDoCanhoto = (n, pedido, agora) => Math.max(agora, doMock(n)?.canhotos?.[pedido] ? seg(doMock(n).canhotos[pedido].hora) : 0);
const tamanhoDoCanhoto = (n, pedido) => doMock(n)?.canhotos?.[pedido]?.mb ?? 1.2;
const horaDaAssinatura = (n, agora) => Math.max(agora, doMock(n)?.assinatura ? seg(doMock(n).assinatura) : 0);
// o nome tem 3 letras ou mais (C-143)
export const nomeValido = (nome) => (nome ?? '').replace(/[^\p{L}]/gu, '').length >= 3;
// o que falta, no botão: o verbo concorda com o primeiro que falta ("Faltam os canhotos e a assinatura", "Falta 1 canhoto e
// a assinatura", "Falta a assinatura")
function oQueFalta(faltamC, marcados, faltaA) {
  const c = faltamC === 0 ? null
    : faltamC === marcados ? (marcados > 1 ? ['Faltam', 'os canhotos'] : ['Falta', 'o canhoto'])
      : faltamC === 1 ? ['Falta', '1 canhoto'] : ['Faltam', `${faltamC} canhotos`];
  if (c && faltaA) return `${c[0]} ${c[1]} e a assinatura`;
  if (c) return `${c[0]} ${c[1]}`;
  return 'Falta a assinatura';
}
const registrarN = (k) => (k === 1 ? 'Registrar 1 entrega' : `Registrar ${k} entregas`);

export default function M10({ local, setLocal }) {
  const app = useApp();
  const m = useMundo();
  const dia = app.dia;
  const n = local.n ?? 9;
  const mp = paradaDe(n);
  const p = dia.paradas.find((x) => x.n === n);
  // o Registrar mesmo assim (M09-04): as entregas que o embarcado fechou, sem evidência, ganham o canhoto e a assinatura
  const abertas = p.entregas.filter((e) => !e.desfecho || (local.mesmoAssim && e.origem === 'embarcado'));
  const { desmarcados = [], canhotos = {}, assinatura = null, camera = null, folha = false, nome = '', tracos = [], offline = null, foco = null } = local;
  const marcados = abertas.filter((e) => !desmarcados.includes(e.pedido)).map((e) => e.pedido);
  const semCanhoto = marcados.filter((pd) => canhotos[pd] == null);
  const sai = useRef(null);
  const segue = useRef(null);
  useEffect(() => () => clearTimeout(sai.current), []);
  // como a câmera abre (C-158): pela emenda, com o voo da foto e o foco no título; de volta da foto aberta, com o foco na
  // miniatura. Vale pra uma abertura só: depois que ela aparece, a câmera abre como sempre
  const chegada = useRef(null);
  useEffect(() => { chegada.current = null; });
  // o teclado do nome (PA-32): no palco, o alfabético desenhado, com o OK (C-203); no celular, o do aparelho, que mostra a
  // tecla de concluir pelo enterKeyHint done (no iPhone, o OK azul)
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoNoNome = folha && desenha && emFoco === 'nome';

  // a folha Quem recebeu: na 1ª parada do dia, em branco; no palco do computador, da 2ª em diante, com o nome e o traço
  // prontos (PA-31); no celular sem o palco, sempre em branco (é onde se testa com gente)
  const jaRegistrou = dia.paradas.some((x) => x.n !== n && x.entregas.some((e) => e.desfecho === 'entregue' && e.origem === 'app'));
  const abrirFolha = (extra = {}) => {
    const pronto = desenha && jaRegistrou && !nome && !tracos.length;
    setLocal({ ...extra, folha: true, ...(pronto ? { nome: mp.recebedor ?? '', tracos: [TRACO_DO_QUADRO] } : {}) });
  };
  const alternar = (pd) => {
    const fora = desmarcados.includes(pd);
    // desmarcar um pedido tira a vaga dele, e a foto, se já tinha (C-142)
    const c = { ...canhotos };
    if (!fora) delete c[pd];
    setLocal({ desmarcados: fora ? desmarcados.filter((x) => x !== pd) : [...desmarcados, pd], canhotos: c });
  };
  // a foto de cada canhoto (PA-39): pela ordem do pedido na parada, o 1º usa a primeira, o 2º a segunda, e assim alternando;
  // desmarcar um pedido não muda a foto dos outros
  const fotoDoCanhoto = (pd) => (p.entregas.findIndex((e) => e.pedido === pd) % 2 ? 'canhoto2' : 'canhoto');
  // o título da conferência diz o pedido (M10-02)
  const tituloDaConferencia = (pd) => `Canhoto ${marcados.indexOf(pd) + 1} de ${marcados.length} · ${pd}`;
  // a câmera emenda (PA-30): depois do Usar a foto, a do próximo pedido sem canhoto, mostrando o que ficou (M10-13, C-158);
  // sem nenhum, a folha Quem recebeu. O toque leve diz que a foto ficou (regra 14)
  const usarAFoto = (pd, h) => {
    vibrar(30);
    const c = { ...canhotos, [pd]: h };
    const proximo = marcados.find((x) => c[x] == null);
    if (proximo) {
      chegada.current = { voo: { cena: fotoDoCanhoto(pd), titulo: <>{`Canhoto ${marcados.indexOf(pd) + 1} de ${marcados.length} · `}<span className="nw">{pd}</span></>, dica: 'A assinatura e a data aparecem?', apoio: 'Se ficou tremida ou cortada, tire outra' }, focar: 'titulo' };
      setLocal({ canhotos: c, camera: { pedido: proximo, guardado: pd } });
    }
    else if (!assinatura) abrirFolha({ canhotos: c, camera: null });
    else setLocal({ canhotos: c, camera: null });
  };
  const registrar = () => {
    // a hora do fato: a do mock pra esta parada no caminho feliz, nunca antes do relógio
    const h = Math.max(app.agora(), horaDoMock(n, 'registro'));
    app.fato(h);
    const rede = app.rede();
    const d = registrarEntregas(app.dia, n, marcados, h, rede, { recebedor: assinatura?.nome ?? null, canhotos, assinatura: assinatura?.hora ?? null });
    app.mudarDia(() => d);
    // as paradas puladas (PA-21) e a última parada: o relógio vai pra saída (a da última pulada, ou o fim das entregas)
    const ate = d.pulouAte ?? (d.etapa === 'retorno' ? d.retornoInicio : null);
    if (ate != null) setTimeout(() => app.fato(ate), 0);
    vibrar([30, 40, 30]);
    const fechou = d.paradas.find((x) => x.n === n).entregas.every((e) => e.desfecho);
    const falta = abertas.find((e) => desmarcados.includes(e.pedido));
    const seguir = () => {
      // a parcial abre a não-entrega do pedido que ficou de fora; fechar ela no meio volta pra parada (M09-01)
      if (falta) app.substituir('M09', 'M11', { n, pedido: falta.pedido }, 'avancar');
      else if (d.etapa === 'retorno') app.substituir('M04', 'M12', {});
      else app.substituir('M04', 'M07', { toast: { tipo: 'entrega', k: marcados.length, n, fechou } }, 'descer');
    };
    if (!rede) {
      setLocal({ offline: h });
      segue.current = seguir;
      sai.current = setTimeout(seguir, ms('--dur-slow') * 9);
    } else seguir();
  };

  // a câmera do canhoto (M10-01), a foto parada pra conferir (M10-02), a foto aberta pela miniatura (M10-08) e a câmera do
  // próximo, que mostra o que ficou (M10-13). Cada uma monta de novo: a foto abre em 1, e o voo é só da emenda
  if (camera) {
    const pd = camera.pedido;
    const i = marcados.indexOf(pd);
    const titulo = `Canhoto ${i + 1} de ${marcados.length}`;
    const vem = chegada.current;
    if (camera.modo === 'conferir') {
      const rotulo = tituloDaConferencia(pd);
      return (
        <Tela rotulo={rotulo} barraAbsoluta>
          <Camera key={`conferir-${pd}`} modo="conferir" cena={fotoDoCanhoto(pd)} titulo={<>{`${titulo} · `}<span className="nw">{pd}</span></>} rotulo={rotulo} dica="A assinatura e a data aparecem?" apoio="Se ficou tremida ou cortada, tire outra"
            aoFechar={() => setLocal({ camera: null })} aoTirarOutra={() => setLocal({ camera: { pedido: pd } })}
            aoUsar={() => usarAFoto(pd, camera.h ?? horaDoCanhoto(n, pd, app.agora()))} />
        </Tela>
      );
    }
    if (camera.modo === 'aberta') {
      // o x volta pra onde ela abriu: a câmera do próximo, como estava (volta), ou o formulário
      const fechar = () => {
        if (camera.volta) { chegada.current = { focar: 'miniatura' }; setLocal({ camera: camera.volta }); } else setLocal({ camera: null });
      };
      return (
        <Tela rotulo={`Canhoto · ${pd}`} barraAbsoluta>
          <Camera key={`aberta-${pd}`} modo="aberta" cena={fotoDoCanhoto(pd)} titulo={<>{'Canhoto · '}<span className="nw">{pd}</span></>} rotulo={`Canhoto · ${pd}`} dica={`Tirada às ${fmtHora(canhotos[pd])} · ${mb(tamanhoDoCanhoto(n, pd))}`} apoio="A foto nova troca esta"
            aoFechar={fechar} aoTirarOutra={() => setLocal({ camera: { pedido: pd } })} />
        </Tela>
      );
    }
    // a emenda (M10-13): depois do Usar a foto, com o canhoto guardado; aberta pelo Fotografar o canhoto ou pelo Tirar outra,
    // a câmera vem sem ele (M10-01)
    const gd = camera.guardado && canhotos[camera.guardado] != null ? camera.guardado : null;
    const guardado = gd && { cena: fotoDoCanhoto(gd), pedido: gd, aoAbrir: () => setLocal({ camera: { pedido: gd, modo: 'aberta', volta: camera } }) };
    return (
      <Tela rotulo={titulo} barraAbsoluta>
        <Camera key={`camera-${pd}`} cena={fotoDoCanhoto(pd)} titulo={titulo} guia={[56, 168, 334, 560]} dicaTopo={116}
          dica={gd ? <>{'Agora, o canhoto do '}<span className="nw">{pd}</span></> : <>{'Enquadre o canhoto do '}<span className="nw">{pd}</span></>}
          apoio="A assinatura e a data têm que aparecer" guardado={guardado}
          // o leitor de tela, na emenda e até o disparo, diz o que ficou e o que vem (regra 16)
          rotuloTitulo={gd ? `Canhoto do ${gd} guardado. Agora, o canhoto do ${pd}.` : undefined}
          voo={gd ? vem?.voo : undefined} focar={vem?.focar}
          aoFechar={() => setLocal({ camera: null })} aoDisparar={() => { const h = horaDoCanhoto(n, pd, app.agora()); app.fato(h); setLocal({ camera: { pedido: pd, modo: 'conferir', h } }); }} />
      </Tela>
    );
  }

  const nenhuma = marcados.length === 0;
  const faltaA = !assinatura;
  let botao;
  // gravado no aparelho (M10-12): a tela segue sozinha; o toque só adianta
  if (offline != null) botao = <Botao icone="check" onClick={() => { clearTimeout(sai.current); (segue.current ?? (() => app.substituir('M04', 'M07', {}, 'descer')))(); }}>{registrarN(marcados.length)}</Botao>;
  // nenhuma marcada: a não-entrega da parada inteira, sem canhoto e sem assinatura (M10-11, C-141)
  else if (nenhuma) {
    const varias = abertas.length > 1;
    botao = <Botao onClick={() => app.substituir('M09', 'M11', varias ? { n, parada: true } : { n, pedido: abertas[0]?.pedido }, 'avancar')}><span>{'Abrir a '}<span className="nw">não-entrega</span>{varias ? ` das ${abertas.length}` : ''}</span></Botao>;
  } else if (semCanhoto.length || faltaA) botao = <Botao variante="dis">{oQueFalta(semCanhoto.length, marcados.length, faltaA)}</Botao>;
  else if (desmarcados.length) botao = <Botao icone="check" onClick={registrar}><span>{`Registrar ${marcados.length} e abrir a `}<span className="nw">não-entrega</span></span></Botao>;
  else botao = <Botao icone="check" onClick={registrar}>{registrarN(marcados.length)}</Botao>;

  const pronto = !nenhuma && !semCanhoto.length && !faltaA;
  const miniaturaDoCanhoto = (pd) => (
    <Miniatura key={pd} foto={fotoDoCanhoto(pd)} rotulo={<span className="nw">{pd}</span>} rotuloAcessivel={`Canhoto do ${pd}`} apoio={`Canhoto · ${fmtHora(canhotos[pd])} · ${mb(tamanhoDoCanhoto(n, pd)).replace(/ /g, ' ')}`} aoTocar={() => setLocal({ camera: { pedido: pd, modo: 'aberta' } })} />
  );
  const miniaturaDaAssinatura = assinatura && (
    <Miniatura foto={assinatura.tracos ? null : 'assinatura'} traco={assinatura.tracos ? { viewBox: '30 120 300 100', caminhos: assinatura.tracos } : null} rotulo={assinatura.nome} rotuloAcessivel={`Assinatura de ${assinatura.nome}`} apoio={`Assinatura · ${fmtHora(assinatura.hora)}`} />
  );
  const usarAssinatura = () => { const h = horaDaAssinatura(n, app.agora()); app.fato(h); setLocal({ folha: false, foco: null, assinatura: { hora: h, tracos, nome: nome.trim() } }); };
  let botaoDaFolha;
  if (!nomeValido(nome)) botaoDaFolha = <Botao variante="dis">Falta o nome</Botao>;
  else if (!tracos.length) botaoDaFolha = <Botao variante="dis">Falta a assinatura</Botao>;
  else botaoDaFolha = <Botao icone="check" onClick={usarAssinatura}>Usar a assinatura</Botao>;

  return (
    <Tela rotulo="Registrar entrega">
      <Cabecalho fechar={() => app.voltar()} titulo="Registrar entrega" subtitulo={`Parada ${n} · ${mp.nome}`} />
      {/* sem rede e sem registro na fila ainda: a faixa sem o Ver fila (M10-12, C-90) */}
      {!m.rede && <FaixaDaFila estilo={{ padding: '12px 16px' }} texto={<><b>Sem rede.</b> O registro fica no aparelho e sobe quando a rede voltar.</>} />}
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
          <Eyebrow>Entregues nesta parada</Eyebrow>
          <div className="cd"><div className="ls" role="group" aria-label="Entregues nesta parada">
            {abertas.map((e) => {
              const i = p.entregas.indexOf(e);
              const on = !desmarcados.includes(e.pedido);
              return <Linha key={e.pedido} titulo={e.pedido} apoio={`Entrega ${i + 1} de ${p.entregas.length}`} fim={<Caixa on={on} />} papel="checkbox" marcado={on} rotulo={`${e.pedido}, entregue`} onClick={() => alternar(e.pedido)} />;
            })}
          </div></div>
          <div className="t-sec" style={{ margin: '-6px 4px 0' }}>
            {nenhuma
              ? <span style={{ color: 'var(--warning-fg)' }}>{abertas.length > 1 ? `Nenhuma marcada. As ${abertas.length} vão pra ` : 'Não marcada. A entrega vai pra '}<span className="nw">não-entrega</span>, sem canhoto e sem assinatura.</span>
              : desmarcados.length
                ? <span style={{ color: 'var(--warning-fg)' }}>{`${desmarcados.length === 1 ? '1 entrega vai' : `${desmarcados.length} entregas vão`} pra `}<span className="nw">não-entrega</span> depois deste registro.</span>
                : abertas.length === 1 ? 'Desmarque se não foi entregue.' : 'Desmarque a que não foi entregue.'}
          </div>
          {/* pronto (os canhotos, o nome e a assinatura), o comprovante: uma miniatura por canhoto e a da assinatura */}
          {!nenhuma && (pronto || (desmarcados.length && !semCanhoto.length && assinatura)) ? (
            <>
              <Eyebrow>Comprovante</Eyebrow>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {marcados.map(miniaturaDoCanhoto)}
                {miniaturaDaAssinatura}
              </div>
            </>
          ) : !nenhuma && (
            <>
              <Eyebrow>Canhoto · um por pedido</Eyebrow>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {marcados.map((pd) => (canhotos[pd] != null ? miniaturaDoCanhoto(pd) : (
                  <div key={pd} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button type="button" className="toque" aria-label={`Fotografar o canhoto do ${pd}`} onClick={() => setLocal({ camera: { pedido: pd } })}
                      style={{ height: 88, gap: 2, borderRadius: 'var(--radius-md)', background: 'var(--surface-muted)', boxShadow: 'inset 0 0 0 1.5px var(--border-strong)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', width: '100%', border: 0, padding: 0 }}>
                      <span style={{ color: 'var(--primary)' }}><Icone nome="camera" tamanho={28} /></span>
                    </button>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <b style={{ font: '600 15px/20px Inter, system-ui, sans-serif' }}><span className="nw">{pd}</span></b>
                      <span className="t-sec" style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500, color: 'var(--primary)' }}>Fotografar o canhoto</span>
                    </div>
                  </div>
                )))}
              </div>
              <Eyebrow>Quem recebeu</Eyebrow>
              {assinatura ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{miniaturaDaAssinatura}</div>
              ) : (
                <LugarVazio icone="signature" titulo="Coletar o nome e a assinatura" apoio="Quem recebeu escreve e assina na tela" altura={104} onClick={() => abrirFolha()} />
              )}
            </>
          )}
        </div>
        <BarraDeAcao>{botao}</BarraDeAcao>
        {offline != null && (
          <Toast icone="cloud-off" corIcone="var(--warning)" titulo="Entrega registrada no aparelho" texto={`Sobe quando a rede voltar · vale a hora do registro, ${fmtHora(offline)}`} posicao={{ bottom: 110 }} fixo />
        )}
        {folha && (
          <>
            <Veu aoTocar={() => setLocal({ folha: false, foco: null })} />
            {/* com o teclado, a folha sobe com ele e mostra só o campo; o OK fecha o teclado e devolve o papel (M10-05) */}
            <Folha titulo="Quem recebeu" aoFechar={() => setLocal({ folha: false, foco: null })} className="mv-sobe-folha" pe={!tecladoNoNome} estilo={tecladoNoNome ? { bottom: 299 } : undefined}>
              <div {...eventos}>
                <Campo id="m10-nome" nome="nome" emFoco={emFoco === 'nome'} rotulo="Nome de quem recebeu" valor={nome} placeholder="Nome e sobrenome" retorno="done" autoComplete="off"
                  estiloFd={{ margin: '4px 16px 0' }} aoMudar={(v) => setLocal({ nome: v })} aoEnter={() => document.activeElement?.blur?.()} />
              </div>
              {tecladoNoNome ? <div style={{ height: 16 }} /> : (
                <>
                  <PapelDaAssinatura tracos={tracos} aoMudar={(t) => setLocal({ tracos: t })} margem="14px 16px 0" />
                  <div className="t-sec" style={{ margin: '10px 20px 0' }}>O nome e a assinatura ficam no comprovante, com a hora e a posição.</div>
                  <div style={{ display: 'flex', gap: 12, padding: '16px 16px 0' }}>
                    {/* sem traço, o Limpar fica desligado (não tem o que limpar); o botão diz o que falta (M10-04); pronto, o
                        Usar a assinatura (M10-06). O Limpar apaga só o traço */}
                    <Botao variante={tracos.length ? 'sec' : 'dis'} icone="eraser" onClick={tracos.length ? () => setLocal({ tracos: [] }) : undefined}>Limpar</Botao>
                    {botaoDaFolha}
                  </div>
                </>
              )}
            </Folha>
            {tecladoNoNome && <div className="tkw" style={{ zIndex: 31 }}><TecladoAlfabetico retorno="OK" /></div>}
          </>
        )}
      </div>
    </Tela>
  );
}

export const meta = {
  barraClara: (l) => !!l.camera,
  refDe: (l, dia) => {
    if (l.camera?.modo === 'conferir') return 'M10-02';
    if (l.camera?.modo === 'aberta') return 'M10-08';
    if (l.camera?.guardado && l.canhotos?.[l.camera.guardado] != null) return 'M10-13';
    if (l.camera) return 'M10-01';
    if (l.folha) return l.foco === 'nome' ? 'M10-05' : nomeValido(l.nome) && l.tracos?.length ? 'M10-06' : 'M10-04';
    if (l.offline != null) return 'M10-12';
    const p = dia?.paradas.find((x) => x.n === (l.n ?? 9));
    const abertas = (p?.entregas ?? []).filter((e) => !e.desfecho || (l.mesmoAssim && e.origem === 'embarcado'));
    const des = l.desmarcados ?? [];
    if (abertas.length && abertas.every((e) => des.includes(e.pedido))) return 'M10-11';
    if (des.length) return 'M10-10';
    const marcados = abertas.filter((e) => !des.includes(e.pedido));
    const c = l.canhotos ?? {};
    if (marcados.length && marcados.every((e) => c[e.pedido] != null) && l.assinatura) return 'M10-07';
    if (Object.keys(c).length) return 'M10-03';
    return 'M10-00';
  },
};
