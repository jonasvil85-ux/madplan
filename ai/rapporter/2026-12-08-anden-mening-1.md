# Anden mening 2026-12-08 (1)

Udløst af ændringen i `ai/BACKLOG.md` (commit a1a10b1): nyt kost-krav, forsøg 7 (trin 1 "Uden svinekød") og nyt krav "Kost trin 2" ("Ingen kød eller fisk"). Ingen designfiler er ændret. Der er ét emne, fordi trin 2 bygger på samme ordliste og ikke er klar til at blive bygget før trin 1. Brugt 2 af 3 kald (1 kreativ, 1 kritisk); det tredje var ikke nødvendigt.

## Emne 1: Kost trin 1, "Uden svinekød" (Product Owner)
**Spørgsmålet:** hvordan afgør man pålideligt, om en ret indeholder svinekød, uden at ordlisten igen giver falske positive ("stegte" i et gulerodstilbud, "Änglamark" der rammes af "lam") og falske negative (pulled pork, spareribs, chorizo m.fl.)?

### Idéer (kreativ runde)
1. **Produkt-ID-katalog (PLU/SKU-opslag): afvist.** Kræver butiksfeeds, vi ikke har, og Tjek-data har ikke den slags nummer. Bryder "ingen ekstern feed".
2. **Brugerstyret tag-system (5 brugere bekræfter): afvist.** Kræver konti, moderation og trafik. Giver en kost-garanti baseret på ukontrolleret input, og det er værre end en fejl i en liste.
3. **Standardikon fra supermarkedet: afvist.** Butikkerne er ikke vores til at stille krav til.
4. **Omvendt filtrering / hvidliste: delvist valgt.** Selve hvidlisten over hele det åbne tilbudsmarked dur ikke (tilbud er åbne tekster), men vores *egne ingrediensnavne i retter.json og biblioteket* er et lukket, endeligt sæt. Der kan en test kræve, at hvert navn er klassificeret som enten "svinekød" eller "kendt svinefri". Det er den idé, jeg tager med.
5. **QR-spil: afvist.** Ikke tænkeligt for en familie, der skal have en rolig side.
- Bonus (risiko-score grøn/gul/rød): afvist. Giver brugeren et valg, som siden skal kunne stå inde for; det strider mod "ærlig og rolig" og mod Ejerens afgørelse om tvivlsvarer (pesto/bouillon er ikke tvivlsvarer).

### Modellens kritik af det opdaterede krav (kritisk runde, omskrevet)
- Helord/ordstart er ikke defineret for bindestreg, accenter og bøjninger.
- "Lukket verden" kan give en evigt rød test, hvis der er ukendte navne; foreslår en tærskel (højst 1 ukendt pr. ret).
- Punkt (3) om "kun selve ordet" er tvetydigt ("kyllingebryst").
- Foreslår besked i siden, når en ret fjernes, og at "Billigst 0 kr" kun vises, hvis mindst én butik har ≥5 retter.
- Resten var generelt (diakritik, maks. antal ingredienser, "fallback"), uden konkret indhold.

### Min vurdering
- **Tokenisering (bindestreg, bøjning): delvist enig.** "bacon-bits" og "pulled pork" skal behandles som ét udtryk, og bøjninger ("kasslere") skal med i listen som egne poster, ikke via delstreng. Jeg afviser fuld fjernelse af diakritik: "Änglamark" skal netop ikke ramme "lam", og ordgrænse-matchingen klarer det uden at ændre bogstaverne. Mangler stadig en regel for sammensætninger, der slutter på svineordet (fx "hamburgerryg"): de skal stå eksplicit i listen, fordi ordstart ikke fanger dem.
- **Tærskel for ukendte: uenig.** Testen kører på et endeligt, kendt sæt, så "rød" betyder blot, at en ny ingrediens skal klassificeres, før den kan merges. En tærskel (1 ukendt pr. ret) ville genåbne netop det hul, som har givet seks afvisninger. Til gengæld: et ukendt navn, som kommer fra *tilbudstekst* (ikke fra retternes egne ingredienser), må ikke gøre testen rød, men skal behandles som i dag (ikke svinekød, medmindre listen rammer).
- **"Kun selve ordet" (3): enig i, at det er upræcist.** Præciseres nedenfor.
- **Besked ved fjernet ret: uenig.** Siden fjerner retter stille, som den gør ved andre filtre, og viser kun en besked, når planen har under 5 retter (krav 4). En besked pr. fjernet ret gør siden urolig.
- **"Billigst" kun ved ≥5 retter: uenig.** Kravet (5) udelader allerede butikker med færre retter end de andre; en fast grænse på 5 kan gøre sammenligningen tom, når alle butikker har 3-4 retter. Reglen "udelad butikker med færre retter end maksimum, vis 'kun N retter'" er bedre.

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til forsøg 7, punkt (1)–(2):
> (1b) Matching sker på tokens: tekst sænkes til små bogstaver, splittes på mellemrum og bindestreg, og et ord rammer kun, hvis det er hele tokenet eller dets start. Udtryk med flere ord ("pulled pork", "bacon bits") står som egne poster. Sammensætninger, der *slutter* på et svineord (hamburgerryg, nakkefilet af gris osv.), står eksplicit i listen. Bogstaverne ä/ö ændres ikke.
> (2b) Lukket verden for retternes egne ingrediensnavne: testen kører alle navne i retter.json og biblioteket og fejler med navn og rettens navn, hvis et navn hverken står på "svinekød"- eller "kendt svinefri"-listen. Rød-hold: fjern ét navn fra "kendt svinefri", testen skal blive rød. Tilbudstekster er ikke omfattet af denne regel; de testes kun for, at listen ikke rammer dem fejlagtigt (Änglamark, Lammefjordskartofler, stegte gulerødder).
> (3b) KOST_OK fjerner ét matchet token (fx "kylling" i "kylling med grøntsager") og efterlader resten af teksten, som stadig skal bestå svinekødstjekket.

Trin 2 ("Ingen kød eller fisk") bør genbruge samme tokenregler og samme lukkede-verden-test; ingen ændring af det krav ud over en henvisning til (1b)–(3b).

Nyttigt: delvist. Ideen om en lukket-verden-test på retternes eget ingrediensnavne kom fra modellens hvidlisteidé og var ikke med i kravet; resten var enten uanvendeligt eller generelt.
