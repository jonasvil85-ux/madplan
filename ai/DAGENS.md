# Dagsrapport 2026-12-11
**Siden i dag:** Sund med advarsler. Udgivet side GRØN (Vagtpost 07:06 UTC), Browser-QA GRØN, kontrol.py BESTÅET (0 fejl, 12 advarsler) – efter at main var rød fra kl. 05:11 til 06:47.
## Ændret på siden (slået sammen)
- `ai/2026-12-11-spar-andelaar` (data, klasse A, merge 18e8752): to Spar-andeådere over 450 kr fjernet (de gjorde main rød efter uge 51-aviserne, c507d78). Godkendt af kontrollanten; kontrol, regression, budget, sammenlign, tilbudsgrupper, pool_pris og Chromium-tests bestået.
- `ai/2026-12-10-ux` (Gode tilbud: "Vis 1 mere" og stabil rækkefølge i åben gruppe, klasse A, merge 156b79e, forsøg 3): godkendt af kontrollanten (kørsel 2); alle tests bestået, main grøn bagefter.
## Afvist eller rullet tilbage
- Intet afvist i dag, intet rullet tilbage (STATUS, kørsel 3: ingen nye eller ændrede grene). Kost trin 1 "Uden svinekød" er stadig parkeret hos Ejeren.
## Data
- Nye aviser 05:11 UTC (uge 51): meny, bilka, kvickly, spar, minkoebmand. 544 retter: netto 64, meny 72, bilka 71, rema 50, kvickly 69, lidl 50, 365 49, spar 65, minkoebmand 54. Retter uden billede: 0 (tjekket i retter.json).
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md). Ingen HASTER-punkter.
## Sundhed
- Kontrol: BESTÅET (0 fejl, 12 advarsler), kørt af mig. Udgivet side: nået, matcher main ja (HELBRED 07:06 UTC, main 56d63f1; siden da kun ai/-filer). Browser-QA: 0 JS-fejl, intet vandret scroll, 30–31 små tryk-flader (under 40 px).
- Advarsler: for få vegetarretter (minkoebmand 1, spar 2, øvrige 5–8; mål 12); 587 ubrugte billeder; monotoni: 3 af 27 felter dyrere (lidl 2+0, +45,30 kr).
- IKKE tjekket: udseende i browser (skærmbillederne er ikke åbnet); sidefodens Chromium-test kørte ikke hos mig (Playwright mangler her), men kontrollanten har kørt den bestået på main i dag.
## I morgen
- Øverste krav hos Ejeren: Kost trin 1 "Uden svinekød" (forsøg 8, UX/H), derefter Favoritter med stjerne (UX/A). Opfølgning: spar-29 "Andelår i ovn" er stadig koblet til en andebrystret (kontrolrapporten).
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Ejeren foreslår (3. dag i træk) en grundlovsændring: tilbudsrutinen skal selv køre bygning og kontrol.py før commit og fjerne retter over 450 kr, så main ikke bliver rød af data (sket 2026-12-03/04 og 2026-12-11). Kun du kan godkende ændringer i rutinernes instrukser.
