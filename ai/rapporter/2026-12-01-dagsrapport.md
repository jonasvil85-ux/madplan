# Dagsrapport 2026-12-01
**Siden i dag:** Sund. Udgivet side og browser-QA er grønne; kontrollen er bestået med 9 advarsler (se Sundhed).
## Ændret på siden (slået sammen)
- Forside: lille, lukkebar linje "Nye tilbud siden sidst" til tilbagevendende brugere (kun lokalt i browseren, intet gemt hos os). Hjælper brugeren med at se, at der er nyt. Kontrollanten slog det sammen (klasse A, 8c2dbdc + 98910d6); bestået: regression, budget, sammenlign butikker, test i Chromium ved 390/360/320 px.
- Kontrol-rettelser (klasse H, 3b5455b): ris/kiks-tjekket fanger flere former (risnudler, rispapir, risotto), og kontrollen advarer nu, når en butik har under 12 vegetarretter. Ingen ændring af priser (regression byte-identisk, 9 butikker uændrede). Se `ai/rapporter/2026-12-01-kontrol.md`.
## Afvist eller rullet tilbage
- Intet i dag. Ingen tilbagerulning.
## Data
- Ingen ny avis eller nye retter i de sidste 24 timer (retter.json sidst genereret 2026-11-30 05:09 UTC). Ingen nye billeder.
- Retter pr. butik: netto 50, meny 93, bilka 80, rema 60, kvickly 94, lidl 89, 365 50, spar 88, minkoebmand 77 (i alt 681). Retter uden billede: 0.
- Feedback fra brugerne: ingen nye beskeder i `ai/FEEDBACK.md` (seneste punkt 2026-11-25). Intet HASTER.
## Sundhed
- Kontrol: RESULTAT: BESTÅET (0 fejl, 9 advarsler). Udgivet side: nået på begge domæner, retter.json identisk med main (HELBRED GRØN 07:12 UTC; BROWSER GRØN, ingen vandret scroll, 0 JS-fejl). Advarsler af betydning: kun 3–9 vegetarretter pr. butik for 7 butikker (mål 12; rema 3); 427 ubrugte billeder. Små tryk-flader under 40 px: 30 på mobil, 31 på skrivebord (Browser-QA).
- Ikke tjekket: sidefodens Chromium-test (Playwright mangler her), mørk tilstand, iOS Safari, farvekontrast, tastaturbrug, login.
## I morgen
- Øverste åbne krav: kost "Uden svinekød / Ingen kød eller fisk" (klasse H, design er lavet), derefter favoritter med stjerne. Frontend-udvikleren tager dem; vegetarretter (DATA) tages af backend.
## Til prøve hos Jonas
- Intet. ("Nye tilbud siden sidst" er udgivet, men Ejerens rapport anfører intet til prøve i dag.)
## Til Jonas
- Intet.
