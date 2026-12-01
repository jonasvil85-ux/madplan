# Design: Kost – "Uden svinekød" og "Ingen kød eller fisk" (ROADMAP 3)

Afløser `2026-11-16-fravalg-kost.md` (ni knapper). Det krav er skåret ned til to kostvalg; ni knapper ville nu være mere end bestilt.

## Hvad jeg har set
Kilde: `index.html` (`husstandInner()`, `.hl-pop`) og Browser-QA 2026-12-01 (GRØN, 0 JS-fejl). "Dine valg" er personikonet øverst til højre. Boksen har "Hvem skal spise med?" (voksne/børn) og "Budget". Det virker: ét sted til valg, der gælder hele siden. Det forvirrer: ikonet viser kun et tal, så man opdager ikke, at der er flere valg, og når et valg er aktivt, kan man ikke se det, når boksen er lukket. Knapperne i Browser-QA's liste over små tryk-flader (Byt-knapper, butikschips) er ældre problemer og ikke en del af dette krav.
Data (groft tjek med en ordliste, ikke kontrolleret): "uden svinekød" lader ca. 26–64 retter blive pr. butik. "Ingen kød eller fisk" lader kun ca. 6–17 blive (Bilka ca. 6, Netto ca. 7, Rema ca. 8). Se Indvending 1.

## Problemet set fra brugeren
"Vi spiser ikke svin." I dag får familien et ugeforslag med frikadeller og bacon og må bytte kort for kort, hver uge. Mange kan slet ikke bruge forslaget, og dem får vi ikke tilbage.

## To meget forskellige løsninger
**A. To knapper i "Dine valg":** et lille afsnit "Kost" med et valg, huskes lokalt, og en synlig linje på madplanen om, at valget er aktivt.
**B. Spørg på retten:** et lille "Spiser vi ikke"-tryk på hvert kort, der skjuler retten og gætter reglen. Naturligt i øjeblikket, men reglen er usynlig og kan ikke forklares ærligt ("hvorfor forsvandt al ost?"). Samme grund til, at "Byt" allerede dækker enkeltretter.

**Valg: A.** Brugeren kan se og styre præcis, hvad der er fravalgt, og det er sidens løfte om ærlighed. B kan komme senere som et selvstændigt krav.

## Detaljeret design (valgt: A)

### 1. Afsnittet "Kost" i husstandsboksen
Placering i `.hl-pop`, mobil 390–400 px og desktop ens: efter "Hvem skal spise med?" og **før** "Budget". Rækkefølge:
1. Afsnitsoverskrift (samme stil som `.hl-afsnit`): `Kost`.
2. **Valggruppe med tre rækker** (`role="radiogroup"`, `aria-labelledby` på overskriften). Hver række er en knap, **min. 44 px høj**, fuld bredde, 8 px mellemrum, venstrestillet tekst 15 px, 12 px indre luft:
   - `Alt` – undertekst (13 px, `--text-3`): "Ingen særlige ønsker"
   - `Uden svinekød` – undertekst: "Ingen svin, bacon, skinke, pølser og leverpostej"
   - `Ingen kød eller fisk` – undertekst: "Med æg og mejeri. Uden kød, fjerkræ, fisk og skaldyr"
   - Ikke valgt: `1px solid var(--border)`, `--surface`, tekst `--text-2`. Valgt: `2px solid var(--valgt)`, `--valgt-tint`, `--text-1`, **og et ✓ til højre** (farve er aldrig det eneste signal), `aria-checked="true"`.
3. Lille note (12 px, `--text-3`): "Vi sorterer efter ingredienserne i opskrifterne. Det er ikke en allergigaranti – tjek altid varedeklarationen."
- Hvorfor tre rækker og ikke to uafhængige knapper: "Ingen kød eller fisk" indeholder allerede "Uden svinekød". To knapper, der begge kan være til, giver en tilstand uden mening ("vegetar, men uden svin"). Se Indvending 2: det opfylder stadig kravet om to kostvalg.
- Valget slår igennem med det samme (ingen "Gem"-knap); boksen forbliver åben. Skift er et tryk.

### 2. Det, siden fortæller, når boksen er lukket
- **Chip i toppen** (`.hl-chip`): teksten får et led, fx `2 · 2 · uden svinekød` (desktop). På mobil, hvor chipteksten er skjult, får ikonet en 8 px prik i `--valgt` og `aria-label` bliver "Dine valg: 2 voksne og 2 børn, uden svinekød".
- **Statuslinje direkte over madplanens kort** (kun når et kostvalg er aktivt): én linje, 13 px, `--text-2`, chip-stil som `.chip`: `Uden svinekød` + tekstknappen `Ret` (44 px tryk-flade, åbner "Dine valg"). Ingen kostvalg: linjen findes ikke, siden er som i dag. Linjen ligger i samme afsnit som "Vælg selv"s filter og skal ikke skubbe knappen "Se ugens forslag" mere end sin egen højde (ca. 36 px + 8 px margen).
- Retkort får **intet** "garanteret uden"-mærke.

### 3. Hvad kostvalget gør
- Ugeforslag, "Vælg selv"-listen og "Byt" viser kun retter, der består. Indkøbslisten følger af de valgte retter og ændres ikke.
- Valget huskes i `localStorage` (ny nøgle) og følger med ved genindlæsning. Ugyldig eller tom gemt værdi tolkes som `Alt`. Ingen konto, `auth.js` røres ikke.
- Skift af valg regner ugeforslaget om uden at siden hopper: kortene beholder højden og skifter med 150 ms fade (slås fra under `prefers-reduced-motion`). Boksen annoncerer via `aria-live="polite"`: "Madplanen er opdateret: uden svinekød."

### 4. Tilstande
- **Alt (standard):** alt som i dag.
- **Nok retter (5 eller flere):** kostvalget virker; statuslinjen over. Ingen besked.
- **Under 5 retter i butikken** (ærlig besked, ikke blokerende): amber-kant (`--amber`), over kortene, 14 px: "Kun 4 retter hos Bilka passer til 'Ingen kød eller fisk'. Her er dem, vi har." Under: knapperne `Prøv en anden butik` og `Fjern kostvalg` (begge 44 px, side om side på desktop, stablet på 390 px). De retter, der er, vises. Forslaget fyldes **ikke** op med retter, der ikke passer, og dage kan stå tomme med "Ingen ret tilbage til den dag" i stedet for en ret, der bryder kostvalget.
- **Ingen retter:** "Ingen retter hos [butik] passer til 'Uden svinekød'." + `Fjern kostvalg` (44 px). Ingen tom hvid flade.
- **Flere butikker valgt:** kostvalget gælder alle; beskeden nævner den butik, der mangler retter, hvis det er én, ellers "I de butikker, du har valgt".
- **Indlæser:** mens forslaget regnes, vises kortenes skeletter i samme højde. **Fejl** i gemning: valget virker i denne session; ingen fejlbesked.

### 5. Ærlighed og tilgængelighed
- Teksten siger "Uden svinekød" og "Ingen kød eller fisk", aldrig "sikker", "garanteret" eller "allergi".
- Fokus: 2 px `--valgt`-outline, 2 px forskudt; Tab gennem rækkerne, pil op/ned flytter i radiogruppen, Space/Enter vælger. Fokus flyttes ikke ved skift.
- Kontrast ≥ 4,5:1 (tekst `--text-1/2` på `--surface`); `--valgt` bruges kun til kant og ✓, aldrig til brødtekst.
- 360 px: ingen vandret scroll; undertekster må ombryde. Boksen kan scrolle internt ved lav højde.

## Hvordan hvert acceptkriterium opfyldes
1. **Ingen svinekød ved "Uden svinekød":** rækken "Uden svinekød"; ordlisten står i én fil; testen er udviklerens og kontrollantens (se Indvending 3).
2. **"Ingen kød eller fisk" beholder æg og mejeri:** undertekst siger det.
3. **Mayonnaise, remoulade, pesto må ikke fjernes ved en fejl:** designet viser aldrig en forklaring pr. ingrediens; ordlisten skal matche hele ord (`(?<![a-zæøå])…(?![a-zæøå])`).
4. **For få retter giver en tydelig besked:** "Under 5 retter" og "Ingen retter".
5. **Uden valg uændret:** rækken "Alt", ingen statuslinje, ingen prik.
6. **Chromium-test ved 390 px:** se sektion 1–4; testen skal tjekke tre rækker ≥ 44 px, statuslinjen og beskeden.
7. **Designfil først:** denne fil.

## Indvending til Ejeren
1. **Under 5 er en for lav grænse for "Ingen kød eller fisk".** Et ugeforslag skal have 7 forskellige aftensmåltider. Med 5 retter gentages der, eller dage står tomme. Mit grove tjek viser kun ca. 6–17 kødfri retter pr. butik (Bilka ca. 6). Næsten alle butikker vil ramme den ærlige besked, og opfyldt er det kun formelt. Jeg foreslår: (a) **byg DATA-kravet "Flere vegetarretter" først** (eller samtidig); (b) formulér accept: "under 7 retter i en butik: siden siger det ærligt og viser dem, der er" (7 = én pr. dag). Beskeden bliver ellers den normale oplevelse af vegetarvalget.
2. **To kostvalg kan ikke begge være til.** "Ingen kød eller fisk" indeholder "Uden svinekød". Jeg har lavet det som tre valg (Alt / Uden svinekød / Ingen kød eller fisk). Formulér kravet: "man kan vælge ét af to kostvalg".
3. **Accept (1) og (2) kan kun bevises mod en ordliste.** To tidligere afvisninger kom af skjulte ingredienser. Foreslå at kravet også navngiver de skjulte: for "Uden svinekød" `spegepølse`, `chorizo`, `salami`, `pancetta`, `prosciutto`, `hakket kød` (blandet), `gelatine`; for "Ingen kød eller fisk" `bouillon`, `fond` (kødfond), `ansjos`, `fiskesauce`, `worcestersauce`, `rejer`. Testen bruger en **uafhængig** og bredere kontrolliste end selve filteret og køres over puljen i alle 9 butikker; ordlisterne udvides, hver gang en fejl findes. I tvivl hellere fjerne en ret end beholde den.
4. **Ordet "frikadelle" og "pølse" fjerner også kylling- og kalvefrikadeller.** Det er den sikre vej og er ok i trin 1, men siden må ikke sige "alle retter med svinekød er fjernet" uden "efter ingredienserne i opskrifterne" (det står i noten).
