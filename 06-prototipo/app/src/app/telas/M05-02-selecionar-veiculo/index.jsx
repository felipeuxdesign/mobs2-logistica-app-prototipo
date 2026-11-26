// M05-02 · Selecionar veículo: só os do modelo da rota no CD de saída (C-117), o previsto já marcado; o hodômetro vem do
// último registro e, com mais de 50 km de diferença, pede justificativa. Veículo em outra viagem trava (M05-10). Com o
// hodômetro ou a justificativa em foco, o teclado do iPhone sobe no palco (o numérico no hodômetro), com o botão colado
// nele, e o corpo sobe pra o campo ficar à vista, como nos quadros (M05-04 e M05-09, PA-10).
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Radio, Cadeado, Aviso, Txt } from '../../ds/pecas.jsx';
import { Campo } from '../../ds/campos.jsx';
import { TecladoComBarra, useCampoEmFoco, useTecladoDesenhado } from '../../ds/teclado.jsx';
import { useApp } from '../../estado/acoes.js';
import { MOCK, rota as ROTA, ativoDe } from '../../dados/mock.js';
import { ativoTitulo, ativoModelo, hodometro, milhar, seg } from '../../dados/formatos.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;
const PREVISTO = MOCK.app.veiculo;
const H = MOCK.app.hodometro;
// o último registro de hodômetro de cada veículo: no mock, só o do V-014 (a chegada de 16/09)
export const ultimoHodometro = (c) => (c === PREVISTO ? { km: H.ultimo, em: H.ultimo_em } : null);

export default function M05_02({ local, setLocal }) {
  const app = useApp();
  const { escolhido = PREVISTO, hodo, justificativa = '', emViagem = null, foco = null } = local;
  const desenha = useTecladoDesenhado();
  const { emFoco, eventos } = useCampoEmFoco(foco);
  const tecladoDesenhado = desenha && !!emFoco;
  // quanto o corpo sobe com o teclado, pra o campo em foco ficar acima dele (o deslocamento dos quadros)
  const sobe = tecladoDesenhado ? { hodo: -90, just: -174 }[emFoco] : undefined;
  const lista = MOCK.app.veiculos;
  const ultimo = ultimoHodometro(escolhido);
  const valor = hodo !== undefined ? hodo : ultimo?.km ?? null;
  const fora = ultimo && valor != null && Math.abs(valor - ultimo.km) > 50;
  const escolher = (c) => setLocal({ escolhido: c, hodo: undefined, justificativa: '' });
  const confirmar = () => {
    app.fato(seg('06:35'));
    app.mudarDia((d) => ({ ...d, veiculo: escolhido, veiculos: [{ c: escolhido, desde: null }], hodometroSaida: valor, veiculoConfirmado: true }));
    app.ir('M05-05');
  };
  let botao;
  if (valor == null) botao = <Botao variante="dis">Falta o hodômetro</Botao>;
  else if (fora && !justificativa.trim()) botao = <Botao variante="dis">Falta a justificativa</Botao>;
  else botao = <Botao icone="check" onClick={confirmar}>Confirmar o veículo</Botao>;
  return (
    <Tela rotulo="Veículo da viagem">
      <Cabecalho voltar={() => app.voltar()} titulo="Veículo da viagem" subtitulo={<Txt>{`${ROTA.codigo} · ${ROTA.modelo}, o modelo da rota`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ top: sobe, paddingTop: 8, gap: 14, paddingBottom: 118 }} {...eventos}>
          <Eyebrow>{`${ROTA.modelo} do ${UO} · ${lista.length}`}</Eyebrow>
          <div className="cd">
            <div className="ls" role="radiogroup" aria-label="Veículo da viagem">
              {lista.map((v) => {
                const a = ativoDe(v.c);
                const ocupado = emViagem && emViagem.c === v.c;
                const sub = ocupado ? `em viagem com ${emViagem.com}` : v.sub;
                const sel = escolhido === v.c && !ocupado;
                return (
                  <Linha key={v.c} poco={<Poco icone="truck" tom={ocupado ? 'ne' : undefined} />} titulo={ativoTitulo(v.c)} apoio={`${ativoModelo(v.c)} · ${sub}`} apoioClasse="wr"
                    fim={ocupado ? <Cadeado /> : <Radio on={sel} />} sel={sel} off={ocupado} papel="radio" marcado={sel}
                    rotulo={`${a.codigo} - ${a.placa}, ${ativoModelo(v.c)}, ${sub}`} desabilitada={ocupado} onClick={() => !ocupado && escolher(v.c)} />
                );
              })}
            </div>
          </div>
          {escolhido !== PREVISTO && (
            <div className="mv-aviso"><Aviso tom="in"><Txt>{`O previsto na escala era o ${PREVISTO}. A viagem sai no ${escolhido} e a torre vê a troca.`}</Txt></Aviso></div>
          )}
          <Campo id="m05-hodo" nome="hodo" emFoco={emFoco === 'hodo'} rotulo="Hodômetro de saída" icone="gauge" modoTeclado="numeric" valor={valor == null ? '' : hodometro(valor)}
            placeholder={`Leia no painel do ${escolhido}`} erro={fora ? `${milhar(Math.abs(valor - ultimo.km))} km ${valor > ultimo.km ? 'acima' : 'abaixo'} do último registro (${hodometro(ultimo.km)}). Acima de 50 km, explique.` : null}
            ajuda={fora ? null : ultimo ? `Último registro: ${hodometro(ultimo.km)}, em ${ultimo.em[0]} às ${ultimo.em[1]}.` : <Txt>{`O ${escolhido} ainda não tem hodômetro no sistema.`}</Txt>}
            aoMudar={(v) => { const n = v.replace(/\D/g, ''); setLocal({ hodo: n ? Number(n) : null }); }} />
          {fora && <Campo id="m05-just" nome="just" emFoco={emFoco === 'just'} rotulo="Justificativa" area valor={justificativa} placeholder="Ex.: o veículo rodou ontem à noite com outro motorista" aoMudar={(v) => setLocal({ justificativa: v })} />}
        </div>
        {tecladoDesenhado ? (
          <TecladoComBarra teclado={emFoco === 'hodo' ? { tipo: 'numerico' } : { tipo: 'alfabetico', retorno: 'retorno' }} barra={botao}
            aoDigito={(d) => { const s = `${valor ?? ''}${d}`.slice(0, 7); setLocal({ hodo: Number(s) }); }}
            aoApagar={() => { const s = String(valor ?? '').slice(0, -1); setLocal({ hodo: s ? Number(s) : null }); }} />
        ) : (
          <BarraDeAcao>{botao}</BarraDeAcao>
        )}
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l) => {
    if (l.emViagem) return 'M05-10';
    const ultimo = ultimoHodometro(l.escolhido ?? PREVISTO);
    if (ultimo && l.hodo != null && Math.abs(l.hodo - ultimo.km) > 50) return l.foco === 'just' ? 'M05-09' : 'M05-08';
    if (l.foco === 'hodo' && (l.escolhido ?? PREVISTO) !== PREVISTO) return 'M05-04';
    if ((l.escolhido ?? PREVISTO) !== PREVISTO) return 'M05-03';
    return 'M05-02';
  },
};
