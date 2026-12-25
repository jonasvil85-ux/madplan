# Anden mening 2026-12-25 (kørsel 2)

Udløst af to nye designfiler på main (`git diff HEAD~1 HEAD`): `ai/design/2026-12-25-opskrift-print.md` (UX Designer) og `ai/design/2026-12-25-spis-ude-tilgaengeligt-navn.md` (UX Designer). Ingen ændringer i `ai/BACKLOG.md`. Model: gpt-oss-120b (rådgiver). 3 kald brugt: 1 kreativ + 1 kritisk på emne 1, 1 kritisk på emne 2.

## Emne 1: Opskriftssider i ren print-stil

**Spørgsmål:** Er `@media print`-designet (skjul menu/knapper/relaterede, sort-hvid A4, lille billede, ingen sidebrud i lister, kildelinje) komplet, og findes der bedre veje fra skærm til køkken?

### Idéer (kreativ runde)
1. **Print-perfekt (`@media print`)**: **valgt**. Er i forvejen designet; modellen bekræfter den enkleste vej.
2. **QR-klip (QR-kode på papir til trin-for-trin-visning med timere)**: afvist. Ny funktion, kræver ny side og timer-logik; langt uden for "lille" og umålt behov.
3. **Oplæsning med stemme**: afvist nu. Browser-oplæsning er ny funktion med kvalitetsrisiko på dansk; ikke et svar på en målt efterspørgsel.
4. **AR-køkkenprojektor**: afvist. Kræver hardware/AR-bibliotek; strider mod "rolig, billig".
5. **NFC-magnet til køleskab**: afvist. Fysisk produkt, koster penge, og løser ikke problemet for dem, der blot vil have et ark.

Ingen af de dristige idéer passer til målet (lav pris, rolig side). Den radikalt enklere løsning (ren CSS) er allerede valgt i designet.

### Modellens kritik (kort) og min vurdering
- **Vage farvevariabler:** delvist enig. Designet nævner allerede alle seks tokens (`--bg`, `--surface`, `--t1`, `--t2`, `--t3`, `--border`); men udvikleren skal tjekke, at ingen anden variabel (fx accentfarve til links/pille) bliver hvid på hvid i mørk tilstand. Tilføj det til accepten.
- **`break-inside: avoid` virker kun i Chrome:** uenig. Det understøttes i Chrome, Firefox, Safari og Edge. Modellen tager fejl. Ældre `page-break-inside: avoid` kan dog tilføjes som ekstra, hvis udvikleren vil; ikke et krav.
- **Billedhøjde / `max-height: 30mm` + `object-fit: contain`:** uenig. Designet har fast bredde 70 mm og `aspect-ratio: 4/3` (≈ 52 mm); højden er altså allerede begrænset. En `max-height: 30mm` ville gøre billedet lille og skævt.
- **Lange lister over en side (20+ ingredienser, 30 trin):** delvist enig. `.kort { break-inside: avoid }` på en liste, der er højere end en side, giver i værste fald afskåret eller tvunget brud afhængigt af browser. Forslag: `break-inside: avoid` på `.kort` kun for ingredienser (højst ca. 12 linjer, som designet siger), og `li`-reglen alene sikrer resten. Det er allerede i designet; accepten bør have en test med den opskrift, der har flest ingredienser.
- **Fallback med `page-break-after: always`/kolonner:** uenig. Tvungne sideskift spilder papir; kolonner er unødvendig kompleksitet.
- **Baggrundsgrafik slået fra i printdialogen:** enig, og designet dækker det: baggrunde fjernes bevidst (`background: none`), tekst er sort, så intet afhænger af baggrund. Billedet er et `img` og påvirkes ikke. Tilføj dog til accepten: tjek, at titel og ingredienser kan læses uden baggrundsfarver.
- **Skjul eller erstat links, så URL'er ikke printes:** enig, hvis noget i print-blokken ikke selv sætter `a[href]::after`. Designet har sorte links uden understregning; ingen URL-udskrift er tilføjet (og skal ikke være det). Skriv det eksplicit i accepten.
- **Service worker-cache giver gammel CSS:** delvist enig. Print-reglen ligger inline i hver sides HTML (`STIL`), så den følger siden. Opskriftssiderne ser ikke ud til at være forhåndscachet (`FORUD_DATA` i `sw.js` nævner kun JSON-filer), men udvikleren skal verificere det og hæve `VERSION` kun, hvis siderne caches. Ikke verificeret af mig ud over at læse toppen af `sw.js`.
- **Ikke-`.ikke-print`-elementer genereret af JavaScript:** uenig, for opskriftssiderne er statisk HTML uden JS-genererede relaterede retter (ifølge designet).
- **Mobil PDF/iOS ignorerer `@media print`:** uenig; iOS Safari anvender print-CSS ved Del → Udskriv. Ikke et krav at tjekke.
- **Test på tre viewport-bredder:** uenig; print bruger papirstørrelse, ikke skærmbredde. Skærmtesten på 390 og 1280 px i designet er nok.

### Foreslået ændring af designet (konkret tekst til UX Designer)
Tilføj under "Sådan opfyldes acceptkriterierne":
- "(6) Test print-emulering med den opskrift, der har flest ingredienser/trin; teksten må ikke klippes, og `.kort` må ikke have `break-inside: avoid`, hvis listen er højere end én side (`.kort` med >14 linjer får `break-inside: auto`)."
- "(7) Ingen farve- eller baggrundsafhængighed i print: titel, ingredienser og trin kan læses uden baggrundsfarver (test med `print-color-adjust: economy`), og ingen `a[href]::after` udskriver adresser."
- "(8) Udvikleren tjekker, om opskriftssider caches i `sw.js`; hvis ja, hæves `VERSION`, ellers ikke."

## Emne 2: "Spis ude" og dagknapper, skjult navn skal indeholde synlig tekst

**Spørgsmål:** Er det foreslåede `aria-label`-skema ("Byt mandag: <ret>", "Spis ude mandag: <ret>", "Tilføj igen mandag") samt stak-/ikon-reglerne under 360 px komplet?

(Kun kritisk runde, som reglerne foreskriver ved flere emner.)

### Modellens kritik (kort) og min vurdering
- **Ingen længdegrænse på `aria-label` med langt retnavn:** delvist enig. Retnavne er korte i datasættet (typisk 2–5 ord), og afkortning med "…" ville gøre navnet unøjagtigt for skærmlæser. Jeg afviser ellipsis og `aria-describedby`; men accepten bør kræve en test med det længste retnavn i `retter.json` (navnet må ikke skabe vandret scroll; `aria-label` påvirker ikke layout, så det er kun kontrol af at teksten er fornuftig).
- **Brug `aria-pressed="true"` på "Spis ude":** uenig. Designet forklarer, at "Spis ude" ikke er en til/fra-knap; dagen får en anden knap, "Tilføj igen". `aria-pressed` ville give en forkert tilstand. Modellen overså begrundelsen i teksten.
- **Ikoner uden alt-tekst er usynlige for skærmlæsere:** uenig. Ikonerne er dekorative (`aria-hidden`), og knappen har tekst. Modellens forslag (`role="img"` + `aria-label`) ville give dobbelt oplæsning.
- **"Seks knapper pr. dag" / ulogisk fokusrækkefølge:** delvist enig. Der er højst to-tre knapper pr. dag, ikke seks, men designets tab-rækkefølge (Byt → Spis ude) bør testes også i den fravalgte tilstand ("Tilføj igen" skal være eneste handling og fokuserbar). Tilføj til accepten.
- **Tom tilstand "ingen tilbud i dag":** uenig; ikke relevant her. Kortet viser altid en ret, og tilbud er et separat emne.
- **Ikon skjult under 360 px, men 66 px bredde, tekst kan afkortes:** delvist enig. Designets egen beregning (74 px > 66 px med ikon) er målt på skøn. Test på 320 px skal faktisk vise, at "Spis ude" (13 px tekst, ca. 56 px) ligger inden for knappen; hvis ikke, må knappen kunne bryde til to linjer eller kortets knaprække stakkes, men teksten må ikke forkortes.
- **Kontrollen kan godkende "Spis ude mandag: " uden retnavn:** enig, og det er det bedste punkt. Kontrollen bør kræve begge dele: aria-label starter med den synlige tekst, og for Byt/Spis ude indeholder retnavnet (og ikke ender på tegnet ":" eller mellemrum).

### Foreslået ændring af designet (konkret tekst til UX Designer)
Tilføj under acceptkriterierne:
- "(6) Kontrollen kræver, at `aria-label` på Byt og Spis ude **begynder** med den synlige tekst og **indeholder retnavnet** (ikke ender på `:` eller mellemrum), og at to knapper på siden aldrig har samme navn."
- "(7) Test med det længste retnavn i `retter.json` på 320 px: ingen vandret scroll."
- "(8) Tab-rækkefølge testes også for en fravalgt dag (kun 'Tilføj igen')."
Ingen `aria-pressed`; ingen ellipsis i `aria-label`.

## Samlet

- Modellen fandt få nye ting. Det bedste: kontrol af at navnet både starter med den synlige tekst og indeholder retnavnet; test med flest ingredienser/længste retnavn; forbehold om cache i `sw.js`.
- Flere forslag var forkerte eller generelle (browserstøtte af `break-inside`, `aria-pressed`, `max-height: 30mm`, tvungne sideskift), og de er afvist med grund ovenfor. Den kreative runde gav ingen idé, der passer til produktets mål.
- Intet er sendt til modellen ud over krav og designbeskrivelser i mine egne ord; ingen personoplysninger, nøgler eller kode.

Nyttigt: delvist
