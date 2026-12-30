# Anden mening, 2026-12-30 (kørsel 1)

Nyt siden sidste commit: ét krav i `ai/BACKLOG.md` (DATA/H: Rema-35, tun mod pålægssalat og baguettens pris). Ingen designfiler ændret. Emner: 1. Kald brugt: 2 af 3 (kreativ + kritisk).

## Emne 1: Rema-35, forkert tuntilbud og baguettepris
**Spørgsmål:** Hvordan forhindrer vi, at en ingrediens kobles til et tilbud af en forkert vare-type, og at samme vare har to priser?

### Idéer (kreativ runde)
1. SKU-matchning + AI-kontrol: **delvist valgt**. Selve princippet (match på vare-type, ikke tekst) passer. Tjek-tilbud har ikke pålidelige varenumre for gruppetilbud, og en AI-prisjustering i byggeren er en risiko i sig selv, så SKU og AI afvises.
2. Farvekodet live-validering i UI: afvist. Fejlen skal fanges i byggeren og i testen, ikke overlades til brugeren; rolig side.
3. Crowd-verified menu (tommel op/ned): afvist. Kræver brugere og konti, og tillid til prisen må ikke afhænge af afstemning.
4. Quiz "Jagt på det rigtige tilbud": afvist. Gør indkøbsplanlægning til leg, og børn skal ikke vælge priser.
5. "Ren liste"-knap med manuel pris: afvist. Opgiver tilbudsdata, som er hele produktets pointe, og skjuler fejlen i stedet for at rette den.

Valgt: type-sammenhæng mellem ingrediens og tilbud (fra idé 1), formuleret som en eksplicit spærreliste/match-regel, der testes.

### Modellens kritik (omskrevet)
- Uklart, hvordan navne parses (store/små bogstaver, stavefejl, forkortelser), og hvad "samme kilde" til baguettens pris betyder.
- Glemt: enheder (dåser, gram, stk.), flere tilbud på samme vare, opdateringsfrekvens, logning ved testfejl.
- Foreslår en match-matrix (råvare mod færdigprodukt), en pris-konsistenstest med tolerance (±5 kr), UI-besked til brugeren og fallback til seneste gyldige pris.

### Min vurdering
- **Samme kilde er udefineret: enig.** Kravet bør navngive én funktion/kilde, som både kortpris og listepris bruger, så fejlen (6 mod 20 kr) ikke kan opstå igen.
- **Match-matrix frem for spærreliste: delvist enig.** Spærrelisten (færdig salat/pålæg mod råvare) er nok til dette krav; en fuld matrix er større end én lille opgave. Tag spærrelisten nu, notér matrix som mulig opfølgning.
- **Tolerance på ±5 kr: uenig.** Præcis denne afvigelse (14 kr) ville have bestået, og andre små afvigelser er netop den fejltype, regler.md sætter øverst. Testen skal kræve ens tal (afrundet til øre/hele kroner efter den eksisterende regel), ikke tolerance.
- **Enheder og navne-parsing: delvist enig.** Testen skal matche på normaliseret navn (små bogstaver, uden `\b` med æøå) og gerne lade "tun"-typen komme fra ingrediensens type, ikke et ordsøg, men det er allerede en del af kravets accept (1).
- **UI-besked, fallback til seneste pris, logning, opdateringsfrekvens: uenig/uden for krav.** Byggeren kører på kontrolleret data og testen stopper bygget; en UI-dialog ville forstyrre en rolig side. Generelle råd uden konkret indhold er ikke taget med.

### Foreslået ændring af kravet (konkret tekst til Product Owner/Ejer)
Tilføj til Accept i Rema-35-kravet:
- "(6) Kortpris og listepris for en ingrediens kommer fra samme funktion i byggeren; en ny test i `kontrol.py` fejler ved enhver forskel (ingen tolerance) for alle ingredienser i alle retter i alle 9 butikker, ikke kun baguette."
- "(7) Spærrelisten er en navngiven liste i koden (fx råvaretype mod tilbudsnavne med 'salat', 'pålæg'), så den kan udvides; at lave en fuld match-matrix er et separat, senere krav."
- Ikke-mål: ingen brugerrettet besked, ingen ændring af opdateringsfrekvens.

Nyttigt: delvist. Modellen fandt, at "samme kilde" mangler en definition, og spærrelisten som navngiven, udvidbar liste; resten var generelt, og toleranceforslaget var forkert for dette produkt.
