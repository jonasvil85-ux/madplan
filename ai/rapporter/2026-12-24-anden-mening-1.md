# Anden mening 2026-12-24 (kørsel 1)

Nyt siden sidst (`git diff HEAD~1 HEAD`): ét nyt krav i `ai/BACKLOG.md` (Ejer, UX): store nok tryk-flader til "Byt [dag]s ret" og butikvalg på mobil. Ingen ændringer i `ai/design/`. Derfor ét emne og to kald (kreativ + kritisk); tredje kald ikke brugt.

## Emne 1: Mobil: "Byt ret"-knapper og butikvalg under 44 px

**Spørgsmål:** Hvordan gør vi knapperne tommelfingervenlige uden at røre resten af siden eller tallene?

### Idéer (kreativ runde)
1. **Usynlige hit-zoner (::before/padding omkring en 30 px knap)**: delvist valgt. Princippet er godt, men Browser-QA måler knappens egen boks, så zonen skal være knappens rigtige størrelse (min-height 44 px), ikke kun et usynligt lag. Ellers består accept (1) aldrig.
2. **Swipe for at bytte ret**: afvist. Skjult handling, svær at opdage, og vi ændrer kortets adfærd, hvilket er uden for kravets afgrænsning.
3. **Butik-karrusel i toppen, der opdaterer alle knapper**: afvist. Butikvalget er allerede ét valg for hele ugen; idéen bygger på en misforståelse og ville ændre flowet.
4. **Langt tryk giver modal med store knapper**: afvist. Mere interaktion, ikke mindre, og langt tryk kan ikke opdages.
5. **Rul-bold/slot-machine-animation**: afvist. Går imod en rolig, pæn side.

### Modellens kritik (omskrevet)
- Kravet nævner kun højde; bredde og mellemrum er uklare, så knapper kan blive smalle eller overlappe naboer.
- 9 butikker i én række kan give vandret scroll eller tekstklip; der mangler wrap-strategi.
- "Ingen vandret scroll" og "tal uændrede" mangler en konkret målemetode.
- Overlappende tryk-flader giver fejltryk (forkert butik eller forkert dag).
- Generelle punkter (ARIA, høj-dpi, landscape, ripple, test på tre enheder) uden konkret indhold.

### Min vurdering
- **Enig:** min-bredde og gap skal med; butiksknapperne skal kunne ombrydes (flex-wrap), så 9 butikker ikke giver vandret scroll; tekst må ikke klippes. Konkret overlap-tjek er et godt tillæg.
- **Delvist:** "tal uændrede ± px" er misforstået: "tallene" i kravet er priser og mængder (regression i kontrol.py), ikke pixel-positioner. Fokusstil og tydeligt tryk-svar (`:active`) tager jeg med, hvis det er billigt og ikke ændrer udseendet; ARIA-labels kun hvis de mangler i dag.
- **Uenig:** "test på mindst tre faktiske enheder", landscape og høj-dpi. 44 CSS-px er standarden, og holdet har kun Browser-QA; det er generelt råd uden at passe til opgaven. Ripple-animation passer ikke til en rolig side.

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Erstat "Krav:"-linjen med:

> Krav: på mobil (390 px) skal knapperne "Byt [dag]s ret" og butikvalgets knapper have selve knappens boks på mindst 44 px i højden og mindst 44 px i bredden (ikke blot et usynligt klikområde, fordi Browser-QA måler knappens egen størrelse), og mindst 8 px luft mellem nabo-tryk-flader. Butikknapperne skal kunne ombrydes til flere linjer, så alle 9 butikker er der uden vandret scroll og uden afklippet tekst.

Tilføj til **Accept:**

> (6) Ingen to af de to knapgrupper overlapper hinanden (tjek med målte bokse på 390 px), og alle 9 butikker kan ses uden vandret scroll. (7) Valgt butik er stadig tydelig markeret efter ændringen.

Ikke-mål uændret.

**Nyttigt: delvist** (wrap-strategien for 9 butikker og overlap-tjek var nye for mig; resten var kendt eller generelt).
