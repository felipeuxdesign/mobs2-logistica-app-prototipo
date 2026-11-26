// Os glifos da manobra (05-recursos/icones/manobra): desenhados pro app, traço de 4,2, na cor da manobra.
const GLIFOS = {
  frente: <><path d="M22 39 V9" /><path d="M14 16 l8 -8 l8 8" /></>,
  direita: <><path d="M15 38 V22 a8 8 0 0 1 8 -8 h9" /><path d="M27 7 l7 7 l-7 7" /></>,
  esquerda: <><path d="M29 38 V22 a8 8 0 0 0 -8 -8 h-9" /><path d="M17 7 l-7 7 l7 7" /></>,
  'leve-direita': <><path d="M16 39 V25 L29.5 11.5" /><path d="M19.5 10.5 H30.5 V21.5" /></>,
  'leve-esquerda': <><path d="M28 39 V25 L14.5 11.5" /><path d="M24.5 10.5 H13.5 V21.5" /></>,
  retorno: <><path d="M14 39 V17 a8 8 0 0 1 16 0 v9" /><path d="M23 20 l7 7 l7 -7" /></>,
  chegada: <><path d="M22 40 C22 40 34 28 34 19 a12 12 0 0 0 -24 0 C10 28 22 40 22 40 Z" /><circle cx="22" cy="19" r="4.5" /></>,
};
export const NOMES_DA_MANOBRA = {
  frente: 'Siga em frente', direita: 'Vire à direita', esquerda: 'Vire à esquerda', 'leve-direita': 'Mantenha a direita',
  'leve-esquerda': 'Mantenha a esquerda', retorno: 'Faça o retorno', chegada: 'Chegou',
};
export default function Manobra({ glifo, tamanho = 46, cor = 'var(--nav-fg)' }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 44 44" fill="none" stroke={cor} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLIFOS[glifo]}
    </svg>
  );
}
