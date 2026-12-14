# Dagsrapport 2026-12-14
**Siden i dag:** Sund. Den udgivne side er grøn (Vagtpost og Browser-QA), og main er grøn igen efter to sammenlægninger i går/i dag.
## Ændret på siden (slået sammen)
- Rema 39 → 43 retter (merge eed3192, kontrollant): main blev grøn igen; flere fisk- og kødfri retter hos Rema. Bestået: kontrol, regression, budget, sammenlign, tilbudsgrupper, pool_pris. Kun Rema ændret (2+0 253,50 → 193,50 kr).
- Favoritter (merge 0bcf8a9, kontrollant, klasse A): stjerne på retkort og "Mine favoritter" i Vælg selv; huskes på enheden. Bestået: kontrol, regression og ny Chromium-test (390 px); priser uændrede i alle 9 butikker.
## Afvist eller rullet tilbage
- Intet afvist i dag. ai/2026-12-13-rema-retter-backend lukket som dublet (tæller ikke). Ingen tilbagerulning.
## Data
- Retter pr. butik: netto 50, meny 72, bilka 71, rema 43, kvickly 69, lidl 75, 365 49, spar 65, minkoebmand 54. Retter uden billede: rema 18, lidl 17 (øvrige 0). 662 ubrugte billeder.
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md); ingen HASTER-punkter.
## Sundhed
- Kontrol: `RESULTAT: BESTÅET (0 fejl, 14 advarsler)`. Udgivet side: nået, matcher main (Vagtpost 07:03 UTC, 548 retter, begge domæner OK; siden da kun ai/-filer ændret). Browser-QA grøn: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30–31 små tryk-flader. Advarsler af betydning: få vegetarretter (1–11 pr. butik, mål 12), monotoni (lidl 2+0 +45,30 kr), 35 retter uden billede.
- IKKE tjekket: sidefodens Chromium-test (Playwright mangler her), udseende (skærmbilleder ikke åbnet), farvekontrast, login.
## I morgen
- Øverste åbne krav: Spar-andelår fejlkoblet til and-tilbud (data), derefter Kost trin 1 "Uden svinekød" (Ejerens liste). Backend-/dataudvikleren tager det første, kontrollanten kontrollerer.
## Til prøve hos Jonas
- Favoritter: tryk på stjernen på en ret du kan lide, og find den igen under "Mine favoritter" i Vælg selv. Spørgsmål: Kan du finde stjernen? Er "Mine favoritter" let at finde igen næste gang? Er noget forvirrende?
## Til Jonas
- Intet, der ikke kan løses af holdet. Til orientering: Ejeren foreslår igen, at tilbudsrutinen selv kører kontrollen før commit (kræver din ændring af grundloven).
