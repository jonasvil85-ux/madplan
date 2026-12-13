# Ejer, ugentlig gennemgang uge 50 (søndag 2026-12-13)

## Hvad gik godt
- Gode tilbud-grupperne er færdige: "Vis 1 mere" og stabil rækkefølge slået sammen efter tre forsøg (156b79e), med rød-hold, der fanger de gamle fejl.
- Monotoni-målingen er på plads og viser ærligt 3 af 27 felter, der bliver dyrere (størst Lidl 2+0 +45,30 kr).
- To HASTER-datafejl på main (Spar-andeådere over 450 kr, Netto-laks med død kobling) blev rettet inden for 1 døgn; kontrollen fangede dem begge.
- Siden er stabil: HELBRED og BROWSER grønne hele ugen, 0 JS-fejl, intet vandret scroll, indlæsning under 1 s.

## Hvad gik galt (fakta)
- **Main var rød på grund af data fire gange på tre uger** (12-03, 12-04, 12-11, 12-12) og er det igen i dag (Rema 39 retter). Årsagen er den samme hver gang: tilbudsrutinen committer uge-data uden at køre kontrollen. Det koster kontrollanten et døgn pr. gang og blokerer produktforbedringer.
- **Kost trin 1 ("Uden svinekød") har nu fejlet syv gange** (grenen er parkeret) på ordlister, der matches som delstrenge i tilbudsgrupper. Kravet har fået otte rettelsesnoter; det er for tungt til én gren. Overvej at dele det: først en ren, testet ordlistefunktion (TEST), så knappen (UX).
- Produktforbedringer for brugeren har kun givet småting denne uge ("Vis 1 mere"). Intet nyt på forsiden, ingen favoritter, ingen kost.

## Uge 51-data: Rema og retterne (stikprøve)
- Rema: 50 → 39 retter. 47 væk, heriblandt næsten alle fiskeretter (laks ×6, rødspætte ×2, torsk/fiskesuppe, tun) og en række pastaretter. 36 nye er næsten alle kød: and ×7, hakket kød ×8, frikadeller ×3, svinekød ×5. Rema har nu 2 vegetarretter og én fiskeret med rejer.
- Stikprøve på 10 retter fra 9 butikker (tilfældigt valg, ingredienser læst): alle er rigtig aftensmad til 4 og ingen mærkelige kombinationer. Men 5 af 10 er svinekød eller bacon (karbonader, flæskesteg, mørbrad, pita med svinekød, pizza med bacon), og kun to er grønne eller friske (græsk kylling med squash, pasta med tun og oliven). Det bekræfter risikoen "fire brune retter" i `regler.md`. Rema-gulerodssuppen har ingrediensen "madlavning 330 ml" (et tilbudsnavn for madlavningsfløde, mere tvivlsomt) og 14 Rema-retter og 17 Lidl-retter mangler billede, så de ser tomme ud, til billedhandlingen indhenter det.
- Ikke gennemgået i dybden: kun ca. 10 retter fra rapportens datagrundlag, ikke 10 nye retter pr. butik. Jeg har ikke set billeder eller siden som bruger.

## Konkurrenter
- Mappen `scripts/konkurrenter/` findes ikke længere i repoet, og skyen har intet internet. Jeg kan derfor ikke sige noget nyt om konkurrenter. Det står som åbent punkt til en chatsession ("konkurrentresearch på forespørgsel").

## Hvad brugerne sandsynligvis mangler (hypoteser, ikke målinger)
- Kødfri og fiskeretter: 6 af 9 butikker har højst 6 vegetarretter. Det gør "Uden svinekød" og "Ingen kød eller fisk" ubrugelige for mange familier.
- At kunne gemme en plan eller en favoritretter (retention). Ingen måling findes af, hvor mange der kommer igen.
- At ugens tilbud ikke giver en ugeplan med hovedsageligt svinekød.

## ROADMAP-revision
ROADMAP.md er ikke ændret (jeg må kun skrive i backlog og rapporter); revisionen er denne:
1. Dataens stabilitet er blevet flaskehalsen, ikke funktioner. Den eneste varige løsning er en grundlovsændring (se forslaget i dagens rapport) eller en skrøbelighedsmåling i byggeskriptet (BACKEND, H).
2. Kost trin 1 deles op (ren ordlistefunktion + test, derefter UX).
3. Flere vegetar- og fiskeretter pr. butik (Rema, Netto, Spar, Minkøbmand).
4. Favoritter med stjerne (ROADMAP 5), når kost-sporet er ryddet.
5. Opskriftssider og SEO-krav i backloggen (7 punkter) ligger stille; tag dem først, når main har været grøn en uge.

## Backlog-oprydning
34 åbne punkter mod grænsen på 15. Kandidater til lukning (ikke gjort i dag, fordi det kræver en rolig gennemlæsning af de lange punkter): de to tilbagerullede "Én regel for to butikker" og "Ét kort", det parkerede "Mobil: tryk-flader", og "Motoren i trin". Sikkerhedspunkterne er Jonas' port (grundlov) og bør samles i ét overblik.

## Tre mål til næste uge
1. Main grøn hver dag, og Rema med mindst 42 retter, hvoraf mindst 3 fisk og 3 kødfri.
2. Kost trin 1 slået sammen i to mindre trin (eller bevidst udskudt).
3. Backloggen nede på højst 20 åbne punkter, og Favoritter med stjerne i gang.
