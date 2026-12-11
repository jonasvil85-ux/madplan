# Anden mening 2026-12-11 (kørsel 1)

Nyt i `ai/BACKLOG.md` (HEAD~1 → HEAD): ét nyt krav (DATA, A, HASTER): to Spar-andeådere (spar-6, spar-7) er over 450 kr efter uge 51-aviser, så main er rød. `ai/design/` er uændret. Intet `[SIKKERHED]`-krav er nyt. Ét emne, ét kald (kritisk runde; kreativ runde sprunget over, fordi kravet er en hastende rettelse med klar løsning og ikke et sted for nye idéer).

## Emne 1: Spar-andeådere over 450 kr (Product Owner)
**Spørgsmål:** Fjern eller billiggør de to retter, og hvordan undgår vi gentagelse?

**Idéer:** ingen (kreativ runde ikke kørt, for at spare kald).

**Modellens kritik (omskrevet):**
1. Kravet siger ikke, hvilken "mindre pakke" der er acceptabel.
2. Anbefaler at billiggøre frem for at fjerne, for at bevare udvalget (nævner Spars 2 vegetarretter).
3. Foreslår en ugentlig automatisk prisvalidering, der selv bytter dyrt indhold ud og alarmerer, hvis intet findes.
4. Foreslår audit-log og en note til brugeren om justeringer.
5. Resten var generelt (tillid, manuel fejl, "hent priser automatisk").

**Min vurdering:**
- *Billiggøre frem for fjerne:* **delvist enig.** Argumentet om vegetarretter er en misforståelse: de to retter er andeådere, ikke vegetarretter, så de ændrer ikke vegetarudvalget. Men Spar har få retter i alt, så billiggørelse er rimelig, hvis en ærlig, mindre pakke findes. Er prisen kun under 450 kr med en opfundet mængde, skal retten fjernes. Ærlig pris vejer tungere end udvalg.
- *Præcisér "mindre pakke":* **enig.** Kravet bør sige, at en ændret ret kun må bruge en pakke eller vare, som Spar faktisk har i avisen, og at prisen er den rigtige pakkepris.
- *Automatisk udskiftning af indhold hver uge:* **uenig.** At bytte varer automatisk uden menneskelig vurdering rammer klasse H (priser, mængder) og kan give urimelige retter (and erstattet af noget andet kød). Kravet fra 2026-12-04 ("Pris-loft", slået sammen 2026-12-06) dækker allerede automatisk udelukkelse i byggetrinnet; at det alligevel ramte Spar her, bør undersøges i stedet for at bygge noget nyt.
- *Audit-log og brugernote:* **uenig.** Overkill, og en rolig side er et mål. Retten skal enten være ærlig eller væk.
- *Hent priser automatisk:* **uenig,** det sker allerede (Tjek-data).

**Foreslået ændring af kravet (konkret tekst):**
> Tilføj til Accept: "(5) Billiggøres en ret, bruger den kun en vare/pakke, som Spar har i ugens avis, og prisen er pakkens rigtige pris – ellers fjernes retten. (6) Rapporten forklarer, hvorfor pris-loftet fra 2026-12-04 ikke holdt spar-6 og spar-7 ude af puljen (hul i reglen, eller gælder det kun 'Vælg selv'?), og retter det hul, hvis det er et lille ændringsforslag til byggetrinnet; ellers lægges det som eget krav."

Det sidste punkt er det vigtigste, modellen pegede på indirekte: det er fjerde gang på kort tid, at ny avisdata gør main rød.

**Nyttigt: delvist** (bekræftede valget og skærpede accepten, men det meste var generelt, og én pointe byggede på en misforståelse).
