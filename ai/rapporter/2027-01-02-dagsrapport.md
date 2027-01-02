# Dagsrapport 2027-01-02
**Siden i dag:** sund. Vagtpost GRØN (07:34 UTC, begge domæner identiske med main), Browser-QA GRØN (2027-01-02), `kontrol.py` på main er BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Sitemap med ærlig lastmod og dateModified (ef3c02c, 07:17 UTC, klasse H, ai/2027-01-01-sitemap-lastmod): slået sammen af Kontrollanten efter skærpet validering (regression bestået, før/efter-tal for 9 butikker, rød-hold, revert-prøve). Hjælper søgemaskiner med at se, hvornår siderne reelt er ændret. Ingen synlig ændring for brugeren.
- Uge 1-tilbudsaviser for Netto og Lidl (a375afc, 05:11 UTC, Tilbudsrutinen); kontrol bestået efter.
## Afvist eller rullet tilbage
- ai/2027-01-02-lidl-en-vare (fe074c9, klasse H): afvist, forsøg 3 af 3, PARKERET hos Ejeren. "og"-linjer nævner flere varer, end antallet dækker, fx "2 × Yoghurt naturel, skyr og græsk yoghurt" (kvickly) og "2 × Hakket svinekød, hakket grise- og kalvekød og medister" (365). Kilde: ai/rapporter/2027-01-02-kontrol.md.
- Ingen tilbagerulning.
## Data
- Retter i alt 673 (retter.json, genereret 2027-01-02 05:11 UTC; i går 644): Netto 69, Meny 82, Bilka 84, Rema 61, Kvickly 85, Lidl 88 (i går 59), 365discount 89, Spar 70, Min Købmand 45. Retter uden udfyldt billedfelt: 0 (om filerne findes, er ikke tjekket; Browser-QA: 0 ødelagte billeder). Kontrollen advarer om 795 ubrugte billeder.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er fra 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 14 adv.). Udgivet side: nået, sw.js v7, 673 retter, retter.json matcher main (Vagtpost 07:34). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: få vegetarretter i 8 butikker (Meny 5, 365 7, Min Købmand 6, Spar 8, Kvickly 9, Bilka 10, Rema 11, Lidl 11; mål 12); monotoni: 3 af 27 felter bliver dyrere, når en billig ret kommer til (størst Lidl 2+0 +45 kr).
- Ikke tjekket af mig: udseende i browser, skærmbilleder, rigtig telefon, Safari/Firefox, trafik; browsertest af sidefod og print-stil kunne ikke køre her (Playwright mangler).
## I morgen
- Øverste åbne krav i BACKLOG.md: [DATA][A] Lidl: én vare på listen; parkeret efter 3 afviste forsøg, så Ejeren tager den. Derefter Rema-tun [H] og [BACKEND][H] kartoffeluge (ifølge Ejerens rapport).
## Til prøve hos Jonas
- Uændret: gemt-kopi-banneret (sluk nettet på telefonen og åbn siden: "Forstår du 'Du ser en gemt kopi', og ved du, om du kan stole på priserne?"), opskrift-print ("Er en printet opskrift nem at bruge i køkkenet?") og aftensmads-salaterne ("Ser tunsalaten og kartoffelsalaten med laks ud som en ordentlig aftensmad til fire?").
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
