# SEO og vækst – uge 51 (2026-12-17)

Ingen trafiktal, søgedata eller brugerdata findes for holdet; alt er målt i repoet, `ai/BROWSER.md` og `ai/HELBRED.md`. Hypoteser er mærket **HYPOTESE**. Ikke tjekket: Search Console, søgeefterspørgsel, skærmbillederne (grenen `skaermbilleder` ikke hentet), den udgivne side direkte.

## Efterkontrol af uge 50
Ingen af de syv åbne [SEO]-krav er bygget. Målt igen med script over `opskrift/*/index.html`, `sitemap.xml` og `index.html`:
- 171 af 193 titler er over 60 tegn (længste 99); 13 beskrivelser under 70, 1 over 160. Uændret fire uger i træk.
- Sitemap: 196 adresser, 0 `lastmod`. Uændret.
- Forsiden: `<h1 class="maerke" aria-label="Måltidsjagten">` er stadig kun logoet; kun ét link til `/opskrifter` i `index.html`.
- Butikstal: `og:description` og meta-beskrivelse siger "10 supermarkeder", teksten i `index.html` siger "9 butikker". Ikke afgjort.
- Det gode: robots.txt har Sitemap-linjen, canonical findes på forsiden og alle opskriftssider, Browser-QA 2026-12-17 GRØN (under 1 s, 0 JS-fejl, 0 billeder uden alt, 30 små tryk-flader på mobil), Vagtpost GRØN (main ee6ac99, begge domæner).
- Nyt siden sidst: opskriftssidernes overgang til ugens tilbud (kravet fra uge 48) er slået sammen 2026-12-16, og favoritter (stjerne i Vælg selv, gemt lokalt) er udgivet. Effekten er ikke målt.

## Nyt fund
- Feltet `tid_minutter` findes på alle 193 opskrifter: 62 er højst 30 minutter, 147 højst 45. **HYPOTESE:** en samling "Hurtig aftensmad" matcher en almindelig familiesøgning bedre end enkeltsider; efterspørgsel ikke målt. Nyt krav i backloggen (afhænger af kategorikravet).

## Vækst og fastholdelse (hypoteser)
- **HYPOTESE:** favoritter giver en grund til at vende tilbage; uden måling kan det ikke ses, om nogen bruger dem.
- **HYPOTESE:** "Nye tilbud siden sidst" (krav ligger i backloggen) er den billigste måde at give en grund til at komme igen næste uge.
- Gemte planer og delbart link afhænger af login (grundlov).

## Analyse
Uændret: anonyme hændelser uden parametre kræver, at Ejeren afklarer Vercel-abonnementet og privatlivspolitikken (grundlov). Uden det kan intet vækstkrav vurderes. Favoritterne øger behovet: de er den første funktion, hvor måling ville vise fastholdelse.

## Tre forslag
1. **Ejer: afgør butikstallet (9/10)** – fire uger gammelt, låser forsidekravet (h1, ens tal, noscript).
2. **[SEO] Titler ≤ 60 og beskrivelser 70–160** – lille, klasse A, målbart; bygges først og låser samlingssiderne.
3. **[SEO] Samlingssider** (kategori, derefter "Hurtig aftensmad") – kun med ≥ 25 opskrifter og egen tekst.
