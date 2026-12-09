# Anden mening 2026-12-09 (2)

Udløst af ændringen i `ai/BACKLOG.md` (commit 1ec95e7, sikkerhed uge 50). Ingen ændringer i `ai/design/`. Ét emne (Security Auditor): det ændrede `[SIKKERHED]`-krav N3 (kostvalg kun lokalt). Brugt 2 af 3 kald (1 kreativ, 1 kritisk). Andre linjer i diffen er status ("ingen nye fund i uge 50") og er ikke valideret. Kost trin 1 som funktion er allerede behandlet i `2026-12-09-anden-mening-1.md`, og N3 i tidligere rapporter (12-02, 12-05); her er kun det nye valideret: den faste liste i `laesKost()` og at den skal udvides ved trin 2.

## Emne 1: N3, kostvalget kun på enheden (Security Auditor)
**Spørgsmålet:** hvad er svagt eller glemt i en "kun localStorage"-løsning for kostvalg (religion/helbred), og hvordan holdes det lokalt uden at blive en dårlig oplevelse?

### Idéer (kreativ runde)
1. **Krypteret backup-synk i skyen med nøgle kun på enheden: afvist.** Lægger kostvalget i skyen, hvilket er præcis det, N3 forbyder, og privatlivspolitikken (grundloven) dækker det ikke. Stor kompleksitet for et valg på to klik.
2. **Faner synkroniseres via `BroadcastChannel`: delvist valgt.** Behovet er ægte (valg i én fane, gammelt i en anden). Men browserens indbyggede `storage`-hændelse gør det samme uden ny kode. Taget som `storage`-hændelse.
3. **QR/NFC-overførsel af kostprofil: afvist.** Overkill; et valg tager to klik at gentage. Ikke en rolig side.
4. **"Privacy-preserving server" der svarer ja/nej pr. opskrift: afvist.** Vender problemet på hovedet, men sender spørgsmål om kost til en server. Modsiger kravet.
5. **Ingen lagring, filterpanel vises hver gang: afvist som default, delvist med.** At glemme alt er privat, men familien skal vælge igen hver uge. Taget: en synlig, rolig "Nulstil kostvalg", så en fælles enhed let ryddes.

### Modellens kritik (kritisk runde, omskrevet)
- XSS (fx tredjepartsreklamer) kan læse eller ændre localStorage.
- Ingen beskrivelse af, hvad der sker uden localStorage (privat tilstand, kvote fuld).
- Ingen versions- eller checksum-kontrol af gemt værdi; gamle eller korrupte værdier bliver stille til "alt".
- Fælles enhed: et tidligere valg kan blive hængende.
- Forslag: HMAC-signeret blob, fallback til sessionStorage/hukommelse, "clear all data" der også rydder andre subdomæner, test i Chrome/Firefox/Safari.

### Min vurdering
- **XSS og tredjepartsreklamer: delvist enig.** Forudsætningen passer ikke: siden har ingen reklamer. Alligevel er princippet rigtigt, og det eksisterende værn er den faste liste: en manipuleret værdi kan kun blive en af de kendte, og kosten forlader aldrig enheden. Taget: ingen.
- **Uden localStorage / kvote: enig, konkret.** `laesKost()` og skrivningen skal være pakket i `try/catch`, og fejl betyder `alt` uden fejlbesked til brugeren. Siden skal virke uændret uden lagring. Det står ikke i kravet i dag. Taget.
- **Versions-/checksum-kontrol: uenig.** Værdien er et enkelt ord fra en fast liste, ikke et objekt. Ukendt værdi bliver `alt`, som er den sikre standard (ingen retter skjules). Version eller checksum tilføjer kode uden gevinst.
- **HMAC-signering med nøgle i klientkoden: uenig.** En nøgle i klienten giver ingen beskyttelse mod en, der kan køre script på siden (samme person kan læse nøglen). Ren pynt.
- **Fallback til sessionStorage/hukommelse: delvist.** Ingen ny lagring. I privat tilstand gælder valget, så længe fanen er åben; det er ærligt nok. Ikke et krav.
- **Fælles enhed og "clear all data": delvist enig.** "Nulstil kostvalg" tilføjes. Underdomæner findes ikke (én origin), så den del af forslaget er irrelevant. Hvis udlogning ikke rydder `madplan-kost`, er det bevidst (valget er enhedens, ikke kontoens), men det skal stå i privatlivsteksten som forslag til Jonas, ikke i denne kørsel.
- **Test af storage-hændelse på tværs af browsere: delvist.** Kun Chromium kan køres i testene; skriv i rapporten, at Safari/Firefox ikke er set.
- **Nyt, som modellen ikke sagde men sammenligningen med forslag 2 viste:** `storage`-hændelsen udløses kun i *andre* faner, og værdien i hændelsen er også data. Den skal igennem samme `laesKost()`-liste, ikke bruges direkte.

### Foreslået ændring af kravet (tekst til Ejeren/Sikkerhedsagenten)
Tilføj under N3 efter Accept (6):
"(7) `laesKost()` og skrivningen er pakket i `try/catch`; uden adgang til `localStorage` (privat tilstand, fuld kvote, blokeret) virker siden uændret med `kost: 'alt'`, og brugeren ser ingen fejl. (8) Ændres valget i én fane, opdateres andre faner via `storage`-hændelsen; den nye værdi læses gennem samme faste liste som ved start, aldrig direkte fra hændelsen. (9) En synlig, rolig handling 'Nulstil kostvalg' sætter `alt` og fjerner nøglen `madplan-kost`. (10) Chromium-test: ingen netværkskald (Supabase eller andet) indeholder kostfeltet, hverken ved ændring, nulstilling eller login. Ikke-mål: kryptering, signering, checksum, QR/NFC, ny sky-lagring. Rapportér, at Safari og Firefox ikke er set."

Nyttigt: delvist (try/catch uden lagring, `storage`-hændelsen som billig faneløsning og at hændelsens værdi skal valideres, var nyt; resten var allerede i kravet eller dårlige råd).
