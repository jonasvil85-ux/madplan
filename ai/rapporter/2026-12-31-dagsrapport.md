# Dagsrapport 2026-12-31
**Siden i dag:** sund. Vagtpost GRØN (06:58 UTC, begge domæner identiske med main), Browser-QA GRØN (2026-12-31), `kontrol.py` på main er BESTÅET (0 fejl, 19 advarsler).
## Ændret på siden (slået sammen)
- Intet. Ingen sammenlægning i de seneste 24 timer; de seneste commits på main er rapporter fra holdet og GitHub-handlingerne. Seneste sammenlægning var gemt-kopi-banneret (65421aa, 30/12), som Ejeren har godkendt efter læsning af koden.
## Afvist eller rullet tilbage
- ai/2026-12-31-lidl-en-vare (aec7389, klasse H): afvist, forsøg 1 af 3. Listen viser altid den første variant, så fx 365 viser "pølser" til en ret med bacon, og Netto viser "kyllingestrimler" til kyllingelår. Kontrollanten genkørte to gange; det tæller ikke som nyt forsøg.
- ai/2026-12-30-rema-tun (25b46af): forsøg 1 af 3, uændret afvist (tun er stadig koblet til pålægssalat via typen `tun`).
- Ingen tilbagerulning. Kilde: ai/rapporter/2026-12-31-kontrol.md.
## Data
- Retter i alt 653 (retter.json, genereret 2026-12-29): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 82, 365discount 78, Spar 73, Min Købmand 46. Uændret. Retter uden udfyldt billedfelt: 0 (om filerne findes, er ikke tjekket; Browser-QA: 0 ødelagte billeder). Ingen ændring af retter.json i git-loggen de seneste 24 timer.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er fra 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 19 adv.). Udgivet side: nået, sw.js v7 og retter.json matcher main (Vagtpost 06:58). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: browsertest af sidefod og print-stil er IKKE kørt her (Playwright mangler); øvrige advarsler er de samme som i går (få vegetarretter, ubrugte billeder, dyre retter holdt ude af "Vælg selv").
- Ikke tjekket af mig: udseende i browser, skærmbilleder, rigtig telefon, Safari/Firefox, trafik.
## I morgen
- Øverste åbne krav i BACKLOG.md: [DATA][A] Lidl: én vare på listen (forsøg 2, Backend-udvikleren). Ejerens rapport nævner Rema-tun (forsøg 2) først; begge er åbne. Derefter [BACKEND][H] kartoffeluge.
## Til prøve hos Jonas
- Gemt-kopi-banner (30/12): sluk nettet på telefonen og åbn siden. "Forstår du 'Du ser en gemt kopi', og ved du, om du kan stole på priserne? Noget forvirrende?"
- Opskrift-print (28/12): "Er en printet opskrift nem at bruge i køkkenet?"
- Aftensmads-salater (29/12): "Ser tunsalaten og kartoffelsalaten med laks ud som en ordentlig aftensmad til fire?"
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
