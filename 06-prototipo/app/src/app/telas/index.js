// O registro das telas: o componente de cada uma, a referência em que ela está (pro endereço e pro palco)
// e o que ela pede do aparelho (a barra de status clara da câmera, a barra sobre o mapa).
// A pasta de cada tela começa pelo código dela, que é uma das telas do índice do desenho (02-telas/quadros.json, o campo
// tela): o da linha na primeira tela da linha (M08-navegacao-no-mapa), o do quadro em que ela começa nas outras
// (M08-05-alerta-de-area). Vale o código mais longo que abre o nome da pasta.
import { NOMES } from './nomes.js';
import { QUADROS, quadroDaTela } from '../estado/quadros.js';

const CODIGOS = [...new Set(QUADROS.map((q) => q.tela))].sort((a, b) => b.length - a.length);
const modulos = import.meta.glob('./M*/index.jsx', { eager: true });

export const TELAS = {};
for (const [caminho, mod] of Object.entries(modulos)) {
  const pasta = caminho.split('/')[1];
  const codigo = CODIGOS.find((c) => pasta.startsWith(`${c}-`));
  if (!codigo) throw new Error(`a pasta ${pasta} não começa pelo código de uma tela do desenho`);
  TELAS[codigo] = { codigo, nome: NOMES[codigo], Componente: mod.default, ...(mod.meta ?? {}) };
}

// a referência em que a entrada está: a tela diz (o momento, o estado); senão, o quadro em que ela começa
export function refDaEntrada(e, dia) {
  const def = TELAS[e?.tela];
  if (!def) return null;
  return def.refDe?.(e.local ?? {}, dia) ?? quadroDaTela(e.tela);
}

export { NOMES };
