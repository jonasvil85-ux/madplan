# Anden mening 2026-11-30 (kørsel 1)

Udløst af ændringen i `ai/BACKLOG.md` (Ejerens oprydning 2026-11-30). Model: gpt-oss-120b via `scripts/second_opinion.py`. Tre kald brugt (kreativ + kritisk på emne 1, kritisk på emne 2).

Nye eller ændrede af de 5 øverste krav: (1) Nye tilbud siden sidst, (2) Kost, (3) Favoritter, (4) Vegetarretter, (5) Monotoni. Taget: Kost og Favoritter.
Ikke taget: "Nye tilbud siden sidst" (forsøg 4; kravet er allerede skærpet af Ejeren efter tre afvisninger, og kald var tilbage til de to andre), vegetarretter og monotoni (ikke nye nok til at kræve kald). Ingen `[SIKKERHED]`-krav er ændret (kun flyttet), så Security Auditor-emnet udgår.

## Emne 1: Kost ("Uden svinekød" / "Ingen kød eller fisk"), UX/H

**Spørgsmål:** Hvordan får familier en madplan, der passer til kosten, uden et stort filtersystem?

**Idéer (kreativ runde)**
1. Smart-Tag-Buddy (foto/QR + fællesskabsvalidering af mærker): **afvist.** Kræver upload og moderation, og passer ikke til lav pris og ingen konto.
2. Uge-historien (ugen som børnehistorie): **afvist.** Pynt, løser ikke kostproblemet, og siden skal være rolig.
3. Byt-ret-Børs (brugere deler opskrifter): **afvist.** Kræver konti og moderation; vi må ikke opfinde retter.
4. Tilbage-til-butikken (vælg tilbud først, så madplan): **afvist.** Vender flowet om og rører ugeforslagets beregning (H).
5. Simpel-uge-PDF med farvekodede retter (grøn = ingen kød/fisk, orange = uden svinekød): **delvist valgt.** PDF'en og de faste fem retter afvises (mindre variation). Selve farvekodningen tages som en lille **mærkat på retkortet** i "Vælg selv", beregnet af samme regel som filteret, så man kan se kosten uden at have slået et valg til.

**Modellens kritik (kritisk runde, omskrevet)**
- Ordlisten er uklar: hele ord eller delord? Sammensatte ord ("svinekødssuppe")? Hvad betyder "må ikke fjernes ved en fejl"?
- Listen med svinekødsord fanger kun det, der står på den; "vegetarisk skinke" og "fiskesauce" rammes forkert, mens "kalvekød", bouillon og gelatine kan slippe igennem.
- Mærkaten kan læses som et 100 %-løfte, som vi ikke kan holde.
- Foreslår en indikator-tekst ("tjek altid ingredienslisten") og en vejledning.

**Min vurdering**
- **Enig:** (a) reglen skal være præcis (hele ord/delord, test med sammensatte navne); (b) "Ingen kød eller fisk" kan ikke bygges på en ordliste over det, der skal fjernes, for så slipper nye ord igennem. Det er samme pointe, som UX-designerens designfil `ai/design/2026-11-16-fravalg-kost.md` allerede gjorde (datafilerne skal bære kategorien, og kontrollisten skal være uafhængig og bredere). Modellen kendte ikke filen, så det er ikke nyt, men det bekræfter, at accept (1)-(2) ikke må være en ren regex i `index.html`.
- **Delvist:** mærkaten. Vi mærker kun "Kødfri" og "Uden svinekød" ud fra egne, kuraterede retter, ikke fri tekst; derfor er risikoen mindre end modellen antager. Jeg tager dog bouillon, fiskesauce, gelatine og "kalvekød" med som konkrete testtilfælde og lader mærkaten bære ordet "ud fra ingredienserne", ikke et løfte.
- **Uenig:** "vegetarisk skinke" som whitelist. Vi har ingen sådanne produkter i retterne; en whitelist er ekstra kompleksitet. Er der en sådan ingrediens, skal den hellere omdøbes i data. Ligeledes afvises "brugervejledning" (generelt råd uden indhold).

**Foreslået ændring af kravet (konkret tekst til Ejeren/UX)**
- Tilføj til Krav: "Hver ret i 'Vælg selv' får en lille mærkat 'Kødfri' eller 'Uden svinekød', beregnet af samme regel som filteret (kun når den er sikker; ellers ingen mærkat). Mærkaten er ikke et allergi- eller sundhedsløfte."
- Omformulér accept (1)-(2): "Hver rets kost-kategori (svin / kød / fjerkræ / fisk / skaldyr / ingen) bæres af datafilerne (`ty`/typer), ikke af tekstmatchning i `index.html`. Kontrol.py har en **uafhængig, bredere** kontrolliste og fejler, hvis en ret i puljen, der er mærket kødfri eller uden svinekød, indeholder et ord fra den. Kontrollisten udvides, hver gang en fejl findes."
- Tilføj til accept (3) testtilfældene: bouillon, fiskesauce, gelatine, kalvekød, "hakket svin/kalv", "svinekødssuppe", mayonnaise, remoulade, pesto (de tre sidste må **ikke** fjernes).
- Tilføj et rød-hold: en tilføjet ret med "kalvekød" skal få kontrollen til at fejle.

## Emne 2: Favoritter med stjerne, UX/A

**Spørgsmål:** Giver lokale favoritter værdi, når retterne skifter hver uge?

**Idéer:** ingen kreativ runde (kun kritisk på de øvrige emner, jf. reglerne).

**Modellens kritik (omskrevet)**
- Uklart, hvordan en favorit "vender tilbage" under andet navn eller i anden butik; risiko for, at favoritter forsvinder uden forklaring og at tilliden brydes.
- Foreslår en sektion "Ikke denne uge" med grå ikon, eksport/QR-synkronisering, match på ingrediens-ID'er og 48 px stjerne efter WCAG 2.2.

**Min vurdering**
- **Enig (vigtigst):** kravets accept (4) siger, at en favorit, der ikke findes i denne uge, ikke vises. Det er det, der kan få brugeren til at tro, at den er slettet. Tag en minimal løsning: "Mine favoritter" viser en linje "N gemte retter er ikke med i denne uges tilbud", uden en hel sektion.
- **Delvist:** match på tværs af uger. Backloggen siger allerede, at id-numre er positionelle og at `navn` er nøglen (Ejer 2026-11-30); jeg foreslår at gemme `navn` (ikke id). "Samme ret under nyt navn" kan ikke gættes sikkert og bør ikke bygges nu; en forkert match er værre end ingen.
- **Uenig:** eksport/QR-synkronisering (bryder "ingen konto, lokalt", og er eget krav senere); 48 px (44 px er allerede reglen; WCAG 2.2 kræver 24 px minimum); "ingrediens-ID'er" findes ikke som stabilt begreb.
- **Ikke belyst af modellen:** hvor mange favoritter er i spil om en uge? Hypotese: få. Det kan først måles med hændelsesmålingen (SEO-kravet), så skriv det som hypotese.

**Foreslået ændring af kravet**
- Ændr accept (4) til: "En favorit, som ikke findes i denne uges butik, vises ikke i listen, men 'Mine favoritter' siger i én linje, hvor mange gemte retter der ikke er med denne uge. De glemmes ikke."
- Tilføj: "Favoritter gemmes med rettens `navn` (ikke id-nummer)."
- Tilføj til Ikke-mål: "match af retter, der skifter navn; eksport mellem enheder".
- Tilføj til Hvorfor: "HYPOTESE: favoritter øger genbesøg, kan først måles med hændelsesmålingen."

## Hvad jeg ikke har kunnet tjekke
Jeg har ikke set designfilerne for favoritter (der er ingen endnu) og ikke kørt kontrol.py (ikke relevant for denne opgave). Modellen kender ikke vores kode, så "Ordliste"-kritikken er til dels gættet.

Nyttigt: delvist. Mærkat-idéen (fra farvekodningen) og "N gemte retter er ikke med i denne uge" er nye; resten bekræftede, hvad designfilen og backloggen allerede sagde.
