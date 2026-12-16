# Anden mening 2 (2026-12-16), Security Auditor

Nyt siden sidst (git diff HEAD~1 HEAD): kravet L6 (favoritter, `[SIKKERHED] [A] Lav`) i `ai/BACKLOG.md`. Rapporten `2026-uge-51-sikkerhed.md` er ikke en designfil eller backlog-ændring og er ikke sendt. Der er ét emne. Modellen er kaldt to gange (kreativ, kritisk); tredje kald er ikke brugt.

## Emne 1: L6 "Ryd favoritter" og misvisende "Slet valg"

**Spørgsmål:** Hvordan får brugeren kontrol over de gemte favoritter, uden at politikken lover mere, end "Slet valg" gør?

### Idéer (kreativ runde)
1. Ryd favoritter med bekræftelsesdialog: **valgt** (er i forvejen kravet).
2. Træk favoritter til en papirkurv: **afvist**. Overbygget og ikke roligt; kræver træk-og-slip på mobil.
3. "Pause favoritter" (skjul, men behold): **afvist**. Data ligger stadig på enheden, så det opfylder ikke et ønske om at slette. Et løfte om sletning ville blive endnu mere misvisende.
4. Slet-token via et spil: **afvist**. Straffer brugeren for at bruge sin ret til at slette; strider mod den rolige side.
5. Én knap "Slet alt gemt": **delvist valgt**. Som tilføjelse til "Ryd favoritter", ikke som erstatning. At lade "Slet valg" betyde "slet alt" ville fjerne favoritter, som skal overleve en ny uge.

### Modellens kritik (kort, omskrevet)
- "Fortryder man" er uklart; bekræftelsens tekst er ikke fastlagt.
- "Slet alt" kan overse nøgler, især nye, og efterlade rester.
- Foreslår 30 sekunders "Gendan favoritter", at man skal skrive "SLET", og håndtering af fuld/korrupt `localStorage` og flere faner.

### Min vurdering
- **Enig:** nøglerne skal samles i én fast liste, så "Slet alt" ikke glemmer noget. Jeg tjekkede kilden: den bruger i dag mindst `madplan-v3`, `madplan-favoritter`, `madplan-husstand`, `madplan-intro`, `madplan-ude`, `madplan-fb` og `madplan-data-nyt`, og kosten får `madplan-kost` i grenen `ai/2026-12-08-kost-trin1`. En liste, der kun nævner "valg, kost, favoritter", ville efterlade rester. (Jeg har ikke kontrolleret, hvad hver nøgle indeholder, ud over at navnene findes i koden.)
- **Delvist:** teksten i bekræftelsen bør være konkret ("Slette alle dine favoritter? Det kan ikke fortrydes."), og "fortryder man" betyder blot "Annullér" i dialogen.
- **Uenig:** at skrive "SLET" og 30 sekunders undo. Det er tungt for en rolig familieside, og en bekræftelse med to knapper er nok til data på brugerens egen enhed. Undo ville kræve, at data holdes tilbage, og ville modsige sletningen.
- **Uenig:** fuld/korrupt `localStorage` og flere faner er generelle råd uden konkret skade her (lav risiko, data kun lokalt). Jeg tager dem ikke med.
- **Åbent:** "Slet alt gemt" kan fjerne `madplan-fb` og `madplan-data-nyt`, som måske er teknisk tilstand. Udvikleren skal vurdere, om den hører med, ellers skriv det tydeligt i teksten.

### Foreslået ændring af kravet (L6)
Tilføj til **Krav**:
> Knappen "Ryd favoritter" viser en bekræftelse med teksten "Slette alle dine favoritter? Det kan ikke fortrydes." og knapperne "Slet" og "Annullér". Derudover findes ét sted i bunden "Slet alt gemt på denne enhed" med samme type bekræftelse, som fjerner alle appens egne `localStorage`-nøgler. Nøglerne står i én fast liste i koden (fx `ALLE_NOEGLER`), så en ny nøgle ikke glemmes.

Tilføj til **Accept**:
> (6) en kontrol i `kontrol.py` finder alle `localStorage`-nøgler, der begynder med `madplan-` i koden, og fejler, hvis en af dem ikke står i listen over nøgler, som "Slet alt" fjerner (eller i en udtrykkelig undtagelsesliste med begrundelse).

Politikteksten (`privatlivspolitik.html`, grundlov) er fortsat et forslag til ejeren: nævn både "Slet valg", "Ryd favoritter" og "Slet alt gemt på denne enhed".

**Nyttigt: delvist.** Den fælles nøgleliste og kontrollen, der fanger glemte nøgler, er ny og konkret. Resten var enten allerede i kravet eller for generelt.
