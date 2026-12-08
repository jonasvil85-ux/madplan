# Design: Kost trin 2 – "Ingen kød eller fisk" oven på "Uden svinekød"

Tillæg til `2026-12-01-kost-uden-svinekoed-vegetar.md`. Den fil beskriver allerede afsnittet "Kost" (tre rækker: Alt / Uden svinekød / Ingen kød eller fisk), statuslinjen, prikken på ikonet og tilstandene. Denne fil gentager det ikke, men afgør, hvad der er **særligt for rækken "Ingen kød eller fisk"**, og hvordan den kan udgives sikkert, selvom trin 1 ikke er bygget endnu.

## Hvad jeg har set
Kilde: `index.html` og Browser-QA 2026-12-08 (GRØN, 0 JS-fejl). Der findes endnu intet kostvalg i siden (ingen "Uden svinekød" i `index.html`), så trin 1 er ikke slået sammen. "Dine valg" (`.hl-pop`) har "Hvem skal spise med?" og "Budget". Det virker, at valg gælder hele siden. Det forvirrer, at man ikke kan se et aktivt valg, når boksen er lukket (løst i den eksisterende designfil). Browser-QA nævner ca. 30 små tryk-flader på mobil; de er ikke en del af dette krav.
Vegetarpuljen er lille i dag (netto 5, meny 6, bilka 1, rema 5, 365 5, spar 3, minkoebmand 0, ifølge kravet).

## Problemet set fra brugeren
"Vi spiser ikke kød." Familien får i dag et forslag fuld af kød og kan ikke gøre noget ved det. Men et vegetarvalg, der svarer "kun 1 ret hos Bilka" ugen efter ugen, føles som en fejl, ikke som en hjælp.

## To meget forskellige løsninger
**A. Tredje række i den eksisterende kostvælger** med ærlig besked, når der er for få retter (den tilgang, den eksisterende designfil allerede har lagt).
**B. Eget "Vegetar-forslag" som en separat knap/side** ved siden af "Se ugens forslag", med en kødfri uge sat sammen på tværs af butikker. Mere synligt og kan bære en anden tone, men giver to veje til den samme madplan, flere flader at holde ens og et løfte ("kødfri uge"), som data ikke kan holde i dag.

**Valg: A**, af samme grund som trin 1: ét sted, et synligt valg, ingen dobbelt flade. B kan komme som eget krav, når "Flere vegetarretter" er udført og puljerne er store nok.

## Detaljeret design (valgt: A) – kun det, der er nyt for trin 2

### 1. Rækken "Ingen kød eller fisk"
- Rækkens udseende, mål (≥ 44 px, 15 px titel, 13 px undertekst) og valgt-tilstand er som i den eksisterende designfil, afsnit 1.
- Tekster, ord for ord:
  - Titel: `Ingen kød eller fisk`
  - Undertekst: `Med æg og mejeri. Uden kød, fjerkræ, fisk og skaldyr`
  - Note under gruppen uændret: "Vi sorterer efter ingredienserne i opskrifterne. Det er ikke en allergigaranti – tjek altid varedeklarationen."
- Rækken er først synlig, når trin 1 er bygget (den samme valggruppe). Bygges trin 2 før trin 1, skal udvikleren bygge hele valggruppen med to rækker (Alt + Ingen kød eller fisk) og lade "Uden svinekød" komme til; designet kræver ingen anden rækkefølge, men **rækkefølgen i listen er altid Alt, Uden svinekød, Ingen kød eller fisk**.
- Valget gemmes lokalt med samme nøgle som trin 1 (ny værdi, fx `vegetar`). Ugyldig eller ukendt gemt værdi tolkes som `Alt`. Intet sendes til Supabase og intet gemmes i `state`, der synkroniseres (afvisningerne af trin 1 skyldtes netop det).

### 2. Hvad valget gør
- Ugeforslag, "Vælg selv" og "Byt" viser kun retter, der består. Æg og mejeri er tilladt: "Rösti med spejlæg og spinat" bliver.
- **Indkøbslisten** følger de valgte retter og ændres ikke. Men en ret, der består, må ikke vise en kødvare som tilbud ("Viste tilbud" hører til retten): en ret med et kødtilbud i den viste tilbudstekst fjernes også (kravets accept 1).
- Tilbudsvarer, der ikke er i en ret (fx "Gode tilbud"-grupperne), røres ikke af kostvalget. Det er en anden flade; siden skriver ikke, at hele siden er kødfri. Se Indvending 3.

### 3. Statuslinje og ikon
Som i den eksisterende designfil, afsnit 2, med teksten `Ingen kød eller fisk` i chippen. Aria-label: "Dine valg: 2 voksne og 2 børn, ingen kød eller fisk".

### 4. Tilstande – skærpet for dette valg
Grænsen i kravet er **under 5 retter** (ikke 7, se Indvending 1). Under 5 vises besked i amber (som i den eksisterende designfil, afsnit 4), men teksten tilpasses, så den ikke lyder som en fejl:
- **1–4 retter i butikken:** "Kun [N] kødfri retter hos [butik] lige nu. Her er dem, vi har." Knapper: `Prøv en anden butik` og `Fjern kostvalg` (44 px; side om side på desktop, stablet på 390 px).
- **0 retter:** "Ingen kødfri retter hos [butik] lige nu." + `Fjern kostvalg` og `Prøv en anden butik`. Ingen tom hvid flade.
- **5–6 retter:** valget virker uden besked, men dage uden ret står som "Ingen ret tilbage til den dag" i stedet for at gentage en ret (som i den eksisterende designfil). Se Indvending 1.
- **Flere butikker valgt:** kostvalget gælder alle; beskeden nævner den butik, der mangler retter, hvis det er én, ellers "I de butikker, du har valgt".
- **Butiksvælgeren** viser et lille tal ved siden af hver butik, når valget er aktivt (`Netto · 5 retter`, 13 px, `--text-3`) – så en bruger kan vælge den butik, der har flest, i stedet for at gætte. Butikker med 0 er stadig valgbare (valgmuligheden skjules ikke).
- **Budget og "billigst":** "Billigst" regnes kun mellem butikker med samme antal retter, som kravet allerede foreskriver for trin 1; butik med færre retter får en lille tekst "kun N retter" og vises ikke som billigst (den anden meningens forslag om en fast grænse på 5 er ikke valgt, da den kan gøre sammenligningen tom, når alle har 3–4 retter).
- **Indlæser/fejl:** som i den eksisterende designfil.

### 5. Animation og tilgængelighed
Som i den eksisterende designfil (150 ms fade, slået fra under `prefers-reduced-motion`; `aria-live="polite"`: "Madplanen er opdateret: ingen kød eller fisk."). `role="radiogroup"`, pil op/ned, 2 px `--valgt`-outline, ✓ ved valgt (farve er ikke eneste signal), kontrast ≥ 4,5:1, ingen vandret scroll ved 360 px.

## Hvordan hvert acceptkriterium opfyldes
1. **Ingen kød, fjerkræ, fisk, skaldyr i ingrediens, retnavn eller viste tilbud:** sektion 2, sidste punkt, og rækken. Beviset er testen (Indvending 2).
2. **Ordliste som trin 1, testet mod alle ingrediensnavne og tilbudstekster; æggeretter bliver:** sektion 2. Designet viser aldrig en forklaring pr. ingrediens, så en forkert ordliste ses kun som en manglende ret.
3. **Puljen under 5 giver tydelig besked, også for butikspar:** sektion 4 (1–4, 0 og flere butikker).
4. **Uden valg og med kun "Uden svinekød" er alt uændret:** valgt "Alt" = ingen statuslinje, ingen prik, ingen tal ved butikkerne. Tallet ved butikkerne vises kun ved "Ingen kød eller fisk" (for "Uden svinekød" er puljerne store nok, og det ville gøre siden urolig).
5. **Chromium-test ved 390 px:** testen skal tjekke tre rækker ≥ 44 px, statuslinjen, beskeden under 5, og at to knapper i beskeden ligger stablet uden vandret scroll.
6. **kontrol.py BESTÅET:** udviklerens og kontrollantens opgave.

## Indvending til Ejeren
1. **Under 5 retter er for lav en grænse for et vegetarforslag.** Et ugeforslag er 7 aftensmåltider. Med 5–6 retter gentager forslaget sig, eller dage står tomme. Beskeden "kun N retter" bliver tæt på den normale oplevelse, for næsten alle butikker ligger i dag på 0–6. Forslag til Ejeren: (a) **byg DATA-kravet "Flere vegetarretter" først**, så trin 2 ikke udgives, før mindst 6 af 9 butikker har ≥ 7 kødfri retter; (b) ellers formulér accept (3): "under 7 retter: siden siger det ærligt og viser dem, der er". Udgives trin 2 før data, vil de fleste brugere, der prøver valget, møde en tom besked, og det skader mere, end det hjælper.
2. **Accept (1) og (2) kan kun bevises mod en ordliste.** Anden mening 2026-12-08 foreslår en lukket-verden-test på retternes egne ingrediensnavne (hvert navn skal stå som "kød/fisk" eller "kendt kødfri"; ukendt navn gør testen rød med rettens navn) og tokenmatching (hele ord eller ordstart, flerords-udtryk som egne poster, afvist: fjernelse af ä/ö). Det er en god og brugbar idé; den skal kun gælde retternes egne navne, ikke tilbudstekster. Forslag: tilføj den til accept (2) i trin 2 (og trin 1, som har samme problem) og navngiv de skjulte: `bouillon`, `fond` (kødfond), `ansjos`, `fiskesauce`, `worcestersauce`, `rejer`, `gelatine`, `skinke`, `bacon`, `chorizo`, `leverpostej`. Rød-hold: fjern ét navn fra "kendt kødfri", testen skal blive rød.
3. **"Ingen kød eller fisk" rører ikke tilbudsgrupperne ("Gode tilbud", Weekenden).** Kravet siger ugeforslag, Vælg selv og Byt, men en vegetar, der ser et kødtilbud øverst på siden, kan tro, at valget ikke virker. Foreslå enten at tilføje til Ikke-mål "Gode tilbud-grupperne filtreres ikke", eller (bedre for brugeren) at statuslinjen siger `Ingen kød eller fisk i madplanen`, så ordlyden ikke overlover.
4. **To valg, ét valg ad gangen** (som i trin 1): "Ingen kød eller fisk" indeholder "Uden svinekød". Formulér kravet "man kan vælge ét af to kostvalg" og ikke "slå to kostvalg til".
