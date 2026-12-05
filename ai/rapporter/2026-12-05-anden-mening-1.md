# Anden mening 2026-12-05 (kørsel 1)

Ændret siden sidst (HEAD~1..HEAD): `ai/BACKLOG.md` – to ændrede krav: (1) Kost, forsøg 4 (`[UX] [H]`, med sikkerhedsvinkel N3), (2) Pris-loft (`[BACKEND] [H]`, kun rapportrettelse + kontrolbemærkning). Ingen designfiler ændret. Model: gpt-oss-120b, 3 kald (1 kreativ, 2 kritiske).

## Emne 1: Kost – kun lokalt, egen nøgle (forsøg 4)
**Spørgsmål:** Hvordan sikres det, at kostvalget (kan afsløre religion) aldrig lækker til skyen og aldrig tabes ved login?

**Idéer (kreativ runde):**
1. Krypteret localStorage med nøgle fra HttpOnly-cookie – **afvist**: en cookie kan ikke læses af klientkode, så idéen er teknisk selvmodsigende, og kryptering på samme enhed beskytter ikke mod noget her.
2. "Hent alt, filtrér i browseren" – **valgt (delvist)**: præcis det, kravet allerede siger; gør det eksplicit, at al filtrering sker lokalt og at intet kostfelt indgår i nogen skyforespørgsel. Idéens testdel (opsnap netværkstrafik) er med.
3. Hash-commitment til Supabase – **afvist**: sender stadig noget om valget til skyen; en hash af to mulige værdier er trivielt at gætte.
4. QR/NFC-kostbadge – **afvist**: urealistisk for en familie-madplan.
5. Kun sessionStorage, spørg hver gang – **afvist**: tabet af valget ved genindlæsning var netop fejlen i forsøg 3.

**Modellens kritik (omskrevet):** "lokalt" udelukker ikke andre lagre; browser-sync (Chrome-sync) kan uploade localStorage; fejl-/analysesystemer kan sende hele localStorage; eksport (PDF/CSV) kan indeholde kostflaget; flere faner kan overskrive hinanden; testen bør opsnappe alle netværkskald, ikke kun Supabase-klienten; foreslår sessionStorage/krypteret IndexedDB.

**Min vurdering:**
- Netværksopsnap af *alle* kald, flere faner og eksport: **enig** – konkrete og billige.
- Analyse/fejlrapportering: **delvist enig** – relevant kun hvis siden har en sådan sending; hændelsesmålingen må ikke have kostvalget med. Skal tjekkes i koden, ikke antages.
- Chrome-sync/browser-sync: **uenig som krav** – ligger uden for vores kontrol og gælder alt i localStorage; nævnes højst som en kendt grænse i privatlivsteksten (grundlov, kun Jonas kan ændre).
- sessionStorage/krypteret IndexedDB: **uenig** – sessionStorage taber valget (modsiger kravet), og kryptering af en flag på samme enhed giver ingen reel beskyttelse.
- Det vigtigste, modellen ikke nævnte: **gamle sky-data**. Brugere, der allerede har fået `kost` i `user_metadata`/`brugerdata` fra forsøg 1-3 (hvis de nogensinde var live), har det liggende. Branchen har ikke været på main, så sandsynligvis intet, men det bør bekræftes.

**Foreslået ændring af kravet (tillæg til accept):**
- (8b) Testen opsnapper alle udgående netværkskald og alle skrivninger til Supabase-klienten, også ved login, logout og efter genindlæsning, og kræver, at ingen indeholder `kost` eller værdierne for kostvalget (begge retninger fra (8)).
- (8c) Statisk kontrol i `kontrol.py`: den lokale nøgle (`madplan-kost`) og kostvariablen må ikke stå i kode, der bygger objekter til `gemHusstand()`, `gemSky()`, hændelsesmåling eller feedback.
- (8d) To faner: valget i fane A ses i fane B efter genindlæsning (`storage`-hændelsen behøver ikke bygges; kun at senere skrivning ikke taber valget).
- (8e) Udskrift/eksport må ikke indeholde kostvalget, medmindre det står som en synlig, bevidst overskrift ("Uden svinekød") på indkøbsseddelen – UX-udvikleren vælger og skriver det i rapporten.
- Før grenen startes: tjek, at ingen live Supabase-brugere har `kost` i metadata (ellers: ryd det ved login, uden at læse det).

## Emne 2: Pris-loft – rød-holdet og butikspar
**Spørgsmål:** Hvordan sikrer man, at rød-holdet kun består, når kontrollen fejler på den rigtige grund (den dyre ret), og hvad kræves for at dække butikspar?

**Idéer:** ingen (kun kritisk runde, jf. reglen om flere emner).

**Modellens kritik (omskrevet):** rød-hold er kun defineret som "kontrollen er rød", ikke *hvorfor*; foreslår en struktureret kontrolstatus (`OVER_LIMIT_SINGLE`/`OVER_LIMIT_PAIR`) og at testen kun består ved den rigtige status; butikspar kræver testdata og en separat betingelse. Den foreslår også en samlet summering over 450 kr for et par.

**Min vurdering:**
- Rød-holdet skal kun bestå, når fejlteksten indeholder den konstruerede rets navn og prisen/ordet "450": **enig** – lille, konkret og løser kontrollens bemærkning om, at et nedbrud tæller som bestået. Ingen ny API nødvendig; nedbrud (uventet undtagelse/exitkode ≠ forventet) skal tælle som FEJLET.
- Summering af et butikspar over 450 kr: **uenig** – misforstår grænsen. 450 kr er et loft pr. ret pr. butik, ikke for en samlet uge. At bygge et pris-loft for par ville være en ny regel, ikke en lukning af et hul. Det rigtige spørgsmål er blot, om en ret kan komme ind i en parpulje uden at have gennemgået enkeltbutiks-udelukkelsen; det besvares med én test på de faktiske par-pooler (ingen ret i en par-pulje, som er udelukket i en af butikkerne, uden at det står i advarslen). Tag det kun med, hvis det er småt, som kontrollen selv skriver.
- Den strukturerede statuskode: **afvist** – overdimensioneret til et enkelt testscript.

**Foreslået ændring af kravet (tillæg):** accept (3) skærpes: "rød-hold består kun, hvis kontrollen fejler med en besked, der nævner den konstruerede rets navn og pris; et nedbrud eller en anden fejl tæller som FEJLET". Butikspar: valgfrit, kun hvis småt (se ovenfor); ellers eget lille krav.

## Samlet
Intet af dette er kodeændring i denne kørsel; Ejer og udviklere indarbejder det, de er enige i. Modellens idéer var for det meste svage (kryptering, QR-badge, hash), men den bekræftede, at netværksopsnap bør dække *alle* kald, og pegede på flere faner og eksport, som kravet ikke nævnte. Modellen misforstod pris-loftets enhed (pr. ret, ikke pr. uge). Ikke set: selve koden i grenen `ai/2026-12-04-ux`; alt ovenfor bygger på backlogbeskrivelsen.

Nyttigt: delvist
