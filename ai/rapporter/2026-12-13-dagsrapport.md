# Dagsrapport 2026-12-13
**Siden i dag:** Den udgivne side er sund (Vagtpost og Browser-QA grønne), men main er RØD i kontrollen: Rema har kun 39 retter (mål 40) efter tilbudsrutinens uge 51-data.
## Ændret på siden (slået sammen)
- Intet. Ingen sammenlægning sidste 24 timer; kun tilbudsrutinens data (3a44972: nye aviser rema og lidl, uge 51), automatiske billeder (4f68d53) og rapportfiler.
## Afvist eller rullet tilbage
- ai/2026-12-13-rema-retter (582f9fb): afvist, procedural – ugepris før/efter for de 9 butikker mangler i udviklerrapporten. Indholdet er godkendt.
- ai/2026-12-13-rema-retter-backend (b7a900c): afvist, indholdsfejl – to retter kalder konserves hvide asparges for "grønne" (forsøg 1 af 3).
- Ingen tilbagerulning (fejlen kommer fra data, ikke en sammenlægning).
## Data
- Retter pr. butik: netto 50, meny 72, bilka 71, rema 39, kvickly 69, lidl 75, 365 49, spar 65, minkoebmand 54. Retter uden billede: rema 14, lidl 17 (øvrige 0). 662 ubrugte billeder.
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md); ingen HASTER-punkter.
## Sundhed
- Kontrol: `RESULTAT: FEJLET (1 fejl, 14 advarsler)` (rema: kun 39 retter). Udgivet side: nået, matcher main (Vagtpost 07:01 UTC, 544 retter; siden da kun ai/-filer ændret). Browser-QA grøn: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30–31 små tryk-flader. Advarsler af betydning: få vegetarretter (1–11 pr. butik, mål 12), monotoni (lidl 2+0 +45,30 kr).
- IKKE tjekket: sidefodens Chromium-test (Playwright mangler her), udseende (skærmbilleder ikke åbnet), farvekontrast, tastaturbrug, login.
## I morgen
- Øverste krav: HASTER Rema-retter (data) – backend-udvikleren retter asparges-teksten, eller udvikleren tilføjer før/efter-tabellen; kontrollanten slår derefter én gren sammen. Derefter spar-andelår og Kost trin 1.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Intet, der ikke kan løses af holdet. Til orientering: Ejeren foreslår for 5. gang, at tilbudsrutinen selv kører kontrollen før commit, så main ikke bliver rød af data (kræver din ændring af grundloven).
