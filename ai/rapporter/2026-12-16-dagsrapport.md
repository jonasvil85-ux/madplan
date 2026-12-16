# Dagsrapport 2026-12-16
**Siden i dag:** sund. Udgivet side og Browser-QA er GRØNNE, main er grøn. Én tekstændring er udgivet; byggeren-kravet er afvist for anden gang.
## Ændret på siden (slået sammen)
- Opskriftssider: ærlig overgang til ugens tilbud (merge 3501688, klasse H, kun tekst). Brugeren får en tydeligere forklaring nederst på opskriften, når man går videre til ugens tilbud. Godkendt af kontrollanten: kontrol, regression, budget og sammenlign bestået, før/efter-tal for alle 9 butikker identiske, revert prøvet. Målt med curl, at pasta-carbonara viser den nye tekst; ikke klikket igennem i browser.
## Afvist eller rullet tilbage
- ai/2026-12-16-byg-graenser (e001cb1, H, [BACKEND] Byggeren stopper dårlige data): afvist, forsøg 2 af 3. Ugyldigt tilbuds-id, forkert avis og butik uden for øjebliksbilledet skrives ikke som `FEJL butik=… regel=…`. Forsøg 3 er det sidste. Se ai/rapporter/2026-12-16-kontrol.md.
- Ingen tilbagerulning.
## Data
- Retter: 548. Netto 50, Meny 72, Bilka 71, Rema 43, Kvickly 69, Lidl 75, 365discount 49, Spar 65, Min Købmand 54. Retter uden billede: 0.
- Ingen nye aviser eller billeder fra rutinerne i dag (kun ai-filer og ovenstående ændring på main).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig, main f157678): BESTÅET (0 fejl, 12 advarsler). Udgivet side: nået, matcher main (Vagtpost 07:03 UTC, begge domæner, 548 retter; siden da kun ai-filer ændret). Browser-QA GRØN: 0 JS-fejl, intet vandret scroll, 30 små tryk-flader (<40 px) på mobil.
- Advarsler af betydning: kun 1-11 vegetarretter pr. butik (mål 12; Min Købmand 1, Netto og Spar 2); 662 ubrugte billeder; monotoni (lidl 2+0 bliver 45,30 kr dyrere, når en billig ret tilføjes).
- Ikke tjekket: sidefodens Chromium-test (Playwright mangler her), skærmbilleder, udseende i browser, trafik og adfærd.
## I morgen
- Øverst: [BACKEND][H] "Byggeren stopper dårlige data" – forsøg 3 (sidste) hos backend-udvikleren: alle regelbrud i `FEJL butik=… regel=…`-format med test.
## Til prøve hos Jonas
- Opskriftssiderne (udgivet i dag): åbn en opskrift og se bunden. Er det tydeligt, hvad du får ud af at trykke på knappen nederst? Giver teksten mening?
- Favoritter (udgivet 12-14, i "Vælg selv"): stjerne på retkortene og "Mine favoritter". Intuitivt? Bedre end før?
## Til Jonas
- Intet. (Ejeren gentager forslag til grundloven: tilbudsrutinen bør selv læse byggerens fejl og supplere retter; og en bestået gren, hvor kun rapportens tabel mangler, bør kunne slås sammen.)
