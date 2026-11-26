// M03-02 · Recuperar · nova senha: salvar volta pro login, com o usuário lembrado e o toast (C-95).
import { TelaDaSenha } from '../comum/Acesso.jsx';
import { useApp } from '../../estado/acoes.js';

export default function M03_02({ local, setLocal }) {
  const app = useApp();
  return (
    <TelaDaSenha local={local} setLocal={setLocal} titulo="Recuperar a senha" rotulo="Recuperar · nova senha" rotuloBotao="Salvar a nova senha" iconeAntes="check"
      aoSalvar={() => app.substituir(null, 'M01', { toast: 'senha-alterada', senha: local.senha }, 'voltar')} />
  );
}

export const meta = { refDe: () => 'M03-02' };
