# Anden mening 2026-12-17 (kørsel 1)

Udløst af: `ai/BACKLOG.md` (nyt krav fra Ejeren, [DATA] [A] HASTER: main er rød, 365discount). Ét emne; ingen ændringer i `ai/design/`. Kald brugt: 2 af 3 (1 kreativ, 1 kritisk).

## Emne 1 (Product Owner): tre 365discount-retter med døde tilbuds-id'er

**Spørgsmålet:** Hvordan løser vi D41, D53 og D57 ærligt nu, og hvordan undgår vi, at fejlen kommer igen?

### Idéer (kreativ runde)
1. **Live-tjek af tilbuds-id og automatisk ombytning til en ret fra avisen:** delvist valgt. Tjekket (id findes i butikkens aviser) er allerede kravets accept (1); automatisk ombytning afvises som standard, fordi en ret skal være børnevenlig og varieret, og det kan ikke vælges blindt af et script.
2. **Ærlig pris-tilstand (normalpris, mærke "ingen tilbud i denne uge"):** valgt. Svarer til mulighed b i kravet og er standardvejen, når varen ikke er præcis den samme.
3. **Fællesskabs-"tilbudsovervåger" med point:** afvist. Kræver brugerindsats og konti, støder mod "rolig side" og kan give uærlige data.
4. **Tilbuds-NFT:** afvist. Ingen værdi for målgruppen; løser intet og lover rabatter, vi ikke har.
5. **"Frys ugens menu" (vis gammel menu med gamle tilbud):** afvist. Netop det kravet vil undgå: viser tilbud, der ikke findes, og er uærligt.

### Modellens kritik (omskrevet)
- Strengt helords-match afviser gyldige tilbud ved små forskelle i stavning/enhed; ønsker tolerant match.
- "Under 40 retter" er uklart defineret og bør være konfigurerbart.
- Brugeren bør se en besked, når en ret mister tilbud eller erstattes; ønsker log over ændringer.
- Risiko: brugeren tror, retten stadig er på tilbud; en stille ombytning forvirrer.
- Frygter, at automatisk droppe-og-advar skjuler en rød kontrol.

### Min vurdering
- **Tolerant match: uenig.** Reglerne siger, at en fejl i en pris er værre end en manglende funktion, og at kobling kun må ske, når varen er den samme. Et løsere match er netop vejen til forkerte tilbud. Hellere en ærlig normalpris end et gæt. (Enhedsforskelle som "½ kg"/"0,5 kg" er et normaliseringsspørgsmål, ikke et argument for løsere match, og kan ikke ses at være årsagen her.)
- **Definition af "under 40 retter": enig.** Kravets accept (4) siger allerede "mindst 40 retter" i den byggede uge; det kan skrives tydeligere: tælles efter at koblingerne er rettet, for den aktuelle uge.
- **Besked til brugeren: delvist.** Normalpris uden tilbudsmærke er allerede ærligt, og siden skal være rolig; en pop-up pr. ret tager jeg ikke med. Tilføj i stedet i rapporten før/efter-listen over de tre retter (en log i rapporten er nok, ikke i produktet).
- **Skjult rød kontrol: enig, men hører til byg-grænse-kravet.** Det kunne ske, hvis byggeren stille dropper koblinger. Derfor må den kun droppe en kobling, hvis den skriver en synlig `FEJL`/`ADVARSEL`-linje med butik og ret, og kontrollen skal tælle droppede koblinger. Det er et forslag til det andet krav, ikke til dette (ikke-mål).
- Intet generelt råd uden indhold blev taget med.

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj til **Krav** efter første sætning:
> Rækkefølge for hver af de tre retter: (1) kobl kun om, hvis tilbuddet i den nye 365-avis er præcis den samme vare (helt ord, ingen ca.-match); (2) ellers fjern koblingen, og lad retten bruge ærlig normalpris uden tilbudsmærke (retten bevares); (3) kun hvis retten så bliver over 450 kr, eller 365 kommer under 40 retter, erstattes den af en ret bygget på varer i avisen.

Tilføj til **Accept (5)**: "rapporten viser for hver af de tre retter, hvilken af (1)-(3) der blev brugt, og hvorfor".
Tilføj til **Accept (4)**: "mindst 40 retter tælles i den byggede uge efter rettelsen".

Tilføj til det **separate byg-grænse-krav** (forsøg 3): "En automatisk droppet tilbudskobling skal skrives som `FEJL butik=… regel=…` med ret-id, så kontrollen aldrig bliver grøn uden spor."

Ikke set: selve 365-avisen og retterne er ikke undersøgt i denne kørsel, kun kravteksten.

**Nyttigt: delvist** (modellen bekræftede mest vores egen plan; den eneste nye tanke var at spore droppede koblinger, hvilket jeg tager med).
