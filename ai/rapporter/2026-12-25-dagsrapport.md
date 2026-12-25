# Dagsrapport 2026-12-25
**Siden i dag:** sund. Vagtpost GRØN (07:05 UTC, begge domæner, 656 retter, identisk med main), Browser-QA GRØN (2026-12-25), `kontrol.py` på main er BESTÅET (0 fejl, 17 advarsler).
## Ændret på siden (slået sammen)
- Intet slået sammen de seneste 24 timer. Kun tilbudsrutinens data (nye aviser Bilka, Kvickly, 365discount, uge 52/53; 0f73eef) og ai/-filer er ændret.
## Afvist eller rullet tilbage
- ai/2026-12-25-spis-ude-navn (2485827, klasse A): afvist, forsøg 1 af 3. "Brug forslaget →" klippes ved 360–378 px, hvilket ikke sker på main.
- ai/2026-12-25-ens-fejlformat (4c5c405, klasse H): afvist (procedural, tæller ikke som forsøg). Koden er i orden, men rapporten mangler ugepris og antal linjer før/efter for de 9 butikker.
- Ingen tilbagerulning. Kilde: ai/rapporter/2026-12-25-kontrol.md.
## Data
- Retter i alt 656 (i går 638): Netto 73, Meny 82, Bilka 84 (74), Rema 55, Kvickly 80 (79), Lidl 84, 365discount 79 (72), Spar 73, Min Købmand 46. Ændringerne følger de nye aviser; jeg har ikke undersøgt hvilke retter, der kom og røg.
- Retter uden udfyldt billedfelt: 0. At billedfilerne findes er ikke tjekket af mig.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 05da0a3): BESTÅET (0 fejl, 17 adv.). Udgivet side: nået, matcher main (Vagtpost kl. 07:05 mod 601b9fc; senere commits er kun ai/-filer). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 6 små tryk-flader på mobil, flowet ok.
- Advarsler af betydning: kun 2–10 vegetarretter pr. butik (mål 12; Min Købmand har 2); 802 ubrugte billeder; Meny-, Bilka- og Rema-retter over 450 kr holdt ude af "Vælg selv"; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende og skærmbilleder, trafik. Browser- og helbredstal er læst fra filerne, ikke målt af mig.
## I morgen
- Øverste åbne krav: [UX][A] "Spis ude" tilgængeligt navn og "Vælg selv" ved 320 px (forsøg 2 af 3, Frontend-udvikleren). Derefter [TEST] ens fejlformat (Backend-udvikleren) og [BACKEND][H] kartoffeluge-kravet.
## Til prøve hos Jonas
- Intet nyt udgivet siden i går. (Gentagelse fra i går, hvis ikke prøvet: på mobil er "Byt [dag]s ret", "Spis ude" og butiksvalget blevet større. Er de lette at ramme med tommelfingeren?)
## Til Jonas
- Intet haster. Ejeren gentager forslag til grundloven: tilbudsrutinen bør selv køre kontrol.py og rette retter, før den committer ugens aviser. Kun Jonas kan gennemføre det.
