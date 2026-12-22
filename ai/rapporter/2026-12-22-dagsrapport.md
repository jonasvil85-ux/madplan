# Dagsrapport 2026-12-22
**Siden i dag:** sund. Vagtpost GRØN (10:24 UTC, begge domæner, 652 retter, identisk med main), Browser-QA GRØN (2026-12-22), og `kontrol.py` på main er BESTÅET (0 fejl, 13 advarsler).
## Ændret på siden (slået sammen)
- Intet. De seneste 24 timer er kun ai/-filer ændret på main (rapporter, status, backlog, helbred); ingen kode eller data til brugerne.
## Afvist eller rullet tilbage
- ai/2026-12-22-kort-liste-samme-vare (58b39eb): afvist, forsøg 1 af 3. Listen vælger stadig berberiandelår K32 (105 kr) mod kortets 81 kr på kvickly-42; den nye kontrol læser kun retter.json og fanger det ikke.
- ai/2026-12-22-forside-overskrift (23c41b2): afvist procedural (alle test grønne), venter på Ejeren: butikstal (9 eller 10) og en målbar accept for "synlig uden scroll".
- ai/2026-12-16-byg-graenser (e001cb1): stadig afvist, forsøg 2 af 3 (uændret). Ingen tilbagerulning.
## Data
- Ingen nye aviser i dag (seneste: Rema og Lidl uge 52, 2026-12-20).
- Retter i alt 652 (uændret): Netto 50, Meny 74, Bilka 74, Rema 68, Kvickly 79, Lidl 88, 365discount 75, Spar 75, Min Købmand 69. Retter uden billede (felt i retter.json): 0.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 55b28d9): BESTÅET (0 fejl, 13 adv.). Udgivet side: nået, matcher main (Vagtpost 10:24 UTC). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30 små tryk-flader på mobil, flowet ok.
- Advarsler af betydning: ikke gennemgået enkeltvis i dag (se kontrolrapporten ai/rapporter/2026-12-22-kontrol.md); kendt fra i går: få vegetarretter, Meny-ret over 450 kr, monotoni (Lidl).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende og skærmbilleder, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverst: [DATA][A] Kvickly-42 kort og liste samme vare (forsøg 2, Backend-udvikleren), derefter [BACKEND][H] kartoffeluge og byggegrænser (forsøg 3). Ejeren skal afgøre forside-overskriften.
## Til prøve hos Jonas
- Intet nyt udgivet, der kan ses som bruger.
## Til Jonas
- Intet. (Ejerens gentagne forslag til grundloven ligger i ai/rapporter/2026-12-22-ejer.md: tilbudsrutinen bør selv køre `kontrol.py`, da main har været rød 7 gange af samme type.)
