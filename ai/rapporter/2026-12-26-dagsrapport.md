# Dagsrapport 2026-12-26
**Siden i dag:** sund. Vagtpost GRØN (10:12 UTC, begge domæner, 656 retter, identisk med main), Browser-QA GRØN (2026-12-26), `kontrol.py` på main (b88a92f) er BESTÅET (0 fejl, 17 advarsler).
## Ændret på siden (slået sammen)
- Spis ude: det skjulte navn begynder nu med den synlige tekst ("Spis ude Lørdag: …"), så skærmlæser og stemmestyring passer; knapperne under madplanen stakkes under 380 px, så "Brug forslaget →" og "Vælg selv" ikke klippes. Klasse A, kontrollanten slog sammen (8f3ebbf + 3c6df40) efter kontrol, regression py/js og alle browsertest. Forsøg 2 (forsøg 1 blev afvist i går).
- Ens fejlformat i byggeren: alle byggefejl skrives som `FEJL butik=… regel=…`. Ingen ændring for brugerne. Klasse H, kontrollanten slog sammen (4ca2ffc + 3995b93); før/efter for 9 butikker er identisk, rød-hold 4 forsøg OK.
- Kilde: ai/rapporter/2026-12-26-kontrol.md.
## Afvist eller rullet tilbage
- Intet afvist eller rullet tilbage i dag. Gårsdagens to afviste grene (ai/2026-12-25-…) er afløst af ovenstående.
## Data
- Ingen nye data fra tilbudsrutinen de seneste 24 timer (jeg fandt ingen datacommit). Retter i alt 656 (uændret): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 84, 365discount 79, Spar 73, Min Købmand 46.
- Retter uden udfyldt billedfelt: 0 (at billedfilerne findes er ikke tjekket af mig; Browser-QA fandt 0 ødelagte billeder).
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 17 adv.). Udgivet side: nået, matcher main (Vagtpost 10:12). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: kun 2–10 vegetarretter pr. butik (mål 12; Min Købmand 2); 802 ubrugte billeder; Meny-/Bilka-/Rema-retter over 450 kr holdt ude af "Vælg selv"; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens browsertest (Playwright mangler her), udseende, skærmbilleder, rigtig telefon, skærmlæser, trafik. Vagtpost- og browsertal er læst fra filerne.
## I morgen
- Øverste åbne krav i backloggen: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren). Søndag er den ugentlige gennemgang hos Ejeren.
## Til prøve hos Jonas
- Spis ude-knappen og "Vælg selv" på en lille telefon: er knapperne under madplanen nemme at ramme og læse? Er noget klippet eller forvirrende? (Findes under madplanen på forsiden; kontrollanten har målt ved 300–420 px, ikke på rigtig telefon.)
## Til Jonas
- Forslag til grundloven (kun du kan gennemføre): `scripts/RUTINE.md` linje ca. 112 nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; ordlyden bør opdateres. Gentaget: tilbudsrutinen bør selv køre kontrol.py og rette retter, før den committer ugens aviser.
