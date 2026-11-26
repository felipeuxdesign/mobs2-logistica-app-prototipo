# O que o protótipo simula

Pra quem constrói o produto de verdade: o que no protótipo é de mentira, e como é no produto. Não copie a simulação.

| No protótipo | No produto |
|---|---|
| O dia é fixo: quinta, 17/09/2026. A hora de cada referência é a do quadro, e no caminho o relógio anda com a simulação | o relógio e o fuso do aparelho |
| Abre no login com o LOGMINAS-01 gravado e o anderson.ribeiro lembrado, e qualquer senha entra | o código da empresa digitado uma vez e a credencial da plataforma M2, conferida no servidor; a sessão de 30 dias no aparelho |
| O caminho feliz abre direto no login, com a senha preenchida, sem a abertura do sistema (PA-20; a abertura não tem quadro desde 19/10, fica escrita na C-113 e na A05) | a abertura do sistema e a senha que a pessoa digita (ou o login que o aparelho guarda) |
| O caminho feliz passa só pelas paradas 1, 2 e 9; as outras se registram sozinhas com o mock, com a não-entrega da 3 (PA-21) | cada parada registrada pelo motorista |
| No acesso, o telefone do cadastro, o código do SMS e a senha nova já vêm preenchidos (PA-22) | o motorista digita o telefone e a senha nova; o código chega por SMS e o servidor confere |
| Depois da primeira parada, no palco do computador, a folha Quem recebeu já abre com o nome e o traço (PA-31) | quem recebe escreve o nome e assina em toda entrega |
| Os canhotos: depois do Usar a foto, a câmera reabre no próximo pedido, com a miniatura do que ficou (PA-30); a hora de cada canhoto, na parada 9, é a do quadro; e as duas fotos de canhoto do mock alternam, pedido a pedido (PA-39) | a câmera do aparelho, um canhoto por pedido, com a hora e a posição de cada foto |
| A etiqueta e a faixa da refeição leem a pausa prevista do mock, e parado é o veículo do mock sem andar no minuto seguinte (PA-34) | a pausa prevista da escala e o veículo parado pelo GPS (a velocidade de verdade) |
| O código de 6 dígitos que vale é o do mock (461027), e nenhum SMS sai | o código por SMS pro telefone do cadastro, com o reenvio em 30 s e as três tentativas |
| O dado vem de JSON (`04-dados/mock/`) | a escala publicada pela web e os cadastros do M2 (pessoas, veículos, motivos, áreas) |
| A cerca vem da simulação: o veículo chega sozinho, na hora do mock (no retorno no meio do dia, pelo atalho do palco); a rede não cai no caminho feliz: o sem rede e a fila ficam nos estados, e aberta pelo endereço a fila volta a rede no Tentar enviar agora; os outros casos (o fora da janela, o Recalculando, a via sem limite, a rota reprogramada ou cancelada, sem a localização) são estados da coluna | o GPS do aparelho, em primeiro e em segundo plano, o cruzamento das cercas e o estado da rede |
| A navegação anda o V-014 pelo realizado do dia, no tempo do mock; a manobra, o que falta e a chegada de cada quadro são os do mock (`navegacao`) | a posição de verdade e a rota do serviço de mapa, recalculada quando o veículo sai dela |
| A BH é desenhada, então o km da linha não é o real: o que a tela escreve (o que falta e a distância da manobra) é a geometria escalada na ida e na volta pra fechar no mock, 9,2 km da cerca da UO à parada 1 e 10,4 km da parada 10 à portaria (C-111, `05-recursos/mapa/mapa.md`); entre dois quadros, a manobra é o que falta menos o que vai faltar nela (PA-07) | a distância de verdade, do serviço de mapa: nada de escala |
| No caminho, cada perna do mapa anda pela distância, uns 7 s entre paradas e uns 18 s na volta à UO, com o tempo do mock acelerado (PA-19, PA-25); o player da perna, no palco, mostra a linha do tempo até a cerca, pausa e escolhe a velocidade (0,5×, 1×, 2×); a cerca dispara na hora do mock | o tempo de verdade e o veículo de verdade |
| Com a folha do Mais ações aberta por cima da navegação, a perna espera, e continua quando a folha fecha (PA-41) | a navegação não para com a folha aberta (regra 10 da M08) |
| A conferência da carga na chegada chega sozinha uns 2 s depois (PA-18) | a expedição confere no sistema e o app recebe |
| O retorno no meio do dia anda por um caminho do protótipo, até a perna da volta do realizado, e chega na hora do quadro, 10:12 (PA-36) | o GPS do aparelho, na rota de verdade até a UO, e a cerca da portaria |
| O material vem do endereço ou da chave do palco e, sem eles, da preferência de menos transparência do navegador (PA-38) | o aparelho decide: o sólido no Android, no iPhone antes do iOS 26 ou com Reduzir transparência ligado num vidro que o app desenha (`stack.md`) |
| O mapa é a BH desenhada pelo código, sem tiles | o serviço de mapa com navegação, com as cores de `05-recursos/mapa/mapa.md` |
| O limite da via é o do quadro (40 ou 60) | o do serviço de limite da via, quando ele for confirmado (spec) |
| A câmera mostra a cena do mock com o guia e devolve a foto do mock (`05-recursos/fotos/`): o canhoto, a situação e a fachada da não-entrega e o painel da ocorrência (C-139); a hora da foto, nas paradas que os quadros mostram, é a do quadro, e o letreiro e o número da cena são os da parada (PA-09) | a câmera do aparelho, com a foto, a hora e a posição; sem permissão, o aviso no lugar da câmera, com a ação dos ajustes (C-140) |
| A assinatura desenha de verdade e some ao recarregar | a assinatura guardada no comprovante, com a hora e a posição |
| A vibração usa o `navigator.vibrate`, onde o navegador deixa | a vibração do sistema |
| Registrar funciona dentro da sessão e some ao recarregar | o registro grava no aparelho, com a hora do fato, e sobe pra web |
| A fila sobe quando o palco devolve a rede; o item que falha é um caso | o envio de verdade, na ordem do registro, com a nova tentativa sozinha e o Tentar agora |
| No palco, com um campo em foco, o teclado do iPhone é desenhado no pé do aparelho, como nos quadros, e o corpo sobe o quanto o quadro mostra; no numérico, as teclas digitam com o clique, e no código a sugestão do SMS preenche os seis (PA-10, PA-27). No celular de verdade, o teclado é o do aparelho | o teclado do sistema, com o app na altura que sobra acima dele: no login, o ícone de 88 vai a 44, com o LOGISTICS do lado (M01-01); no código, o campo pede o código do SMS (`one-time-code`) |
| O celular do motorista prefere o claro: o app abre no Automático, no claro (`?celular=escuro` muda); o Modo escuro do palco é a mesma chave da Aparência | o Automático segue o tema do celular; Claro e Escuro ficam guardados no aparelho (M04-03, C-133) |
| A troca de motorista aceita qualquer credencial que não seja vazia | a credencial de quem assume, conferida no servidor |
| A coleta pelo embarcado é só estado (M04-20, M07-07 e M09-04): o caminho do dia é o da coleta pelo app (PA-28) | a parada fecha sozinha pela cerca do ponto, com a permanência da escala, e o app recebe o fechamento |
| Nada sai do aparelho: onde o app diz que a torre recebeu, é texto do app | cada evento sobe pra web com a hora do fato e a posição, e aparece no Ao vivo, na Gestão de viagens, em Violações e ocorrências e no Log |
