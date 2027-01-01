# SEO og vækst – uge 53 (2026-12-31)

Ingen trafiktal, søgedata eller brugerdata findes for holdet; alt er målt i repoet, `ai/BROWSER.md` og `ai/HELBRED.md`. Hypoteser er mærket **HYPOTESE**. Ikke tjekket: Search Console, søgeefterspørgsel, skærmbillederne, den udgivne side direkte.

## Efterkontrol af uge 52
- **Løst:** opskriftssidernes print-stil er slået sammen 2026-12-28 (merge e4906fd). Målt: 193 af 193 opskriftssider har `print`-regel.
- **Uændret åbent (ingen af tre SEO-krav taget siden uge 49–51):** sitemap med lastmod (196 adresser, 0 `lastmod`), samlingssider efter kategori, "Hurtig aftensmad", hændelsesmåling.
- **Sundt (målt i repoet):** Browser-QA og Vagtpost 2026-12-31: GRØN, under 1 s, 0 JS-fejl, 0 ødelagte billeder, begge domæner; flow gennem alle 5 trin ok. Alle 193 sider har `twitter:`, `og:type`, `recipeYield`, `image`, `<h1>`, `<h2>`, `<ol>`; forsiden har canonical, `og:*`, manifest og WebApplication-markup. `robots.txt` tillader alt undtagen `admin.html` og peger på sitemap.
- Små tryk-flader på mobil er stadig 6 (målt af Browser-QA i dag); ikke SEO, men kendt.

## Nyt fund
- Opskriftssiderne har ingen `datePublished`/`dateModified` i Recipe-markup (0 af 193). Valgfrit felt; **HYPOTESE:** ærlige datoer er et svagt friskhedssignal sammen med sitemap-lastmod. Samme datakilde som lastmod, så de bør bygges samlet.
- De tre ventende SEO-krav er alle klasse A/H-byggeopgaver i `byg_sider.py`; de blokerer ikke hinanden i indhold, men samlingssiderne bør vente på lastmod, så sitemap kun ændres én gang.

## Vækst og fastholdelse (hypoteser)
- **HYPOTESE:** "Nye tilbud siden sidst" og favoritter er de to grunde til at vende tilbage; uden måling kan ingen vurderes.
- Gemte planer og delbart link afhænger af login (grundlov).

## Analyse
Uændret: anonyme hændelser kræver, at Ejeren afklarer Vercel-abonnementet og privatlivspolitikken (grundlov; forslag ligger hos Jonas). Største blinde plet.

## Tre forslag
1. **[SEO] Sitemap med ærlig lastmod** (+ `dateModified` i Recipe, tilføjet som accept i samme krav) – næste SEO-opgave, lille.
2. **[SEO] Samlingssider efter kategori** – derefter "Hurtig aftensmad"; fem kategorier har ≥ 25 opskrifter.
3. **[SEO] Hændelsesmåling** – Ejeren afklarer Vercel Web Analytics-hændelser og privatlivspolitik, så effekten af alt ovenfor kan ses.
