"""As imagens do README, com o aparelho do palco (o iPhone 14 da A09) em volta da tela.

Dois passos, de 06-prototipo/app, com o npm run dev ligado:
  1. node scripts/readme.mjs /tmp/readme             (fotografa o protótipo)
  2. python3 scripts/readme-imagens.py /tmp/readme   (monta as imagens; precisa do Pillow)
Sai em 05-recursos/readme/: caminho-do-motorista.gif, telas.png e temas.png.
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageChops

RAIZ = Path(__file__).resolve().parents[3]  # 06-prototipo/app/scripts: a raiz é três acima
SAIDA = RAIZ / '05-recursos' / 'readme'
CAPTURAS = Path(sys.argv[1])

FAIXA = ['M04-00', 'M08-00', 'M10-07', 'M13-02']
PAR = 'M08-00'
VAO = 32            # entre dois aparelhos, nas faixas
LARGURA_GIF = 330   # como o README mostra
PASSO_REAL = 360    # ms de gravação entre dois quadros do que anda
PASSO_GIF = 160     # ms de GIF de cada um desses quadros: o movimento sai 2,25 vezes mais rápido
ESPERA_MAX = 750    # ms: uma tela parada fica no máximo isso


def aparelho(ref, tema):
    im = Image.open(CAPTURAS / f'tela-{ref}-{tema}.png').convert('RGBA')
    return im.resize((im.width // 2, im.height // 2), Image.LANCZOS)  # a captura sai em 2x


def fila(imagens):
    w = sum(i.width for i in imagens) + VAO * (len(imagens) - 1)
    h = max(i.height for i in imagens)
    tela = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    x = 0
    for i in imagens:
        tela.alpha_composite(i, (x, 0))
        x += i.width + VAO
    return tela


def filme():
    # o tempo real da gravação vira o tempo do GIF: a tela parada fica no máximo ESPERA_MAX, e o que anda (o mapa,
    # as transições) sai em quadros a cada PASSO_REAL ms de gravação, mostrados em PASSO_GIF ms (anda mais rápido)
    tempos = json.loads((CAPTURAS / 'filme.json').read_text())
    quadros, duracoes = [], []
    anterior, desde = None, 0
    for t in tempos:
        im = Image.open(CAPTURAS / 'filme' / t['quadro']).convert('RGB')
        igual = anterior is not None and not ImageChops.difference(im, anterior).getbbox()
        if igual or (quadros and desde < PASSO_REAL):
            desde += t['ms']
            duracoes[-1] = min(ESPERA_MAX, duracoes[-1] + (t['ms'] if igual else 0))
            if not igual:
                quadros[-1] = im
            anterior = im
            continue
        quadros.append(im)
        duracoes.append(PASSO_GIF)
        anterior, desde = im, t['ms']
    escala = LARGURA_GIF / quadros[0].width
    tamanho = (LARGURA_GIF, round(quadros[0].height * escala))
    gif = [q.resize(tamanho, Image.LANCZOS).quantize(colors=96, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for q in quadros]
    duracoes = [round(d / 10) * 10 for d in duracoes]
    duracoes[-1] = 2500  # o resumo fica um pouco antes de recomeçar
    gif[0].save(SAIDA / 'caminho-do-motorista.gif', save_all=True, append_images=gif[1:], duration=duracoes, loop=0, optimize=True)
    return len(gif), sum(duracoes) / 1000

if __name__ == '__main__':
    SAIDA.mkdir(parents=True, exist_ok=True)
    fila([aparelho(r, 'claro') for r in FAIXA]).save(SAIDA / 'telas.png', optimize=True)
    fila([aparelho(PAR, 'claro'), aparelho(PAR, 'escuro')]).save(SAIDA / 'temas.png', optimize=True)
    n, s = filme()
    print(f'gif: {n} quadros, {s:.1f} s')
    for f in sorted(SAIDA.iterdir()):
        print(f.name, f.stat().st_size // 1024, 'kB', Image.open(f).size)
