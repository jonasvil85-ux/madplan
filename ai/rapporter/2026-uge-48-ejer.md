# Ejerens ugentlige gennemgang, søndag 2026-11-29 (uge 48)

## Efterkontrol af det udgivne
- Intet er slået sammen på main siden sidste rapport (28/11). Seneste commits er kun tilbudsdata (rema og lidl, uge 49), Vagtpost og Browser-QA. Der er derfor intet at godkende eller underkende i dag.
- **Main er rød for tredje døgn:** `kontrol.py` FEJLET (4 fejl, 6 advarsler): bilka "Mørbrad af okse…" 478,8 kr, bilka "Wraps med roastbeef…" 505,5 kr, spar "Andelår i fad…" 498,0 kr, spar "Sprøde andelår…" 514,5 kr. De ligger også på den udgivne side (Vagtpost GRØN: 687 retter, retter.json identisk med main). Browser-QA GRØN (0 JS-fejl, intet vandret scroll, flow i 5 trin ok; 30 små tryk-flader på mobil, uændret).
- Advarsler: 65 retter mangler billede (netto 31, rema 16, lidl 15, 365 3) – kræver lokal billedkørsel; Chromium-testen af sidefoden kunne ikke køres her (ikke set i browser af mig).

## Gennemgang af 10 retter (én pr. butik plus en ekstra fra Rema)
Netto-5 Helstegt kylling med rodfrugter, Meny-45 Kylling- og græskarsuppe, Bilka-53 Kyllingeburgere med coleslaw, Rema-60 Kalvegryde med svampe, Kvickly-15 Andebryststeg med æbler og rødkål, Lidl-42 Kyllingelår med chorizo, 365-49 Koreansk oksekødsbowl, Spar-71 Mac and cheese med bacon, minkøbmand-66 Andebryst med appelsinsauce, Rema-52 Pølseret med kartofler.
- Alle er rigtig aftensmad, mættende, 25–100 min, priser 71–192 kr for 4 og tilbudsandel 29–83 %. Ingen mærkelige kombinationer, ingen desserter.
- Stærkest: 365-bowlen, Lidl-fadet og Bilka-burgerne (farve, forskellig servering). Svagest: Rema Pølseret (brunt og kedeligt, men billigt og børnevenligt) og Spar Mac and cheese (tilbudsandel kun 33 %, bacon i tern som eneste tilbud).
- Ikke tjekket: ingrediensernes kobling til tilbudsvarer for hver ret (kun kontrollens automatiske tjek), billederne.

## Hvad gik godt / galt (fakta)
- **Godt:** søgning i "Vælg selv" med ental/flertal udgivet (26/11); 20 %-reglen og byggertesten er på plads; siden er hurtig og fejlfri i browseren; 9 butikker, 687 retter.
- **Galt:** hver ny tilbudsavis kan gøre main rød (20/11 og nu 27/11–29/11), fordi tilbudsrutinen committer uden at køre kontrollen. Det "HASTER"-krav har nu fået to afvisninger på formalia/omfang (accept 5 var for snæver; bilkas biblioteksretter blev overset af både udvikler og kontrol). Tre UX- og TEST-grene (nye tilbud, monotoni, gemt kopi) står stille bag den røde main.
- **Skævhed i udbuddet:** 48 % af retterne er "dansk" (328 af 687), 34 % svin (231); kun 61 vegetarretter (9 %) på tværs af 9 butikker. Det er en ærlig svaghed for "spændende og forskellige" retter og for kødfri uge.

## Hvad brugerne sandsynligvis mangler (jeg ved det ikke, jeg antager det)
Ingen nye feedbackbeskeder siden 25/11 og ingen målinger af brugeradfærd. Antagelser: gemte madplaner/favoritter (ROADMAP 5), delbart link, "tøm køleskabet", flere vegetar- og fiskeretter pr. butik. Intet af det er målt.

## Konkurrenter
`scripts/konkurrenter/` findes ikke i repoet, og skyen har intet internet; jeg har ikke kunnet gennemgå konkurrenter denne uge.

## Tre mål til næste uge
1. Få main grøn: de fire dyre retter (og bilkas biblioteksretter) væk i ét rent forsøg; derefter kan de tre ventende grene genindsendes.
2. Udgiv "Nye tilbud siden sidst" (A) og ret måleren til ugeforslagets prisudvikling (TEST), så der er tegn på liv i UX-sporet.
3. Begynd mindst ét produktkrav fra køreplanen (gemte madplaner/favoritter eller flere vegetarretter), så mindre end en tredjedel af ugens krav er data og rettelser.

## Til prøve hos Jonas
Intet nyt udgivet siden søgningen i "Vælg selv" (se rapport 2026-11-23).

## Forslag til grundloven
Uændret og nu mere presserende: tilbudsrutinen skal køre `byg_retter.py` og `kontrol.py` før commit (`scripts/RUTINE.md`) og fjerne eller markere retter over 450 kr, i stedet for at lade main blive rød. Tre røde døgn på en uge viser, at det er den strukturelle årsag. Tillæg: `kontrol.py` bør også tjekke biblioteksretterne i "Vælg selv" mod 450 kr-grænsen (ikke grundlov, TEST-krav nedenfor).
