# M02 · Login · o primeiro acesso

Esta linha junta 3 telas, cada uma começando no quadro que leva o nome dela: Telefone (M02-00), Código (M02-02) e Senha (M02-06).

## Telefone · M02

A senha provisória do gestor não abre a agenda: leva pro primeiro acesso. O app não cria usuário, só ativa; o telefone vem do cadastro, mascarado, e quem corrige é o gestor.

Fluxo: Autenticação · Quadros: 3 · No protótipo: cenário Primeiro acesso

### Elemento-assinatura

O telefone do cadastro mascarado, com a frase de quem corrige embaixo.

### Casca

Cabeçalho com voltar, Passo 1 de 3 e a barra de três passos.

### Semente

Com que dado a tela abre no protótipo:

telefone com final 4408 (o wireframe do PM); o cadastro sem telefone na M02-09.

## Código · M02-02

Seis dígitos por SMS, com o teclado numérico do iPhone, e o SMS que chega vira sugestão em cima dele: um toque preenche os seis. O reenvio só libera com a contagem; três erros travam e mandam falar com o gestor.

Fluxo: Autenticação · Quadros: 6 · No protótipo: cenário Primeiro acesso

### Elemento-assinatura

As seis caixas com o cursor e o teclado numérico do iPhone, com o SMS como sugestão.

### Casca

Passo 2 de 3; o botão em cima do teclado diz quantos dígitos faltam.

### Semente

Com que dado a tela abre no protótipo:

código 461027; o errado 461072; reenvio em 30 s; três tentativas.

## Senha · M02-06

A senha nova com as cinco regras marcando enquanto digita. A segunda senha confere com a primeira; o botão diz quantas regras faltam.

Fluxo: Autenticação · Quadros: 4 · No protótipo: cenário Primeiro acesso

### Elemento-assinatura

A barra de força em cinco partes e a lista das regras, que vão ficando verdes.

### Casca

Passo 3 de 3; Salvar e entrar no dock.

### Semente

Com que dado a tela abre no protótipo:

as cinco regras da plataforma; a senha certa com 10 caracteres.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M02-00 | Telefone | tela | o telefone do cadastro | [png](quadros/claro/png/00-tela-telefone-o-telefone-do-cadastro.png) · [html](quadros/claro/html/00-tela-telefone-o-telefone-do-cadastro.html) | [png](quadros/escuro/png/00-tela-telefone-o-telefone-do-cadastro.png) · [html](quadros/escuro/html/00-tela-telefone-o-telefone-do-cadastro.html) |
| M02-01 | Telefone | momento | enviando o código | [png](quadros/claro/png/01-momento-enviando-o-codigo.png) · [html](quadros/claro/html/01-momento-enviando-o-codigo.html) | [png](quadros/escuro/png/01-momento-enviando-o-codigo.png) · [html](quadros/escuro/html/01-momento-enviando-o-codigo.html) |
| M02-02 | Código | tela | aguardando os 6 dígitos | [png](quadros/claro/png/02-tela-codigo-aguardando-os-6-digitos.png) · [html](quadros/claro/html/02-tela-codigo-aguardando-os-6-digitos.html) | [png](quadros/escuro/png/02-tela-codigo-aguardando-os-6-digitos.png) · [html](quadros/escuro/html/02-tela-codigo-aguardando-os-6-digitos.html) |
| M02-03 | Código | momento | três digitados | [png](quadros/claro/png/03-momento-tres-digitados.png) · [html](quadros/claro/html/03-momento-tres-digitados.html) | [png](quadros/escuro/png/03-momento-tres-digitados.png) · [html](quadros/escuro/html/03-momento-tres-digitados.html) |
| M02-04 | Código | momento | conferindo | [png](quadros/claro/png/04-momento-conferindo.png) · [html](quadros/claro/html/04-momento-conferindo.html) | [png](quadros/escuro/png/04-momento-conferindo.png) · [html](quadros/escuro/html/04-momento-conferindo.html) |
| M02-05 | Código | momento | reenviar liberado | [png](quadros/claro/png/05-momento-reenviar-liberado.png) · [html](quadros/claro/html/05-momento-reenviar-liberado.html) | [png](quadros/escuro/png/05-momento-reenviar-liberado.png) · [html](quadros/escuro/html/05-momento-reenviar-liberado.html) |
| M02-06 | Senha | tela | senha vazia | [png](quadros/claro/png/06-tela-senha-senha-vazia.png) · [html](quadros/claro/html/06-tela-senha-senha-vazia.html) | [png](quadros/escuro/png/06-tela-senha-senha-vazia.png) · [html](quadros/escuro/html/06-tela-senha-senha-vazia.html) |
| M02-07 | Senha | momento | 3 de 5 regras | [png](quadros/claro/png/07-momento-3-de-5-regras.png) · [html](quadros/claro/html/07-momento-3-de-5-regras.html) | [png](quadros/escuro/png/07-momento-3-de-5-regras.png) · [html](quadros/escuro/html/07-momento-3-de-5-regras.html) |
| M02-08 | Senha | momento | pronta pra salvar | [png](quadros/claro/png/08-momento-pronta-pra-salvar.png) · [html](quadros/claro/html/08-momento-pronta-pra-salvar.html) | [png](quadros/escuro/png/08-momento-pronta-pra-salvar.png) · [html](quadros/escuro/html/08-momento-pronta-pra-salvar.html) |
| M02-09 | Telefone | estado | cadastro sem telefone | [png](quadros/claro/png/09-estado-cadastro-sem-telefone.png) · [html](quadros/claro/html/09-estado-cadastro-sem-telefone.html) | [png](quadros/escuro/png/09-estado-cadastro-sem-telefone.png) · [html](quadros/escuro/html/09-estado-cadastro-sem-telefone.html) |
| M02-10 | Código | estado | código errado | [png](quadros/claro/png/10-estado-codigo-errado.png) · [html](quadros/claro/html/10-estado-codigo-errado.html) | [png](quadros/escuro/png/10-estado-codigo-errado.png) · [html](quadros/escuro/html/10-estado-codigo-errado.html) |
| M02-11 | Código | estado | três tentativas sem sucesso | [png](quadros/claro/png/11-estado-tres-tentativas-sem-sucesso.png) · [html](quadros/claro/html/11-estado-tres-tentativas-sem-sucesso.html) | [png](quadros/escuro/png/11-estado-tres-tentativas-sem-sucesso.png) · [html](quadros/escuro/html/11-estado-tres-tentativas-sem-sucesso.html) |
| M02-12 | Senha | estado | as duas não conferem | [png](quadros/claro/png/12-estado-as-duas-nao-conferem.png) · [html](quadros/claro/html/12-estado-as-duas-nao-conferem.html) | [png](quadros/escuro/png/12-estado-as-duas-nao-conferem.png) · [html](quadros/escuro/html/12-estado-as-duas-nao-conferem.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
