# Dagsrapport 2026-12-18
**Siden i dag:** udgivet side er sund (Vagtpost og Browser-QA GRØNNE), men main er RØD i `kontrol.py` (2 fejl, 16 advarsler) efter morgenens nye aviser.
## Ændret på siden (slået sammen)
- Intet slået sammen af kontrollanten i dag.
- Tilbudsrutinen (4a9b80a, 05:11): nye uge 52-aviser for Meny, Bilka, Kvickly, Spar og Min Købmand. Kontrollanten har efterprøvet den og siger, at den holder (en regex-rettelse i byg_retter.py, klasse H, udgivet uden forudgående kontrol).
- Billedhandlingen (9c990e2, i går 11:54): billeder til nye retter.
## Afvist eller rullet tilbage
- ai/2026-12-18-minkoebmand-andelaar (0b3944a): afvist, indholdsfejl, forsøg 1 af 3. minkoebmand-69 viser stadig en andebryststeg til 110 kr på indkøbslisten, og -10/-13 regner 4 friske andelår til 40 kr (billigere end ugens billigste tilbud).
- ai/2026-12-16-byg-graenser (e001cb1): stadig afvist, forsøg 2 af 3 (ikke ændret).
- ai/2026-12-18-seo-opskriftslinks (95c82b6): venter på grøn main (procedural, tæller ikke).
- Ingen tilbagerulning.
## Data
- Retter i alt 639 (i går 597): Netto 50, Meny 74, Bilka 74, Rema 66, Kvickly 79, Lidl 75, 365discount 75, Spar 75, Min Købmand 71. Retter uden billede: 0 (talt i retter.json).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 983726b): FEJLET (2 fejl, 16 adv.). Fejlene: minkoebmand-10 (487 kr) og -13 (503,5 kr) over 450 kr. Udgivet side: nået, matcher main (Vagtpost 09:45 UTC, begge domæner, 639 retter). Browser-QA GRØN (2026-12-18).
- Advarsler af betydning: vegetarretter under mål 12 i alle butikker; Meny-ret over 450 kr (mix-149, 509 kr) holdt ude af "Vælg selv"; monotoni (Lidl 2+0 +45,30 kr); 706 ubrugte billeder.
- Ikke tjekket: browsertesten af sidefoden (Playwright mangler her), skærmbilleder og udseende i browser, trafik og adfærd. Browser-QA-tal (tryk-flader, scroll) er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverst: HASTER [DATA] Min Købmand-andelår over 450 kr (forsøg 2 af 3), derefter [BACKEND][H] byggeren stopper dårlige data (forsøg 3, sidste).
## Til prøve hos Jonas
- Intet nyt udgivet. Fra før venter: opskriftssidernes knap til ugens tilbud og favoritter i "Vælg selv" – intuitivt? bedre end før?
## Til Jonas
- Intet. (Ejeren gentager forslag til grundloven: tilbudsrutinen bør selv køre kontrollen før commit; syvende røde main af samme type.)
