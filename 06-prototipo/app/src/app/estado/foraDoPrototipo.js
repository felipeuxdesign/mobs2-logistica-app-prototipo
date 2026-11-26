// As referências do desenho que o protótipo não monta. O quadro segue em 02-telas, que é do desenho; aqui ela sai do palco,
// do ?ref= e das conferências (fidelidade e acessível). A varredura (scripts/varredura.mjs) confere esta lista contra o
// quadros.json.
// M04-13, as cinco rotas com o filtro: saiu em 19/10, por decisão de produto: o filtro não era necessário pro caminho e
// travava a leitura da agenda (o desvio está no CHANGELOG.md).
// M01-06, M08-13 e M08-14: a tela de início e os dois avisos na tela bloqueada são cenário do iPhone, e o protótipo simula o
// app, não o iOS (PA-26). No quadros.json eles levam o fora_do_prototipo.
export const FORA_DO_PROTOTIPO = ['M01-06', 'M04-13', 'M08-13', 'M08-14'];
