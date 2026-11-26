// A vitrine (/?vitrine=1): as peças do app lado a lado, no claro e no escuro, fora do palco, pra conferir com as folhas.
import { useState } from 'react';
import { Botao, BotaoIcone, Etiqueta, Aviso, Cartao, Linha, Poco, Radio, Caixa, Chip, Seta, Cadeado, ChaveValor, Barra, Etapas, Esqueleto, Eyebrow, Ativo } from '../app/ds/pecas.jsx';
import { Campo, Codigo, RegrasDaSenha, regrasCumpridas, Busca } from '../app/ds/campos.jsx';
import { TecladoNumerico, TecladoAlfabetico, SugestaoDoSms } from '../app/ds/teclado.jsx';
import { Miniatura, LugarVazio } from '../app/ds/evidencia.jsx';
import { Cabecalho, FaixaDaFila, BarraDaPausa, Toast, Passos } from '../app/casca/casca.jsx';
import Manobra from '../app/ds/Manobra.jsx';
import { MarcaDoApp, PorMobs2 } from '../app/ds/Logo.jsx';
import { PECAS_DA_EXECUCAO } from '../app/ds/execucao.jsx';
import ComparaMapa from './ComparaMapa.jsx';

function Grupo({ titulo, nota, children }) {
  return (
    <section className="vitrine-grupo">
      <h2>{titulo}</h2>
      {nota && <p>{nota}</p>}
      <div className="vitrine-par">
        {['claro', 'escuro'].map((t) => (
          <div key={t} className="vitrine-lado aparelho" data-tema={t} style={{ width: 'auto', height: 'auto', overflow: 'visible' }}>
            <div className="vitrine-rotulo">{t}</div>
            <div className="vitrine-pecas">{children}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Vitrine() {
  const q = new URLSearchParams(window.location.search);
  if (q.get('mapa')) return <div className="vitrine" data-tema="escuro"><ComparaMapa chave={q.get('mapa')} tema={q.get('tema') ?? 'claro'} /></div>;
  return <VitrineDasPecas />;
}

function VitrineDasPecas() {
  const [senha, setSenha] = useState('Abc123');
  const [chip, setChip] = useState('Acidente');
  return (
    <div className="vitrine" data-tema="escuro">
      <header className="vitrine-cabeca">
        <h1>Vitrine das peças</h1>
        <p>As peças das folhas A04 a A08, uma vez cada, com os estados delas, nos dois temas.</p>
      </header>

      <Grupo titulo="Marca e manobra" nota="O ícone e o LOGISTICS do login (A11, C-113), o por mobs2 e os glifos da manobra, na cor da manobra">
        <MarcaDoApp />
        <MarcaDoApp lado />
        <PorMobs2 />
        <div className="row" style={{ gap: 8, background: 'var(--glass-nav)', padding: 8, borderRadius: 'var(--radius-nav)', width: 'fit-content' }}>
          {['frente', 'direita', 'esquerda', 'leve-direita', 'leve-esquerda', 'retorno', 'chegada'].map((g) => <Manobra key={g} glifo={g} />)}
        </div>
      </Grupo>

      <Grupo titulo="Cabeçalhos e etapas" nota="A04 · voltar, fechar, Mais ações, sem rede, passos e as etapas da rota">
        <div className="ph-amostra"><Cabecalho voltar={() => {}} titulo="Veículo da viagem" subtitulo="R-014 · VUC 3/4, o modelo da rota" /></div>
        <div className="ph-amostra"><Cabecalho fechar={() => {}} titulo="Registrar entrega" subtitulo="Parada 9 · Drogaria Centro Sul" /></div>
        <div className="ph-amostra"><Cabecalho voltar={() => {}} titulo="Rota R-014" subtitulo="14 de 18 entregas · 8 de 10 paradas" mais={() => {}} /></div>
        <div className="ph-amostra"><Cabecalho fechar={() => {}} titulo="Registrar entrega" subtitulo="Parada 10 · Conveniência Barro Preto" /></div>
        <div className="ph-amostra"><Cabecalho voltar={() => {}} titulo="Primeiro acesso" subtitulo="Passo 2 de 3" /><Passos atual={2} /></div>
        {['pre', 'saida', 'entregas', 'retorno', 'encerrada'].map((e) => <div key={e} className="ph-amostra"><Etapas atual={e} /></div>)}
        <div className="ph-amostra"><Etapas atual="encerrada" encerrada /></div>
      </Grupo>

      <Grupo titulo="Faixas" nota="A04 · âmbar, o tom de atenção; sem rede, a faixa é o único sinal (C-90)">
        <FaixaDaFila n={2} aoVer={() => {}} />
        <FaixaDaFila texto={<><b>Sem rede.</b> O registro fica no aparelho e sobe quando a rede voltar.</>} />
        <BarraDaPausa minutos={23} tipo="Refeição" aoRetomar={() => {}} />
      </Grupo>

      <Grupo titulo="Botões" nota="A06 · principal, pressionado, carregando, secundário, texto, travado e os pequenos do cartão">
        <Botao icone="package-check">Registrar entrega</Botao>
        <Botao icone="package-check" className="pri pr">Registrar entrega</Botao>
        <Botao carregando>Entrando</Botao>
        <Botao variante="sec" icone="map-pin">Cheguei</Botao>
        <Botao variante="ghost" icone="circle-x">Não foi possível entregar</Botao>
        <Botao variante="dis">Falta o canhoto e a assinatura</Botao>
        <div className="row" style={{ gap: 12 }}>
          <Botao variante="sec" sm icone="map-pin">Cheguei</Botao>
          <Botao sm icone="navigation">Navegar</Botao>
        </div>
        <div className="row"><BotaoIcone icone="chevron-left" rotulo="Voltar" /><BotaoIcone icone="x" rotulo="Fechar" /><BotaoIcone icone="ellipsis" rotulo="Mais ações" /></div>
      </Grupo>

      <Grupo titulo="Campos" nota="A06 · vazio, conferido, em foco, com erro, texto longo">
        <Campo rotulo="Usuário" icone="user" placeholder="Seu usuário" />
        <Campo rotulo="Código da empresa" icone="building-2" valor="LOGMINAS-01" conferido ajuda="Log Minas Transportes · fica salvo neste aparelho" soLeitura nw />
        <Campo rotulo="Senha" icone="lock" tipo="password" valor={senha} aoMudar={setSenha} foco />
        <Campo rotulo="Hodômetro de saída" icone="gauge" valor="184.175 km" soLeitura erro="100 km acima do último registro (184.075 km)." />
        <Campo rotulo="Observação" area valor="Portão fechado, ninguém atendeu o interfone." aoMudar={() => {}} />
      </Grupo>

      <Grupo titulo="Código, teclado e senha" nota="A06 · vazio com o cursor, digitando, conferido, errado">
        <Codigo digitos="" />
        <Codigo digitos="461" />
        <Codigo digitos="461027" estado="ok" />
        <Codigo digitos="461072" estado="erro" />
        {/* o teclado do iPhone, como os quadros desenham (PA-10): o numérico com a sugestão do SMS e o alfabético */}
        <div style={{ width: 390 }}>
          <SugestaoDoSms codigo="461027" aoTocar={() => {}} />
          <TecladoNumerico aoDigito={() => {}} aoApagar={() => {}} />
        </div>
        <div style={{ width: 390 }}><TecladoAlfabetico retorno="ir" /></div>
        <RegrasDaSenha cumpridas={regrasCumpridas('Abc123')} />
        <RegrasDaSenha cumpridas={regrasCumpridas('Abcdef12!')} />
      </Grupo>

      <Grupo titulo="Busca e escolha" nota="A06 · rádio no fim de toda linha; caixa; chips">
        <Busca valor="" aoMudar={() => {}} placeholder="Buscar motivo" />
        <Busca valor="aus" aoMudar={() => {}} placeholder="Buscar motivo" foco />
        <Cartao>
          <div className="ls">
            <Linha titulo="Cliente ausente" apoio="Pede foto da situação" fim={<Radio on />} sel onClick={() => {}} />
            <Linha titulo="Estabelecimento fechado" apoio="Pede foto da situação" fim={<Radio />} onClick={() => {}} />
          </div>
        </Cartao>
        <Cartao>
          <div className="ls ind">
            <Linha poco={<Poco icone="user" />} titulo="30112 - Tiago Silva" apoio="Na escala desta rota" fim={<Caixa on />} sel onClick={() => {}} />
            <Linha poco={<Poco icone="user" tom="ne" />} titulo="30137 - Leandro Reis" apoio="Na R-031, das 12:00 às 18:40" fim={<Cadeado />} off />
          </div>
        </Cartao>
        <div className="chs">{['Pane mecânica', 'Acidente', 'Determinação do gestor', 'Outro'].map((c) => <Chip key={c} on={chip === c} onClick={() => setChip(c)}>{c}</Chip>)}</div>
      </Grupo>

      <Grupo titulo="Linhas, etiquetas e avisos" nota="A06 · com ponto é status; com ícone, informação; contorno é o calculado">
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <Etiqueta tom="ne" ponto>Não iniciada</Etiqueta><Etiqueta tom="in" ponto>Em andamento</Etiqueta><Etiqueta tom="ok" ponto>Concluída</Etiqueta>
          <Etiqueta tom="wa" ponto>6 min atrasado</Etiqueta><Etiqueta tom="da" icone="calendar-x">Passa da janela</Etiqueta><Etiqueta tom="pr" icone="navigation">1,1 km · 10 min</Etiqueta><Etiqueta tom="ol">Calculado</Etiqueta>
        </div>
        <Aviso tom="in">Não é o retorno final: você vai ao CD Barreiro e sai de novo.</Aviso>
        <Aviso tom="ok">Chegada às <b>12:43</b> pela cerca da portaria.</Aviso>
        <Aviso tom="wa">A tolerância vai até <b>11:25</b>.</Aviso>
        <Aviso tom="da">Usuário ou senha não conferem. Confira e tente de novo.</Aviso>
        <Cartao><div className="ls"><Linha poco={<Poco icone="truck" />} titulo="Trocar veículo" apoio="Pane, acidente ou pedido do gestor" fim={<Seta />} onClick={() => {}} /></div></Cartao>
      </Grupo>

      <Grupo titulo="Cartões, chave e valor, progresso, esqueleto" nota="A06 · o progresso conta entregas">
        <Cartao pd><ChaveValor itens={[['Veículo', <Ativo codigo="V-014" />], ['Auxiliar', '30112 - Tiago Silva']]} /></Cartao>
        <Barra partes={[['ok', 72], ['da', 6]]} />
        <div className="cd pd" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}><Esqueleto l="60%" a={18} /><Esqueleto l="40%" a={14} /><Esqueleto l="100%" a={44} /></div>
      </Grupo>

      <Grupo titulo="Evidência" nota="A07 · a miniatura conferida e o lugar vazio">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Miniatura foto="canhoto" rotulo="Canhoto" apoio="11:37 · 1,2 MB" />
          <Miniatura foto="assinatura" rotulo="Assinatura" apoio="11:37" />
          <Miniatura foto="situacao" rotulo="Situação" apoio="08:09 · 1,4 MB" />
          <Miniatura foto="fachada" rotulo="Fachada" apoio="08:09 · 1,1 MB" />
        </div>
        <LugarVazio icone="camera" titulo="Fotografar o canhoto" apoio="Inteiro na foto, com a assinatura e a data legíveis" />
      </Grupo>

      <Grupo titulo="Toast" nota="A04 · confirma sem parar o trabalho">
        <div style={{ position: 'relative', height: 160 }}>
          <Toast titulo="2 entregas registradas" texto="Parada 9 fechada · 16 de 18 entregas" posicao={{ top: 0 }} fixo />
          <Toast icone="cloud-off" corIcone="var(--warning)" titulo="Entrega registrada no aparelho" texto="Sobe quando a rede voltar" posicao={{ top: 80 }} fixo />
        </div>
      </Grupo>

      {PECAS_DA_EXECUCAO.map(({ titulo, nota, Amostra }) => (
        <Grupo key={titulo} titulo={titulo} nota={nota}><Amostra /></Grupo>
      ))}
    </div>
  );
}
