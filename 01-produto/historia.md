# A história do projeto

O app do motorista em uma página: o problema, de onde o desenho partiu, o que foi feito e as decisões que contam a história. A web da torre tem a página dela, na pasta `mobs2-logistica-web-prototipo`; as duas juntas contam o sistema.

## O problema

O motorista é quem produz o dado em que a torre confia: a saída, a chegada, a prova da entrega e o porquê da não-entrega. Se o app atrapalha, ele pula o registro, registra depois ou registra errado, e a torre volta a não saber o que aconteceu. O app precisa caber na rotina de quem dirige: uma mão livre, sol na tela, pressa e, às vezes, nenhuma rede.

## O ponto de partida

O desenho partiu de um requisito maduro: a spec do produto, com o escopo, as regras e as 33 telas do app, e um wireframe navegável com os fluxos já validados pelo gerente de produto. O wireframe definia o quê: as telas, as ações, os dados e as regras. O trabalho do desenho foi resolver o como, para o uso real no veículo e na calçada do cliente:

- a hierarquia de cada tela, com o que importa ao alcance do polegar;
- o tamanho do texto e do toque para quem usa o app em movimento, com pressa e no sol;
- o estado da rota visível só onde ele muda a decisão do motorista;
- o offline com um sinal só, sem ruído nas telas que funcionam igual com ou sem rede;
- os números iguais aos da web, para a torre e o motorista lerem o mesmo dia;
- as notas de revisão e os controles de simulação fora do app, no palco do protótipo.

## O que foi feito

1. **O domínio e o inventário primeiro**: a tese, os princípios que desempatam, o vocabulário e as 33 telas com cada momento e cada estado, antes de desenhar.
2. **O mock como contrato**: o app conta o mesmo dia da web (quinta, 17/09/2026, a R-014), e o que só o app mostra completa esse dia sem contradizê-lo: as horas das paradas 1 a 5, o dia depois das 11:20, a rede caindo às 12:05.
3. **Um mapa de verdade**: a mesma Belo Horizonte da web, desenhada a partir de latitude e longitude, em escala de rua e de cidade, nos dois temas. As linhas seguem as ruas por um motor de rota sobre o grafo das vias (C-108); o pino fica no endereço e o veículo para na rua da frente (C-109).
4. **O design system do app**, com os papéis e os nomes da web: 13 folhas (duas são o palco do protótipo, uma é o ícone e a marca, e as duas últimas, o material sólido, a alternativa ao vidro), tipo maior, toque de 48, botão de 56, vidro só no que flutua, o claro como padrão (o dia do motorista é de sol) e o escuro saindo dos mesmos tokens, com o contraste medido: os 22 pares passam nos dois temas.
5. **As telas**: 32 da spec e o Perfil (M04-03), em 169 quadros de 390 × 844 (o Início das entregas virou a chegada na 1ª parada, M08-15, em 23/11/2026), cada um com a ficha de comportamento, os estados, os textos e o movimento.
6. **As decisões escritas**: 83 decisões de construção (C-84 a C-131, C-133 a C-153, C-157 a C-159 e C-200 a C-210), cada uma com o que a spec dizia, o que o desenho fez e o porquê. Uma conferência tela por tela contra o wireframe registrou 17 delas (C-115 a C-131); as sete que mexem em regra estão em `08-handoff/o-que-o-produto-decide.md`, para o produto confirmar. Nas revisões entraram o Perfil, com a jornada, a Aparência e o Sair (C-133), e a ação da rota na barra de baixo, como em toda tela (C-134).
7. **A pasta como fonte da verdade**, e o protótipo construído a partir dela, comparado pixel a pixel com cada quadro (`PROCESSO.md`).

## Decisões que contam a história

- **O evento é do mundo, não do botão**: a saída nasce da cerca da portaria; sem GPS, existe o registro manual, que sobe marcado (C-98). O motorista não precisa lembrar de registrar a saída.
- **Andando, nada toma a tela**: o alerta de área é uma faixa na navegação, e o detalhe abre só no toque (D-15, M08-07, M08-05).
- **O app diz o que falta**: nenhum botão fica num cinza mudo ("Falta o canhoto e a assinatura", "Faltam 2 condições pra encerrar").
- **Nada se perde sem rede**: tudo grava com a hora do fato e sobe na ordem; o encerramento sem rede não prende o motorista no pátio (C-104, C-105).
- **A escolha que não pula**: o rádio em toda linha, para a linha não mudar de tamanho quando marca, e a marcada pintando até a borda do cartão (C-114). Um detalhe de 1 pixel que virou regra no app inteiro.
- **A marca na porta**: o login com o ícone do app e o LOGISTICS no centro do espaço de cima, o por mobs2 no pé e os campos perto do polegar (C-113, revista em 20/11/2026 com a A11).

## O sistema

A web e o app são um sistema só: a web planeja e acompanha, o app executa e prova. O mesmo dia, o mesmo motorista, os mesmos números, a mesma Belo Horizonte e os mesmos papéis de token: o 14 de 18 das 11:20 é o mesmo na torre e no celular.

## Os números

33 telas · 169 quadros, 338 nos dois temas · 13 folhas de design system · 83 decisões de construção e 41 do protótipo · 45 casos no mock · 76 ícones e 7 glifos de manobra · 1 Belo Horizonte desenhada a partir de latitude e longitude, em escala de rua.
