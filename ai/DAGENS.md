# Dagsrapport 2026-12-04
**Siden i dag:** Udgivet side GRØN (HELBRED 07:01 UTC, BROWSER-QA), men `main` er RØD i kontrollen (1 fejl, 13 advarsler): én ret på 565 kr vises i "Vælg selv" hos Min Købmand.
## Ændret på siden (slået sammen)
- Intet slået sammen af kontrollanten i dag. Eneste udgivne ændring: nye tilbudsaviser for uge 50 (Meny, Bilka, Kvickly, Spar, Min Købmand; a18b61b, 05:12 UTC, automatisk, uden forudgående kontrol – det er tilbudsrutinens data).
## Afvist eller rullet tilbage
- ai/2026-12-04-pris-loft (H, prisloft i "Vælg selv"): afvist, kun proceduremangel (rapporten mangler før/efter-tal for 9 butikker). Indholdet bestod alle kontrollantens tjek; kontrollanten har selv genskabt tallene (uændrede ugepriser). Retter kun rapporten, kan den godkendes. Intet forsøg talt.
- ai/2026-12-04-ux (kost, H): afvist, forsøg 3 af 3, indholdsfejl, PARKERET. En logget-ind bruger, der vælger "Uden svinekød", får svinekød igen efter genindlæsning. Ejeren får kravet.
- Intet rullet tilbage.
## Data
- Uge 50-aviser hentet 05:12 UTC (retter.json genereret 05:10 UTC): 588 retter. Pr. butik: netto 50, meny 79, bilka 65, rema 60, kvickly 84, lidl 89, 365 50, spar 61, minkoebmand 50. Retter uden billede: 1. 467 ubrugte billeder (advarsel, kan ryddes).
- Feedback fra brugerne: ingen nye beskeder (nyeste i ai/FEEDBACK.md er 2026-11-25); 0 HASTER.
## Sundhed
- Kontrol: RESULTAT: FEJLET (1 fejl, 13 advarsler) – egen kørsel her. Udgivet side: nået (begge domæner OK, matcher main ja, sw.js v6). Advarsler af betydning: Min Købmand "Helstegt and med æbler og svesker" (mix-128) 565 kr over loftet på 450 kr, fordi avisen kobler en hel and til en dyr and – det er den synlige fejl for brugere af Min Købmand nu; 16 ingredienser i 365 uden typeoplysning; søgning "pølse" har 0 træffere i den aktive butik (kun advarsel).
- Tredje gang på en uge, at ny avisdata gør `main` rød. Rød `main` kan stoppe sammenlægninger.
- Ikke tjekket: udseende i browser ud over Browser-QA's tal (Playwright mangler i denne session, sidefodens Chromium-test ikke kørt her); skærmbilleder ikke set af mig.
## I morgen
- Øverste krav: [BACKEND/H] prisloftet i byggetrinnet (gør main grøn). Backend-udvikleren skal kun rette rapporten på ai/2026-12-04-pris-loft; derefter kontrollanten. Dernæst Ejeren: kostvalget (parkeret) og favoritter.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Intet, som holdet ikke selv kan løse. (Ejerens note: tilbudsrutinens instruks bør selv køre kontrollen efter bygning; ligger uden for Ejerens mandat.)
