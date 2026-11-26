// M03-01 · Recuperar · código: a mesma peça da M02-02, no caminho da recuperação.
import { SENHA_NOVA } from '../M02-06-senha/referencias.js';
import { TelaDoCodigo } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';

export default function M03_01({ local, setLocal }) {
  const app = useApp();
  return <TelaDoCodigo local={local} setLocal={setLocal} titulo="Recuperar a senha" rotulo="Recuperar · código" aoConferir={() => setTimeout(() => app.ir('M03-02', { senha: SENHA_NOVA, repetir: SENHA_NOVA }), 300)} />;
}

export const meta = { refDe: (l) => (l.estado === 'erro' ? 'M03-05' : 'M03-01') };
