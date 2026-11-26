# Os dados

O mock é o contrato: toda tela tira o que mostra daqui, e nenhum número é digitado no componente. O app conta o mesmo dia que a web (quinta, 17/09/2026), visto pelo motorista.

| Arquivo | O que é |
|---|---|
| `contrato.md` | o que o app lê da web, o que ele produz, os arquivos e os números-âncora |
| `formatos.md` | como cada dado vira texto na tela do app (pessoa, ativo, hora, km, distância, duração, contagem) |
| `mock/web/*.json` | os arquivos do mock da web que o app lê, iguais aos da web (a dona deles); o `_hashes.json` diz se ficaram iguais |
| `mock/app.json` | o que só o app mostra: as horas das paradas 1 a 5, os pedidos, quem recebeu em cada parada e o canhoto de cada pedido, o dia depois das 11:20, as listas de escolha, a fila, a hora de cada quadro (`relogio`) e o que a navegação mostra em cada quadro (`navegacao`) |
| `mock/casos.json` | os 45 casos que produzem os estados e as jornadas fora do dia, e as 95 referências que são o próprio dia |
| `divergencias.md` | onde o app e a web contam o mesmo fato de jeitos diferentes e o que vale, o que nenhum mock tem e os avisos pro código |
| `gate/gate.mjs` | a conferência: `node 04-dados/gate/gate.mjs`, da raiz do repositório. Confere o mock, os números da versão (169 quadros, 13 folhas), o travessão e a palavra offline na pasta inteira, e os links dos documentos |

Mudou o mock, roda o gate. Achou um valor que a tela precisa e o mock não tem: escreva no `CHANGELOG.md` e em `divergencias.md`, nunca invente. O mock da web não muda aqui: muda na web, e a cópia vem de novo.
