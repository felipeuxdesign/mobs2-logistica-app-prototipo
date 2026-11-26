// A entrada do protótipo: lê o endereço (PA-03) e decide o que mostra: o palco com o aparelho, o aparelho sozinho
// (os testes de fidelidade), o app em tela cheia no celular (com a gaveta do palco, ?palco=1) ou a vitrine das peças.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@recursos/fontes/inter-arquivos.css';
import '@ds/tokens.css';
import './estilo/excecoes.css';
import './estilo/quadro.css';
import './estilo/base.css';
import './app/ds/vidro.css';
import './app/ds/solido.css';
import './palco/palco.css';
import Raiz from './Raiz.jsx';

createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <Raiz />
  </StrictMode>,
);
