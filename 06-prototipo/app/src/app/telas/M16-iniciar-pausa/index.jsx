// M16 · Iniciar pausa: a folha com os três tipos, sobre a tela em que o Mais ações abriu. Tocar num tipo já começa a pausa;
// o rastreamento continua (sem busca: são 3 tipos, C-92).
import { Folha, Veu } from '../../casca/casca.jsx';
import { Linha, Poco, Seta } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { iniciarPausa } from '../../estado/registros.js';
import { telaDaRota } from '../../estado/fluxo.js';
import { MOCK } from '../../dados/mock.js';

export default function M16() {
  const app = useApp();
  const fechar = () => app.voltar();
  const comecar = (tipo) => {
    const r = iniciarPausa(app.dia, tipo, app.agora(), app.rede());
    app.fato(r.hora);
    app.mudarDia(() => r.dia);
    // a pausa abre por cima da tela da rota (a M07, a M12 na volta ou a M06 antes da saída, PA-41): aberta da navegação, a
    // navegação fecha, e o Navegar retoma depois
    app.substituir(telaDaRota(app.dia), 'M16-01', {});
  };
  return (
    <>
      <Veu aoTocar={fechar} />
      <Folha titulo="Iniciar pausa" aoFechar={fechar}>
        <div className="ls" style={{ padding: '0 0 4px' }}>
          {MOCK.app.pausas.map((p) => (
            <Linha key={p.tipo} poco={<Poco icone={p.icone} />} titulo={p.tipo} apoio={p.detalhe} fim={<Seta />} onClick={() => comecar(p.tipo)} rotulo={`${p.tipo}, ${p.detalhe}`} />
          ))}
        </div>
        <div className="t-sec" style={{ padding: '12px 20px 0' }}>Ao tocar num tipo, a pausa começa. O rastreamento continua, e o tempo da pausa sai do tempo em rota.</div>
      </Folha>
    </>
  );
}
