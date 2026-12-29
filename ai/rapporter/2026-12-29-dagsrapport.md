# Dagsrapport 2026-12-29
**Siden i dag:** sund. Vagtpost GRØN (07:20 UTC, begge domæner identiske med main), Browser-QA GRØN (2026-12-29), `kontrol.py` på main er BESTÅET (0 fejl, 19 advarsler).
## Ændret på siden (slået sammen)
- Tunsalat (Rema, Min Købmand) har fået lune kartofler, og kartoffelsalat med røget laks (6 butikker) har fået baguette, så de er til aftensmad og ikke frokost. Kontrollanten slog sammen (merge 85c92bb, klasse H): alle 4 acceptkriterier, før/efter for 9 butikker, regression py/js, 4 rød-hold-forsøg og revert-prøve bestået. Kun 8 retter bliver dyrere (+6 kr baguette, +9 kr kartofler); ugeforslag og indkøbslister er uændrede. Ny advarsel i kontrollen om salatretter uden noget mættende.
- Kilde: ai/rapporter/2026-12-29-kontrol.md.
## Afvist eller rullet tilbage
- ai/2026-12-29-gemt-kopi-banner (fb0a5f3, banner "Du ser en gemt kopi"): afvist, forsøg 1 af 3. Timeren i `netFoerst` (sw.js) ryddes aldrig, så banneret dukker op ca. 6 s efter hver indlæsning, også online. Udvikleren skal rette og teste med mindst 7 s ventetid. Ingen tilbagerulning.
## Data
- Retter i alt 653 (retter.json): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 82, 365discount 78, Spar 73, Min Købmand 46. Samme antal som i går.
- Retter uden udfyldt billedfelt: 0 (om filerne findes, er ikke tjekket; Browser-QA: 0 ødelagte billeder). Billederne til de to ændrede retter viser stadig versionen uden kartofler/baguette. Ingen nye aviser fra tilbudsrutinen i git-loggen de seneste 24 timer.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er fra november); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 19 adv.). Udgivet side: nået (Vagtpost 07:20 på main 7678671; sammenlægningen 85c92bb lå før, så siden matcher). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: kun 2–7 vegetarretter pr. butik (mål 12; Min Købmand 2); 809 ubrugte billeder; fem retter over 450 kr holdt ude af "Vælg selv"; Kyllingesalat med hytteost og avocado mangler noget mættende; monotoni: 3 af 27 felter bliver dyrere (størst Lidl +45,30 kr).
- Ikke tjekket: browsertest af sidefod og print-stil (Playwright mangler her), udseende, rigtig telefon, Safari/Firefox, trafik.
## I morgen
- Øverste åbne krav: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren); gemt-kopi-banneret venter på forsøg 2.
## Til prøve hos Jonas
- Opskrift-print (fra 28/12): "Hvis du printer en opskrift eller gemmer den som PDF, er den så nem at læse og bruge i køkkenet?" Åbn en opskrift og vælg print/gem som PDF. Intuitivt? Noget forvirrende?
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
