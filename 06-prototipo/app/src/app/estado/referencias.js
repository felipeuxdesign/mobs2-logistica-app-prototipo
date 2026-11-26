// As referências: cada uma é o app montado com o dia na hora do quadro (app.json, relogio), o dado do caso por cima
// (casos.json) e o estado local da tela (o momento). Quem monta cada uma é a própria tela (telas/<código>-<nome>/referencias.js).
import { relogio } from '../dados/mock.js';
import { seg } from '../dados/formatos.js';
import { diaNaHora } from './dia.js';
import { entrada } from './loja.js';
import { QUADROS as quadrosDoDesenho, telaDaRef } from './quadros.js';
import { FORA_DO_PROTOTIPO } from './foraDoPrototipo.js';

const quadros = quadrosDoDesenho.filter((q) => !FORA_DO_PROTOTIPO.includes(q.ref));

const modulos = import.meta.glob('../telas/M*/referencias.js', { eager: true });
const MONTAGENS = {};
for (const mod of Object.values(modulos)) Object.assign(MONTAGENS, mod.default ?? {});

export const REFERENCIAS = quadros.map((q) => ({ ref: q.ref, tela: q.tela, tipo: q.kind, desc: q.desc }));
export const referenciasDaTela = (tela) => REFERENCIAS.filter((r) => r.tela === tela);
export const existe = (ref) => REFERENCIAS.some((r) => r.ref === ref);

// o mundo de cada referência: a hora do quadro, e a rede, o GPS e a área como o quadro mostra
export function montarReferencia(ref, aparencia = 'auto', cenario = null) {
  const hora = seg(relogio[ref]);
  const dia = diaNaHora(hora);
  const tela = telaDaRef(ref);
  const m = MONTAGENS[ref];
  const r = m ? m({ dia, hora, ref }) : { pilha: [[tela, {}]] };
  const pilha = r.pilha.map(([t, local = {}, modo = 'tela']) => entrada(t, local, modo));
  return {
    estado: {
      dia: r.dia ?? dia,
      pilha,
      aparencia: r.aparencia ?? aparencia,
      cenario: r.cenario ?? cenario ?? 'feliz',
      aparenciaFixa: !!r.aparencia,
      movimento: null,
    },
    mundo: { hora: r.hora ?? hora, rede: true, gps: true, naArea: false, gpsHora: null, ...(r.mundo ?? {}) },
  };
}

export const temMontagem = (ref) => !!MONTAGENS[ref];
