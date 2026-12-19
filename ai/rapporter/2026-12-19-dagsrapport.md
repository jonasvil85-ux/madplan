# Dagsrapport 2026-12-19
**Siden i dag:** sund. Vagtpost og Browser-QA er GRØNNE, og main er grøn i `kontrol.py` igen (BESTÅET, 0 fejl, 15 advarsler).
## Ændret på siden (slået sammen)
- Minkøbmand: to andelårsretter over 450 kr fjernet (ai/2026-12-19-minkoebmand-andelaar, merge 70f297d). Hjælper brugeren, fordi indkøbslisten ikke længere viser urealistiske priser. Godkendt af kontrollanten: kontrol BESTÅET, før/efter for alle 9 butikker identisk, revert-prøve OK. Minkøbmand har 69 retter.
- Kun test, ingen synlig ændring: kontrol af forsidelink, brødkrumme og robots/sitemap (ai/2026-12-18-seo-opskriftslinks, merge 432adf1). Godkendt af kontrollanten.
- Tilbudsrutinen (d5b832c, 05:11): nye Netto-aviser (uge 52). Kontrollanten siger, at den holder.
## Afvist eller rullet tilbage
- ai/2026-12-19-seo-titler (d99c709): afvist, procedural (tæller ikke): merge-konflikt i kontrol.py og før/efter-tabel mangler. Indholdet er godkendt.
- ai/2026-12-16-byg-graenser (e001cb1): stadig afvist, forsøg 2 af 3 (uændret).
- Ingen tilbagerulning.
## Data
- Retter i alt 637 (i går 639): Netto 50, Meny 74, Bilka 74, Rema 66, Kvickly 79, Lidl 75, 365discount 75, Spar 75, Min Købmand 69.
- Retter uden billede: 27, alle i Netto (i går 0). Billedhandlingen dækker dem formentlig ved næste kørsel; ikke undersøgt nærmere.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig på main 48ed508): BESTÅET (0 fejl, 15 adv.). Udgivet side: nået, matcher main (Vagtpost 07:25 UTC, begge domæner, 637 retter; siden da kun ai/-filer). Browser-QA GRØN (2026-12-19): ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 30 små tryk-flader på mobil.
- Advarsler af betydning: vegetarretter under mål 12 (fx Spar og Min Købmand 6); Meny-ret over 450 kr (mix-149, 509 kr) holdt ude af "Vælg selv"; monotoni (Lidl 2+0 +45,30 kr); 737 ubrugte billeder.
- Ikke tjekket: browsertest af sidefoden (Playwright mangler her), skærmbilleder og udseende, trafik. Browser-tal er læst fra BROWSER.md, ikke målt af mig.
## I morgen
- Øverste åbne punkt: [BACKEND][H] byggeren stopper dårlige data (forsøg 3 af 3). Samtidig skal ai/2026-12-19-seo-titler rebases (UX/backend-udvikler), så den kan slås sammen.
## Til prøve hos Jonas
- Intet nyt udgivet. Fra før venter: opskriftssidernes knap til ugens tilbud og favoritter i "Vælg selv" – intuitivt? bedre end før?
## Til Jonas
- Intet.
