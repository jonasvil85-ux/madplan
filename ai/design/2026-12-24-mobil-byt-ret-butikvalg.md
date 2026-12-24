# Design: Mobil – "Byt ret"-knapper og butiksvalg (Ejer 2026-12-24)

Krav: i ugeforslaget og butiksvalget på mobil (390 px) skal tryk-fladerne være mindst 44 px høje med luft imellem. Ingen andre dele røres. Afløser ikke det parkerede, større krav "Mobil: tryk-flader og luft" (designfil 2026-11-16-mobil-tryk-flader.md).

## Sådan ser siden ud i dag (index.html + skærmbilleder mob_1, mob_2 fra grenen `skaermbilleder`)
- **Butiksvalget** (`.butik-chip`, forsiden): ni logo-felter, fire pr. række, 38 px høje, 6 px mellem. Felterne er tæt på hinanden, og det lille ✓ (`.afkryds`, 19 px) sidder oven på hjørnet. Overskueligt at se på, men let at ramme forkert, især logoerne i række 2.
- **Ugeforslagets dagkort** (`.kalender > .dag-kort`, `max-width: 600px`): kortene er 150 px brede i en række, man stryger i. "Byt" og "Fjern" (`.byt-knap`) er to små, kun-ikon piller (ca. 28 × 22 px, 4 px imellem) fastgjort øverst til højre oven på billedet, ved siden af liste-ikonet (`.ing-knap`). Tre små mål samlet på 150 px. Det er præcis her, fejltrykkene opstår: "Byt" og "Fjern" ligner hinanden, og "Fjern" sletter dagen.
- Målingen (BROWSER.md, 2026-12-24) på 390 px: **30** flader under 40 px. Det passer med 9 butiksfelter + 7 × "Byt" + 7 × "Fjern" + 7 × liste-ikon = 30. Altså indeholder de 30 også "Fjern" og liste-ikonet, ikke kun "Byt" og butiksvalget (se Indvending).

## To meget forskellige løsninger
**A. Usynlige tryk-zoner:** knapperne ser ud som i dag, men får et usynligt `::after` på 44 × 44 px. Siden ser uændret ud. Ulempe: på et 150 px bredt kort overlapper tre 44 px zoner (Byt, Fjern, liste-ikon) hinanden, så man kan stadig ramme forkert, selv om målingen bliver grøn. Det opfylder tallet, ikke formålet.
**B. Egen handlingsrække under retten (valgt):** de to knapper flyttes ned i bunden af dagkortet som to rigtige, synlige knapper side om side, 44 px høje, med tekst. Liste-ikonet får en 44 px tryk-flade i billedets hjørne (alene dér, så der ikke er nogen at forveksle det med). Butiksfelterne vokser til 44 px.

**Valg: B**, fordi problemet er forvekslingen og nærheden, ikke kun størrelsen. To tydelige knapper med ord ("Byt", "Spis ude") ved siden af hinanden med 8 px imellem kan rammes med tommelfingeren uden at tænke. Prisen er ca. 52 px ekstra højde pr. dagkort i en række, der alligevel scroller sidelæns; forsidens længde ændres ikke.

## Detaljer (mobil, `max-width: 600px`; desktop uændret)

### 1. Butiksvalget
| | I dag | Nyt |
|---|---|---|
| `.butik-chip` højde | 38 px | **44 px** |
| `gap` i `.butik-chips` | 6 px | **8 px** |
| Rækker | 4 pr. række (9 = 3 rækker) | uændret; felterne er ca. 80 px brede, så 4 pr. række holder også på 360 px (`minmax(0,1fr)`) |
| ✓-mærket `.afkryds` | 19 px, tæt på hjørnet | uændret størrelse, men `pointer-events: none` og `aria-hidden="true"`: det er kun en markering, hele feltet er knappen |
- Logoet i feltet er uændret (26 px højt; med 44 px felt får det lidt mere luft, centreret).
- Gælder kun `@media (max-width: 600px)`; desktop-reglen (36 px, mus) rører vi ikke.
- "Hvor mange butikker"-rækken (`.antal-knap`) måles som en del af butiksvalget: den er på mobil to linjer høj (ca. 46–52 px) og skal bare bekræftes ≥ 44 px, ikke ændres.

### 2. Dagkortet i ugeforslaget (mobil, 150 px bredt kort)
Rækkefølge oppefra: dagens navn og dato (`.dag-top`, nu uden knapper) → billede med liste-ikon i hjørnet → retnavn (+ evt. "Lav dobbelt – frys halvdelen") → **handlingsrække** (ny) → evt. `.dag-meta`.
- Handlingsrækken: `display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 8px 10px 10px`. Hver knap `min-height: 44px`, ikon 16 px + tekst 13 px, `border-radius: 10px`.
  - **"Byt"** (ikon `refresh`): sekundær knap, `background: var(--surface-2)`, kant `1px solid var(--border)`, tekst `--text-2`. Fokus/aktiv: kant og tekst `--accent`.
  - **"Spis ude"** (ikon `minus`): samme udseende, men aldrig accent-farvet, så den ikke trækker øjet. Teksten er ny (før: "Fjern"), fordi "Fjern" på et madkort kan læses som "fjern retten fra min plan for altid". Den gamle `aria-label` ("Fjern mandags ret – spiser ude") beholdes.
- Knapperne må ikke ligge oven på billedet længere: fjern `.dag-knapper`'s absolutte placering på mobil og læg dem i handlingsrækken (markup: knapperne flyttes ud af `.dag-top` til efter `.dag-ret`, eller `.dag-knapper` får `grid-area`/`order` så den står sidst; udvikleren vælger det enkleste).
- Liste-ikonet (`.ing-knap`) bliver på billedet, nederst til højre: `min-width/min-height: 44px`, den synlige hvide pille bliver som i dag (ca. 28 px) og tegnes af et `::before`; selve knappen er den usynlige 44 px-zone. Det er nu det eneste tryk-mål i billedet, så zonen overlapper ikke noget.
- Dagkort, hvor dagen er fravalgt (`.dag-kort.fravalgt`, "Tilføj igen"): knappen bliver `min-height: 44px`, fuld bredde af kortet minus 20 px padding, `margin-top: 8px`.
- Kortbredden er stadig 150 px (to knapper à ca. 65 px: "Byt" og "Spis ude" passer; "Spis ude" er ca. 56 px bred ved 13 px tekst). Passer det ikke på 360 px, må kortet blive 160 px – ikke knapteksten forkortes.

### Farver og typografi
Kun eksisterende tokens: `--surface-2`, `--border`, `--text-2`, `--text-3`, `--accent`, `--accent-fill`, `--valgt`/`--valgt-tint` (lyse temaets værdier gælder, se linje ~605ff i `index.html`). Ingen nye farver, ingen nye skrifttyper.

## Danske tekster (ord for ord)
- "Byt" (knap), `aria-label` "Byt mandags ret" (uændret; `title` "Byt ret" uændret).
- "Spis ude" (knap, ny; før "Fjern"), `aria-label` "Fjern mandag – spiser ude" (uændret), `title` "Fjern dagen (spiser ude)" (uændret).
- "Tilføj igen" (uændret), liste-ikon: `aria-label` som i dag.
- Ingen andre nye tekster.

## Tilstande
- **Normal/få/mange retter:** 5–7 dagkort med samme handlingsrække. 
- **Tom/fravalgt dag:** kortet viser "Tilføj igen" som beskrevet.
- **Indlæser/fejl:** ingen ændring (kortene vises først, når forslaget er beregnet).
- **Fokus** (tastatur/skærmlæser): `:focus-visible` 2 px kant i `--accent`, `outline-offset: 2px` (må ikke erstattes af `outline: none` alene).
- **Tryk:** `:active { transform: scale(.97) }` i 80 ms; `touch-action: manipulation` og `-webkit-tap-highlight-color: transparent` beholdes.
- **Animation:** ingen ny. Når en dag fjernes/byttes, må kortets højde ikke hoppe: handlingsrækken har fast højde (44 px + padding), også på fravalgte kort.

## Tilgængelighed
Alle knapper ≥ 44 × 44 px (WCAG 2.5.5-niveau), 8 px luft mellem naboer. Tekstkontrast ≥ 4,5:1 (`--text-2` på `--surface-2`; `--text-3` bruges ikke til knaptekst). Tab-rækkefølgen er dag for dag: liste-ikon → Byt → Spis ude; ikke omvendt. Knapper har dansk `aria-label` (som nævnt).

## Sådan opfyldes acceptkriterierne
1. **Browser-QA viser ingen "Byt"/butikvalg under 40 px:** felter 44 px, "Byt" 44 px, liste-ikon- og "Spis ude"-zoner 44 px (fanges også, hvis målingen tæller dem). Forventet resultat på mob: 0 af de i dag 30.
2. **Ingen vandret scroll, 0 JS-fejl:** felterne bruger `minmax(0,1fr)`; kortrækken scroller i sin egen beholder (som nu). Tjek også 360 px.
3. **Flowet gennem de 5 trin ok:** ingen `data-*`-attributter eller knappernes JS ændres; kun placering, størrelse og én tekst (Fjern → Spis ude). Test-selectoren i browser_tjek.py (`Byt … ret`) skal stadig finde knapperne via `aria-label`; tjek at den ikke leder efter teksten "Fjern".
4. **kontrol.py BESTÅET:** ren CSS/markup; tjek om en test leder efter teksten "Fjern".
5. **Tal uændrede (regression):** ingen beregning røres.

## Indvending til Ejeren
1. **Kravet nævner kun "Byt" og butikvalg, men de 30 målte flader er 9 butiksfelter + 7 Byt + 7 Fjern + 7 liste-ikoner.** Fjern og liste-ikon står i samme kort, 4 px fra Byt. Gør man kun Byt stor, trænger de to andre sig sammen eller overlapper, og tallet bliver aldrig 0. **Forslag til acceptkriterium (1):** "Browser-QA (mob) viser ingen af følgende under 44 px: butiksfelterne, 'Byt', 'Spis ude'/'Fjern', 'Tilføj igen' og liste-ikonet på dagkortene." Er det for stort til én dag, så del i to: først butiksvalget (9 flader), dernæst dagkortene (21 flader).
2. **Tærsklen: "under 40 px" lader 40–43 px slippe igennem, men målet i kravet er 44 px.** Skriv "under 44 px", eller bed Browser-QA måle begge tal.
3. **Desktop (31 flader under 40 px) er ikke omfattet af kravet, og skal heller ikke være det:** musebrugere får en klodset side af 44 px-felter. Skriv i accept, at desktoptallet ikke er et mål (så ingen forsøger at få det til 0), eller mål kun mobil.
4. **Det lille ✓-mærke på butiksfelterne bliver målt som eget tryk-mål (`365discount✓`).** Det er ikke en knap; udvikleren giver det `pointer-events: none`, ellers kan tallet ikke blive 0.
5. **Teksten "Fjern" → "Spis ude"** er en lille tekstændring uden for det strengt målte; jeg anbefaler den, fordi "Fjern" ved siden af "Byt" læses som "slet retten". Ejeren må gerne skære den fra, hvis kravet skal være ren størrelse; så beholdes "Fjern".
