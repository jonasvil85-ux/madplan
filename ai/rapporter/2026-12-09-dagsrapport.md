# Dagsrapport 2026-12-09
**Siden i dag:** Sund. Udgivet side GRØN (Vagtpost 07:05 UTC, 553 retter), Browser-QA GRØN, kontrol.py BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Intet. Ingen sammenlægninger de seneste 24 timer (seneste: 9290924, testværktøj, 2026-12-08).
## Afvist eller rullet tilbage
- `ai/2026-12-09-ux` ([UX] Gode tilbud: småting, klasse A, forsøg 1 af 3): afvist. I en udfoldet gruppe flytter en afkrydset række sig fra nr. 7 til nr. 5, så et dobbelttryk rammer den forkerte vare (sker i bilka og rema, ikke på main).
- `ai/2026-12-09-monotoni` ([TEST] monotoni-måling, forsøg 2 af 3): afvist. Donorvalget afhænger af tilstand fra forrige butik (5 af 27 felter ændres ved omvendt husstandsrækkefølge). Én rettelse tilbage.
- `ai/2026-12-08-kost-trin1` ("Uden svinekød", forsøg 7): stadig parkeret hos Ejeren; forsøg 8 er beskrevet i backloggen. Intet rullet tilbage.
## Data
- Ingen ny avisdata i dag: retter.json er fra 2026-12-06 14:41 UTC. 553 retter: netto 64, meny 79, bilka 65, rema 50, kvickly 84, lidl 50, 365 50, spar 61, minkoebmand 50. Retter uden billede: 0 (535 ubrugte billeder kan ryddes).
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md). Ingen HASTER-punkter.
## Sundhed
- Kontrol: BESTÅET (0 fejl, 14 advarsler), kørt af mig nu. Udgivet side: nået, matcher main ja (HELBRED 07:05; siden da kun ai/-filer ændret). Advarsler af betydning: for få vegetarretter (minkoebmand 0, bilka 1, spar 3, mål 12); 365 mangler `ty` på 16 ingredienser; minkoebmand holder "Helstegt and" (565 kr) ude af Vælg selv; sidefodens Chromium-test kunne ikke køres i skyen.
- Browser-QA: ingen JS-fejl, intet vandret scroll, flow ok; 30 (mobil) / 31 (desktop) tryk-flader under 40 px, fx "Byt … ret".
- Sikkerhed uge 50: 0 kritiske, 3 høje (uændrede: hemmeligheder i miljøet ved agentkode, Supabase-bibliotek uden fast version, kontrollant-workflow med hemmeligheder), 7 middel; `main` er stadig ubeskyttet.
- Ikke tjekket: udseende (skærmbilleder ikke åbnet), kontrast, tastatur, login, trafik og adfærd.
## I morgen
- Kost trin 1 "Uden svinekød", forsøg 8 (UX-udvikleren), derefter favoritter med stjerne og flere vegetarretter (Ejerens top 3).
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Kun du kan gennemføre: (1) grundlovsforslag fra Ejeren: tilbudsrutinen bør selv køre byg + kontrol før commit; kontrollanten bør kunne rette en rapports tabel selv; kontrollanten bør give hele rød-hold-listen på én gang (kost har fejlet 7 gange); (2) sikkerhed: beskyt `main` med en ruleset i GitHub (ca. 2 minutter, ifølge sikkerhedsagenten) og tag stilling til de 3 høje punkter, se ai/rapporter/2026-uge-50-sikkerhed.md.
