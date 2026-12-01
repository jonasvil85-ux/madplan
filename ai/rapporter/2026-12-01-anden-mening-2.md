# Anden mening 2026-12-01 (kørsel 2)

Nyt i `git diff HEAD~1 HEAD`: to designfiler fra UX Designer, ingen ændring i `ai/BACKLOG.md`:
- `ai/design/2026-12-01-kost-uden-svinekoed-vegetar.md` – emne 1.
- `ai/design/2026-12-01-favoritter-stjerne.md` – emne 2 (har allerede indarbejdet rapport 1; her kun en kritisk runde på selve designet).

Kaldt modellen 3 gange af 3: kreativ + kritisk på emne 1, kritisk på emne 2.

## Emne 1: Kost – "Uden svinekød" / "Ingen kød eller fisk" (UX Designer)
**Spørgsmål:** Hvordan gøres kostvalget nyttigere, når de kødfri retter kun er ca. 6-17 pr. butik, og hvad er svagt ved designet?

### Idéer (kreativ runde)
1. *Vægt-skydere for kød/svin/fisk i procent* – **afvist:** flere kontroller og en regel, brugeren ikke kan gennemskue; bryder "rolig side" og kræver ny beregning i ugeforslaget (H).
2. *"Kødfri dag" / tema-uge i stedet for hele ugen* – **valgt (som senere trin):** løser netop datamanglen (1-2 kødfri aftener kræver kun 1-2 retter, ikke 7) og passer til familier, der gerne vil spise mindre kød uden at være vegetarer. Modellens version "syv kødfri retter eller én dag" er rodet; kun "1-2 kødfri aftener" tages.
3. *Mad-Mission / badge / kuponer* – **afvist:** gamification og kuponer passer ikke til "rolig side"; kuponer ville være opfundne tilbud.
4. *Køleskabs-scanner med AI* – **afvist:** uden for produktets omfang (skør, men ikke tænkbar uden stregkode-/billeddata og med persondata-risiko).
5. *Færdige låste uger bag én knap* – **afvist:** brugeren ville miste kontrol over retter og butik; designets tre rækker er allerede enkle.

### Modellens kritik (kort omskrevet, af kravet med "Kødfri aftener" tilføjet)
- Uklart, hvordan man vælger dagene; foreslår kalender med afkrydsning.
- "Ret"-linket viser ikke, hvad der kan rettes.
- Tomme dage uden vejledning kan efterlade familien uden aftensmad.
- "Ingen kød eller fisk" med æg/mejeri kan forvirre veganere.
- Generelle huller: portioner/antal personer, ugepris og pris-tidsstempel, login til synk, allergenfilter, tab af lokale valg ved browser-reset.

### Min vurdering
- **Enig:** "Kødfri aftener" skal beskrive, *hvem* der vælger dagene. Min anbefaling: brugeren vælger kun **antal** (1 eller 2), siden placerer dem i ugeforslaget; ingen kalender (overbygning, og dagene kan alligevel byttes med "Byt").
- **Enig:** tomme dage skal have en tydelig tekst. Designet har allerede "Ingen ret tilbage til den dag"; tilføj en knap "Vælg en ret selv" på tom dag, så familien aldrig står uden et næste skridt.
- **Delvist:** veganer-forvirring – undertekstens "Med æg og mejeri" dækker det; nævn ikke "vegansk" (vi lover det ikke). Ingen ændring.
- **Uenig:** portioner/antal personer (findes allerede i "Hvem skal spise med?"); ugepris og pris-tidsstempel (uden for dette krav, ikke en kostfunktion); login/synk (grundloven rører `auth.js`, og stærkere kontoløsning er ikke dette krav); allergenfilter (netop det vil vi *ikke* love, noten siger "ikke en allergigaranti"); tab ved browser-reset (kendt grænse for lokal lagring, og valget er ét tryk at gentage). Disse punkter var generelle og uden konkret indhold for dette design.

### Foreslået ændring af designet
> **Nyt valg (senere trin, ikke trin 1):** under "Kost" en fjerde række `Kødfri aftener` med et lille valg `1` / `2`. Undertekst: "Resten af ugen som du vil." Siden vælger selv, hvilke dage, og viser dem i ugeforslaget; "Byt" virker som før. Kræver, at der er mindst 1-2 kødfri retter i butikken; ellers den ærlige besked fra designet. Klasse H (ugeforslagets beregning), så kravet bygges først efter DATA-kravet "Flere vegetarretter" og skal have før/efter-tal for 9 butikker.
> **Tilføjelse til tilstanden "Under 7 retter":** hver tom dag får en knap `Vælg en ret selv` (44 px), som åbner "Vælg selv" filtreret efter kostvalget.
> **Ikke-mål:** kalender til valg af dage, vægt-skydere, vegansk mærkning, allergenfilter, login.

## Emne 2: Favoritter – stjerne på retkortet (UX Designer)
**Spørgsmål:** Hvad er svagt, glemt eller risikabelt ved stjernen og "Mine favoritter"-chippen?

### Idéer
Ingen kreativ runde (idéer fra rapport 1 er allerede behandlet; kald sparet til emne 1).

### Modellens kritik (kort omskrevet)
- Stjernen giver ingen bekræftelse; foreslår toast.
- Uklart, om gemte retter uden for ugen findes "et andet sted"; foreslår at vise både "gemte i alt" og "tilgængelige".
- Ingen fjern/omarrangér; ingen fallback ved blokeret lager; ingen ARIA/kontrast/tastatur.
- Risiko: brugere tror, favoritter gemmes permanent og på tværs af enheder; tro på "glemt" ved manglende retter; liste uden oprydning.
- Foreslår toast, "fjern"-knap, begge tal, tilgængelighed og synk via e-mail.

### Min vurdering
- **Uenig, allerede dækket i designet:** bekræftelse (stjernen skifter med det samme + animation + rolig linje første gang), fjern (tryk på den udfyldte stjerne), fallback ved blokeret lager (afsnit 4), ARIA/kontrast/tastatur (afsnit 1 og 6), "De glemmes ikke"-linjen. Modellen så ikke detaljerne, fordi spørgsmålet var kort; de få konkrete punkter er derfor ikke nye.
- **Delvist enig:** risikoen for, at brugeren tror, favoriter følger med på tværs af enheder. Den første linje siger "Gemt på denne enhed", men ikke, at de er væk, hvis man rydder browserdata. Tilføj det i hjælpeteksten i tomtilstanden og under chippen, ikke et løfte.
- **Uenig:** synk via e-mail (strider mod "ingen konto" og mod grundlovens persondata-regler; trin 2 hvis nogensinde). Omarrangér: ingen værdi i trin 1 (afvist også i rapport 1).

### Foreslået ændring af designet
> **Afsnit 1, første-gangs-linjen:** "Gemt på denne enhed. Find den under 'Mine favoritter'. Ryddes browserens data, forsvinder favoritterne."
> Intet andet ændres.

## Samlet
- Foreslået kodekrav til Product Owner: nævn "Kødfri aftener" som mulig opfølger i ROADMAP 3, afhængig af DATA "Flere vegetarretter".
- Modellen var for generel på emne 2 og delvist for emne 1; den bedste idé (kødfri dage frem for hel vegetar) kom fra den kreative runde.

**Nyttigt:** delvist (idéen om "Kødfri aftener" og "Vælg en ret selv" på tomme dage var nyt; resten var generelle råd eller allerede dækket).
