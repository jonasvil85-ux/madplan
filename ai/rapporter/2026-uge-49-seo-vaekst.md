# SEO og vækst – uge 49 (2026-12-03)

Ingen trafiktal, søgedata eller brugerdata findes for holdet; alt er læst i repoet, `ai/BROWSER.md` og `ai/HELBRED.md`. Hypoteser er mærket **HYPOTESE**. Ikke tjekket: den udgivne side direkte, Search Console, søgeefterspørgsel, skærmbillederne (grenen `skaermbilleder` ikke hentet).

## Efterkontrol af uge 48
Intet af ugens fem åbne [SEO]/[UX]-krav er bygget; målt igen med script over `opskrift/*/index.html` og `index.html`:
- 171 af 193 titler er over 60 tegn (længste 99, median 69); 13 beskrivelser under 70 tegn, 1 over 160. Uændret.
- Forsiden: `<h1 class="maerke" aria-label="Måltidsjagten">` er stadig kun logoet; "10" butikker står stadig i meta/JSON-LD, mens regler og kode taler om 9. Uændret, ingen afgørelse fra Ejeren.
- Måling: stadig kun sidevisninger via Vercel Insights.
- Browser-QA 2026-12-03: GRØN, under 1 s, 0 JS-fejl, 30 små tryk-flader på mobil (uændret). Vagtpost: GRØN (main 01a03d8).

## Nye fund med bevis
- Det ældste [SEO]-krav (forside → /opskrifter/) er reelt opfyldt: footeren på forsiden linker til "Alle opskrifter", oversigten linker til alle 193 opskrifter, robots.txt peger på sitemap. Kravet i backloggen kan lukkes af Ejeren efter kontrol af brødkrumme på sidene (ikke gentjekket her).
- `sitemap.xml` har 196 adresser men ingen `lastmod` (0 forekomster). **HYPOTESE:** en ærlig `lastmod` hjælper Google med at prioritere gen-crawl; effekten er ikke målt. Nyt lille krav tilføjet.
- Mønsteret: SEO-kravene har ligget urørt i 2 uger, fordi to af dem afhænger af Ejerens valg (butikstal, måling/privatliv). Det er flaskehalsen, ikke manglende idéer.

## Vækst og fastholdelse (hypoteser, uændrede)
- **HYPOTESE:** "Nye tilbud siden sidst" via `localStorage` giver en grund til at komme igen.
- **HYPOTESE:** tydeligere overgang fra opskriftsside til ugens tilbud giver flere klik videre.
- Gemte planer og delbart link er fortsat de dyreste huller og afhænger af login (grundlov).

## Analyse
Uændret: anonyme hændelser uden parametre, men uafklaret om Vercel-abonnementet og privatlivspolitikken (grundlov) tillader det. Uden det kan intet vækstkrav vurderes.

## Tre forslag
1. **[SEO] Opskriftssider: titler ≤ 60 og beskrivelser 70–160** – bygges først (lille, A, målbart).
2. **Ejer: afgør butikstallet (9/10) og afklar hændelsesmåling** – to beslutninger låser tre krav.
3. **[SEO] Sitemap med ærlig `lastmod`** (nyt, lille, A) – eller [UX] "Nye tilbud siden sidst" som næste vækstkrav.
