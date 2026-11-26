// Os ícones do app: Lucide 0.460, um por conceito, nos tamanhos e traços de 05-recursos/icones/icones.md
// (traço 2 de 20 pra cima, 2,2 abaixo). Botão só com ícone leva o nome acessível no botão, não aqui.
import { ICONES } from './icones.js';

export default function Icone({ nome, tamanho = 24, traco, cor, estilo, ...resto }) {
  const C = ICONES[nome];
  if (!C) throw new Error(`ícone fora do dicionário: ${nome}`);
  const t = traco ?? (tamanho < 20 ? 2.2 : 2);
  return <C size={tamanho} strokeWidth={t} color={cor ?? 'currentColor'} aria-hidden="true" style={estilo} {...resto} />;
}
