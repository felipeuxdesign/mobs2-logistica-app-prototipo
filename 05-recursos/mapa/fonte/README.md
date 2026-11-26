# O gerador do mapa

O mapa do app saiu destes arquivos, em Python 3 com `shapely`. Ficam aqui pra consulta e pra refazer uma vista: o protótipo não roda Python.

| Arquivo | O que faz |
|---|---|
| `bh.py` | a BH da web: a projeção (64 px por km, norte pra cima), as avenidas, o Contorno, as vias e os bairros, a partir de latitude e longitude |
| `amap.py` | o mapa do app: a vista (centro, zoom em px por km, rotação, ancoragem), as larguras das vias por zoom, os nomes por vista e as marcas da operação |
| `aroute.py` | o motor de rota sobre o grafo das vias, com peso por classe de via: é ele que faz o previsto e o realizado seguirem as ruas |
| `aday.py` | o dia da R-014 em geometria: o pino e o acesso de cada parada, o previsto, o realizado, onde o V-014 está em cada hora |
| `amock.py` | o mock do app (o mesmo de `04-dados/mock/app.json`) |

Pra rodar: `pip install shapely`, e importar `amap`, `aday` a partir desta pasta. Os caminhos de leitura do mock apontam pra pasta do desenho; ajuste o `MOCK` do `amock.py` pra `04-dados/mock/web`.
