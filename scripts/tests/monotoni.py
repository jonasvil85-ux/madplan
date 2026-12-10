"""Måling: bliver ugeforslaget dyrere, når der kommer en billig ret til? (advarsel, aldrig fejl)

Kører monotoni.js (sidens egen JavaScript i node, gemt datakopi, uden net) og skriver en tabel for 9 butikker x 3 husstande
(2+0, 2+2, 6+4): ugepris før, ugepris efter at en konstrueret billig ret (kopi af butikkens billigste og mest børnevenlige
retter, beskåret til én hovedingrediens med mængderne x0,25 og x0,5 – kun kopier, hvis egen ugepris er lavere end donorens, tæller) er lagt til, og forskellen. Pr. felt vises det VÆRSTE udfald; en stigning er en advarsel.
Ændrer intet i ugeforslagets algoritme eller i data.

  python -I scripts/tests/monotoni.py          tabel + advarsler (exit 0; exit 2 kun hvis målingen selv fejler)
  python -I scripts/tests/monotoni.py --stille kun slutlinjen (bruges af kontrol.py)
  python -I scripts/tests/monotoni.py --selvtest  tester målerens egen logik uden node
"""
import importlib.util, json, os, shutil, subprocess, sys

ROD = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
TEST = os.path.join(ROD, 'scripts', 'tests')
TOLERANCE = 0.005  # kr; afrundingsstøj tæller ikke

# Kontrollens fejltekst() (selve beskeden, ikke kildekodelinjen) – hentes fra regression.py, så de to ikke skilles ad
_sp = importlib.util.spec_from_file_location('regression_fejltekst', os.path.join(TEST, 'regression.py'))
_rg = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_rg)
fejltekst = _rg.fejltekst


def maal(*flag):
    node = shutil.which('node')
    if not node:
        return None, None, 'node findes ikke her'
    p = subprocess.run([node, os.path.join(TEST, 'monotoni.js'), ROD, os.path.join(TEST, 'fixtur'), *flag], capture_output=True, text=True, encoding='utf-8', timeout=600)
    if p.returncode:
        return None, None, 'monotoni.js fejlede: ' + fejltekst(p.stderr)
    ud = json.loads(p.stdout)
    return ud['raekker'], ud['kopier'], None


def stigninger(raekker):
    """De felter, hvor ugen blev dyrere (mere end afrundingsstøj), størst først."""
    return sorted((r for r in raekker if r["diff"] > TOLERANCE), key=lambda r: -r['diff'])


def ustabile(raekker):
    """Felter hvor samme uge ikke kan genskabes (målingen er så ikke til at stole på)."""
    return [r for r in raekker if not r['gentagelig']]


def kopi_fejl(kopier):
    """Målerens egne krav til de konstruerede retter: unikt id (sidens caches sidder på id) og reelt billigere ugepris end donoren."""
    ids = [k['id'] for k in kopier]
    f = []
    if len(ids) != len(set(ids)): f.append('konstruerede retter deler id')
    if not kopier: f.append('ingen konstruerede retter')
    elif not any(k.get('billigere', True) for k in kopier): f.append('ingen konstrueret ret er billigere end sin donor')
    return f


def forskel_omvendt(a, b):
    """Felter, hvor målingen i omvendt rækkefølge af butikker og husstande ikke giver det samme som i normal rækkefølge."""
    nøgle = lambda r: (r['butik'], r['husstand'])
    bm = {nøgle(r): r for r in b}
    return [nøgle(r) for r in a if nøgle(r) not in bm or any(bm[nøgle(r)][k] != r[k] for k in ('for', 'efter', 'diff', 'donor', 'faktor'))] + [k for k in bm if k not in {nøgle(r) for r in a}]


def tabel(raekker):
    ud = [f"{'butik':<12}{'husstand':<9}{'før (kr)':>10}{'efter (kr)':>12}{'forskel':>9}  værste tilføjelse (rettens egen ugepris)"]
    for r in raekker:
        if r['ingenBilligKopi']:
            ud.append(f"{r['butik']:<12}{r['husstand']:<9}{r['for']:>10.2f}{'-':>12}{'-':>9}  ingen reelt billigere kopi")
            continue
        ud.append(f"{r['butik']:<12}{r['husstand']:<9}{r['for']:>10.2f}{r['efter']:>12.2f}{r['diff']:>+9.2f}  kopi af {r['donorNavn']} ({r['donor']}), mængder x{r['faktor']}, egen ugepris {r['kopiPris']:.2f} kr{' (brugt i ugen)' if r['brugt'] else ' (ikke brugt i ugen)'}")
    return '\n'.join(ud)


def slutlinje(raekker):
    st = stigninger(raekker)
    if not st:
        return 'MONOTONI: INGEN STIGNING (%d felter)' % len(raekker)
    top = st[0]
    return 'MONOTONI: ADVARSEL – %d af %d felter bliver dyrere, når en billig ret kommer til (størst: %s %s +%.2f kr, %.2f → %.2f)' % (
        len(st), len(raekker), top['butik'], top['husstand'], top['diff'], top['for'], top['efter'])


def selvtest():
    """Måleren selv: en konstrueret stigning skal fanges, et fald og afrundingsstøj ikke."""
    r = lambda d, g=True: {'butik': 'x', 'husstand': '2+2', 'for': 100.0, 'efter': 100.0 + d, 'diff': d, 'donor': 'x-1', 'faktor': 0.25, 'brugt': True, 'gentagelig': g}
    fejl = []
    if [x['diff'] for x in stigninger([r(-5), r(0), r(0.004), r(12), r(3)])] != [12, 3]: fejl.append('stigninger() fanger ikke præcis stigningerne')
    if 'ADVARSEL' not in slutlinje([r(12)]): fejl.append('en stigning giver ingen advarsel')
    if 'INGEN STIGNING' not in slutlinje([r(-5), r(0)]): fejl.append('et fald giver en advarsel')
    if len(ustabile([r(0, False), r(0)])) != 1: fejl.append('ustabil måling opdages ikke')
    if not kopi_fejl([{'id': 'x-9001'}, {'id': 'x-9001'}]): fejl.append('genbrugt id på konstrueret ret opdages ikke')
    if kopi_fejl([{'id': 'x-9001'}, {'id': 'x-9002'}]): fejl.append('unikke id giver falsk fejl')
    a = [{'butik': 'x', 'husstand': '2+0', 'for': 1.0, 'efter': 2.0, 'diff': 1.0, 'donor': 'x-1', 'faktor': 0.5}]
    if forskel_omvendt(a, [dict(a[0])]): fejl.append('ens målinger giver falsk forskel')
    if not forskel_omvendt(a, [dict(a[0], diff=0.0)]): fejl.append('forskel mellem rækkefølgerne opdages ikke')
    if 'Error: boom' not in fejltekst('/x/y.js:51\nthrow new TypeError(\'boom\');\n\nTypeError: boom\n    at z'): fejl.append('fejltekst() viser ikke beskeden')
    return fejl


def main(args):
    if '--selvtest' in args:
        f = selvtest()
        print('MONOTONI-SELVTEST: ' + ('FEJLET – ' + '; '.join(f) if f else 'BESTÅET'))
        return 1 if f else 0
    raekker, kopier, fejl = maal()
    if not fejl and kopi_fejl(kopier): fejl = '; '.join(kopi_fejl(kopier))
    sorteret = len([k for k in (kopier or []) if not k['billigere']])
    if not fejl:
        r2, k2, fejl2 = maal('--omvendt')
        if fejl2: fejl = 'omvendt kørsel: ' + fejl2
        elif forskel_omvendt(raekker, r2): fejl = 'målingen afhænger af rækkefølgen af butikker/husstande i ' + ', '.join('%s %s' % x for x in forskel_omvendt(raekker, r2)[:5])
    if fejl:
        print('MONOTONI: IKKE MÅLT – ' + fejl)
        return 2
    if ustabile(raekker):
        print('MONOTONI: IKKE MÅLT – samme uge kan ikke genskabes i ' + ', '.join(r['butik'] + ' ' + r['husstand'] for r in ustabile(raekker)))
        return 2
    if '--stille' not in args:
        print(tabel(raekker))
        print()
    print(slutlinje(raekker) + ('' if '--stille' in args else ' | %d af %d konstruerede kopier sorteret fra (ikke billigere end donoren)' % (sorteret, len(kopier))))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
