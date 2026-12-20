# Anden mening 2026-12-20 (kørsel 1)

Udløst af ændringen i `ai/BACKLOG.md` (commit bef2265): to nye krav. Model: gpt-oss-120b (rådgiver). Brugt 3 af 3 kald: 1 kreativ + 1 kritisk på emne 2, 1 kritisk på emne 1. Intet personhenførbart er sendt.

## Emne 1: Andelår må ikke vises som and-tilbud (Ejer, [DATA] [A])
**Spørgsmål:** Er "kun helt ord"-reglen for kobling mellem ingrediens og tilbud robust nok for danske sammensatte ord, flertal og skrivemåder?

**Kreativ runde:** ikke kørt (kun kritisk, for at spare kald).

**Modellens kritik (omskrevet):**
- "Helt ord" er udefineret (mellemrum, bindestreg, start/slut af streng).
- Sammensatte ord og flertalsformer (andelårene, andebryster) er ikke behandlet.
- Risiko for både over-matching (kyllingebryst -> kylling) og under-matching (mistede gode tilbud).
- Forslag: `\b`, leksikon-normalisering, "fallback-match med vægtet scoring", regressionstest på alle 9 butikker.

**Min vurdering:**
- **Enig:** "helt ord" skal defineres præcist, og tilbud må ikke mistes ved flertal/bindestreg.
- **Uenig:** `\b` må ikke bruges (æøå, `ai/regler.md`); brug `(?<![a-zæøå])…(?![a-zæøå])`.
- **Uenig:** en "fallback-match med vægtet scoring" ville genindføre præcis den fejl, kravet fjerner (and -> andelår), og er et H-agtigt hop i kompleksitet. Afvist.
- **Egen pointe (ikke fra modellen):** ordret "helt ord" kan fjerne gode matches. Tilbuddet X15 hedder "Andebryststeg/Landand"; hverken "Andebryststeg" eller "Landand" er "and" som helt ord. Reglen "and" skal være helt ord ville derfor også fjerne de legitime and-matches. Reglen skal være "typen må stå som begyndelse af eller helt ord i tilbudsteksten, men ikke når tilbudsteksten eller retten tydeligt er en anden vare (andelår)".

**Foreslået ændring af kravet (konkret tekst til Accept (1)):**
> (1) Kobling sker kun, hvis tilbudsteksten indeholder ingrediensens type som helt ord (kantafgrænset med `(?<![a-zæøå])…(?![a-zæøå])`, bindestreg og "/" tæller som afgrænser) eller som første led i et sammensat ord fra en kort, eksplicit liste (fx and -> andebryst, andebryststeg, landand), og en eksplicit udelukkelsesliste (and ≠ andelår, andelårene) vinder altid. Flertal (-er, -ene) medtages. Ingen scoring eller uklar fallback; manglende match = normalpris.
> (6) Ny kontrol i `kontrol.py`: ingen ret med "andelår" som ingrediens må have X15 på listen; et positivt tilfælde (en ret med andebryst) skal stadig få X15.
> (7) Før/efter-tal skal nævne antal tilbudskoblinger pr. butik (alle 9), så tabte gode matches opdages, ikke kun de fjernede forkerte.

## Emne 2: Ugeforslaget må ikke blive en kartoffeluge (Ejer, [BACKEND] [H])
**Spørgsmål:** Hvordan sikrer ugeforslaget variation (maks. 2 kartoffelaftener, mindst fisk, kødfri, ris/pasta) uden dyrere uge og stadig deterministisk?

**Idéer (kreativ runde):**
1. Pris-optimeret kulhydrat-balancer (lineær programmering): **delvist valgt** i idéen "beskrankninger + billigste". En LP-motor er for tung; men princippet "vælg billigst under kategorikrav" er kernen i mit forslag.
2. Køb-bytte-bazar med point/rabatter: **afvist** (opfinder rabatter og point, strider mod ærlige tal og rolig side).
3. Menu-roulette fra andre familiers godkendte planer: **afvist** (kræver brugerdata/database, privatliv, ikke deterministisk).
4. Kulhydrat-detox-kort hver søndag: **afvist** (gimmick, tilfældighed bryder determinisme).
5. Fast-track filter, der kun tillader opskrifter inden for kriterierne: **valgt som grundtanke** (radikalt enklere: faste regler, ingen ny beregning), men som bytte-trin efter den nuværende udvælgelse, så ugeprisen ikke forværres.

**Modellens kritik (omskrevet):**
- "Kartoffelret" er ikke defineret (hovedkulhydrat vs. ingrediens); formuleringen "2 af 3 retter" og "højst 2 aftener" kan forveksles.
- Bytte-trinnet er uklart ved lige billige retter og flere udskiftninger.
- Hvis bytte afvises pga. prisstigning, kan planen mangle fisk/kødfri; brugeren forstår ikke hvorfor.
- Datakvalitet (fisk uden pris) og portionsmængder.
- Edge cases (kun kartoffeltilbud) skal testes.

**Min vurdering:**
- **Enig:** definér "kartoffelret" entydigt (kun retter, hvor kartoffel er hovedkulhydrat i retten, ikke tilbehør som en enkelt kartoffel i suppe), og fastlæg tie-break (billigst, derefter retnings-id stigende) for determinisme.
- **Enig:** en stille fallback er dårlig UX. Når kategorikravet ikke kan opfyldes uden prisstigning, skal ugen stadig vises, men med en kort, ærlig tekst ("I denne uge er der ingen billig fiskeret hos [butik]"), ikke tavs.
- **Uenig / afvist som generelt:** allergier, transport mellem butikker og "pris pr. portion" er allerede uden for kravet (Ikke-mål: priser, mængder, indkøbsliste). Ingen af dem tilføjes.
- **Delvist:** prisgrænsen "ingen dyrere uge" kan gøre kravet virkningsløst i butikker, hvor kartoffelretterne er billigst. Det er acceptabelt (pris vejer tungest iflg. regler.md), men rapporten skal vise, hvor ofte byttet blev afvist pr. butik, så Ejeren kan vurdere en lille tilladt meromkostning (fx højst 5 kr eller 3 %) senere. Det bør ikke bestemmes i dette krav.

**Foreslået ændring af kravet (tilføjelser):**
> Definition: en ret er "kartoffelret", hvis kartoffel (rå, kogt, bagt, mos, pommes frites) er retten hovedkulhydrat; i tvivl = kartoffelret.
> Metode: først vælges ugen som i dag; derefter et deterministisk bytte-trin, der for hver overskydende kartoffelret (rækkefølge: dyrest først) vælger den billigste ikke-kartoffelret, der opfylder en manglende kategori (fisk, kødfri, ris/pasta), tie-break på ret-id. Byttet accepteres kun, hvis ugeprisen ikke stiger.
> Accept (6): kan en kategori ikke opfyldes uden prisstigning, vises ugen uændret og med en kort, ærlig note om, hvilken kategori der mangler; før/efter-rapporten tæller afviste bytter pr. butik.
> Accept (7): test med en butik, hvor alle tilbud er kartoffelretter (edge case), og en uge med 5 vs. 7 aftener.

## Afsluttende
Modellens svar var overvejende generelle; de konkrete bidrag er ovenfor. Idé 5 (kreativ) og kritikken af uklare definitioner og tavs fallback var brugbare. Advarsel: modellens forslag om `\b` og "vægtet fallback-match" er forkerte for dette projekt.

Ikke kørt: ingen kode ændret, `kontrol.py` ikke kørt (kun rapport; ingen tekniske ændringer).

Nyttigt: delvist
