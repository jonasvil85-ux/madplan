# Dagsrapport 2026-12-20
**Siden i dag:** sund. Vagtpost og Browser-QA er GRØNNE, og `kontrol.py` på main er BESTÅET (0 fejl, 13 advarsler).
## Ændret på siden (slået sammen)
- Intet slået sammen i dag. Kun tilbudsrutinens data (5dabd13, 05:11): nye Rema- og Lidl-aviser (uge 52). Main blev ikke rød af dem.
## Afvist eller rullet tilbage
- ai/2026-12-20-andelaar (ac13846): afvist, indholdsfejl, forsøg 1 af 3. `ty: and` står stadig på de tømte ingredienser, så indkøbslisten kan vise and-tilbud som andelår (spar-38, minkoebmand-67, bilka-31, meny-49). Før/efter-tabel mangler også.
- ai/2026-12-20-seo-titler (a0830dd): afvist, procedural (tæller ikke): kun før/efter-tabellen mangler i rapporten. Indholdet er godkendt.
- ai/2026-12-16-byg-graenser (e001cb1): stadig afvist, forsøg 2 af 3 (uændret).
- Ingen tilbagerulning.
## Data
- Retter i alt 652 (i går 637): Netto 50, Meny 74, Bilka 74, Rema 68, Kvickly 79, Lidl 88, 365discount 75, Spar 75, Min Købmand 69.
- Retter uden billede: 0 (i går 27).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 277785f): BESTÅET (0 fejl, 13 adv.). Udgivet side: nået, matcher main (Vagtpost 06:58 UTC, begge domæner, 652 retter; siden da kun ai/-filer). Browser-QA GRØN (2026-12-20): ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30 små tryk-flader på mobil.
- Advarsler af betydning: få vegetarretter (3–11 pr. butik, mål 12); Meny-ret over 450 kr (mix-149, 509 kr) holdt ude af "Vælg selv"; monotoni (Lidl 2+0 +45,30 kr); 779 ubrugte billeder.
- Ikke tjekket: browsertest af sidefoden (Playwright mangler her), skærmbilleder og udseende, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverste åbne punkt: [DATA][A] andelår må ikke vises som and-tilbud (forsøg 2 af 3). Derefter [BACKEND][H] ugeforslaget må ikke blive en kartoffeluge (Ejerens nye krav; ca. 2 af 3 retter i de store butikker har kartofler) og byg-grænserne (forsøg 3). seo-titler mangler kun før/efter-tabellen.
## Til prøve hos Jonas
- Intet nyt udgivet.
## Til Jonas
- Intet.
