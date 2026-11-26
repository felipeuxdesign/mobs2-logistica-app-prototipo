// O estado único do app: o dia, a pilha de telas (cada uma com o estado local dela), o toast e a Aparência.
// Nasce do mock e volta ao mock ao recarregar: nada é guardado no navegador (PA-08).
import { createContext, useContext } from 'react';

let proximoId = 1;
export const novoId = () => `t${proximoId++}`;

export function entrada(tela, local = {}, modo = 'tela') {
  return { id: novoId(), tela, local, modo };
}

// modo da entrada na pilha: 'tela' (avança da direita), 'tarefa' (sobe do pé, fecha com o x), 'folha' (sobe do pé, com véu, por cima da de baixo)
export function redutor(estado, acao) {
  switch (acao.tipo) {
    case 'montar':
      return { ...acao.estado, movimento: null };
    case 'empilhar': {
      const e = entrada(acao.tela, acao.local, acao.modo);
      return { ...estado, pilha: [...estado.pilha, e], movimento: acao.modo === 'tela' ? 'avancar' : 'subir' };
    }
    case 'voltar': {
      if (estado.pilha.length < 2) return estado;
      const topo = estado.pilha[estado.pilha.length - 1];
      const n = acao.ate ? estado.pilha.length - estado.pilha.slice().reverse().findIndex((e) => e.tela === acao.ate) : estado.pilha.length - 1;
      const pilha = estado.pilha.slice(0, Math.max(1, n));
      const local = acao.local ? { ...pilha[pilha.length - 1].local, ...acao.local } : null;
      if (local) pilha[pilha.length - 1] = { ...pilha[pilha.length - 1], local };
      return { ...estado, pilha, movimento: topo.modo === 'tela' ? 'voltar' : 'descer' };
    }
    case 'substituir': {
      // troca a pilha a partir de uma tela (ex.: registrar e voltar pra M07 com a parada nova). Se essa tela não está na
      // pilha (a pausa aberta da navegação da 1ª perna, sem a M07 embaixo), fica a primeira, pro Voltar ter pra onde ir (PA-41)
      const i = acao.base ? estado.pilha.findIndex((e) => e.tela === acao.base) : -1;
      const pilha = acao.base ? estado.pilha.slice(0, i < 0 ? 1 : i + 1) : [];
      const e = entrada(acao.tela, acao.local, 'tela');
      return { ...estado, pilha: [...pilha, e], movimento: acao.movimento ?? 'avancar' };
    }
    case 'trocarTopo': {
      // troca a tela de cima por outra (o Mais ações abre a ação no lugar dele)
      const pilha = estado.pilha.slice(0, -1);
      const e = entrada(acao.tela, acao.local, acao.modo);
      return { ...estado, pilha: [...pilha, e], movimento: acao.modo === 'tela' ? 'avancar' : 'subir' };
    }
    case 'local': {
      const pilha = estado.pilha.map((e) => (e.id === acao.id ? { ...e, local: { ...e.local, ...(typeof acao.patch === 'function' ? acao.patch(e.local) : acao.patch) } } : e));
      return { ...estado, pilha, movimento: null };
    }
    case 'dia':
      return { ...estado, dia: acao.fn(estado.dia), movimento: estado.movimento };
    case 'toast':
      return { ...estado, toast: acao.toast ? { ...acao.toast, id: novoId() } : null };
    case 'aparencia':
      return { ...estado, aparencia: acao.valor };
    case 'cenario':
      return { ...estado, cenario: acao.valor };
    default:
      return estado;
  }
}

export const LojaContexto = createContext(null);
export const useLoja = () => useContext(LojaContexto);

// a tela que está à vista e a entrada dela
export const topo = (estado) => estado.pilha[estado.pilha.length - 1];
