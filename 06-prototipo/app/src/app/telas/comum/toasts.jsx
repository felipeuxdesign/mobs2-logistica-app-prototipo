// os toasts que a tela de deslocamento mostra quando o motorista volta pra ela (o que acabou de acontecer)
import { hora as fmtHora, entregasDe, plural, pessoa } from '../../dados/formatos.js';
import { Ativo } from '../../ds/pecas.jsx';
import { contagem } from '../../estado/dia.js';

export const TOASTS = {
  // a entrega registrada (M10-09): a parada fecha e o progresso conta entregas
  entrega: (t, dia) => {
    const c = contagem(dia);
    return {
      titulo: t.k === 1 ? '1 entrega registrada' : `${t.k} entregas registradas`,
      texto: `Parada ${t.n} ${t.fechou ? 'fechada' : 'aberta'} · ${entregasDe(c.feitas, c.total)}`,
    };
  },
};
TOASTS['nao-entrega'] = (t) => ({ titulo: <>{'Não-entrega registrada · '}<span className="nw">{t.pedido}</span></>, texto: 'A entrega volta com você pra UO.' });
// a parada inteira não entregue (M11-11): um registro por pedido, e os pedidos voltam com o motorista (C-144)
TOASTS['nao-entregas'] = (t) => ({ titulo: `${t.k} não-entregas registradas`, texto: `Os ${t.k} pedidos voltam com você pra UO.` });
TOASTS.pausa = (t) => ({ titulo: `Pausa encerrada às ${fmtHora(t.fim)}`, texto: `${t.pausa.tipo} · ${Math.round((t.pausa.fim - t.pausa.inicio) / 60)} min` });
TOASTS.ocorrencia = (t) => ({ titulo: `Ocorrência registrada às ${fmtHora(t.hora)}`, texto: 'A torre recebeu com a foto e a posição' });
TOASTS['troca-veiculo'] = (t) => ({ titulo: `Troca registrada às ${fmtHora(t.hora)}`, texto: <>{'Agora no '}<Ativo codigo={t.veiculo} /></> });
TOASTS['troca-auxiliar'] = (t) => ({ titulo: `Troca registrada às ${fmtHora(t.hora)}`, texto: t.auxiliar ? <>{'Agora com '}<span className="nw">{pessoa(t.auxiliar)}</span></> : 'A viagem segue sem auxiliar' });
TOASTS['troca-motorista'] = (t) => ({ titulo: <>{'Você assumiu a '}<span className="nw">{t.rota}</span>{` às ${fmtHora(t.hora)}`}</>, texto: <>{'Antes, com '}<span className="nw">{pessoa(t.antes)}</span></> });
