# Dagsrapport 2026-12-05
**Siden i dag:** Udgivet side GRØN (HELBRED 07:57 UTC, BROWSER-QA), men `main` er stadig RØD i kontrollen (1 fejl, 14 advarsler): Min Købmand viser "Helstegt and med æbler og svesker" til 565 kr i "Vælg selv".
## Ændret på siden (slået sammen)
- Intet slået sammen af kontrollanten. Eneste udgivne ændring: nye tilbudsaviser for Netto (uge 50, 9082a46, 05:12 UTC, automatisk af tilbudsrutinen, uden forudgående kontrol).
## Afvist eller rullet tilbage
- ai/2026-12-04-pris-loft (H, prisloft): afvist 3. gang i dag, kun proceduralt (tabellen i rapporten er uændret og forkert: skal være 7 retter i ugeforslaget og 33–43 indkøbslinjer). Indholdet bestod alle kontrollantens tjek. Ret kun tabellen, så kan den slås sammen og gøre main grøn.
- ai/2026-12-05-ux (kostvalg, H, forsøg 4): afvist med indholdsfejl, PARKERET hos Ejeren. "Pepperoni" (og gyros, scampi, serrano) mangler i ordlisten, så en pizza med pepperoni kan vises under kostvalgene. Privatlivet var bestået.
- Intet rullet tilbage.
## Data
- retter.json genereret 05:11 UTC: 602 retter. Pr. butik: netto 64, meny 79, bilka 65, rema 60, kvickly 84, lidl 89, 365 50, spar 61, minkoebmand 50. Retter uden billede: 30 (netto 29, 365 1). 497 ubrugte billeder (kan ryddes).
- Feedback fra brugerne: ingen nye beskeder (nyeste i ai/FEEDBACK.md er 2026-11-25); 0 HASTER.
## Sundhed
- Kontrol: RESULTAT: FEJLET (1 fejl, 14 advarsler), egen kørsel her. Udgivet side: nået (begge domæner OK, matcher main ja, sw.js v6). Browser-QA: 0 JS-fejl, intet vandret scroll, flowet virker ved 390 og 1280 px; 30 (mobil) / 31 (desktop) små tryk-flader under 40 px (kendt). Advarsler af betydning: 565 kr-retten hos Min Købmand; vegetarretter under målet på 12 (rema 3, spar 3, 365 5, kvickly 9, minkoebmand 0); 16 ingredienser i 365 uden typeoplysning.
- Fjerde dag i træk, at ny avisdata gør `main` rød. Rød main kan stoppe sammenlægninger.
- Ikke tjekket: udseende i browseren ud over Browser-QA's tal (skærmbilleder ikke set af mig); sidefodens Chromium-test er ikke kørt her (Playwright mangler).
## I morgen
- Øverste krav: [BACKEND/H] prisloftet i byggetrinnet: backend-udvikleren retter kun tabellen på ai/2026-12-04-pris-loft, derefter kontrollanten. Dernæst Ejeren: kostvalg (forsøg 4 parkeret) og favoritter.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Intet, som holdet ikke selv kan løse. (Ejerens gentagne note: tilbudsrutinens instruks bør selv køre kontrollen efter bygning; ligger uden for Ejerens mandat.)
