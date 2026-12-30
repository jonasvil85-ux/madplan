# Sikkerhed – uge 53 (2026-12-30)

Syvende ugentlige gennemgang. Forrige rapport: `ai/rapporter/2026-uge-52-sikkerhed.md`.
Gennemgået: de 139 commits på `main` siden sidste gennemgang (3e32cac..e510fda), alle fjerngrene (diff mod main på grundlovens filer, SQL, `admin.html`, `second_opinion.py`, `billeder.py`, `vercel.json`, `.vercelignore`), ændringerne i `index.html` (banneret "Du ser en gemt kopi", Byt/Spis ude-knapperne), `sw.js` (v7, beskeder til siden), `scripts/byg_sider.py` (print-stil), `byg_retter.py`, `kontrol.py` og de tre nye browsertests (`print_browser.py`, `tryk_browser.js`, `gemt_kopi_browser.js`), workflows (uændrede siden 17. nov.) og repoets GitHub-indstillinger (kun læsning via API).
Kontrol: `python -I scripts/tests/kontrol.py` → `RESULTAT: BESTÅET (0 fejl, 19 advarsler)` (main e510fda; ingen kode ændret). Browsertestene af sidefoden og print-stilen blev ikke kørt her (Playwright ikke fundet af testen).

**Ikke tjekket** (ærligt):
- Den udgivne side: HTTP-hovederne og om `/ai/` og `/scripts/` udgives, er ikke målt fra skyen.
- Supabase-projektet selv (indstillinger, om SQL-filerne er kørt, MFA, adgangskodelængde).
- GitHub Actions-tilladelser, hemmelighedsscanningens alarmer, samarbejdspartnere og deploy-nøgler: proxyen afviste adgangen (403). Dependabot-alarmer er stadig slået fra ("disabled").

## Resumé
| Alvor | Antal | Heraf nye |
|---|---|---|
| Kritisk | 0 | 0 |
| Høj | 3 | 0 |
| Middel | 7 | 0 |
| Lav | 6 | 0 |

Ugens 139 commits er data (aviser), billeder, et banner for gemt kopi uden net, større tryk-flader på mobil, print-stil til opskriftssiderne og nye tests. Ingen rører login, Supabase, workflows eller grundloven. **Ingen nye fund.**

**Ingen af de 13 `[SIKKERHED]`-krav er taget, nu for syvende uge i træk.** Ingen af de berørte filer (`.github/`, `scripts/*.sql`, `auth.js`, `feedback.js`, `admin.html`, `privatlivspolitik.html`, `scripts/second_opinion.py`, `scripts/billeder.py`) er ændret siden 17. nov. Der findes stadig ingen `vercel.json` eller `.vercelignore`. `main` er stadig ubeskyttet ("Branch not protected", 0 rulesets). `supabase-js@2` hentes stadig uden fast version og `integrity` (`index.html:1060`, `admin.html:85`).

Ingen nye hemmeligheder: den eneste JWT i træet er stadig Supabase-nøglen i `auth.js` (filen uændret, rolle `anon` som tjekket i uge 50). Ingen service-nøgle, GitHub-, Anthropic-, Cloudflare-, AWS-, Slack- eller private nøgler i nye commits, og ingen e-mailadresser tilføjet. Alle 139 commits har noreply-adresser (43 Anthropic, 96 GitHub).

## Ugens ændringer, set med sikkerhedsbriller (alle i orden)
- `index.html`, banneret "Du ser en gemt kopi" (ca. linje 3277–3306): `innerHTML` indeholder kun faste tekster og en dato, der går gennem `esc()`. "Prøv igen" henter kun `/sw.js` og `/retter.json` på eget domæne. Beskederne kommer fra egen service worker (`gemt-kopi`, `data-frisk`) og bruges kun som ja/nej; intet fra beskeden sættes ind i siden. Tilstanden ligger kun i hukommelsen.
- `index.html`, Byt/Spis ude: de nye `aria-label` indeholder rettens navn, og det går gennem `esc()` (som escaper `"` og `'`), så attributten kan ikke brydes.
- `sw.js` (v7): `sigTilSiden()` sender kun en fast type til egne klienter; cachen gemmer stadig kun eget domæne. Ingen nye adresser.
- `scripts/byg_sider.py`: kun CSS til print og to statiske `<div>`/`<p>`; indholdet escapes stadig med `esc()`.
- De nye browsertests starter en lokal server og åbner kun `127.0.0.1`/`localhost`. `tryk_browser.js` kan tage en Chromium-sti fra miljøvariablen `PW_CHROMIUM` (ikke en hemmelighed).
- Bemærkning til N1/H2 (ikke et nyt fund): `kontrol.py` starter nu tre ekstra Node/Python-scripts som underprocesser. Det er mere agent-skrevet kode, der kører i workflows, hvor hemmeligheder står i miljøet; det gør N1 og H2 lidt større, ikke anderledes.

## Status på åbne fund
### Høj (uændrede)
- **N1** hemmeligheder i miljøet, mens agent-redigerbar kode kører (`billeder.yml`, `anden-mening.yml`).
- **H1** Supabase-biblioteket fra jsDelivr som `supabase-js@2` uden fast version og `integrity`. Ingen CSP.
- **H2** kontrollant-workflowet kører grenenes kode med Bash og hemmeligheder i samme job; `main` ubeskyttet.

### Middel (uændrede)
- **N2** `main` uden ruleset. Nu syv uger åben; 2 minutters arbejde for Jonas.
- **N3** kostvalget: rettet i `origin/ai/2026-12-08-kost-trin1`, men grenen er stadig ikke slået sammen (`madplan-kost` findes ikke i `index.html` på main). Grenen er 22 dage gammel. Ingen nyere gren sender kostvalg til Supabase.
- **M1** ingen `vercel.json` med sikkerhedshoveder.
- **M2** feedback-tabellen uden grænser på serveren.
- **M3** admin uden 2-trinsbekræftelse.
- **M4** privatlivspolitikken ("Sidst opdateret: 3. november 2026") nævner ikke Anthropic, GitHub, Google Fonts eller jsDelivr.
- **M5** styring via anonym feedback; intet maskinelt filter for links og telefonnumre.

### Lav (uændrede)
- **L1** escaping af datafelter; kontrollen af datafilerne er ikke bygget.
- **L2** flydende versioner i workflows; Dependabot slået fra.
- **L3** feedback-workflowet sender sin hemmelighed til adressen i `auth.js`.
- **L4** ingen `.vercelignore` (ikke målt fra skyen).
- **L5** admin-e-mailen i `admin.html`, `scripts/admin.sql`, `feedback.js` og `privatlivspolitik.html` (lovpligtig dér). Ikke gengivet her.
- **L6** favoritterne (`madplan-favoritter`) ryddes ikke af "Slet valg" og nævnes ikke i politikken.

## Hvad der er i orden (bekræftet i uge 53)
- Ingen hemmeligheder i nye commits eller grene; kun noreply-forfattere.
- Ingen gren ændrer grundlovens filer, SQL-filerne, `admin.html`, `second_opinion.py` eller `billeder.py`.
- Ingen nye tredjepartsdomæner i HTML/JS (stadig kun jsDelivr, Google Fonts, Supabase og Vercel Insights, plus Tjeks billeder i data).
- Nye `innerHTML`- og attribut-indsættelser escapes.

## Anden mening
Ingen nye anden-mening-rapporter om `[SIKKERHED]`-krav siden uge 52 (2026-12-24 til 2026-12-30 handler om andre krav).

## Til Ejeren (prioritering, ikke grundlov)
Syv uger uden at et sikkerhedskrav er taget. Holdet har i denne uge vist, at det kan bygge og teste små, sikre ændringer hurtigt (banner, tryk-flader, print). Samme størrelse passer på **L1-kontrollen** (ca. 10 linjer i `kontrol.py`, klasse A) og kontrollen i **M5** (tilladte domæner, klasse A). Forslag: tag L1 som næste klasse A-opgave og **H1** (fast Supabase-version med `integrity`) som næste H-opgave. Luk eller slå `ai/2026-12-08-kost-trin1` sammen, så N3 kan lukkes.

## Til Sekretæren
Tag **N2 (ruleset på `main`)** med til Jonas igen. Det kræver ingen kode og har stået åbent i syv uger.

## Forslag til grundloven (kun Jonas kan gennemføre)
Uændrede fra uge 51 (punkt 1–11 i `ai/rapporter/2026-uge-51-sikkerhed.md`):
1. Ruleset på `main` (N2): forbyd force-push og sletning.
2. `billeder.yml` (N1): `CLOUDFLARE_API_TOKEN` kun på trinnet, der kører `scripts/billeder.py`.
3. `anden-mening.yml` (N1): `Write`/`Edit` begrænset til `ai/rapporter/**`; `second_opinion.py` fra en kopi; `second_opinion.py` og `billeder.py` i grundloven eller klasse H.
4. `kontrollant.yml` (H2): testjob uden hemmeligheder, fjern `actions: write`, `persist-credentials: false`.
5. `privatlivspolitik.html` (M4, N3): Anthropic, GitHub, Google Fonts, jsDelivr; ny dato.
6. `feedback-product-owner.yml` (M5, L3): afvis links og telefonnumre; fast Supabase-adresse.
7. `ai/agenter/ejer.md` og `kontrollant.md` (M5): ingen eksterne adresser/scripts fra feedback uden sikkerhedsgennemsyn.
8. Alle workflows (L2): SHA-fastlåsning, faste versioner, Dependabot for `github-actions`.
9. `auth.js` (M3): "mindst 8 tegn", når Supabase-indstillingen er hævet.
10. Supabase (M2, M3, M4): MFA for admin, beskyttelse mod lækkede adgangskoder, mindst 8 tegn.
11. `privatlivspolitik.html` (L6): én sætning om favoritter på enheden; tages sammen med punkt 5.

## Kontrol
`python -I scripts/tests/kontrol.py` på main e510fda → `RESULTAT: BESTÅET (0 fejl, 19 advarsler)`. Ingen kode ændret.
