# Pendências do desenho

O que o desenho do app ainda precisa resolver: as lacunas que pedem quadro. Da mais visível na demo pra menos. Cada linha: onde · o que falta · sugestão. O que o produto precisa decidir (os valores que pedem um lugar no cadastro, as decisões que mexem em regra, o que a spec deixou em aberto e os avisos do sistema) está no handoff, em `08-handoff/o-que-o-produto-decide.md`.

## Lacunas que pedem quadro

1. **O escuro tela por tela** · os 169 quadros escuros saem dos tokens (a M04-04 já é o escuro) e foram conferidos contra a A02 (só o antisserrilhado do texto muda), mas o que o diretor aprovou no canvas foi o claro. A revisão de 25/11/2026 passou o que mais pesava no escuro: o cheio da marca, a manobra, o alerta e o vazio (C-200) · passar o escuro do palco em cada tela e registrar no `CHANGELOG.md` o que mudar.

2. **A ação que fecha fora da M07** · o toast que confirma a ocorrência, a troca e o fim da pausa só tem quadro na M07 (M14-05, M15-02, M15-04, M15-07 e M16-03). Na volta à UO (M12) e antes de a saída registrar (M06), a ação volta pra tela da rota sem ele, e fica na fila e na linha do tempo (PA-41) · desenhar o toast na M12, ou decidir que ali a confirmação é a fila.
3. **A pausa aberta fora da M07 e da M09** · a regra 4 da M16 põe a barra da pausa em cima de toda tela da execução, e só a M07 e a M09 têm quadro com ela (M16-02). Na navegação (M08) e na volta (M12), a pausa aberta não aparece; o Retomar fica no Mais ações, que desde a C-209 abre também da navegação · desenhar a barra da pausa nas duas, ou tirar o "toda tela" da regra.

As outras quatro lacunas viraram quadro ou token na rodada de 19/10: a câmera da não-entrega e da ocorrência (M11-03, M11-04 e M14-03), o velocímetro sem a placa (M08-12), a chegada na UO fora da janela (M12-06) e a escala de raio e as sombras (A01, `03-design-system/tokens.css`).

## Decisões a confirmar no canvas

Marcadas em âmbar nas folhas, em 20/11/2026. As duas do desenho fecharam; a dos avisos do sistema (A11) é do produto e está em `08-handoff/o-que-o-produto-decide.md`.

| Onde | A pergunta | Como fechou |
|---|---|---|
| A01 · o vidro | No Android, o vidro é o mesmo? O Liquid Glass é a linguagem do iOS, do 26 em diante | fechada em 23/11/2026: no Android, no iPhone antes do iOS 26 e com o Reduzir transparência ligado, o material sólido, com o mesmo desenho (A12 e A13, C-153) |
| A09 · o painel do palco | A Pausa (M16) fica no fim da lista do caminho, pela ordem do código, ou entre a M11 e a M12, pela ordem do dia? | fechada em 25/11/2026: entre a M11 e a M12, na ordem do dia (PA-40) |

## O que o protótipo achou nos quadros de 20/11

Achado ao construir a versão 1.4 do protótipo (21/11/2026). O protótipo seguiu o quadro onde dava e nomeou o desvio no `CHANGELOG.md` onde seguir seria copiar um erro. As duas primeiras linhas foram resolvidas na pasta em 22/11/2026: os quadros escuros saíram de novo com a base escura, e o CSS da tela bloqueada ficou debaixo de `.sis`. As quatro últimas, em 25/11/2026: o mapa da M16-02 até 616, o mini mapa virou regra, e a conferência e a origem, a C-201.

| Onde | O que o quadro faz | O que o protótipo fez | Sugestão |
|---|---|---|---|
| 17 quadros escuros com mapa (M05-00, M05-01, M06-00, M06-01, M06-04, M08-05, M08-06, M09-00, M09-01, M09-02, M09-03, M09-04, M12-00, M12-04, M12-05, M13-02 e M13-06) | o mapa sai com a base do claro (o fundo e as quadras claras) | segue o mapa escuro, como a A02, o `mapa.md` e as outras referências escuras com mapa; desvio nomeado, só na área do mapa | resolvido em 22/11/2026: exportados de novo com a base escura |
| `05-recursos/quadros/app.css`, o CSS da tela bloqueada (M08-13) | as classes `.lk` e `.nt` não têm escopo e pegam o resto dos quadros: o Ver fila da faixa da fila vira uma camada do tamanho do aparelho, com o degradê da tela bloqueada (M04-06, M04-19, M12-04 e M13-06), e o aviso fica com raio 22 e 10 entre o ícone e o texto | na faixa da fila, segue a A04 (desvio nomeado); no aviso, segue o quadro (22 e 10) e anota nas notas de construção | resolvido em 22/11/2026: o CSS da tela bloqueada ficou debaixo de `.sis`, e o aviso voltou ao raio 14 e aos 12 |
| M16-02 | com a barra da pausa, o mapa tem 445 de altura; a regra das outras referências da M07 daria 446 | segue a regra (desvio de 3 px no canto da folha) | resolvido em 25/11/2026: com o cartão de hoje, a régua do vidro (28 por baixo do topo do cartão, C-152) dá 452, de 164 a 616, e o quadro desenha o mapa até lá |
| M08-05 e M08-06, M12-05 | o mini mapa da área corta em 176 dentro da área e em 196 fora dela; o da volta sem GPS corta em 160 (o mapa segue com 212) | segue os quadros | resolvido em 25/11/2026: é de propósito, o mini mapa cede a altura (regra 15 da M08 e 12 da M12) |
| M11 e M14, a conferência da foto | a regra 4 da M10 vale pras três câmeras, e só a do canhoto tem quadro (M10-02, M10-08) | repete a da M10 com a pergunta do que tem que aparecer (PA-29) | resolvido em 25/11/2026: desenhadas (M11-12, M11-13 e M14-10), com a pergunta no molde da do canhoto e o véu no topo da foto (C-201) |
| M09, a origem da não-entrega | a regra 10 pede a origem embaixo de toda entrega registrada; os quadros só mostram a entrega pelo app e a do embarcado | "app · com fotos da situação e da fachada", ou "app · sem foto" no motivo sem foto (PA-28) | resolvido em 25/11/2026: "app · com situação e fachada", que cabe numa linha (C-201) |
