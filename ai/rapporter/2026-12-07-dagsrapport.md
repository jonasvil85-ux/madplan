# Dagsrapport 2026-12-07
**Siden i dag:** Sund. Udgivet side GRØN (Vagtpost 07:12 UTC, begge domæner, 553 retter, retter.json identisk med main), Browser-QA GRØN; main grøn (kontrol BESTÅET). Ingen brugerfunktioner ændret.
## Ændret på siden (slået sammen)
- Intet. Ingen sammenlægninger på main de seneste 24 timer (kun ai-filer og den automatiske billedcommit ef9e3f5 fra i går, 94 billedfiler).
## Afvist eller rullet tilbage
- ai/2026-12-07-ux (kostvalg, forsøg 6, H): afvist af kontrollanten i kørsel 2 (indholdsfejl); detaljer i ai/rapporter/2026-12-07-kontrol.md. Grenen er parkeret, ikke nyt forsøg i kørsel 3.
- ai/2026-12-07-kontrol-forbedringer (A): afvist, forsøg 1 af 3. Rød-hold fandt, at fejlteksten i regression.py viser kildekodelinjen i stedet for fejlbeskeden ved synkron `throw new Error`. Selve kontrol-delen var god.
- Ingen tilbagerulning.
## Data
- 553 retter (genereret 2026-12-06 14:41 UTC); 193 biblioteksopskrifter og opskriftssider i orden. Antal pr. butik ikke optalt i dag (sidst: kvickly 84, meny 79, bilka 65, netto 64, spar 61, rema/lidl/365/minkoebmand 50).
- Billeder: 535 ubrugte. Retter uden billede er ikke optalt i dag.
- Vegetarretter under målet 12 i alle 9 butikker: netto 5, meny 6, bilka 1, rema 5, kvickly 9, lidl 8, 365 5, spar 3, minkoebmand 0.
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ai/FEEDBACK.md); intet HASTER.
## Sundhed
- Kontrol: RESULTAT: BESTÅET (0 fejl, 14 advarsler). Udgivet side: nået (sw.js v6), matcher main ja. Advarsler af betydning: for få vegetarretter, 535 ubrugte billeder, Min Købmands 565 kr-ret holdt ude af "Vælg selv". Browser-QA: 0 JS-fejl, intet vandret scroll, flow ok; 30 små tryk-flader (under 40 px).
- Ikke tjekket: udseende (skærmbilleder ikke åbnet), farvekontrast, tastatur, login. Sidefodens Chromium-test kunne ikke køres i skyen (Playwright mangler her).
## I morgen
- Øverst: Kost forsøg 6 (UX-udvikleren; `lam` må ikke ramme Änglamark). Dernæst Favoritter og flere vegetarretter.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Ejerens to grundlovsforslag venter stadig: (1) tilbudsrutinen bør selv køre byg + kontrol før commit og fjerne retter over 450 kr; (2) kontrollanten bør kunne rette en rapports tabel selv, når kun den blokerer (ai/rapporter/2026-12-07-ejer.md).
