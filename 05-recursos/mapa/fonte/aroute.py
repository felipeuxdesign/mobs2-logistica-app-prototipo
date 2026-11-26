"""App do motorista · as linhas do dia pelas ruas do mapa.

O mock da web desenha o previsto e o realizado como traço estilizado: na escala da web não aparece, na escala de
rua do app corta quarteirão. Aqui as mesmas pernas (UO, paradas 1 a 10, UO) são roteadas pela malha que o mapa
do app desenha (grade do centro, avenidas, Contorno, arteriais, ruas locais), com o peso de quem dirige caminhão:
avenida e arterial antes de rua local, e a área proibida da A-01 evitada no previsto.

Cada parada tem o ponto do endereço (o pino, como a web) e o ponto de acesso na rua do endereço (onde o veículo
para e a linha termina). O realizado segue o que a web registra: a entrada na A-01 às 10:16 e a saída às 10:22
(OC-2216), e o desvio das 08:55 às 09:03 entre a 5 e a 6 (mais de 1,5 km do previsto).
"""
import math, os, pickle, hashlib, heapq
import amap as A
import bh as R
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union, substring
from shapely.strtree import STRtree

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '__cache__')
os.makedirs(CACHE, exist_ok=True)

# the region the day happens in (base coords), with a margin
_LL = [(-19.9800, -44.0300), (-19.9000, -43.9100)]
_P = [R.P(*p) for p in _LL]
REGION = box(min(p[0] for p in _P) - 40, min(p[1] for p in _P) - 40, max(p[0] for p in _P) + 40, max(p[1] for p in _P) + 40)

FACTOR = {'h': 0.62, 'a': 0.70, 'avenue': 0.74, 's': 0.84, 'street': 1.0, 'local': 1.30, 'link': 1.0}
EXT = 1.3        # base units (about 20 m): lines that end just short of another get extended to meet it

def _src_hash():
    h = hashlib.md5()
    for f in ('amap.py', os.path.join('..', '..', 'gen', 'bh.py'), 'aroute.py'):
        p = os.path.join(HERE, f)
        if os.path.exists(p):
            h.update(open(p, 'rb').read())
    return h.hexdigest()[:12]

def _extend(ls, d):
    c = list(ls.coords)
    if len(c) < 2:
        return ls
    (x0, y0), (x1, y1) = c[0], c[1]
    L = math.hypot(x1 - x0, y1 - y0) or 1
    a = (x0 - (x1 - x0) / L * d, y0 - (y1 - y0) / L * d)
    (x2, y2), (x3, y3) = c[-2], c[-1]
    L2 = math.hypot(x3 - x2, y3 - y2) or 1
    b = (x3 + (x3 - x2) / L2 * d, y3 + (y3 - y2) / L2 * d)
    return LineString([a] + c + [b])

def _lines():
    """(class, LineString) for every street the app map draws in the region"""
    out = []
    for _, s in A.centre_streets(REGION):
        out.append(('street', s))
    for _, s in A.centre_avenues(REGION):
        out.append(('avenue', s))
    out.append(('avenue', A.CONT_LINE))
    for name, (ls, lvl) in A.ROAD_LS.items():
        if ls.intersects(REGION):
            out.append((lvl, ls))
    for key, (ls, lvl, nm) in A.EXTRA_LS.items():
        out.append(('street', ls))
    for _, s in A.local_streets(REGION):
        out.append(('local', s))
    return out

def _key(p):
    return (round(p[0], 2), round(p[1], 2))

def build():
    path = os.path.join(CACHE, f'route_{_src_hash()}.pkl')
    if os.path.exists(path):
        return pickle.load(open(path, 'rb'))
    src = _lines()
    ext = [(c, _extend(ls, EXT) if c in ('street', 'local', 'avenue', 's') and not ls.is_ring else ls) for c, ls in src]
    noded = unary_union([ls for _, ls in ext])
    segs = [g for g in getattr(noded, 'geoms', [noded]) if g.geom_type == 'LineString' and g.length > 0.05]
    # the class of a noded piece: the best class among the source lines it lies on
    tree = STRtree([ls for _, ls in ext])
    rank = {'h': 0, 'a': 1, 'avenue': 2, 's': 3, 'street': 4, 'local': 5}
    G = {}          # node -> list of (node, weight, length, coords, cls)
    EDGES = []
    for g in segs:
        mid = g.interpolate(0.5, normalized=True)
        best = None
        for i in tree.query(mid.buffer(0.05)):
            c, ls = ext[i]
            if ls.distance(mid) < 0.05 and (best is None or rank[c] < rank[best]):
                best = c
        cls = best or 'local'
        coords = list(g.coords)
        a, b = _key(coords[0]), _key(coords[-1])
        if a == b:
            continue
        L = g.length
        w = L * FACTOR[cls]
        G.setdefault(a, []).append((b, w, L, coords, cls))
        G.setdefault(b, []).append((a, w, L, coords[::-1], cls))
        EDGES.append((a, b, L, coords, cls))
    data = {'G': G, 'E': EDGES}
    pickle.dump(data, open(path, 'wb'))
    return data

_DATA = None
def data():
    global _DATA
    if _DATA is None:
        _DATA = build()
        _DATA['tree'] = STRtree([LineString(e[3]) for e in _DATA['E']])
        _DATA['lines'] = [LineString(e[3]) for e in _DATA['E']]
    return _DATA

# ---------------------------------------------------------------- snapping and shortest paths
def snap(ll, classes=None, on=None):
    """the nearest point of the network (or of the line `on`, a LineString in base coords) to a lat/lng:
    returns (edge index, distance along the edge, base point)"""
    d = data()
    p = Point(*R.P(*ll))
    if on is not None:
        q = on.interpolate(on.project(p))
        p = q
    best = None
    for i in d['tree'].query(p.buffer(12)):
        e = d['E'][i]
        if classes and e[4] not in classes:
            continue
        ln = d['lines'][i]
        dist = ln.distance(p)
        if best is None or dist < best[0]:
            best = (dist, i)
    if best is None:
        raise ValueError(f'nothing to snap near {ll}')
    i = best[1]
    ln = d['lines'][i]
    t = ln.project(p)
    q = ln.interpolate(t)
    return i, t, (q.x, q.y)

def _dijkstra(starts, goals, avoid=None, penalty=8.0):
    """starts/goals: dict node -> (cost, coords) of the partial edge from/to the snapped point"""
    d = data()
    G = d['G']
    dist = {}
    prev = {}
    pq = []
    for n, (c, coords) in starts.items():
        dist[n] = c
        prev[n] = None
        heapq.heappush(pq, (c, n))
    best = (math.inf, None)
    seen = set()
    while pq:
        c, n = heapq.heappop(pq)
        if n in seen:
            continue
        seen.add(n)
        if c >= best[0]:
            break
        if n in goals:
            tot = c + goals[n][0]
            if tot < best[0]:
                best = (tot, n)
        for m, w, L, coords, cls in G.get(n, ()):
            if avoid is not None:
                mx, my = coords[len(coords) // 2]
                if avoid.contains(Point(mx, my)):
                    w *= penalty
            nc = c + w
            if nc < dist.get(m, math.inf):
                dist[m] = nc
                prev[m] = (n, coords)
                heapq.heappush(pq, (nc, m))
    if best[1] is None:
        raise ValueError('no path')
    # rebuild
    n = best[1]
    chain = [goals[n][1]]
    while prev[n] is not None:
        p_, coords = prev[n]
        chain.append(coords)
        n = p_
    chain.append(starts[n][1])
    chain.reverse()
    pts = []
    for part in chain:
        for q in part:
            if not pts or math.hypot(q[0] - pts[-1][0], q[1] - pts[-1][1]) > 1e-6:
                pts.append(q)
    return pts

def _ends(i, t, forward_only=None):
    """the two nodes of edge i with the partial geometry from the snapped point (or to it)"""
    d = data()
    a, b, L, coords, cls = d['E'][i]
    ln = d['lines'][i]
    w = FACTOR[cls]
    to_a = substring(ln, t, 0)       # from the point back to a
    to_b = substring(ln, t, L)       # from the point on to b
    ca = list(to_a.coords) if to_a.geom_type == 'LineString' else [tuple(to_a.coords)[0]]
    cb = list(to_b.coords) if to_b.geom_type == 'LineString' else [tuple(to_b.coords)[0]]
    out = {}
    if forward_only in (None, 'a'):
        out[a] = (t * w, ca)
    if forward_only in (None, 'b'):
        out[b] = ((L - t) * w, cb)
    return out

def route(a_ll, b_ll, avoid=None, a_on=None, b_on=None, heading=None, classes_a=None, classes_b=None):
    """streets from a to b (lat/lng in and out). a_on/b_on: the street the point must snap to (LineString, base).
    heading: the vehicle's rumo at a, so the route starts ahead of it (no U-turn on the spot)."""
    ia, ta, pa = snap(a_ll, classes_a, a_on)
    ib, tb, pb = snap(b_ll, classes_b, b_on)
    d = data()
    fa = None
    if heading is not None:
        ln = d['lines'][ia]
        q0 = ln.interpolate(max(0, ta - 0.3)); q1 = ln.interpolate(min(ln.length, ta + 0.3))
        hd = math.degrees(math.atan2(q1.x - q0.x, -(q1.y - q0.y))) % 360       # rumo toward b
        diff = abs((hd - heading + 180) % 360 - 180)
        fa = 'b' if diff < 90 else 'a'
    starts = _ends(ia, ta, fa)
    goals = {n: (c, coords[::-1]) for n, (c, coords) in _ends(ib, tb).items()}
    if ia == ib:
        ln = d['lines'][ia]
        if fa is None or (fa == 'b') == (tb >= ta):
            seg = substring(ln, ta, tb)
            pts = list(seg.coords) if seg.geom_type == 'LineString' else [pa, pb]
            return [R.LL(*p) for p in pts]
    pts = _dijkstra(starts, goals, avoid)
    return [R.LL(*p) for p in pts]

def chain(points, **kw):
    out = []
    for a, b in zip(points, points[1:]):
        seg = route(a, b, **kw)
        out += seg if not out else seg[1:]
    return out
