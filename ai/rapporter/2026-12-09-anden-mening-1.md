# Anden mening 2026-12-09 (1)

Udløst af ændringen i `ai/BACKLOG.md` (commit e80130d): Ejerens forsøg 8 på "Kost: Uden svinekød" (trin 1). Ingen ændringer i `ai/design/`. Ét emne (Product Owner). Brugt 2 af 3 kald (1 kreativ, 1 kritisk). Det andet backlog-krav i diffen (afkrydsning af to TEST-punkter) er ren status og er ikke valideret.

## Emne 1: Kost trin 1, "Uden svinekød", forsøg 8 (Product Owner)
**Spørgsmålet:** hvordan gøres kostfilteret pålideligt, så det hverken skjuler gode retter eller lader svin slippe igennem, når tilbud er grupper af alternativer, og gemte valg også skal filtreres?

### Idéer (kreativ runde)
1. **Central tabel med normaliserede ingrediens-ID'er, tjek af valgt variant + ID, gemte valg genscannes: delvist valgt.** Passer til forsøg 8 (variant + ingrediensnavn, filtrér gemt tilstand). Taget med: svin-afgørelsen ét sted, over normaliserede navne og varianter. Afvist: modellens "kontakt os" som fallback (der er ingen support-kanal; siden siger ærligt, at der ikke er nok retter).
2. **Neuralt net / "pork-score": afvist.** Ikke-deterministisk, umulig at rød-holde og strider mod ærlige tal; kravet har allerede "ikke-mål: maskinlæring".
3. **Pork-Patrol-maskot: afvist.** Støj; ikke en rolig side.
4. **Omvendt filter, "pork-budget" som spil: afvist.** Vender problemet, men giver svin i udgangspunktet for en familie, der har sagt nej til svin. Forkert default.
5. **To adskilte opskriftsdatabaser, leverandørmærket: afvist som arkitektur, delvist valgt som idé.** Leverandører findes ikke, og en dobbelt database kan skride. Men tanken om at afgøre svin ud fra statiske data og ikke løbende parsing er med i forslaget nedenfor (testen over alle ingrediensnavne).

### Modellens kritik (kritisk runde, omskrevet)
- "Hele ord/ordstart" er uklart: bindestreger, sammensatte ord (svinekødssauce), flertal, stavemåder.
- "Samme pris-niveau" for en erstatning er udefineret (pris pr. portion? total? pr. butik?).
- Gemt tilstand: hvordan opdateres den, når en svineret fjernes, så en ny session ikke genindsætter den?
- Retter, hvor svin kun er valgfrit ("kødsovs med valgfri kødtype").
- Fallback i produktion, hvis ordlisten mangler en ny vare (testen fanger kun før udgivelse).
- Risiko: en "svinefri" plan hvor indkøbslisten alligevel har svin; dyrere erstatning bryder "lav pris".
- Forslag: ±10 % prisgrænse for erstatning, log og advarsel ved ukendt vare, integrationstest af lokal og sky, besked under 5 retter, "manuel tilføjelse".

### Min vurdering
- **Hele ord/ordstart, sammensatte ord: delvist enig.** Kravet har allerede ordgrænse-reglen fra forsøg 7, og "stegte"-fejlen var netop det. Men modellen peger på et ægte hul: *sammensatte* ord, hvor svin er *forleddet* (svinekødssauce, svinemørbrad, svinekam), skal ramme, mens *efterled* (hamburgerryg er svin ved sit eget navn, "kyllingesvin" findes ikke) ikke må give falske hits. Forslag: ordlisten angiver pr. ord, om den matcher som ordstart ("svine", "flæsk", "bacon") eller kun som helt ord ("ryg", "steg"). Kontrollanten bør have rød-hold for begge.
- **Udefineret pris-niveau: uenig, delvist.** Der er ingen "pris-niveau"-regel i kravet; erstatning er den eksisterende vælg-en-ret-mekanisme (samme som Byt), som allerede har pris-loftet i `pool()` (526befc). ±10 % er et nyt tal uden belæg og risikerer at tømme puljen i butikker med få retter. Afvist. Enig i, at erstatningen aldrig må gøre ugeprisen dårligere uden at sige det: rapporten viser ugepris før/efter, som allerede er et krav.
- **Gemt tilstand: enig, men kravet dækker det.** (R3) beskriver `start()`/`gendan()` for både lokal og sky med Chromium-test. Modellens bekymring, at en *ny* session genindsætter svin, er det samme tilfælde. Præciseringen nedenfor tilføjer, at testen kører to gange i træk (gem, genindlæs, tjek igen), så filtreringen ikke kun virker første gang.
- **Valgfrit svin ("kødsovs med valgfri kødtype"): enig, nyt.** Vi har ikke tænkt på det eksplicit. Retter med en tilbudsgruppe, hvor mindst én, men ikke alle, varianter er svin, er præcis tilfældet fra R1. Reglen "en ret holdes ude først, når den *viste* variant er svin" dækker det, så længe den viste variant er den, indkøbslisten faktisk bruger for den butik. Nyt: tilføj en test, hvor ugens tilbud skifter til en svinevariant, og tjek at retten forsvinder (rød-hold på dataændring, ikke kun på kode).
- **Fallback ved ukendt vare i produktion: delvist enig.** Testen er den eneste rigtige beskyttelse; en advarsel til brugeren i produktion er støj ("rolig side") og kan ikke formuleres ærligt, når siden ikke ved, hvad den ikke ved. Afvist: UI-advarsel, log. Taget: testen fejler på ukendte ingrediensnavne, og testens fejlbesked nævner ingrediens og rettens navn (står allerede fra forsøg 6).
- **"Manuel tilføjelse af retter": afvist.** Findes ikke i produktet og er ikke en del af dette krav.
- **"Indkøbslisten har svin i en svinefri plan": enig, vigtigste risiko.** Det er det, R3 skal fange. Tilføj en samlet slutkontrol i Chromium-testen: efter filtrering må ingen linje på indkøbslisten have en variant, der er svin.
- **Generelle råd** ("versionering af ordlisten", "integrationstests") uden konkret indhold er ikke taget med ud over det, der står ovenfor.

### Foreslået ændring af kravet (tekst til Ejeren, forsøg 8)
Tilføj efter (R3):
"(R4) Svin-afgørelsen ligger ét sted (én ordliste/funktion over normaliserede ingrediensnavne og viste varianter). Pr. ord står det, om det matcher som ordstart (`svine`, `flæsk`, `bacon`; sammensatte ord som svinekødssauce rammer) eller kun som helt ord (`ryg`, `steg`, `filet`). Test begge veje. (R5) En test over ALLE ingrediensnavne i opskriftsbiblioteket og alle varianter, der kan vises, fejler hvis et navn ikke er klassificeret; fejlbeskeden nævner ingrediens og rettens navn. (R6) Rød-hold på data: skift ugens tilbud for en ret til en svinevariant (fx hamburgerryg som den viste variant) og tjek, at retten forsvinder; skift tilbage og tjek, at den kommer igen. (R7) Chromium-testen gemmer, genindlæser og tjekker to gange i træk (lokal og sky), og tjekker til sidst, at ingen linje på indkøbslisten har en svinevariant. Ikke-mål: ±10 %-prisregel for erstatning, advarsler i brugerfladen ved ukendte varer, manuel tilføjelse af retter."

Nyttigt: delvist (idéen om sammensatte ord med forled/efterled, valgfri-svin-tilfældet som test på dataændring og slutkontrollen af indkøbslisten var nye; resten var allerede i kravet eller generelle råd).
