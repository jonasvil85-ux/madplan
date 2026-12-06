# Dagsrapport 2026-12-06
**Siden i dag:** Sund. Udgivet side GRØN (Vagtpost 07:43 UTC, begge domæner, retter.json identisk med main), main grøn igen efter pris-loftet; ingen nye brugerfunktioner.
## Ændret på siden (slået sammen)
- Pris-loft i "Vælg selv" (526befc, klasse H): retter over 450 kr holdes ude af en butiks pulje med advarsel. Hjælper brugeren: ingen ret til 565 kr (Min Købmand, "Helstegt and med æbler og svesker"). Godkendt af kontrollanten; kontrol.py BESTÅET og regression BESTÅET (ai/rapporter/2026-12-06-kontrol.md).
- Nye tilbudsaviser: Rema og Lidl, uge 50 (3429759).
## Afvist eller rullet tilbage
- ai/2026-12-06-ux (kostvalg, forsøg 5, H): afvist. Ordet `lam` rammer "Änglamark" og "Lammefjordskartofler" og fjerner æggeretter under "Ingen kød eller fisk"; puljen falder til 1–2 retter i 365 og Kvickly. Tæller ikke som indholdsfejl efter Ejerens regel. Mangler også før/efter-tabel for 9 butikker og har konflikt med main.
- Ingen tilbagerulning.
## Data
- 553 retter (genereret 05:14 UTC): kvickly 84, meny 79, bilka 65, netto 64, spar 61, rema 50, lidl 50, 365 50, minkoebmand 50.
- Retter uden billede (fra kontrollens advarsler): netto 29, rema 32, lidl 30, 365 1 (kræver billedhandlingen). 535 ubrugte billeder.
- Vegetarretter under målet 12: lidl 8, 365 5, spar 3, minkoebmand 0 (Ejeren tæller bilka 1; kødfri uge kan ikke laves).
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md); intet HASTER.
## Sundhed
- Kontrol: RESULTAT: BESTÅET (0 fejl, 18 advarsler). Udgivet side: nået (sw.js v6), matcher main ja. Advarsler af betydning: vegetarretter, billeder mangler, 16 ingredienser i 365 uden typeoplysning. Browser-QA GRØN: 0 JS-fejl, intet vandret scroll, flow ok ved 390 og 1280 px; 30/31 små tryk-flader (under 40 px), kendt.
- Ikke tjekket: udseende (skærmbilleder ikke set), farvekontrast, tastatur, login. Sidefodens browsertest kunne ikke køres i skyen.
## I morgen
- Øverst: Kost, forsøg 6 (UX-udvikleren; ordlisten skal rettes så `lam` ikke rammer Änglamark). Dernæst Favoritter og flere vegetarretter.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Ejerens to grundlovsforslag venter på dig: (1) tilbudsrutinen bør selv køre byg + kontrol før commit og fjerne retter over 450 kr; (2) kontrollanten bør kunne rette en rapports tabel selv, når kun den blokerer (ai/rapporter/2026-uge-49-ejer.md).
