# Estados e momentos · M02 · Login · o primeiro acesso

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M02-00 | Telefone | tela | o telefone do cadastro | Entrar com a senha provisória: o primeiro acesso começa sozinho | telefone do 20418 com final 4408 (wireframe do PM) |
| M02-01 | Telefone | momento | enviando o código | Enviar o código | mesmo telefone |
| M02-02 | Código | tela | aguardando os 6 dígitos | Enviar o código, na M02 | SMS pro final 4408; reenvio só depois de 30 s |
| M02-03 | Código | momento | três digitados | tocando no teclado | código 461027 |
| M02-04 | Código | momento | conferindo | o sexto dígito confere sozinho | código 461027 |
| M02-05 | Código | momento | reenviar liberado | passaram 30 s sem o código | mesmo SMS |
| M02-06 | Senha | tela | senha vazia | código conferido na M02-02 | as cinco regras da política do M2 |
| M02-07 | Senha | momento | 3 de 5 regras | digitando | senha com 6 caracteres: maiúscula, minúscula e número |
| M02-08 | Senha | momento | pronta pra salvar | as cinco regras e as duas iguais | senha válida, repetida igual |
| M02-09 | Telefone | estado | cadastro sem telefone | o funcionário não tem telefone no cadastro do sistema | caso sem-telefone-no-cadastro |
| M02-10 | Código | estado | código errado | o código não confere; restam 2 tentativas | caso codigo-errado: 461072 |
| M02-11 | Código | estado | três tentativas sem sucesso | o terceiro código errado trava; quem redefine é o gestor | caso codigo-tres-tentativas |
| M02-12 | Senha | estado | as duas não conferem | a repetição é diferente | caso senhas-diferentes |
