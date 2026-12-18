# Anden mening 2026-12-18 (kørsel 1)

Ændring siden forrige commit: ét nyt krav øverst i `ai/BACKLOG.md` (Product Owner-emne): to Minkøbmand-andelårsretter over 450 kr efter uge 52-avisen. Ingen ændringer i `ai/design/`, ingen `[SIKKERHED]`-krav. Ét emne, to kald (kreativ + kritisk); tredje kald ikke brugt.

## Emne 1: Andelårsretter over pris-loftet (DATA, A, HASTER)
**Spørgsmål:** Hvordan håndterer vi retter, der bliver for dyre, når ugens tilbud skifter, uden kunstigt lave mængder?

### Idéer (kreativ runde)
1. Automatisk portionsoptimering ud fra "historik" – **delvist valgt:** selve pointen (en fast portionsnorm) tages med; "historik" afvist, vi har ingen brugerdata om portioner, og de må ikke opfindes.
2. Pop-up med bonuspoint ved dyr ret – **afvist:** point/belønning passer ikke til en rolig side og ærlige tal.
3. Andelårs-auktion – **afvist:** skør, men strider mod rolig side og kræver brugerinteraktion og butiksaftaler, vi ikke har.
4. Butikken balancerer prisen via rabat på andre varer – **afvist:** vi styrer ikke butikkernes tilbud; ville kræve opfundne priser.
5. Automatisk "budget-variant" (fx kylling i stedet for and) – **afvist som stille udskiftning:** en ret med anden hovedingrediens er en anden ret og skal hedde det; den udskiftning, kravet allerede har (billigere and-/helligdagsret som ny ret), er den ærlige version af idéen.

### Modellens kritik (omskrevet)
- Portionsnormen er ikke defineret (vægt pr. voksen/barn); foreslog fx 150 g pr. voksen og 80 g pr. barn, konfigurerbart.
- Mangler lagerstatus, valg af erstatningsret, logning/besked når en ret fjernes.
- Risiko: forkert portion giver madspild eller for lidt mad til børn; fjernede retter kan sænke variationen; en byggefejl uden fallback kan give ingen indkøbsliste.
- Foreslog "grace-period" hvor brugeren vælger at beholde en dyr ret, en fallback-algoritme og lagervalidering.

### Min vurdering
- **Portionsnorm definér konkret: enig.** Regneren skal bruge en norm pr. voksen/barn, ikke et gæt pr. ret. Modellens tal (150/80 g) er dog urimeligt lave for andelår (ben og fedt vejer meget) og må ikke bruges ukritisk; normen skal sammenholdes med pakkestørrelsen i tilbuddet og med andre retter med samme udskæring i biblioteket. Jeg har ikke selv kunnet tjekke pakkevægten (ikke åbnet data i denne kørsel).
- **Byggefejl må ikke fjerne uge-planen: enig, men løst anderledes.** Fejler byggeren i CI/før publicering, ligger den sidst udgivne side urørt. Det er den ønskede adfærd (fang ved kilden). Risikoen er kun, hvis bygge-grænsen kører i brugerens browser; det må den ikke.
- **Logning af fjernet/erstattet ret: delvist enig.** Skriv det i rapporten med før/efter-tal (allerede i accept 5); ingen besked til brugeren, da retten aldrig har været vist for dem i den uge.
- **Lagerstatus: uenig.** Tjek-data har ingen lagerstatus; at kræve den er at opfinde data.
- **Grace-period/brugervalg om dyr ret: uenig.** Loftet er et kvalitetsværn for ærlige priser, ikke en brugerindstilling; flere valg gør siden mindre rolig. "Vælg selv" findes allerede.
- **Variationsrisiko: enig i det lille.** Når en andelårsret udgår, skal erstatningen være en and-/helligdagsret med andre farver og tilbehør, ikke endnu en brun kartoffelret (regler.md).

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til accept-kriterierne i det haste-krav:
- (6) Mængden pr. andelårsret bygger på en skrevet portionsnorm (pr. voksen og pr. barn, begrundet i pakkens nettovægt og sammenlignet med bibliotekets andre retter med samme udskæring), ikke på at ramme under 450 kr. Normen skrives i rapporten.
- (7) Udgår en ret, skal erstatningen være en rigtig aftensmad med anden farve/servering end de øvrige and-retter, og være navngivet efter sin faktiske hovedingrediens.
Og i byg-grænse-kravet (forsøg 3): grænsen fejler *byggeren før udgivelse* (så den sidst gode side forbliver), og meddelelsen nævner butik, ret-id, pris og loft.

**Nyttigt:** delvist (portionsnorm som eksplicit accept og "fejl før udgivelse, ikke tom plan" var en nyttig skærpelse; resten var generelt eller byggede på data, vi ikke har).
