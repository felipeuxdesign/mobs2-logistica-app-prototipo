// M02-02 · Primeiro acesso · código: seis dígitos por SMS, com o teclado do app; três erros travam (C-116).
import { SENHA_NOVA } from '../M02-06-senha/referencias.js';
import { TelaDoCodigo } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';

export default function M02_02({ local, setLocal }) {
  const app = useApp();
  return <TelaDoCodigo local={local} setLocal={setLocal} titulo="Primeiro acesso" rotulo="Primeiro acesso · código" aoConferir={() => setTimeout(() => app.ir('M02-06', { senha: SENHA_NOVA, repetir: SENHA_NOVA }), 300)} />;
}

export const meta = {
  refDe: (l) => {
    if (l.estado === 'travado') return 'M02-11';
    if (l.estado === 'erro') return 'M02-10';
    if (l.estado === 'conferindo') return 'M02-04';
    if ((l.restante ?? 30) <= 0) return 'M02-05';
    if ((l.digitos ?? '').length) return 'M02-03';
    return 'M02-02';
  },
};
