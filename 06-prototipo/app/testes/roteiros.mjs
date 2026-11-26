// Os roteiros dos caminhos (PA-04), passo a passo, pelo que uma pessoa toca. O andar.mjs anda por eles.
// O veículo anda sozinho até cada cerca (PA-19, PA-25), e o 2× do player encurta a espera; o atalho da cerca só fica no retorno no
// meio do dia (PA-23). A A-01 acontece sozinha, e a rede volta no Tentar enviar agora da fila (PA-24).
import app from '../../../04-dados/mock/app.json' with { type: 'json' };

const P1 = app.paradas.find((x) => x.n === 1);
const registrarN = (k) => (k === 1 ? 'Registrar 1 entrega' : `Registrar ${k} entregas`);
// o canhoto de cada pedido: a câmera emenda a do próximo depois do Usar a foto (PA-30), e a do último abre o Quem recebeu
const canhotos = (k) => [{ app: 'Fotografar o canhoto' }, ...Array.from({ length: k }, () => [{ app: 'Fotografar' }, { app: 'Usar a foto' }]).flat()];
// na 9, a de dois pedidos no caminho, a câmera do segundo mostra o que ficou (M10-13, C-158): a miniatura do guardado abre a
// foto dele, e o x volta pra câmera como estava
const canhotosDaEmenda = [
  { app: 'Fotografar o canhoto' }, { app: 'Fotografar' }, { app: 'Usar a foto' },
  { chega: 'M10-13' },
  { ve: 'Canhoto do PED-88228 guardado' },
  { app: 'Abrir o canhoto do PED-88228' },
  { chega: 'M10-08' },
  { app: 'Fechar a foto' },
  { chega: 'M10-13' },
  { app: 'Fotografar' }, { app: 'Usar a foto' },
];
// quem recebeu: o traço e o nome; o Enter fecha o teclado
const quemRecebeu = (nome) => [{ assina: true }, { campo: 'Nome de quem recebeu', valor: nome }, { digita: '\n' }];
// a entrega da parada inteira (C-141): o botão conta os pedidos, cada um com o canhoto, e um nome e uma assinatura pra todos.
// Na 1ª parada do dia, quem recebeu abre em branco; da 2ª em diante, no palco do computador, já vem pronto (PA-31)
const entrega = (n) => {
  const p = app.paradas.find((x) => x.n === n);
  const k = p.pedidos.length;
  return [
    { naTela: 'M09' },
    { app: registrarN(k) },
    { chega: 'M10-00' },
    ...(n === 9 ? canhotosDaEmenda : canhotos(k)),
    ...(n === 1 ? quemRecebeu(p.recebedor) : []),
    { app: 'Usar a assinatura' },
    { app: registrarN(k) },
  ];
};
// a não-entrega com as duas fotos, cada uma na câmera dela (C-139) e na conferência dela, com a pergunta do que tem que
// aparecer (M11-12 e M11-13, C-201); na parada inteira, a conferência diz quantos pedidos a foto cobre, no título
const duasFotos = (pedidos) => [
  { app: 'Situação' }, { app: 'Fotografar' },
  { chega: 'M11-12' }, { ve: pedidos ? `Foto da situação · ${pedidos} pedidos` : 'O que impediu a entrega aparece?' },
  { app: 'Usar a foto' },
  { app: 'Fachada' }, { app: 'Fotografar' },
  { chega: 'M11-13' }, { ve: pedidos ? `Foto da fachada · ${pedidos} pedidos` : 'A frente do local e o nome aparecem?' },
  { app: 'Usar a foto' },
];

export const ROTEIROS = {
  'caminho-feliz': {
    endereco: '',
    passos: [
      { naTela: 'M01' }, // a senha já vem preenchida (PA-20): um toque no Entrar
      { app: 'Entrar' },
      { chega: 'M04-00', ate: 8000 },
      { app: 'Iniciar a pré-rota' },
      { chega: 'M05-00' },
      { app: 'Escolher o veículo' },
      { chega: 'M05-02' },
      { app: 'Confirmar o veículo' },
      { chega: 'M05-05' },
      { app: 'Confirmar a equipe' },
      { chega: 'M06-00' },
      { app: 'Carga conferida' },
      { app: 'Documentos do veículo' },
      { app: 'Iniciar o deslocamento' },
      { chega: 'M06-02' },
      // o veículo anda sozinho até cada cerca (PA-19, PA-25), e o palco do computador abre no 2× (PA-36)
      { chega: 'M06-03', ate: 20000 },
      { chega: 'M08-01', ate: 10000 },
      // a chegada na 1ª parada é como a das outras, com o km ocioso fechado no cartão; o início das entregas é a hora da
      // cerca, sem cartão e sem confirmação (C-99)
      { chega: 'M08-15', ate: 40000 },
      { app: 'Abrir a parada 1' },
      { chega: 'M09-00' },
      ...entrega(1),
      // a 2, a parada de sempre, logo depois da 1: o Navegar da M07 leva, e o veículo chega sozinho na cerca. O filme do
      // README mostra a ida e a chegada e corta o registro da 2 (filme: 'corta' até filme: 'volta'), que repete o da 1
      { naTela: 'M07', ate: 10000 },
      { app: 'Navegar' },
      { chega: 'M08-03', ate: 40000 },
      { app: 'Abrir a parada 2', filme: 'corta' },
      ...entrega(2),
      // o salto do dia é dito no palco (PA-35): fechada a 2, as da 3 à 8 se registram sozinhas, e o relógio vai pra 10:41
      { palcoVe: 'O dia andou até 10:41. As paradas 3 a 8 foram registradas com o mock.' },
      // o caminho feliz passa só pela 1, pela 2 e pela 9 (PA-21): da 3 à 8 e a 10 se registram sozinhas, com os desfechos do mock
      { naTela: 'M07', ate: 10000, filme: 'volta' },
      { app: 'Mais ações' },
      { app: 'Iniciar pausa' },
      { chega: 'M16-00' },
      { app: 'Refeição' },
      { foto: 'pausa' },
      { espera: 3000 },
      { foto: 'pausa-depois' },
      { app: 'Retomar as entregas' },
      { palcoVe: 'O dia andou até 11:20. A refeição durou 38 min, como no mock.' },
      // da M07, o Navegar leva adiante; na navegação, o veículo chega sozinho na cerca
      { naTela: 'M07', ate: 10000 },
      { app: 'Navegar' },
      { chega: 'M08-03', ate: 40000 },
      { app: 'Abrir a parada 9' },
      ...entrega(9),
      { palcoVe: 'O dia andou até 12:09. A parada 10 foi registrada com o mock.' },
      // a 10 se registra sozinha, e a volta abre com a rede (a queda das 12:05 fica nos estados)
      { chega: 'M12-00', ate: 10000 },
      { app: 'Navegar até a UO' },
      { naTela: 'M08' },
      { chega: 'M12-01', ate: 40000 },
      { app: 'Concluir a chegada' },
      { chega: 'M12-02' },
      { chega: 'M12-03', ate: 10000 },
      { app: 'Ir pro encerramento' },
      { chega: 'M13-00' },
      { app: 'Encerrar a rota' },
      { chega: 'M13-01' },
      { app: 'Encerrar a rota', ultimo: true },
      { naTela: 'M13-02' },
      { app: 'Linha do tempo' },
      { chega: 'M13-03' },
      // o início das entregas é a chegada na cerca da 1ª parada, às 07:05 (C-99)
      { ve: /07:05\s*Início das entregas/ },
      { app: 'Voltar', exato: true },
      { app: 'As 10 paradas' }, // a lista das paradas, com o desfecho e a hora de cada uma (C-135)
      { chega: 'M13-04' },
      { app: 'Hortifruti Gutierrez' },
      { app: 'Voltar', exato: true },
      { chega: 'M13-02' },
      { app: 'Voltar ao início' },
      { naTela: 'M04' },
      { app: 'AR' },
      { naTela: 'M04-03' },
      { app: 'Escuro' },
      { foto: 'escuro' },
      { app: 'Automático' },
      { app: 'Sair', exato: true },
      { chega: 'M04-05' },
      { app: 'Sair', exato: true, ultimo: true },
      { naTela: 'M01', ate: 8000 },
    ],
  },
  'primeiro-acesso': {
    endereco: '?caminho=primeiro-acesso',
    passos: [
      { naTela: 'M01' },
      { app: 'Entrar' },
      { naTela: 'M02', ate: 8000 },
      { app: 'Enviar o código' },
      { naTela: 'M02-02', ate: 8000 },
      { naTela: 'M02-06', ate: 8000 }, // o código chega sozinho e a senha nova já vem preenchida (PA-22)
      { app: 'Salvar e entrar' },
      { naTela: 'M04', ate: 8000 },
    ],
  },
  'esqueci-a-senha': {
    endereco: '?caminho=esqueci-a-senha',
    passos: [
      { naTela: 'M01' },
      { app: 'Esqueci minha senha' },
      { naTela: 'M03' },
      { app: 'Continuar' }, // o telefone do cadastro já vem preenchido (PA-22)
      { naTela: 'M03-01', ate: 8000 },
      { naTela: 'M03-02', ate: 8000 }, // o código chega sozinho e a senha nova já vem preenchida (PA-22)
      { app: 'Salvar a nova senha' },
      { chega: 'M03-03', ate: 8000 },
      { app: 'Entrar' }, // de volta ao login, já com a senha nova
      { naTela: 'M04', ate: 8000 },
    ],
  },
  'retorno-no-meio-do-dia': {
    endereco: '?caminho=retorno-no-meio-do-dia',
    passos: [
      { naTela: 'M14' },
      { app: 'Voltar à UO sem encerrar' },
      { chega: 'M14-06' },
      { app: 'Reabastecimento' },
      { app: 'Voltar à UO pra reabastecer' },
      { foto: 'retorno-indo' },
      // a ida até a UO anda no mapa como as outras pernas, sem atalho de cerca (PA-36)
      { chega: 'M14-08', ate: 30000 },
      { ve: 'Reabastecimento · desde 10:12' },
      { app: 'Sair de novo pra parada 7' },
      { naTela: 'M07' },
      { app: 'Navegar' },
      { chega: 'M08-03', ate: 40000 },
      { app: 'Abrir a parada 7' },
      { naTela: 'M09' },
    ],
  },
  // o player da perna nas partes de mapa (PA-25): aberto pelo endereço, nada toca sozinho e o play continua; a volta à UO
  // anda sozinha depois do Navegar até a UO; um estado parado; e o primeiro acesso na linha M02 (PA-24)
  mundo: {
    endereco: '?ref=M06-02',
    passos: [
      { palco: 'Continuar a perna' },
      { chega: 'M06-03', ate: 20000 },
      { vai: '?ref=M08-00' },
      { palco: 'Continuar a perna' },
      { chega: 'M08-03', ate: 40000 },
      { app: 'Abrir a parada 9' },
      { naTela: 'M09' },
      { vai: '?ref=M12-00' },
      { app: 'Navegar até a UO' },
      { chega: 'M12-01', ate: 40000 },
      { vai: '?ref=M08-00' },
      { palco: 'sem GPS' },
      { chega: 'M08-08' },
      { palco: 'Voltar ao fluxo' },
      { chega: 'M08-00' },
      // o código errado mora na coluna do primeiro acesso, a linha M02 (no painel, em Fora do caminho)
      { vai: '?ref=M02-02&caminho=primeiro-acesso' },
      { palco: 'código errado' },
      { chega: 'M02-10' },
      { palco: 'Voltar ao fluxo' },
      { chega: 'M02-02' },
    ],
  },
  // a parada inteira não entregue (C-144): na 1ª parada, os dois pedidos marcados, um motivo, um jogo de fotos e uma
  // observação, e cada pedido com o seu registro; o app volta pra rota, rumo à 2, com o toast (M11-11). Na 9, a última do
  // caminho, a 10 se registra sozinha e a volta abre (PA-21): por isso os roteiros da não-entrega começam na 1
  'parada-inteira-nao-entregue': {
    endereco: '?ref=M08-15',
    passos: [
      { app: 'Abrir a parada 1' },
      { chega: 'M09-00' },
      { app: 'Não foi possível entregar' },
      { chega: 'M11-09' },
      { ve: P1.pedidos[0] }, { ve: P1.pedidos[1] },
      { app: 'Estabelecimento fechado' },
      { chega: 'M11-10' },
      ...duasFotos(2),
      { campo: 'Observação', valor: 'Portas fechadas, sem aviso na fachada.' },
      { app: 'Registrar 2 não-entregas' },
      { naTela: 'M07', ate: 8000 },
      { ve: '2 não-entregas registradas' },
      { ve: 'Os 2 pedidos voltam com você pra UO.' },
    ],
  },
  // nenhuma marcada (M10-11): as duas desmarcadas levam pra não-entrega da parada inteira, sem canhoto e sem assinatura
  'nenhuma-marcada': {
    endereco: '?ref=M08-15',
    passos: [
      { app: 'Abrir a parada 1' },
      { app: 'Registrar 2 entregas' },
      { chega: 'M10-00' },
      { app: P1.pedidos[0] },
      { app: P1.pedidos[1] },
      { chega: 'M10-11' },
      { ve: 'Nenhuma marcada.' },
      { app: 'Abrir a não-entrega das 2' },
      { chega: 'M11-09' },
      { app: 'Janela de entrega estourada' },
      { chega: 'M11-10' },
      { app: 'Registrar 2 não-entregas' },
      { naTela: 'M07', ate: 8000 },
      { ve: '2 não-entregas registradas' },
    ],
  },
  // a parcial (M10-10): uma entregue, com o canhoto dela e quem recebeu; a outra abre a não-entrega dela, com o pedido
  // no subtítulo
  parcial: {
    endereco: '?ref=M08-15',
    passos: [
      { app: 'Abrir a parada 1' },
      { app: 'Registrar 2 entregas' },
      { chega: 'M10-00' },
      { app: P1.pedidos[1] },
      { chega: 'M10-10' },
      ...canhotos(1),
      ...quemRecebeu(P1.recebedor),
      { app: 'Usar a assinatura' },
      { app: 'Registrar 1 e abrir a' },
      { chega: 'M11-00', ate: 8000 },
      { ve: `${P1.pedidos[1]} · ${P1.nome}` },
      { app: 'Cliente ausente' },
      { chega: 'M11-02' },
      ...duasFotos(),
      { chega: 'M11-06' },
      { app: 'Registrar a não-entrega' },
      { naTela: 'M07', ate: 8000 },
      { ve: 'Não-entrega registrada' },
    ],
  },
  // o Voltar da parada (C-145): abre o acompanhamento com a parada em destaque, e um toque na linha dela volta pra parada
  'voltar-da-parada': {
    endereco: '?ref=M09-00',
    passos: [
      { app: 'Voltar', exato: true },
      { chega: 'M07-10' },
      { ve: 'Na parada · 2 por registrar' },
      { app: 'Drogaria Centro Sul' },
      { chega: 'M09-00' },
    ],
  },
  // o botão Paradas (C-157): no canto do cartão da próxima parada, o mesmo da navegação, abre o acompanhamento com a lista
  // no meio, e o Voltar traz de volta. A alça da lista só muda a altura: um toque passa pra seguinte (do meio pra aberta,
  // da aberta pra recolhida, da recolhida pro meio), o Enter e o Espaço também, as setas sobem e descem sem o palco tirar
  // o foco dela, e o arrasto assenta na altura mais perto
  paradas: {
    endereco: '?ref=M07-00',
    passos: [
      { chega: 'M07-00' },
      { app: 'Paradas', exato: true },
      { chega: 'M07-02' },
      { app: 'Altura da folha das paradas', papel: 'slider' },
      { chega: 'M07-04' },
      { app: 'Altura da folha das paradas', papel: 'slider' },
      { chega: 'M07-03' },
      { app: 'Altura da folha das paradas', papel: 'slider' },
      { chega: 'M07-02' },
      { tecla: 'Enter' },
      { chega: 'M07-04' },
      { tecla: 'Space' },
      { chega: 'M07-03' },
      { tecla: 'ArrowUp' },
      { chega: 'M07-02' },
      { tecla: 'ArrowDown' },
      { chega: 'M07-03' },
      { tecla: 'ArrowUp' },
      { chega: 'M07-02' },
      { arrasta: 'Altura da folha das paradas', dy: -140 },
      { chega: 'M07-02' },
      { arrasta: 'Altura da folha das paradas', dy: -260 },
      { chega: 'M07-04' },
      { arrasta: 'Altura da folha das paradas', dy: 500 },
      { chega: 'M07-03' },
      { app: 'Voltar', exato: true },
      { chega: 'M07-00' },
    ],
  },
  // a refeição prevista (C-146, C-147): andando, o chip no cartão e nenhuma faixa (M07-08); parado perto da hora, a faixa
  // no lugar do chip, com o Iniciar pausa (M07-09), que abre a pausa da refeição. No deslocamento o player não aparece
  // (só com o veículo andando no mapa da navegação), então cada um abre pela referência
  refeicao: {
    endereco: '?ref=M07-08',
    passos: [
      { chega: 'M07-08' },
      { ve: 'Refeição 10:45 a 11:15' },
      { naoVe: 'Iniciar pausa' },
      { vai: '?ref=M07-09' },
      { chega: 'M07-09' },
      { ve: 'Refeição às 10:45' },
      { naoVe: 'Refeição 10:45 a 11:15' },
      { app: 'Iniciar pausa' },
      { naTela: 'M16-01', ate: 8000 },
    ],
  },
  // o Mais ações na navegação (C-209, regra 10 da M08): os três pontos embaixo do zoom abrem a mesma folha das outras telas,
  // por cima da navegação. Com a folha aberta, a perna espera (PA-41): o veículo não chega na cerca atrás dela; fechada, a
  // perna continua e ele chega. A pausa aberta dali fecha na rota: o app volta pra M07, com o toast, e o Navegar retoma.
  // Na volta à UO, a rota é a M12: é pra ela que o app volta
  'mais-acoes-na-navegacao': {
    endereco: '?ref=M08-00',
    passos: [
      { chega: 'M08-00' },
      { app: 'Mais ações' },
      { chega: 'M14-00' },
      { ve: 'Durante a rota' },
      { app: 'Iniciar pausa' },
      { chega: 'M16-00' },
      { app: 'Descanso' },
      { naTela: 'M16-01' },
      { app: 'Retomar as entregas' },
      { naTela: 'M07', ate: 8000 },
      { ve: 'Pausa encerrada' },
      { app: 'Navegar' },
      { naTela: 'M08' },
      // a perna anda sozinha (PA-19); com a folha aberta por cima, ela espera
      { app: 'Mais ações' },
      { chega: 'M14-00' },
      { espera: 4000 },
      { naoVe: 'Você chegou' },
      { app: 'Fechar' },
      { chega: 'M08-00' },
      { chega: 'M08-03', ate: 40000 },
      // na volta à UO, a rota é a M12
      { vai: '?ref=M12-00' },
      { app: 'Navegar até a UO' },
      { naTela: 'M08' },
      { app: 'Mais ações' },
      { app: 'Iniciar pausa' },
      { app: 'Descanso' },
      { naTela: 'M16-01' },
      { app: 'Retomar as entregas' },
      { naTela: 'M12', ate: 8000 },
      { app: 'Navegar até a UO' },
      { naTela: 'M08' },
    ],
  },
  // o palco (palco.md): o teclado (Esc, as setas e o Enter), o material na url e no aparelho, o painel que fica aberto
  // com o toque dentro dele e a M01, que recomeça o dia sem trocar o tema nem o material
  palco: {
    endereco: '?ref=M10-00',
    passos: [
      { tecla: 'ArrowDown' },
      { tecla: 'ArrowDown' },
      { tecla: 'Enter' },
      { chega: 'M10-01' },
      { tecla: 'Escape' },
      { chega: 'M10-00' },
      { palco: 'Abrir o painel do protótipo' },
      { palco: 'Sólido' },
      { material: 'solido' },
      { endereco: 'material=solido' },
      // tocar dentro do painel não fecha ele: as linhas, uma atrás da outra, com ele aberto; a M01 recomeça o dia
      { palco: 'M07' },
      { naTela: 'M07' },
      { palco: 'M09' },
      { naTela: 'M09' },
      { palco: 'M01' },
      { chega: 'M01-00' },
      { material: 'solido' },
      { endereco: 'material=solido' },
      { palco: 'Vidro' },
      { material: 'vidro' },
      { endereco: 'material=vidro' },
      // ele fecha no Esc (e no x, no botão do canto ou clicando fora)
      { tecla: 'Escape' },
      { palco: 'Abrir o painel do protótipo' },
      { tecla: 'Escape' },
    ],
  },
};

// o caminho feliz inteiro no sólido (A12, PA-38): o link com ?material=solido abre no sólido, e o caminho anda igual ao
// vidro, do login ao Sair, com o material do começo ao fim
ROTEIROS['caminho-feliz-solido'] = {
  endereco: '?material=solido',
  passos: [
    { material: 'solido' },
    ...ROTEIROS['caminho-feliz'].passos,
    { material: 'solido' },
    { endereco: 'material=solido' },
  ],
};
