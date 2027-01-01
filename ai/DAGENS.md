# Dagsrapport 2027-01-01
**Siden i dag:** sund. Vagtpost GRØN (07:16 UTC, begge domæner identiske med main), Browser-QA GRØN (2027-01-01), `kontrol.py` på main er BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Ingen kode- eller designændringer slået sammen af Kontrollanten. Eneste ændring på siden: uge 1-tilbudsaviserne (078443a, 05:11 UTC, Tilbudsrutinen: Netto, Bilka, Rema, Kvickly, 365, Spar, Min Købmand; Lidl suppleret). Det giver friske priser og retter; kontrol.py er bestået efter den.
## Afvist eller rullet tilbage
- ai/2027-01-01-lidl-en-vare (323b13a, klasse H): afvist, forsøg 2 af 3. Én ingrediens, der passer til to tilbudsdele, giver "A og B" (fx rema-4, rema-15, meny-29); grenens egen test fejler på de rigtige data. Næste forsøg er det sidste.
- ai/2027-01-01-sitemap-lastmod (41b64fd, klasse H): afvist, kun procedural (før/efter-tal for 9 butikker mangler); indholdet er godkendt og tæller ikke som forsøg.
- ai/2026-12-30-rema-tun: forsøg 1 af 3, ikke set ændret i dag. Ingen tilbagerulning. Kilde: ai/rapporter/2027-01-01-kontrol.md.
## Data
- Retter i alt 644 (retter.json, genereret 2027-01-01 05:11 UTC; i går 653): Netto 69, Meny 82, Bilka 84, Rema 61, Kvickly 85, Lidl 59, 365discount 89, Spar 70, Min Købmand 45. Størst fald: Lidl 82 til 59. Retter uden udfyldt billedfelt: 0 (om filerne findes, er ikke tjekket; Browser-QA: 0 ødelagte billeder). Ejeren har heller ikke set, hvilke retter der røg ud.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er fra 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 14 adv.). Udgivet side: nået, sw.js v7, 644 retter, retter.json matcher main (Vagtpost 07:16). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: få vegetarretter i 8 butikker (Meny 5, Min Købmand 6, Lidl 7, 365 7); monotoni: 3 af 27 felter bliver dyrere, når en billig ret kommer til (størst Lidl 2+0 +45 kr); browsertest af sidefod og print-stil er IKKE kørt her (Playwright mangler).
- Ikke tjekket af mig: udseende i browser, skærmbilleder, rigtig telefon, Safari/Firefox, trafik.
## I morgen
- Øverste åbne krav i BACKLOG.md: [DATA][A] Lidl: én vare på listen (sidste forsøg 3, Backend-udvikleren). Ejeren har Rema-tun [H] (forsøg 2) og derefter [BACKEND][H] kartoffeluge; sitemap-lastmod venter på rettet rapport.
## Til prøve hos Jonas
- Gemt-kopi-banner (udgivet 30/12): sluk nettet på telefonen og åbn siden. "Forstår du 'Du ser en gemt kopi', og ved du, om du kan stole på priserne? Noget forvirrende?"
- Opskrift-print (28/12): "Er en printet opskrift nem at bruge i køkkenet?"
- Aftensmads-salater (29/12): "Ser tunsalaten og kartoffelsalaten med laks ud som en ordentlig aftensmad til fire?"
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
