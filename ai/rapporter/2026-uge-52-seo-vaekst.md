# SEO og vækst – uge 52 (2026-12-24)

Ingen trafiktal, søgedata eller brugerdata findes for holdet; alt er målt i repoet, `ai/BROWSER.md` og `ai/HELBRED.md`. Hypoteser er mærket **HYPOTESE**. Ikke tjekket: Search Console, søgeefterspørgsel, skærmbillederne (grenen `skaermbilleder` ikke hentet), den udgivne side direkte.

## Efterkontrol af uge 51 (målt med script over `opskrift/*/index.html`, `sitemap.xml`, `index.html`, `opskrifter.json`)
- **Løst siden sidst:** titler (0 af 193 over 60 tegn, længste 60; før 171), beskrivelser (0 under 70, 0 over 160), ingen dublerede titler. Forsiden har synlig `<h1 class="slogan">Ugens madplan ud fra tilbud</h1>`, to links til `/opskrifter`, og "10 supermarkeder"/"10 butikker" findes ikke længere i `index.html` (tallet er 9). Mobiltryk-flader (Byt, butikvalg) er slået sammen 2026-12-24; Browser-QA viser stadig 6 små på mobil (fx "Log ind", "Om priserne", "Slet valg"), målt før sammenlægningen.
- **Stadig åbent:** sitemap har 196 adresser og 0 `lastmod`; ingen samlingssider; ingen hændelsesmåling. Kravene ligger uændret i backloggen.
- **Sundt:** alle 193 opskriftssider har Recipe (inkl. `nutrition`, `recipeCategory`, `recipeCuisine`, `totalTime`) og BreadcrumbList, canonical, `og:image`; 0 billeder uden alt-attribut, hero har `fetchpriority="high"`, øvrige billeder `loading="lazy"` og mål; ingen billedfil over 100 kB (1081 filer). Browser-QA og Vagtpost 2026-12-24: GRØN, under 1 s, 0 JS-fejl, begge domæner.
- Kategoritællinger i `opskrifter.json`: kylling 46, svin 41, okse 34, vegetar 32, fisk 27, andet 9, and 4 – præcis fem kategorier når grænsen på 25, som kategorikravet forudsætter. 62 opskrifter er ≤ 30 min.

## Nyt fund
- Opskriftssiderne har ingen print-stil (`@media print` findes 0 gange i en opskriftsside; forsiden har en). **HYPOTESE:** en opskrift bruges i køkkenet, og nogle printer eller gemmer den som PDF; i dag kommer navigation, billedgitter med relaterede retter og knapper med. Ikke målt, om nogen printer.

## Vækst og fastholdelse (hypoteser)
- **HYPOTESE:** "Nye tilbud siden sidst" (krav åbent) og favoritter (udgivet) er de to grunde til at vende tilbage; uden måling kan ingen af dem vurderes.
- Gemte planer og delbart link afhænger af login (grundlov).

## Analyse
Uændret: anonyme hændelser kræver, at Ejeren afklarer Vercel-abonnementet og privatlivspolitikken (grundlov; forslag ligger hos Jonas). Dette er nu den største blinde plet: der er bygget favoritter, opskriftsovergang og forsidetekst uden mulighed for at se effekt.

## Tre forslag
1. **[SEO] Sitemap med ærlig lastmod** – lille, klasse H (byg-script), målbart; låser samlingssiderne op for ren crawl.
2. **[SEO] Samlingssider efter kategori** (derefter "Hurtig aftensmad") – kan nu bygges: fem kategorier har ≥ 25 opskrifter.
3. **[UX] Print-stil på opskriftssider** (nyt krav i backloggen) – skjuler navigation og relaterede retter, viser ingredienser og fremgangsmåde på én ren side.
