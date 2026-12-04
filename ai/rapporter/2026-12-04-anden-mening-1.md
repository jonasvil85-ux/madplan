# Anden mening 2026-12-04 (kørsel 1)

Nyt siden sidste commit: ét krav i `ai/BACKLOG.md` (Ejer 2026-12-04, HASTER): `[BACKEND] [H]` Pris-loftet i "Vælg selv" må ikke gøre main rød af ugens nye aviser. Ingen designfiler ændret, intet `[SIKKERHED]`-krav. Emner: 1. Modellen blev kaldt 2 gange af 3.

## Emne 1: Pris-loft 450 kr. i "Vælg selv" udelukkes i byggetrinnet

**Spørgsmål:** Hvordan løser vi robust, at retter over 450 kr. pr. butik aldrig når "Vælg selv" (og aldrig gør main rød)?

### Idéer (kreativ runde)
1. **Dynamisk prisfilter med erstatning af dyr vare** – delvist VALGT. Kun som sekundær mulighed, og kun hvis en billigere vare af samme art findes i samme butiks avis. Ikke "andet kød i stedet" (det ændrer retten og er ikke ærligt). Ikke et advarsels-ikon til brugeren: retten skal bare ikke vises.
2. **Buffer af lavpris-retter som fyld** – AFVIST. Strider mod "opfind aldrig" og "kun rigtig aftensmad, spændende og forskellige"; tilfældige fyldretter giver ugeplaner, ingen vil have.
3. **Community-valg af erstatningsingrediens** – AFVIST. Kræver ny funktion og brugerdata, løser ikke byggetrinnets problem, og kontrollen ville stadig være rød, før nogen valgte.
4. **Mini-spil "Jagt på tilbud"** – AFVIST. Ikke i tråd med "rolig og pæn side", og løser ikke problemet.
5. **Fast enhedspris-loft pr. vare (fx 120 kr./kg)** – AFVIST. Ændrer priser og indkøbslister for mange retter i alle butikker; strider mod accept (4) og mod "En fejl i en pris er værre end en manglende funktion" (H-risiko). En grov grænse rammer også legitime dyre varer.

### Modellens kritik (kritisk runde, omskrevet)
- "Samme art" er udefineret; grænsen 450 kr. (moms/afrunding) er uklar.
- Rækkefølgen i byggetrinnet mangler.
- Glemt: hvad sker der med gemte ugeplaner/indkøbslister med en nu udelukket ret; hvad sker der, hvis en butik falder under 40 retter; hvordan advarslen vises.
- Foreslår produkt-ID-mapping, en klar pipeline, versionering af ugeplaner og automatisk fyld med "basis-retter".

### Min vurdering
- **Enig:** "samme art" skal defineres entydigt (ellers bliver erstatningen den fejl, vi vil væk fra). Rækkefølgen skal skrives ned. Gemte ugeplaner skal nævnes.
- **Delvist:** Gemte ugeplaner: modellen vil versionere dem. Det er for tungt; jeg tager kun, at der undersøges, hvor en ugeplan/indkøbsliste gemmes (kun i brugerens browser?), og at en gemt ret, der nu mangler i puljen, ikke må give fejl eller en tom linje. Advarsel til bruger: nej, advarslen er til holdet (byggelog).
- **Uenig:** Fyld med "basis-retter" ved under 40 retter (se idé 2). Hellere en tydelig advarsel og en rød kontrol, så mangel opdages, end opfundne eller kedelige retter. Moms/afrunding: priserne er allerede forbrugerpriser i samme enhed som kontrollens 450 kr.; det er ikke et kanttilfælde her. Mail/UI-advarsel: ikke relevant for et byggetrin.
- Modellen gættede på, hvordan koblingen mellem vare og avis virker, uden at kende den; "produkt-ID-mapping" skal Backend selv vurdere mod den eksisterende kobling (`tilbudVariant()`, mix-koblingen).

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til Krav/Accept i `[BACKEND] [H]`-kravet:
- **Rækkefølge i byggetrinnet:** (a) beregn rettens pris pr. butik, (b) er den over 450 kr.: forsøg en erstatning med en billigere vare af *samme art*, (c) er den stadig over 450 kr. eller findes ingen erstatning: hold retten ude af *den butiks* pulje, (d) skriv advarsel med rettens navn, butik, pris og årsag, (e) tjek, at butikken stadig har mindst 40 retter.
- **"Samme art" betyder samme råvare/produktgruppe i den eksisterende kobling (fx and → and, ikke and → kylling).** Findes en sådan ikke, ingen erstatning. Erstatningen skal være en rigtig vare i butikkens avis og vises ærligt. Opfind ikke varer. Er der tvivl om koblingen, så vælg udelukkelse (enklere og ærligere end erstatning).
- **Under 40 retter i en butik efter udelukkelse:** byggetrinnet skriver en tydelig advarsel, men fylder *ikke* op med nye eller generiske retter. Kontrollen, der kræver mindst 40, er fortsat rød og viser, hvad der mangler.
- **Gemte ugeplaner/indkøbslister:** Backend skal undersøge, hvor de gemmes, og tilføje en test (rød-hold): en gemt ret, der ikke længere er i puljen, må ikke give fejl eller tom linje i siden. Resultatet skrives i rapporten.
- **Ikke-mål (tilføj):** ingen nye brugerflader, mails eller advarsler til brugeren; ingen fyld-retter.

Nyttigt: delvist (rækkefølgen, definitionen af "samme art" og gemte ugeplaner var gode huller at få stoppet; resten var generelt eller i strid med produktets regler).
