# Design: "Spis ude" og de andre dagknapper – skjult navn skal indeholde den synlige tekst (Ejer 2026-12-25)

Krav: knapper med den synlige tekst "Spis ude" har et tilgængeligt navn med samme ord; "Vælg selv" er fuldt læsbar ved 320 px; ingen vandret scroll; tryk-flader uændrede eller bedre.

## Sådan ser det ud i dag (index.html ~linje 2096–2122, 889–909; BROWSER.md 2026-12-25: mob GRØN, 0 JS-fejl, ingen vandret scroll)
- Knappen viser **"Spis ude"**, men `aria-label` er **"Fjern mandag – spiser ude"** (linje 2110). Stemmestyring ("tryk på Spis ude") finder ingen knap, og skærmlæseren siger noget andet end det, der står. Samme fejl på **"Tilføj igen"** (linje 2101): navnet er "Tilføj mandags ret igen", så de to ord står ikke sammen.
- "Byt" er i orden: navnet "Byt mandags ret" indeholder "Byt".
- "Vælg selv" ligger i `.sim-valg`; på mobil står "Brug forslaget →" og "Vælg selv" side om side (`flex: 1`, `white-space: nowrap`, 14,5 px, 8 px sidepadding, linje 908–909). Ved 320 px er der kun ca. 136 px pr. knap; "Brug forslaget →" fylder ca. 125 px, så "Vælg selv" kan blive presset og klippet. Det er ikke målt af Browser-QA (den kører 390 og 1280 px), så jeg kan ikke bekræfte det; designet tager højde for det.

## To meget forskellige løsninger
**A. Kun ret navnet:** `aria-label` ændres til "Spis ude mandag", og siden ellers uændret. Enkelt, men to uger i træk kan man ikke høre *hvilken* ret, og "Vælg selv" løses ikke.
**B. Navn = synlig tekst + hvilken dag og ret (valgt):** samme synlige knapper, men navnet *begynder* med den synlige tekst og tilføjer dag og ret. Desuden en fleksibel række til de to hovedknapper, så "Vælg selv" aldrig klippes.

**Valg: B.** Reglen "navnet begynder med det, man ser" (WCAG 2.5.3 Label in Name) gør både stemmestyring og skærmlæser forudsigelige, og dag + ret gør knapperne forskellige, så en skærmlæserbruger ikke møder syv ens "Spis ude".

## Detaljer

### 1. Tilgængelige navne (ingen synlig ændring)
| Synlig tekst | Nyt `aria-label` | I dag |
|---|---|---|
| Byt | `Byt mandag: Chili sin carne` | "Byt mandags ret" |
| Spis ude | `Spis ude mandag: Chili sin carne` | "Fjern mandag – spiser ude" |
| Tilføj igen | `Tilføj igen mandag` | "Tilføj mandags ret igen" |
- Retnavnet er `r.navn` (skal `esc()`'es som resten). Fravalgt dag har ingen ret på kortet, derfor kun dag.
- Samme navn i alle tilstande: "Spis ude" er en ren handling (dagen bliver til "Fravalgt" med knappen "Tilføj igen"), ikke en til/fra-knap på samme sted, så **ingen `aria-pressed`** (det ville være forkert tilstandsangivelse).
- `title` ("Byt ret", "Fjern dagen (spiser ude)") bliver som i dag; `title` er kun et museværktøjstip. Kun hvis udvikleren vil, kan den blive "Spis ude (dagen springes over)". Ikke et krav.
- Rørings-ikoner er `aria-hidden` (som i dag via `ikon()`); det må ikke ændres, ellers læses ikonets navn med.
- Introtekst i rundturen (linje 3057: "Tryk Byt … eller Spis ude") passer allerede med de synlige ord. Uændret.

### 2. "Vælg selv" ved 320 px (kun `max-width: 600px`)
Rækkefølge og tilstande på mobil:
- **≥ 360 px:** som i dag: to knapper side om side, `flex: 1 1 0`, `min-width: 0`.
- **< 360 px (320–359):** `.sim-valg { flex-wrap: wrap }`, hver knap `flex: 1 1 100%`, `gap: 8px`: knapperne ligger over hinanden, "Brug forslaget →" øverst, "Vælg selv" under. Begge fuld bredde, højde ≥ 48 px (som i dag, `padding: 13px`). Teksten forkortes ikke og klippes aldrig; `overflow: hidden`/`text-overflow` på knapperne er forbudt.
- Begrundelse: stak er mere robust end at presse ned til 12 px tekst. Dét ses kun på de smalleste telefoner.
- Én mulig ekstra: `min-width: max-content` på "Vælg selv" er ikke nødvendigt; wrap-reglen er nok.
- Farver/skrift: uændret (`.knap` accent, `.knap.sekundaer` hvid med 1,5 px kant, 14,5 px). Ingen animation.

### 3. Tryk-flader
Uændret: 44 px høje knapper (kortets handlingsrække, designet 2026-12-24). Knappernes bredde ved 320 px: kortet er 160 px, to knapper à ca. 66 px: "Spis ude" (13 px, ca. 56 px tekst + 15 px ikon + 3 px mellemrum) er **for bred**: ca. 74 px > 66 px. Derfor: ved < 360 px skjules ikonet (`.byt-knap .ikon-svg { display: none }` kun i `.dag-knapper` ved `max-width: 359px`), så teksten får plads. Teksten forkortes **ikke**, fordi den synlige tekst skal matche navnet.

### 4. Tilgængelighed
Fokus: 2 px `--accent` med `outline-offset: 2px` (som i dag). Tab-rækkefølge: Byt → Spis ude pr. dag. Kontrast som i dag (`--text-2` på `--surface-2` ≥ 4,5:1).

## Danske tekster (ord for ord)
Synlige: "Byt", "Spis ude", "Tilføj igen", "Brug forslaget →" / "Brug planen →", "Vælg selv" (uændret). Skjulte navne som tabellen ovenfor. Ingen andre nye tekster.

## Sådan opfyldes acceptkriterierne
1. **aria-label indeholder den synlige tekst:** tabellen (Byt, Spis ude, Tilføj igen). Forslag til kontrol: Browser-QA/kontrol.py gennemløber alle `button` på forsiden med synlig tekst og kræver, at `aria-label.toLowerCase()` indeholder `textContent.trim().toLowerCase()` (ikon-knapper uden synlig tekst springes over).
2. **"Vælg selv" læsbar ved 320 px:** stak under 360 px. Mål i Chromium ved 320 × 640: `scrollWidth <= clientWidth` for `.sim-valg`, og knappen er fuldt inden for visningen.
3. **Ingen vandret scroll, 0 JS-fejl:** ren markup/CSS; kun attributværdier ændres. Tjek 320, 360, 390.
4. **kontrol.py BESTÅET:** ingen test leder efter "Fjern" i `aria-label` (grep i scripts/tests/ gav ingen hits).
5. **390 px-målingen uændret:** ingen mål ændres på 390 px; stakken rammer kun < 360 px.

## Indvending til Ejeren
1. **Accept (1) siger "hvert aria-label på en knap med synlig tekst"**, men kun tre knapper er målt som forkerte. En generel kontrol vil også ramme fx favoritknappen ("Fjern X fra favoritter", linje 2465), hvis den har synlig tekst, og andre knapper jeg ikke har set køre. Det er fint, men sæt den ind i accepten, så udvikleren ikke overrasker: "kontrollen gennemløber alle synlige knapper på forsiden og i madplanen".
2. **Kravet nævner ikke "Tilføj igen"**, som har samme fejl. Jeg har taget den med, fordi den er samme regel.
3. **Anden mening (2026-12-25) foreslår "samme navn i begge tilstande + aria-pressed":** det passer ikke her, da "Spis ude" ikke er til/fra på samme knap (den erstattes af "Tilføj igen"). Jeg har derfor valgt to knapper med hver sit stabile navn. Skriv i accepten: "to knapper må ikke have samme navn" (dag + ret sikrer det).
4. **"320 px" er ikke målt i dag** (Browser-QA måler 390 og 1280). Skal kravet kunne bevises, skal Browser-QA eller en test køre 320 px, ellers kan accept (2) kun vises manuelt. Foreslået formulering: "(2) en Chromium-test ved 320 px viser, at 'Vælg selv' ligger fuldt inden for skærmen".
