# Dagsrapport 2026-12-24
**Siden i dag:** sund. Vagtpost GRØN (07:15 UTC, begge domæner, 638 retter, identisk med main), Browser-QA GRØN (2026-12-24), `kontrol.py` på main er BESTÅET (0 fejl, 14 advarsler).
## Ændret på siden (slået sammen)
- Mobil: "Byt ret", "Spis ude", liste-ikon og butiksfelter er nu 44 px tryk-flader, så de er lettere at ramme med tommelfingeren. Kontrollant, klasse A (merge 8dbbb88); kontrol, regression og browsertests BESTÅET; målt i Chromium: ingen Byt/butiksvalg blandt små flader på mobil, desktop uændret.
- Byggeren stopper nu dårlige data (for få retter, ugyldigt id, urimelig pris) før retter.json skrives (merge fd57990, klasse H, ingen synlig ændring for brugeren). Kontrollant: før/efter for 9 butikker identisk, regression BESTÅET, tilbagerulning prøvet.
- Tilbudsrutinen: nye aviser uge 53 for Netto, Meny, Rema, Spar, Min Købmand; Lidl suppleret (d0f23e5). Billeder til nye retter lavet automatisk (2e844b4).
## Afvist eller rullet tilbage
- Intet nyt. ai/2026-12-16-byg-graenser (e001cb1) er afløst af den sammenlagte gren. Ingen tilbagerulning.
## Data
- Retter i alt 638 (i går 649): Netto 73 (i går 50), Meny 82 (74), Bilka 74, Rema 55 (68), Kvickly 79, Lidl 84 (88), 365discount 72, Spar 73 (75), Min Købmand 46 (69). Ændringerne følger de nye uge 53-aviser; jeg har ikke undersøgt hvilke retter, der kom og røg.
- Retter uden billede: 0 (alle har et billedfelt; at filerne findes er ikke tjekket af mig, men kontrollen melder ingen manglende billeder).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 207e992): BESTÅET (0 fejl, 14 adv.). Udgivet side: nået, matcher main (Vagtpost kl. 07:15 mod e5bf54e; senere commits er kun ai/-filer). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 6 små tryk-flader på mobil (før 30), flowet ok.
- Advarsler af betydning: kun 2-8 vegetarretter pr. butik (mål 12; Rema og Min Købmand har 2); 786 ubrugte billeder; Meny- og Rema-retter over 450 kr holdt ude af "Vælg selv"; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende og skærmbilleder, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverste åbne krav i backloggen: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren).
## Til prøve hos Jonas
- Mobil: knapperne "Byt [dag]s ret", "Spis ude" og butiksvalget er blevet større. Spørgsmål: kan du nu let ramme dem med tommelfingeren? Er det tydeligt, hvad "Spis ude" gør?
## Til Jonas
- Intet. (Ejeren gentager et forslag til grundloven: tilbudsrutinen bør selv køre kontrol.py og rette retter, før den committer ugens aviser. Kun Jonas kan gennemføre det, men det haster ikke; main er ikke rød i dag.)
