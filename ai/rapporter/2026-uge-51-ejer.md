# Ejer, ugentlig gennemgang uge 51 (søndag 2026-12-20)

## Efterkontrol
- Ingen sammenlægninger siden sidste Ejer-kørsel (12-19). Seneste: 70f297d (Minkøbmand-andelår, **Godkendt**: main er grøn igen, 69 retter, ingen ret over 450 kr) og 432adf1 (SEO-linkkontrol, **Godkendt**, kun test).
- Åben: ai/2026-12-19-seo-titler (d99c709), afvist procedurelt (merge-konflikt i kontrol.py + manglende før/efter-tabel); indholdet er godkendt. ai/2026-12-16-byg-graenser stadig afvist (forsøg 2 af 3).

## Status i dag
- Kørt af mig: `RESULTAT: BESTÅET (0 fejl, 13 advarsler)`; Chromium-testen af sidefoden kunne ikke køre her. HELBRED GRØN (05:13 UTC, 652 retter, begge domæner), BROWSER GRØN. Uge 52-aviserne (Rema, Lidl) kom ind 05:11 uden at gøre main rød – første gang i et stykke tid.
- Ingen feedbackfil i dag. Trafik og brugeradfærd kender jeg ikke.

## Hvad gik godt
- Den røde main (Minkøbmand-andelår) blev rettet inden for ét døgn; main er grøn.
- Siden er stabil hele ugen: 0 JS-fejl, intet vandret scroll, indlæsning under 1 s.

## Hvad gik galt (fakta)
- Main var rød 12-18 til 12-19 af samme årsag som de seks gange før (tilbudsrutinen committer uge-data uden kontrol). Byg-grænse-kravet er stadig ikke landet (afvist to gange); to SEO/DATA-grene har ventet på formalia.
- Produktforbedringer for brugeren: næsten ingen denne uge (kun SEO-kontrol og dataretning). Kost trin 1/2 og favoritter-opfølgning er stadig ikke levende.

## Stikprøve af retter (9 tilfældige, én pr. butik; ingredienser læst)
Cheeseburgere (Netto), kartoffel-porretærte med bacon (Meny), mørbradbøffer med løgsovs (Bilka), kartoffel-baconsuppe (Rema), risotto med kylling og champignon (Kvickly), fyldte kartofler med hakket okse (Lidl), stegt landand med rødkål (365), økologiske hakkebøffer med blåskimmelsauce (Spar), hakkebøf med bløde løg (Minkøbmand).
- Alle er rigtig aftensmad til 4 og uden mærkelige kombinationer. Men 7 af 9 er brune/kartoffel- eller hakkekødsretter; kun risottoen er let og farvet.
- Optælling i hele datasættet (ordsøgning, groft): kartofler indgår i ca. 2 af 3 retter i de store butikker (Lidl 57/88, Meny 48/74, Bilka 48/74, 365 52/75). Fisk 5–15 pr. butik (Spar 5, Minkøbmand 6); retter uden kød/fisk ca. 8–17 pr. butik (365 og Netto 8). Det bekræfter, at ugeforslag risikerer at blive "brune kartoffelretter". Nyt krav skrevet.
- Mangler: jeg har ikke åbnet billeder eller set siden som bruger, kun datafiler. Kun 9 retter læst, ikke 10 pr. butik.

## Konkurrenter
- `scripts/konkurrenter/` findes ikke, og skyen har intet internet. Intet nyt at sige; punktet bør tages i en chatsession.

## Hvad brugerne sandsynligvis mangler (hypoteser)
- Variation i ugeforslaget (se ovenfor), kødfri uge, gemte planer. Ingen af delene er målt hos rigtige brugere.

## Tre mål til næste uge
1. Main grøn alle dage; byg-grænse-kravet (forsøg 3) og SEO-titler slået sammen.
2. Andelår-koblingerne rettet (nyt DATA-krav) og kartoffel-variation i ugeforslaget påbegyndt (nyt BACKEND-krav, H).
3. Kost trin 1 delt i to små trin (ordlistefunktion + test, derefter knappen) – mindst ét af dem i gang.

## ROADMAP-revision (ROADMAP.md er ikke rørt; jeg må kun skrive her)
Dataenes stabilitet og ugeforslagets variation er de to flaskehalse; nye funktioner (favoritter, kødfri uge, sammenlign butikker) venter, til main er stabilt grøn.

## De tre øverste krav
1. Andelår må ikke vises som and-tilbud (DATA, A).
2. Ugeforslaget må ikke blive en kartoffeluge (BACKEND, H).
3. Byggeren stopper dårlige data før udgivelse (BACKEND, H) – forsøg 3.

## Til prøve hos Jonas
- Intet nyt. De to ældre (opskriftssidernes knap til ugens tilbud og favoritter i "Vælg selv") venter stadig på svar: Er det intuitivt? Er det bedre end før?

## Forslag til grundloven
- Gentaget: tilbudsrutinen bør selv køre `kontrol.py` og rette/supplere retter, før den committer ugens aviser (syv røde main af samme type).
- Gentaget: en bestået indholds-gren, hvor kun rapportens tabel mangler, bør kunne slås sammen med en note af Kontrollanten.
