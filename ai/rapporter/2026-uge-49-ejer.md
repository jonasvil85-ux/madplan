# Ejerens ugentlige gennemgang, søndag 2026-12-06 (uge 49)

## Efterkontrol af det udgivne
- Intet er slået sammen af kontrollanten siden sidste rapport (seneste: søgetesten 11d670e, godkendt 2026-12-04). Siden da kun tilbudsdata (Rema og Lidl, uge 50, 3429759), Vagtpost og Browser-QA. Intet at godkende eller underkende.
- HELBRED GRØN (2026-12-06 05:17 UTC, begge domæner, 553 retter, sw.js v6). BROWSER-QA GRØN (0 JS-fejl, intet vandret scroll, flow ok ved 390 og 1280 px; 30/31 små tryk-flader, kendt). Skærmbilleder ikke set af mig.
- **main er rød femte dag i træk:** egen kørsel af `kontrol.py` = FEJLET (1 fejl, 17 advarsler): Min Købmand viser "Helstegt and med æbler og svesker" til 565 kr i "Vælg selv". Den udgivne side er upåvirket. Rettelsen ligger på ai/2026-12-04-pris-loft (4c6f1d9), men afvist tre gange udelukkende fordi rapportens før/efter-tabel er uændret.
- Kostvalg (forsøg 4) er parkeret hos mig: privatliv bestået, men ordlisten mangler pepperoni, gyros, scampi, serrano. Skrevet som forsøg 5 med en test, der kører alle ingrediensnavne mod listerne.

## Gennemgang af 10 retter (tilfældigt valg, 1–2 pr. butik)
Netto-19 Andebryst med hoisin og spidskål, Meny-70 Karbonader med løgsovs, Bilka-50 Ovnbagt fish and chips, Rema-8 Kyllingebryst med appelsin og rodfrugter, Kvickly-7 Gulerodssuppe, Lidl-49 Æbleflæsk, 365-48 Kylling satay, Spar-26 Sticky ribs, Min Købmand-25 Kylling shawarma-wraps, Lidl-24 Asiatisk svinekød med ris og squash.
- Alle er aftensmad, ingen desserter eller mærkelige kombinationer, priser 35–218 kr for 4. Stærkest: Netto andebryst/hoisin, Rema kyllingebryst (100 % tilbud), Bilka fish and chips (farve, børnevenlig).
- Svage: **Lidl-24** koster kun 34,95 kr og har ingen mængder og trin som "Kog ris. Steg kød." – for tynd til en opskrift til 4 (mistænkelig pris: mængden af kød bør tjekkes). **Kvickly-7** er en suppe med brød uden protein (mættende til 4? tvivlsomt). **Meny-70** og **Lidl-49** er brune; **Spar-26** tager 110 min på hverdag (ærligt, men tidskrævende).
- Ikke tjekket: ingrediensernes kobling til tilbudsvarer, billederne.

## Hvad gik godt / galt (fakta)
- **Godt:** søgningen udgivet og testen gjort robust; "Nye tilbud siden sidst" udgivet; siden er hurtig og fejlfri i browseren; 553 retter i 9 butikker, ingen over 450 kr i den udgivne data.
- **Galt:** ingen produktforbedring er nået på main i en uge (uge 49: 0 sammenlægninger af UX/BACKEND). Årsag: ny avisdata gør main rød (27/11, 3/12, 4/12 og nu), og pris-loft-grenen kører fast på en tabel i en rapport. Kost er afvist fire gange.
- **Udbud:** 553 retter (nede fra 687; tilbudsrutinen sorterer efter ugens aviser). Køkkener: dansk 229 (41 %), italiensk 81, asiatisk 72, amerikansk 65, middelhav 65, vegetar 41 (7 %). Vegetarretter pr. butik: bilka 1, minkoebmand 0, spar 3, netto 5, rema 5, 365 5, meny 6, lidl 8, kvickly 9 – kødfri uge kan ikke laves i nogen butik. Ingen fisk/skaldyr-køkken som kategori; næsten alt er kød.
- **Backlog:** 37 åbne punkter mod grænsen på 15; 17 af dem er sikkerhed (de fleste kræver Jonas) og 8 SEO/test. Jeg har ikke ryddet i dem i dag, fordi den store oprydning bør ske, når main er grøn; punkterne er sorteret, så de øverste er produktkrav.

## Hvad brugerne sandsynligvis mangler (antagelser, ikke målt)
Ingen feedback siden 2026-11-25 og ingen måling af adfærd. Antagelser: kostvalg (svin), favoritter, kødfri uge, delbart link, "tøm køleskabet".

## Konkurrenter
`scripts/konkurrenter/` findes ikke, og skyen har intet internet; ikke gennemgået.

## Tre mål til næste uge
1. Få main grøn: pris-loft-grenen slået sammen (kun tabellen skal rettes).
2. Kost forsøg 5 udgivet (ordlistetest for alle ingredienser).
3. Mindst én vegetar- eller favorit-forbedring på main, så brugeren mærker noget nyt; og Lidl-24-typen (for tynde retter) rettes.

## Til prøve hos Jonas
Intet nyt udgivet siden sidste prøve.

## Forslag til grundloven
1. **Tilbudsrutinen** (`scripts/RUTINE.md`) bør selv køre `byg_retter.py` + `kontrol.py` før commit og fjerne eller markere retter over 450 kr (uændret; strukturel årsag til fem røde dage på tre uger).
2. **Kontrollantens afvisningsregel:** når indholdet består alle tjek og kun en rapports tabel er forkert (afvist 3 gange i træk, ingen ændring), bør Kontrollanten selv kunne rette rapporten og slå sammen, eller kravet om tabel kun gælde klasse H-ændringer med tal der kan genereres af et script. I dag blokerer en formalitet en rettelse, som holder hele main rød.
