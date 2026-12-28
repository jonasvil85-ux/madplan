"""Test af 20 %-reglen i byg_retter.py: et tilbud, hvis pakke dækker under 20 % af ingrediensens mængde, er en fejlkobling.

  python -I scripts/tests/daekning.py   (exit 1 ved fejl)
"""
import os, re, sys

ROD = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.path.insert(0, os.path.join(ROD, 'scripts'))
sys.stdout.reconfigure(encoding='utf-8')
import byg_retter as b  # noqa: E402

def til(maengde, enhed, stk=1):
    return {'maengde': maengde, 'enhed': enhed, 'stk': stk}

def afvist(t, m, e):
    dk = b.daekning(t, m, e)
    return dk is not None and dk < b.MIN_DAEKNING

fejl, antal = [], [0]
def tjek(navn, ok):
    antal[0] += 1
    if not ok: fejl.append(navn)

# 1. Grænsen: 19 % afvises, 20 % og 21 % accepteres (500 g ingrediens)
tjek('19 % afvises', afvist(til('95', 'g'), 500, 'g'))
tjek('20 % accepteres', not afvist(til('100', 'g'), 500, 'g'))
tjek('21 % accepteres', not afvist(til('105', 'g'), 500, 'g'))
# 2. Enhedsomregning: 0,25 kg-pakke mod 2500 g (10 %) afvises; 0,5 kg mod 2500 g (20 %) accepteres; cl/l/ml
tjek('kg mod g: 10 % afvises', afvist(til('0.25', 'kg'), 2500, 'g'))
tjek('kg mod g: 20 % accepteres', not afvist(til('0.5', 'kg'), 2500, 'g'))
tjek('ml mod dl-uvist enhed: ikke sammenlignelig', b.daekning(til('250', 'ml'), 2, 'dl') is None)
tjek('l mod ml: 19 % afvises', afvist(til('0.19', 'l'), 1000, 'ml'))
# 3. Interval (650-750 g) bruger midten, og multipakke ganges med antal
tjek('interval: 700 g mod 2500 g = 28 % accepteres', not afvist(til('650-750', 'g'), 2500, 'g'))
tjek('multipakke 6 x 33 cl mod 1 l accepteres', not afvist(til('33', 'cl', 6), 1000, 'ml'))
tjek('multipakke 2 x 10 g mod 500 g afvises', afvist(til('10', 'g', 2), 500, 'g'))
# 4. Kantsager der ikke må give falsk alarm eller crash: stk mod g, mængde 0 ("efter smag"), tom/ugyldig pakkemængde, ukendt enhed
tjek('stk mod g er ikke sammenlignelig', b.daekning(til('1', 'stk'), 2500, 'g') is None)
tjek('mængde 0 (efter smag)', b.daekning(til('250', 'g'), 0, 'g') is None)
tjek('tom pakkemængde', b.daekning({'maengde': '', 'enhed': 'g'}, 500, 'g') is None)
tjek('ugyldig pakkemængde (æøå)', b.daekning({'maengde': 'æøå', 'enhed': 'g'}, 500, 'g') is None)
tjek('ukendt enhed (pakke)', b.daekning(til('1', 'pakke'), 1, 'pakke') is None)
tjek('stk mod stk: 1 mod 6 = 17 % afvises', afvist(til('1', 'stk'), 6, 'stk'))
# 5. De tre kendte fejlkoblinger: hel and 2500 g mod andebryst 250 g (10 %), laks 600 g mod 115 g (19 %)
tjek('365: hel and mod andebryst 250 g', afvist(til('250', 'g'), 2500, 'g'))
tjek('rema: laksestykke 600 g mod fintskåret laks 115 g', afvist(til('115', 'g'), 600, 'g'))
tjek('kvickly: laks 600 g mod laksefilet 600 g er fint', not afvist(til('600', 'g'), 600, 'g'))

# 6. Forbudte par (ris -> kiks): hele ord/ordslutning, æøå-sikkert, ingen falske alarmer
R101 = 'Nordthy Mini ris- eller majskiks'
tjek('ris mod riskiks afvises', b.forbudt_par('ris', R101) == ('ris', 'kiks'))
tjek('jasminris mod riskiks afvises', b.forbudt_par('jasminris', R101) is not None)
tjek('basmatiris (gule ris) mod kiks afvises', b.forbudt_par('gule ris', R101) is not None)
tjek('ris (gerne kogt dagen før) afvises', b.forbudt_par('ris (gerne kogt dagen før)', R101) is not None)
tjek('RIS med stort afvises', b.forbudt_par('RIS', 'RISKIKS 100 g') is not None)
tjek('basmatiris mod rigtig risvare accepteres', b.forbudt_par('basmatiris', 'Tilda basmatiris 1 kg') is None)
tjek('grisekød rammes ikke', b.forbudt_par('grisekød', R101) is None)
tjek('hakket gris rammes ikke', b.forbudt_par('hakket gris', 'Cheasy kiks') is None)
tjek('frilandsgris rammes ikke', b.forbudt_par('frilandsgris', R101) is None)
tjek('risottoris og risotto mod riskiks afvises', b.forbudt_par('risottoris', R101) is not None and b.forbudt_par('risotto', R101) is not None)
tjek('risnudler mod riskiks afvises', b.forbudt_par('risnudler', R101) is not None and b.forbudt_par('Risnudler (tørrede)', R101) is not None)
tjek('rispapir mod riskiks afvises', b.forbudt_par('rispapir', R101) is not None)
tjek('bøjede/ental-former afvises: risnudel, risnudlerne, rispapirark, risottoen', all(b.forbudt_par(x, R101) is not None for x in ('risnudel', 'risnudlerne', 'rispapirark', 'risottoen')))
tjek('grisnudler/grisotto er ikke ris (ingen falsk alarm)', b.forbudt_par('grisnudler', R101) is None and b.forbudt_par('grisotto', R101) is None)
tjek('risnudler mod rigtig nudelvare accepteres', b.forbudt_par('risnudler', 'Thai risnudler 200 g') is None)
tjek('risengrød/risalamande er ikke ris-ingredienser (ingen falsk alarm)', b.forbudt_par('risalamande', R101) is None)
tjek('riskiks mod riskiks accepteres (ingrediensen er selv kiks)', b.forbudt_par('riskiks', R101) is None)
tjek('æøå i navne giver ikke crash', b.forbudt_par('ærter og løg', 'Grønne ærter åben æske') is None)
tjek('tom ingrediens', b.forbudt_par('', R101) is None)
# 6b. Kræv-par: andelår må kun kobles til et tilbud, der selv nævner andelår som helt ord (rød-hold: and/andebryst/pekingand afvises)
tjek('andelår mod "Julius Fersk andelår" accepteres', b.mangler_krav('andelår', 'Julius Fersk andelår') is None)
tjek('ferske andelår mod "BUTCHER\'S Andelår" accepteres', b.mangler_krav('ferske andelår', "BUTCHER'S Andelår") is None)
tjek('andelår mod "Landand eller Andebryststeg" afvises', b.mangler_krav('andelår', 'Anton Landand eller Julius Andebryststeg') == ('andelår', 'andelår'))
tjek('andelår mod pekingand afvises', b.mangler_krav('andelår', 'Oscar hel fersk pekingand') is not None)
tjek('Julius ferske andelår mod andebryst (MED SKIND) afvises', b.mangler_krav('Julius ferske andelår', 'FERSK FRITGÅENDE JULIANE ANDEBRYST MED SKIND') is not None)
tjek('ANDELÅR med stort accepteres', b.mangler_krav('ANDELÅR', 'FRITGÅENDE ANDELÅR 4 stk') is None)
tjek('andelårene (bestemt flertal) i titel accepteres', b.mangler_krav('andelår', 'Andelårene fra Gårdbutikken') is None)
tjek('and rammes ikke af kravet', b.mangler_krav('and', 'Landand') is None)
tjek('andelår mod "Irma fritgående berberiandelår" (sammensat ord) accepteres', b.mangler_krav('andelår', 'Irma fritgående berberiandelår') is None)
tjek('andelår mod "gåseandelår" accepteres, "gandelår"-lignende rod afvises', b.mangler_krav('andelår', 'Gåseandelår') is None and b.mangler_krav('andelår', 'Landand') is not None)
tjek('berberiand og berberiandebryststeg afvises som andelår', b.mangler_krav('andelår', 'Fersk gul berberiandebryststeg') is not None and b.mangler_krav('andelår', 'Irma fritgående hel berberiand') is not None)
tjek('ÆØÅ-sammensætning "Ærøandelår" accepteres', b.mangler_krav('andelår', 'ÆRØANDELÅR 2 stk') is None)
tjek('tom ingrediens og tom titel giver ingen crash', b.mangler_krav('', '') is None and b.mangler_krav('andelår', '') is not None)
tjek('æøå: "ærter og andelår" mod "Grønne ærter" afvises', b.mangler_krav('ærter og andelår', 'Grønne ærter') is not None)

# 7. Ingen ingrediens i den byggede retter.json er koblet til et forbudt par (tjekker de rigtige data)
import json
sti = os.path.join(ROD, 'retter.json')
if os.path.exists(sti):
    with open(sti, encoding='utf-8') as f:
        rj = json.load(f)
    for bk, bd in rj['butikker'].items():
        for r in bd['retter']:
            for i in r['ingredienser']:
                for t in i['tilbud']:
                    fp = b.forbudt_par(i['navn'], bd['tilbud'][t]['navn']) if t in bd['tilbud'] else None
                    tjek(f"{bk}: '{r['navn']}' kobler '{i['navn']}' til {t} – forbudt par", fp is None)
                    mk = b.mangler_krav(i['navn'], bd['tilbud'][t]['navn']) if t in bd['tilbud'] else None
                    tjek(f"{bk}: '{r['navn']}' kobler '{i['navn']}' til {t} – tilbuddet mangler kravordet", mk is None)

    # 7b. Andelår må heller ikke nå and-tilbud via TYPEN (ty) i retter.json eller via biblioteksopskriften "Andelår i ovn" i opskrifter.json
    for bk, bd in rj['butikker'].items():
        for r in bd['retter']:
            for i in r['ingredienser']:
                if re.search(r'(?<![a-zæøå])andelår', i['navn'].lower()):
                    tjek(f"{bk}: '{r['navn']}' har typen 'and' på '{i['navn']}' (typekoblingen finder and-tilbud som andelår)", 'and' not in (i.get('ty') or []))
    stio = os.path.join(ROD, 'opskrifter.json')
    if os.path.exists(stio):
        with open(stio, encoding='utf-8') as f:
            oj = json.load(f)
        for o in oj['opskrifter']:
            for i in o['ingredienser']:
                if re.search(r'(?<![a-zæøå])andelår', i['navn'].lower()):
                    tjek(f"opskrift '{o['navn']}': '{i['navn']}' har typen '{i.get('typ')}' (må ikke være 'and')", i.get('typ') != 'and')
                    for t in i['tilbud']:
                        # sammensatte ord som "berberiandelår" er ægte andelår, så her kræves kun delstrengen
                        ok = t not in oj['tilbud'] or 'andelår' in oj['tilbud'][t]['navn'].lower()
                        tjek(f"opskrift '{o['navn']}': '{i['navn']}' er koblet til {t} ({oj['tilbud'][t]['navn'][:40]}), som ikke er andelår", ok)

# 8. Biord: "bacon" må ikke kobles til et tilbud, hvor bacon kun står efter med/m./og/+ ("PremiuM tournedos med bacon", Kvickly K50, 2026-12)
K50 = 'PremiuM tournedos med bacon'
tjek('bacon mod "tournedos med bacon" afvises', b.biord_par('bacon', K50) == 'bacon')
tjek('bacon i tern mod K50 afvises', b.biord_par('bacon i tern', K50) == 'bacon')
tjek('Steff Houlberg bacon / Tulip bacon mod K50 afvises', b.biord_par('Steff Houlberg bacon', K50) is not None and b.biord_par('Tulip bacon', K50) is not None)
tjek('"m." og "+" som forbindelsesord afvises', b.biord_par('bacon', 'Oksemedaljon m. bacon') is not None and b.biord_par('bacon', 'Filet + bacon') is not None)
tjek('STORE BOGSTAVER afvises', b.biord_par('BACON', 'TOURNEDOS MED BACON') is not None)
tjek('ægte bacontilbud accepteres', all(b.biord_par('bacon', t) is None for t in ('Tulip bacon', 'TULIP BACON', 'Gestus Røget Bacon', 'DULANO Bacon i strimler', 'HØJER Røget bacon, hamburgerryg eller skinke', 'Røget hamburgerryg eller bacon', 'Steff Houlberg Pølser eller bacon i skiver', 'Tulip bacon eller Den Grønne Slagter kalkunbacon*', 'Bacon med æg')))
tjek('andre ingredienser rammes ikke (tournedos mod tournedos-tilbud)', b.biord_par('tournedos', K50) is None and b.biord_par('oksemørbrad', K50) is None)
tjek('tom ingrediens, tom titel og æøå giver ingen crash', b.biord_par('', K50) is None and b.biord_par('bacon', '') is None and b.biord_par('bacon', 'Æbleflæsk med løg og bacon') is not None)
tjek('"bacon" som del af andet ord (baconost) er ikke biord', b.biord_par('bacon', 'Tournedos med baconost') is None)
# Biord-former fra backloggen 2026-12-28: "baconsvøb", "m/bacon", "i bacon" (syntetiske tilbudsnavne)
tjek('"baconsvøb"/"baconsvøbt" afvises (også som forled og med STORE BOGSTAVER)', all(b.biord_par('bacon', t) == 'bacon' for t in ('Oksemørbrad baconsvøb', 'Filet baconsvøbt', 'Baconsvøbt filet', 'SVINEFILET BACONSVØB')))
tjek('"m/bacon" og "m/ bacon" afvises', all(b.biord_par('bacon', t) == 'bacon' for t in ('Medaljon m/bacon', 'Svinemørbrad m/ bacon', 'Medaljon M/BACON')))
tjek('"i bacon" afvises (også med mængde og æøå)', all(b.biord_par('bacon', t) == 'bacon' for t in ('Medaljon i bacon', 'Filet i bacon 300 g', 'Æbleflæsk i bacon')))
tjek('ægte bacontilbud med "i"/"m/" bagefter accepteres', all(b.biord_par('bacon', t) is None for t in ('Bacon i tern', 'Bacon i skiver m/ost', 'DULANO Bacon i strimler', 'Baconost')))
tjek('biord_par på alle tre former mod ingrediens "bacon i tern"', all(b.biord_par('bacon i tern', t) == 'bacon' for t in ('Filet baconsvøb', 'Filet m/bacon', 'Filet i bacon')))

if os.path.exists(sti):
    ialt = ekskl = 0
    for bk, bd in rj['butikker'].items():
        for t, tb in bd['tilbud'].items():
            ialt += 1
            if b.er_biord('bacon', tb['navn']):
                ekskl += 1
                tjek(f"{bk}: tilbud {t} ({tb['navn'][:40]}) er biord for bacon, men har stadig typen bacon", 'bacon' not in (tb.get('vt') or {}))
                print(f"  (biord-udelukket: {bk} {t} {tb['navn']})")
        for r in bd['retter']:
            for i in r['ingredienser']:
                for t in i['tilbud']:
                    tjek(f"{bk}: '{r['navn']}' kobler '{i['navn']}' til {t} ({bd['tilbud'][t]['navn'][:40]}), hvor varen kun er biord", t not in bd['tilbud'] or b.biord_par(i['navn'], bd['tilbud'][t]['navn']) is None)
    # positiv test: mindst ét ægte bacontilbud i hver af de butikker, der har et, er stadig typet som bacon
    ægte = [(bk, t) for bk, bd in rj['butikker'].items() for t, tb in bd['tilbud'].items() if re.search(r'bacon', tb['navn'].lower()) and not b.er_biord('bacon', tb['navn'])]
    tjek('mindst 8 ægte bacontilbud i alle butikker er stadig typet som bacon', sum(1 for bk, t in ægte if 'bacon' in (rj['butikker'][bk]['tilbud'][t].get('vt') or {})) >= 8)

if fejl:
    print('DÆKNING: FEJLET – ' + '; '.join(fejl)); sys.exit(1)
print('DÆKNING: BESTÅET (20 %-reglen, biord, ' + str(antal[0]) + ' tjek)')
