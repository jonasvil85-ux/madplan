# Dagsrapport 2026-11-30
**Siden i dag:** Sund. Udgivet side grøn, kontrol bestået (0 fejl, 2 advarsler). Intet nyt er udgivet i dag.
## Ændret på siden (slået sammen)
- Intet slået sammen på siden i dag. Eneste udgivne ændring: Suppleret avis fra Kvickly (uge 49, 05:10 UTC, automatisk) – tilbuds-id'er flyttet, ingen nye retter. Billeder til nye retter lavet i går 14:33 UTC (automatisk).
## Afvist eller rullet tilbage
- ai/2026-11-30-kontrol-rettelser (klasse H, forsøg 1): afvist af kontrollanten, kun proceduremangel (rapporten mangler ugepris og indkøbslinjer for de 9 butikker). Alt indhold bestod; tæller ikke som forsøg.
- ai/2026-11-30-ux ("Nye tilbud siden sidst", klasse A, forsøg 1 af 3 på det nye krav): afvist, indholdsfejl. Teksten fylder 3 linjer (90 px) ved 390 px med reserveskrift, og grenens egen test fejler.
- Ingen tilbagerulning.
## Data
- Retter: Kvickly 94, Meny 93, Lidl 89, Spar 88, Bilka 80, Minkøbmand 77, Rema 60, Netto 50, 365discount 50 (i alt 681). Uden billede: 0. 427 billeder bruges ikke af nogen ret. `retter.json` genereret 2026-11-30 05:09 UTC.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 25/11, vurderet uklar). Ingen HASTER.
## Sundhed
- Kontrol (kørt af mig på main 7d31b35): RESULTAT: BESTÅET (0 fejl, 2 advarsler). Udgivet side: nået, matcher main ja (HELBRED GRØN 07:00 UTC, begge domæner). BROWSER GRØN 2026-11-30 (0 JS-fejl, intet vandret scroll; 30 tryk-flader under 40 px på mobil, fx "Byt … ret"-knapperne).
- Advarsler: 427 ubrugte billeder; sidefodens Chromium-test IKKE kørt her (Playwright mangler i skyen). Kontrollantens kørsler med Chromium i dag: grøn på main.
- Ikke tjekket af mig: udseende i browser, siden live, Safari/Android.
## I morgen
- Øverste krav i backloggen: "Nye tilbud siden sidst" (forsøg 4, Frontend-udvikleren; rettes efter kontrollantens forslag om skrifttyper/plads). Backend-udvikleren: ret rapporten for kontrol-rettelser (tabel med 9 butikker).
## Til prøve hos Jonas
- Søgefeltet i "Vælg selv": skriv fx "kartoffel" og "kartofler". Er det intuitivt? Finder du det, du leder efter? Er noget forvirrende?
## Til Jonas
- Forslag til grundloven fra Ejeren (gentaget flere gange): Tilbudsrutinen skal køre `byg_retter.py` og `kontrol.py` før commit og fjerne retter over 450 kr, så main ikke bliver rød efter nye aviser. Sikkerhedskravene H2/N1/N2 (workflows/GitHub-indstillinger) kan kun Jonas gennemføre.
