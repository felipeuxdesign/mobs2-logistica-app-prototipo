# M12 · Retorno à UO

Esta linha junta 2 telas, cada uma começando no quadro que leva o nome dela: Retorno à UO (M12-00) e Chegada na UO (M12-02).

## Retorno à UO · M12

O desfecho da última parada abre a perna de volta. A chegada é cerca: entrar na portaria registra sozinho. A carga que não foi entregue volta com o motorista. Com registro no aparelho, a faixa da fila leva à fila (M12-04). Sem GPS, a chegada manual. A chegada que passa da janela diz por quanto, e o alerta fecha com ela (M12-06).

Fluxo: Pausa, retorno e encerramento · Quadros: 5 · No protótipo: caminho feliz

### Elemento-assinatura

O mapa da volta e a carga que volta, com o pedido e o porquê.

### Casca

Cabeçalho com as etapas no Retorno; Navegar até a UO no dock.

### Semente

Com que dado a tela abre no protótipo:

fim das entregas às 12:09; chegada às 12:43; ocioso da volta 10,4 km; PED-88207.

## Chegada na UO · M12-02

O hodômetro de chegada vem sugerido pelo km do dia e o motorista confere no painel. A carga não entregue espera a conferência da expedição; conferida, o encerramento libera. Sem carga pra conferir, a devolução diz Nada a devolver, e o encerramento libera direto (M12-07).

Fluxo: Pausa, retorno e encerramento · Quadros: 3 · No protótipo: caminho feliz

### Elemento-assinatura

O hodômetro sugerido e a carga que muda de a conferir pra conferida.

### Casca

Cabeçalho com as etapas; o botão espera a conferência.

### Semente

Com que dado a tela abre no protótipo:

hodômetro 184.075 na saída e 184.217 na chegada; carga conferida às 12:48.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M12-00 | Retorno à UO | tela | rumo ao CD Barreiro | [png](quadros/claro/png/00-tela-retorno-a-uo-rumo-ao-cd-barreiro.png) · [html](quadros/claro/html/00-tela-retorno-a-uo-rumo-ao-cd-barreiro.html) | [png](quadros/escuro/png/00-tela-retorno-a-uo-rumo-ao-cd-barreiro.png) · [html](quadros/escuro/html/00-tela-retorno-a-uo-rumo-ao-cd-barreiro.html) |
| M12-01 | Retorno à UO | momento | chegada na cerca da UO | [png](quadros/claro/png/01-momento-chegada-na-cerca-da-uo.png) · [html](quadros/claro/html/01-momento-chegada-na-cerca-da-uo.html) | [png](quadros/escuro/png/01-momento-chegada-na-cerca-da-uo.png) · [html](quadros/escuro/html/01-momento-chegada-na-cerca-da-uo.html) |
| M12-02 | Chegada na UO | tela | hodômetro e carga a conferir | [png](quadros/claro/png/02-tela-chegada-na-uo-hodometro-e-carga-a-conferir.png) · [html](quadros/claro/html/02-tela-chegada-na-uo-hodometro-e-carga-a-conferir.html) | [png](quadros/escuro/png/02-tela-chegada-na-uo-hodometro-e-carga-a-conferir.png) · [html](quadros/escuro/html/02-tela-chegada-na-uo-hodometro-e-carga-a-conferir.html) |
| M12-03 | Chegada na UO | momento | carga conferida | [png](quadros/claro/png/03-momento-carga-conferida.png) · [html](quadros/claro/html/03-momento-carga-conferida.html) | [png](quadros/escuro/png/03-momento-carga-conferida.png) · [html](quadros/escuro/html/03-momento-carga-conferida.html) |
| M12-04 | Retorno à UO | estado | sem rede, a fila no aparelho | [png](quadros/claro/png/04-estado-sem-rede-a-fila-no-aparelho.png) · [html](quadros/claro/html/04-estado-sem-rede-a-fila-no-aparelho.html) | [png](quadros/escuro/png/04-estado-sem-rede-a-fila-no-aparelho.png) · [html](quadros/escuro/html/04-estado-sem-rede-a-fila-no-aparelho.html) |
| M12-05 | Retorno à UO | estado | sem GPS | [png](quadros/claro/png/05-estado-sem-gps.png) · [html](quadros/claro/html/05-estado-sem-gps.html) | [png](quadros/escuro/png/05-estado-sem-gps.png) · [html](quadros/escuro/html/05-estado-sem-gps.html) |
| M12-06 | Retorno à UO | estado | chegada fora da janela | [png](quadros/claro/png/06-estado-chegada-fora-da-janela.png) · [html](quadros/claro/html/06-estado-chegada-fora-da-janela.html) | [png](quadros/escuro/png/06-estado-chegada-fora-da-janela.png) · [html](quadros/escuro/html/06-estado-chegada-fora-da-janela.html) |
| M12-07 | Chegada na UO | estado | nada a devolver | [png](quadros/claro/png/07-estado-nada-a-devolver.png) · [html](quadros/claro/html/07-estado-nada-a-devolver.html) | [png](quadros/escuro/png/07-estado-nada-a-devolver.png) · [html](quadros/escuro/html/07-estado-nada-a-devolver.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
