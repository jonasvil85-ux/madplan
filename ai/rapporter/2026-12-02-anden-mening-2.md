# Anden mening 2026-12-02 (kørsel 2)

## Hvad er nyt
`git diff HEAD~1 HEAD` rører `ai/BACKLOG.md` og `ai/rapporter/2026-uge-49-sikkerhed.md`. Nyt indhold: ét nyt `[SIKKERHED] [H]`-krav, **N3 (middel): kostvalget gemmes kun på enheden, ikke i Supabase**, og en note under kostkravet. Ingen nye designfiler. Rollen er Security Auditor; 1 emne, 2 af 3 kald brugt (kreativ + kritisk).

## Emne: N3 – kostvalg må ikke ligge i Supabase `user_metadata`
**Spørgsmål (én linje):** Hvilke huller og glemte kanaler har kravet "kost kun i `localStorage`, aldrig til Supabase", og hvad skal acceptkriterierne også dække?

### Idéer (kreativ runde)
1. Krypteret kostprofil i `localStorage`: **afvist.** Nøglen ligger i samme browser, så det beskytter ikke noget og er kompleksitet uden gevinst.
2. Anonymt token i Supabase i stedet for kosten: **afvist.** Et fast token pr. valg er i praksis det samme tal som valget (kun 2-3 værdier), og det er stadig en oplysning om brugeren, som politikken ikke nævner.
3. Avatar/cookie, der koder kosten: **afvist.** En cookie sendes med til serveren og er ikke bedre end `localStorage`; det er pynt oven på samme problem.
4. Omvendt filtrering: gem kun en lokal liste over fravalgte varer, server ser kun størrelse og budget: **delvist valgt, men er i praksis kravet selv** (lokal lagring, intet til serveren). Ingen ny idé at tage med.
5. Fjern kostfilteret og lad brugeren fjerne ingredienser pr. opskrift: **afvist.** Fjerner funktionen, som er et prioriteret krav, og gør indkøbslisten og prisen uærlige (varen er stadig med i tallene).

Ingen idé ændrer kravet. Modellen fandt ikke noget nyt her.

### Modellens kritik (kritisk runde, omskrevet)
- Nøglen til `kost` i `localStorage` er ikke fastlagt; spread/`Object.assign` på `husstand` kan ved et uheld tage feltet med til `updateUser`.
- Uklart, hvad "ny enhed giver `alt`" betyder: UI-værdi eller noget, der sendes.
- Glemte kanaler: `localStorage` utilgængelig (privat browsing), rydning ved logout på delt maskine, service worker-cache/IndexedDB, delings-URL/QR, fejllogs og målinger.
- Forslag: én "sanitizer", der fjerner `kost` før alle serverkald; én wrapper til læs/skriv; acceptkriterier for netværksanmodninger, cache, logs, URL og utilgængelig `localStorage`.

### Min vurdering
- **Enig: sanitizer/whitelist ved serverkaldet.** Det er den vigtigste ændring. Kravet tjekker kun, at `kost` ikke er i objektet i dag; en hvidliste (kun `personer`/`budget` osv. sendes) holder, også når nye kostvalg (løg, laktose) kommer til. Spread i koden er den realistiske fejlkilde.
- **Enig: tjek alle udgående kanaler.** Målinger/hændelser (hændelsesmålingen), fejllogs og delings-/eksportlinks skal ikke kunne indeholde `kost`. Det er billigt at teste med en falsk klient og en søgning i koden.
- **Delvist: service worker-cache.** `sw.js` cacher filer, ikke brugerens data, så risikoen er lav. Jeg tager kun med, at `kost` aldrig må stå i en URL (så den ikke havner i cache, historik eller delingslink). Ikke en egen test for cachen.
- **Delvist: `localStorage` utilgængelig.** Rigtigt at siden ikke må gå i stykker (try/catch, valget gælder da kun for sessionen). Det er robusthed, ikke sikkerhed; tages som lille ekstra kriterium, ikke som blokering.
- **Uenig: ryd `kost` ved logout.** Valget er en enhedsindstilling som husstanden (antal personer) og skal være der, når familien kommer tilbage uden login (siden kræver ikke konto). Sletning ville også give en dårligere oplevelse. På en delt maskine har brugeren i forvejen alle andre lokale data (ugeplan, favoritter). Kan ejeren ønske det, hører det til som valgfri "Ryd mine data på denne enhed", ikke som del af N3.
- **Uenig/uden indhold: "uklart om `alt` sendes".** Kravet siger det allerede: standard er `alt` lokalt, intet sendes.
- **Det modellen ikke så, og som jeg tilføjer:** brugere, der allerede har kørt grenen eller testmiljøet, kan have `kost` liggende i `user_metadata` i skyen. Når kravet er rettet, skal klienten (a) ignorere `kost` fra skyen (punkt 4 dækker det), og (b) næste gang `husstand` gemmes, skrive et objekt **uden** `kost`, så det gamle felt overskrives. Kan ikke ske for rigtige brugere, hvis grenen ikke er slået sammen endnu, men bør stå som kriterium, fordi `updateUser` fletter `data` på øverste niveau (husstand-objektet erstattes, så det virker, hvis hele objektet skrives).

### Foreslået ændring af kravet N3 (konkret tekst til Ejeren)
Tilføj til **Krav:** "Ved `updateUser` sendes `husstand` kun gennem én funktion (fx `husstandTilSky()`), der har en hvidliste over felter (`personer`, `budget` m.fl.); `kost` og kommende kostvalg er aldrig på listen. Kostvalget læses og skrives kun gennem én funktion til `localStorage` med fast nøgle."

Tilføj til **Accept:**
- (7) Søgning i koden og en browsertest med falsk `sb`, falsk `fetch` og falsk målings-kald viser, at `kost` hverken står i `updateUser`, i hændelsesmålinger, i fejlbeskeder/logs eller i URL/delingslink/eksport.
- (8) Er `localStorage` utilgængelig (kastes en fejl), virker siden og viser `alt` uden fejl; valget gælder da kun, mens siden er åben.
- (9) Efter rettelsen skrives `husstand` til skyen uden `kost`, også når et gammelt objekt med `kost` blev hentet (det gamle felt forsvinder ved næste gem).

**Ikke-mål (tilføjelse):** rydning af kostvalget ved logout (enhedsindstilling, jf. husstand); kryptering/token af kostvalget.

Nyttigt: delvist. Kreativ runde gav ingenting at bruge. Kritisk runde gav hvidliste-tanken og tjek af udgående kanaler (målinger, logs, links), som kravet ikke havde; resten var generelt eller allerede dækket.
