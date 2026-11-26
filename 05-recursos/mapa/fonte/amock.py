"""App do motorista · o mock (o contrato de dado do app), lido do mock da web e completado com o que só o app mostra.

Regra: o que a web já diz vale como está (viagens.json, aovivo.json, alertas.json, registros.json, parametros.json, rotas.json,
programacao.json, base.json). O que só o app mostra fica aqui, sem brigar com a web: as horas das paradas 1 a 5 (a web dobra, C-11),
os pedidos de cada entrega, o que acontece depois das 11:20 e os casos dos estados.
Unidades no nome do campo quando não é óbvio (_km, _min, _m). Horas em HH:MM no dia 17/09/2026.
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
MOCK = os.path.join(HERE, '..', '..', 'entrega', 'mobs2-logistica-web-prototipo', '04-dados', 'mock')

def _j(n):
    return json.load(open(os.path.join(MOCK, n + '.json'), encoding='utf-8'))

BASE = _j('base'); VIAG = _j('viagens'); AOVIVO = _j('aovivo'); ALERT = _j('alertas'); REG = _j('registros')
PARAM = _j('parametros'); ROTAS = _j('rotas'); PROG = _j('programacao'); AREAS = _j('areas'); DOCS = _j('documentos')

V14 = [v for v in VIAG['viagens'] if v['id'] == '2026-09-17/R-014'][0]
R14 = [r for r in ROTAS['rotas'] if r['codigo'] == 'R-014'][0]
AV14 = [a for a in AOVIVO['ativos'] if a['ativo'] == 'V-014'][0]
OC2216 = [a for a in ALERT['alertas'] if a['id'] == 'OC-2216'][0]
A01 = [a for a in AREAS['areas'] if a['codigo'] == 'A-01'][0]
PESSOA = {p['matricula']: p for p in BASE['pessoas']}
ATIVO = {a['codigo']: a for a in BASE['ativos']}
MOTIVOS = PARAM['motivos']['itens']

def pessoa(m):
    return f'{m} - {PESSOA[m]["nome"]}'

def ativo(c, br=False):
    a = ATIVO[c]
    if br:
        return (f'{c} - {a["placa"]} -', f'{a["modelo"]} - {a["ano"]}')
    return f'{c} - {a["placa"]} - {a["modelo"]} - {a["ano"]}'

def km(x, d=1):
    s = f'{x:,.{d}f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
    return s

def hod(x):
    return f'{x:,}'.replace(',', '.')

# ---------------------------------------------------------------- who and what
EMPRESA = BASE['empresa']                 # Log Minas Transportes · LOGMINAS-01
MOT = '20418'; AUX = '30112'; VEIC = 'V-014'; ROTA = 'R-014'
ROTA_NOME = R14['nome']                   # BH Sul · carteira A
UO = 'CD Barreiro'; UO_PT = (-19.9762, -44.0231)
LOGIN = {'usuario': 'anderson.ribeiro', 'logado_em': AV14['logado_desde'], 'telefone_final': '4408', 'telefone': '(31) 9••••-4408',
         '_notas': 'usuário e telefone vêm do wireframe do PM (a base da web não tem login nem telefone do 20418); a hora do login é a do Ao vivo (logado desde 06:31)'}
PUBLICADA = {'por': 'Thacyo Lima', 'em': '16/09', 'hora': '18:36'}     # programacao.json 17/09 publicacao
PREV = {'saida': R14['inicio'], 'chegada': R14['fim'], 'km': R14['km_previsto'], 'km_origem': R14['km_origem'], 'pausa': R14['plano']['pausa']}
assert V14['previsto']['km'] == 142.0 and V14['realizado']['saida_uo'] == '06:42'

# ---------------------------------------------------------------- the stops of 17/09, with what only the app shows
# pedidos: as entregas por parada da carteira (2, 2, 2, 3, 2, 1, 1, 2, 2, 1); os dois pedidos que a web mostra ficam (PED-88207 na 3, PED-88214 na 4)
PEDIDOS = {1: ['PED-88201', 'PED-88202'], 2: ['PED-88203', 'PED-88204'], 3: ['PED-88206', 'PED-88207'], 4: ['PED-88214', 'PED-88215', 'PED-88216'],
           5: ['PED-88218', 'PED-88219'], 6: ['PED-88221'], 7: ['PED-88223'], 8: ['PED-88225', 'PED-88226'], 9: ['PED-88228', 'PED-88229'], 10: ['PED-88231']}
# chegada, registro, saída (as horas da web ficam: 6, 7 e 8 às 09:31, 10:02 e 10:33; canhotos 08:31 e 08:52; não-entrega 08:09)
HORAS = {1: ('07:05', '07:14', '07:18'), 2: ('07:46', '07:53', '07:56'), 3: ('08:03', '08:09', '08:11'), 4: ('08:24', '08:31', '08:35'),
         5: ('08:44', '08:52', '08:53'), 6: ('09:31', '09:36', '09:39'), 7: ('10:02', '10:07', '10:09'), 8: ('10:33', '10:39', '10:41'),
         9: ('11:31', '11:38', '11:40'), 10: ('12:02', '12:06', '12:09')}
STOPS = []
for p in V14['paradas']:
    n = p['numero']
    loc = [l for l in R14['locais'] if l['seq'] == n][0]
    STOPS.append({'n': n, 'nome': p['local'], 'endereco': loc['endereco'], 'bairro': loc['bairro'], 'ponto': tuple(p['ponto']),
                  'janela': tuple(p['janela']), 'previsto': p['previsto'], 'entregas': len(p['entregas']), 'pedidos': PEDIDOS[n],
                  'status_web': p['status'], 'chegada': HORAS[n][0], 'registro': HORAS[n][1], 'saida': HORAS[n][2]})
    assert len(PEDIDOS[n]) == len(p['entregas']), n
S = {s['n']: s for s in STOPS}
assert sum(s['entregas'] for s in STOPS) == 18
assert S[6]['chegada'] == V14['paradas'][5]['realizado'] == '09:31' and S[7]['chegada'] == '10:02' and S[8]['chegada'] == '10:33'

NAO_ENTREGA = {'parada': 3, 'pedido': 'PED-88207', 'motivo': 'Cliente ausente', 'motivo_id': 'cliente-ausente', 'hora': '08:09',
               'fotos': ['Situação', 'Fachada']}
assert V14['paradas'][2]['entregas'][1]['pedido'] == 'PED-88207' and V14['paradas'][2]['entregas'][1]['registro'] == '08:09'

# ---------------------------------------------------------------- the day, in events (the timeline of the Resumo and of the web)
INICIO_ENTREGAS = '07:05'
PAUSA = {'tipo': 'Refeição', 'inicio': '10:42', 'fim': '11:20', 'min': 38, 'prevista': ('10:45', '11:15'), 'prevista_min': 30}
assert V14['realizado']['pausa'] == ['10:42', '11:20']
AREA = {'codigo': 'A-01', 'nome': A01['nome'], 'entrada': '10:16', 'alerta': '10:21', 'saida': '10:22', 'dentro_min': 6,
        'tolerancia_min': A01['lotes'][0]['tolerancia_s'] // 60, 'lote': A01['lotes'][0]['nome'], 'dias': 'seg a sex',
        'das': A01['lotes'][0]['das'], 'ate': A01['lotes'][0]['ate'], 'oc': 'OC-2216'}
assert OC2216['inicio'].endswith('10:16') and OC2216['alerta_em'].endswith('10:21') and OC2216['fim'].endswith('10:22')
KM = {'as_11_20': V14['realizado']['km'], 'ocioso_ida': V14['realizado']['km_ocioso_ida'],
      'ate_9': 1.2, 'de_9_a_10': 1.8, 'ocioso_volta': 10.4}
KM['total'] = round(KM['as_11_20'] + KM['ate_9'] + KM['de_9_a_10'] + KM['ocioso_volta'], 1)        # 141,8
KM['ocioso_total'] = round(KM['ocioso_ida'] + KM['ocioso_volta'], 1)                               # 19,6
HOD = {'ultimo': 184075, 'ultimo_em': ('16/09', '12:27'), 'saida': 184075, 'as_11_20': AV14['hodometro']}
HOD['chegada'] = round(HOD['saida'] + KM['total'])                                                  # 184.217
assert abs((HOD['as_11_20'] - HOD['saida']) - KM['as_11_20']) < 1
CHEGADA_UO = '12:43'; CARGA_CONFERIDA = '12:48'; ENCERRADA = '12:50'
REDE = {'cai': '12:05', 'volta': '12:20'}
EVENTOS = [
    ('06:42', 'Saída da UO', 'cerca da portaria do CD Barreiro'),
    ('07:05', 'Início das entregas', 'chegada na 1ª parada · Supermercado Boa Vista'),
    ('08:09', 'Não-entrega na parada 3', 'PED-88207 · cliente ausente'),
    ('10:42', 'Pausa · refeição', '38 min, até 11:20'),
    ('12:09', 'Fim das entregas', 'última parada · Conveniência Barro Preto'),
    ('12:43', 'Chegada na UO', 'cerca da portaria do CD Barreiro'),
    ('12:50', 'Rota encerrada', '17 de 18 entregas · 141,8 km'),
]
ATRASO_9 = AV14['pontualidade']['atraso_min']            # 6 min
ETA_9 = V14['paradas'][8]['estimativa']                   # 11:31
assert ETA_9 == S[9]['chegada']

# ---------------------------------------------------------------- choices before the route
VEICULOS = [   # só VUC 3/4 do CD Barreiro, o modelo da rota (C-86)
    {'c': 'V-014', 'sub': 'Previsto na escala · último uso em 16/09', 'ok': True},
    {'c': 'V-017', 'sub': 'Livre no pátio', 'ok': True},
    {'c': 'V-019', 'sub': 'Livre no pátio', 'ok': True},
]
AUXILIARES = [
    {'m': '30112', 'sub': 'Na escala desta rota', 'ok': True},
    {'m': '30125', 'sub': 'Livre hoje', 'ok': True},
    {'m': '30137', 'sub': 'Na R-031, das 12:00 às 18:40', 'ok': False},
    {'m': '30148', 'sub': 'Na R-008, em viagem', 'ok': False},
    {'m': '30163', 'sub': 'Na R-022, em viagem', 'ok': False},
]
CHECKLIST = [
    ('Carga conferida', '18 entregas em 10 paradas'),
    ('Lacre fotografado', 'a foto fica na viagem'),
    ('Documentos do veículo', 'CRLV e cartão de abastecimento'),
]
PAUSAS = [('Refeição', 'Prevista das 10:45 às 11:15', 'utensils'), ('Descanso', 'Até 15 min', 'coffee'), ('Abastecimento', 'Parada no posto', 'fuel')]
MOTIVOS_NE = [m for m in MOTIVOS if m['grupo'] == 'nao_entrega' and m['quem_escolhe'] == 'motorista' and m['status'] == 'ativo']
MOTIVOS_NE.sort(key=lambda m: -m['usos_30_dias'])
MOTIVOS_RET = [m for m in MOTIVOS if m['grupo'] == 'retorno_uo']
MOTIVOS_RET.sort(key=lambda m: -m['usos_30_dias'])
MOTIVOS_OC = [m for m in MOTIVOS if m['grupo'] == 'ocorrencia']
TROCA_MOTIVOS = ['Pane mecânica', 'Acidente', 'Determinação do gestor', 'Outro']      # do wireframe do PM (tela 29)
assert len(MOTIVOS_NE) == 11 and len(MOTIVOS_RET) == 5 and len(MOTIVOS_OC) == 1

# ---------------------------------------------------------------- the queue (a rede cai entre 12:05 e 12:20)
FILA = [
    # 19/10: a linha de baixo (det) em linha própria: ao lado da etiqueta, o texto quebrava no meio do nome ("Barro / Preto")
    {'t': 'Entregas da parada 9', 'h': '11:38', 'sub': '2 entregas', 'det': 'PED-88228 e PED-88229', 'st': 'enviado'},
    {'t': 'Chegada na parada 10', 'h': '12:02', 'sub': 'pela cerca', 'det': 'Conveniência Barro Preto', 'st': 'enviado'},
    {'t': 'Entrega da parada 10', 'h': '12:06', 'sub': 'PED-88231', 'det': 'Canhoto e assinatura', 'st': 'aparelho'},
    {'t': 'Saída da parada 10', 'h': '12:09', 'sub': 'fim das entregas', 'st': 'aparelho'},
]

def dump(path):
    data = {
        '_sobre': 'O dia de 17/09/2026 do 20418 - Anderson Ribeiro na R-014, visto pelo app do motorista. Lê o mock da web e completa só o que o app mostra (C-11, C-84 a C-99).',
        'motorista': MOT, 'auxiliar': AUX, 'veiculo': VEIC, 'rota': ROTA, 'login': LOGIN, 'publicada': PUBLICADA, 'previsto': PREV,
        'paradas': STOPS, 'nao_entrega': NAO_ENTREGA, 'inicio_entregas': INICIO_ENTREGAS, 'pausa': PAUSA, 'area': AREA, 'km': KM, 'hodometro': HOD,
        'chegada_uo': CHEGADA_UO, 'carga_conferida': CARGA_CONFERIDA, 'encerrada': ENCERRADA, 'rede': REDE, 'eventos': EVENTOS,
        'veiculos': VEICULOS, 'auxiliares': AUXILIARES, 'checklist': CHECKLIST, 'pausas': PAUSAS, 'troca_motivos': TROCA_MOTIVOS, 'fila': FILA,
    }
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    print('total km', KM['total'], 'hod chegada', HOD['chegada'], 'ocioso', KM['ocioso_total'])
    print([m['nome'] for m in MOTIVOS_NE])
    print([m['nome'] for m in MOTIVOS_RET], [m['nome'] for m in MOTIVOS_OC])
