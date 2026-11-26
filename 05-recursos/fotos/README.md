# As fotos do mock

As fotos que o motorista tira no dia e as cenas das quatro câmeras desenhadas (a do canhoto tem uma cena por pedido), soltas, iguais às dos quadros. São fotos, não interface: as mesmas nos dois temas, e as cores delas não são token. No protótipo, o disparo da câmera devolve a foto daqui (PA-09); no produto, é a foto de verdade.

| Arquivo | O que é | Tamanho | Onde aparece |
|---|---|---|---|
| `canhoto.svg` | o canhoto do 1º pedido da parada (na 9, o PED-88228): o formulário branco, assinado e datado | 96 × 72 | M10-03 a M10-07, M10-10, M10-12 e as folhas A02 e A07 · a miniatura do canhoto, com o pedido no título e `Canhoto`, a hora e 1,2 MB embaixo |
| `canhoto-2.svg` | o canhoto do 2º pedido da parada (na 9, o PED-88229), de outro fornecedor: a via amarela, com o bloco verde do fornecedor e uma tabela, o carimbo azul da drogaria ao lado da assinatura, em cima da caixa entregue | 96 × 72 | M10-04 a M10-07 e as folhas A02 e A07 · a miniatura do canhoto, com o pedido no título e `Canhoto`, 11:35 e 1,1 MB embaixo |
| `assinatura.svg` | a assinatura do recebedor da parada 9 | 96 × 72 | M10-07, M10-10, M10-12 e a A07 · a miniatura da assinatura, com o nome de quem recebeu no título e `Assinatura` e a hora embaixo |
| `situacao.svg` | a situação da parada 3: o portão fechado e o interfone, cliente ausente | 96 × 72 | M11-06 e a A07 · miniatura `Situação`, 08:09 · 1,4 MB |
| `fachada.svg` | a fachada da parada 3: a frente do Hortifruti Gutierrez, com o nome | 96 × 72 | M11-06 e a A07 · miniatura `Fachada`, 08:09 · 1,1 MB |
| `painel.svg` | o painel do V-014 com a luz do freio acesa | 96 × 72 | M14-04 · miniatura `Painel`, com a hora e 0,9 MB |
| `camera-canhoto.svg` | a cena da câmera do canhoto do 1º pedido | 390 × 700 | M10-01, M10-02 e M10-08 · o fundo da câmera, por baixo do guia; na M10-13, a miniatura do guardado, cortada no meio |
| `camera-canhoto-2.svg` | a cena da câmera do canhoto do 2º pedido: a via amarela em cima da caixa, no papelão com a fita | 390 × 700 | M10-13 · o fundo da câmera, por baixo do guia |
| `camera-situacao.svg` | a cena da câmera da situação: o portão fechado e o interfone da parada 3 | 390 × 700 | M11-03 · o fundo da câmera, por baixo do guia |
| `camera-fachada.svg` | a cena da câmera da fachada: a frente da parada 3, com o nome | 390 × 700 | M11-04 · o fundo da câmera, por baixo do guia |
| `camera-painel.svg` | a cena da câmera da ocorrência: o painel do V-014 com a luz do freio acesa | 390 × 700 | M14-03 · o fundo da câmera, por baixo do guia |

- A miniatura corta a foto no meio, com a proporção do espaço (`preserveAspectRatio="xMidYMid slice"`), dentro de uma caixa de 88 de altura com o raio de 12, o contorno de 1 px por dentro e o sinal de conferido no canto (A07, foto da evidência).
- A cena da câmera ocupa os 700 de cima do quadro; o guia de enquadramento, o véu de 45% e o pé da câmera vão por cima (M10-01, M10-13, M11-03, M11-04, M14-03).
- Os canhotos alternam, pedido a pedido: o 1º pedido da parada usa o `canhoto.svg` e a `camera-canhoto.svg`; o 2º, o `canhoto-2.svg` e a `camera-canhoto-2.svg`; o 3º volta ao primeiro, e assim por diante (PA-39). Nenhuma das duas tem número legível: o pedido está sempre no texto da tela.
