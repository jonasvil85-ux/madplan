"""Faste kontroller af Måltidsjagten – skal bestå, før noget må på main (kører uden netværk og uden browser, så de også virker i skyen).

Kør:  python -I scripts/tests/kontrol.py
Afslutter med kode 1 ved FEJL (blokerer udgivelse). ADVARSEL blokerer ikke, men skal nævnes i rapporten.
Hver kontrol er skrevet ud fra en fejl, vi faktisk har haft – tilføj en ny kontrol, hver gang en fejl opdages (se ai/regler.md).
"""
import glob, json, os, re, shutil, subprocess, sys

sys.stdout.reconfigure(encoding='utf-8')
ROD = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROD, 'scripts'))
from graenser import MIN_RETTER_PR_BUTIK, MAX_RET_PRIS  # fælles med byg_retter.py
fejl, advarsler, ok = [], [], []


def laes(sti):
    with open(os.path.join(ROD, sti), encoding='utf-8') as f:
        return f.read()


def json_fil(sti):
    try:
        return json.loads(laes(sti))
    except Exception as e:  # noqa: BLE001
        fejl.append(f'{sti} kan ikke læses som JSON: {e}')
        return None


# ---------- 1. JSON-filer og tegn ----------
data = {}
for fil in ['retter.json', 'opskrifter.json', 'naering.json', 'tilbudsliste.json', 'scripts/tilbud_snapshot.json', 'scripts/billedprompts.json', 'scripts/rettelser.json']:
    data[fil] = json_fil(fil)
    if data[fil] is not None and '�' in laes(fil):
        fejl.append(f'{fil} indeholder ødelagte tegn (U+FFFD) – tegnsæt gik galt')
retter, opskr = data['retter.json'], data['opskrifter.json']

# ---------- 2. Butikkernes retter ----------
SOED = re.compile(r'(skyr|hytteost|banan|havre)pandekage|pandekager? med (æble|bær|syltetøj|kanel|banan|sirup|sukker)|dessert|æblekage|trifli|vafl|smoothie|müsli|grød(?!en)', re.I)
MAETTENDE = re.compile(r'kartof|ris(?![a-zæøå])|pasta|spaghetti|penne|fusilli|nudler|bulgur|couscous|quinoa|brød|baguette|tortilla|wrap', re.I)
salat_uden_maet = set()
FROKOST = re.compile(r'(rejesalat|sild|røget laks|tunsalat|æggesalat).*(rugbrød|madder)|^rugbrød|smørrebrød|^toast|brunch', re.I)
if retter:
    antal_vt = laes('retter.json').count('"vt"')
    if antal_vt < 150:
        fejl.append(f'retter.json har kun {antal_vt} "vt"-felter (forventet ca. 250) – blev byg_opskrifter.py sprunget over? Kør ALTID byg_retter.py -> byg_opskrifter.py')
    else:
        ok.append(f'{antal_vt} vt-felter')
    tot = 0
    uden_billede, uden_ty = {}, {}
    for kode, b in retter['butikker'].items():
        L = b['retter']; tot += len(L)
        if len(L) < MIN_RETTER_PR_BUTIK:
            fejl.append(f'{kode}: kun {len(L)} retter (mål: mindst {MIN_RETTER_PR_BUTIK})')
        # Vegetarretter (kategori 'vegetar', som i kategorier.js): en kødfri uge kræver mindst 12 pr. butik – advarsel, ikke fejl
        antal_veg = sum(1 for r in L if r.get('kategori') == 'vegetar')
        if antal_veg < 12:
            advarsler.append(f'{kode}: kun {antal_veg} vegetarretter (mål: mindst 12, så en kødfri uge kan laves)')
        navne = [r['navn'] for r in L]
        for n in {n for n in navne if navne.count(n) > 1}:
            fejl.append(f'{kode}: retten "{n}" findes to gange')
        for r in L:
            h = f"{kode}: '{r['navn']}'"
            if SOED.search(r['navn']): fejl.append(f'{h} er en sød ret/dessert – kun rigtig aftensmad')
            if FROKOST.search(r['navn']): fejl.append(f'{h} er frokost/morgenmad – kun rigtig aftensmad')
            # Salatretter skal have noget mættende ved siden af (kartofler, ris, pasta, brød …) for at være et hovedmåltid til 4 – ellers er de frokost
            if re.search(r'salat', r['navn'], re.I) and not any(MAETTENDE.search(i['navn']) for i in r.get('ingredienser') or []):
                salat_uden_maet.add(r['navn'])
            if not r.get('billede') or not os.path.exists(os.path.join(ROD, r['billede'])): uden_billede.setdefault(kode, []).append(r['navn'])
            if len(r.get('fremgangsmaade', [])) < 2: fejl.append(f'{h} har under 2 trin i fremgangsmåden')
            if not r.get('ingredienser'): fejl.append(f'{h} har ingen ingredienser'); continue
            if r.get('pris_i_alt', 0) > MAX_RET_PRIS: fejl.append(f"{h} koster over {MAX_RET_PRIS} kr for hele retten ({r.get('pris_i_alt')} kr) – fjern eller lav den billigere")
            elif not (15 <= r.get('pris_i_alt', 0) <= MAX_RET_PRIS): advarsler.append(f"{h} har mærkelig pris: {r.get('pris_i_alt')} kr (hele retten)")
            ikke_basis = [i for i in r['ingredienser'] if not i.get('basisvare')]
            if not any(i.get('tilbud') for i in ikke_basis): fejl.append(f'{h} bruger ikke ét eneste tilbud')
            for i in r['ingredienser']:
                for t in i.get('tilbud') or []:
                    if t not in b['tilbud']: fejl.append(f"{h}: ingrediensen '{i['navn']}' peger på et tilbud ({t}), der ikke findes i butikkens aviser")
                if i.get('tilbud') and not (i.get('ty') or i.get('typ')): uden_ty.setdefault(kode, set()).add(i['navn'])
            # navnet må ikke love en hovedingrediens, retten ikke har
            ing_tekst = ' '.join(i['navn'].lower() for i in r['ingredienser'])
            for ord_ in ('svinemørbrad', 'andebryst', 'laks', 'torsk', 'kylling', 'hakket'):
                if ord_ == 'svinemørbrad' and re.search(r'mørbrad af (?:dansk )?(?:gris|svin)|grisemørbrad', ing_tekst): continue  # samme vare under butikkens eget navn
                if ord_ in r['navn'].lower() and ord_ not in ing_tekst and not (ord_ == 'hakket' and 'hak' in ing_tekst):
                    advarsler.append(f"{h}: navnet nævner '{ord_}', men det står ikke på ingredienslisten")
    # Billeder kan ikke laves i skyen (nøglen findes kun på ejerens pc) – derfor en advarsel, ikke en fejl. Den, der laver billeder lokalt, skal rydde den.
    for kode, L in uden_billede.items():
        advarsler.append(f"{kode}: {len(L)} retter mangler billede (kræver lokal billeder.py): " + '; '.join(L[:3]) + (' …' if len(L) > 3 else ''))
    if salat_uden_maet:
        advarsler.append(f"{len(salat_uden_maet)} salatretter har intet mættende tilbehør (kartofler, ris, pasta, brød …) og er måske frokost, ikke aftensmad: " + '; '.join(sorted(salat_uden_maet)))
    for kode, S in uden_ty.items():
        if len(S) > 15: advarsler.append(f"{kode}: {len(S)} ingredienser med tilbud mangler typeoplysning (ty) – indkøbslisten kan vise hele tilbudsgruppen: " + ', '.join(sorted(S)[:5]) + ' …')
    ok.append(f'{tot} butiksretter tjekket')

# ---------- 3. Biblioteksopskrifter ----------
if opskr:
    ider = [o['id'] for o in opskr['opskrifter']]
    if len(ider) != len(set(ider)): fejl.append('opskrifter.json har dobbelte id')
    for o in opskr['opskrifter']:
        if SOED.search(o['navn']) or FROKOST.search(o['navn']): fejl.append(f"opskrift '{o['navn']}' er ikke aftensmad")
        if not o.get('billede') or not os.path.exists(os.path.join(ROD, o['billede'])): fejl.append(f"opskrift '{o['navn']}' mangler billede")
    ok.append(f'{len(ider)} biblioteksopskrifter tjekket')

# ---------- 3b. Opskriftssider (SEO): hver opskrift skal have en side, gyldig Recipe-JSON-LD og stå i sitemap ----------
if opskr:
    try:
        sitemap = laes('sitemap.xml')
        mangler_side, mangler_sitemap, ugyldig, gammel_tekst = [], [], [], []
        for o in opskr['opskrifter']:
            sl = re.sub(r'[^a-z0-9]+', '-', o['navn'].lower().replace('æ', 'ae').replace('ø', 'oe').replace('å', 'aa')).strip('-')[:90]
            sti = f'opskrift/{sl}/index.html'
            if not os.path.exists(os.path.join(ROD, sti)): mangler_side.append(o['navn']); continue
            if f'/opskrift/{sl}/' not in sitemap: mangler_sitemap.append(o['navn'])
            blokke = re.findall(r'<script type="application/ld\+json">(.*?)</script>', laes(sti), re.S)
            if '<h2>Lav den af ugens tilbud</h2>' not in laes(sti) or 'Hvad koster den i denne uge' in laes(sti): gammel_tekst.append(o['navn'])
            try:
                r = [json.loads(b) for b in blokke if '"Recipe"' in b][0]
                if not (r.get('recipeIngredient') and r.get('recipeInstructions') and r.get('name')): ugyldig.append(o['navn'])
            except Exception:  # noqa: BLE001
                ugyldig.append(o['navn'])
        # Sider skal svare til opskrifter.json (samme ingredienser og trin som byg_sider.py ville skrive), og mapper uden opskrift er forældreløse
        sys.path.insert(0, os.path.join(ROD, 'scripts'))
        import byg_sider
        forkert, ens = [], set()
        for o in opskr['opskrifter']:
            sl = byg_sider.slug(o['navn']); ens.add(sl)
            sti = f'opskrift/{sl}/index.html'
            if not os.path.exists(os.path.join(ROD, sti)): continue
            try:
                r = [json.loads(b) for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', laes(sti), re.S) if '"Recipe"' in b][0]
                if r.get('recipeIngredient') != [byg_sider.ingrediens(i) for i in o['ingredienser']] or [t.get('text') for t in r.get('recipeInstructions', [])] != list(o['fremgangsmaade']):
                    forkert.append(o['navn'])
            except Exception:  # noqa: BLE001
                pass  # ugyldig JSON-LD meldes ovenfor
        foraeldrelose = sorted(m for m in os.listdir(os.path.join(ROD, 'opskrift')) if os.path.isdir(os.path.join(ROD, 'opskrift', m)) and m not in ens) if os.path.isdir(os.path.join(ROD, 'opskrift')) else []
        if forkert: fejl.append(f'{len(forkert)} opskriftssider svarer ikke til opskrifter.json (kør scripts/byg_sider.py): ' + '; '.join(forkert[:3]))
        if foraeldrelose: fejl.append(f'{len(foraeldrelose)} mapper i opskrift/ uden opskrift (kør scripts/byg_sider.py): ' + '; '.join(foraeldrelose[:3]))
        if mangler_side: fejl.append(f'{len(mangler_side)} opskrifter mangler opskriftsside (kør scripts/byg_sider.py): ' + '; '.join(mangler_side[:3]))
        if mangler_sitemap: fejl.append(f'{len(mangler_sitemap)} opskriftssider mangler i sitemap.xml: ' + '; '.join(mangler_sitemap[:3]))
        if gammel_tekst: fejl.append(f'{len(gammel_tekst)} opskriftssider har ikke den ærlige tilbudsblok (kør scripts/byg_sider.py): ' + '; '.join(gammel_tekst[:3]))
        if ugyldig: fejl.append(f'{len(ugyldig)} opskriftssider har ugyldig Recipe-JSON-LD: ' + '; '.join(ugyldig[:3]))
        # Interne links (SEO): forsiden -> oversigten, hver opskriftsside -> forsiden og oversigten, robots.txt -> sitemap
        uden_links = []
        for o in opskr['opskrifter']:
            sti = f'opskrift/{byg_sider.slug(o["navn"])}/index.html'
            if not os.path.exists(os.path.join(ROD, sti)): continue
            t = laes(sti)
            if not ('class="spor"' in t and 'href="/"' in t and 'href="/opskrifter/"' in t): uden_links.append(o['navn'])
        if uden_links: fejl.append(f'{len(uden_links)} opskriftssider mangler brødkrumme/link til forsiden eller /opskrifter/ (kør scripts/byg_sider.py): ' + '; '.join(uden_links[:3]))
        if 'href="/opskrifter/"' not in laes('index.html'): fejl.append('forsiden linker ikke til /opskrifter/')
        if not re.search(r'(?im)^Sitemap:\s*https?://\S+/sitemap\.xml\s*$', laes('robots.txt')): fejl.append('robots.txt mangler Sitemap-linjen')
        # SEO: titel højst 60 tegn, beskrivelse 70-160 tegn, ingen dubletter (opskriftssider)
        titler, beskrs, seo_fejl = {}, {}, []
        for m in sorted(os.listdir(os.path.join(ROD, 'opskrift'))):
            sti = f'opskrift/{m}/index.html'
            if not os.path.exists(os.path.join(ROD, sti)): continue
            h = laes(sti)
            mt, mb = re.search(r'<title>(.*?)</title>', h), re.search(r'<meta name="description" content="(.*?)">', h)
            if not mt or not mb: seo_fejl.append(f'{m}: mangler title eller description'); continue
            if len(mt.group(1)) > 60: seo_fejl.append(f'{m}: titel {len(mt.group(1))} tegn (højst 60)')
            if not 70 <= len(mb.group(1)) <= 160: seo_fejl.append(f'{m}: beskrivelse {len(mb.group(1))} tegn (70-160)')
            if titler.setdefault(mt.group(1), m) != m: seo_fejl.append(f'{m}: samme titel som {titler[mt.group(1)]}')
            if beskrs.setdefault(mb.group(1), m) != m: seo_fejl.append(f'{m}: samme beskrivelse som {beskrs[mb.group(1)]}')
        # Print-stil: alle opskriftssider har @media print og "ikke-print"-omslaget (se scripts/tests/print_browser.py)
        uden_print = [m for m in sorted(os.listdir(os.path.join(ROD, 'opskrift'))) if os.path.exists(os.path.join(ROD, 'opskrift', m, 'index.html')) and not ('@media print' in laes(f'opskrift/{m}/index.html') and 'class="ikke-print"' in laes(f'opskrift/{m}/index.html') and 'class="kun-print"' in laes(f'opskrift/{m}/index.html'))]
        if uden_print: fejl.append(f'{len(uden_print)} opskriftssider mangler print-stilen (kør scripts/byg_sider.py): ' + '; '.join(uden_print[:3]))
        if seo_fejl: fejl.append(f'{len(seo_fejl)} opskriftssider med dårlig titel/beskrivelse (kør scripts/byg_sider.py): ' + '; '.join(seo_fejl[:3]))
        if not (mangler_side or mangler_sitemap or ugyldig or gammel_tekst or forkert or foraeldrelose or uden_links or seo_fejl or uden_print): ok.append(f'{len(opskr["opskrifter"])} opskriftssider i orden')
        # Ærlig lastmod (SEO): hver adresse i sitemap har en gyldig dato, ikke i fremtiden, ikke alle ens; Recipe.dateModified er samme dato som siden har i sitemap
        import datetime as _dt
        lm = re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]*)</lastmod>', sitemap)
        antal_url = len(re.findall(r'<loc>', sitemap))
        lm_fejl = []
        if len(lm) != antal_url: lm_fejl.append(f'{antal_url - len(lm)} adresser i sitemap.xml mangler <lastmod>')
        for u, d in lm:
            try:
                if _dt.date.fromisoformat(d).isoformat() != d or _dt.date.fromisoformat(d) > _dt.date.today() + _dt.timedelta(days=1): lm_fejl.append(f'{u}: lastmod {d} er i fremtiden')
            except ValueError:
                lm_fejl.append(f'{u}: lastmod "{d}" er ikke ÅÅÅÅ-MM-DD')
        if len(lm) > 10 and len({d for _, d in lm}) < 2: lm_fejl.append('alle lastmod-datoer er ens (de skal være sidens ægte ændringsdato, se sider_datoer.json)')
        for u, d in lm:
            if '/opskrift/' in u:
                sti = u.split('.dk', 1)[1].strip('/') + '/index.html'
                if os.path.exists(os.path.join(ROD, sti)):
                    md = re.search(r'"dateModified":"([^"]*)"', laes(sti))
                    if not md or md.group(1) != d: lm_fejl.append(f'{sti}: dateModified {md.group(1) if md else "mangler"} passer ikke til sitemap ({d})')
        if lm_fejl: fejl.append(f'{len(lm_fejl)} fejl i lastmod/dateModified (kør scripts/byg_sider.py): ' + '; '.join(lm_fejl[:3]))
        elif lm: ok.append(f'lastmod på alle {len(lm)} adresser og dateModified på opskriftssiderne i orden')
    except FileNotFoundError:
        fejl.append('sitemap.xml mangler')

# ---------- 4. Næring og tilbudsliste skal høre til de aktuelle retter ----------
if retter and data['naering.json']:
    n = data['naering.json']
    manglende = [r['id'] for b in retter['butikker'].values() for r in b['retter'] if r['id'] not in n]
    if len(manglende) > 5: advarsler.append(f'naering.json mangler tal for {len(manglende)} retter – kør byg_opskrifter.py')
if data['tilbudsliste.json'] and not data['tilbudsliste.json'].get('grupper'): fejl.append('tilbudsliste.json har ingen grupper')

# ---------- 5. Billeder: størrelse og forladte filer ----------
brugt = set()
for b in (retter or {}).get('butikker', {}).values():
    brugt |= {os.path.basename(r.get('billede', '')) for r in b['retter']}
brugt |= {os.path.basename(o.get('billede', '')) for o in (opskr or {}).get('opskrifter', [])}
store = [f for f in glob.glob(os.path.join(ROD, 'billeder', '*.jpg')) if os.path.getsize(f) > 160_000]
if store: advarsler.append(f'{len(store)} billeder er over 160 KB (langsom mobil): ' + ', '.join(os.path.basename(f) for f in store[:3]))
forladte = [os.path.basename(f) for f in glob.glob(os.path.join(ROD, 'billeder', '*.jpg')) if os.path.basename(f) not in brugt]
if len(forladte) > 60: advarsler.append(f'{len(forladte)} billeder bruges ikke af nogen ret (kan ryddes)')

# ---------- 6. Sitens filer ----------
sw = laes('sw.js')
if not re.search(r"const VERSION = 'v\d+'", sw): fejl.append('sw.js mangler VERSION')
for fil in ['index.html', 'kategorier.js', 'pris.js', 'varer.js', 'sw.js', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml']:
    if not os.path.exists(os.path.join(ROD, fil)): fejl.append(f'{fil} mangler')
if os.path.getsize(os.path.join(ROD, 'retter.json')) > 3_000_000: advarsler.append('retter.json er over 3 MB (langsom første indlæsning)')

# JavaScript-syntaks (kun hvis node findes – i skyen kan det mangle)
node = shutil.which('node')
if node:
    import tempfile
    html = laes('index.html')
    # kun rigtig JavaScript: spring JSON-LD og andre data-blokke (type=application/ld+json mv.) over
    scripts = [s for attr, s in re.findall(r'<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>', html, re.S)
               if not re.search(r'type\s*=\s*["\']?(?!module|text/javascript|application/javascript)[^"\'\s>]+', attr)]
    with tempfile.TemporaryDirectory() as tmp:
        emner = [(f'index.html #{i + 1}', s) for i, s in enumerate(scripts) if s.strip()] + [(f, laes(f)) for f in ['kategorier.js', 'pris.js', 'varer.js', 'sw.js']]
        for navn, kode in emner:
            sti = os.path.join(tmp, 'x.js')
            open(sti, 'w', encoding='utf-8').write(kode)
            p = subprocess.run([node, '--check', sti], capture_output=True, text=True)
            if p.returncode: fejl.append(f'JavaScript-fejl i {navn}: {p.stderr.strip().splitlines()[0] if p.stderr.strip() else "?"}')
    ok.append('JavaScript-syntaks tjekket med node')
else:
    advarsler.append('node findes ikke her – JavaScript-syntaksen er IKKE tjekket (kør kontrollen lokalt før udgivelse af kodeændringer)')

# ---------- 7. Opskrifternes egne tjek (rå kød uden tilberedning mv.) ----------
p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tjek_opskrifter.py')], capture_output=True, text=True, encoding='utf-8', errors='replace')
if p.returncode: fejl.append('tjek_opskrifter.py fandt rå-fejl:\n' + '\n'.join(p.stdout.strip().splitlines()[-12:]))
else: ok.append('tjek_opskrifter.py bestået')

# ---------- 7a. 20 %-reglen mod fejlkoblinger (scripts/tests/daekning.py) ----------
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'daekning.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'daekning.py')], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=120)
    if p.returncode: fejl.append('Test af 20 %-reglen fejlede: ' + (p.stdout + p.stderr).strip()[:400])
    else: ok.append('20 %-reglen bestået')

# ---------- 7a2. Selve byggeren stopper ved fejlkobling (scripts/tests/byggertest.py) ----------
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'byggertest.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'byggertest.py')], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=180)
    if p.returncode: fejl.append('Test af byggeren fejlede: ' + (p.stdout + p.stderr).strip()[:400])
    else: ok.append('byggertest bestået')

# ---------- 7b. Budget i ugeforslaget (node, samme datakopi; se scripts/tests/budget.js) ----------
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'budget.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'budget.js'), ROD, os.path.join(ROD, 'scripts', 'tests', 'fixtur')], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    if p.returncode: fejl.append('Test af budget fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[:12]))
    else: ok.append('budget bestået')

# ---------- 7c. Pris-loft i "Vælg selv": ingen ret, som pool() viser (også biblioteksopskrifter), over 450 kr (node, LIVE data; se scripts/tests/pool_pris.js) ----------
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'pool_pris.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'pool_pris.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    if p.returncode: fejl.append('Pris-loftet i "Vælg selv" (pool_pris.js) fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[:12]))
    else:
        ok.append('"Vælg selv" har ingen ret over 450 kr (også biblioteksretter) bestået')
        advarsler.extend(l[len('ADVARSEL: '):] for l in p.stdout.splitlines() if l.startswith('ADVARSEL: '))  # retter holdt ude af loftet, med navn og pris
        # Rød-hold: en konstrueret dyr ret skal holdes ude (--kunstig), og uden loftet i koden skal testen FEJLE (--uden-loft)
        pj = os.path.join(ROD, 'scripts', 'tests', 'pool_pris.js')
        for flag, forvent in (('--kunstig', 0), ('--uden-loft', 1)):
            q = subprocess.run([shutil.which('node'), pj, ROD, flag], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
            if q.returncode != forvent: fejl.append(f'Pris-loftets rød-hold ({flag}) gav exit {q.returncode}, forventede {forvent}:' + chr(10) + chr(10).join((q.stdout + q.stderr).strip().splitlines()[:6]))
            elif flag == '--uden-loft' and not re.search(r'FEJL:.*over 450 kr', q.stdout): fejl.append('Pris-loftets rød-hold (--uden-loft) fejlede uden at fange en ret over 450 kr (nedbrud, ikke en fanget fejl):' + chr(10) + chr(10).join((q.stdout + q.stderr).strip().splitlines()[:6]))
elif os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'pool_pris.js')):
    advarsler.append('node findes ikke her – pris-loftet i "Vælg selv" er IKKE kørt')

# ---------- 7b2. Måling: bliver ugeforslaget dyrere, når en billig ret kommer til? (kun advarsel; scripts/tests/monotoni.py) ----------
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'monotoni.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'monotoni.py'), '--selvtest'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    if p.returncode: fejl.append('Målerens selvtest (monotoni.py) fejlede: ' + p.stdout.strip()[:300])
    elif shutil.which('node'):
        p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'monotoni.py'), '--stille'], capture_output=True, text=True, encoding='utf-8', errors='replace')
        linje = (p.stdout.strip().splitlines() or ['MONOTONI: IKKE MÅLT'])[-1]
        if 'INGEN STIGNING' in linje: ok.append('monotoni-måling uden stigning')
        else: advarsler.append(linje + ' – se python -I scripts/tests/monotoni.py')

# ---------- 8. Regressionstest af pris, indkøbsliste og ugeforslag (node, gemt datakopi, se scripts/tests/regression.py) ----------
if shutil.which('node'):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'regression.py')], capture_output=True, text=True, encoding='utf-8', errors='replace')
    if p.returncode: fejl.append('Regressionstesten (regression.py) fejlede:\n' + '\n'.join(p.stdout.strip().splitlines()[:12]))
    else: ok.append('regressionstest bestået (pris, indkøbsliste, ugeforslag)')
else:
    advarsler.append('node findes ikke her – regressionstesten er IKKE kørt')

# ---------- 9. Sammenlign butikker (node, samme datakopi; se scripts/tests/sammenlign.js) og i Chromium (scripts/tests/sammenlign_browser.py) ----------
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'sammenlign.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'sammenlign.js'), ROD, os.path.join(ROD, 'scripts', 'tests', 'fixtur')], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    if p.returncode: fejl.append('Test af sammenlign butikker fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[:12]))
    else: ok.append('sammenlign butikker bestået (' + (p.stdout.strip().splitlines() or [''])[-1].split('fingeraftryk ')[-1].rstrip(')') + ')')
elif os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'sammenlign.js')):
    advarsler.append('node findes ikke her – testen af sammenlign butikker er IKKE kørt')
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'sammenlign_browser.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'sammenlign_browser.py'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke her – browsertesten af sammenlign butikker er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af sammenlign butikker fejlede:' + chr(10) + chr(10).join(p.stdout.strip().splitlines()[-12:]))
    else: ok.append('sammenlign butikker i Chromium bestået')
# ---------- 9b. "Gode tilbud"-grupperne: korte titler og foldning til 4 rækker (node; se scripts/tests/tilbudsgrupper.js) ----------
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'tilbudsgrupper.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'tilbudsgrupper.js'), ROD, os.path.join(ROD, 'scripts', 'tests', 'fixtur')], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    if p.returncode: fejl.append('Test af gode tilbud-grupperne fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[:12]))
    else: ok.append('gode tilbud-grupperne bestået (' + (p.stdout.strip().splitlines() or [''])[-1][:60] + ')')
elif os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'tilbudsgrupper.js')):
    advarsler.append('node findes ikke her – testen af gode tilbud-grupperne er IKKE kørt')
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'sidefod_browser.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'sidefod_browser.py'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke her – browsertesten af sidefoden er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af sidefoden fejlede:' + chr(10) + chr(10).join(p.stdout.strip().splitlines()[-12:]))
    else: ok.append('sidefod i Chromium bestået')

if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'print_browser.py')):
    p = subprocess.run([sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'print_browser.py'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke her – browsertesten af print-stilen på opskriftssiderne er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af print-stilen fejlede:' + chr(10) + chr(10).join(p.stdout.strip().splitlines()[-12:]))
    else: ok.append('print-stil på opskriftssider i Chromium bestået')

# Søgning i "Vælg selv" i Chromium: den fulde test (soeg_browser.js, node-Playwright) og kerne-testen (soeg_browser.py, Python-Playwright, som GitHub-miljøet har).
soeg_koert, soeg_kandidater = False, []
if os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'soeg_browser.py')):
    soeg_kandidater.append(('Python', [sys.executable, '-I', os.path.join(ROD, 'scripts', 'tests', 'soeg_browser.py'), ROD]))
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'soeg_browser.js')):
    soeg_kandidater.append(('node', [shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'soeg_browser.js'), ROD]))
for navn, kmd in soeg_kandidater:
    p = subprocess.run(kmd, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: continue
    soeg_koert = True
    for l in p.stdout.splitlines():
        if l.startswith('ADVARSEL: ') and l[10:] not in advarsler: advarsler.append(l[10:])
    if p.returncode: fejl.append(f'Browsertest af søgning i Vælg selv ({navn}) fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append(f'søgning i Vælg selv i Chromium bestået ({navn})')
if soeg_kandidater and not soeg_koert:
    advarsler.append('Playwright/Chromium findes ikke her (hverken Python eller node) – browsertesten af søgning i Vælg selv er IKKE kørt')

# "Nye tilbud siden sidst" i Chromium (nyt_browser.js, node-Playwright)
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'nyt_browser.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'nyt_browser.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke i node her – browsertesten af "Nye tilbud siden sidst" er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af "Nye tilbud siden sidst" fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append('nye tilbud siden sidst i Chromium bestået')
else:
    advarsler.append('node findes ikke her – browsertesten af "Nye tilbud siden sidst" er IKKE kørt')

# Banneret "Du ser en gemt kopi" i Chromium (gemt_kopi_browser.js, node-Playwright): vises kun ved gemt kopi, forsvinder efter "Prøv igen"
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'gemt_kopi_browser.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'gemt_kopi_browser.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke i node her – browsertesten af banneret "Du ser en gemt kopi" er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af banneret "Du ser en gemt kopi" fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append('banneret "Du ser en gemt kopi" i Chromium bestået')
else:
    advarsler.append('node findes ikke her – browsertesten af banneret "Du ser en gemt kopi" er IKKE kørt')

# "Gode tilbud"-grupperne: rækkefølgen i en åben gruppe ændres ikke ved afkrydsning (gruppe_browser.js, node-Playwright)
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'gruppe_browser.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'gruppe_browser.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke i node her – browsertesten af "Gode tilbud"-grupperne er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af "Gode tilbud"-grupperne fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append('gode tilbud-grupperne i Chromium bestået')
else:
    advarsler.append('node findes ikke her – browsertesten af "Gode tilbud"-grupperne er IKKE kørt')

# Favoritter i "Vælg selv": stjerne, filter, huskes, blokeret lager (favoritter_browser.js, node-Playwright)
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'favoritter_browser.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'favoritter_browser.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke i node her – browsertesten af favoritter er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af favoritter fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append('favoritter i Chromium bestået')
else:
    advarsler.append('node findes ikke her – browsertesten af favoritter er IKKE kørt')

# Tryk-flader på mobil: Byt, Spis ude, liste-ikon og butiksfelter mindst 44 px (tryk_browser.js, node-Playwright)
if shutil.which('node') and os.path.exists(os.path.join(ROD, 'scripts', 'tests', 'tryk_browser.js')):
    p = subprocess.run([shutil.which('node'), os.path.join(ROD, 'scripts', 'tests', 'tryk_browser.js'), ROD], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    if p.returncode == 3: advarsler.append('Playwright/Chromium findes ikke i node her – browsertesten af tryk-flader er IKKE kørt')
    elif p.returncode: fejl.append('Browsertest af tryk-flader fejlede:' + chr(10) + chr(10).join((p.stdout + p.stderr).strip().splitlines()[-12:]))
    else: ok.append('tryk-flader på mobil i Chromium bestået')
else:
    advarsler.append('node findes ikke her – browsertesten af tryk-flader er IKKE kørt')

# ---------- 9c. Kort og indkøbsliste skal vise samme andelår (Kvickly-42, 2026-12-23) ----------
# Retskortet regner med de tilbud, retten selv er koblet til (retter.json); indkøbslisten vælger blandt ALLE butikkens tilbud af typen
# (opskrifter.json: typer + tilbud). Står et andelårstilbud fra butikken i typelisten, men ikke på rettens andelår-ingrediens, viser kortet
# normalpris, mens listen køber tilbuddet til en anden pris.
if retter and opskr:
    _tid = set(opskr.get('typer', {}).get('andelaar', []))
    _kl = []
    for _b, _bd in retter['butikker'].items():
        _bt = {t for t in _tid if opskr['tilbud'].get(t, {}).get('butik') == _b}
        for _r in _bd['retter']:
            for _i in _r['ingredienser']:
                if 'andelaar' in (_i.get('ty') or []) and not _i.get('basisvare') and _bt and not (set(_i.get('tilbud') or []) & _bt):
                    _kl.append(f"{_r['id']} ({', '.join(sorted(_bt))})")
    if _kl: fejl.append(f'{len(_kl)} andelårsretter er ikke koblet til butikkens andelårstilbud, så kort og indkøbsliste viser forskellig vare/pris (kobl tilbuddet i scripts/retter/<butik>.json): ' + '; '.join(_kl[:6]))
    else: ok.append('kort og liste viser samme andelår (9c)')

# ---------- 10. regression.py skal vise selve fejlbeskeden, ikke kildekodelinjen ved synkron throw ----------
sys.path.insert(0, os.path.join(ROD, 'scripts', 'tests'))
import regression as _reg
_syn = "/x/index.html:43\nif (scripts.length !== 1) throw new Error('forventede ét script, fandt ' + scripts.length);\n                       ^\n\nError: forventede ét script, fandt 2\n    at foo (/x.js:1:1)\n\nNode.js v20.1.0"
if _reg.fejltekst(_syn) != 'Error: forventede ét script, fandt 2': fejl.append('regression.py fejltekst() viser ikke selve fejlbeskeden ved synkron throw: ' + _reg.fejltekst(_syn))
elif _reg.fejltekst('FEJL: x\nNode.js v20') != 'FEJL: x' or _reg.fejltekst('boom\nNode.js v20') != 'boom': fejl.append('regression.py fejltekst() svigter ved FEJL:-linje eller almindelig tekst')
else: ok.append('regression.py viser læselig fejltekst')

# ---------- 11. Forsiden: præcis én synlig <h1> med søgeord, logoet er ikke en overskrift, <noscript> linker til opskrifterne ----------
_idx = laes('index.html')
_h1 = re.findall(r'<h1[^>]*>(.*?)</h1>', _idx, re.S)
_h1_tekst = [re.sub(r'<[^>]+>', '', h).strip() for h in _h1]
if len(_h1) != 1 or len(_h1_tekst[0]) < 10: fejl.append('index.html skal have præcis én <h1> med synlig tekst (fandt ' + str(len(_h1)) + ')')
elif 'aria-label' in re.search(r'<h1[^>]*>', _idx).group(0) or 'display:none' in re.search(r'<h1[^>]*>', _idx).group(0): fejl.append('index.html: <h1> må ikke skjules eller erstattes af aria-label')
elif not re.search(r'<noscript>.*?href="/opskrifter/".*?</noscript>', _idx, re.S): fejl.append('index.html: <noscript> skal linke til /opskrifter/')
else: ok.append('forsidens <h1> og <noscript> i orden')
# Butikstallet er 9 (Ejeren 2026-12-23): ingen tekst om forsiden må nævne et andet tal
_tal = set()
for _f in ('index.html', 'manifest.webmanifest'):
    _tal |= set(re.findall(r'(\d+) supermarkeder', laes(_f)))
if _tal - {'9'}: fejl.append('forside/manifest nævner et andet butikstal end 9: ' + ', '.join(sorted(_tal - {'9'})))
else: ok.append('butikstallet er 9 i forside og manifest')

# ---------- 12. Tilgængeligt navn: aria-label på en knap med synlig tekst skal begynde med den tekst (WCAG 2.5.3) ----------
_knapper = re.findall(r'<button\b([^>]*)>(.*?)</button>', _idx, re.S)
_dårlige = []
for _attr, _inde in _knapper:
    _m = re.search(r'aria-label="([^"]*)"', _attr)
    _syn = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', re.sub(r'\$\{\s*ikon\([^)]*\)\s*\}', '', _inde))).strip().lower()
    if not _m or not re.search(r'[a-zæøå]', _syn) or '${' in _syn or '&' in _syn: continue  # ren symbolknap (×, −, +) har ingen synlig tekst at matche
    if not _m.group(1).lower().startswith(_syn): _dårlige.append(_syn + ' -> ' + _m.group(1))
if _dårlige: fejl.append('index.html: aria-label begynder ikke med den synlige knaptekst: ' + '; '.join(_dårlige[:5]))
elif not any('spis ude' in a.lower() for a, _ in _knapper): fejl.append('index.html: knappen "Spis ude" blev ikke fundet (kontrol 12)')
else: ok.append('knapper med synlig tekst har tilgængeligt navn, der begynder med teksten')

print('OK:      ' + '; '.join(ok))
for a in advarsler[:40]: print('ADVARSEL:', a)
if len(advarsler) > 40: print(f'… og {len(advarsler) - 40} flere advarsler')
for f in fejl[:60]: print('FEJL:    ', f)
if len(fejl) > 60: print(f'… og {len(fejl) - 60} flere fejl')
print(f'\nRESULTAT: {"BESTÅET" if not fejl else "FEJLET"} ({len(fejl)} fejl, {len(advarsler)} advarsler)')
sys.exit(1 if fejl else 0)
