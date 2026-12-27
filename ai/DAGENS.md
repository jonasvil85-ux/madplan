# Dagsrapport 2026-12-27
**Siden i dag:** sund. Vagtpost GRØN (07:19 UTC, begge domæner identiske med main fbb29f2), Browser-QA GRØN (2026-12-27), `kontrol.py` på main er BESTÅET (0 fejl, 17 advarsler).
## Ændret på siden (slået sammen)
- Kvickly: bacon kobles ikke længere til tournedos (K50, 299 kr) – 16 ingredienser rettet; Carbonara koster nu 42 kr i stedet for 329 kr. En ny biord-regel i byggeren stopper fejlen, hvis den kommer tilbage. Klasse H, kontrollanten slog sammen (merge 8c4d4cb, gren ai/2026-12-27-bacon-biord) efter før/efter for 9 butikker, regression py/js og 5 rød-hold-forsøg. Kun Kvickly 2+0 ændrer sig (308,5 → 328,5 kr), fordi ugeforslaget nu vælger en anden uge (kendt monotoni-svaghed, ingen prisregel ændret).
- Tilbudsrutinen: nye aviser for Lidl og 365discount (uge 53) og ét udelukkelsesord (3c40b05).
- Kilde: ai/rapporter/2026-12-27-kontrol.md.
## Afvist eller rullet tilbage
- ai/2026-12-27-opskrift-print (7aabd46, H): afvist som procedural fejl – alle test bestået, men rapporten mangler før/efter-tabellen for 9 butikker. Tæller ikke som forsøg; ingen nye commits siden. Intet rullet tilbage.
## Data
- Retter i alt 653 (ifølge retter.json i dag; 656 i gårsdagens rapport – jeg har ikke fundet årsagen, sandsynligvis fjernede retter i dagens datakørsel/bacon-rettelse, ikke undersøgt): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 82, 365discount 78, Spar 73, Min Købmand 46.
- Retter uden udfyldt billedfelt: 0 (at filerne findes er ikke tjekket af mig; Browser-QA: 0 ødelagte billeder).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 17 adv.). Udgivet side: nået (Vagtpost 07:19; matcher main fbb29f2, siden er kun ai/-filer ændret). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: kun 2–9 vegetarretter pr. butik for Kvickly, Lidl, 365, Spar og Min Købmand (mål 12; Min Købmand 2); 809 ubrugte billeder; fire retter over 450 kr holdt ude af "Vælg selv" hos Meny/Bilka/Rema; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende, skærmbilleder, rigtig telefon, trafik. Vagtpost- og browsertal er læst fra filerne.
## I morgen
- Øverste åbne krav: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren), derefter [DATA][A] frokostlignende retter. Opskrift-print venter på en rettet rapport.
## Til prøve hos Jonas
- Intet (opskrift-print ville være til prøve, men er endnu ikke slået sammen).
## Til Jonas
- Intet nyt. Gentaget fra i går: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
