# Dagsrapport 2026-12-23
**Siden i dag:** sund. Vagtpost GRØN (10:18 UTC, begge domæner, 649 retter, identisk med main), Browser-QA GRØN (2026-12-23), `kontrol.py` på main er BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Forside: synlig overskrift "Ugens madplan ud fra tilbud", og butikstallet er nu 9 alle steder (side, SEO-tekst, manifest). Kontrollant, klasse A (merge a317f25); kontrol, regression og browsertests BESTÅET. Headeren er 16 px højere på mobil (præcis på grænsen); butiksvalget er stadig synligt uden scroll (målt af Kontrollanten).
- Kvickly-42: kort og indkøbsliste viser nu samme andelår (K32): kortet 138 kr, listen 132 kr + øvrigt. Før viste kortet 81 kr. Kontrollant, klasse H (merge a16eda4); før/efter for alle 9 butikker uændret, regression BESTÅET, tilbagerulning prøvet.
- 365discount: nye tilbud (uge 51) fra tilbudsrutinen (commit 3a8c163).
## Afvist eller rullet tilbage
- Intet nyt. ai/2026-12-16-byg-graenser (e001cb1) er uændret afvist, forsøg 2 af 3. Ingen tilbagerulning.
## Data
- Retter i alt 649 (i går 652): Netto 50, Meny 74, Bilka 74, Rema 68, Kvickly 79, Lidl 88, 365discount 72 (i går 75), Spar 75, Min Købmand 69. Faldet i 365discount kommer med de nye tilbud; jeg har ikke undersøgt hvilke retter, der røg ud.
- Retter uden billede: 13, alle 365discount (365-9 til 365-22). Kontrollen advarer om, at det kræver lokal billeder.py. Billedhandlingens kørsel i dag er ikke tjekket.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main bae0a8a): BESTÅET (0 fejl, 14 adv.). Udgivet side: nået, matcher main (Vagtpost). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30 små tryk-flader på mobil, flowet ok.
- Advarsler af betydning: 13 retter uden billede (365discount); kun 3-11 vegetarretter pr. butik (mål 12); Meny-ret over 450 kr holdt ude af "Vælg selv"; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende og skærmbilleder, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverste åbne krav i backloggen: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren). Ejeren kan se på, om tilbud dyrere end normalpris-skønnet skal vælges (Kontrollantens bemærkning om Kvickly-42).
## Til prøve hos Jonas
- Forsiden har en synlig overskrift ("Ugens madplan ud fra tilbud") og siger nu 9 supermarkeder. Spørgsmål: er forsiden stadig overskuelig på telefonen? Er det tydeligt, hvor man vælger butik? Noget forvirrende?
## Til Jonas
- Intet.
