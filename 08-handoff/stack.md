# A stack do produto real

A definir pelo time. O protótipo usa Vite, React 18 e JavaScript, dentro de um palco no navegador, porque é o padrão da casa pra protótipo; isso não decide nada do produto (nativo, multiplataforma ou web instalável é escolha do time).

O que o desenho já pede de qualquer stack:

- tokens como variáveis (`03-design-system/tokens.json` é o formato neutro), com o escuro como um bloco de valores; o tema é a Aparência do Perfil (o Automático pelo `prefers-color-scheme`, Claro e Escuro guardados no aparelho);
- Inter 4.0 empacotada e algarismo tabular em todo número;
- Lucide 0.460.0 nos tamanhos de `05-recursos/icones/icones.md`, e os 7 glifos da manobra de `05-recursos/icones/manobra/`;
- o GPS em primeiro e em segundo plano: a pausa suspende a rota sem parar o rastreamento (spec), e a saída e a chegada nascem do cruzamento das cercas da UO e das paradas;
- armazenamento no aparelho com a fila em ordem: todo registro grava com a hora do fato, sobe na ordem do registro e tenta de novo sozinho (C-105); o login precisa de rede uma vez;
- a câmera do aparelho com a tela do app por cima (A câmera, abaixo), assinatura com o dedo e vibração;
- serviço de mapa com navegação por trechos, rumo pra cima, nos dois temas, com as cores de `05-recursos/mapa/mapa.md`, e o serviço de limite da via, quando confirmado;
- SMS pro código do primeiro acesso e da recuperação;
- os eventos com a hora do fato e a posição pra web, que é quem os mostra pra torre;
- quadro de referência de 390 × 844, respeitando as margens seguras do aparelho.

## O material: o vidro e o sólido

O desenho tem dois materiais pro que flutua sobre o conteúdo (o mapa, a lista): o vidro, que é o padrão, e o sólido, a alternativa com o mesmo desenho (A12, A13, C-153; as regras e a tabela dos valores estão em `03-design-system/notas-de-construcao.md`, O sólido).

- **No iOS 26 em diante, o vidro é o do sistema**, não um desenhado: as peças do app usam o material nativo, com a geometria dos quadros. Onde a peça do sistema traz o raio que acompanha o canto da tela (a folha e a barra no pé), vale o do sistema; os 28 dos quadros são o mesmo desenho num aparelho de canto genérico.
- **Nos outros casos, o sólido**, com os valores da tabela: no Android, no iPhone antes do iOS 26 e com Reduzir transparência ligado num vidro que o app desenha (o vidro do sistema já se ajusta sozinho). Ou se o time decidir trocar de vez.
- **A troca é do aparelho inteiro**, decidida pelo aparelho: nunca uma tela de cada, nunca um botão do app. Nada na Aparência nem no Perfil.
- **Só o material muda**: medida, espaçamento, a margem de 8, raio, sombra, texto, ícone, cor de papel, ordem e comportamento são os mesmos. O sólido é opaco (sem desfoque, sem transparência, sem brilho), e a peça se separa do fundo pelo fio de 1 (`--glass-rim`) e pela sombra do vidro. Nenhum token novo; fora dos tokens, só o fio do botão sobre a câmera, `rgba(255, 255, 255, 0.30)`.
- No protótipo, o material é escolha do palco e do endereço (`?material=solido`), com a preferência de menos transparência do navegador quando não tem escolha (`06-prototipo/prototipo.md`, PA-38): isso é simulação, não a regra do produto.

## A câmera

A tela da câmera é do app, por cima da câmera do aparelho, no iOS e no Android (A07; M10-01, M11-03, M11-04 e M14-03, e as conferências M10-02, M11-12, M11-13 e M14-10): a cena nos 700 de cima, o guia de enquadramento com o véu fora dele, a frase que diz o que enquadrar, o "1 de 2" quando a parada tem mais de um canhoto e o pé com o disparo. Como no resto do app, só o material muda: o sólido no Android, com o fio do botão sobre a câmera.

Nunca a câmera pronta do sistema: ela perde o guia, a frase e o "1 de 2", e no Android cada fabricante mostra a sua.
