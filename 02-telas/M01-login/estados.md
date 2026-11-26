# Estados e momentos · M01 · Login

**Tela** é a entrada, como abre no caminho feliz. **Momento** é aonde se chega tocando (folha, câmera, diálogo, o passo seguinte); faz parte do fluxo. **Estado** depende do mundo (rede, GPS, cerca, janela, servidor, dado): no protótipo ele nasce do caso do mock e fica do lado da tela, no palco (`06-prototipo/palco.md`).

A coluna "como se chega" é a regra: o que o quadro mostra e o que cada ação faz. Regra escrita sem quadro vale igual.

| Referência | Tela | Tipo | O que mostra | Como se chega · o que causa | Caso do mock |
|---|---|---|---|---|---|
| M01-00 | Login | tela | código gravado, usuário lembrado | abrir o app; a sessão dura 30 dias no aparelho (T04 · Identidade e acesso) | empresa LOGMINAS-01 (base.json) gravada no aparelho; usuário anderson.ribeiro (wireframe do PM) |
| M01-01 | Login | momento | teclado na senha, o ícone e o nome encolhem | tocar no campo da senha: o teclado do iPhone sobe, o ícone e o nome encolhem e ficam lado a lado no topo, e os três campos e o Entrar ficam acima dele; fechado o teclado, voltam ao centro | o mesmo da M01-00 |
| M01-02 | Login | momento | entrando | senha digitada e Entrar | login às 06:31, a hora do Ao vivo (logado desde 06:31) |
| M01-03 | Login | estado | usuário ou senha não conferem | credencial errada; a tela não diz qual dos dois | caso credencial-invalida |
| M01-04 | Login | estado | código da empresa não encontrado | aparelho sem código gravado e código digitado errado | caso codigo-nao-encontrado: LOGMINAS-1 |
| M01-05 | Login | estado | sem rede | o login confere a senha no servidor; depois dele, o app trabalha sem rede | caso login-sem-rede |
| M01-06 | Login | estado | antes de abrir o app: o ícone e o nome na tela de início, que é do iPhone (A11) | antes de abrir o app: a tela de início é do iPhone, e o ícone e o nome são os do app (A11); no escuro, o iPhone mostra a aparência escura do ícone (`icone-escuro.svg`, C-159). É cenário: o protótipo não monta | o ícone do app e o nome Logistics (A11) |
