// A conferência do mapa vivo contra a vista do quadro (/?vitrine=1&mapa=M08-00.0): lado a lado, na mesma vista.
import Mapa, { parametrosDoQuadro } from '../app/mapa/Mapa.jsx';
import { LojaContexto } from '../app/estado/loja.js';
import { PARADAS_GEO, UO, posicaoNaHora, trecho } from '../app/mapa/geo.js';
import { Parada, Uo, Veiculo, Linha } from '../app/mapa/marcas.jsx';
import { relogio } from '../app/dados/mock.js';
import { seg } from '../app/dados/formatos.js';

export default function ComparaMapa({ chave, tema = 'claro' }) {
  const v = parametrosDoQuadro(chave);
  const ref = chave.split('.')[0];
  const t = seg(relogio[ref] ?? '11:20');
  const pos = posicaoNaHora(t);
  if (!v) return <p style={{ color: 'var(--foreground)' }}>sem vista pra {chave}</p>;
  const cena = (vista) => ({
    base: <Linha vista={vista} pts={trecho(0, pos.km)} tipo="realizado" />,
    tela: (
      <>
        <Uo vista={vista} xy={UO.xy} />
        {Object.values(PARADAS_GEO).map((p) => <Parada key={p.n} vista={vista} xy={p.pinoXy} n={p.n} />)}
        <Veiculo vista={vista} xy={pos.xy} rumo={pos.rumo} />
      </>
    ),
  });
  return (
    <LojaContexto.Provider value={{ estado: { aparencia: tema } }}>
      <div style={{ display: 'flex', gap: 24, padding: 24 }}>
        {[false, true].map((vivo) => (
          <div key={String(vivo)} className="aparelho" data-tema={tema} style={{ width: v.w, height: v.h, position: 'relative' }}>
            <Mapa w={v.w} h={v.h} inicial={chave} vivo={vivo} vista={v} cena={cena} />
          </div>
        ))}
      </div>
    </LojaContexto.Provider>
  );
}
