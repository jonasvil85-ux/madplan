# Anden mening 2026-12-08 (2)

Udløst af designfilen `ai/design/2026-12-08-kost-trin-2-ingen-koed-fisk.md` (commit 53c7187). Ingen ændringer i `ai/BACKLOG.md`. Ét emne (UX Designer). Brugt 2 af 3 kald (1 kreativ, 1 kritisk). Rapport 1 samme dag handlede om backlog-kravene (ordliste og lukket-verden-test); den er ikke gentaget her, og designet har allerede taget den med (indvending 2).

## Emne 1: Kost trin 2, "Ingen kød eller fisk" (UX Designer)
**Spørgsmålet:** hvordan får en familie uden kød en god oplevelse, når der kun er 0-6 kødfri retter pr. butik?

### Idéer (kreativ runde)
1. **Brugeruploadede kødfri opskrifter, tagget med tilbuds-SKU: afvist.** Kræver konti, moderation og SKU-data, vi ikke har (Tjek-data har ikke SKU). Giver en kost-garanti på ukontrolleret input.
2. **Kryds-butik-mix ("Supermarked-Mix-Match"): delvist valgt.** Selve idéen om, at puljen vokser, når man bruger to butikker, passer til produktet (9 butikker, flere kan allerede vælges). Men en automatisk blanding af tre butikker og en samlet liste er for meget og strider mod "ærlig pris". Taget med som ét valgfrit, ærligt forslag, højst to butikker (se nedenfor).
3. **AI-kokken, der finder på nye retter af tilbudsvarer: afvist.** Opfinder retter og mængder, og "opfind aldrig produkter" og klasse H (mængder) taler imod. Retter skal komme fra biblioteket.
4. **Børne-spil med avatar og QR/AR: afvist.** Ikke rolig side; ikke relevant for en for lille pulje.
5. **"Nul-plan": kun kødfri tilbud som liste: afvist.** Tilbudstekster er åbne tekster, så et "kødfri"-løfte kan ikke holdes (designets indvending 3), og det ville være et andet produkt.

### Modellens kritik (kritisk runde, omskrevet)
- Reglen "mindst 2 retter mere end bedste enkeltbutik" er svær at forstå; man kan tro, kombinationen altid er bedre.
- Tallet ved butikken ("Netto · 5 retter") kan forveksles med pris eller lager.
- Beskeden "Kun N kødfri retter" kan se ud som en fejl.
- Forældre kan føle sig tvunget til to butikker; vis ekstra retter og samlet pris, evt. kørselstid.
- Mangler: dato for priser, allergier, børneportioner, transporttid; gem valget på tværs af sessioner.
- Fallback: "inkluder 1 kødret" for at undgå tomme lister.

### Min vurdering
- **Reglen er svær at forstå: uenig.** Reglen er en tærskel i logikken, ikke noget brugeren ser. Brugeren ser kun ét forslag med tal ("9 kødfri retter med Netto + Rema"), eller intet. Dog enig i, at forslaget aldrig må lyde som "bedre": ordlyden skal sige, at det kræver to butikker.
- **Tal ved butikken kan forveksles med pris: delvist enig.** Teksten "5 retter" står allerede med ordet "retter", men designet bør skrive "5 kødfri retter" (13 px, `--text-3`), så det ikke kan læses som pris eller lager. Taget med.
- **Besked ligner fejl: uenig.** Designet har allerede rolig tone ("Her er dem, vi har"), amber og to knapper; den eneste rigtige afhjælpning er flere retter (DATA-kravet, indvending 1).
- **Pris og kørselstid: delvist.** Pris pr. butik og samlet er enig (det følger "forbrugspris og indkøbspris er to forskellige tal" og eksisterende delt indkøbsliste). Estimeret kørsel afvises: vi kender hverken brugerens adresse eller afstand, og et tal ville være opfundet.
- **Dato for priser, allergier, børneportioner: uenig/ikke relevant her.** Dato for tilbud er en eksisterende flade; allergier er dækket af noten under gruppen; portioner er uændret (2+2). Generelle råd uden konkret indhold for dette krav.
- **Gem på tværs af sessioner: uenig.** Valget gemmes allerede lokalt (localStorage), ikke kun i hukommelsen; det forsvinder ikke ved genindlæsning. Modellen misforstod "lokalt".
- **Fallback "inkluder 1 kødret": uenig.** Bryder valget og lover noget, brugeren ikke bad om; beskeden og "Prøv en anden butik" løser det ærligt. En vegetar skal aldrig få kød i et "kødfrit" valg.

### Foreslået ændring af designet (konkret tekst til UX Designer)
Tilføj i afsnit 4 (Tilstande), efter "Flere butikker valgt":
> - **Kombinationsforslag (valgfrit, aldrig forvalgt):** Når den valgte butik har under 7 kødfri retter, og to butikker tilsammen giver mindst 2 flere forskellige kødfri retter end den bedste enkeltbutik, vises under beskeden én linje: `Med [Butik A] + [Butik B] har du [N] kødfri retter. Det kræver, at du handler begge steder.` og knappen `Vælg begge` (44 px). Højst to butikker. Intet forslag, hvis betingelsen ikke holdes. Indkøbslisten deles pr. butik, og prisen vises pr. butik og samlet. Ingen kørselstid eller afstand. Forslaget er en genvej til den eksisterende flerbutiks-valg, ikke en ny flade. Retterne tælles som forskellige retter (samme ret hos begge tæller én gang). Ved "Alt" og "Uden svinekød" vises forslaget ikke.
Ret i afsnit 4, punktet om butiksvælgeren: tallet skrives `Netto · 5 kødfri retter`.
Tilføj acceptkriterium: Chromium-test ved 390 px viser forslaget uden vandret scroll; "Vælg begge" vælger netop de to butikker, og ugeforslaget bruger retter fra begge.
Åben risiko til QA: flerbutiksvalget skal allerede kunne give en samlet liste og pris uden dobbelttælling; det er H (indkøbsliste), så det kræver den skærpede validering. Hvis flerbutiksvalget ikke kan dette i dag, skal forslaget vente, og det skrives i kravet.

Nyttigt: delvist. Modellen gav én idé (kryds-butik-forslag med tal), som designet ikke havde som et konkret, ærligt tryk; resten af kritikken var enten allerede dækket i designet, generel, eller baseret på en misforståelse ("gem lokalt").
