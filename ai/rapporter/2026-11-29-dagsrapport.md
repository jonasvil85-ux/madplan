# Dagsrapport 2026-11-29
**Siden i dag:** Sund med advarsler. Udgivet side grøn, kontrol bestået (0 fejl, 6 advarsler) efter en rød periode 27.–29/11.
## Ændret på siden (slået sammen)
- ai/2026-11-29-backend (klasse H, forsøg 3, merge 4670326, kontrollanten): 6 for dyre eller fejlkoblede retter fjernet (Bilka 2, Spar 4), og Bilkas retter over 450 kr i "Vælg selv" er rettet, så en roastbeef ikke længere prissættes som oksemørbrad. Kontrollen fanger nu også dyre retter i "Vælg selv" (pool_pris.js). Bestået: kontrol, regression, før/efter-tal for 9 butikker (priser og indkøbslister uændrede), 5 egne fejlforsøg, tilbagerulning prøvet. Main var rød fra 27/11 pga. uge 49-aviserne, ikke pga. en sammenlægning; grøn igen i dag.
- Nye tilbudsaviser, uge 49: Rema og Lidl (automatisk, 29/11 kl. 05:13 UTC).
## Afvist eller rullet tilbage
- ai/2026-11-29-ux ("Nye tilbud siden sidst", klasse A, forsøg 3 af 3): afvist og parkeret hos Ejeren. Linjen er 109 px på 390 px (grænse 90) ved flere butikker og tocifrede antal.
- Ingen tilbagerulning. Tidligere afvist/parkeret er uændret (se `ai/STATUS.md`).
## Data
- Retter: Kvickly 94, Meny 93, Lidl 89, Spar 88, Bilka 80, Minkøbmand 77, Rema 60, Netto 50, 365discount 50 (i alt 681). Uden billede: 65 (Netto 31, Rema 16, Lidl 15, 365discount 3). 427 billeder bruges ikke af nogen ret.
- `retter.json` genereret 2026-11-29 06:44 UTC.
- Feedback fra brugerne: ingen ny feedback i dag (seneste: 25/11, 1 besked om porrer, vurderet uklar). Ingen HASTER.
## Sundhed
- Kontrol: RESULTAT: BESTÅET (0 fejl, 6 advarsler) på main a0d97f4 (kørt af mig). Udgivet side: nået, matcher main (Vagtpost 07:37 UTC, begge domæner, 681 retter). Browser-QA GRØN (0 JS-fejl, intet vandret scroll, flow ok).
- Advarsler af betydning: 65 retter uden billede; 18 ingredienser uden `ty` hos Rema og Lidl er ikke længere på advarselslisten i min kørsel, så det er ikke bekræftet i dag; sidefodens Chromium-test blev ikke kørt i min session (Playwright mangler).
- Ikke tjekket: udseende i browser (skærmbilleder ikke åbnet af mig), kontrast, tastatur, iOS Safari.
## I morgen
- Øverste åbne krav i backlog: [TEST] måling af om ugeforslaget bliver dyrere ved flere retter (forsøg 1 afvist 26/11), taget af backend-udvikleren efter Ejerens vurdering. "Nye tilbud siden sidst" ligger hos Ejeren.
## Til prøve hos Jonas
- Intet nyt udgivet til brugerprøve i dag. (Søgefeltet i "Vælg selv" kan stadig prøves.)
## Til Jonas
- Intet.
