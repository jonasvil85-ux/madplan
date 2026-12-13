# Anden mening 2026-12-13 (kørsel 1)

Nyt siden sidst (`git diff HEAD~1 HEAD`): ét nyt krav i `ai/BACKLOG.md` (DATA, HASTER: Rema har kun 39 retter efter uge 51-avisen, næsten ingen fisk/vegetar). Ejerrapporterne er ikke designfiler eller krav og er ikke med. Ingen designfiler ændret, intet `[SIKKERHED]`-krav nyt. Emner: 1. Kald brugt: 2 af 3 (kreativ + kritisk).

## Emne 1: Rema under 40 retter og ensidigt udvalg (Product Owner)
**Spørgsmål i én linje:** Hvordan sikrer vi, at en butiks retudvalg (fisk, kødfri, køkkener) forbliver varieret, når ugens tilbud skifter?

### Idéer (kreativ runde)
1. **Automatisk balancerings-engine** (tæl pr. butik/kategori efter bygning, supplér fra eget bibliotek): **VALGT**, i den form at rutinen kun supplerer med forhåndsgodkendte retter, hvis tilbud faktisk findes i ugens avis. Matcher Ejerens egen opfølgning.
2. **Krydret køkken-roulette / abonnement med rabatkode:** afvist. Opfinder rabatter, støjer på en rolig side og er ikke aftensmadsplanlægning.
3. **Fisk-Fangst-Live (video fra butik):** afvist. Kræver samarbejde med butikkerne, vi ikke har, og er ikke realistisk.
4. **Omvendt swap (vælg 42 retter først, byt varer ud efter tilbud):** afvist. Giver retter med substituerede varer og dermed risiko for forkerte tilbudskoblinger og priser (samme fejlklasse som Spar-andelår).
5. **Simpel balance-kontrol med farvekode (radikalt enklere):** **delvist valgt**: uden admin-panel, men som en advarsel i `kontrol.py` pr. butik (færre end 3 fiskeretter eller 4 kødfri retter). Der findes intet admin-panel.

### Modellens kritik (omskrevet)
- Uklart om 42 er mål eller loft; uklart hvordan advarslen vises.
- Mangler fallback, hvis biblioteket ikke kan levere kategorierne; mangler logning af hvilke tilbuds-id'er der er brugt.
- Risiko: forkert ingrediens-til-tilbud-kobling giver priser, der ikke findes i avisen.
- Forslag: gør kategorikravene til hårde krav; schema og automatisk validering af tilbuds-id; fallback fra nærliggende butikker eller flag "kan ikke opfylde minimum"; synlig logning; lager-/udsolgt-status.

### Min vurdering
- **Uklart 42 (mål eller loft):** enig i, at det er en smule uklart. Kravet siger "mindst 42" i Accept; 40 er kontrolgrænsen, 42 er margin. Ingen ændring af indhold, kun præcisering.
- **Hård grænse for fisk/kødfri:** uenig. En ny hård fejl i `kontrol.py` vil gøre main rød oftere (vi har haft det 12-03, 12-04, 12-11, 12-12 og nu 12-13). Advarsel først, og lav grænsen til en fejl senere, når rutinen selv supplerer.
- **Fallback hos andre butikker:** uenig. Andre butikkers tilbud og priser må ikke vises som en butiks egne; det bryder "ærlige tal". Rigtigt er derimod "flag, at minimum ikke kan nås", ikke at opfinde.
- **Fallback = flag:** enig. Rutinen skal skrive i sin rapport, hvis den ikke kunne nå minimum, i stedet for at committe en rød main eller tilføje en dårlig ret.
- **Validering af tilbuds-id mod avisen:** enig i princippet; Accept (4) kræver det allerede, og `kontrol.py` tjekker det (det var netop det, der fejlede for Netto N10). Intet nyt schema nødvendigt.
- **Logning:** delvist. Rapporten viser før/efter og de brugte id'er; en synlig markering af "bibliotek-baserede" retter i UI'et afvises som støj for brugeren.
- **Lagerstatus:** uenig. Tjek-data har ikke lagerstatus, og det er uden for kravet.
- **Børnevenlighed/allergener:** generelt råd uden konkret indhold; ikke med.

### Foreslået ændring af kravet (konkret tekst til Product Owner)
Tilføj til Accept i Rema-kravet:
> (6) De nye retter må kun bruge varer med et tilbuds-id fra Remas uge 51-avis; kan 42 retter ikke nås uden at opfinde kobling eller pris, så stop ved det antal, der kan nås ærligt, og skriv det i rapporten (aldrig kobling til en anden butiks tilbud).

Ændr "Opfølgning" til et selvstændigt krav (DATA, A):
> Tilbudsrutinen tæller efter bygning retter pr. butik og pr. kategori (fisk, kødfri, køkken uden svinekød) og supplerer fra biblioteket af forhåndsgodkendte retter, hvis deres tilbud findes denne uge. Kan minimum ikke nås, skrives det i rutinens rapport, og intet opfindes. `kontrol.py` får en **advarsel** (ikke fejl) ved under 3 fiskeretter eller under 4 kødfri retter pr. butik; tærsklerne skal først tjekkes mod, hvor mange butikkerne har i dag, så advarslen ikke blot støjer.

Nyttigt: delvist. Modellen gav ikke noget, vi ikke kunne selv; den bekræftede opfølgningens retning og gav fallback-som-flag og advarsel-før-fejl som skarpere formuleringer. Det meste af kritikken var generel.
