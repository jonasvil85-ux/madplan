# Anden mening 2026-12-06 (kørsel 1)

Udløst af ændringer i `ai/BACKLOG.md` (diff HEAD~1 HEAD): to nye Ejer-noter. Designfiler er ikke ændret. Model: gpt-oss-120b (rådgiver). 2 af 3 kald brugt.

## Hvad der var nyt, og hvad jeg valgte
1. **Kost-kravet, forsøg 5 (ordlisten for svin/kød/fisk):** valgt, fordi det er et reelt produktspørgsmål (fejl her viser svin til en, der har fravalgt det).
2. **Pris-loft, ny note om rapportens før/efter-tabel:** valgt fra. Det er en ren rapportrettelse (præcise tal og en procesregel), ingen design- eller kravspørgsmål, som en anden model kan tilføje noget til. Intet kald.

## Emne: kostvalgets ordliste
**Spørgsmål i én linje:** Hvordan sikrer vi, at ordlisten over svin/kød/fisk ikke overser nye varer i fremtidige retter og tilbud, uden evig manuel vedligeholdelse?

### Idéer (kreativ runde)
| # | Idé | Valgt/afvist |
|---|-----|--------------|
| 1 | AI-model, der klassificerer ingredienser mod en fødevaretaksonomi | Afvist: drift, pris og nye fejlkilder; i strid med "lav drift". |
| 2 | Open-data-feed (OpenFoodFacts) + fuzzy matching | Afvist: ekstern afhængighed, fuzzy matching giver falske positive (fx "tun" i "tunge"). |
| 3 | Brugerrapportering med point/badges | Afvist: kræver konti og moderation; belønningssystem passer ikke til en rolig side. Og en fejl skal fanges før brugeren ser den. |
| 4 | Vend filteret om: positiv liste over godkendte ingredienser | **Valgt (delvist), kun for "vegetar" og som test:** en ingrediens, der hverken står på kød/fisk-listen eller på en kendt neutral/grøntsagsliste, gør kontrollen rød (byggetidsfejl) i stedet for at slippe tavst igennem. Ikke som brugerfilter ("vælg proteinkilder"), det ændrer produktet. |
| 5 | Filtrer på supermarkedernes produktkategori-koder | Afvist som eneste kilde: retternes ingredienser er ikke alle tilbudsvarer. Kan være en ekstra kontrol senere (ikke undersøgt, om Tjek-data har pålidelige kategorier). |

### Modellens kritik (omskrevet, runde 2)
- Sammensatte og skjulte varer er hullet: gelatine, bacon-bits, worcestersauce, fiskesauce, bouillon, pesto, ostetilsætninger.
- Der mangler en fallback for ukendte ingredienser (så den positive liste skal give rød test).
- Uklart om test og match er følsomme for store/små bogstaver, accenter og ordgrænser.
- Risiko: forkert filtrering bryder religiøse/sundhedsmæssige hensyn og tilliden; manglende gennemsigtighed.
- Forslag: understrenge/regex, positiv liste, vis hvilket ord der udløste afvisning, automatisk tjek der flagger ukendte ord.

### Min vurdering
- **Enig:** hullet i sammensatte og skjulte varer (gelatine, bacon, worcestershire, fiskesauce) er det vigtigste, vi ikke havde nævnt. Enig i, at ukendte ingredienser skal gøre testen rød.
- **Delvist:** "forbudte understrenge" som `pesto`, `bouillon`, `ostetilsætning`. Pesto og bouillon er ofte vegetariske, så at fjerne dem ville skjule gode retter og gå imod børnevenlig/varieret mad. Tag kun gelatine, bacon, worcester(shire), fiskesauce, ansjos, "fond" af okse/kylling/fisk, svine-/oksekød-bouillon. Ved ægte tvivl (bouillon, pesto) skal retten stå på en tvivlsliste, der kræver at ingrediensnavnet siger "grønsags"/"vegetar", ellers regnes den som kød under "vegetar" (men ikke under "uden svinekød").
- **Delvist:** gennemsigtighed ("Filtreret pga. gelatin"). God til testens fejlbesked (nævn ingrediens og ord), men ikke som brugervendt tekst nu; det er en ekstra funktion, ikke et fix af hullet.
- **Uenig:** generelle råd om case/accent-følsomhed som nyt arbejde. Reglerne i `ai/regler.md` dækker allerede ordgrænser med æøå (`(?<![a-zæøå])…(?![a-zæøå])`); jeg tager kun med, at testen skal bruge samme regex og små bogstaver.
- **Ikke fra modellen, men min bemærkning:** "uden svinekød" og "vegetar" har forskellige regler. Skal "uden svinekød" tillade fisk og kylling, men fange gelatine og bacon; "vegetar" skal fange alt. Én fælles liste med to lag (svin ⊂ kød ⊂ kød+fisk) holder det enkelt.

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj til accept i kost-kravet (forsøg 5):
> (9) Ordlisterne har tre lag: svin ⊂ kød ⊂ kød+fisk. Skjulte svine- og kødvarer er med: gelatine, bacon (også bacon-bits), worcestershire/worcestersauce, fiskesauce, ansjos og kødbouillon/-fond. Bouillon og pesto uden angivelse af kød/fisk er en *tvivlsvare*: den skjules under "vegetar", men ikke under "uden svinekød".
> (10) Testen over alle ingrediensnavne i retter.json og biblioteket bruger samme ordgrænse-regex som filteret. For "vegetar" fejler den også på en ingrediens, der hverken er på kød/fisk-listen, tvivlslisten eller en positiv liste over kendte grøntsager/korn/mejeri/krydderier. Fejlbeskeden nævner ingrediens og rettens navn. Rød-hold: fjern ét kødord og ét ord fra den positive liste; begge gange skal testen blive rød.
> Ikke-mål: ingen maskinlæring, ingen ekstern feed, ingen brugerrapportering, ingen ny brugerrettet forklaringstekst.

Bemærk til udvikleren: den positive liste kan give mange fejl første gang; hold den begrænset til ord, der faktisk står i retterne nu, ellers bliver forsøget for stort (maks. ca. 15 filer).

## Ikke undersøgt
Jeg har ikke set retter.json eller biblioteket, så jeg ved ikke, hvor mange ingredienser den positive liste kommer til at kræve.

Nyttigt: delvist (gelatine/bacon/worcester og "ukendt = rød" var nyt; resten var generelt eller gik imod produktets mål).
