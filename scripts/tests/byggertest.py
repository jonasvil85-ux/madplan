"""Test af selve byggeren: byg_retter.py skal stoppe (exit 1, ingen retter.json), når en kobling dækker under 20 %.

Kører en KOPI af byggeren i en midlertidig mappe med en lille konstrueret kilde, så de rigtige filer
(retter.json, opskrifter.json, scripts/retter/*) aldrig røres.

  python -I scripts/tests/byggertest.py   (exit 1 ved fejl)

Rød-hold i selve testen: samme kilde med 20 %-tjekket slået fra i kopien SKAL bygge (exit 0) – ellers
måler testen ikke, at byggeren kalder tjekket.
"""
import json, os, re, shutil, subprocess, sys, tempfile

ROD = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.stdout.reconfigure(encoding='utf-8')
TJEK = 'if dk is not None and dk < MIN_DAEKNING:'
PAR = "FORBUDTE_PAR = {'ris': 'kiks'}"
MIN = 'if len(retter) < MIN_RETTER_PR_BUTIK:'
MAX = 'if pris + oevrigt > MAX_RET_PRIS:'
KILDE = 'fejl.append(f"FEJL butik={butik} regel=min{MIN_RETTER_PR_BUTIK} antal=0 (kildefil'

fejl = []
def tjek(navn, ok, info=''):
    if not ok:
        fejl.append(navn + (' – ' + info if info else ''))

def tilbud(kort, navn, maengde):
    return {'id': 'x' + kort, 'side': 1, 'butik': 'rema', 'navn': navn, 'beskrivelse': '', 'pris': 20, 'forPris': None,
            'stk': 1, 'maengde': maengde, 'enhed': 'g', 'billede': '', 'gyldigTil': '2099-01-01T00:00:00+0000', 'kort': kort}

def ret(navn, maengde, tid, ing='kyllingebryst', basis=0):
    return {'navn': navn, 'beskrivelse': 'Test', 'niveau': 'familie', 'koekken': 'dansk', 'kategori': 'kylling',
            'tid_minutter': 30, 'spis_tidligt': False, 'fremgangsmaade': ['Tilbered.'],
            'ingredienser': [[ing, maengde, 'g', 0, tid if isinstance(tid, list) else [tid]]]}

def kor(mappe, maengde, tilbudsmaengde, uden_tjek=False, ing='kyllingebryst', titel='Kyllingebryst', uden_par=False, antal=40, pris=20, uden_min=False, uden_max=False, tid='R1', uden_kilde=None, uden_kilde_tjek=False, forkert_avis=None, uden_snap=None, muter=None):
    """Bygger en frisk sandkasse og kører byggeren; returnerer (exit, output, retter.json findes)."""
    if os.path.exists(mappe):
        shutil.rmtree(mappe)
    os.makedirs(os.path.join(mappe, 'scripts', 'retter'))
    for f in os.listdir(os.path.join(ROD, 'scripts')):
        if f.endswith('.py') or f == 'rettelser.json':
            shutil.copy(os.path.join(ROD, 'scripts', f), os.path.join(mappe, 'scripts', f))
    kopi = os.path.join(mappe, 'scripts', 'byg_retter.py')
    kode = open(kopi, encoding='utf-8').read()
    if uden_tjek:
        tjek('rød-hold kan udføres (tjekket står i byg_retter.py)', kode.count(TJEK) == 1, 'ændret tjek? opdatér TJEK i byggertest.py')
        kode = kode.replace(TJEK, 'if False:')
    if uden_par:
        tjek('rød-hold kan udføres (forbudt-par-listen står i byg_retter.py)', kode.count(PAR) == 1, 'ændret liste? opdatér PAR i byggertest.py')
        kode = kode.replace(PAR, 'FORBUDTE_PAR = {}')
    if uden_min:
        tjek('rød-hold kan udføres (min-tjekket står i byg_retter.py)', kode.count(MIN) == 1, 'ændret tjek? opdatér MIN i byggertest.py')
        kode = kode.replace(MIN, 'if False:')
    if uden_max:
        tjek('rød-hold kan udføres (pris-tjekket står i byg_retter.py)', kode.count(MAX) == 1, 'ændret tjek? opdatér MAX i byggertest.py')
        kode = kode.replace(MAX, 'if False:')
    if uden_kilde_tjek:
        tjek('rød-hold kan udføres (kildefil-tjekket står i byg_retter.py)', kode.count(KILDE) == 1, 'ændret tjek? opdatér KILDE i byggertest.py')
        kode = kode.replace(KILDE, 'pass; (lambda x: x)(f"(kildefil')
    open(kopi, 'w', encoding='utf-8').write(kode)
    sys.path.insert(0, os.path.join(ROD, 'scripts'))
    from tilbud import BUTIKKER
    snap = {'butikker': {}, 'tilbud': []}
    for b, bi in BUTIKKER.items():  # alle 9 butikker, ellers stopper byggeren med "kildefil mangler"
        pre = bi['prefix']
        if b == uden_snap:  # butikken findes ikke i øjebliksbilledet
            json.dump({'avis': 'TESTAVIS', 'retter': [ret(f'Testret æøå {i}', maengde, pre + '1', ing) for i in range(40)]},
                      open(os.path.join(mappe, 'scripts', 'retter', b + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
            continue
        snap['butikker'][b] = {'navn': b, 'logo': '', 'logo2': None, 'farve': '#014693',
                               'aviser': [{'fast': False, 'id': 'TESTAVIS', 'navn': 'Uge 1', 'fra': '', 'til': ''}]}
        t = {**tilbud(pre + '1', titel, tilbudsmaengde), 'pris': pris, 'butik': b}
        snap['tilbud'].append(t)
        if b == uden_kilde:
            continue
        n = antal if b == 'rema' else 40
        liste = [ret(f'Testret æøå {i}', maengde, tid if b == 'rema' else pre + '1', ing) for i in range(n)]
        if muter and b == 'rema':
            muter(liste)
        json.dump({'avis': 'FORKERT' if b == forkert_avis else 'TESTAVIS', 'retter': liste},
                  open(os.path.join(mappe, 'scripts', 'retter', b + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    json.dump(snap, open(os.path.join(mappe, 'scripts', 'tilbud_snapshot.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    p = subprocess.run([sys.executable, '-I', kopi], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=120, cwd=mappe)
    return p.returncode, p.stdout + p.stderr, os.path.exists(os.path.join(mappe, 'retter.json'))

foer = {f: (os.path.getmtime(os.path.join(ROD, f)), os.path.getsize(os.path.join(ROD, f))) for f in ('retter.json', 'opskrifter.json') if os.path.exists(os.path.join(ROD, f))}
tmp = tempfile.mkdtemp(prefix='byggertest-')
try:
    m = os.path.join(tmp, 'sandkasse')
    # 1. Kontrol af kilden: fuld dækning (500 g mod 500 g) bygger, og retter.json skrives
    kode, ud, skrevet = kor(m, 500, '500')
    tjek('fuld dækning bygger (exit 0)', kode == 0, ud[-300:])
    tjek('fuld dækning skriver retter.json', skrevet)
    # 2. 10 % dækning (500 g mod 50 g) skal stoppe: exit 1, fejlteksten nævner dækningen, ingen retter.json
    kode, ud, skrevet = kor(m, 500, '50')
    tjek('10 % dækning giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('fejlteksten nævner 10 % og 20 %', bool(re.search(r'dækker 10 % \(under 20 %\)', ud)), ud[-300:])
    tjek('10 % dækning skriver ingen retter.json', not skrevet)
    # 3. Grænsen: 19 % stopper, 20 % bygger
    tjek('19 % stopper', kor(m, 500, '95')[0] == 1)
    tjek('20 % bygger', kor(m, 500, '100')[0] == 0)
    # 4. Rød-hold: uden tjekket i kopien bygger 10 %-koblingen – beviser, at tjekket er det, der stopper bygget
    kode, ud, skrevet = kor(m, 500, '50', uden_tjek=True)
    tjek('rød-hold: uden tjek bygges 10 % (exit 0)', kode == 0, ud[-200:])
    tjek('rød-hold: uden tjek skrives retter.json', skrevet)
    # 5. Forbudt par: en ris-ingrediens (også risnudler/rispapir/risotto) koblet til et kiks-tilbud stopper bygget, selv med fuld dækning
    for ing in ('ris', 'risnudler', 'rispapir', 'risotto'):
        kode, ud, skrevet = kor(m, 500, '500', ing=ing, titel='Nordthy Mini ris- eller majskiks')
        tjek(f"forbudt par: '{ing}' mod riskiks giver exit 1", kode == 1, f'exit {kode}: {ud[-200:]}')
        tjek(f"forbudt par: '{ing}' nævnes i fejlteksten", 'forbudt par' in ud, ud[-300:])
        tjek(f"forbudt par: '{ing}' skriver ingen retter.json", not skrevet)
    kode, ud, skrevet = kor(m, 500, '500', ing='risnudler', titel='Thai risnudler')
    tjek('risnudler mod en risnudel-vare bygger (ingen falsk alarm)', kode == 0, ud[-200:])
    # 6. Rød-hold: uden forbudt-par-listen i kopien bygger riskiks-koblingen – beviser, at listen er det, der stopper den
    kode, ud, skrevet = kor(m, 500, '500', ing='risnudler', titel='Nordthy Mini ris- eller majskiks', uden_par=True)
    tjek('rød-hold: uden forbudt-par bygges riskiks-koblingen (exit 0)', kode == 0, ud[-200:])
    # 7. Under 40 retter i en butik stopper bygget med butiksnavn og tal (grænsen 40 bygger, 39 stopper)
    kode, ud, skrevet = kor(m, 500, '500', antal=39)
    tjek('39 retter giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('39 retter: fejlen nævner butik og tal', 'FEJL butik=rema regel=min40 antal=39' in ud, ud[-300:])
    tjek('39 retter skriver ingen retter.json', not skrevet)
    tjek('40 retter bygger', kor(m, 500, '500', antal=40)[0] == 0)
    kode, ud, skrevet = kor(m, 500, '500', antal=0)
    tjek('0 retter giver exit 1 (tom butik)', kode == 1 and 'antal=0' in ud, f'exit {kode}: {ud[-200:]}')
    kode, ud, skrevet = kor(m, 500, '500', antal=39, uden_min=True)
    tjek('rød-hold: uden min-tjek bygges 39 retter (exit 0)', kode == 0, ud[-200:])
    # 8. Ret over 450 kr stopper bygget med rettens navn (pris 450 bygger, 450,01 stopper; én pakke à 451 kr)
    kode, ud, skrevet = kor(m, 500, '500', pris=451)
    tjek('ret til 451 kr giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('451 kr: fejlen nævner butik, regel og rettens navn (æøå)', "regel=maxpris ret='Testret æøå 0'" in ud, ud[-300:])
    tjek('451 kr skriver ingen retter.json', not skrevet)
    tjek('450 kr bygger', kor(m, 500, '500', pris=450)[0] == 0)
    tjek('rød-hold: uden pris-tjek bygges 451 kr (exit 0)', kor(m, 500, '500', pris=451, uden_max=True)[0] == 0)
    # 9. Tilbuds-id, der ikke findes i butikkens aviser (som Nettos N10), stopper bygget og nævner rettens navn
    kode, ud, skrevet = kor(m, 500, '500', tid='R99')
    tjek('ukendt tilbuds-id giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('ukendt tilbuds-id: fejlen nævner rettens navn og id', "FEJL butik=rema regel=ugyldigt_id ret='Testret æøå 0' id=R99" in ud, ud[-300:])
    tjek('ukendt tilbuds-id skriver ingen retter.json', not skrevet)
    # 10. Alle fejl samles: 39 retter OG 451 kr OG ukendt id står i ét og samme forsøg
    kode, ud, skrevet = kor(m, 500, '500', antal=39, pris=451)
    tjek('flere fejl samles i ét forsøg', kode == 1 and 'regel=min40' in ud and 'regel=maxpris' in ud, ud[-400:])
    # 11. Alternativer: et ugyldigt id som ALTERNATIV (ikke kun det første tilbud) stopper også bygget
    kode, ud, skrevet = kor(m, 500, '500', tid=['R1', 'R98'])
    tjek('ugyldigt ALTERNATIV-id giver exit 1 og FEJL butik=…', kode == 1 and "regel=ugyldigt_id ret='Testret æøå 0' id=R98" in ud, f'exit {kode}: {ud[-300:]}')
    tjek('gyldigt alternativ-id bygger', kor(m, 500, '500', tid=['R1'])[0] == 0)
    # 12. En butik uden kildefil (slettet scripts/retter/rema.json) stopper bygget med butiksnavn og antal=0
    kode, ud, skrevet = kor(m, 500, '500', uden_kilde='rema')
    tjek('butik uden kildefil giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('butik uden kildefil: fejlen nævner butik og antal=0', 'FEJL butik=rema regel=min40 antal=0' in ud, ud[-300:])
    tjek('butik uden kildefil skriver ingen retter.json', not skrevet)
    kode, ud, skrevet = kor(m, 500, '500', uden_kilde='rema', uden_kilde_tjek=True)
    tjek('rød-hold: uden kildefil-tjek bygges uden Rema (exit 0)', kode == 0 and 'antal=0' not in ud, ud[-200:])
    # 13. Butik-spring skal også skrives som FEJL butik=… regel=… antal=0 (forkert avis; butik uden for øjebliksbilledet)
    kode, ud, skrevet = kor(m, 500, '500', forkert_avis='rema')
    tjek('forkert avis giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('forkert avis: FEJL butik=rema regel=min40 antal=0', 'FEJL butik=rema regel=min40 antal=0' in ud and 'FORKERT' in ud, ud[-300:])
    tjek('forkert avis skriver ingen retter.json', not skrevet)
    kode, ud, skrevet = kor(m, 500, '500', uden_snap='rema')
    tjek('butik uden for øjebliksbilledet giver exit 1', kode == 1, f'exit {kode}: {ud[-200:]}')
    tjek('uden for øjebliksbilledet: FEJL butik=rema regel=min40 antal=0', 'FEJL butik=rema regel=min40 antal=0' in ud and 'øjebliksbilledet' in ud, ud[-300:])
    tjek('uden for øjebliksbilledet skriver ingen retter.json', not skrevet)
    # 14. Ens fejlformat: ALLE fejltyper er på formen "FEJL butik=<butik> regel=<regel> …", én pr. linje (kantsager: æøå, flere fejl, mellemrum i rettens navn)
    LINJE = re.compile(r"^FEJL butik=[a-z0-9_]+ regel=[a-z0-9_]+( .*)?$")
    def uden_ingredienstilbud(l): l[0]['ingredienser'][0][4] = []
    def dublet(l): l[1]['navn'] = l[0]['navn']
    def ukendt_niveau(l): l[0]['niveau'] = 'luksus'
    def uden_koekken(l): l[0]['koekken'] = 'marsmad'
    def soed(l): l[0]['navn'] = 'Æblekage med fløde æøå'
    def ukendt_som(l): l[0] = {'som': 'Findes ikke æøå'}
    def to_fejl(l): dublet(l); ukendt_niveau(l)
    sager = [('ingen_tilbudsvarer', dict(muter=uden_ingredienstilbud)), ('dublet', dict(muter=dublet)),
             ('ukendt_niveau', dict(muter=ukendt_niveau)), ('mangler_koekken', dict(muter=uden_koekken)),
             ('soed_ret', dict(muter=soed)), ('ukendt_opskrift', dict(muter=ukendt_som)),
             ('daekning', dict(tilbudsmaengde='50')), ('forbudt_par', dict(ing='ris', titel='Nordthy Mini ris- eller majskiks')),
             ('biord', dict(ing='bacon i tern', titel='PremiuM tournedos med bacon')),
             ('maxpris', dict(pris=451)), ('ugyldigt_id', dict(tid='R99')), ('min40', dict(antal=39))]
    for regel, kw in sager:
        kw = dict(kw); tm = kw.pop('tilbudsmaengde', '500')
        kode, ud, skrevet = kor(m, 500, tm, **kw)
        linjer = [l for l in ud.splitlines() if 'regel=' in l or l.startswith('FEJL')]
        tjek(f'fejlformat {regel}: exit 1 og ingen retter.json', kode == 1 and not skrevet, f'exit {kode}: {ud[-200:]}')
        tjek(f'fejlformat {regel}: en linje har regel={regel}', any(f'regel={regel}' in l for l in linjer), ud[-300:])
        daarlige = [l for l in linjer if not LINJE.match(l)]
        tjek(f'fejlformat {regel}: alle fejllinjer er FEJL butik=… regel=…', not daarlige and bool(linjer), '; '.join(daarlige)[:300])
    kode, ud, skrevet = kor(m, 500, '500', muter=to_fejl)
    tjek('fejlformat: to fejl giver to linjer', ud.count('regel=dublet') == 1 and ud.count('regel=ukendt_niveau') == 1, ud[-300:])
finally:
    shutil.rmtree(tmp, ignore_errors=True)

# 7. De rigtige filer er urørte
for f, (mt, sz) in foer.items():
    nu = os.path.join(ROD, f)
    tjek(f'{f} urørt', os.path.getmtime(nu) == mt and os.path.getsize(nu) == sz)

if fejl:
    print('FEJL i byggertest:\n- ' + '\n- '.join(fejl))
    sys.exit(1)
print('byggertest bestået (10 % stopper bygget, 20 % bygger, ris → kiks, under 40 retter, butik uden kildefil, over 450 kr og ukendt tilbuds-id, forkert avis og butik uden tilbud stopper bygget som FEJL butik=…, rød-hold virker, retter.json urørt)')
