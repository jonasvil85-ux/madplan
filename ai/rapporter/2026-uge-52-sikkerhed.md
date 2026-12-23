# Sikkerhed – uge 52 (2026-12-23)

Sjette ugentlige gennemgang. Forrige rapport: `ai/rapporter/2026-uge-51-sikkerhed.md`.
Gennemgået: de 135 commits på `main` siden sidste gennemgang (2d752e0..3e32cac), alle fjerngrene (diff mod main på grundlovens filer, SQL, `admin.html`, `second_opinion.py`, `billeder.py`; nye grene siden 16. dec. også på `updateUser`, `gemSky`, `localStorage`, `innerHTML` og eksterne adresser i `index.html`), ændringerne i `index.html` (ny sidehoved-overskrift, `<noscript>`-link), `scripts/byg_sider.py` (`lav_titel`, `lav_beskrivelse`), `kontrol.py`, `daekning.py`, `byg_retter.py`, `udvid_retter.py`, workflows (uændrede siden 17. nov.) og repoets GitHub-indstillinger (kun læsning via API).
Kontrol: `python -I scripts/tests/kontrol.py` → `RESULTAT: BESTÅET (0 fejl, 14 advarsler)` (main 3e32cac; ingen kode ændret). Browsertesten af sidefoden blev ikke kørt her (Playwright ikke fundet af testen).

**Ikke tjekket** (ærligt):
- Den udgivne side: proxyen i skyen afviste igen forbindelsen (403). HTTP-hovederne og om `/ai/` og `/scripts/` udgives, er ikke målt.
- Supabase-projektet selv (indstillinger, om SQL-filerne er kørt, MFA, adgangskodelængde).
- GitHub Actions-tilladelser, samarbejdspartnere, webhooks, deploy-nøgler og hemmelighedsscanningens alarmer: API'et afviste adgangen (403). Dependabot-alarmer er stadig slået fra ("disabled").

## Resumé
| Alvor | Antal | Heraf nye |
|---|---|---|
| Kritisk | 0 | 0 |
| Høj | 3 | 0 |
| Middel | 7 | 0 |
| Lav | 6 | 0 |

Ugens 135 commits er data (uge 52-aviser), billeder, SEO-titler og -beskrivelser til opskriftssiderne, en ny overskrift i sidehovedet, "9 butikker" i metadata og nye tests. Ingen rører login, Supabase, workflows eller grundloven. **Ingen nye fund.**

**Ingen af de 13 `[SIKKERHED]`-krav er taget, nu for sjette uge i træk.** Ingen af de berørte filer (`.github/`, `scripts/*.sql`, `auth.js`, `feedback.js`, `admin.html`, `privatlivspolitik.html`, `scripts/second_opinion.py`, `scripts/billeder.py`) er ændret siden 17. nov. Der findes stadig ingen `vercel.json` eller `.vercelignore`. `main` er stadig ubeskyttet (`protected: false`, 0 rulesets). `supabase-js@2` hentes stadig uden fast version og `integrity` (`index.html:1024`, `admin.html:85`).

Ingen nye hemmeligheder: den eneste JWT i træet er stadig Supabase-nøglen i `auth.js` (uændret, rolle `anon`). Ingen service-nøgle, GitHub-, Anthropic-, Cloudflare-, AWS-, Slack- eller private nøgler i nye commits, og ingen e-mailadresser tilføjet. Alle 135 commits har noreply-adresser (38 Anthropic, 97 GitHub).

## Ugens ændringer, set med sikkerhedsbriller (alle i orden)
- `scripts/byg_sider.py`: de nye `lav_titel()` og `lav_beskrivelse()` giver tekst til `side()`, som stadig escaper med `esc()` i `<title>`, `description` og `og:description` (linje ca. 108–113). Ingen XSS-vej.
- `index.html`: kun statisk markup (`<h1 class="slogan">`, `role="img"` på logoet) og et internt link `/opskrifter/` i `<noscript>`. Ingen nye scripts, domæner eller inline-hændelser.
- Tests og byggescripts: ingen nye netværkskald, ingen læsning af miljøvariabler, ingen `subprocess`/`eval`. (Det er stadig kun en læsning; kontrollen i N1 (b) ville gøre det maskinelt.)
- Grenen `skaermbilleder` er Browser-QA's egen orphan-gren med billeder (`browser-qa.yml` force-pusher den med vilje). Ingen kode.

## Status på åbne fund
### Høj (uændrede)
- **N1** hemmeligheder i miljøet, mens agent-redigerbar kode kører (`billeder.yml`, `anden-mening.yml`).
- **H1** Supabase-biblioteket fra jsDelivr som `supabase-js@2` uden fast version og `integrity`. Ingen CSP.
- **H2** kontrollant-workflowet kører grenenes kode med Bash og hemmeligheder i samme job; `main` ubeskyttet.

### Middel (uændrede)
- **N2** `main` uden ruleset (`protected: false`, `rulesets: []`). Nu seks uger åben; 2 minutters arbejde for Jonas.
- **N3** kostvalget: rettet i `origin/ai/2026-12-08-kost-trin1`, men grenen er stadig ikke slået sammen (`madplan-kost` findes ikke i `index.html` på main). Grenen er 15 dage gammel. Ingen nyere gren sender kostvalg til Supabase.
- **M1** ingen `vercel.json` med sikkerhedshoveder.
- **M2** feedback-tabellen uden grænser på serveren.
- **M3** admin uden 2-trinsbekræftelse.
- **M4** privatlivspolitikken ("Sidst opdateret: 3. november 2026") nævner ikke Anthropic, GitHub, Google Fonts eller jsDelivr.
- **M5** styring via anonym feedback; intet maskinelt filter for links og telefonnumre.

### Lav (uændrede)
- **L1** escaping af datafelter; kontrollen af datafilerne er ikke bygget.
- **L2** flydende versioner i workflows; Dependabot slået fra.
- **L3** feedback-workflowet sender sin hemmelighed til adressen i `auth.js`.
- **L4** ingen `.vercelignore` (ikke målt, proxy).
- **L5** admin-e-mailen i `admin.html`, `scripts/admin.sql`, `feedback.js` og `privatlivspolitik.html` (lovpligtig dér). Ikke gengivet her.
- **L6** favoritterne (`madplan-favoritter`, `index.html:2444`) ryddes ikke af "Slet valg" og nævnes ikke i politikken.

## Hvad der er i orden (bekræftet i uge 52)
- Ingen hemmeligheder i nye commits eller grene; kun noreply-forfattere.
- Ingen gren ændrer grundlovens filer, SQL-filerne, `admin.html`, `second_opinion.py` eller `billeder.py`.
- Ingen nye tredjepartsdomæner i HTML/JS.
- Opskriftssidernes nye titler og beskrivelser escapes.

## Anden mening
Ingen nye anden-mening-rapporter om `[SIKKERHED]`-krav siden uge 51 (2026-12-17 til 2026-12-23 handler om andre krav).

## Til Ejeren (prioritering, ikke grundlov)
Seks uger uden at et sikkerhedskrav er taget, mens holdet hver dag slår data- og UX-ændringer sammen. Det er ikke farligt i sig selv denne uge (intet nyt fund), men risikoen ligger i de åbne høje fund, som ikke bliver mindre af at vente. Konkret forslag: tag **L1-kontrollen** (ca. 10 linjer i `kontrol.py`, klasse A) som én af de næste fem opgaver, og **H1** (fast Supabase-version med `integrity`) som næste H-opgave. Overvej også at få `ai/2026-12-08-kost-trin1` slået sammen eller lukket, så N3 kan lukkes.

## Til Sekretæren
Tag **N2 (ruleset på `main`)** med til Jonas igen. Det kræver ingen kode og har stået åbent i seks uger.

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
`python -I scripts/tests/kontrol.py` på main 3e32cac → `RESULTAT: BESTÅET (0 fejl, 14 advarsler)`. Ingen kode ændret.
