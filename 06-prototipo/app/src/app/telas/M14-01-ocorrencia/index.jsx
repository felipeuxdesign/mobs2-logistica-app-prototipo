// M14-01 · Ocorrência: o tipo vem de Parâmetros, grupo ocorrência (C-106): hoje só Problema no veículo, com foto, numa
// linha fixa (é um tipo só, não uma escolha); com dois ou mais vira escolha. A foto abre a câmera do painel, no molde da
// M10-01 (M14-03, C-139), e passa pela conferência, com a rota no título (M14-10, C-201). O relato é obrigatório (C-127). A justificativa de um alerta usa a mesma tela, sem tipo, e
// não apaga a infração (M14-09).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Radio, Txt } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { LugarVazio, Miniatura, Camera } from '../../ds/evidencia.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { motivos, rota as ROTA, paradaDe, MOCK } from '../../dados/mock.js';
import { hora as fmtHora, mb } from '../../dados/formatos.js';
import { proximaParada } from '../../estado/dia.js';

const TIPOS = motivos('ocorrencia');

export default function M14_01({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const { tipo = TIPOS.length === 1 ? TIPOS[0].id : null, foto = null, relato = '', justificar = false, camera = false, foco = null, revisao = null } = local;
  // o teclado do iPhone, no palco, com o relato em foco: o corpo sobe pra o campo ficar à vista (M14-02, PA-10)
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco;
  const pe = (b) => (tecladoDesenhado ? <TecladoComBarra teclado={{ tipo: 'alfabetico', retorno: 'retorno' }} barra={b} /> : <BarraDeAcao>{b}</BarraDeAcao>);
  const t = TIPOS.find((x) => x.id === tipo);
  const prox = proximaParada(dia);
  const area = dia.area ?? { entrada: null };
  const enviar = () => {
    const h = app.agora();
    app.mudarDia((d) => naFila({ ...d, ocorrencias: [...d.ocorrencias, { tipo: justificar ? 'justificativa' : tipo, hora: h, relato, foto: !!foto }] },
      justificar ? { t: 'Justificativa de alerta', h, sub: MOCK.app.area.oc } : { t: 'Ocorrência', h, sub: t?.nome ?? '' }, app.rede()));
    if (justificar) app.voltar();
    else app.praRota({ toast: { tipo: 'ocorrencia', hora: h } }, 'descer');
  };
  if (justificar) {
    return (
      <Tela rotulo="Justificar o alerta">
        <Cabecalho fechar={() => app.voltar()} titulo="Justificar o alerta" subtitulo={`Área proibida · ${MOCK.app.area.nome}`} />
        <div className="bd">
          <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
            <div className="cd pd" style={{ padding: '6px 16px' }}>
              <div className="kv">
                <div><span>Entrada</span><span>{fmtHora(area.entrada)}</span></div>
                <div><span>Alerta pra torre</span><span>{area.alerta ? fmtHora(area.alerta) : ''}</span></div>
                {area.saida && <div><span>Saída</span><span>{fmtHora(area.saida)}</span></div>}
                {area.saida && <div><span>Tempo dentro</span><span>{`${Math.round((area.saida - area.entrada) / 60)} min`}</span></div>}
              </div>
            </div>
            <Campo id="m14-relato" nome="relato" emFoco={emFoco === 'relato'} rotulo="O que aconteceu" area valor={relato} placeholder="Conte o que aconteceu e o que você vai fazer" aoMudar={(v) => setLocal({ relato: v })} />
            <Eyebrow>Foto · opcional</Eyebrow>
            {foto ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><Miniatura foto="situacao" rotulo="Foto" apoio={fmtHora(foto)} /></div>
              : <LugarVazio icone="camera" titulo="Fotografar" apoio="Só se der pra parar com segurança" altura={104} onClick={() => setLocal({ foto: app.agora() })} />}
            <div className="t-sec" style={{ margin: '-6px 4px 0' }}>Justificar não apaga o alerta: a torre lê o seu relato junto com ele, na tratativa.</div>
          </div>
          {pe(relato.trim() ? <Botao icone="send" onClick={enviar}>Enviar a justificativa</Botao> : <Botao variante="dis">Falta o que aconteceu</Botao>)}
        </div>
      </Tela>
    );
  }
  // a foto passa pela conferência (a regra 3 da M10 vale pras três câmeras), e a miniatura abre a foto inteira
  if (revisao) {
    return (
      <Tela rotulo={revisao.modo === 'conferir' ? `Foto da ocorrência · ${ROTA.codigo}` : 'Painel'} barraAbsoluta>
        {revisao.modo === 'conferir' ? (
          // a conferência (M14-10, C-201): o título diz de quem é a foto, a rota, e a pergunta, o que tem que aparecer
          <Camera modo="conferir" cena="painel" titulo={<>{'Foto da ocorrência · '}<span className="nw">{ROTA.codigo}</span></>} rotulo={`Foto da ocorrência · ${ROTA.codigo}`} dica="O problema no veículo aparece?" apoio="Se ficou tremida ou cortada, tire outra"
            aoFechar={() => setLocal({ revisao: null })} aoTirarOutra={() => setLocal({ revisao: null, camera: true })}
            aoUsar={() => setLocal({ revisao: null, foto: revisao.h })} />
        ) : (
          <Camera modo="aberta" cena="painel" titulo="Painel" dica={`Tirada às ${fmtHora(foto)} · ${mb(0.9)}`} apoio="A foto nova troca esta"
            aoFechar={() => setLocal({ revisao: null })} aoTirarOutra={() => setLocal({ revisao: null, camera: true })} />
        )}
      </Tela>
    );
  }
  if (camera) {
    return (
      <Tela rotulo="Foto da ocorrência" barraAbsoluta>
        <Camera cena="painel" titulo="Foto da ocorrência" guia={[32, 200, 358, 548]} dicaTopo={148} dica="Mostre o problema no veículo" apoio="A foto vai pra torre com a hora e a posição"
          aoFechar={() => setLocal({ camera: false })} aoDisparar={() => setLocal({ camera: false, revisao: { modo: 'conferir', h: app.agora() } })} />
      </Tela>
    );
  }
  const faltaFoto = t?.foto_obrigatoria && !foto;
  const faltaRelato = !relato.trim();
  let botao;
  if (!t) botao = <Botao variante="dis">Escolha o tipo</Botao>;
  else if (faltaFoto && faltaRelato) botao = <Botao variante="dis">Falta a foto e o que aconteceu</Botao>;
  else if (faltaFoto) botao = <Botao variante="dis">Falta a foto</Botao>;
  else if (faltaRelato) botao = <Botao variante="dis">Falta o que aconteceu</Botao>;
  else botao = <Botao icone="check" onClick={enviar}>Registrar a ocorrência</Botao>;
  return (
    <Tela rotulo="Registrar ocorrência">
      <Cabecalho fechar={() => app.voltar()} titulo="Registrar ocorrência" subtitulo={<Txt>{prox ? `${ROTA.codigo} · rumo à parada ${prox.n} · ${paradaDe(prox.n).nome}` : `${ROTA.codigo} · retorno à UO`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ top: tecladoDesenhado ? -58 : undefined, paddingTop: 8, gap: 14, paddingBottom: 118 }} {...eventos}>
          <Eyebrow>Tipo</Eyebrow>
          <div className="cd"><div className="ls" role="radiogroup" aria-label="Tipo da ocorrência">
            {TIPOS.length === 1
              ? <Linha poco={<Poco icone="wrench" />} titulo={TIPOS[0].nome} apoio={TIPOS[0].foto_obrigatoria ? 'Pede foto' : 'Sem foto'} />
              : TIPOS.map((x) => <Linha key={x.id} poco={<Poco icone="wrench" />} titulo={x.nome} apoio={x.foto_obrigatoria ? 'Pede foto' : 'Sem foto'} fim={<Radio on={tipo === x.id} />} sel={tipo === x.id} papel="radio" marcado={tipo === x.id} onClick={() => setLocal({ tipo: x.id })} />)}
          </div></div>
          {t?.foto_obrigatoria && (
            foto ? (
              <>
                <Eyebrow>Foto</Eyebrow>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}><Miniatura foto="painel" rotulo="Painel" apoio={`${fmtHora(foto)} · ${mb(0.9).replace(/ /g, ' ')}`} aoTocar={() => setLocal({ revisao: { modo: 'aberta' } })} /></div>
              </>
            ) : (
              <>
                <Eyebrow>Foto · obrigatória pra esse tipo</Eyebrow>
                <LugarVazio icone="camera" titulo="Fotografar" apoio="O que mostra o problema" altura={116} onClick={() => setLocal({ camera: true })} />
              </>
            )
          )}
          <Campo id="m14-relato" nome="relato" emFoco={emFoco === 'relato'} rotulo="O que aconteceu" area valor={relato} placeholder="Conte o que aconteceu e o que vai fazer" aoMudar={(v) => setLocal({ relato: v })} />
          <div className="t-sec" style={{ margin: '-6px 4px 0' }}>A torre recebe com a hora e a posição.</div>
        </div>
        {pe(botao)}
      </div>
    </Tela>
  );
}

export const meta = { barraClara: (l) => !!l.camera || !!l.revisao, refDe: (l) => (l.revisao?.modo === 'conferir' ? 'M14-10' : l.camera || l.revisao ? 'M14-03' : l.justificar ? 'M14-09' : l.foto && l.relato ? 'M14-04' : l.foco === 'relato' ? 'M14-02' : 'M14-01') };
