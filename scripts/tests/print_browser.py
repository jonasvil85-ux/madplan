"""Browsertest af print-stilen på opskriftssiderne (Chromium, Playwright) mod en LOKAL kopi af repoet.

Måler på tre opskrifter (lyst og mørkt farveskema): med print-emulering er topbjælke, brødkrumme, sidefod og "ikke-print"-afsnittet
skjult, h1/ingredienser/fremgangsmåde synlige, teksten sort på hvidt (også i mørk tilstand), ingredienslisten deles ikke,
og PDF'en (A4) er højst 3 sider. På skærmen er alt synligt som før og kildelinjen skjult.
Kør:  python -I scripts/tests/print_browser.py [rodmappe]
Afslutter med 0 (bestået), 1 (fejl) eller 3 (Playwright/Chromium findes ikke her: testen er IKKE kørt).
"""
import functools, http.server, os, re, sys, threading

sys.stdout.reconfigure(encoding='utf-8')
ROD = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print('IKKE KØRT: Playwright findes ikke her (pip install playwright && playwright install chromium)')
    sys.exit(3)

class Stille(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

mapper = sorted(d for d in os.listdir(os.path.join(ROD, 'opskrift')) if os.path.exists(os.path.join(ROD, 'opskrift', d, 'index.html')))
valgte = [mapper[0], mapper[len(mapper) // 2], mapper[-1]]
JS = """() => { const v = s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0; };
  const farve = e => getComputedStyle(e).color;
  return { top: v('.top'), spor: v('.spor'), fod: v('footer'), ikkePrint: v('.ikke-print'), knap: [...document.querySelectorAll('.knap')].some(e => getComputedStyle(e).display !== 'none'),
    h1: v('h1'), ing: v('ul.ing'), trin: v('ol.trin'), kilde: v('.kun-print'),
    h1Farve: farve(document.querySelector('h1')), ingFarve: farve(document.querySelector('ul.ing li')), bg: getComputedStyle(document.body).backgroundColor,
    kortBryd: getComputedStyle(document.querySelector('.kort')).breakInside, vandret: document.documentElement.scrollWidth > innerWidth }; }"""
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Stille, directory=ROD))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}'
fejl = []
try:
    with sync_playwright() as p:
        try:
            b = p.chromium.launch()
        except Exception as e:
            print('IKKE KØRT: Chromium kunne ikke startes:', str(e).splitlines()[0])
            sys.exit(3)
        for m in valgte:
            for skema in ('light', 'dark'):
                ctx = b.new_context(viewport={'width': 390, 'height': 844}, color_scheme=skema)
                side = ctx.new_page()
                side.route('**/*', lambda r: r.abort() if not r.request.url.startswith(url) else r.continue_())
                side.goto(f'{url}/opskrift/{m}/')
                s = side.evaluate(JS)
                if s['kilde'] or not (s['top'] and s['spor'] and s['fod'] and s['ikkePrint'] and s['h1'] and s['ing'] and s['trin']):
                    fejl.append(f'{m} ({skema}) skærm: noget mangler eller kildelinjen er synlig: {s}')
                if s['vandret']: fejl.append(f'{m} ({skema}) skærm: vandret scroll')
                side.emulate_media(media='print')
                s = side.evaluate(JS)
                if s['top'] or s['spor'] or s['fod'] or s['ikkePrint'] or s['knap']: fejl.append(f'{m} ({skema}) print: navigation/knap/relaterede retter er ikke skjult: {s}')
                if not (s['h1'] and s['ing'] and s['trin'] and s['kilde']): fejl.append(f'{m} ({skema}) print: titel, ingredienser, fremgangsmåde eller kildelinje mangler: {s}')
                if s['h1Farve'] != 'rgb(0, 0, 0)' or s['ingFarve'] != 'rgb(0, 0, 0)' or s['bg'] != 'rgb(255, 255, 255)':
                    fejl.append(f'{m} ({skema}) print: ikke sort på hvidt: {s["h1Farve"]} / {s["ingFarve"]} / {s["bg"]}')
                if s['kortBryd'] != 'avoid': fejl.append(f'{m} ({skema}) print: ingredienslisten må ikke deles (break-inside {s["kortBryd"]})')
                if skema == 'light':
                    pdf = side.pdf(format='A4', prefer_css_page_size=True)
                    sider = len(re.findall(rb'/Type\s*/Page[^s]', pdf))
                    if sider > 3: fejl.append(f'{m}: PDF er {sider} sider (højst 3)')
                ctx.close()
        b.close()
finally:
    srv.shutdown()
for f in fejl[:30]: print('FEJL:', f)
print('PRINT I BROWSER:', 'BESTÅET' if not fejl else f'FEJLET ({len(fejl)} fejl)')
sys.exit(1 if fejl else 0)
