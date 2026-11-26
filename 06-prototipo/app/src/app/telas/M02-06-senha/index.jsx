// M02-06 · Primeiro acesso · senha: as cinco regras ficando verdes e a repetição igual; salvar abre a agenda.
import { TelaDaSenha } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';
import { regrasCumpridas } from '../../ds/campos.jsx';

export default function M02_06({ local, setLocal }) {
  const app = useApp();
  return (
    <TelaDaSenha local={local} setLocal={setLocal} titulo="Primeiro acesso" rotulo="Primeiro acesso · senha" rotuloBotao="Salvar e entrar" iconeDepois="arrow-right"
      aoSalvar={() => { app.cenario('feliz'); app.substituir(null, 'M04', {}, 'avancar'); }} />
  );
}

export const meta = {
  refDe: (l) => {
    const s = l.senha ?? '', r = l.repetir ?? '';
    if (r && s && r.length >= s.length && r !== s) return 'M02-12';
    if (r && r === s && regrasCumpridas(s).every(Boolean)) return 'M02-08';
    if (s) return 'M02-07';
    return 'M02-06';
  },
};
