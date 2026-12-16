# Anden mening 2026-12-16 (kørsel 1)

Udløst af: `ai/BACKLOG.md` (Ejerens afgørelse 2026-12-16, forsøg 2, tilføjet til det øverste [BACKEND]-krav). Intet nyt i `ai/design/`. Ingen `[SIKKERHED]`-krav ændret. **1 emne**, 1 kald (kun kritisk runde) af 3. Kreativ runde sprunget over: det er en afgørelse om ét afgrænset valg (advarsel/fejl), og alle fallback-idéer blev allerede vurderet i `2026-12-15-anden-mening-1.md`.

## Emne 1: [BACKEND] [H] Byggeren stopper dårlige data – ordmatch som advarsel først (Product Owner)

**Spørgsmål i én linje:** Hvad er svagt eller risikabelt ved, at ordmatch (regel 3) kun er en advarsel i denne omgang, mens de øvrige regler er fejl?

### Idéer (kreativ runde)
Ikke kørt (se ovenfor).

### Modellens kritik (kritisk runde, omskrevet)
- Uklart, hvordan advarsler håndteres i automatikken; kan blive overset.
- "Kun i denne omgang" er vagt; mangler en mekanisme til at eskalere advarslen til fejl senere.
- Kendte fejlkoblinger bør dokumenteres, så undtagelsen kan forstås og fjernes.
- Mangler testtilfælde for advarselsscenariet.
- Foreslår særskilt exit-kode (2), flag `--strict-matching`, versioneret undtagelsesliste og struktureret logfil (JSON/CSV).
- Risiko: en overset advarsel lader en forkert kobling nå indkøbssedlen.

### Min vurdering
- **Advarsler kan ignoreres / eskalering mangler: enig.** Det er det reelle hul. Tag med: opfølgningskravet (ordmatch → fejl) skal ligge i backloggen med navn og som konkret acceptpunkt, ikke kun i en sætning i dette krav, ellers glider det.
- **Dokumentér kendte fejlkoblinger: enig.** Advarslen skal skrives i samme format som fejl (`ADVARSEL butik=… regel=ordmatch ret=… vare=… tilbud=…`), så den samme liste er opfølgningskravets arbejdsliste. Antallet af advarsler på nuværende data skrives i udviklerrapporten.
- **Testtilfælde: delvist enig.** Kravet har allerede rød-hold for punkt 1–3. Tilføj kun: en test, der viser, at ordmatch giver advarsel og **exit 0**, og at en kunstig fejlkobling ikke stopper bygget, men står i outputtet.
- **Særskilt exit-kode 2 / "unstable": uenig.** Rutinen og kontrollen læser exit 0/≠ 0; en tredje værdi giver flere tilstande at teste og kan få en kontrol til at fejle af uventet årsag. Ejeren har bevidst valgt, at nuværende data skal kunne bygge. Synlighed klares af tekstlinjen.
- **`--strict-matching`-flag: delvist enig.** Ikke et kommandolinjeflag, men én navngiven konstant ved siden af de delte grænser (fx `ORDMATCH_ER_FEJL = False`), som opfølgningskravet blot sætter til `True`. Samme virkning, intet nyt interface.
- **JSON/CSV-log: uenig.** Samme grund som 2026-12-15: en struktureret tekstlinje er nok for en agent, og en ekstra fil er endnu en ting at vedligeholde.
- **Risiko for brugerne: delvist enig.** Risikoen findes, men er ikke ny: koblingerne er allerede i dagens data. Advarslen gør dem synlige uden at forværre noget. Størst risiko er, at opfølgningen aldrig sker.

### Foreslået ændring af kravet (konkret tekst til Product Owner)
Tilføj til Accept i kravet:
- (10) Ordmatch-brud skrives som `ADVARSEL butik=… regel=ordmatch ret=… vare=… tilbud=…` (samme format som `FEJL`), tælles i bygget slutlinje ("N advarsler"), og giver exit 0. Antallet på nuværende data står i udviklerrapporten.
- (11) Én navngiven konstant ved de delte grænser (fx `ORDMATCH_ER_FEJL = False`); testtilfælde: en kunstig fejlkobling giver advarsel + exit 0, og med konstanten sat til `True` giver den `FEJL` + exit ≠ 0.
Tilføj til backloggen som eget krav lige efter det næste DATA-krav: "[BACKEND] [H] Gør ordmatch til fejl" med accept: advarselslisten fra (10) er tom på nuværende data, og konstanten sættes til `True`.

## Samlet
Modellen var for det meste generel (tydelig fejl, test, dokumentér), men pegede korrekt på det vigtigste: at "advarsel først" kun er sikkert, hvis opfølgningen er et fast, navngivet krav, og at advarslen skal være lige så synlig som en fejl. Exit-kode 2 og JSON-log afvist.

Nyttigt: delvist
