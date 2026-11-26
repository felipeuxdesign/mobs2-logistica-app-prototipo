# Regras de comportamento · M03 · Login · recuperar a senha

O que os quadros desta linha não mostram por serem parados. É o texto do quadro de regras da linha no canvas, de 20/11/2026: ler antes de construir. Onde a ficha (`tela.md`, `estados.md`) disser diferente, vale a regra daqui, e a ficha é corrigida no mesmo ciclo.

## M03-00 · Identificação

1. **Os três dados têm que bater com o cadastro.** Código da empresa, usuário e telefone conferem juntos; só então o código vai por SMS (M03-01).
2. **O erro não diz qual dado errou.** Um dado que não bate dá o mesmo aviso para os três, por segurança, como no login (M01).
3. **Começa no Esqueci minha senha.** O link fica na linha da senha, no login. A recuperação tem três passos: identificação, código e senha nova.

## M03-01 · Código

4. **É o código do primeiro acesso.** Seis dígitos por SMS, o teclado do iPhone com a sugestão do SMS, o sexto dígito conferindo sozinho e o reenvio depois da contagem, como na M02-02.
5. **Código errado avisa e conta as tentativas.** O aviso diz que o código não confere e quantas tentativas restam. O terceiro erro trava, como no primeiro acesso.
6. **Conferido, segue para a senha nova.** O código certo abre o passo 3, na M03-02.

## M03-02 · Nova senha

7. **A senha nova segue as cinco regras do primeiro acesso.** A senha nova segue a política do M2, com as regras marcando enquanto digita e o botão dizendo o que falta, como na M02-06.
8. **Salvar volta para o login.** A recuperação não entra direto na agenda: salvar leva ao login, com o toast de senha alterada.
9. **O login volta com o usuário lembrado.** O código da empresa e o usuário continuam gravados no aparelho; falta só digitar a senha nova.
