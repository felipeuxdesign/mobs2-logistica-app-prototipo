"""App do motorista · o mapa.

A mesma projeção da web (bh.py, 64 px por km, norte pra cima), desenhada em escala de rua ou de cidade, nos dois temas.
Tudo é calculado em coordenada de base (bh.P) e transformado pra tela: centro, zoom (px por km na tela), rotação
(rumo pra cima na navegação) e o ponto de ancoragem. As larguras das vias vêm em metros e viram px pelo zoom,
com piso e teto, pra a cidade continuar lendo como cidade e a rua como rua.

Peças: base (terra, parque, água, vias locais, grade do centro, avenidas, Contorno, arteriais), nomes de via e de
bairro postos por vista sem cortar na borda e sem cair embaixo do que flutua, e as marcas da operação
(veículo, paradas, UO e cerca, cerca da parada, área proibida, previsto, realizado, ocioso, rota da navegação).
"""
import math, random, hashlib, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'gen'))
import bh as R
from shapely.geometry import Polygon, LineString, MultiLineString, Point, box
from shapely.ops import unary_union
from shapely import voronoi_polygons, MultiPoint
from shapely.affinity import rotate as srotate

PX = R.PXKM          # base px per km

# ---------------------------------------------------------------- palettes (os tokens --map-* da A01)
PAL = {
    'claro': dict(land='#ECEEF2', park='#D8EAD8', park_lab='#3F7A4E', water='#C9DCF2', water_lab='#3B6597',
                  local='#FFFFFF', local_case='#D9DCE4', street='#FFFFFF', street_case='#D2D6DF',
                  avenue='#FFFFFF', avenue_case='#C3C8D3', art='#FFFFFF', art_case='#B9BECB', hwy='#F7F1E1', hwy_case='#CFC4A6',
                  label='#4F5568', label_strong='#2A2D3B', halo='#FFFFFF', hood='#6A7083', hood_halo='#ECEEF2',
                  block='#E8EAEF', building='#DDE0E7', yard='#E3E6EC'),
    'escuro': dict(land='#1C2036', park='#1A2A33', park_lab='#7FA6A0', water='#141A2E', water_lab='#7D93C4',
                   local='#2A2F4D', local_case='#171A2E', street='#2E3354', street_case='#171A2E',
                   avenue='#3A4172', avenue_case='#151829', art='#414979', art_case='#14172A', hwy='#4B5384', hwy_case='#131628',
                   label='#A3A9C2', label_strong='#D5D8E6', halo='#1C2036', hood='#8288A3', hood_halo='#1C2036',
                   block='#1C2036', building='#262B46', yard='#22263F'),
}
# road halos follow the road they sit on
ROAD_HALO = {'claro': '#FFFFFF', 'escuro': None}

# ---------------------------------------------------------------- the view
class View:
    """center (lat, lng) · zoom em px por km na tela · w, h · rot = rumo que fica pra cima (graus, 0 norte)
    · anchor = onde o centro cai na tela, em fração (0.5, 0.5 é o meio)."""
    def __init__(self, center, zoom, w, h, rot=0.0, anchor=(0.5, 0.5), theme='claro'):
        self.c = R.P(*center)
        self.zoom = zoom
        self.s = zoom / PX
        self.w, self.h = w, h
        self.rot = rot
        self.ax, self.ay = anchor[0] * w, anchor[1] * h
        self.th = theme
        self.pal = PAL[theme]
        a = math.radians(rot)
        self.ca, self.sa = math.cos(a), math.sin(a)
        # the view in base coordinates, with a margin, for clipping
        m = 60
        corners = [self.inv(x, y) for x, y in ((-m, -m), (w + m, -m), (w + m, h + m), (-m, h + m))]
        self.poly = Polygon(corners)
        self.obstacles = []      # screen rects (x0, y0, x1, y1) that labels must avoid
        self.taken = []          # label boxes already placed

    # base -> screen
    def xy(self, x, y):
        dx, dy = (x - self.c[0]) * self.s, (y - self.c[1]) * self.s
        return (dx * self.ca + dy * self.sa + self.ax, -dx * self.sa + dy * self.ca + self.ay)

    def ll(self, lat, lng):
        return self.xy(*R.P(lat, lng))

    def inv(self, sx, sy):
        dx, dy = sx - self.ax, sy - self.ay
        bx = dx * self.ca - dy * self.sa
        by = dx * self.sa + dy * self.ca
        return (bx / self.s + self.c[0], by / self.s + self.c[1])

    def m(self, meters):
        """meters -> screen px"""
        return meters * self.zoom / 1000.0

    def screen_angle(self, deg_svg):
        """an angle measured in base svg coordinates (x right, y down) -> on screen"""
        return deg_svg - self.rot

    def inside(self, x, y, pad=0):
        return pad <= x <= self.w - pad and pad <= y <= self.h - pad

    def avoid(self, *rects):
        self.obstacles += list(rects)

# ---------------------------------------------------------------- geometry of the city (base coordinates)
SP_GRID = 0.12 * PX          # the planned centre: a street every 120 m
SP_AV = R.AV_SP * PX          # an avenue every 685 m
O = R.P(*R.PRACA_SETE)

def _contorno():
    return Polygon(R.densify_smooth(R.PP(R.CONTORNO), closed=True, t=0.25)).buffer(0)
CONT = _contorno()
CONT_LINE = LineString(list(CONT.exterior.coords))

def _excl():
    ex = [Polygon(R.densify_smooth(R.PP(p), closed=True)).buffer(0) for p in (R.SERRA, R.MANGABEIRAS, R.PARQUE_MUN, R.ROLA_MOCA)]
    ex += [Polygon(R.densify_smooth(R.PP(p), closed=True)).buffer(0) for p in R.PARKS_SMALL.values()]
    ex.append(Polygon(R.densify_smooth(R.PP(R.LAKE), closed=True)).buffer(3))
    return unary_union(ex)
EXCL = _excl()

def _lines_family(origin, ang, sp, ks, half=4000):
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    vx, vy = -math.sin(a), math.cos(a)
    out = []
    for k in ks:
        ox, oy = origin[0] + k * sp * vx, origin[1] + k * sp * vy
        out.append((k, LineString([(ox - half * ux, oy - half * uy), (ox + half * ux, oy + half * uy)])))
    return out

def _clip(geom, region):
    g = geom.intersection(region)
    if g.is_empty:
        return []
    return [x for x in getattr(g, 'geoms', [g]) if x.geom_type == 'LineString' and x.length > 0.5]

# the street grid of the centre (14 deg, 120 m) and the avenues (59 and 149 deg, 685 m), named by family and index
def centre_streets(region):
    inner = CONT.buffer(-0.4)
    reg = region.intersection(inner)
    out = []
    if reg.is_empty:
        return out
    for fam, ang in (('g14', 14), ('g104', 104)):
        for k, ln in _lines_family(O, ang, SP_GRID, range(-60, 61)):
            for seg in _clip(ln, reg):
                out.append((f'{fam}:{k}', seg))
    return out

def centre_avenues(region):
    inner = CONT.buffer(-0.2)
    reg = region.intersection(inner)
    out = []
    if reg.is_empty:
        return out
    for fam, ang in (('a59', 59), ('a149', 149)):
        for k, ln in _lines_family(O, ang, SP_AV, range(-7, 8)):
            for seg in _clip(ln, reg):
                out.append((f'{fam}:{k}', seg))
    return out

# names: the avenue lines that carry a real name in the mock (Afonso Pena, Amazonas, Brasil) and the stop streets
AV_NAMES = {'a59:0': 'Av. Afonso Pena', 'a149:0': 'Av. Amazonas', 'a149:-2': 'Av. Brasil'}
# a grade do centro com nomes no padrão de BH: a família g14 com estados (R. Rio de Janeiro passa na Praça Sete),
# a g104 com povos e, pra Savassi, pessoas; os do mock (R. Alagoas, R. Aimorés, R. Araguari) caem onde as paradas estão
STREET_NAMES = {
    'g14:-3': 'R. Guarani', 'g14:-2': 'R. da Bahia', 'g14:-1': 'R. Espírito Santo', 'g14:0': 'R. Rio de Janeiro', 'g14:1': 'R. São Paulo',
    'g14:2': 'R. Curitiba', 'g14:3': 'R. Goiás', 'g14:4': 'R. Pernambuco', 'g14:5': 'R. Ceará', 'g14:6': 'R. Maranhão', 'g14:7': 'R. Piauí',
    'g14:8': 'R. Sergipe', 'g14:9': 'R. Paraná', 'g14:10': 'R. Santa Catarina', 'g14:11': 'R. Rio Grande do Norte', 'g14:15': 'R. Paraíba',
    'g14:20': 'R. Alagoas',
    'g104:3': 'R. Guaicurus', 'g104:2': 'R. Caetés', 'g104:1': 'R. Tupinambás', 'g104:0': 'R. Carijós', 'g104:-1': 'R. Tamoios',
    'g104:-2': 'R. Tupis', 'g104:-3': 'R. Goitacazes', 'g104:-4': 'R. Guajajaras', 'g104:-5': 'R. Timbiras', 'g104:-6': 'R. Gonçalves Dias',
    'g104:-7': 'R. Bernardo Guimarães', 'g104:-8': 'R. Cláudio Manoel', 'g104:-9': 'R. Professor Moraes', 'g104:-10': 'R. Tomé de Souza',
    'g104:-11': 'R. Antônio de Albuquerque', 'g104:-12': 'R. Fernandes Tourinho', 'g104:-13': 'R. Inconfidentes', 'g104:-15': 'R. Aimorés',
    'g104:7': 'R. Ouro Fino', 'g104:8': 'R. Uberaba', 'g104:9': 'R. Araguari', 'g104:10': 'R. Juiz de Fora',
}

# local streets outside the Contorno: a jittered grid per district (the web texture's districts, at street spacing)
SEEDS = R.SEEDS
_frame = box(-200, -200, R.W + 200, R.H + 200)
_cells = voronoi_polygons(MultiPoint([R.P(a, b) for a, b, *_ in SEEDS]), extend_to=_frame)
CELLS = []
for cell in _cells.geoms:
    for (a, b, ang, sp, drop) in SEEDS:
        if cell.contains(Point(*R.P(a, b))):
            CELLS.append((cell, (a, b, ang, sp, drop)))
            break

def _h(*parts):
    return int(hashlib.md5('|'.join(map(str, parts)).encode()).hexdigest()[:8], 16)

def local_streets(region, spacing_km=0.112):
    """deterministic: the same street is the same in every view."""
    out = []
    land = region.difference(CONT.buffer(0.6)).difference(EXCL)
    if land.is_empty:
        return out
    sp = spacing_km * PX
    for cell, (a, b, ang, _sp, drop) in CELLS:
        reg = cell.intersection(land)
        if reg.is_empty:
            continue
        o = R.P(a, b)
        minx, miny, maxx, maxy = reg.bounds
        R_ = math.hypot(maxx - minx, maxy - miny) + abs(o[0] - (minx + maxx) / 2) + abs(o[1] - (miny + maxy) / 2) + 20
        for fam, aa in ((0, ang), (1, ang + 90)):
            rad = math.radians(aa)
            ux, uy = math.cos(rad), math.sin(rad)
            vx, vy = -math.sin(rad), math.cos(rad)
            kmax = int(R_ / sp) + 2
            for k in range(-kmax, kmax + 1):
                hk = _h(a, b, fam, k)
                if hk % 100 < 6:           # a few whole lines missing
                    continue
                jit = ((hk >> 8) % 1000 / 1000 - 0.5) * sp * 0.35
                da = ((hk >> 4) % 1000 / 1000 - 0.5) * 3.0
                r2 = math.radians(aa + da)
                ux2, uy2 = math.cos(r2), math.sin(r2)
                ox, oy = o[0] + (k * sp + jit) * vx, o[1] + (k * sp + jit) * vy
                # pieces of 1 to 4 blocks, some dropped
                t = -R_ - ((hk >> 12) % 100) / 100 * sp
                i = 0
                while t < R_:
                    hp = _h(a, b, fam, k, i)
                    L = sp * (1 + hp % 4)
                    if hp % 100 >= int(drop * 100 * 0.55):
                        seg = LineString([(ox + t * ux2, oy + t * uy2), (ox + (t + L) * ux2, oy + (t + L) * uy2)])
                        out += [(f'l:{a}:{fam}:{k}', s) for s in _clip(seg, reg)]
                    t += L
                    i += 1
    return out

NAMED_ROADS = {'anel': 'Anel Rodoviário', 'br040': 'BR-040', 'br381': 'BR-381', 'expressa': 'Via Expressa',
               'cristiano': 'Av. Cristiano Machado', 'antonio': 'Av. Antônio Carlos', 'br356': 'BR-356',
               'afonso': 'Av. Afonso Pena', 'amazonas': 'Av. Amazonas', 'tereza': 'Av. Tereza Cristina',
               'minerio': 'Via do Minério', 'andradas': 'Av. dos Andradas', 'raja': 'Av. Raja Gabaglia',
               'carmo': 'Av. N. S. do Carmo', 'pedro2': 'Av. Dom Pedro II', 'carlosluz': 'Av. Carlos Luz',
               'silvalobo': 'Av. Silva Lobo', 'barao': 'Av. Barão Homem de Melo', 'joaocesar': 'Av. João César de Oliveira',
               'sinfronio': 'Av. Sinfrônio Brochado', 'bandeirantes': 'Av. Bandeirantes', 'flavio': 'Av. Flávio dos Santos',
               'prudente': 'Av. Prudente de Morais', 'otacilio': 'Av. Otacílio Negrão de Lima'}

def _road_ls(name):
    k, pts, sm = R.ROADS[name]
    if name == 'otacilio':
        p = R.lake_ring()
        return LineString(R.densify_smooth(p, closed=True, n=10, t=0.45)), k
    p = R.PP(pts)
    return LineString(R.densify_smooth(p, n=12) if sm else p), k

ROAD_LS = {n: _road_ls(n) for n in R.ROADS}

def _outside_from_avenue(name, avkey):
    """Afonso Pena and Amazonas: inside the Contorno they are the avenue lines of the plan; the arterial starts where the
    avenue meets the Contorno (one road, no parallel twin a block away)"""
    ls, lvl = ROAD_LS[name]
    out = ls.difference(CONT.buffer(-0.3))
    parts = [g for g in getattr(out, 'geoms', [out]) if g.geom_type == 'LineString' and g.length > 2]
    av = None
    fam, k = avkey.split(':')
    ang = 59 if fam == 'a59' else 149
    (_, ln), = _lines_family(O, ang, SP_AV, [int(k)])
    g = ln.intersection(CONT.buffer(0.2))
    av = max([x for x in getattr(g, 'geoms', [g]) if x.geom_type == 'LineString'], key=lambda x: x.length)
    ends = [Point(av.coords[0]), Point(av.coords[-1])]
    fixed = []
    for part in parts:
        c = list(part.coords)
        # the end of the part at the Contorno, and the avenue end nearest to it
        if Point(c[-1]).distance(CONT_LINE) < Point(c[0]).distance(CONT_LINE):
            c = c[::-1]
        e = min(ends, key=lambda q: q.distance(Point(c[0])))
        # skip the first 150 m so the join reads as one road
        acc, k2 = 0.0, 0
        while k2 < len(c) - 2 and acc < 0.15 * PX:
            acc += math.hypot(c[k2 + 1][0] - c[k2][0], c[k2 + 1][1] - c[k2][1])
            k2 += 1
        fixed.append(LineString([(e.x, e.y)] + c[k2:]))
    if not fixed:
        return ls
    return max(fixed, key=lambda x: x.length)

for _n, _k in (('amazonas', 'a149:0'), ('afonso', 'a59:0')):
    ROAD_LS[_n] = (_outside_from_avenue(_n, _k), ROAD_LS[_n][1])

# extra local streets the operation needs by name (base coords from lat/lng): the last block to the stop 1
EXTRA = {
    'boavista': ('s', [(-19.9700, -44.0262), (-19.9655, -44.0240), (-19.9602, -44.0212), (-19.9568, -44.0193)], 'R. Boa Vista'),
}
EXTRA_LS = {k: (LineString(R.densify_smooth(R.PP(p), n=8)), lvl, nm) for k, (lvl, p, nm) in EXTRA.items()}

# ---------------------------------------------------------------- drawing
def _d(pts):
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)

def _ls_screen(v, ls):
    return [v.xy(x, y) for x, y in ls.coords]

def _clamp(x, lo, hi):
    return max(lo, min(hi, x))

def widths(v):
    """screen widths (fill, casing) per class, from meters with floors and ceilings"""
    z = v.zoom
    def w(m, lo, hi):
        f = _clamp(v.m(m) * 0.62, lo, hi)
        return f
    city = z < 160
    return {
        'local': (w(12, 0.6, 9), 1.0 if z > 300 else 0.0),
        'street': (w(14, 0.8, 10), 1.0 if z > 300 else 0.0),
        'avenue': (w(28, 1.6, 17), 1.2 if z > 200 else 0.6),
        'contorno': (w(28, 1.8, 17), 1.2 if z > 200 else 0.6),
        'a': (w(30, 2.2 if city else 2.6, 18), 1.2),
        's': (w(20, 1.4, 12), 1.0),
        'h': (w(42, 3.2, 22), 1.4),
    }

BLOCKS_FROM = 380      # px/km: from here on the city is drawn as blocks between the streets

def _mbuf(meters):
    return meters / 1000.0 * PX

def street_geoms(v):
    """the streets of the view as (class, base LineString, half width in meters)"""
    reg = v.poly
    out = []
    for _, s in centre_streets(reg):
        out.append(('street', s, 8))
    for key, s in centre_avenues(reg):
        out.append(('avenue', s, 15))
    if CONT_LINE.intersects(reg):
        out.append(('avenue', CONT_LINE, 14))
    for name, (ls, lvl) in ROAD_LS.items():
        if ls.intersects(reg):
            out.append((lvl, ls, {'h': 21, 'a': 15, 's': 10}[lvl]))
    for key, (ls, lvl, nm) in EXTRA_LS.items():
        if ls.intersects(reg):
            out.append(('street', ls, 7))
    for _, s in local_streets(reg):
        out.append(('local', s, 6))
    return out

def blocks_svg(v):
    """the blocks: what is left of the view after the streets, slightly rounded"""
    p = v.pal
    reg = v.poly.buffer(_mbuf(40))
    gs = street_geoms(v)
    streets = unary_union([ls.buffer(_mbuf(hw), cap_style=2, join_style=2) for _, ls, hw in gs])
    parks = unary_union([Polygon(R.densify_smooth(R.PP(pts), closed=True)).buffer(0) for pts in (R.SERRA, R.MANGABEIRAS, R.PARQUE_MUN, R.ROLA_MOCA, *R.PARKS_SMALL.values())])
    blocks = reg.difference(streets)
    r = _mbuf(4)
    out = []
    for part in getattr(blocks, 'geoms', [blocks]):
        if part.is_empty or part.area < _mbuf(6) ** 2:
            continue
        g = part.buffer(-r, join_style=1).buffer(r, join_style=1)
        for q in getattr(g, 'geoms', [g]):
            if q.is_empty or q.geom_type != 'Polygon':
                continue
            inpark = q.intersection(parks).area > q.area * 0.5
            col = p['park'] if inpark else p['block']
            d = _d([v.xy(x, y) for x, y in q.exterior.coords]) + ' Z'
            for hole in q.interiors:
                d += ' ' + _d([v.xy(x, y) for x, y in hole.coords]) + ' Z'
            out.append(f'<path d="{d}" fill="{col}" fill-rule="evenodd"/>')
    return ''.join(out)

def base(v, labels=True, hoods=True, detail=None):
    """The base map of the view as SVG elements (screen coordinates)."""
    p = v.pal
    z = v.zoom
    if z >= BLOCKS_FROM:
        return (f'<rect x="0" y="0" width="{v.w}" height="{v.h}" fill="{p["street"]}"/>' + blocks_svg(v))
    out = [f'<rect x="0" y="0" width="{v.w}" height="{v.h}" fill="{p["land"]}"/>']
    reg = v.poly
    # parks and water
    for pts in (R.SERRA, R.MANGABEIRAS, R.PARQUE_MUN, R.ROLA_MOCA, *R.PARKS_SMALL.values()):
        g = Polygon(R.densify_smooth(R.PP(pts), closed=True)).buffer(0)
        if g.intersects(reg):
            gg = g.intersection(reg.buffer(30))
            for part in getattr(gg, 'geoms', [gg]):
                if part.geom_type == 'Polygon':
                    out.append(f'<path d="{_d([v.xy(x, y) for x, y in part.exterior.coords])} Z" fill="{p["park"]}"/>')
    lake = Polygon(R.densify_smooth(R.PP(R.LAKE), closed=True)).buffer(0)
    if lake.intersects(reg):
        out.append(f'<path d="{_d([v.xy(x, y) for x, y in lake.exterior.coords])} Z" fill="{p["water"]}"/>')
    arr = LineString(R.densify_smooth(R.PP(R.ARRUDAS), n=10))
    if arr.intersects(reg):
        out.append(f'<path d="{_d(_ls_screen(v, arr))}" stroke="{p["water"]}" stroke-width="{_clamp(v.m(18), 2, 12):.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    W = widths(v)
    layers = []   # (order, casing_svg, fill_svg)
    # local streets
    if z >= 90:
        loc = local_streets(reg)
        cw, ce = W['local']
        col = p['local'] if z >= 220 else (p['local'] if v.th == 'claro' else p['local'])
        d = ''.join(_d(_ls_screen(v, s)) for _, s in loc)
        if d:
            op = 1.0 if z >= 220 else (0.55 if v.th == 'claro' else 0.8)
            if ce:
                layers.append((1, f'<path d="{d}" stroke="{p["local_case"]}" stroke-width="{cw + 2 * ce:.1f}" fill="none" stroke-linecap="round" opacity="{op}"/>', ''))
            layers.append((2, '', f'<path d="{d}" stroke="{col}" stroke-width="{cw:.1f}" fill="none" stroke-linecap="round" opacity="{op}"/>'))
    # centre grid
    if z >= 70:
        cs = centre_streets(reg)
        cw, ce = W['street']
        d = ''.join(_d(_ls_screen(v, s)) for _, s in cs)
        if d:
            op = 1.0 if z >= 220 else (0.6 if v.th == 'claro' else 0.85)
            if ce:
                layers.append((1, f'<path d="{d}" stroke="{p["street_case"]}" stroke-width="{cw + 2 * ce:.1f}" fill="none" stroke-linecap="butt" opacity="{op}"/>', ''))
            layers.append((2, '', f'<path d="{d}" stroke="{p["street"]}" stroke-width="{cw:.1f}" fill="none" stroke-linecap="butt" opacity="{op}"/>'))
    # avenues of the centre
    av = centre_avenues(reg)
    aw, ae = W['avenue']
    d = ''.join(_d(_ls_screen(v, s)) for _, s in av)
    if d:
        layers.append((3, f'<path d="{d}" stroke="{p["avenue_case"]}" stroke-width="{aw + 2 * ae:.1f}" fill="none" stroke-linecap="butt"/>',
                       f'<path d="{d}" stroke="{p["avenue"]}" stroke-width="{aw:.1f}" fill="none" stroke-linecap="butt"/>'))
    # Contorno
    if CONT_LINE.intersects(reg):
        cw2, ce2 = W['contorno']
        dd = _d(_ls_screen(v, CONT_LINE))
        layers.append((4, f'<path d="{dd} Z" stroke="{p["avenue_case"]}" stroke-width="{cw2 + 2 * ce2:.1f}" fill="none" stroke-linejoin="round"/>',
                       f'<path d="{dd} Z" stroke="{p["avenue"]}" stroke-width="{cw2:.1f}" fill="none" stroke-linejoin="round"/>'))
    # extra named locals
    for key, (ls, lvl, nm) in EXTRA_LS.items():
        if ls.intersects(reg) and z >= 90:
            cw3, ce3 = W['street']
            dd = _d(_ls_screen(v, ls))
            layers.append((2, f'<path d="{dd}" stroke="{p["street_case"]}" stroke-width="{cw3 + 2 * max(ce3, 1):.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
                           f'<path d="{dd}" stroke="{p["street"]}" stroke-width="{cw3:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'))
    # arterials and highways
    for lvl, order, fill, case in (('s', 5, 'avenue', 'avenue_case'), ('a', 6, 'art', 'art_case'), ('h', 7, 'hwy', 'hwy_case')):
        ww, ee = W[lvl]
        for name, (ls, k) in ROAD_LS.items():
            if k != lvl or not ls.intersects(reg):
                continue
            if name in ('afonso', 'amazonas'):
                # inside the Contorno they are the avenue lines; outside they continue as arterials
                pass
            dd = _d(_ls_screen(v, ls))
            layers.append((order, f'<path d="{dd}" stroke="{p[case]}" stroke-width="{ww + 2 * ee:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
                           f'<path d="{dd}" stroke="{p[fill]}" stroke-width="{ww:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'))
    layers.sort(key=lambda t: t[0])
    # all casings of an order below all fills of that order, orders stacked
    for order in sorted(set(o for o, _, _ in layers)):
        out += [c for o, c, f in layers if o == order and c]
        out += [f for o, c, f in layers if o == order and f]
    return ''.join(out)


# ---------------------------------------------------------------- the scene: overlays first, labels around them, then drawn in order
from shapely.geometry import Polygon as _Poly, LineString as _LS, box as _box
from shapely.ops import unary_union as _union
from shapely import affinity as _aff

def _tw(t, size, weight=500, spacing=0.0, upper=False):
    # Inter, average advance per char at these weights (measured against the browser within 4%)
    per = (0.69 if upper else 0.556) * size * (1.025 if weight >= 600 else 1.0)
    return len(t) * per + max(0, len(t) - 1) * spacing * size

def _upright(ang):
    a = (ang + 180) % 360 - 180
    if a > 90:
        a -= 180
    if a < -90:
        a += 180
    return a

def _rbox(cx, cy, w, h, ang):
    b = _box(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    return _aff.rotate(b, ang, origin=(cx, cy))

AV_KEYS = {v: k for k, v in AV_NAMES.items()}
ST_KEYS = {v: k for k, v in STREET_NAMES.items()}

class Scene:
    def __init__(self, view):
        self.v = view
        self.under = []      # drawn above the base, below labels (areas, fences, lines)
        self.over = []       # drawn above labels (markers)
        self.obs = []        # shapely obstacles in screen space
        self.labels_svg = []
        self.taken = []
        self.placed = set()

    # -- obstacles
    def block(self, x0, y0, x1, y1, pad=6):
        """a floating piece of UI over the map (card, control, header): labels keep off it"""
        self.obs.append(_box(x0 - pad, y0 - pad, x1 + pad, y1 + pad))

    def _pt_obs(self, x, y, r):
        self.obs.append(_Poly([(x + r * math.cos(t / 8 * math.pi), y + r * math.sin(t / 8 * math.pi)) for t in range(16)]))

    # -- overlays
    def line(self, pts_ll, kind):
        v = self.v
        self.under.append(line(v, pts_ll, kind))
        pts = [v.ll(a, b) for a, b in pts_ll]
        if len(pts) > 1:
            w = {'rota': 12, 'realizado': 7, 'previsto': 6, 'ocioso': 6, 'feito': 10}[kind]
            self.obs.append(_LS(pts).buffer(w / 2 + 3))

    def area(self, pts_ll):
        self.under.append(area(self.v, pts_ll))

    def fence(self, lat, lng, r):
        self.under.append(fence(self.v, lat, lng, r))

    def stop(self, lat, lng, n, state='pendente', size=28):
        x, y = self.v.ll(lat, lng)
        self.over.append(stop(self.v, lat, lng, n, state, size))
        self._pt_obs(x, y, size / 2 + 8)
        return (x, y)

    def vehicle(self, lat, lng, heading=None, size=44, halo=True):
        x, y = self.v.ll(lat, lng)
        self.over.append(vehicle(self.v, lat, lng, heading, size, halo))
        self._pt_obs(x, y, size / 2 + 12)
        return (x, y)

    def uo(self, lat, lng, size=34):
        x, y = self.v.ll(lat, lng)
        self.over.append(uo(self.v, lat, lng, size))
        self._pt_obs(x, y, size / 2 + 8)
        return (x, y)

    def raw(self, svg_str, where='over', obstacle=None):
        (self.over if where == 'over' else self.under).append(svg_str)
        if obstacle is not None:
            self.obs.append(obstacle)

    # -- labels
    def _free(self, poly, pad=10):
        v = self.v
        x0, y0, x1, y1 = poly.bounds
        if x0 < pad or y0 < pad or x1 > v.w - pad or y1 > v.h - pad:
            return False
        for o in self.obs:
            if poly.intersects(o):
                return False
        for t in self.taken:
            if poly.intersects(t):
                return False
        return True

    def road_label(self, ls_base, text, size=13, weight=600, pref=0.5, color=None, halo=None, pad=10):
        v = self.v
        p = v.pal
        g = ls_base.intersection(v.poly)
        parts = [x for x in getattr(g, 'geoms', [g]) if not x.is_empty and x.geom_type == 'LineString']
        parts.sort(key=lambda x: -x.length)
        tw = _tw(text, size, weight)
        need = tw + 16
        for part in parts:
            pts = [v.xy(x, y) for x, y in part.coords]
            L = [0.0]
            for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
                L.append(L[-1] + math.hypot(xb - xa, yb - ya))
            total = L[-1]
            if total < need:
                continue
            def at(s):
                for i in range(len(L) - 1):
                    if L[i] <= s <= L[i + 1]:
                        f = (s - L[i]) / ((L[i + 1] - L[i]) or 1)
                        (xa, ya), (xb, yb) = pts[i], pts[i + 1]
                        return (xa + (xb - xa) * f, ya + (yb - ya) * f)
                return pts[-1]
            ts = [need / 2 + k * 5 for k in range(int((total - need) / 5) + 1)]
            ts.sort(key=lambda t: abs(t / total - pref))
            for t in ts:
                xa, ya = at(t - need / 2)
                xb, yb = at(t + need / 2)
                xm, ym = at(t)
                # straight enough: the middle sits on the chord
                chord = math.degrees(math.atan2(yb - ya, xb - xa))
                cl = math.hypot(xb - xa, yb - ya) or 1
                off = abs((xb - xa) * (ya - ym) - (xa - xm) * (yb - ya)) / cl
                if off > 2.2 or cl < need * 0.97:
                    continue
                ang = _upright(chord)
                poly = _rbox(xm, ym, tw + 8, size + 6, ang)
                if not self._free(poly, pad):
                    continue
                self.taken.append(poly)
                col = color or p['label_strong']
                hal = halo or p['halo']
                self.labels_svg.append(
                    f'<text x="{xm:.1f}" y="{ym:.1f}" transform="rotate({ang:.1f} {xm:.1f} {ym:.1f})" text-anchor="middle" dominant-baseline="central" '
                    f'font-family="Inter, system-ui, sans-serif" font-size="{size}" font-weight="{weight}" fill="{col}" stroke="{hal}" stroke-width="3.4" '
                    f'stroke-linejoin="round" paint-order="stroke">{text}</text>')
                return True
        return False

    def grid_names(self, near=None, n=6, size=12, weight=500, skip=()):
        """names on the streets of the centre grid in view, the nearest to `near` (screen point) first"""
        v = self.v
        near = near or (v.w / 2, v.h / 2)
        cands = []
        for key, nm in STREET_NAMES.items():
            if nm in skip or nm in self.placed:
                continue
            try:
                ls = _street_ls(key)
            except ValueError:
                continue
            g = ls.intersection(v.poly)
            if g.is_empty:
                continue
            pts = [v.xy(x, y) for x, y in getattr(g, 'coords', [])] if g.geom_type == 'LineString' else []
            if not pts:
                continue
            d = _LS(pts).distance(Point(*near))
            cands.append((d, key, nm, ls))
        cands.sort()
        k = 0
        for d, key, nm, ls in cands:
            if k >= n:
                break
            if self.road_label(ls, nm, size, weight, 0.5, color=v.pal['label']):
                self.placed.add(nm)
                k += 1

    def name(self, text, size=13, pref=0.5, weight=600):
        """A road by its name: arterial, avenue of the centre, street of the centre, Contorno or an extra local."""
        if text in self.placed:
            return True
        ok = self._name(text, size, pref, weight)
        if ok:
            self.placed.add(text)
        return ok

    def _name(self, text, size=13, pref=0.5, weight=600):
        for key, nm in NAMED_ROADS.items():
            if nm == text and key in ROAD_LS:
                if self.road_label(ROAD_LS[key][0], text, size, weight, pref):
                    return True
        if text in AV_KEYS:
            return self.road_label(_avenue_ls(AV_KEYS[text]), text, size, weight, pref)
        if text in ST_KEYS:
            return self.road_label(_street_ls(ST_KEYS[text]), text, size, weight, pref)
        if text == 'Av. do Contorno':
            return self.road_label(CONT_LINE, text, size, weight, pref)
        for key, (ls, lvl, nm) in EXTRA_LS.items():
            if nm == text:
                return self.road_label(ls, text, size, weight, pref)
        return False

    def auto_names(self, size=12, skip=()):
        """the arterials and highways in the view, biggest first"""
        v = self.v
        order = {'h': 0, 'a': 1, 's': 2}
        cands = []
        for key, nm in NAMED_ROADS.items():
            if nm in skip:
                continue
            ls, lvl = ROAD_LS[key]
            g = ls.intersection(v.poly)
            if g.is_empty:
                continue
            cands.append((order[lvl], -g.length, key, nm))
        cands.sort()
        for _, _, key, nm in cands:
            if nm in self.placed:
                continue
            if self.road_label(ROAD_LS[key][0], nm, size, 600, 0.5):
                self.placed.add(nm)

    def hoods(self, size=11, only=None, skip=()):
        v = self.v
        p = v.pal
        for lat, lng, t in R.NEIGHBOURHOODS:
            if (only and t not in only) or t in skip:
                continue
            x, y = v.ll(lat, lng)
            tw = _tw(t.upper(), size, 600, 0.08, True)
            poly = _box(x - tw / 2 - 4, y - size / 2 - 4, x + tw / 2 + 4, y + size / 2 + 4)
            if not self._free(poly, 8):
                continue
            self.taken.append(poly)
            self.labels_svg.append(
                f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" font-size="{size}" '
                f'font-weight="600" letter-spacing="0.08em" fill="{p["hood"]}" stroke="{p["hood_halo"]}" stroke-width="3" stroke-linejoin="round" paint-order="stroke">{t.upper()}</text>')

    def chip(self, x, y, text, kind='glass', size=13, anchor='middle'):
        """a small label pinned to a point (a stop name, a time on the line): pill with the text"""
        tw = _tw(text, size, 600)
        w, h = tw + 20, size + 13
        x0 = x - w / 2 if anchor == 'middle' else (x if anchor == 'start' else x - w)
        bg, fg, brd = {'glass': ('var(--surface)', 'var(--foreground)', 'var(--border)'),
                       'danger': ('var(--destructive)', 'var(--on-signal)', 'var(--map-stop-case)'),
                       'primary': ('var(--primary)', 'var(--primary-foreground)', 'var(--map-stop-case)')}[kind]
        s = (f'<g><rect x="{x0:.1f}" y="{y - h / 2:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{h / 2:.1f}" fill="{bg}" stroke="{brd}" stroke-width="1.5" '
             f'style="filter: drop-shadow(0 2px 4px rgba(20, 21, 31, 0.16))"/>'
             f'<text x="{x0 + w / 2:.1f}" y="{y + 0.5:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" font-size="{size}" '
             f'font-weight="600" fill="{fg}">{text}</text></g>')
        self.over.append(s)
        self.obs.append(_box(x0 - 4, y - h / 2 - 4, x0 + w + 4, y + h / 2 + 4))
        return (x0, y - h / 2, x0 + w, y + h / 2)

    def render(self, base_svg=None):
        v = self.v
        b = base_svg if base_svg is not None else base(v)
        return svg(v, b + ''.join(self.under) + ''.join(self.labels_svg) + ''.join(self.over))

# ---------------------------------------------------------------- operation overlays
def line(v, pts_ll, kind):
    """realizado (primary, contínuo) · previsto (accent, tracejado) · ocioso (primary, pontilhado) · rota (a navegação) · feito (o que já passou)"""
    pts = [v.ll(a, b) for a, b in pts_ll]
    d = _d(pts)
    if kind == 'rota':
        w = _clamp(v.m(16), 7, 10)
        return (f'<path d="{d}" stroke="var(--map-route-case)" stroke-width="{w + 5:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
                f'<path d="{d}" stroke="var(--map-route)" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == 'feito':
        w = _clamp(v.m(16), 7, 10)
        return (f'<path d="{d}" stroke="var(--map-route-case)" stroke-width="{w + 5:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
                f'<path d="{d}" stroke="var(--map-done)" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == 'realizado':
        w = _clamp(v.m(9), 3.5, 5.5)
        return (f'<path d="{d}" stroke="var(--map-line-case)" stroke-width="{w + 3:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
                f'<path d="{d}" stroke="var(--map-realizado)" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    if kind == 'previsto':
        w = _clamp(v.m(8), 3, 4)
        return (f'<path d="{d}" stroke="var(--map-line-case)" stroke-width="{w + 3:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>'
                f'<path d="{d}" stroke="var(--map-previsto)" stroke-width="{w:.1f}" fill="none" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="{w * 2.4:.1f} {w * 1.6:.1f}"/>')
    if kind == 'ocioso':
        w = _clamp(v.m(8), 3.2, 4.5)
        return (f'<path d="{d}" stroke="var(--map-realizado)" stroke-width="{w:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.1 {w * 2.1:.1f}"/>')
    raise ValueError(kind)

def fence(v, lat, lng, radius_m):
    x, y = v.ll(lat, lng)
    r = v.m(radius_m)
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="var(--map-fence-fill)" stroke="var(--map-fence)" stroke-width="1.75" stroke-dasharray="6 4"/>')

def area(v, pts_ll):
    pts = [v.ll(a, b) for a, b in pts_ll]
    return (f'<path d="{_d(pts)} Z" fill="var(--map-area-proibida-fill)" stroke="var(--map-area-proibida)" stroke-width="2.25" stroke-linejoin="round"/>')

def vehicle(v, lat, lng, heading=None, size=44, halo=True):
    """O veículo do motorista: círculo primary com a seta na direção (rumo em graus, 0 norte) e o halo da precisão."""
    x, y = v.ll(lat, lng)
    ang = 0 if heading is None else heading - v.rot
    r = size / 2
    h = f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r + 10:.1f}" fill="var(--map-puck-halo)"/>' if halo else ''
    arrow = '<path d="M0 -11.5 L8.5 9 L0 3.2 L-8.5 9 Z" fill="var(--map-puck-arrow)" stroke="var(--map-puck-arrow)" stroke-width="1.4" stroke-linejoin="round"/>'
    return (h + f'<g transform="translate({x:.1f} {y:.1f})">'
            f'<circle r="{r:.1f}" fill="var(--map-puck)" stroke="var(--map-puck-ring)" stroke-width="3" style="filter: drop-shadow(0 2px 4px rgba(20, 21, 31, 0.28))"/>'
            f'<g transform="rotate({ang:.1f}) scale({size / 42:.3f})">{arrow}</g></g>')

STOP_STYLE = {
    'pendente': ('var(--map-stop-bg)', 'var(--map-stop-brd)', 'var(--map-stop-fg)', None),
    'proxima': ('var(--map-stop-next-bg)', 'var(--map-stop-next-brd)', 'var(--map-stop-next-fg)', 'var(--map-stop-next-halo)'),
    'entregue': ('var(--success)', 'var(--map-stop-case)', 'var(--on-signal)', None),
    'nao_entregue': ('var(--destructive)', 'var(--map-stop-case)', 'var(--on-signal)', None),
    'fora_da_janela': ('var(--map-stop-bg)', 'var(--destructive)', 'var(--destructive)', None),
    'atual': ('var(--primary)', 'var(--map-stop-case)', 'var(--primary-foreground)', 'var(--map-stop-next-halo)'),
}

def stop(v, lat, lng, n, state='pendente', size=28):
    x, y = v.ll(lat, lng)
    f, s, t, ring = STOP_STYLE[state]
    r = size / 2
    out = f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r + 7:.1f}" fill="{ring}"/>' if ring else ''
    sw = 2.5 if state in ('proxima', 'fora_da_janela', 'pendente') else 2
    out += (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}" stroke="{s}" stroke-width="{sw}" '
            f'style="filter: drop-shadow(0 1px 2px rgba(20, 21, 31, 0.22))"/>')
    fs = 14 if size >= 30 else (13 if size >= 26 else 12)
    out += (f'<text x="{x:.1f}" y="{y + 0.5:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" '
            f'font-size="{fs}" font-weight="700" fill="{t}" style="font-variant-numeric: tabular-nums">{n}</text>')
    return out

UO_ICON = ('<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/>'
           '<path d="M6 18h12"/><path d="M6 14h12"/><rect width="12" height="12" x="6" y="10"/>')

def uo(v, lat, lng, size=34):
    x, y = v.ll(lat, lng)
    s = size
    sc = (s - 14) / 24
    return (f'<g transform="translate({x:.1f} {y:.1f})"><rect x="{-s / 2:.1f}" y="{-s / 2:.1f}" width="{s}" height="{s}" rx="10" fill="var(--map-uo-bg)" '
            f'stroke="var(--map-stop-case)" stroke-width="2" style="filter: drop-shadow(0 1px 3px rgba(20, 21, 31, 0.25))"/>'
            f'<g transform="translate({-12 * sc:.2f} {-12 * sc:.2f}) scale({sc:.3f})" fill="none" stroke="var(--map-uo-fg)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">{UO_ICON}</g></g>')

def svg(v, inner):
    return (f'<svg width="{v.w}" height="{v.h}" viewBox="0 0 {v.w} {v.h}" style="position: absolute; left: 0; top: 0; display: block" aria-hidden="true">{inner}</svg>')

def _avenue_ls(key):
    fam, k = key.split(':')
    ang = 59 if fam == 'a59' else 149
    (_, ln), = _lines_family(O, ang, SP_AV, [int(k)])
    g = ln.intersection(CONT.buffer(-0.2))
    parts = [x for x in getattr(g, 'geoms', [g]) if x.geom_type == 'LineString']
    return max(parts, key=lambda x: x.length)

def _street_ls(key):
    fam, k = key.split(':')
    ang = 14 if fam == 'g14' else 104
    (_, ln), = _lines_family(O, ang, SP_GRID, [int(k)])
    g = ln.intersection(CONT.buffer(-0.4))
    parts = [x for x in getattr(g, 'geoms', [g]) if x.geom_type == 'LineString']
    return max(parts, key=lambda x: x.length)

# ---------------------------------------------------------------- the CD Barreiro at street level: the lot, the warehouse and the gate
UO_LL = R.CD_BARREIRO

def _rect_ll(center_ll, along_brg, l_km, w_km):
    """a rectangle in lat/lng: `l_km` along the bearing, `w_km` across"""
    c = center_ll
    a = R.bearing_pt(*c, along_brg, l_km / 2)
    b = R.bearing_pt(*c, along_brg + 180, l_km / 2)
    out = []
    for p in (a, b):
        pass
    p1 = R.bearing_pt(*R.bearing_pt(*c, along_brg, l_km / 2), along_brg + 90, w_km / 2)
    p2 = R.bearing_pt(*R.bearing_pt(*c, along_brg, l_km / 2), along_brg - 90, w_km / 2)
    p3 = R.bearing_pt(*R.bearing_pt(*c, along_brg + 180, l_km / 2), along_brg - 90, w_km / 2)
    p4 = R.bearing_pt(*R.bearing_pt(*c, along_brg + 180, l_km / 2), along_brg + 90, w_km / 2)
    return [p1, p2, p3, p4]

ROAD_BRG = 154          # Av. Sinfrônio Brochado at the CD, heading south-east
LOT_C = R.bearing_pt(*UO_LL, ROAD_BRG + 90, 0.072)        # the lot west of the avenue
LOT = _rect_ll(LOT_C, ROAD_BRG, 0.150, 0.100)
BLD = _rect_ll(R.bearing_pt(*LOT_C, ROAD_BRG + 90, 0.022), ROAD_BRG, 0.110, 0.044)
GATE = R.bearing_pt(*UO_LL, ROAD_BRG + 90, 0.020)           # the portaria, on the lot edge by the avenue
YARD_POS = R.bearing_pt(*LOT_C, ROAD_BRG - 90, 0.016)        # where the vehicle waits

def cd_yard(sc, gate_label=True):
    v = sc.v
    p = v.pal
    lot = [v.ll(*q) for q in LOT]
    bld = [v.ll(*q) for q in BLD]
    sc.under.append(f'<path d="{_d(lot)} Z" fill="{p["yard"]}" stroke="{p["street_case"]}" stroke-width="1.5"/>')
    sc.under.append(f'<path d="{_d(bld)} Z" fill="{p["building"]}" stroke="{p["avenue_case"]}" stroke-width="1.5"/>')
    # dock doors along the building front (facing the yard)
    a, b = bld[1], bld[2]
    for k in range(1, 7):
        t = k / 7
        x = a[0] + (b[0] - a[0]) * t
        y = a[1] + (b[1] - a[1]) * t
        sc.under.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.2" fill="{p["avenue_case"]}"/>')
    gx, gy = v.ll(*GATE)
    sc.under.append(f'<circle cx="{gx:.1f}" cy="{gy:.1f}" r="5" fill="{p["street"]}" stroke="var(--map-fence)" stroke-width="2"/>')
    return (gx, gy)

# ---------------------------------------------------------------- stops in a crowd: the close ones become one pill (A06 · agrupamento de paradas)
def _cluster_label(ns):
    ns = sorted(ns)
    if ns == list(range(ns[0], ns[-1] + 1)):
        return f'{ns[0]} a {ns[-1]}'
    return f'{len(ns)} paradas'

def _group_box(g, size):
    gx = sum(p[0] for p in g['pts']) / len(g['pts']); gy = sum(p[1] for p in g['pts']) / len(g['pts'])
    w = size if len(g['ns']) == 1 else _tw(_cluster_label(g['ns']), 13, 700) + 22
    return gx - w / 2, gy - size / 2, gx + w / 2, gy + size / 2

def stops_grouped(sc, items, size=26, min_px=34, merge=False):
    """items: (lat, lng, n, state). Greedy: a stop closer than min_px to a group joins it. Groups of one draw as the stop.
    merge: groups whose marks would touch (6 of air) become one, so two labels never glue into one (the day map of the summary, 19/10)"""
    v = sc.v
    groups = []
    for lat, lng, n, st in sorted(items, key=lambda t: t[2]):
        x, y = v.ll(lat, lng)
        for g in groups:
            gx = sum(p[0] for p in g['pts']) / len(g['pts']); gy = sum(p[1] for p in g['pts']) / len(g['pts'])
            if math.hypot(gx - x, gy - y) < min_px:
                g['pts'].append((x, y)); g['ns'].append(n); g['st'].append(st); g['ll'].append((lat, lng))
                break
        else:
            groups.append({'pts': [(x, y)], 'ns': [n], 'st': [st], 'll': [(lat, lng)]})
    while merge:
        hit = None
        for a in range(len(groups)):
            for b in range(a + 1, len(groups)):
                ax0, ay0, ax1, ay1 = _group_box(groups[a], size); bx0, by0, bx1, by1 = _group_box(groups[b], size)
                if ax0 - 6 < bx1 and bx0 - 6 < ax1 and ay0 - 6 < by1 and by0 - 6 < ay1:
                    hit = (a, b); break
            if hit:
                break
        if not hit:
            break
        a, b = hit
        for k in ('pts', 'ns', 'st', 'll'):
            groups[a][k] += groups[b][k]
        del groups[b]
    for g in groups:
        if len(g['ns']) == 1:
            (lat, lng), = g['ll']
            sc.stop(lat, lng, g['ns'][0], g['st'][0], size)
            continue
        gx = sum(p[0] for p in g['pts']) / len(g['pts']); gy = sum(p[1] for p in g['pts']) / len(g['pts'])
        t = _cluster_label(g['ns'])
        tw = _tw(t, 13, 700)
        w, h = tw + 22, size
        sts = set(g['st'])
        if sts == {'entregue'}:
            f, s_, c = 'var(--success)', 'var(--map-stop-case)', 'var(--on-signal)'
        else:
            f, s_, c = 'var(--map-stop-bg)', 'var(--map-stop-brd)', 'var(--map-stop-fg)'
        sc.over.append(f'<g><rect x="{gx - w / 2:.1f}" y="{gy - h / 2:.1f}" width="{w:.1f}" height="{h}" rx="{h / 2}" fill="{f}" stroke="{s_}" stroke-width="2" '
                       f'style="filter: drop-shadow(0 1px 2px rgba(20, 21, 31, 0.22))"/>'
                       f'<text x="{gx:.1f}" y="{gy + 0.5:.1f}" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" font-size="13" '
                       f'font-weight="700" fill="{c}" style="font-variant-numeric: tabular-nums">{t}</text></g>')
        sc.obs.append(_box(gx - w / 2 - 6, gy - h / 2 - 6, gx + w / 2 + 6, gy + h / 2 + 6))
    return groups

def fit(points_ll, w, h, pad=(28, 28, 28, 28), zmax=2000):
    """center and zoom that frame all points inside the view minus the padding (top, right, bottom, left)"""
    xs = [R.P(*p)[0] for p in points_ll]; ys = [R.P(*p)[1] for p in points_ll]
    t, r, b, l = pad
    bw = (max(xs) - min(xs)) or 1; bh = (max(ys) - min(ys)) or 1
    s = min((w - l - r) / bw, (h - t - b) / bh)
    zoom = min(zmax, s * PX)
    cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2
    # shift the center so the padded box is centered
    cx += ((r - l) / 2) / s; cy += ((b - t) / 2) / s
    return R.LL(cx, cy), zoom

# ---------------------------------------------------------------- where the vehicle is at a moment: a fraction along a line, and the heading there
def along_ll(pts_ll, frac):
    xy = [R.P(*p) for p in pts_ll]
    L = [0.0]
    for (x0, y0), (x1, y1) in zip(xy, xy[1:]):
        L.append(L[-1] + math.hypot(x1 - x0, y1 - y0))
    t = frac * L[-1]
    for i in range(len(L) - 1):
        if L[i] <= t <= L[i + 1]:
            f = (t - L[i]) / ((L[i + 1] - L[i]) or 1)
            (x0, y0), (x1, y1) = xy[i], xy[i + 1]
            x, y = x0 + (x1 - x0) * f, y0 + (y1 - y0) * f
            hd = math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360
            rest = [R.LL(x, y)] + [pts_ll[j] for j in range(i + 1, len(pts_ll))]
            done = [pts_ll[j] for j in range(0, i + 1)] + [R.LL(x, y)]
            return R.LL(x, y), hd, done, rest
    return pts_ll[-1], 0, pts_ll, [pts_ll[-1]]

def heading_ll(a, b):
    (x0, y0), (x1, y1) = R.P(*a), R.P(*b)
    return math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360

def length_km(pts_ll):
    xy = [R.P(*p) for p in pts_ll]
    return sum(math.hypot(x1 - x0, y1 - y0) for (x0, y0), (x1, y1) in zip(xy, xy[1:])) / PX
