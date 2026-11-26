// M05-05 · Selecionar equipe: o motorista é quem entrou; o auxiliar da escala vem marcado (escolha múltipla, caixa no fim);
// quem está em outra viagem aparece travado, com onde está (C-118). Dá pra seguir sem auxiliar.
import { Tela, Cabecalho, BarraDeAcao } from '../../casca/casca.jsx';
import { Botao, Eyebrow, Linha, Poco, Caixa, Cadeado, Txt } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { MOCK, rota as ROTA, pessoaDe } from '../../dados/mock.js';
import { pessoa, seg } from '../../dados/formatos.js';
import { H } from '../../estado/dia.js';

const UO = MOCK.base.uos.find((u) => u.id === ROTA.uo).nome;

export default function M05_05({ local, setLocal }) {
  const app = useApp();
  const dia = app.dia;
  const marcados = local.marcados ?? [MOCK.app.auxiliar];
  const mot = pessoaDe(dia.motorista);
  const lista = MOCK.app.auxiliares;
  const alternar = (m) => setLocal({ marcados: marcados.includes(m) ? marcados.filter((x) => x !== m) : [...marcados, m] });
  const confirmar = () => {
    app.fato(H.equipe);
    app.mudarDia((d) => ({ ...d, auxiliares: marcados, equipeConfirmada: true, etapa: 'saida' }));
    app.ir('M06');
  };
  return (
    <Tela rotulo="Equipe da viagem">
      <Cabecalho voltar={() => app.voltar()} titulo="Equipe da viagem" subtitulo={<Txt>{`${ROTA.codigo} · ${dia.veiculo}`}</Txt>} />
      <div className="bd">
        <div className="sc rola" style={{ paddingTop: 4, gap: 12, paddingBottom: 118 }}>
          <Eyebrow>Motorista</Eyebrow>
          <div className="cd"><div className="ls">
            <Linha poco={<Poco icone="id-card" />} titulo={pessoa(dia.motorista)} apoio={`Você · CNH ${mot.cnh}`} />
          </div></div>
          <Eyebrow>{`Auxiliares do ${UO} · ${lista.length}`}</Eyebrow>
          <div className="cd"><div className="ls" role="group" aria-label="Auxiliares">
            {lista.map((a) => {
              const on = marcados.includes(a.m);
              return (
                <Linha key={a.m} poco={<Poco icone="user" tom={a.ok ? undefined : 'ne'} />} titulo={pessoa(a.m)} apoio={a.sub}
                  fim={a.ok ? <Caixa on={on} /> : <Cadeado />} sel={on} off={!a.ok} papel="checkbox" marcado={a.ok ? on : undefined}
                  rotulo={`${pessoa(a.m)}, ${a.sub}`} desabilitada={!a.ok} onClick={a.ok ? () => alternar(a.m) : undefined} />
              );
            })}
          </div></div>
        </div>
        <BarraDeAcao>
          {marcados.length === 0 ? (
            <Botao icone="check" onClick={confirmar}>Seguir sem auxiliar</Botao>
          ) : (
            <Botao icone="check" onClick={confirmar}>{marcados.length > 1 ? `Confirmar a equipe · ${marcados.length} auxiliares` : 'Confirmar a equipe'}</Botao>
          )}
        </BarraDeAcao>
      </div>
    </Tela>
  );
}

export const meta = {
  refDe: (l) => {
    const n = (l.marcados ?? ['x']).length;
    return n === 0 ? 'M05-07' : n > 1 ? 'M05-06' : 'M05-05';
  },
};
