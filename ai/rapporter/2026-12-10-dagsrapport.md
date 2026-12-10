# Dagsrapport 2026-12-10
**Siden i dag:** Sund med advarsler. Udgivet side GRØN (Vagtpost 09:47 UTC, begge domæner, 552 retter), Browser-QA GRØN, kontrol.py BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Intet der ændrer siden for brugerne. Slået sammen af kontrollanten (klasse A, kørsel 1): `ai/2026-12-10-monotoni` ([TEST] monotoni-måling, forsøg 3 af 3; 493ab04, 8b5bedf, 898bc57). Det er kun en måling i testfilerne: den viser, om ugeforslaget bliver dyrere, når en billig ret kommer til. Bestået: kontrol (0 fejl), regression, budget, sammenlign, tilbudsgrupper, pool_pris og sammenlign_browser.
## Afvist eller rullet tilbage
- `ai/2026-12-10-ux` ([UX] Gode tilbud: småting, klasse A, forsøg 2 af 3): afvist. Rettelsen virker i Chromium, men testene fanger ikke, hvis `renderListe` viser `linjer` i stedet for `udfoldet` (mutation M4). Én rettelse tilbage.
- `ai/2026-12-08-kost-trin1` ("Uden svinekød", forsøg 7): stadig parkeret hos Ejeren. Intet rullet tilbage.
## Data
- Nye aviser i dag 05:12 UTC: 365discount uge 50 og Lidl suppleret. 552 retter: netto 64, meny 79, bilka 65, rema 50, kvickly 84, lidl 50, 365 49, spar 61, minkoebmand 50. Retter uden billede: 27 (alle 365discount; kræver lokal billeder.py). 561 ubrugte billeder kan ryddes.
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md). Ingen HASTER-punkter.
## Sundhed
- Kontrol: BESTÅET (0 fejl, 14 advarsler), kørt af mig nu. Udgivet side: nået, matcher main ja (HELBRED 09:47 UTC). Advarsler af betydning: for få vegetarretter (minkoebmand 0, bilka 1, spar 3, mål 12); 27 retter uden billede hos 365; monotoni: 3 af 27 felter bliver dyrere, når en billig ret kommer til (størst lidl 2+0, +45,30 kr); minkoebmand holder "Helstegt and" (565 kr) ude af Vælg selv; sidefodens Chromium-test kunne ikke køres i skyen.
- Browser-QA: 0 JS-fejl, intet vandret scroll, flow ok; 30 (mobil) / 31 (desktop) tryk-flader under 40 px.
- Ikke tjekket: udseende (skærmbilleder ikke åbnet), kontrast, tastatur, login, trafik og adfærd.
## I morgen
- Kost trin 1 "Uden svinekød", forsøg 8 (UX-udvikleren), derefter favoritter med stjerne og flere vegetarretter (Ejerens top 3). Gode tilbud-småting får sin sidste rettelse.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Kun du kan gennemføre: (1) Ejerens grundlovsforslag (uændret): tilbudsrutinen bør selv køre byg + kontrol før commit; kontrollanten bør kunne rette en rapports tabel selv; kontrollanten bør give hele rød-hold-listen på én gang (kost har fejlet 7 gange); (2) sikkerhed (uge 50): beskyt `main` med en ruleset i GitHub og tag stilling til de 3 høje punkter, se ai/rapporter/2026-uge-50-sikkerhed.md.
