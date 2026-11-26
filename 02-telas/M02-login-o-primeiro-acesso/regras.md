# Regras de comportamento · M02 · Login · o primeiro acesso

O que os quadros desta linha não mostram por serem parados. É o texto do quadro de regras da linha no canvas, de 20/11/2026: ler antes de construir. Onde a ficha (`tela.md`, `estados.md`) disser diferente, vale a regra daqui, e a ficha é corrigida no mesmo ciclo.

## M02-00 · Telefone

1. **O app ativa, não cria usuário.** O primeiro acesso começa sozinho depois da senha provisória. O usuário já existe no cadastro: o app confirma o telefone e troca a senha.
2. **O telefone vem do cadastro, mascarado.** O motorista vê só o final do número e não edita. Número errado se corrige com o gestor, e a tela diz isso embaixo do telefone.
3. **Enviar o código abre o passo 2.** O código vai por SMS para o telefone do cadastro, e a tela segue para o código (M02-02). Enquanto envia, o botão mostra que está enviando.
4. **Cadastro sem telefone para o primeiro acesso.** Sem telefone no cadastro, o código não tem para onde ir: a tela diz que quem cadastra o telefone é o gestor.
5. **São três passos, iguais aos da recuperação.** Telefone, código e senha nova, com o voltar no cabeçalho. O primeiro acesso e a recuperação usam o mesmo código (M02-02 e M03-01) e a mesma senha nova.

## M02-02 · Código

6. **O código tem seis dígitos e usa o teclado do iPhone.** O campo abre o teclado numérico do aparelho, e o SMS que chega vira sugestão em cima dele: um toque preenche os seis. O botão em cima do teclado diz quantos dígitos faltam.
7. **O sexto dígito confere sozinho.** Não há confirmar: completou os seis, o app confere e segue para a senha nova (M02-06).
8. **Código errado diz quantas tentativas restam.** São três tentativas. O terceiro erro trava o primeiro acesso, e quem redefine é o gestor.
9. **Reenviar só depois da contagem.** O reenvio fica preso por 30 segundos, com a contagem à vista, e libera sozinho. O SMS vai para o mesmo telefone.
10. **A recuperação usa a mesma peça.** A recuperação usa este código (M03-01), com as mesmas tentativas e o mesmo reenvio.

## M02-06 · Senha

11. **As cinco regras marcam enquanto digita.** Cada regra da política de senha do M2 marca quando é cumprida, e a barra de força acompanha. A política é da plataforma, não do app.
12. **O botão diz quantas regras faltam.** Salvar e entrar só libera com as cinco regras cumpridas e as duas senhas iguais.
13. **A repetição confere com a primeira.** Diferentes, a tela avisa na repetição e o botão não libera.
14. **Salvar já entra no app.** No primeiro acesso, a senha salva entra direto na agenda (M04). Na recuperação é diferente: a senha nova pede login de novo (M03-02).
