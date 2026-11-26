# Estados e momentos · M03 · Login · recuperar a senha

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M03-00 | Identificação | tela | preenchida | Esqueci minha senha, na M01 | LOGMINAS-01 · anderson.ribeiro · telefone com final 4408 |
| M03-01 | Código | tela | aguardando os 6 dígitos | Continuar, na M03 | a mesma peça da M02-02, outro passo |
| M03-02 | Nova senha | tela | pronta pra salvar | código conferido na M03-01 | as cinco regras; depois de salvar, login de novo |
| M03-03 | Nova senha | momento | de volta ao login | Salvar a nova senha: a recuperação não entra direto, pede login novo | toast da senha alterada |
| M03-04 | Identificação | estado | dados não conferem | um dos três não bate; a tela não diz qual | caso recuperar-dados-nao-conferem |
| M03-05 | Código | estado | código errado | o código não confere | caso codigo-errado |
