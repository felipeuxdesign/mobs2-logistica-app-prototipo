// O movimento que o CSS sozinho não faz: o que muda de lugar desliza até o lugar novo (FLIP), em 220 ms, na curva única.
// "Aviso entra": o que está em volta desliza pra abrir o espaço (movimento.md). Com o reduzir movimento, troca direta.
import { useLayoutEffect, useRef } from 'react';

// a duração e a curva saem dos tokens (--dur-slow, --ease), lidos do próprio CSS
export function token(nome) {
  return getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
}
// em milissegundos: o build reescreve 220ms como .22s, então a unidade vem do próprio valor
export const ms = (nome) => {
  const v = token(nome);
  const n = parseFloat(v) || 0;
  return /ms$/.test(v) ? n : /s$/.test(v) ? n * 1000 : n;
};

export const reduz = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function useDesliza(chave) {
  const ref = useRef(null);
  const antes = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const agora = el.getBoundingClientRect();
    const a = antes.current;
    antes.current = agora;
    if (!a || reduz()) return;
    const dy = a.top - agora.top, dx = a.left - agora.left;
    const sx = a.width / (agora.width || 1);
    if (Math.abs(dy) < 0.5 && Math.abs(dx) < 0.5 && Math.abs(sx - 1) < 0.01) return;
    el.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${sx})`, transformOrigin: 'top left' }, { transform: 'none', transformOrigin: 'top left' }],
      { duration: ms('--dur-slow'), easing: token('--ease') },
    );
  }, [chave]);
  return ref;
}
