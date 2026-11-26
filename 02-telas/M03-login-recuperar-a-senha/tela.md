# M03 · Login · recuperar a senha

Esta linha junta 3 telas, cada uma começando no quadro que leva o nome dela: Identificação (M03-00), Código (M03-01) e Nova senha (M03-02).

## Identificação · M03

Esqueceu a senha: os três dados têm que bater com o cadastro. O erro não diz qual dado errou, por segurança.

Fluxo: Autenticação · Quadros: 2 · No protótipo: cenário Esqueci a senha

### Elemento-assinatura

Os três campos e o aviso de dados que não conferem.

### Casca

Cabeçalho com voltar e Passo 1 de 3.

### Semente

Com que dado a tela abre no protótipo:

LOGMINAS-01, anderson.ribeiro, (31) 99734-4408; o telefone errado termina em 4480.

## Código · M03-01

O mesmo código da M02-02, no caminho da recuperação.

Fluxo: Autenticação · Quadros: 2 · No protótipo: cenário Esqueci a senha

### Elemento-assinatura

As seis caixas e o teclado, com o erro em vermelho.

### Casca

Passo 2 de 3.

### Semente

Com que dado a tela abre no protótipo:

o código errado 730158; reenvio em 0:30.

## Nova senha · M03-02

A senha nova salva e volta pro login: pede login de novo, a regra do PM. O wireframe dizia que entrava direto na agenda; o desenho segue a regra.

Fluxo: Autenticação · Quadros: 2 · No protótipo: cenário Esqueci a senha

### Elemento-assinatura

O toast de senha alterada em cima do login vazio.

### Casca

Passo 3 de 3; depois, o login.

### Semente

Com que dado a tela abre no protótipo:

06:27, a senha salva; o login com o usuário lembrado.

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M03-00 | Identificação | tela | preenchida | [png](quadros/claro/png/00-tela-identificacao-preenchida.png) · [html](quadros/claro/html/00-tela-identificacao-preenchida.html) | [png](quadros/escuro/png/00-tela-identificacao-preenchida.png) · [html](quadros/escuro/html/00-tela-identificacao-preenchida.html) |
| M03-01 | Código | tela | aguardando os 6 dígitos | [png](quadros/claro/png/01-tela-codigo-aguardando-os-6-digitos.png) · [html](quadros/claro/html/01-tela-codigo-aguardando-os-6-digitos.html) | [png](quadros/escuro/png/01-tela-codigo-aguardando-os-6-digitos.png) · [html](quadros/escuro/html/01-tela-codigo-aguardando-os-6-digitos.html) |
| M03-02 | Nova senha | tela | pronta pra salvar | [png](quadros/claro/png/02-tela-nova-senha-pronta-pra-salvar.png) · [html](quadros/claro/html/02-tela-nova-senha-pronta-pra-salvar.html) | [png](quadros/escuro/png/02-tela-nova-senha-pronta-pra-salvar.png) · [html](quadros/escuro/html/02-tela-nova-senha-pronta-pra-salvar.html) |
| M03-03 | Nova senha | momento | de volta ao login | [png](quadros/claro/png/03-momento-de-volta-ao-login.png) · [html](quadros/claro/html/03-momento-de-volta-ao-login.html) | [png](quadros/escuro/png/03-momento-de-volta-ao-login.png) · [html](quadros/escuro/html/03-momento-de-volta-ao-login.html) |
| M03-04 | Identificação | estado | dados não conferem | [png](quadros/claro/png/04-estado-dados-nao-conferem.png) · [html](quadros/claro/html/04-estado-dados-nao-conferem.html) | [png](quadros/escuro/png/04-estado-dados-nao-conferem.png) · [html](quadros/escuro/html/04-estado-dados-nao-conferem.html) |
| M03-05 | Código | estado | código errado | [png](quadros/claro/png/05-estado-codigo-errado.png) · [html](quadros/claro/html/05-estado-codigo-errado.html) | [png](quadros/escuro/png/05-estado-codigo-errado.png) · [html](quadros/escuro/html/05-estado-codigo-errado.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
