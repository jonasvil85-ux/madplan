# SEO og vækst – uge 50 (2026-12-10)

Ingen trafiktal, søgedata eller brugerdata findes for holdet; alt er læst i repoet, `ai/BROWSER.md` og `ai/HELBRED.md`. Hypoteser er mærket **HYPOTESE**. Ikke tjekket: den udgivne side direkte, Search Console, søgeefterspørgsel, skærmbillederne (grenen `skaermbilleder` ikke hentet).

## Efterkontrol af uge 49
Intet af de seks åbne [SEO]/[UX]-krav er bygget (byg_sider.py er uændret siden 2026-12-07; ugens commits er data, tests og kostvalg). Målt igen med script over `opskrift/*/index.html`:
- 171 af 193 titler over 60 tegn (længste 99, median 69); 13 beskrivelser under 70, 1 over 160. Uændret.
- Sitemap: 196 adresser, 0 `lastmod`. Uændret.
- Forsiden: `<h1 class="maerke" aria-label="Måltidsjagten">` er stadig kun logoet. `<noscript>` findes nu.
- Browser-QA 2026-12-10: GRØN, under 1 s, 0 JS-fejl, 0 billeder uden alt, 30 små tryk-flader på mobil. Vagtpost: GRØN (main 31404dc, begge domæner).
- Det gode: alle 193 sider har canonical, `og:`-tags, Recipe-JSON-LD med `nutrition`, `totalTime`, `recipeYield`, og BreadcrumbList. Billeder har alt/bredde/højde, hero har `fetchpriority`.

## Nye fund med bevis
- **Butikstallet er stadig uens på selve forsiden:** meta-beskrivelsen nævner 10 butiksnavne og `og:description` siger "10 supermarkeder", mens teksten i `index.html` siger "9 butikker" (regler.md: 9). Ejeren har ikke afgjort det i tre uger; kravet (a) i forsidekravet er blokeret af det.
- **Der findes ingen sider for temaer mellem forsiden og enkelt-opskrifter.** `opskrifter/index.html` er én flad liste med 193 links. Data har allerede felter til rigtige samlinger: `kategori` (kylling 46, svin 41, okse 34, vegetar 32, fisk 27), `koekken` (dansk 65, amerikansk 30, middelhav 27, asiatisk 26, italiensk 24) og `tid_minutter`. **HYPOTESE:** søgninger som "vegetar aftensmad" eller "kylling aftensmad til familien" matches bedre af en samlingsside end af en enkelt opskrift; efterspørgslen er ikke målt.
- Mønsteret fra uge 49 gælder stadig: flaskehalsen er, at SEO-kravene ikke bliver taget, og at to afhænger af Ejerens valg. Intet nyt krav om titler osv. – de ligger allerede.

## Vækst og fastholdelse (hypoteser, uændrede)
- **HYPOTESE:** "Nye tilbud siden sidst" via `localStorage` giver en grund til at komme igen.
- **HYPOTESE:** tydeligere overgang fra opskriftsside til ugens tilbud giver flere klik (krav ligger i backloggen).
- Gemte planer og delbart link afhænger af login (grundlov).

## Analyse
Uændret: anonyme hændelser uden parametre, men uafklaret om Vercel-abonnementet og privatlivspolitikken (grundlov) tillader det. Uden det kan intet vækstkrav vurderes.

## Tre forslag
1. **Ejer: afgør butikstallet (9/10) – nu også i meta og `og:description`** – låser forsidekravet.
2. **[SEO] Opskriftssider: titler ≤ 60 og beskrivelser 70–160** – bygges først (lille, A, målbart, 3 uger gammelt).
3. **[SEO] Samlingssider efter kategori** (nyt, højst 5 sider, kun med ≥ 25 opskrifter og egen tekst) – efter punkt 2, så titelmønstret er rent.
