# Anden mening 2026-11-29 (kørsel 1)

Nyt i `ai/BACKLOG.md` (HEAD~1..HEAD): (a) HASTER-kravet om dyre retter er omformuleret (accept 5 og 6, tredje forsøg); (b) nyt [TEST]-krav: kontrollen skal også se biblioteksretter over 450 kr i "Vælg selv". Ingen ændringer i `ai/design/`.
Emne 2 er samme problem set fra testsiden og er dækket af dialogen om emne 1; ingen separat kritisk runde (spild af kald). 2 af 3 kald brugt.

## Emne 1: Dyre retter (>450 kr for 4) må aldrig nå brugeren (HASTER + TEST-kravet)
Spørgsmål i én linje: hvordan undgår vi, at dyre eller fejlkoblede retter når brugeren, uden at hver ny avis gør main rød?

### Idéer fra den kreative runde
1. **Automatisk pris-filter ved import** (retter over 450 kr mærkes og fjernes fra den offentlige liste): **valgt (delvist)**. Som sikring i visningen, ikke som erstatning for at rette koblingen.
2. Budget-stjerner fra brugerne: **afvist**. Kræver brugerdata og aktivitet, vi ikke har; fejlkoblinger er en datafejl, ikke en smagssag.
3. Gamificeret "450-kr-challenge": **afvist**. Skaber uro på en side, der skal være rolig; løser ikke fejlkoblingen.
4. Vend på hovedet: standard viser kun retter under 450 kr, resten i en "Premium-menu": **afvist som menu**, men tanken om en synlig forklaring er med i forslaget nedenfor. En ret til over 450 kr for 4 er i praksis næsten altid en fejl, ikke en luksusret.
5. AI-genererede opskrifter ud fra tilbud: **afvist**. Strider mod "opfind aldrig priser/produkter" og kræver stor ny H-kode.

### Modellens kritik (omskrevet)
- "Beregnet pris for 4" er ikke defineret nok (enhedspris, pakke, gennemsnit?).
- Konflikt: mindst 40 retter pr. butik kan bryde, hvis filteret fjerner for mange.
- Glemt: fallback, når en butik falder under 40; brugeren får ingen forklaring på, at en ret er skjult.
- Risiko: skjulte retter kan give ensformigt udbud.
- Forslag: hæv grænsen midlertidigt til 500 kr; vis "Skjult pga. pris"; regressions- og enhedstests.

### Min vurdering
- **Enig:** prisen skal defineres entydigt (samme `ugePris`/retpris-beregning som kontrollen og siden bruger, ingen ny formel). Fallback ved <40 retter skal være en klar regel, ikke en stille ændring.
- **Uenig:** at hæve grænsen til 500 kr ved få retter. Det ville netop lade fejlkoblede retter slippe igennem, når data er dårligst. Rigtig fallback: butikken viser færre retter og bygget/kontrollen fejler (så fejlen rettes), eller retter erstattes af billigere biblioteksretter. 450 kr-grænsen er et ikke-mål at ændre.
- **Uenig:** "Skjult pga. pris"-indikator til brugeren. En skjult fejlkobling er ikke noget, brugeren skal se; det giver uro og forvirrer. Skjulte retter hører til i byggerlogget og kontrollen.
- **Delvist enig:** regressionstest. Ja (rød-hold med kunstig ret til 500 kr står allerede i det nye TEST-krav).
- **Vigtig bemærkning (min egen):** en skjule-sikring i visningen er H (ugeforslagets beregning, `index.html`) og går ud over det tredje forsøgs hovedmål, "enkleste vej". Den bør være et eget, senere krav, ikke en del af HASTER-forsøg 3, ellers risikerer endnu en afvisning på omfang. Sikringen må heller ikke dække over fejl: kontrollen skal stadig fejle ved en ret over 450 kr i data.

### Foreslået ændring af kravene
1. **HASTER (forsøg 3):** uændret enkleste vej (fjern de seks retter eller ret koblingen). Tilføj kun: "Kontrollen regner med samme pris som siden viser (samme funktion), ikke en ny formel."
2. **[TEST]-kravet:** tilføj accept (5): "ved færre end 40 retter i en butik fejler kontrollen (ingen stille hævning af grænsen)". Og: "kontrollen genbruger sidens egen prisfunktion, så tallene ikke kan afvige."
3. **Nyt, lavere prioriteret [UX][H]-krav (forslag til Ejeren):** "Sikringsnet: en ret over 450 kr for 4 vises ikke i 'Vælg selv' eller ugeforslaget, og tælles i byggerlogget. Ingen besked til brugeren. Accept: før/efter-tal for 9 butikker, mindst 40 retter pr. butik uden sikringens hjælp, rød-hold med kunstig ret til 500 kr."

## Emne 2: Kontrollen ser biblioteksretter
Dækket af emne 1 (forslag 2 ovenfor). Intet separat kald.

Nyttigt: delvist. Idéen om en runtime-sikring ud over testen var ny for mig og er værd at overveje som eget krav; modellens øvrige råd var generelle eller (hævet grænse, synlig indikator) i strid med produktets mål.
