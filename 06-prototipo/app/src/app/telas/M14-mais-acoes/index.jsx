// M14 · Mais ações: a porta única do que sai da execução e volta pra ela, em dois grupos: durante a rota, e as trocas,
// que valem na hora e ficam registradas (D-20). A folha sobe por cima da tela em que estava, com véu.
import { Folha, Veu } from '../../casca/casca.jsx';
import { Linha, Poco, Seta, Eyebrow } from '../../ds/pecas.jsx';
import { useApp } from '../../estado/acoes.js';
import { pausaAberta } from '../../estado/dia.js';

export default function M14() {
  const app = useApp();
  const fechar = () => app.voltar();
  const it = (icone, titulo, apoio, acao) => <Linha poco={<Poco icone={icone} />} titulo={titulo} apoio={apoio} fim={<Seta />} onClick={acao} rotulo={`${titulo}, ${apoio}`} />;
  const pausa = pausaAberta(app.dia);
  return (
    <>
      <Veu aoTocar={fechar} />
      <Folha titulo="Mais ações" aoFechar={fechar}>
        <Eyebrow estilo={{ margin: '4px 20px 2px' }}>Durante a rota</Eyebrow>
        <div className="ls">
          {pausa ? it('play', 'Retomar as entregas', `${pausa.tipo} em andamento`, () => app.trocarTopo('M16-01', {}, 'tela')) : it('coffee', 'Iniciar pausa', 'Refeição, descanso ou abastecimento', () => app.trocarTopo('M16', {}, 'folha'))}
          {it('triangle-alert', 'Registrar ocorrência', 'Problema no veículo, com foto', () => app.trocarTopo('M14-01', {}))}
          {it('warehouse', 'Voltar à UO sem encerrar', 'Abastecimento, reparo ou carga', () => app.trocarTopo('M14-06', {}))}
        </div>
        <Eyebrow estilo={{ margin: '14px 20px 2px' }}>Trocas · valem na hora e ficam registradas</Eyebrow>
        <div className="ls">
          {it('truck', 'Trocar veículo', 'Pane, acidente ou pedido do gestor', () => app.trocarTopo('M15', {}))}
          {it('users-round', 'Trocar auxiliar', 'Quem entra ou sai da equipe', () => app.trocarTopo('M15-03', {}))}
          {it('id-card', 'Trocar motorista', 'Outro motorista assume a viagem', () => app.trocarTopo('M15-05', {}))}
        </div>
      </Folha>
    </>
  );
}
