# Anden mening 2026-12-12 (kørsel 1)

Nyt i `ai/BACKLOG.md` (commit d409db4): to nye DATA-krav fra Ejeren. Intet nyt i `ai/design/`, intet nyt `[SIKKERHED]`-krav. Roller: Product Owner. Kald brugt: 1 af 3 (kun kritisk runde; kravene er driftsfejl-rettelser, så kreativ runde gav ikke mening).

## Emne 1 + 2 (slået sammen, fordi årsagen er den samme): døde og forkerte tilbudskoblinger
**Spørgsmål:** Hvad er svagt eller glemt i kravene om (1) Nettos røget laks-ret med dødt tilbuds-id N10 og kontrol på tværs af alle butikker, og (2) Spar-andelår koblet til and-tilbuddet P17? Hvordan undgår man forkert vare/pris uden at miste mange tilbud?

**Idéer (kreativ runde):** ingen, kreativ runde sprunget over (se ovenfor).

**Modellens kritik (omskrevet):**
- "Normalpris" er ikke defineret: hvor hentes den, og hvad sker der ved prisændring?
- "Tilbuddets tekst indeholder varen" er vagt: eksakt, del- eller fuzzy-match?
- Glemt: flere mulige tilbud på samme vare; fallback til næstbedste match; log/alarm ved mismatch; UI-etiket "ingen aktivt tilbud, normalpris".
- Foreslår daglig batch-kontrol på alle 9 butikker, central ingrediens→tilbud-mapping med match-score og en produkt-master-tabel for normalpriser.

**Min vurdering:**
- *Uklart match-krav*: **enig.** Accept (1) i andelår-kravet siger "tilbudstekst indeholder den vare", men ikke hvordan "vare" afgøres (andelår vs. "Landand eller Andebryststeg": andelår er ikke et ord i teksten, så eksakt ordmatch virker her; men "and" som delstreng ville fejlagtigt godkende). 
- *Normalpris*: **delvist enig.** Retten har allerede normalpris i prisdata; at opfinde en ny master-tabel er overkill og bryder "opfind aldrig priser". Det eneste, der skal præciseres, er at man bruger den eksisterende normalpris-sti, som en ret uden tilbud i dag bruger.
- *Fallback til næstbedste match*: **uenig.** Det er netop den mekanisme, der har skabt andelår→and-fejlen. Ved tvivl er normalpris bedre end et gæt (fejl i pris er værre end manglende tilbud, `ai/regler.md`).
- *Fuzzy match / match-score*: **uenig** for dette produkt. Hellere en lille, eksplicit tilladelsesliste pr. ingrediens (hvilke tilbudsord godkender hvilken vare) end en score, der er svær at teste.
- *Daglig batch/alarm/log*: **delvist.** Kontrollen i `kontrol.py` (som kører før hver sammenlægning) dækker det; en separat alarm er ikke nødvendig.
- *UI-etiket "normalpris"*: **enig, men kun hvis den ikke allerede findes**; tjek at ret uden tilbud er ærligt mærket (kravet nævner allerede "ærligt mærket").

**Foreslået ændring af kravene (konkret tekst):**
1. Døde koblinger-kravet, tilføj til Accept (5): "Kontrollen kører på ALLE butikker og fejler på ethvert tilbuds-id i en rets kobling, som ikke findes i butikkens nuværende aviser. Fejlteksten skal nævne butik, ret og id."
2. Andelår-kravet, tilføj til Accept (1): "Match afgøres på hele varenavnet som ord (ikke delstreng): 'and' må ikke godkende 'andelår'. Er der tvivl, vises normalpris. Der indføres ikke et gæt eller en 'næstbedste' kobling."
3. Tilføj en kontrol i `kontrol.py`, der for hver kobling tjekker, at ingrediensens varenavn (eller en eksplicit tilladt synonymliste) står som ord i tilbuddets tekst, på tværs af alle butikker, så Spar-fejlen ikke kommer igen i en anden butik. Skriv antal koblinger, der ville blive afvist i dag, i rapporten før stramningen slås til (risiko: mange retter kan miste deres tilbud, og så falder antallet af tilbud i brug).

**Ikke tjekket:** jeg har ikke kørt `kontrol.py` eller set data; vurderingen bygger kun på backlog-teksten.

Nyttigt: delvist. Modellen gav ingen ny idé, men præciseringen af match-reglen (ord, ikke delstreng) og at måle tabet af tilbud før stramning var værd at få med; dens fallback-forslag afviser jeg.
