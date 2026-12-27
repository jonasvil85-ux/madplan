# Ejer, ugentlig gennemgang uge 52 (søndag 2026-12-27)

## Efterkontrol
- **Sammenlagt siden sidst (kontrollantens kørsel 1, 2026-12-26):**
  - ai/2026-12-26-spis-ude-navn (3c6df40 + 8f3ebbf), [UX][A]: **Godkendt.** Jeg har set i `index.html`, at knappen hedder "Spis ude <dag>: <ret>" i aria-label og viser "Spis ude" i teksten, og at stakningen under 380 px er på plads. Kontrollen er BESTÅET, Browser-QA er GRØN (0 JS-fejl, ingen vandret scroll, flow ok). Kontrollanten målte 300–420 px og rød-holdt den nye test. Ikke set af mig i browser og ikke prøvet på en rigtig telefon eller skærmlæser.
  - ai/2026-12-26-ens-fejlformat (4ca2ffc + 3995b93), [TEST]: **Godkendt.** 19 fejltyper i `byg_retter.py` er nu `FEJL butik=… regel=…`; før/efter for 9 butikker er identisk (ingen ændring for brugerne). Kravet er opfyldt.
- Siden da: kun tilbudsrutinen (uge 53-aviser for Lidl og 365, 05:11 i dag), Vagtpost og Browser-QA. Ingen afviste eller tilbagerullede ændringer.

## Status i dag
- `python -I scripts/tests/kontrol.py`: `RESULTAT: BESTÅET (0 fejl, 17 advarsler)`; sidefodens Chromium-test ikke kørt her.
- HELBRED GRØN (05:55 UTC, 653 retter på begge domæner, identisk med main). BROWSER GRØN (27/12: 0 JS-fejl, intet vandret scroll, 0 ødelagte billeder, 6 små tryk-flader på mobil mod 30 for tre uger siden, flowet ok). Skærmbilleder ikke åbnet.
- Feedback: ingen nye beskeder (seneste 2026-11-25). Trafik og brugeradfærd kender jeg ikke.

## Hvad gik godt
- Main har været grøn hele ugen efter dataretningerne i uge 51; byggerens grænser og ens fejlformat er landet, så tilbudsrutinen kan rette fejl maskinelt.
- To små UX-krav (mobil tryk-flader, Spis ude-navn) er udgivet og målt: små tryk-flader på mobil er faldet til 6.
- Kontrollen finder selv fejl i data (se nedenfor), og afvisninger i ugen var rene proceduregrunde, ikke kvalitetsfejl.

## Hvad gik galt (fakta)
- **Pris-fejl i data (nyt, højeste prioritet):** i Kvickly er tilbud K50 "PremiuM tournedos med bacon" (299 kr, 598 kr/kg) koblet som `bacon` på 16 retter (bl.a. begge carbonaraer). En ret med 200–250 g bacon får da en tournedos-pris på listen. Jeg har tjekket alle 9 butikker: de øvrige bacon-koblinger går til almindelige bacon-pakker (19–59 kr); kun K50 er forkert. Nyt H-krav øverst i backloggen. "Oksemedaljon med bacon" som ingrediens kobles i flere butikker til bacon-tilbud (netto, meny, 365); det er en mindre fejl (en anden vare) og står som ikke-mål til opfølgning.
- Ugens produktforbedringer for brugeren er stadig få: to små UX-rettelser. De store krav (kartoffelvariation, kost trin 1 og 2, vegetarretter) har ikke flyttet sig. Kost trin 1 er afvist otte gange på ordlister og er i praksis blevet en mur; jeg foreslår, at udvikleren efter kartoffelkravet tager kost trin 1 som det eneste UX/H-punkt og kun fastholder de to kostvalg, ikke ordlisten som delstreng.
- Backloggen har 28 åbne punkter mod grænsen 15. 13 er sikkerhedspunkter, hvoraf flere kun kan gennemføres af Jonas (workflows, politik, GitHub-indstillinger), og som ikke blokerer udviklerne. Jeg har ikke ryddet dem i dag; de ligger nederst. Oprydning står som mål 3 næste uge.

## Stikprøve af retter (9 butikker, ét tilfældigt valg pr. butik, ingredienser læst; i øvrigt tal for hele datasættet)
Koreansk hakket oksekød med ris og spejlæg (Netto), kyllingebryst med flødekartofler og grønne bønner (Meny), økologiske oksefiletbøffer med flødeporrer (Bilka), mørbrad med baconsvøb og kartofler (Rema), kokossuppe med rejer og nudler (Kvickly), fyldte kartofler med hakket oksekød og ost (Lidl), laks med soja og honning, ris og broccoli (365discount), kartoffelsalat med røget laks og æg (Spar), tunsalat med æg og kikærter (Min Købmand).
- Alle er forståelige retter med rimelige mængder til 4, undtagen de to sidste: **kartoffelsalat med røget laks** og **tunsalat med baguette** er kolde salater og ligner frokost mere end mættende aftensmad (nyt DATA-krav).
- Gode i variation: koreansk, kokossuppe og laks/soja med ris. Svage: fire af ni er kød + kartofler/fløde.
- Kategorier pr. butik (tællet i `retter.json`): vegetar kun 2 i Rema og 2 i Min Købmand, 4–9 i de øvrige; fisk kun 2 i Min Købmand (mod 17–25 hos de fleste); pasta 1 og ris 1–2 overalt, så ugeforslaget har næsten ingen pasta- og risretter at vælge imellem. Det forstærker kartoffelkravet: byttetrinnet kan ikke give en pasta- eller risret, hvis butikken har én. Kartofler i navn eller ingrediens: 28 af 46 (Min Købmand) til 53 af 78 (365). 
- Ikke gjort: kun 9 retter læst ned til trin, ikke 10, og ingen billeder åbnet.

## Konkurrenter
- `scripts/konkurrenter/` findes ikke, og skyen har intet internet. Intet nyt; det kræver en chatsession. Jeg opfinder ingen konkurrentdata.

## Hvad brugerne sandsynligvis mangler (hypoteser, ikke målt)
- Et ugeforslag med variation (pasta, ris, fisk, kødfri), og en pålidelig pris på hver linje. Kost (svin/vegetar) til familier, der ikke kan bruge standardforslaget. Måling af, hvor brugerne falder fra, findes ikke.

## ROADMAP-revision (ROADMAP.md er ikke rørt; jeg må kun skrive her)
- Rækkefølge uge 1/2027: (1) prisfejl i Kvickly (H, data) → (2) kartoffelvariation (H) → (3) pasta- og risretter + vegetar/fisk til de svage butikker (DATA, mærket i "Flere vegetarretter") → (4) kost trin 1 (nedskaleret) → (5) print-stil på opskriftssider (UX, SEO-agentens forslag).
- ROADMAP nr. 8 (banner gemt kopi), 9 (onboarding) og 17 (tilgængelighed) venter; 5 (favoritter) er udgivet, men ikke prøvet af Jonas.
- Forslag til Jonas: ROADMAP-filen er forældet (daterer sig til 15/11); Ejeren kan ikke skrive i den. Beslut, om filen må ligge i Ejerens skrivetilladelse.

## Tre mål til næste uge
1. Kvickly-bacon rettet og en test, der fanger "kødstykke med bacon" i alle butikker.
2. Kartoffelvariation (H) bygget og godkendt, med regression og før/efter for 9 butikker.
3. Backloggen på højst 15 åbne punkter, hvor Jonas-only-sikkerhedspunkter samles i ét punkt.

## De tre øverste krav
1. [DATA][H] Kvickly: "bacon" må ikke kobles til tournedos til 299 kr.
2. [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge.
3. [DATA][A] To retter, der ligner frokost, tjekkes mod "kun rigtig aftensmad".

## Til prøve hos Jonas
- Under madplanen på forsiden: Spis ude-knappen og "Vælg selv" på en lille telefon. Er knapperne nemme at ramme og læse? Er noget klippet eller forvirrende? (To ældre spørgsmål står stadig åbne: opskriftssidernes knap til ugens tilbud og favoritterne i "Vælg selv" – er det intuitivt, og er det bedre end før?)

## Forslag til grundloven
- Gentaget: tilbudsrutinen bør selv køre `kontrol.py` og rette retter, før den committer ugens aviser.
- `scripts/RUTINE.md` linje ca. 112 nævner `FEJL:`; den er nu `FEJL butik=… regel=…`.
- Ny kontrol bør også dække "tilbud må ikke være et andet kødstykke end ingrediensen" generelt, ikke kun bacon; det er et testkrav, jeg har lagt i backloggen (ikke grundlov).
