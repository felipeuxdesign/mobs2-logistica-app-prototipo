import { seg } from '../../dados/formatos.js';
import { TRACO_DO_QUADRO } from '../../ds/evidencia.jsx';
const base = (n) => [['M04', {}], ['M07', {}], ['M09', { n }]];
// a hora em que cada foto foi feita (C-139, app.json comprovante): os canhotos às 11:34 e às 11:35 e a assinatura às 11:35
const dois = { 'PED-88228': seg('11:34'), 'PED-88229': seg('11:35') };
const assinada = { hora: seg('11:35'), nome: 'Carla Nunes' };
const aberta9 = (dia) => ({ ...dia, paradas: dia.paradas.map((p) => (p.n === 9 ? { ...p, entregas: p.entregas.map((e) => ({ ...e, desfecho: null, hora: null })), saida: null } : p)) });
const m10 = (local) => ({ dia }) => ({ pilha: [...base(9), ['M10', { n: 9, ...local }, 'tarefa']], dia: aberta9(dia) });
export default {
  'M10-00': m10({}),
  // a câmera do canhoto do PED-88228, o 1 de 2
  'M10-01': m10({ camera: { pedido: 'PED-88228' } }),
  // a foto do canhoto parada pra conferir, depois do disparo (11:34)
  'M10-02': m10({ camera: { pedido: 'PED-88228', modo: 'conferir', h: seg('11:34') } }),
  // a câmera fechada depois do primeiro canhoto: falta o do PED-88229
  'M10-03': m10({ canhotos: { 'PED-88228': seg('11:34') } }),
  // depois do último canhoto, a folha Quem recebeu, em branco
  'M10-04': m10({ canhotos: dois, folha: true }),
  // o nome sendo escrito, com o teclado do iPhone
  'M10-05': m10({ canhotos: dois, folha: true, nome: 'Carla N', foco: 'nome' }),
  // o nome escrito e o traço no papel
  'M10-06': m10({ canhotos: dois, folha: true, nome: 'Carla Nunes', tracos: [TRACO_DO_QUADRO] }),
  'M10-07': m10({ canhotos: dois, assinatura: assinada }),
  // a miniatura do canhoto do PED-88228 aberta, com a hora e o Tirar outra
  'M10-08': m10({ canhotos: dois, assinatura: assinada, camera: { pedido: 'PED-88228', modo: 'aberta' } }),
  // a câmera do canhoto do PED-88229, o 2 de 2, depois do Usar a foto do PED-88228 (11:34): a miniatura do guardado no canto
  // do disparo e a linha do guardado (C-158); a referência parada abre já pousada, sem o voo
  'M10-13': m10({ canhotos: { 'PED-88228': seg('11:34') }, camera: { pedido: 'PED-88229', guardado: 'PED-88228' } }),
  // registrado às 11:38: a M07 rumo à parada 10, com o toast
  'M10-09': () => ({ pilha: [['M04', {}], ['M07', { refInicial: { ref: 'M10-09', hora: seg('11:38'), vista: 'M10-09.0', leitura: 'M10-09' }, toast: { tipo: 'entrega', k: 2, n: 9, fechou: true, ref: 'M10-09' }, toastFixo: true }]] }),
  // caso entrega-parcial: a PED-88229 desmarcada
  'M10-10': m10({ canhotos: { 'PED-88228': seg('11:34') }, assinatura: assinada, desmarcados: ['PED-88229'] }),
  // caso nenhuma-marcada: as duas desmarcadas, às 11:33
  'M10-11': m10({ desmarcados: ['PED-88228', 'PED-88229'] }),
  // caso rede-caiu: a parada 10 às 12:06, gravada no aparelho
  'M10-12': ({ dia }) => ({
    pilha: [...base(10), ['M10', { n: 10, canhotos: { 'PED-88231': seg('12:04') }, assinatura: { hora: seg('12:05'), nome: 'Rita Lopes' }, offline: seg('12:06') }, 'tarefa']],
    dia: { ...dia, paradas: dia.paradas.map((p) => (p.n === 10 ? { ...p, entregas: p.entregas.map((e) => ({ ...e, desfecho: null })) } : p)) },
    mundo: { rede: false },
  }),
};
