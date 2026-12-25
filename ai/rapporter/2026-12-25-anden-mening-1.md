# Anden mening 2026-12-25 (kørsel 1)

Udløst af ændringen i `ai/BACKLOG.md` (commit 8e99add): to nye krav fra Ejeren. Model: gpt-oss-120b (rådgiver). 3 kald brugt af 3.

## Emne 1: [UX] [A] "Spis ude"-knappens skjulte navn (Product Owner)
**Spørgsmål:** hvordan får vi aria-label til at indeholde den synlige tekst, og "Vælg selv" til at kunne læses ved 320 px?

**Idéer (kreativ runde):**
1. aria-label starter med den synlige tekst: **valgt**. Det er den simple løsning på kravet (WCAG "Label in Name").
2. "Vælg selv" brydes over to linjer i stedet for at klippes: **valgt (delvist)**. Jeg tager linjeskiftet; jeg afviser "ellipsis-toggle", fordi den er ekstra UI uden gevinst.
3. Ikon + tekst med aria-pressed: **afvist**. Ændrer designet, kravet er kun tilgængeligt navn. aria-pressed tages dog med som tilstandsangivelse (se nedenfor).
4. Kort-træk-og-slip-madplan: **afvist**. Stor omdesign, strider mod "rolig side".
5. Voice-first planlægning: **afvist**. Skør og uden for formålet; kravet er at knappen kan bruges med eksisterende stemmestyring.

**Modellens kritik (kritisk runde, om det opdaterede krav):**
- Knapper med samme tekst ("Spis ude") får samme navn, så skærmlæserbrugere kan ikke skelne dem: navnet skal indeholde retnavnet.
- Tilstanden (tændt/slukket) skal være entydig; aria-pressed kun hvis det er en sand til/fra-knap.
- Navnet skal opdateres i DOM ved tilstandsskift.
- Danske stemmestyringer: "Spis ude" kan misforstås som kommando; test.

**Min vurdering:**
- Unikt navn med retnavn: **enig**. Det er den konkrete gevinst og stod ikke i kravet.
- aria-pressed og stabilt navn: **delvist enig**. Hvis knappen både sætter og fjerner "spis ude", er den en til/fra-knap: så er stabilt navn ("Spis ude: <ret>") + `aria-pressed` bedre end at skifte navn mellem "Spis ude" og "Fjern … – spiser ude". Modellens forslag "Fjern spis-ude: <ret>" som navn i slukket tilstand afviser jeg: det har igen en anden start end den synlige tekst. Hvis knappens synlige tekst skifter (fx til "Fjern"), skal navnet følge den synlige tekst.
- Stemmestyringen som "forlad siden"-risiko: **uenig/uden belæg**. Modellen gætter; ingen kendt stemmestyring tolker "Spis ude" sådan. Jeg tager kun en manuel test med i accept, ikke en ændring.
- "Test med danske assistenter": generelt råd, tages ikke med som krav (Browser-QA kan ikke gøre det).

**Foreslået ændring af kravet (tekst til Product Owner):**
> Tilføj til Krav: "Hver knap med den synlige tekst "Spis ude" har et tilgængeligt navn, der **begynder** med den synlige tekst og indeholder retnavnet (fx "Spis ude: Chili sin carne"), så to knapper aldrig har samme navn. Hvis knappen både tænder og slukker, bruges `aria-pressed` til tilstanden, og navnet er det samme i begge tilstande. Skifter den synlige tekst, skifter navnet med, så det altid indeholder den synlige tekst." Tilføj til Accept: "(6) ingen to knapper på siden har samme tilgængelige navn; (7) kontrollen tjekker, at navnet indeholder den synlige tekst, for alle knapper med synlig tekst."

## Emne 2: [TEST] [A] Ens fejlformat i byggeren (Product Owner)
**Spørgsmål:** hvad er svagt ved kravet om ens `FEJL butik=… regel=…` for alle fejltyper? (Kun kritisk runde, jf. højst 3 kald.)

**Modellens kritik:**
- Ingen regel for parsing af `butik=`/`regel=`, når værdier har mellemrum eller tegn (fx "Coop 365", "pris>100 kr").
- Flere fejl på én linje ikke nævnt.
- Ingen schema eller kanttilfælde (manglende butik/regel, tom linje, dubletter) i testen.
- Byte-identisk kræver deterministisk output.
- Forkert parsing → forkert automatisk rettelse → forkerte priser.
- Anbefaling: JSON-linjer med obligatoriske felter og en checksum i stedet for byte-sammenligning.

**Min vurdering:**
- Præcist format for værdier med mellemrum/tegn: **enig**. Rigtigt og manglende i kravet. Butiksnøgler bruges i stedet for butiksnavne (fx `minkoebmand`, `365discount`), og `regel` skal være en kort nøgle uden mellemrum; resten af detaljerne efter fast felt (`detalje=` sidst, fri tekst).
- Én fejl pr. linje: **enig**. Skal stå i kravet.
- Test med kanttilfælde (fejl uden butik, fejl uden regel): **delvist enig**. Mindst tre fejltyper er i kravet; tilføj at testen også kontrollerer, at en linje uden butik eller regel ikke kan opstå.
- JSON-linjer: **uenig**. Kravets formål er også at holde fejlen læsbar for mennesker i en CI-log, og det eksisterende `FEJL …`-format er allerede indført for grænsefejl. At skifte format er et større indgreb end kravet ("Ikke-mål: ændre data" gælder ikke formatet, men det er mere end "ens"). Nøgle=værdi med faste nøgler er nok.
- Checksum i stedet for byte-sammenligning: **uenig**. Byte-identisk er allerede en strengere og enklere test af, at data er uændret; byggerne er i forvejen deterministiske (kravet vil fange det, hvis ikke). Ikke et problem at tage ind.
- Risiko for forkert automatisk rettelse: **delvist enig**. Det er en reel risiko, men ligger i tilbudsrutinen, ikke i dette krav. Rutinens rettelser er stadig klasse H og går gennem Kontrollanten.

**Foreslået ændring af kravet:**
> Tilføj til Krav: "Format: én fejl pr. linje, `FEJL butik=<butiksnøgle> regel=<regelnøgle> detalje=<fri tekst til linjens slutning>`; `butik` og `regel` har ingen mellemrum." Tilføj til Accept: "(5) testen tjekker med et regulært udtryk, at alle fejllinjer matcher formatet, og at en fejl uden butik eller regel ikke kan udskrives (bygningen fejler i stedet med en klar tekst)."

## Hvad jeg ikke har kunnet tjekke
Jeg har ikke set koden eller siden i browser; knappens nuværende markup og hvilke fejltyper byggeren har er ikke læst i denne kørsel. Forslagene bygger på kravteksten i backloggen.

Nyttigt: delvist. Det nye var unikke navne pr. knap (retnavn i aria-label) og formatregler for værdier og én fejl pr. linje; resten var generelle råd eller overskud.
