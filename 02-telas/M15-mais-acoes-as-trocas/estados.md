# Estados e momentos · M15 · Mais ações · as trocas

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M15-00 | Trocar veículo | tela | motivo e destino | Trocar veículo, no Mais ações | caso troca-veiculo: depois da pausa; VUC 3/4 livres no CD Barreiro (base.json) |
| M15-01 | Trocar veículo | momento | pronta | o motivo, o veículo e o hodômetro | caso troca-veiculo |
| M15-02 | Trocar veículo | momento | registrada | Trocar: vale na hora, sem aprovação, e a rota segue no veículo novo | caso troca-veiculo: no Log da web, com hora, posição e os dois veículos |
| M15-03 | Trocar auxiliar | tela | quem sai e quem entra | Trocar auxiliar, no Mais ações | caso troca-auxiliar: os auxiliares do CD Barreiro e onde estão em 17/09 (programacao.json) |
| M15-04 | Trocar auxiliar | momento | registrada | Trocar: vale na hora, sem aprovação, e a rota segue com a equipe nova | caso troca-auxiliar: no Log da web, com hora, posição e os dois auxiliares |
| M15-05 | Trocar motorista | tela | quem assume | Trocar motorista, no Mais ações: quem assume entra com a credencial dele | caso troca-motorista: 20461 - Josué Martins assume depois da parada 9 |
| M15-06 | Trocar motorista | momento | teclado na senha | tocar no campo da senha de quem assume: o teclado do iPhone sobe, sem emoji e sem microfone, e a barra de ação sobe com ele | caso troca-motorista: o usuário josue.martins, com a senha escondida |
| M15-07 | Trocar motorista | momento | assumida | Assumir a viagem: o app fica com quem assumiu, na parada em que estava | caso troca-motorista: no Log da web, com hora, posição e os dois usuários |
| M15-08 | Trocar auxiliar | estado | seguir sem auxiliar | ninguém entra: a viagem segue com o motorista sozinho | caso troca-auxiliar |
| M15-09 | Trocar motorista | estado | senha não confere | a credencial de quem assume não confere: nada muda na viagem; o aviso não diz qual dos dois, como no login | caso troca-motorista |
