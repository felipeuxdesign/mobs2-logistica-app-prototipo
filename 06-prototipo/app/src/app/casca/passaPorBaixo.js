// O que rola passa por baixo do pé? A barra de ação (e a barra colada no teclado desenhado) mede o corpo que rola ao lado
// dela (.sc, irmão no .bd): com alguma coisa dele atrás do pé, a barra vira vidro com a borda de rolagem (ou ganha o fio,
// na sólida); sem nada, fica em repouso (.rp).
import { useLayoutEffect, useState } from 'react';

export function usePassaPorBaixo(ref) {
  const [porBaixo, setPorBaixo] = useState(false);
  useLayoutEffect(() => {
    const pe = ref.current;
    const bd = pe?.parentElement;
    if (!pe || !bd) return undefined;
    const corpos = [...bd.children].filter((el) => el !== pe && el.classList.contains('sc'));
    const medir = () => {
      const topo = pe.getBoundingClientRect().top;
      let passa = false;
      for (const sc of corpos) {
        const visivel = sc.getBoundingClientRect();
        for (const filho of sc.children) {
          const r = filho.getBoundingClientRect();
          // encostar no pé já conta: o corpo tem a folga de baixo e rola por trás dele (a M06-04 desenha assim)
          if (r.height > 0 && r.bottom > topo - 0.5 && r.top < visivel.bottom) { passa = true; break; }
        }
        if (passa) break;
      }
      setPorBaixo(passa);
    };
    medir();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(medir) : null;
    for (const sc of corpos) {
      sc.addEventListener('scroll', medir, { passive: true });
      ro?.observe(sc);
      for (const filho of sc.children) ro?.observe(filho);
    }
    return () => {
      for (const sc of corpos) sc.removeEventListener('scroll', medir);
      ro?.disconnect();
    };
  });
  return porBaixo;
}
