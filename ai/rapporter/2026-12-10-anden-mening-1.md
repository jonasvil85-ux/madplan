# Anden mening 2026-12-10 (kørsel 1)

Rolle: Product Owner. Model: gpt-oss-120b (rådgiver). 2 af 3 kald brugt (kreativ + kritisk).

## Hvad der var nyt
`git diff HEAD~1 HEAD` rører `ai/BACKLOG.md` to steder (begge Ejer 2026-12-10, rettelser efter afvisning 2026-12-09):
1. TEST/A "Mål, om ugeforslaget bliver dyrere …" (forsøg 3 af 3) – nr. 5 blandt de åbne krav, **taget med**.
2. UX/A "Gode tilbud: småting" (forsøg 2) – nr. 6 blandt de åbne krav, dvs. uden for de 5 øverste, så **ikke taget med** (intet kald brugt). Ingen filer i `ai/design/` er ændret.

## Emne 1: Måling af monotoni i ugeforslaget

**Spørgsmål:** Hvordan gør vi målingen robust, så den giver samme tabel uanset rækkefølge og ikke falder på én dårlig kopi?

### Idéer (runde 1, kreativ)
1. **Snapshot pr. celle (ren kopi, ingen tilstand mellem butikker)** – **valgt.** Det er i bund og grund Ejerens punkt (1), og det rammer rodårsagen fra afvisningen 2026-12-09.
2. Monte Carlo over 1000 tilfældige butiksrækkefølger med median/kvartiler – afvist: skjuler fejlen i stedet for at fjerne den, gør tabellen ikke-reproducerbar og er langt mere end en kontrol skal. Det omvendte-rækkefølge-tjek dækker samme behov billigere.
3. Lineær model af marginalpris – afvist: ugeforslaget er grådigt og ikke lineært; modellen ville skjule netop de stigninger, vi vil måle (+147 kr).
4. "Price-battle-blockchain" (den skøre) – afvist: tilfældig faktor og spil strider mod "ærlige tal" og "rolig side".
5. Vend på hovedet: mål besparelse ved at fjerne den dyreste ret (knapsack) – afvist som erstatning (andet spørgsmål, algoritme-ændring ligger uden for kravet), men som senere eget forslag ligner det en nyttig funktion; ikke indarbejdet her.
6. Radikalt enklere: kun én samlet sum på tværs af butikker – afvist: udvisker de enkelte tilfælde, hvor prisen stiger.

### Modellens kritik (runde 2, kort omskrevet)
- Donorvalg og "gør billigere" er ikke defineret (kriterium, hvor meget, afrunding).
- "Ren starttilstand" og "før-pris" kan misforstås som modstridende.
- Mangler: håndtering af butik uden den relevante ret, outputformat, logning af afvigelser, tid for 27 målinger.
- Risiko: omvendt-tjekket kan fejle på afrunding; antal sorterede kopier vises uden forklaring.
- Forslag: deterministisk sortering før beregning, fast tærskel for "billigere".

### Min vurdering
- **Enig:** donor og "billigere" skal defineres entydigt, og rækkefølgen skal være deterministisk (sortér efter `navn`, ikke id). Det er et konkret hul, som en udvikler ellers gætter på.
- **Delvist:** afrunding i omvendt-tjekket – ja, sammenlign i hele øre eller eksakt lighed, ikke afrundede kroner. En fast %-tærskel (modellens 5 %) afvises: kravet er, at kopien er *faktisk billigere i `ugePris`* (accept fra forsøg 2), ikke en vilkårlig procent; en lille besparelse er stadig en gyldig test.
- **Delvist:** "forklaring på filtrerede kopier" – ja, skriv antal og årsag ("ikke billigere i ugePris"), som Ejer-punkt (5) allerede kræver; udvid kun med årsagen.
- **Uenig:** outputformat/API, logning i fil og performance – det er et lokalt script med en tabel på skærmen; 27 målinger er ikke et problem. Generelle råd uden indhold.
- **Uenig:** "modstridende" før/efter – baseline er netop den rene starttilstand uden den nye ret, og efter-tilstanden er den samme plus kopien; ikke et reelt hul, blot en formulering.

### Foreslået ændring af kravet (tilføjes som Ejer-note, forsøg 3)
> (6) Donoren pr. husstand vælges deterministisk: kandidaterne sorteres efter `navn`, og blandt ligeværdige vælges den første; skriv i scriptet, hvilket kriterium der bruges, og vis donorens `navn` i tabellen. Kopien får en fast nedsættelse (fx −30 %, afrundet til hele kroner, mindst 1 kr billigere) – og kun kopier, hvis `ugePris` for den pågældende butik/husstand faktisk bliver lavere, regnes med. (7) Det omvendte-rækkefølge-tjek sammenligner tabellerne eksakt (priser i hele kroner eller øre som heltal, ingen flydende sammenligning). (8) Linjen om sorterede kopier skal skrive antal **og** årsag. Ellers uændret.

Nyttigt: delvist (modellen havde ét konkret nyt punkt: definér donor/"billigere" og sammenlign eksakt; resten var generelt eller allerede dækket af Ejerens rettelse).
