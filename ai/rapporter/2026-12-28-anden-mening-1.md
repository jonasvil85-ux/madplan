# Anden mening 2026-12-28 (kørsel 1)

Udløst af en ændring i `ai/BACKLOG.md` (`git diff HEAD~1 HEAD`): ét nyt krav fra Ejeren (biord-reglen) og ét krav, der kun er flyttet op i listen uden ændret tekst. Ingen designfiler. Model: gpt-oss-120b (rådgiver). 3 kald brugt: 1 kreativ og 2 kritiske, alle på emne 1. Der blev ikke sendt personoplysninger, kode eller feedback.

Ikke valgt som emne: "To retter, der ligner frokost" (DATA, A). Teksten er uændret siden i går og blev valideret i `2026-12-27-anden-mening-1.md`. Kravet er kun flyttet op i listen. Gentagelse ville være et spildt kald. Kartoffeluge-kravet er heller ikke ændret.

## Emne 1: Biord-reglen skal også fange "baconsvøb", "m/bacon" og "i bacon" (TEST, A)

**Spørgsmål:** Hvordan forhindrer man generelt, at en ingrediens kobles til et tilbud, hvor den kun er tilføjelse til en anden hovedvare, ud over de tre skrivemåder?

### Idéer (kreativ runde)
1. **Udvidet modifier-liste (konnektorer og biordsord i en tabel, ordgrænser):** **valgt**. Det er kravets kerne. Jeg gør den til en lille, synlig tabel (ingrediens + konnektorer), så flere ingredienser kan tilføjes uden ny kode.
2. **Ordklasse-tagger (spaCy):** afvist. Ny afhængighed i byggeren (klasse H-område), svag på korte danske tilbudsnavne, og kan ikke forklares, når den tager fejl.
3. **ML-klassifikator (BERT):** afvist. Uforklarlig, kræver træningsdata, og en prisfejl er værre end en manglende funktion.
4. **Brugermarkering af forkerte koblinger som spil:** afvist. Kræver brugerdata og indlogning, ikke rolig side, og bryder kravets ikke-mål.
5. **Match på stregkode (GTIN):** afvist. Tjek-data har ikke stregkoder, så det kræver en ny datakilde. Tanken "match på hovedvaren, ikke på navnet" er dog i tråd med idé 1.

### Modellens kritik (kort) og min vurdering
- **Normalisering uklar for "+", "&", bindestreg:** enig. Kravet nævner "+", men ikke "&" og ikke bindestreg. Bindestreg bør ses som mellemrum ("bacon-svøbt" = "bacon svøbt").
- **"Endelse i sammensat ord" er forvirrende, eksemplet viser bacon som forstavelse:** enig. Jeg skrev det selv uklart. Det rigtige er: bacon som **første led** i et sammensat ord, hvor andet led er en anden vare eller en omvikling.
- **"Bacon i skiver", "Bacon med røget paprika" afvises fejlagtigt (opfølgning):** uenig. Her står bacon *før* konnektoren, ikke efter, så reglen rammer dem ikke. Modellen læste reglen forkert. Eksemplet er dog en nyttig positiv test: konnektoren skal stå **før** bacon.
- **"Tern af bacon og svinekød" afvises fejlagtigt:** uenig. Bacon står før "og", ikke efter. Men "og svinekød" viser, at et tilbud kan have to varer lige vigtigt; mit forslag er at lade et sådant tilbud matche som i dag (hovedvaren er bacon).
- **"Oksemørbrad bacon-svøbt" slipper igennem (bindestreg):** enig. Det er et rigtigt hul og er det samme som "baconsvøb" med en bindestreg. Ses bindestreg som mellemrum, skal reglen også fange "bacon svøbt/svøb".
- **"Baconost" slipper igennem:** delvist enig. Det er en ægte vare, hvor bacon kun er smag. Jeg vil ikke åbne for alle sammensatte ord (så ryger "baconterninger" og "baconstrimler", som er ægte bacon). Derfor en lille, **eksplicit** liste over andet led (svøb, svøbt, ost, sauce, smag, dressing, pålæg), ikke et generelt "første led".
- **"Bacon-chili sauce" (usikker):** delvist enig, hører under samme liste. Modellen markerede selv, at den var usikker; jeg har ikke set tilbudsnavnet i data (ikke verificeret).
- **Generelt:** svaret blev klippet efter få punkter i det første kritiske kald, og opfølgningen indeholdt tre fejlslagne eksempler ud af seks. Ingen af dem er verificeret mod rigtige tilbudsnavne.

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til accept i kravet "Biord-reglen skal også fange ...":
- "(4) Normalisering før reglen: små bogstaver, `m/`, `m.` og `m ` ses som `med`, bindestreg og `/` ses som mellemrum, `&` og `+` ses som `og`."
- "(5) Biord = bacon står **efter** `med`, `og`, `i` eller `+`, eller bacon er første led i et sammensat ord, hvis andet led står på en lille, synlig liste (svøb, svøbt, ost, sauce, smag, dressing). Ikke ethvert sammensat ord: `baconterninger`, `baconstrimler` og `Bacon i skiver` er ægte bacon og matcher som i dag."
- "(6) Konnektor-tabellen (ingrediens + konnektorer + andet led) er et sted i `bibliotek_typer.py`, så en ny ingrediens ikke kræver ny logik."
- "(7) Positive tests ud over de tre syntetiske afvisninger: `Bacon i skiver`, `Bacon med røget paprika` (bacon før konnektor), `Baconterninger` matcher stadig; ingen kobling giver normalpris, aldrig en byggefejl."
- "(8) Byggerens log lister de tilbudsnavne, reglen udelukker, så en falsk udelukkelse kan ses (som i 12-27-rapporten)."

Nyttigt: delvist. Modellens idéer var mest generelle og uden værdi for et lille, forklarligt filter. Men bindestregs-hullet ("bacon-svøbt"), den uklare "endelse"-formulering i mit eget krav og risikoen ved at åbne for alle sammensatte ord (baconterninger) kom frem, og de giver en bedre accept.
