# Dagsrapport 2026-12-12
**Siden i dag:** Sund. Udgivet side GRØN (Vagtpost 07:00 UTC, begge domæner, 530 retter), browser GRØN, kontrol BESTÅET med 13 advarsler. main blev rød kl. 05:12 og er grøn igen siden 06:46.
## Ændret på siden (slået sammen)
- Netto: "Røget laks med lun kartoffelsalat og æg" pegede på et tilbud (N10), der ikke fandtes i uge 51-avisen, så indkøbslisten kunne vise en vare uden tilbud. Koblingen er fjernet (merge 869d731, `ai/2026-12-12-netto-laks`). Godkendt af kontrollanten; kontrol og regression bestået. Netto har stadig 50 retter.
- Nye tilbudsaviser fra tilbudsrutinen: Netto uge 51 (f819a17).
## Afvist eller rullet tilbage
- `ai/2026-12-12-netto-doed-kobling`: afvist som dublet af netto-laks (samme rettelse allerede på main). Grenen kan lukkes. Ingen tilbagerulning.
## Data
- Retter pr. butik: Netto 50, MENY 72, Bilka 71, Rema 50, Kvickly 69, Lidl 50, 365discount 49, Spar 65, Min Købmand 54. Retter uden billede: 29 (alle Netto). 613 ubrugte billeder.
- Vegetarretter er under målet på 12 i alle butikker (Min Købmand kun 1, Netto og Spar 2).
- Feedback fra brugerne: ingen nye beskeder siden 2026-11-25 (ifølge Ejerens rapport og `ai/FEEDBACK.md`); ingen HASTER-punkter.
## Sundhed
- Kontrol: `RESULTAT: BESTÅET (0 fejl, 13 advarsler)`. Udgivet side: nået, matcher main (tjek 07:00 UTC; siden da er kun ai/-filer ændret). Advarsler af betydning: monotoni (3 af 27 felter bliver dyrere, størst Lidl +45,30 kr). Browser-QA: ingen vandret scroll, 0 JavaScript-fejl, 0 ødelagte billeder, 30–31 små tryk-flader (under 40 px).
- IKKE tjekket: sidefodens Chromium-test (Playwright mangler i skyen), udseende (skærmbilleder ikke åbnet), farvekontrast, tastaturbrug, login.
## I morgen
- Spar-andelår kobles forkert til and-tilbud (DATA, A) – backend-udvikleren. Derefter Kost trin 1 "Uden svinekød" (forsøg 8, parkeret, Ejeren har den) og Favoritter.
## Til prøve hos Jonas
- Intet.
## Til Jonas
- Ejeren foreslår igen (4. gang) en grundlovsændring: tilbudsrutinen bør selv køre byg + `kontrol.py` før commit, så døde tilbudskoblinger ikke gør main rød. Kun Jonas kan beslutte det.
