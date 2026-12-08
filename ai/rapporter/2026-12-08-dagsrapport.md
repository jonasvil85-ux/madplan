# Dagsrapport 2026-12-08
**Siden i dag:** Sund. Udgivet side GRØN (Vagtpost 07:07 UTC, begge domæner, 553 retter), Browser-QA GRØN, kontrol.py BESTÅET med 14 advarsler.
## Ændret på siden (slået sammen)
- Intet der ses af brugeren. Kun testværktøj slået sammen: `ai/2026-12-08-kontrol-forbedringer` (klasse A, merge 9290924). Kontrollen fanger nu opskriftssider uden match i opskrifter.json og forældreløse mapper, og fejltekster er læsbare. Godkendt af kontrollanten (kontrol + regression + rød-hold R1–R7 bestået).
## Afvist eller rullet tilbage
- `ai/2026-12-08-kost-trin1` (kost "Uden svinekød", forsøg 7, klasse H): afvist af kontrollanten. Gruppetilbudstekster overfiltrerer (89 retter uden svin forsvinder), og gemte valgte retter filtreres ikke ("Stegt flæsk" kan stå på planen). Parkeret, Ejeren har kravet. Intet rullet tilbage.
## Data
- Ingen ny avisdata i dag: retter.json er fra 2026-12-06 14:41 UTC. 553 retter i alt: netto 64, meny 79, bilka 65, rema 50, kvickly 84, lidl 50, 365 50, spar 61, minkoebmand 50. Retter uden billede: 0 (men 535 ubrugte billeder, kan ryddes).
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md). Ingen HASTER-punkter.
## Sundhed
- Kontrol: BESTÅET (0 fejl, 14 advarsler). Udgivet side: nået, matcher main ja (HELBRED 07:07; siden da kun ai/-filer ændret). Advarsler af betydning: for få vegetarretter (minkoebmand 0, bilka 1, spar 3, mod mål 12); 365 mangler `ty` på 16 ingredienser; minkoebmand holder "Helstegt and" (565 kr) ude af Vælg selv; Chromium-test af sidefoden kunne ikke køres i skyen.
- Browser-QA: ingen JS-fejl, intet vandret scroll, flow ok; 30 små tryk-flader (mobil) / 31 (desktop) under 40 px, fx "Byt … ret".
- Ikke tjekket: udseende (skærmbilleder ikke åbnet), kontrast, tastatur, login, trafik og adfærd.
## I morgen
- Kost trin 1 "Uden svinekød" (UX-udvikleren), derefter favoritter med stjerne og flere vegetarretter (Ejerens top 3).
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Forslag til grundloven fra Ejeren (kun du kan gennemføre): (1) tilbudsrutinen bør selv køre byg + kontrol før commit og fjerne retter over 450 kr; (2) kontrollanten bør kunne rette en rapports tabel selv, når kun den blokerer; (3) nyt: kontrollanten bør give hele rød-hold-listen på én gang, da kost har fejlet seks gange ét fund ad gangen.
