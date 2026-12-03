# Dagsrapport 2026-12-02
**Siden i dag:** Sund. Udgivet side og browser-QA er grønne; kontrollen er bestået med 9 advarsler. Intet nyt er udgivet i dag, og to grene blev afvist.
## Ændret på siden (slået sammen)
- Intet. De sidste 24 timers commits på `main` er kun rapporter og målinger (Ejer, Kontrollant, Sikkerhed, Anden mening, Vagtpost, Browser-QA).
## Afvist eller rullet tilbage
- `ai/2026-12-02-ux` (kostvalg, klasse H, 3e3dbf6): afvist, forsøg 1 af 3. "Uden svinekød" viser stadig Krondyrgryde (lidl) og "DELUXE Vildtsalami" på indkøbslisten, og kostvalget sendes til Supabase, selvom kravet siger lokalt.
- `ai/2026-12-02-vegetar` (flere vegetarretter, 923763d): afvist, forsøg 1. Fejlkoblede varer (hytteostsalat, syltet rødkål til rå salat, rugbrødssnacks). Se `ai/rapporter/2026-12-02-kontrol.md`.
- Ingen tilbagerulning.
## Data
- Ingen ny avis eller nye retter (retter.json sidst genereret 2026-11-30 05:09 UTC). Ingen nye billeder.
- Retter pr. butik: netto 50, meny 93, bilka 80, rema 60, kvickly 94, lidl 89, 365 50, spar 88, minkoebmand 77 (i alt 681). Retter uden billede: 0.
- Feedback fra brugerne: ingen nye beskeder (seneste punkt i `ai/FEEDBACK.md` er 2026-11-25). Intet HASTER.
## Sundhed
- Kontrol: RESULTAT: BESTÅET (0 fejl, 9 advarsler). Udgivet side: nået på begge domæner, retter.json identisk med main (HELBRED GRØN 07:18 UTC; BROWSER GRØN, ingen vandret scroll, 0 JS-fejl). Advarsler af betydning: 3–9 vegetarretter pr. butik for 7 butikker (mål 12; rema 3); 427 ubrugte billeder; 30 (mobil) og 31 (skrivebord) små tryk-flader.
- Ikke tjekket: sidefodens Chromium-test (Playwright mangler her), mørk tilstand, iOS Safari, farvekontrast, tastaturbrug, login.
## I morgen
- Øverst i backloggen: Kost (uden svinekød / ingen kød eller fisk), rettes af frontend-udvikleren efter afvisningen; derefter Favoritter og Flere vegetarretter.
## Til prøve hos Jonas
- Intet nyt siden i går. Stadig åben: linjen "Nye tilbud siden sidst" på forsiden (udgivet 2026-12-01), se `ai/rapporter/2026-12-02-ejer.md` for spørgsmålene.
## Til Jonas
- Grundlovspunkter fra sikkerhedsagenten venter på dig: H2 (kontrollant-workflowet skal adskille grenens kode fra hemmelighederne) og H1 (Supabase-bibliotek fra egen server med fast version). Se `ai/BACKLOG.md`, afsnittet "Venter på Jonas".
