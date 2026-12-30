# Dagsrapport 2026-12-30
**Siden i dag:** sund. Vagtpost GRØN (07:13 UTC, begge domæner identiske med main), Browser-QA GRØN (2026-12-30), `kontrol.py` på main er BESTÅET (0 fejl, 19 advarsler).
## Ændret på siden (slået sammen)
- Banner "Du ser en gemt kopi" (forsøg 2): når der ikke er net, fortæller siden nu, at priserne kan være gamle. Timer-fejlen fra i går (banner ved onlinebrug) er rettet. Kontrollanten slog sammen (65421aa, klasse H): alle 4 acceptkriterier, regression py/js, før/efter for 9 butikker, 8 rød-hold-forsøg og revert-prøve bestået. Service worker er nu v7.
- Kilde: ai/rapporter/2026-12-30-kontrol.md.
## Afvist eller rullet tilbage
- ai/2026-12-30-rema-tun (25b46af, tun/baguette i Rema): afvist, forsøg 1 af 3. Tun er stadig koblet til pålægssalat (R135) via typen `tun` i opskrifter.json, så listen er uændret fra main. Baguette-delen er i orden. Ingen tilbagerulning.
## Data
- Retter i alt 653 (retter.json): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 82, 365discount 78, Spar 73, Min Købmand 46. Samme antal som i går. Retter uden udfyldt billedfelt: 0 (om filerne findes, er ikke tjekket; Browser-QA: 0 ødelagte billeder). Ingen nye aviser fra tilbudsrutinen i git-loggen de seneste 24 timer.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er fra november); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 19 adv.). Udgivet side: nået, sw.js v7 og retter.json matcher main (Vagtpost 07:13). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: kun 2–7 vegetarretter pr. butik (mål 12); 809 ubrugte billeder; fem retter over 450 kr holdt ude af "Vælg selv"; Kyllingesalat med hytteost og avocado mangler noget mættende; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: browsertest af sidefod og print-stil (Playwright mangler her), udseende, rigtig telefon, Safari/Firefox, trafik. Skærmbilleder ikke åbnet af mig.
## I morgen
- Øverste åbne krav: [DATA][H] Rema-35 tun/baguette (forsøg 2, Backend-udvikleren); derefter [BACKEND][H] kartoffeluge.
## Til prøve hos Jonas
- Gemt-kopi-banner (nyt i dag): sluk net/flytilstand på telefonen og åbn siden, som hvis du står i en butik uden dækning. "Forstår du linjen 'Du ser en gemt kopi', og ved du, om du kan stole på priserne?" Intuitivt? Noget forvirrende?
- Opskrift-print (fra 28/12): "Er en printet/PDF-opskrift nem at bruge i køkkenet?"
- Aftensmads-salater (fra 29/12): "Ser tunsalaten og kartoffelsalaten med laks ud som en ordentlig aftensmad til fire?"
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
