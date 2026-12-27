"""Gera ../dados.js a partir de fontes/*.json.  Uso: python ferramentas/gerar_dados.py"""
import json, re
from pathlib import Path
AQUI = Path(__file__).parent
L = lambda n: json.load(open(AQUI / 'fontes' / f'{n}.json', encoding='utf8'))
IT = L('itens'); usados = {}; faltou = set()

GENERICOS = {'-4': 'Qualquer peixe', '-5': 'Qualquer ovo', '-6': 'Qualquer leite', '-777': 'Sementes silvestres (qualquer)', '-1': 'Ouro'}
def ref(i, tipo='O'):
    i = str(i)
    m = re.match(r'\((\w+)\)(.+)', i)
    if m: tipo, i = m.groups()
    if i in GENERICOS: return i
    if tipo == 'R': tipo = 'O'
    if tipo == 'BO': tipo = 'BC'
    k = f'{tipo}:{i}'
    if k not in IT: k = f'O:{i}'
    if k not in IT: faltou.add(('item', k)); return i
    usados[k] = [IT[k]['pt'], IT[k]['en'], IT[k]['img']]
    return k

EST = {'Spring': 'Primavera', 'Summer': 'Verão', 'Fall': 'Outono', 'Winter': 'Inverno', 'Winter (submarine)': 'Inverno'}
HAB = {'Farming': 'Cultivo', 'Fishing': 'Pesca', 'Mining': 'Mineração', 'Combat': 'Combate', 'Foraging': 'Coleta'}
PES = {'Dwarf': 'Anão', 'Wizard': 'Mago'}
UNL = {
 'Evelyn (4-heart event).': 'Evento de 4 corações da Evelyn', 'Stardrop Saloon for 5,000g.': 'Saloon do Gus (5.000 ouros)',
 'Dwarf Shop in Volcano Dungeon for 1,000g.': 'Loja do Anão no Vulcão (1.000 ouros)', 'Island Trader for 30 Bone Fragments.': 'Mercador da Ilha (30 fragmentos de osso)',
 'Ginger Island Resort for 2,000g.': 'Resort da Ilha Gengibre (2.000 ouros)', 'Reach farmer level 2.': 'Cultivo nível 2',
 'Evelyn cutscene after completing the Greenhouse': 'Cena da Evelyn depois de restaurar a estufa', 'Krobus (1,000g)': 'Krobus (1.000 ouros)',
 'Flower Dance (1,000g)': 'Dança das Flores (1.000 ouros)', 'Final Farmhouse upgrade': 'Última melhoria da casa (porão)',
 'Letter after collecting all rarecrows': 'Carta após juntar todos os espantalhos raros', 'Gus (5-heart event)': 'Evento de 5 corações do Gus',
 'Special Order': 'Encomenda especial', "Mail the day after Caroline's 2-heart event.": 'Carta no dia seguinte ao evento de 2 corações da Caroline',
 'Professor Snail': 'Professor Caracol (Escritório de Campo da ilha)', 'Desert Trader for  Iridium Bar (10)': 'Mercador do Deserto (10 barras de irídio)',
 'Dwarf for 500g': 'Loja do Anão (500 ouros)', 'Krobus for 500g': 'Krobus (500 ouros)', 'Robin (6-heart event)': 'Evento de 6 corações da Robin',
 'Donating Ancient Seed artifact to Museum': 'Doar o artefato Semente Antiga ao museu', "Spirit's Eve (2,000g)": 'Véspera dos Espíritos (2.000 ouros)',
 'Linus (4-heart event)': 'Evento de 4 corações do Linus', '"The Pirate\'s Wife" quest': 'Missão da Birdie (A Esposa do Pirata)',
 'Volcano Dwarf for 10,000g': 'Loja do Anão no Vulcão (10.000 ouros)', 'Island Trader for  Cinder Shard (50)': 'Mercador da Ilha (50 estilhaços de cinza)',
 'Dwarf for 5000g': 'Loja do Anão (5.000 ouros)', "Willy's Shop for 10000g": 'Loja do Willy (10.000 ouros)'}
def desbloqueio(s):
    s = s.strip()
    if s in UNL: return UNL[s]
    if s.startswith('Starter Recipe'): return 'Receita inicial'
    m = re.fullmatch(r'(\w+) (\d+), Year (\d)', s)
    if m: return f'TV, Rainha do Molho: {m[2]} de {EST[m[1]]}, ano {m[3]}'
    m = re.fullmatch(r'Reach (\d+) hearts with (\w+)\.', s)
    if m: return f'{m[1]} corações com {PES.get(m[2], m[2])}'
    m = re.fullmatch(r'Reach level (\d+) in (\w+) skill\.', s)
    if m: return f'{HAB[m[2]]} nível {m[1]}'
    m = re.fullmatch(r"(Carpenter's Shop|Pierre's)\s*(?:for |\()([\d,]+)g\)?", s)
    if m: return f"{'Loja da Robin' if m[1][0]=='C' else 'Loja do Pierre'} ({int(m[2].replace(',','')):,} ouros)".replace(',', '.')
    m = re.search(r'for (\d+) Qi Gems', s)
    if m: return f'Sala de Nozes do Sr. Qi ({m[1]} gemas Qi)'
    m = re.fullmatch(r'Claim (\w+) Mastery.*', s)
    if m: return f'Maestria de {HAB[m[1]]} (Caverna da Maestria)'
    m = re.fullmatch(r'"(.+)" [Ss]pecial [Oo]rder', s)
    if m: return f'Encomenda especial: “{m[1]}”'
    faltou.add(('desbloqueio', s)); return s

LOC = [  # ordem importa: do mais específico para o mais geral
 (r'Tilling in Mines/Skull Cavern \(any floor\)', 'Usar enxada nas Minas ou Caverna da Caveira'), (r'Tilling in Mines \(floor (\S+)\)', r'Usar enxada nas Minas (andar \1)'),
 (r'Any Monster \(other than.*Haunted Skull\)', 'Maioria dos monstros'), (r'Several monsters drop \(1.5% for Blue Slime, 0.5% for others\)', 'Vários monstros (1,5% gosma azul, 0,5% outros)'),
 (r'Several monsters \(0.5% each\)', 'Vários monstros (0,5% cada)'), (r'Any monster after reaching the bottom of the mines', 'Qualquer monstro após chegar ao fundo das Minas'),
 (r'Monster drop \(Bug.*: 0.5%\)', 'Insetos das cavernas (0,5%)'), (r'Foraged on prehistoric floors of the Skull Cavern', 'No chão dos andares pré-históricos da Caverna da Caveira'),
 (r'Shadow Brute, Shadow Shaman, Spider drop', 'Bruto e Xamã das Sombras'), (r'Bats drop \(except Iridium Bat\)', 'Morcegos (menos o de irídio)'),
 (r'The Mines \(Floors (\S+)\)', r'Minas (andares \1)'), (r'The Mines, Floor (\d+)', r'Minas, andar \1'), (r'Floor (\d+) of The Mines', r'Minas, andar \1'),
 (r'The "Dangerous Mines"', 'Minas perigosas'), (r'The Mines', 'Minas'), (r'Feast of the Winter Star', 'Festa da Estrela do Inverno'),
 (r'Ghost drop', 'Fantasma'), (r'Frost Bat drop', 'Morcego de gelo'), (r'Dust Spri?i?te( drop)?', 'Duende de poeira'), (r'Blue Slimes?( drop)?', 'Gosma azul'),
 (r'Green Slimes', 'Gosmas verdes'), (r'Black Slime', 'Gosma preta'), (r'Slime Ball', 'Bola de gosma'), (r'Duggy( drop)?', 'Toupeira (Duggy)'), (r'Pepper Rex drop', 'Pepper Rex'),
 (r'Skeleton drop', 'Esqueleto'), (r'Haunted Skull( drop)?', 'Caveira assombrada'), (r'Stone Golem', 'Golem de pedra'), (r'Shadow Brute', 'Bruto das Sombras'),
 (r'Shadow Shaman', 'Xamã das Sombras'), (r'Mummy', 'Múmia'), (r'Serpent', 'Serpente'), (r'Bone Nodes', 'Nódulos de osso'), (r'Mystic Stone', 'Pedra mística'),
 (r'Emerald Node', 'Nódulo de esmeralda'), (r'Gem Node', 'Nódulo de gemas'), (r'Aquamarine Node', 'Nódulo de água-marinha'), (r'Ruby Node', 'Nódulo de rubi'),
 (r'Amethyst Node', 'Nódulo de ametista'), (r'Topaz Node', 'Nódulo de topázio'), (r'Jade Node', 'Nódulo de jade'), (r'Diamond Node', 'Nódulo de diamante'), (r'Iridium Node', 'Nódulo de irídio'),
 (r'Mussel Node', 'Pedra de mexilhão na ilha'), (r'Artifact Trove', 'Tesouro de artefatos'), (r'Fishing (Treasure )?Chest', 'Baú de pesca'), (r'Panning', 'Bateia'),
 (r'Garbage Cans?', 'Latas de lixo'), (r'Omni Geode', 'Omnigeodo'), (r'Frozen Geode', 'Geodo congelado'), (r'Magma Geode', 'Geodo de magma'), (r'Geode', 'Geodo'),
 (r'Secret Note #(\d+)', r'Recado secreto nº \1'), (r'Crab Pot: Saltwater', 'Covo no mar'), (r'Crab Pot: Freshwater', 'Covo em água doce'), (r'Foraging: The Beach', 'No chão da praia'),
 (r'Ginger Island North & West \(freshwater\)', 'Ilha Gengibre norte e oeste (água doce)'), (r'Ginger Island', 'Ilha Gengibre'), (r'Submarine at Night Market', 'Submarino do Mercado Noturno'),
 (r'East Pier on The Beach', 'Píer leste da praia'), (r'North of JojaMart on the wooden plank bridge', 'Ponte de tábuas ao norte do JojaMart'), (r'The Mountain Lake, near the log', 'Lago da montanha, perto do tronco'),
 (r'South end of Arrowhead Island in Cindersap Forest', 'Ponta sul da ilha na Floresta Cindersap'), (r'Cindersap Forest Waterfalls', 'Cachoeiras da Floresta Cindersap'), (r'Waterfalls', 'Cachoeiras'),
 (r'Mountain Lake', 'Lago da montanha'), (r'Forest Farm Pond', 'Fazenda da Floresta'), (r'Forest Farm', 'Fazenda da Floresta'), (r'Beach Farm', 'Fazenda da Praia'), (r'Wilderness Farm', 'Fazenda Selvagem'),
 (r'Forest Pond', 'Lagoa da floresta'), (r'Forest River', 'Rio da floresta'), (r'Town River', 'Rio da vila'), (r'Fishing Pole: Ocean', 'Vara, no mar'), (r'Fishing Pole: freshwater', 'Vara, em água doce'), (r'Fishing Pole', 'Vara de pesca'),
 (r'Ocean', 'Mar'), (r'River', 'Rio'), (r'Secret Woods', 'Bosque Secreto'), (r'The Desert', 'Deserto'), (r'The Sewers', 'Esgoto'), (r'Mutant Bug Lair', 'Toca dos insetos mutantes'), (r"Witch's Swamp", 'Pântano da Bruxa'),
 (r'Fish Pond \(Ghostfish\)', 'Viveiro (peixe-fantasma)'), (r'Fish Pond', 'Viveiro de peixes'), (r'Pirate Cove', 'Enseada Pirata'), (r'Volcano Caldera', 'Caldeira do vulcão'), (r'Statue of Endless Fortune', 'Estátua da Fortuna Infinita'),
 (r'Monster Drops: Rock Crab • Lava Crab', 'Caranguejo de pedra e de lava'), (r'Monster drops', 'Monstros'), (r'^Turtle$', 'Presente da tartaruga (pet)'), (r'^Cat$', 'Presente do gato (pet)'),
 (r'Town', 'Vila'), (r'Mountain', 'Montanha'), (r'Forest', 'Floresta'), (r'Bus Stop', 'Ponto de ônibus'), (r'Beach', 'Praia'), (r'Farm', 'Fazenda'), (r'Desert', 'Deserto'), (r'Railroad', 'Ferrovia'), (r'Backwoods', 'Mata de trás')]
def local(s):
    for a, b in LOC:
        n = re.sub(a, b, s)
        if n != s:
            return re.sub(r'(\d)\.(\d)', r'\1,\2', n)
    faltou.add(('local', s)); return s
def locais(v): return list(dict.fromkeys(map(local, v or [])))
def hora(t):
    if not t: return None
    if t == '6AM - 2AM': return 'Dia todo'
    def h(x):
        n, p = re.match(r'(\d+)(AM|PM)', x).groups(); n = int(n) % 12 + (12 if p == 'PM' else 0)
        return f'{n}h'
    return ' às '.join(h(x) for x in t.split(' - '))
CLIMA = {'Both': 'Qualquer clima', 'Rainy': 'Chuva', 'Sunny': 'Sol'}
MOV = {'mixed': 'misto', 'dart': 'veloz', 'smooth': 'suave', 'sinker': 'afunda', 'floater': 'flutua'}

peixes = []
for k, v in L('fish').items():
    d = v.get('difficulty') if v.get('difficulty') != 'None' else None; dif = None
    if d:
        n, *m = d.split(); dif = f'{n} ({MOV[m[0]]})' if m else n
    peixes.append({'i': ref(k), 'l': locais(v.get('locations')), 'e': list(dict.fromkeys(EST[x] for x in v.get('seasons') or [])),
                   'h': hora(v.get('time')), 'c': CLIMA.get(v.get('weather')), 'd': dif, 'n': v.get('minLevel') or 0, 'a': 1 if v.get('trapFish') else 0})
envio = [{'i': ref(k), 'e': [EST[x] for x in v.get('seasons') or []], 'p': int(bool(v['polyculture'])), 'm': int(bool(v['monoculture']))} for k, v in L('shipping').items()]
museu = {g: [{'i': ref(k), 'l': locais(v['locations'])} for k, v in d.items()] for g, d in L('museum').items()}
def receitas(n):
    return [{'i': ref(k, 'BC' if v.get('isBigCraftable') else 'O'), 'g': [[ref(x['itemID']), x['quantity']] for x in v['ingredients']], 'u': desbloqueio(v['unlockConditions'])} for k, v in L(n).items()]

SALA = {'Pantry': 'Despensa', 'Crafts Room': 'Sala de Artesanato', 'Fish Tank': 'Aquário', 'Boiler Room': 'Sala das Caldeiras', 'Vault': 'Cofre', 'Bulletin Board': 'Quadro de Avisos', 'Abandoned Joja Mart': 'JojaMart Abandonado (cinema)'}
PREMIO = {'Pantry': 'Estufa', 'Crafts Room': 'Ponte para a pedreira', 'Fish Tank': 'Bateia (remove a pedra brilhante)', 'Boiler Room': 'Carrinhos de mina', 'Vault': 'Ônibus para o deserto', 'Bulletin Board': '+2 corações com quem não é casável', 'Abandoned Joja Mart': 'Cinema'}
CJ = {'Spring Crops': 'Plantações da Primavera', 'Summer Crops': 'Plantações do Verão', 'Fall Crops': 'Plantações do Outono', 'Quality Crops': 'Plantações de Qualidade', 'Rare Crops': 'Plantações Raras', 'Animal': 'Animais', "Fish Farmer's": 'Piscicultor', 'Garden': 'Jardim', 'Artisan': 'Artesão', "Brewer's": 'Cervejeiro',
 'Spring Foraging': 'Coleta da Primavera', 'Summer Foraging': 'Coleta do Verão', 'Fall Foraging': 'Coleta do Outono', 'Winter Foraging': 'Coleta do Inverno', 'Construction': 'Construção', 'Sticky': 'Grudento', 'Forest': 'Floresta', 'Exotic Foraging': 'Coleta Exótica', 'Wild Medicine': 'Medicina Silvestre',
 'River Fish': 'Peixes de Rio', 'Lake Fish': 'Peixes de Lago', 'Ocean Fish': 'Peixes do Mar', 'Night Fishing': 'Pesca Noturna', 'Crab Pot': 'Covo', 'Specialty Fish': 'Peixes Especiais', 'Quality Fish': 'Peixes de Qualidade', "Master Fisher's": 'Mestre Pescador',
 "Blacksmith's": 'Ferreiro', "Geologist's": 'Geólogo', "Adventurer's": 'Aventureiro', "Treasure Hunter's": 'Caçador de Tesouros', "Engineer's": 'Engenheiro', "Chef's": 'Chef', 'Field Research': 'Pesquisa de Campo', "Enchanter's": 'Encantador', 'Dye': 'Tintura', 'Fodder': 'Forragem', "Children's": 'Crianças', "Forager's": 'Coletor', "Home Cook's": 'Cozinha Caseira', "Helper's": 'Ajudante', "Spirit's Eve": 'Véspera dos Espíritos', 'Winter Star': 'Estrela do Inverno', 'The Missing': 'O Conjunto que Faltava'}
def conjunto(b, padrao):
    itens = []
    def add(i, p): itens.append([ref(i['itemID']), i['itemQuantity'], int(i['itemQuality']), int(p)])
    for i in b['items']:
        if i.get('randomizer'):
            for n, o in enumerate(i['options']): add(o, n < i['selectionCount'])
        else: add(i, True)
    r = b['bundleReward']; nome = b['name']
    return {'k': nome, 'n': CJ.get(nome) or (nome.replace(',', '.').replace('g', '') + ' ouros'), 'q': b['itemsRequired'], 'x': itens, 'p': int(padrao),
            'r': [ref(r['itemID'], r['itemType']), r['itemQuantity']] if r['itemQuantity'] else None}
salas = []
for s, bs in L('bundles').items():
    out, total = [], 0
    for b in bs:
        if b.get('randomizer'):
            total += b['selectionCount']; out += [conjunto(o, n < b['selectionCount']) for n, o in enumerate(b['options'])]
        else: total += 1; out.append(conjunto(b, True))
    salas.append({'n': SALA[s], 'k': s, 'pr': PREMIO[s], 't': total, 'b': out})

# itens citados em conteudo.js
txt = (AQUI.parent / 'conteudo.js')
if txt.exists():
    for k in set(re.findall(r"'((?:O|BC|H|W):[\w]+)'", txt.read_text(encoding='utf8'))): ref(k.split(':')[1], k.split(':')[0])
D = {'peixes': peixes, 'envio': envio, 'museu': museu, 'culinaria': receitas('cooking'), 'criacao': receitas('crafting'), 'salas': salas, 'genericos': GENERICOS}
D['itens'] = usados
out = AQUI.parent / 'dados.js'
out.write_text('// Gerado por ferramentas/gerar_dados.py. Não editar à mão.\nconst D=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf8')
print('dados.js', out.stat().st_size // 1024, 'KB', {k: len(v) for k, v in D.items()})
if faltou: print('SEM TRADUÇÃO/ITEM:', *sorted(faltou), sep='\n  ')
