# Anden mening 2026-12-24 (kørsel 2)

Udløst af: ny designfil `ai/design/2026-12-24-mobil-byt-ret-butikvalg.md` (eneste ændring i `HEAD~1..HEAD`; backloggen er uændret). Ét emne, to kald (kreativ + kritisk). Tredje kald ikke brugt.

## Emne: Mobil – "Byt"/"Spis ude"-knapper og butiksvalg (UX Designer)
**Spørgsmål i én linje:** Er løsning B (synlig handlingsrække med to 44 px-knapper under retnavnet, liste-ikon med 44 px zone, butiksfelter 44 px) den rigtige måde at gøre tryk-fladerne sikre på 150 px brede kort?

### Idéer fra runde 1 (kreativ)
| Idé | Valgt/afvist | Hvorfor |
|---|---|---|
| 1. "Swipe-&-Tap-bar": bundlinje med to knapper + swipe på billedet for at bytte/fjerne | Afvist (bundlinjen er allerede B; swipe afvist) | Swipe konkurrerer med den sidelæns scroll i kortrækken og er skjult for forældre |
| 2. Lang-tryk-menu bag ét ⋮-ikon | Afvist | Skjuler handlingerne; ét lille ikon er netop det problem, vi løser; lang-tryk opdages ikke |
| 3. Lodret "én-linje-plan" i stedet for kort | Afvist | Ændrer hele ugeforslagets form; langt større end kravet; kortene med billeder bærer de "spændende, forskellige retter" |
| 4. Træk-og-slip af handlings-"klistermærker" | Afvist | Tungt, dårligt med én hånd, nyt JS; strider mod "rolig side" |
| 5. Kortspil: ét tryk roterer gennem tilstande | Afvist | Ét tryk der kan slette en dag uden tydelig tekst er værre end i dag |
Ingen idé blev taget med; modellens bedste (1) bekræfter blot B. Idéerne gav ingen ny retning, men afvisningen gav et konkret argument mod gestik (se nedenfor).

### Modellens kritik (kort, omskrevet)
1. Den synlige liste-ikon-pille (ca. 28 px) viser ikke, hvor man kan trykke (zonen er usynlig).
2. "Spis ude" kan misforstås; den fjerner dagen.
3. Handlingsrækken kan overses i den sidelæns række.
4. Mangler ARIA/fokus/skærmlæser.
5. Mangler bekræftelse/undo ved "Spis ude".
6. Butikslogoer mangler aktiv tilstand + label; ✓ får `pointer-events: none`.
7. Swipe kan kollidere med tryk på liste-ikonet i billedhjørnet.
8. Pris/lager-info og "tilliden til priser" (ikke relevant for dette design).
Forslag: 44 px *synlige* flader, liste-ikon i fast bund-zone, undo-snackbar, labels "Skift ret"/"Marker som spis ude".

### Min vurdering
- **Pkt. 4 (ARIA/fokus): uenig.** Designet har allerede danske `aria-label`, `title`, `:focus-visible` med 2 px accentkant og tab-rækkefølge. Modellen har tilsyneladende ikke læst det (generelt råd).
- **Pkt. 6 (butiksfelter): uenig.** Valgt-tilstand findes (✓, `--valgt`); at ✓ er `pointer-events: none` og `aria-hidden` er hele pointen, og hele feltet er knappen.
- **Pkt. 8 (pris/lager): uenig,** uden for emnet; ingen beregning røres.
- **Pkt. 2 (forståelighed af "Spis ude"): delvist enig.** Designet vælger allerede ordet fordi "Fjern" læses som "slet retten". Men modellen har ret i, at den ikke siger, at *dagen forsvinder fra indkøbslisten*. Det er det, forælderen skal vide. Det løses bedst med feedback efter tryk, ikke med længere knaptekst (knappen er kun ca. 65 px bred, og "Marker som spis ude" passer ikke; designet siger netop, at teksten ikke må forkortes/forlænges ved pladsmangel).
- **Pkt. 5 (undo): delvist enig.** "Tilføj igen" findes allerede på fravalgte kort og er i praksis undo (ingen bekræftelsesdialog, der ville være tung på en rolig side). Hullet er, at den fravalgte dag ikke selv forklarer, hvad der skete. En snackbar er ny JS og ny animation; afvises, men det fravalgte kort skal være tydeligt (se forslag 2).
- **Pkt. 1 og 3 (liste-ikonets synlighed, overset række): delvist enig.** Liste-ikonet er det eneste mål, der stadig er lille synligt (28 px pille, 44 px usynlig zone). Det er det samme "usynlige zone"-kompromis, designet afviste for A, men her overlapper zonen intet, så det er forsvarligt. Det er dog en ærlig forskel mellem målingen (grøn) og oplevelsen, og bør måles/tjekkes på rigtig mobil. Pkt. 3 afvises: handlingsrækken står under retnavnet, i kortets naturlige læsefølge, og er synlig uden at man gør noget.
- **Pkt. 7 (swipe-kollision med liste-ikon): enig i risikoen, men den er ikke ny.** Ikonet ligger i billedet, og man stryger ofte hen over billeder. Designet flytter ikonet til nederste højre hjørne og gør det til *eneste* mål i billedet; ordentligt. Skal dog afprøves: ved 150 px kort er en 44 px zone næsten 30 % af kortets bredde, og en zone i billedets hjørne kan æde swipes, der starter dér. Se forslag 3.
- Modellens "flyt liste-ikonet til en fast bundzone" afvises: bunden har nu "Byt"/"Spis ude", og et tredje mål dér ville give tre knapper på 150 px, som er præcis den trængsel, vi slap af med.

### Foreslåede ændringer af designet (konkret tekst)
1. **Tilføj til "Tilstande" → fravalgt dag:** "Fravalgte dagkort vises dæmpet (billedet i gråtoner, retnavnet gennemstreget ikke; i stedet en linje øverst på kortet: 'Spiser ude'), så man kan se, hvad der er sket, og 'Tilføj igen' fungerer som fortryd. Ingen bekræftelsesdialog og ingen snackbar." Tjek, at indkøbslisten allerede ikke tæller en fravalgt dag med (bør ikke ændres her; blot verificeres i Browser-QA).
2. **Tilføj under liste-ikonet:** "Den synlige pille gøres 32 × 32 px (ikke 28 × 22) med tydelig kant, og zonen er 44 × 44 px. Browser-QA tjekker på 390 px og 360 px, at et sidelæns stryg, der starter i billedets nederste højre hjørne, stadig kan scrolle rækken (ellers sæt `touch-action: pan-x` på zonen, så stryg går igennem, mens tryk virker)."
3. **Tilføj til accept (4b):** "Browser-QA måler 'Byt', 'Spis ude', 'Tilføj igen', liste-ikon og butiksfelter ≥ 44 px, og at ingen to tryk-zoner i samme kort overlapper (mål med `getBoundingClientRect`)." Det er Indvending 1 og 2 i designet, men med overlapskravet, som er det der faktisk fanger A's fejl.
4. **Skriv ærligt i designet:** "Størrelsesmålet kan være grønt, uden at oplevelsen er rigtig; Jonas prøver siden på sin telefon (er knapperne lette at ramme? er 'Spis ude' forståeligt?), når den er udgivet."
5. Designets egne Indvendinger (1-5 til Ejeren) står ved magt; jeg er enig i dem, især at kravet skal gælde alle 30 flader og tærsklen være 44 px.

**Nyttigt: delvist.** Idéerne (runde 1) gav intet nyt, men afvisningen skærpede argumentet mod gestik. Kritikken gav to ting, jeg ikke havde med: (a) den fravalgte dag forklarer ikke selv, hvad der skete, og (b) liste-ikonets 44 px zone kan æde sidelæns stryg i billedhjørnet. Resten var generelle råd eller allerede dækket i designet.
