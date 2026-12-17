# Dagsrapport 2026-12-17
**Siden i dag:** sund. Udgivet side og Browser-QA er GRØNNE; main var rød om morgenen (365discount), men er grøn igen.
## Ændret på siden (slået sammen)
- 365discount: tre retter (julemedister, landand, hel kylling) pegede på tilbud, der ikke kom med i butikkens tilbudsliste, og gjorde kontrollen rød efter morgenens nye aviser (merge ef2e379, klasse A, kun data). Det sikrer, at indkøbslisten ikke viser en vare på tilbud uden at tilbuddet findes. Godkendt af kontrollanten: kontrol BESTÅET, regression, budget og sammenlign bestået, før/efter for alle 9 butikker identisk, revert prøvet.
- Tilbudsrutinen (70f478e, 05:14): nye uge 51-aviser for Rema og 365discount, Lidl suppleret. Retter i alt 597 (i går 548).
## Afvist eller rullet tilbage
- Intet nyt i dag. ai/2026-12-16-byg-graenser (e001cb1, H, [BACKEND] byggeren stopper dårlige data) står uændret som afvist, forsøg 2 af 3; forsøg 3 er det sidste. ai/2026-12-17-ux (6b6219c) er lukket som dublet. Ingen tilbagerulning.
## Data
- Retter: 597. Netto 50, Meny 72, Bilka 71, Rema 66, Kvickly 69, Lidl 75, 365discount 75, Spar 65, Min Købmand 54.
- Retter uden billede: 34 (Rema 28, 365discount 6) – kontrollen skriver, at de kræver lokal billeder.py. Billedhandlingen har ikke lavet dem endnu (ikke undersøgt hvorfor).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig, main 109e8e4): BESTÅET (0 fejl, 15 advarsler). Udgivet side: nået, matcher main (Vagtpost 07:01 UTC, begge domæner, 597 retter; siden da kun ai-filer ændret). Browser-QA GRØN: 0 JS-fejl, intet vandret scroll, 30 små tryk-flader (<40 px) på mobil.
- Advarsler af betydning: 34 retter uden billede; få vegetarretter (Min Købmand 1, Netto og Spar 2, Rema 6; mål 12); Rema-ret "Gulerodscurry med kikærter og rødløg" har mærkelig pris (11 kr); monotoni (lidl 2+0 bliver 45,30 kr dyrere, når en billig ret tilføjes).
- Ikke tjekket: sidefodens Chromium-test (Playwright mangler her), skærmbilleder, udseende i browser, trafik og adfærd.
## I morgen
- Øverst: [BACKEND][H] "Byggeren stopper dårlige data" – forsøg 3 (sidste) hos backend-udvikleren. Derefter [DATA] Spar-andelår fejlkoblet til and-tilbud.
## Til prøve hos Jonas
- Opskriftssiderne (udgivet 12-16): åbn en opskrift og se bunden. Er det tydeligt, hvad du får ud af at trykke på knappen nederst? Giver teksten mening?
- Favoritter (udgivet 12-14, i "Vælg selv"): stjerne på retkortene og "Mine favoritter". Intuitivt? Bedre end før?
## Til Jonas
- Intet. (Ejeren gentager forslag til grundloven: tilbudsrutinen bør selv køre byggerens kontrol og supplere retter; og en bestået gren, hvor kun rapportens tabel mangler, bør kunne slås sammen.)
