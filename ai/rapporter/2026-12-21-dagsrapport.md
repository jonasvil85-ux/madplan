# Dagsrapport 2026-12-21
**Siden i dag:** sund. Vagtpost GRØN (07:21 UTC, begge domæner, 652 retter, identisk med main), Browser-QA GRØN (2026-12-21), og `kontrol.py` på main er BESTÅET (0 fejl, 13 advarsler).
## Ændret på siden (slået sammen)
- **SEO-titler** (05ea5ae, klasse H): opskriftssiders titler højst 60 tegn og beskrivelser 70–150 tegn, alle 193 unikke. Hjælper søgemaskiner; ingen priser eller visning ændret. Godkendt af Kontrollanten (4b417cb): `kontrol.py` og regression bestået, før/efter for alle 9 butikker identisk, tre røde forsøg fanget, tilbagerulning prøvet.
- **Andelår** (ba0a083 + 6db1bc8, klasse H): andelår kobles ikke længere til and-, andebryst- eller pekingand-tilbud, så indkøbslisten viser ærlig vare og pris (11 fejlkoblinger rettet; fx kortpris spar-38 153 → 91 kr, kvickly-42 210 → 81 kr). Godkendt af Kontrollanten (2329d2c): kontrol, regression, dækning, byggertest og sammenligning bestået, ugens priser uændrede i 7 butikker i tabellen.
## Afvist eller rullet tilbage
- ai/2026-12-16-byg-graenser (e001cb1): stadig afvist, forsøg 2 af 3 (uændret).
- ai/2026-12-20-andelaar (ac13846): afløst af forsøg 2, som er slået sammen.
- Ingen tilbagerulning.
## Data
- Ingen nye aviser i dag (seneste: Rema og Lidl uge 52, 2026-12-20, 5dabd13).
- Retter i alt 652 (uændret): Netto 50, Meny 74, Bilka 74, Rema 68, Kvickly 79, Lidl 88, 365discount 75, Spar 75, Min Købmand 69. Retter uden billede: 0.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 4fa33af): BESTÅET (0 fejl, 13 adv.). Udgivet side: nået, matcher main (Vagtpost 07:21 UTC; siden da kun ai/-filer). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30 små tryk-flader på mobil.
- Advarsler af betydning: få vegetarretter (3–11 pr. butik, mål 12); Meny-ret over 450 kr (mix-149, 509 kr) holdt ude af "Vælg selv"; monotoni (Lidl 2+0 +45,30 kr); 779 ubrugte billeder.
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende og skærmbilleder, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverste åbne punkter: [BACKEND][H] ugeforslaget må ikke blive en kartoffeluge (Ejerens krav; ca. 2 af 3 retter i de store butikker har kartofler) og [BACKEND][H] byggeren stopper dårlige data (forsøg 3 af 3). Backend-udvikleren tager dem.
## Til prøve hos Jonas
- Intet nyt udgivet, der kan ses som bruger (kun metatekst og rettede priser på listen).
## Til Jonas
- Intet. (Ejerens gentagne forslag til grundloven ligger i ai/rapporter/2026-12-21-ejer.md: tilbudsrutinen bør selv køre `kontrol.py`, og Kontrolløren bør kunne slå en gren sammen, når kun før/efter-tabellen mangler.)
