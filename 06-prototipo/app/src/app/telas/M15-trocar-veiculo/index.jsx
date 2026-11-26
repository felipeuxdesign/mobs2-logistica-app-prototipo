// M15 · Trocar veículo: quem sai, o motivo em chips (um toque), quem entra (só do modelo da rota, livre no CD, C-117) e
// o hodômetro do que sai. Vale na hora, sem aprovação e sem hora digitada (D-20, C-115); o km soma os dois veículos.
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Radio, Chip, Txt } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { naFila } from '../../estado/registros.js';
import { MOCK, rota as ROTA, ativoDe } from '../../dados/mock.js';
import { ativoTitulo, ativoModelo, hora as fmtHora, milhar, hodometro } from '../../dados/formatos.js';

const UO_NOME = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;

export default function M15({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const atual = dia.veiculo;
  const { motivo = null, novo = null, hodo = null } = local;
  const livres = MOCK.app.veiculos.filter((v) => v.c !== atual && ativoDe(v.c).modelo === ativoDe(atual).modelo).map((v) => ({ ...v, sub: v.c === MOCK.app.veiculo ? 'livre no pátio' : v.sub }));
  const desde = dia.veiculos[dia.veiculos.length - 1]?.desde ?? dia.saida?.hora;
  const ultimo = MOCK.app.hodometro.as_11_20;
  const trocar = () => {
    const h = app.agora();
    app.mudarDia((d) => naFila({ ...d, veiculo: novo, veiculos: [...d.veiculos, { c: novo, desde: h, motivo, hodometroDoQueSai: hodo }], trocas: [...d.trocas, { tipo: 'veiculo', de: atual, para: novo, hora: h, motivo }] },
      { t: 'Troca de veículo', h, sub: `${atual} pro ${novo} · ${motivo.toLowerCase()}` }, app.rede()));
    app.praRota({ toast: { tipo: 'troca-veiculo', hora: h, veiculo: novo } }, 'descer');
  };
  // o botão travado conta o que falta (o motivo, o veículo e o hodômetro), até o Trocar
  const faltam = [motivo, novo, hodo].filter((x) => !x).length;
  let botao;
  if (faltam) botao = <Botao variante="dis">{faltam === 1 ? 'Falta 1 item pra trocar' : `Faltam ${faltam} itens pra trocar`}</Botao>;
  else botao = <Botao icone="replace" onClick={trocar}>{`Trocar pro ${novo}`}</Botao>;
  return (
    <Tela rotulo="Trocar veículo">
      <Cabecalho fechar={() => app.voltar()} titulo="Trocar veículo" subtitulo={<Txt>{`${ROTA.codigo} · em viagem`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 8, gap: 14, paddingBottom: 118 }}>
          <Eyebrow>Sai da viagem</Eyebrow>
          <div className="cd"><div className="ls">
            <Linha poco={<Poco icone="truck" />} titulo={ativoTitulo(atual)} apoio={`${ativoModelo(atual)} · desde ${fmtHora(desde)}`} />
          </div></div>
          <Eyebrow>Motivo</Eyebrow>
          <div className="chs" role="radiogroup" aria-label="Motivo da troca">
            {MOCK.app.troca_motivos.map((m) => <Chip key={m} on={motivo === m} onClick={() => setLocal({ motivo: m })}>{m}</Chip>)}
          </div>
          <Eyebrow>{`Entra na viagem · ${UO_NOME}`}</Eyebrow>
          <div className="cd"><div className="ls" role="radiogroup" aria-label="Veículo que entra">
            {livres.map((v) => <Linha key={v.c} poco={<Poco icone="truck" />} titulo={ativoTitulo(v.c)} apoio={`${ativoModelo(v.c)} · ${v.sub}`} apoioClasse="wr" fim={<Radio on={novo === v.c} />} sel={novo === v.c} papel="radio" marcado={novo === v.c} onClick={() => setLocal({ novo: v.c })} />)}
          </div></div>
          <div className="fd">
            <label htmlFor="m29-hodo">Hodômetro do <span className="nw">{atual}</span>, agora</label>
            <div className="fi">
              <input id="m29-hodo" className="vl" inputMode="numeric" placeholder="Leia no painel" value={hodo ? milhar(hodo) : ''} onChange={(e) => { const n = e.target.value.replace(/\D/g, ''); setLocal({ hodo: n ? Number(n) : null }); }} />
              <span className="t-sec">km</span>
            </div>
            <span className="hp">{`Último registro: ${hodometro(ultimo)}, às ${MOCK.aovivo.hora ?? '11:20'}.`}</span>
          </div>
          <div className="t-sec" style={{ margin: '-6px 4px 0' }}>A troca vale na hora e fica registrada. O km da viagem soma os dois veículos.</div>
        </div>
        <BarraDeAcao>{botao}</BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = { refDe: (l) => (l.motivo && l.novo && l.hodo ? 'M15-01' : 'M15-00') };
