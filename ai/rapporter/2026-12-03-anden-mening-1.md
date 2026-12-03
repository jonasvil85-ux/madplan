# Anden mening 2026-12-03 (kørsel 1)

Udløst af: ny post i `ai/BACKLOG.md` (commit 00bb6e1). Der var ingen ændringer i `ai/design/`. Ét emne, to kald (kreativ + kritisk) af tre mulige.

## Emne 1: [TEST] Søgetesten må ikke afhænge af dagens tilbud (Ejer, HASTER)
Spørgsmål: hvordan laves en ental/flertal-søgetest robust mod skiftende data, og hvordan overvåges de rigtige data uden at gøre main rød?

### Idéer (kreativ runde)
1. **Fast prøve-butik (fixture med 20-30 retter, ental og flertal)**: VALGT. Det er i praksis kravets accept 1; konstruerede prøveretter, der indlæses i stedet for dagens data.
2. **Golden-master-snapshot med tærskel og notifikation**: AFVIST. Tung maskine til et lille problem; vi har allerede en advarsel i kontrollen og ingen notifikationskanal i testen.
3. **AI-genereret syntetisk butik**: AFVIST. Ikke-deterministisk test er det modsatte af målet; ville give nye flaky røde builds.
4. **Tom-tilstand-check (søgning uden ramt ret viser "ingen resultater")**: VALGT. Billigt, og det vender problemet om: manglende pølse bliver en testet tilstand i stedet for en fejl.
5. **Udtræk søgning til rent modul og enhedstest**: AFVIST. Kravets accept 4 og ikke-mål forbyder at ændre søgningen i `index.html`; udtrækket er en H-nær ændring uden gevinst for brugeren her.

### Modellens kritik (kritisk runde)
Svaret var for det meste generelt: definér "logikken må ikke ændres", normalisering (store/små bogstaver, diakritik), definér tom-tilstand, UI til advarslen, tilgængelighed/ydeevne/XSS, format for testdata, og udtræk søgningen til et modul.

### Vurdering
- Normalisering og store/små bogstaver: **delvist enig**. Det er en rimelig ekstra prøve (fx "Tomater" og "TOMAT" mod prøveretten), men det er ikke en ændring af søgningen, kun en test af den. Tages med, kun hvis søgningen i dag allerede håndterer det; ellers noteres det som iagttagelse, ikke fejl.
- Tom-tilstand ikke defineret: **enig**. Præciseres: testen tjekker, at der kommer det tomme svar siden allerede viser i dag, uden at kræve ny tekst.
- Format for prøveretter: **delvist enig**. Skal stå i testfilen som en lille konstant i samme format som `retter`-data; ingen ny datafil.
- UI til advarslen, tilgængelighed, ydeevne, XSS: **uenig**. Modellen misforstod, at advarslen står i kontrollens output (CI), ikke på siden. De øvrige punkter er generiske råd uden konkret indhold.
- Udtræk til modul: **uenig**. Se idé 5.
- Risiko "kun advarsel kan overses": **delvist**. Det er den bevidste afvejning (rød main stopper sammenlægninger). Små skridt: advarslen skrives med ordet og butikken, så den kan ses i kontrolrapporten.

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj til Accept i det eksisterende krav:
- (5) Prøveretterne ligger som en lille konstant i testfilen i samme format som butikkens retter; testen indlæser dem i stedet for dagens data.
- (6) Testen tjekker også, at et ord uden prøveret giver den tomme søgetilstand, som siden allerede viser (ingen ny tekst).
- (7) Hvis søgningen i dag allerede ignorerer store/små bogstaver, dækkes det med én prøve (fx "Tomater"); er det ikke tilfældet, noteres det i rapporten, og søgningen røres ikke.
- (8) Advarslen for rigtige data nævner ord og butik i kontrollens output.

Nyttigt: delvist. Fixture-tilgangen og tom-tilstand-testen var allerede i kravet eller let afledt af det; normaliseringsprøven og advarselsteksten er de eneste små tilføjelser, jeg ikke havde med.
