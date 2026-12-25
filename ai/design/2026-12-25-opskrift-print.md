# Design: Opskriftssider – ren print-stil (Ejer/SEO 2026-12-24, hypotese)

Krav: `scripts/byg_sider.py` skriver en `@media print`-regel på opskriftssiderne, der skjuler topmenu, relaterede retter og knapper og viser titel, billede, ingredienser og fremgangsmåde læseligt på A4 uden at skære tekst over.

## Sådan ser siden ud i dag (STIL i scripts/byg_sider.py, linje 63–98; skærmbilleder af opskriftssider findes ikke i Browser-QA, så jeg har læst markup og CSS, ikke set dem)
- Rækkefølge: topbjælke (logo + "Alle opskrifter") → brødkrumme → titel → beskrivelse → billede (4:3, hele bredden) → pille-række (tid, 4 personer, køkken) → "Ingredienser til 4 personer" (hvidt kort, én ingrediens pr. linje) → "Sådan gør du" (nummereret liste) → evt. "Næring" → "Lav den af ugens tilbud" (tekst + orange knap) → "Flere opskrifter i samme stil" (fire billedkort) → sidefod.
- Ingen `@media print`. Udskrives siden i dag: fuld bredde baggrund, orange knap, fire billedkort (spilder papir), billedet fylder ca. halv side, og et listepunkt kan blive revet over to sider.
- **Hypotese, ikke målt:** at nogen printer. Derfor skal løsningen være lille.

## To meget forskellige løsninger
**A. Kun skjul:** skjul topbjælke, brødkrumme, knap, relaterede retter og sidefod; ellers uændret. Mindst, men billedet æder stadig halvdelen af første side.
**B. Køkkenark (valgt):** skjul det samme, og gør siden til et kompakt ark: billedet lille (ikke fuld bredde), ingredienser og fremgangsmåde side om side er ikke nødvendigt – blot i naturlig rækkefølge, men med sort tekst, ingen baggrunde, sidebrud-regler og en lille kildelinje nederst.

**Valg: B**, fordi formålet er at stå i køkkenet med papiret: ingredienserne skal ses uden at vende siden, og tekst må ikke klippes. A løser ikke det praktiske.

## Detaljer (alt i én `@media print`-blok i `STIL`, A4)

### Skjules (`display: none`)
`.top` (topbjælke), `.spor` (brødkrumme), `.knap` (alle knapper), `footer`, og to sektioner: "Lav den af ugens tilbud" og "Flere opskrifter i samme stil". De to sidste har i dag ingen klasse. **Forslag til markup (kun byg_sider.py):** pak dem ind i `<div class="ikke-print">…</div>` (afsnit-overskrift + tekst + knap, og `<h2>` + `ul.net`). Alternativt `section class="ikke-print"`. Udvikleren vælger; ingen anden indholdsændring.

### Vises
Titel (h1), beskrivelsen, billedet, pille-rækken, ingredienser, fremgangsmåde, evt. næring (en kort tekst, må gerne med; den er lille).

### Typografi og farver (print)
- `@page { size: A4; margin: 15mm }`.
- `body { background: #fff; color: #000; font-size: 11.5pt; line-height: 1.45 }`. Ingen mørk tilstand på papir: `prefers-color-scheme: dark` må ikke gælde, så print-blokken sætter alle tokens eksplicit til sort/hvid (`--bg:#fff; --surface:#fff; --t1:#000; --t2:#000; --t3:#333; --border:#bbb`) *efter* dark-reglen i filen.
- `h1 { font-size: 22pt; margin: 0 0 4mm }`, `h2 { font-size: 14pt; margin: 6mm 0 2mm }`.
- `.hero { width: 70mm; height: auto; aspect-ratio: 4/3; border-radius: 0; float: right; margin: 0 0 4mm 6mm }` (billedet står øverst til højre, ca. 70 × 52 mm, så ingredienserne starter på første side). Billedet er `print-color-adjust: exact`, så det ikke gøres gråt.
- `.kort { border: 0; background: none; padding: 0 }`, `ul.ing li { padding: 2mm 0; border-bottom: .3pt solid #bbb }`, `ol.trin li { padding: 1.5mm 0 }`.
- `.meta li { border: .5pt solid #888; background: none }`.
- Ingen skygger, ingen animation, ingen links med understregning i farve; links er sorte.

### Sidebrud
`ul.ing li, ol.trin li, .meta { break-inside: avoid }`, `h1, h2 { break-after: avoid }`, `.kort { break-inside: avoid }` (ingredienslisten må ikke deles; den er højst ca. 12 linjer). Fremgangsmåden må godt gå over til side 2, men et trin deles ikke.

### Kilde (lille, kun på papir)
Under fremgangsmåden: `<p class="kun-print">Fra Måltidsjagten – madplan og indkøbsseddel af ugens tilbud</p>` (10 pt, grå). Skjult på skærm (`.kun-print { display: none }`, vist i print). Ingen adresse med persondata; adressen er `BASE`, som allerede står på siden. Kan udelades, hvis Ejeren vil have det nøjagtigt som kravet.

### Tilstande
Opskrift uden billede: der er ingen `.hero`; siden fungerer uden. Opskrift uden næring: ingen sektion (som i dag). Lang ingrediens: linjen ombrydes, ikke klippes (`overflow-wrap: anywhere`).

### Tilgængelighed
Skærmvisningen er uændret. Skjulte afsnit bruger `display: none` i print, ikke på skærm, så skærmlæserne ikke påvirkes.

## Danske tekster
Ingen nye synlige tekster på skærmen. Eneste nye tekst er kildelinjen ovenfor (kun på papir).

## Sådan opfyldes acceptkriterierne
1. **Alle 193 sider har reglen:** reglen ligger i `STIL`, som alle sider (og oversigten) deler; kontrollen kan tælle `@media print` i alle `opskrift/*/index.html`.
2. **Chromium print-emulering:** `page.emulate_media(media='print')`: `.top`, `.spor`, `footer`, `.ikke-print` har `display: none`; `h1`, ingredienslisten og fremgangsmåden er synlige; `page.pdf(format='A4')` giver højst 2 sider for en typisk opskrift, og ingen liste er revet midt i et punkt (`break-inside: avoid` kan tjekkes via computed style).
3. **Skærmvisningen uændret:** print-reglerne står kun i `@media print`; den eneste skærmforskel er `.ikke-print`-omslaget (uden stil) og `.kun-print { display:none }`. Tjek med DOM-sammenligning af synlige elementer på 390 og 1280 px.
4. **Ingen priser, tilbud eller opskrifter ændres:** kun markup-omslag og CSS.
5. **kontrol.py BESTÅET + H-krav:** da `byg_sider.py` røres, kræves før/efter for 9 butikker (uændret, siden ingen data røres).

## Indvending til Ejeren
1. **Klasse H er for tung til en ren CSS-ændring, men reglerne siger det** (`byg_*.py`). Behold H; men accepten bør sige, at "før/efter-tabellen" bare er en bekræftelse af, at `retter.json`/`opskrifter.json` er byte-identiske.
2. **"193 sider"** er et tal, der ændrer sig, når retter tilføjes. Skriv "alle opskriftssider i `opskrift/`" i stedet, så kravet ikke bliver forkert i morgen.
3. **Hypotesen er umålt.** Der er ingen måling af udskrifter; jeg anbefaler at holde det lille (ingen PDF-knap, ingen "Udskriv"-knap, som kravet også udelukker), og at SEO/vækst foreslår en måling (fx en `beforeprint`-tæller) før noget større.
4. **Kravet nævner ikke mørk tilstand.** Siden følger `prefers-color-scheme`; uden særlig regel kan en bruger med mørk tilstand få hvid tekst på hvidt papir. Jeg har derfor krævet eksplicitte print-farver, og accept bør teste print med `color_scheme='dark'` som ekstra tilfælde.
