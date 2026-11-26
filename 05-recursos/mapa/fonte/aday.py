"""O dia da R-014 em geometria: o pino e o acesso de cada parada, o previsto e o realizado pelas ruas do mapa do app,
onde o V-014 está em cada hora, e o que a navegação diz dali (a próxima manobra, a distância, a rua).

As horas são as do mock (amock.HORAS, a web nas paradas 6, 7 e 8, a saída 06:42, a A-01 às 10:16 e 10:22, a pausa de
10:42 às 11:20, o V-014 na Av. Brasil às 11:20). Entre duas horas o veículo anda por distância, em velocidade constante.
"""
import math
import amock as K
import amap as A
import bh as R
import aroute as RT
from shapely.geometry import Polygon, Point, LineString

NOH = {'street', 'avenue', 'a', 's', 'local'}
PIN = {s['n']: s['ponto'] for s in K.STOPS}

def _snap_ll(ll):
    i, t, q = RT.snap(ll, NOH)
    return R.LL(*q)

ACC = {n: _snap_ll(PIN[n]) for n in PIN}               # where the vehicle stops: the street in front of the address
UO_ACC = tuple(K.UO_PT)                                 # in front of the gate, on Av. Sinfrônio Brochado
A01_POLY = Polygon([R.P(*p) for p in K.A01['forma']['pontos']])
TURN = (-19.9297, -43.93186)                            # Av. Brasil x Av. Afonso Pena
V14_POS = (-19.92738, -43.92776)                        # 11:20, aovivo.json
ENTRADA, SAIDA, VEIC = (tuple(K.OC2216['mapa'][k]) for k in ('entrada', 'saida', 'veiculo'))
DESVIO = (-19.9530, -43.9370)                           # 08:55 a 09:03: mais de 1,5 km do previsto, entre a 5 e a 6

def _m(t):
    h, m = t.split(':')
    return int(h) * 60 + int(m)

def _hm(x):
    x = int(round(x))
    return f'{x // 60:02d}:{x % 60:02d}'

def _r(a, b, avoid=None, heading=None):
    return RT.route(a, b, avoid=avoid, classes_a=NOH, classes_b=NOH, heading=heading)

def _join(*parts):
    out = []
    for p in parts:
        out += p if not out else p[1:]
    return out

def _pt(n):
    return UO_ACC if n == 'u' else ACC[n]

SEQ = ['u'] + list(range(1, 11)) + ['u']
LEGS_PREV = {(a, b): _r(_pt(a), _pt(b), avoid=A01_POLY) for a, b in zip(SEQ, SEQ[1:])}
PREV = _join(*[LEGS_PREV[k] for k in zip(SEQ, SEQ[1:])])

LEGS_REAL = {}
for a, b in zip(SEQ, SEQ[1:]):
    if (a, b) == (5, 6):
        LEGS_REAL[(a, b)] = _join(_r(_pt(5), DESVIO), _r(DESVIO, _pt(6)))
    elif (a, b) == (7, 8):
        LEGS_REAL[(a, b)] = _join(_r(_pt(7), ENTRADA), _r(ENTRADA, SAIDA), _r(SAIDA, _pt(8), avoid=A01_POLY))
    elif (a, b) == (8, 9):
        LEGS_REAL[(a, b)] = _join(_r(_pt(8), V14_POS), _r(V14_POS, TURN), _r(TURN, _pt(9)))
    else:
        LEGS_REAL[(a, b)] = LEGS_PREV[(a, b)]
OCI_IDA = LEGS_REAL[('u', 1)]
OCI_VOLTA = LEGS_REAL[(10, 'u')]

# ---------------------------------------------------------------- distance along a line
def _xy(pts):
    return [R.P(*p) for p in pts]

def _cum(xy):
    L = [0.0]
    for (x0, y0), (x1, y1) in zip(xy, xy[1:]):
        L.append(L[-1] + math.hypot(x1 - x0, y1 - y0))
    return L

def at_dist(pts, d):
    """position (lat/lng), rumo, the line done up to there and the rest, at distance d (base units) along pts"""
    xy = _xy(pts)
    L = _cum(xy)
    d = max(0.0, min(d, L[-1]))
    for i in range(len(L) - 1):
        if L[i] <= d <= L[i + 1] and L[i + 1] > L[i]:
            f = (d - L[i]) / (L[i + 1] - L[i])
            (x0, y0), (x1, y1) = xy[i], xy[i + 1]
            x, y = x0 + (x1 - x0) * f, y0 + (y1 - y0) * f
            hd = math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360
            p = R.LL(x, y)
            return p, hd, list(pts[:i + 1]) + [p], [p] + list(pts[i + 1:])
    (x0, y0), (x1, y1) = xy[-2], xy[-1]
    return pts[-1], math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360, list(pts), [pts[-1]]

def dist_of(pts, ll):
    """distance (base units) along pts of the point of pts nearest to ll"""
    ls = LineString(_xy(pts))
    return ls.project(Point(*R.P(*ll)))

def km(pts):
    return _cum(_xy(pts))[-1] / A.PX

# ---------------------------------------------------------------- the realized day as one line with times
REAL_DAY = _join(*[LEGS_REAL[k] for k in zip(SEQ, SEQ[1:])])
_ANCH = []          # (minute, distance along REAL_DAY)
_off = 0.0
for a, b in zip(SEQ, SEQ[1:]):
    leg = LEGS_REAL[(a, b)]
    Lleg = _cum(_xy(leg))[-1]
    t0 = _m('06:42') if a == 'u' else _m(K.S[a]['saida'])
    t1 = _m('12:43') if b == 'u' else _m(K.S[b]['chegada'])
    if a != 'u':
        _ANCH.append((_m(K.S[a]['chegada']), _off))
        _ANCH.append((t0, _off))
    else:
        # the yard to the fence: the vehicle leaves the gate at 06:41 and crosses the 130 m fence of the UO at 06:42
        _ANCH.append((t0 - 1, _off))
        _ANCH.append((t0, _off + 0.130 * A.PX))
    if (a, b) == (7, 8):
        _ANCH.append((_m('10:16'), _off + dist_of(leg, ENTRADA)))
        _ANCH.append((_m('10:22'), _off + dist_of(leg, SAIDA)))
    if (a, b) == (5, 6):
        _ANCH.append((_m('08:59'), _off + dist_of(leg, DESVIO)))
    if (a, b) == (8, 9):
        stop_d = 100 / 1000 * A.PX
        _ANCH.append((_m('10:42'), _off + stop_d))
        _ANCH.append((_m('11:19'), _off + stop_d))
        _ANCH.append((_m('11:20'), _off + dist_of(leg, V14_POS)))
    _off += Lleg
    _ANCH.append((t1, _off))
_ANCH.sort()

def _d_at(t):
    m = _m(t) if isinstance(t, str) else t
    if m <= _ANCH[0][0]:
        return _ANCH[0][1]
    for (ta, da), (tb, db) in zip(_ANCH, _ANCH[1:]):
        if ta <= m <= tb:
            return da if tb == ta else da + (db - da) * (m - ta) / (tb - ta)
    return _ANCH[-1][1]

def pos_at(t):
    """(lat/lng, rumo, realizado até ali) às t"""
    p, hd, done, rest = at_dist(REAL_DAY, _d_at(t))
    return p, hd, done

def real_until(t):
    return pos_at(t)[2]

def leg_of(t):
    """the leg the vehicle is on at t (a, b), or ('parada', n)"""
    m = _m(t)
    for a, b in zip(SEQ, SEQ[1:]):
        t0 = _m('06:42') if a == 'u' else _m(K.S[a]['saida'])
        t1 = _m('12:43') if b == 'u' else _m(K.S[b]['chegada'])
        if t0 <= m < t1:
            return (a, b)
        if b != 'u' and t1 <= m < _m(K.S[b]['saida']):
            return ('parada', b)
    return None

def ahead(t, to=None, avoid=A01_POLY):
    """the navigation from the vehicle at t to the next stop (or `to`): routed from where it is, ahead of its rumo"""
    p, hd, _ = pos_at(t)
    lg = leg_of(t)
    tgt = to if to is not None else _pt(lg[1])
    return _r(p, tgt, avoid=avoid, heading=hd)

# ---------------------------------------------------------------- names of the streets (for the maneuver and the labels)
def _named_lines():
    out = []
    for k, nm in A.AV_NAMES.items():
        out.append((nm, A._avenue_ls(k)))
    for k, nm in A.STREET_NAMES.items():
        try:
            out.append((nm, A._street_ls(k)))
        except ValueError:
            pass
    for k, nm in A.NAMED_ROADS.items():
        if k in A.ROAD_LS:
            out.append((nm, A.ROAD_LS[k][0]))
    for k, (ls, lvl, nm) in A.EXTRA_LS.items():
        out.append((nm, ls))
    out.append(('Av. do Contorno', A.CONT_LINE))
    return out
NAMED = _named_lines()

def name_at(ll, hd=None, tol_m=6):
    p = Point(*R.P(*ll))
    best = None
    for nm, ls in NAMED:
        dd = ls.distance(p) / A.PX * 1000
        if dd > tol_m:
            continue
        if hd is not None:
            t = ls.project(p)
            q0 = ls.interpolate(max(0, t - 0.5)); q1 = ls.interpolate(min(ls.length, t + 0.5))
            lhd = math.degrees(math.atan2(q1.x - q0.x, -(q1.y - q0.y))) % 360
            diff = abs((lhd - hd + 180) % 360 - 180)
            diff = min(diff, 180 - diff)
            if diff > 22:
                continue
        if best is None or dd < best[0]:
            best = (dd, nm)
    return best[1] if best else None

def _turn_kind(delta):
    a = abs(delta)
    if a < 22:
        return 'frente'
    side = 'direita' if delta > 0 else 'esquerda'
    if a < 60:
        return 'leve-' + side
    if a < 150:
        return side
    return 'retorno'

def maneuvers(path, min_seg_m=12):
    """the turns along a path: [(distance from the start in m, kind, street after, point)]"""
    xy = _xy(path)
    L = _cum(xy)
    segs = []
    for i in range(len(xy) - 1):
        (x0, y0), (x1, y1) = xy[i], xy[i + 1]
        seg_m = (L[i + 1] - L[i]) / A.PX * 1000
        if seg_m < 0.5:
            continue
        hd = math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360
        segs.append((L[i], L[i + 1], hd, i))
    out = []
    k = 0
    while k < len(segs) - 1:
        a = segs[k]; b = segs[k + 1]
        delta = (b[2] - a[2] + 180) % 360 - 180
        # look past tiny pieces: the turn is between the last long piece and the next long piece
        if abs(delta) >= 22:
            j = k + 1
            while j < len(segs) - 1 and (segs[j][1] - segs[j][0]) / A.PX * 1000 < min_seg_m:
                j += 1
            delta = (segs[j][2] - a[2] + 180) % 360 - 180
            if abs(delta) >= 22:
                d_m = a[1] / A.PX * 1000
                after = at_dist(path, segs[j][0] + min(segs[j][1] - segs[j][0], 0.03 * A.PX))[0]
                nm = name_at(after, segs[j][2])
                out.append((d_m, _turn_kind(delta), nm, R.LL(*xy[a[3] + 1])))
            k = j
            continue
        k += 1
    return out

def side_of(path, pin):
    """which side of the last piece of the path the pin is on"""
    xy = _xy(path)
    (x0, y0), (x1, y1) = xy[-2], xy[-1]
    px, py = R.P(*pin)
    cr = (x1 - x0) * (py - y0) - (y1 - y0) * (px - x0)
    return 'direita' if cr > 0 else 'esquerda'

def fmt_dist(m):
    if m < 1000:
        return f'{int(round(m / 10.0) * 10)} m'
    return f'{m / 1000:.1f} km'.replace('.', ',')

# ---------------------------------------------------------------- the numbers the driver reads (km na tela)
# the official ones come from the web (ocioso da ida 9,2 km, da volta 10,4 km); inside the city the map's own distance
GEOM = {k: km(v) for k, v in LEGS_REAL.items()}
FENCE_KM = 0.130    # the fence of the UO, 130 m past the gate: the saída registers there at 06:42
DISP = {k: 1.0 for k in LEGS_REAL}
DISP[('u', 1)] = 9.2 / (GEOM[('u', 1)] - FENCE_KM)     # 19/10: counted from the fence, so the driver reads 9,2 when the saída registers (C-111)
DISP[(10, 'u')] = 10.4 / GEOM[(10, 'u')]

def disp_km(leg, geom_km):
    """the km the driver reads for geom_km of drawn line still ahead on leg (C-111): the ida and the volta are scaled to close
    on the mock; in the yard, before the fence, the meters to the fence are real"""
    if leg == ('u', 1):
        L = GEOM[leg] - FENCE_KM
        if geom_km > L:
            return 9.2 + (geom_km - L)
    return geom_km * DISP.get(leg, 1.0)

def disp_m(leg, rest, d_m):
    """the meters the driver reads to a point d_m drawn meters ahead on the line `rest` of leg (the maneuver, on the same scale as the km)"""
    r = km(rest)
    return (disp_km(leg, r) - disp_km(leg, max(0.0, r - d_m / 1000))) * 1000

def fmt_km(x):
    if x < 1:
        return f'{int(round(x * 100)) * 10} m'
    return f'{x:.1f} km'.replace('.', ',')

def mins(t0, t1):
    return _m(t1) - _m(t0)

def rest_of(t):
    """at t: (position, rumo, leg, the realized line still ahead on this leg, the realized line done today)"""
    p, hd, done = pos_at(t)
    lg = leg_of(t)
    if lg is None or lg[0] == 'parada':
        return p, hd, lg, [p], done
    leg = LEGS_REAL[lg]
    rest = at_dist(leg, dist_of(leg, p))[3]
    return p, hd, lg, rest, done

def name_changes(path, step_m=20):
    """where the street name changes going straight: [(distance in m, new name)]"""
    L = _cum(_xy(path))[-1]
    n = max(2, int(L / A.PX * 1000 / step_m))
    out = []
    prev = None
    for k in range(n + 1):
        d = L * k / n
        p, hd, _, _ = at_dist(path, d)
        nm = name_at(p, hd)
        if nm and nm != prev:
            if prev is not None:
                out.append((d / A.PX * 1000, nm))
            prev = nm
    return out

def point_before(path, ll, meters):
    """the point `meters` before ll along path (and the rumo there)"""
    d = dist_of(path, ll) - meters / 1000 * A.PX
    p, hd, done, rest = at_dist(path, d)
    return p, hd

def done_to(lg, pos):
    """the realized line of the day from the yard to pos, pos on leg lg (a leg-local projection: the day crosses itself)"""
    out = []
    for k in zip(SEQ, SEQ[1:]):
        if k == lg:
            leg = LEGS_REAL[k]
            part = at_dist(leg, dist_of(leg, pos))[2]
            return out + (part if not out else part[1:])
        out += LEGS_REAL[k] if not out else LEGS_REAL[k][1:]
    return out

def heading_ahead(path, meters=60):
    """the rumo from the start of path to the point `meters` ahead (looks past the little jogs at the curb)"""
    p, hd, _, _ = at_dist(path, meters / 1000 * A.PX)
    (x0, y0), (x1, y1) = R.P(*path[0]), R.P(*p)
    return math.degrees(math.atan2(x1 - x0, -(y1 - y0))) % 360

def leaving(n):
    """at stop n, about to leave: (position, rumo toward the next leg, the next leg, the day done so far)"""
    nxt = n + 1 if n < 10 else 'u'
    leg = LEGS_REAL[(n, nxt)]
    return leg[0], heading_ahead(leg), (n, nxt), leg, done_to((n, nxt), leg[0])
