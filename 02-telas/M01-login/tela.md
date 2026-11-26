# M01 · Login

## Login · M01

A porta do app. O ícone do app e o LOGISTICS da marca abrem no centro do espaço de cima, e o por mobs2 assina no pé, embaixo do botão; com o teclado aberto, o ícone e o nome encolhem e ficam lado a lado no topo, e os três campos e o Entrar ficam acima dele (M01-01). O código da empresa vem antes e resolve a base; depois, usuário e senha da plataforma. O código fica salvo no aparelho, a senha nunca aparece aberta e o botão principal diz o que falta, em vez de só ficar cinza.

Fluxo: Autenticação · Quadros: 7 · No protótipo: caminho feliz

### Elemento-assinatura

O ícone do app com o LOGISTICS embaixo, que encolhem e ficam lado a lado quando o teclado sobe, e o código da empresa já conferido, com o nome dela embaixo.

### Casca

Sem cabeçalho e sem título à vista (o Entrar fica pro leitor de tela): o ícone de 88 com o LOGISTICS embaixo, no centro do espaço de cima, e os três campos perto do polegar, a 40 da barra; o botão no dock, a 56. Com o teclado, o ícone vai a 44 e o nome fica do lado dele, no topo (M01-01, A11). Com um aviso, o ícone e o nome deslizam pra cima e abre o espaço, em 220 ms. A abertura do sistema é a logo de 200 no centro, sem quadro: dali ela sobe pro lugar dela. O Esqueci minha senha fica na linha do rótulo da senha.

### Semente

Com que dado a tela abre no protótipo:

LOGMINAS-01 · Log Minas Transportes; anderson.ribeiro; 06:30 (o Ao vivo diz logado desde 06:31).

## Quadros

A referência oficial de cada tela, momento e estado, em 390 × 844. O claro é o aprovado no canvas; o escuro é o mesmo quadro com a classe do tema trocada, que sai dos tokens (a prova está na folha A02). O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tela | Tipo | O que mostra | Claro | Escuro |
|---|---|---|---|---|---|
| M01-00 | Login | tela | código gravado, usuário lembrado | [png](quadros/claro/png/00-tela-codigo-gravado-usuario-lembrado.png) · [html](quadros/claro/html/00-tela-codigo-gravado-usuario-lembrado.html) | [png](quadros/escuro/png/00-tela-codigo-gravado-usuario-lembrado.png) · [html](quadros/escuro/html/00-tela-codigo-gravado-usuario-lembrado.html) |
| M01-01 | Login | momento | teclado na senha, o ícone e o nome encolhem | [png](quadros/claro/png/01-momento-teclado-na-senha-o-icone-e-o-nome-encolhem.png) · [html](quadros/claro/html/01-momento-teclado-na-senha-o-icone-e-o-nome-encolhem.html) | [png](quadros/escuro/png/01-momento-teclado-na-senha-o-icone-e-o-nome-encolhem.png) · [html](quadros/escuro/html/01-momento-teclado-na-senha-o-icone-e-o-nome-encolhem.html) |
| M01-02 | Login | momento | entrando | [png](quadros/claro/png/02-momento-entrando.png) · [html](quadros/claro/html/02-momento-entrando.html) | [png](quadros/escuro/png/02-momento-entrando.png) · [html](quadros/escuro/html/02-momento-entrando.html) |
| M01-03 | Login | estado | usuário ou senha não conferem | [png](quadros/claro/png/03-estado-usuario-ou-senha-nao-conferem.png) · [html](quadros/claro/html/03-estado-usuario-ou-senha-nao-conferem.html) | [png](quadros/escuro/png/03-estado-usuario-ou-senha-nao-conferem.png) · [html](quadros/escuro/html/03-estado-usuario-ou-senha-nao-conferem.html) |
| M01-04 | Login | estado | código da empresa não encontrado | [png](quadros/claro/png/04-estado-codigo-da-empresa-nao-encontrado.png) · [html](quadros/claro/html/04-estado-codigo-da-empresa-nao-encontrado.html) | [png](quadros/escuro/png/04-estado-codigo-da-empresa-nao-encontrado.png) · [html](quadros/escuro/html/04-estado-codigo-da-empresa-nao-encontrado.html) |
| M01-05 | Login | estado | sem rede | [png](quadros/claro/png/05-estado-sem-rede.png) · [html](quadros/claro/html/05-estado-sem-rede.html) | [png](quadros/escuro/png/05-estado-sem-rede.png) · [html](quadros/escuro/html/05-estado-sem-rede.html) |
| M01-06 | Login | estado | antes de abrir o app: o ícone e o nome na tela de início, que é do iPhone (A11) | [png](quadros/claro/png/06-estado-antes-de-abrir-o-app-o-icone-e-o-nome-na-tela-de-inicio-que-e.png) · [html](quadros/claro/html/06-estado-antes-de-abrir-o-app-o-icone-e-o-nome-na-tela-de-inicio-que-e.html) | [png](quadros/escuro/png/06-estado-antes-de-abrir-o-app-o-icone-e-o-nome-na-tela-de-inicio-que-e.png) · [html](quadros/escuro/html/06-estado-antes-de-abrir-o-app-o-icone-e-o-nome-na-tela-de-inicio-que-e.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o movimento, em `animacao.md`.
