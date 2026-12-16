# Sikkerhed – uge 51 (2026-12-16)

Femte ugentlige gennemgang. Forrige rapport: `ai/rapporter/2026-uge-50-sikkerhed.md`.
Gennemgået: de 124 commits på `main` siden sidste gennemgang (6d52a73..aaf1e20), alle 38 fjerngrene (diff mod main på grundlovens filer, SQL, `admin.html`, `second_opinion.py`, `billeder.py`), ændringerne i `index.html` (favoritter og foldede tilbudsgrupper), de nye tests (`favoritter_browser.js`, `gruppe_browser.js`, `monotoni.js`, `monotoni.py`) og deres kald fra `kontrol.py`, ændringerne i `byg_sider.py` og de 300 opskriftssider, eksterne domæner i HTML/JS, workflows (uændrede siden 17. nov.) og repoets GitHub-indstillinger (kun læsning via API).
Kontrol: `python -I scripts/tests/kontrol.py` → `RESULTAT: BESTÅET (0 fejl, 12 advarsler)` (main aaf1e20; ingen kode ændret). Én advarsel: browsertesten af sidefoden blev ikke kørt her (Playwright ikke fundet af testen).

**Ikke tjekket** (ærligt):
- Den udgivne side: proxyen i skyen afviste igen forbindelsen (403). HTTP-hovederne og om `/ai/` og `/scripts/` udgives, er ikke målt.
- Supabase-projektet selv (indstillinger, om SQL-filerne er kørt, MFA, adgangskodelængde).
- GitHub Actions-tilladelser, samarbejdspartnere, webhooks, deploy-nøgler og hemmelighedsscanningens alarmer: API'et afviste adgangen fra skyen (403). Dependabot-alarmer er stadig slået fra ("disabled").
- Favoritfunktionen er kun læst i koden, ikke prøvet i en browser.

## Resumé
| Alvor | Antal | Heraf nye |
|---|---|---|
| Kritisk | 0 | 0 |
| Høj | 3 | 0 |
| Middel | 7 | 0 |
| Lav | 6 | 1 (L6) |

Ugens 124 commits er data (uge 51-aviser), billeder, opskriftssidernes tekst, tests og to visningsfunktioner i `index.html` (favoritter, foldede tilbudsgrupper). Ingen rører login, Supabase, workflows eller grundloven.

**Ingen af de 12 `[SIKKERHED]`-krav er taget, nu for femte uge i træk.** Ingen af de berørte filer (`.github/`, `scripts/*.sql`, `auth.js`, `feedback.js`, `admin.html`, `privatlivspolitik.html`, `scripts/second_opinion.py`, `scripts/billeder.py`) er ændret siden 17. nov. Der findes stadig ingen `vercel.json` eller `.vercelignore`. `main` er stadig ubeskyttet (`protected: false`, 0 rulesets).

Ingen nye hemmeligheder: den eneste JWT i træet er stadig Supabase-nøglen i `auth.js` (uændret, rolle `anon` som tjekket i uge 50). Ingen service-nøgle, GitHub-, Anthropic-, Cloudflare-, AWS-, Slack- eller private nøgler i nye commits. Alle 124 nye commits har noreply-adresser (41 Anthropic, 83 GitHub), og ingen ny e-mailadresse er kommet ind i koden.

---

## Lav – NY: L6 Favoritterne slettes ikke med "Slet valg" og nævnes ikke i privatlivspolitikken
**Bevis:** `index.html` linje ca. 2441–2444: favoritterne gemmes i `localStorage` under nøglen `madplan-favoritter` (rettens navn som tekst). Handleren for `data-sletvalg` (linje ca. 3189–3192) nulstiller kun `state` og kalder `sletSky()`; nøglen `madplan-favoritter` slettes ikke. `privatlivspolitik.html:29` siger, at "Dine valg på siden" kan slettes "til enhver tid … med knappen 'Slet valg'".
**Godt:** favoritterne sendes ikke til Supabase (`gemSky()` sender kun `state` og `valgteNavne`), indholdet filtreres til tekst ved indlæsning (`typeof x === 'string'`), og navnene escapes med `esc()` i `data-fav`, `aria-label` og `title`. Ingen XSS-vej fundet.
**Vurdering:** lav risiko (kun på brugerens egen enhed, ikke følsomt), men siden lover, at valg kan slettes med én knap, og det passer ikke længere helt. Favoritter skal med vilje overleve en ny uge, så de bør ikke bare ryddes af ugens "Slet valg"; de skal i stedet kunne slettes for sig, og politikken skal nævne dem.
**Forslag:** holdet: en tydelig "Ryd favoritter" (fx i tom-tilstanden eller ved chippen "Mine favoritter") med bekræftelse, og en test der viser, at nøglen er væk bagefter. Jonas (grundlov): én sætning i privatlivspolitikken om, at favoritter gemmes på enheden og kan ryddes dér.
**Til kontrollanten:** synkroniseres favoritterne senere til brugeren i Supabase, er det en ændring af, hvad der gemmes om brugeren, og politikken skal opdateres først (samme regel som N3).

## Middel – status på N3 (kostvalget og Supabase)
Uændret: rettet i grenen `origin/ai/2026-12-08-kost-trin1` (egen lokal nøgle `madplan-kost`, intet `kost` til `updateUser`), men grenen er stadig ikke slået sammen (`madplan-kost` findes ikke i `index.html` på main). Kravet lukkes, når grenen er på main.

## Høj (alle uændrede)
- **N1** hemmeligheder i miljøet, mens agent-redigerbar kode kører (`billeder.yml`, `anden-mening.yml`). **Nyt i denne uge, der gør det lidt vigtigere:** `kontrol.py` starter nu også to Chromium-test (`favoritter_browser.js`, `gruppe_browser.js`) og `monotoni.py` som underprocesser. De bruger kun `127.0.0.1` og læser ingen hemmeligheder (kun `PW_CHROMIUM`), men der er nu mere agentskrevet kode, som kører med de samme hemmeligheder i miljøet i workflows. Klasse A-kontrollen i N1 (b) ville fange, hvis en sådan test begyndte at bruge netværk eller læse nøgler.
- **H1** Supabase-biblioteket fra jsDelivr som `supabase-js@2` uden fast version og `integrity` (`index.html`, `admin.html`). Ingen CSP.
- **H2** kontrollant-workflowet kører grenenes kode med Bash og hemmeligheder i samme job; `main` ubeskyttet.

## Middel (uændrede)
- **N2** `main` uden ruleset: `GET …/branches/main` → `protected: false`; `…/rulesets` → `[]`. Stadig det billigste værn (2 minutter i GitHub).
- **M1** ingen `vercel.json` med sikkerhedshoveder.
- **M2** feedback-tabellen uden grænser på serveren.
- **M3** admin uden 2-trinsbekræftelse.
- **M4** privatlivspolitikken (stadig "Sidst opdateret: 3. november 2026") nævner ikke Anthropic, GitHub, Google Fonts eller jsDelivr. De 300 opskriftssider henter stadig Inter fra Google Fonts.
- **M5** styring via anonym feedback; intet maskinelt filter for links og telefonnumre.
- **N3** se ovenfor.

## Lav (uændrede ud over L6)
- **L1** escaping: de nye skabeloner (favoritter, foldede grupper) bruger `esc()` på navne og id'er. De gamle steder uden `esc()` står stadig; kontrollen af datafilerne er ikke bygget.
- **L2** flydende versioner i workflows; Dependabot slået fra.
- **L3** feedback-workflowet sender sin hemmelighed til adressen i `auth.js`.
- **L4** ingen `.vercelignore` (ikke målt, proxy).
- **L5** admin-e-mailen i `admin.html`, `scripts/admin.sql`, `feedback.js` og `privatlivspolitik.html` (lovpligtig dér). Ikke gengivet her.

## Observation (intet krav)
38 fjerngrene (33 i uge 50). Ingen af dem ændrer grundlovens filer, SQL-filerne, `admin.html`, `second_opinion.py` eller `billeder.py` i forhold til main.

## Hvad der er i orden (bekræftet i uge 51)
- Ingen hemmeligheder i nye commits eller grene; kun noreply-forfattere.
- Ingen gren ændrer grundlovens filer.
- Ingen nye tredjepartsdomæner i HTML/JS (eget domæne, Supabase, jsDelivr, Google Fonts, schema.org, Bilka To Go, vercel.com/supabase.com-links). Opskriftssidernes nye tekst har kun interne links.
- Ingen nye inline-hændelser; nye knapper bruger `data-*` og den fælles klik-handler.
- Favoritterne ligger kun lokalt og escapes.
- De nye tests bruger kun `127.0.0.1`.

## Til Ejeren (prioritering, ikke grundlov)
Femte uge uden at et sikkerhedskrav er taget. De tre klasse A-kontroller (L1, M5-domænekontrol, N1 (b)) er hver ca. 10–30 linjer i `kontrol.py` og kræver ikke Jonas. Jeg foreslår igen **L1-kontrollen** i top 5, og at L6 ("Ryd favoritter") tages med, næste gang favoritfunktionen røres.

## Til Sekretæren
Tag **N2 (ruleset på `main`)** med til Jonas igen; det kræver ingen kode og har stået åbent i fire uger.

## Forslag til grundloven (kun Jonas kan gennemføre)
Uændrede fra uge 50, plus punkt 11:
1. **Ruleset på `main` (N2):** forbyd force-push og sletning. Intet andet.
2. **`billeder.yml` (N1):** `CLOUDFLARE_API_TOKEN` kun på et trin, der alene kører `scripts/billeder.py`.
3. **`anden-mening.yml` (N1):** `Write`/`Edit` begrænses til `ai/rapporter/**`; `second_opinion.py` køres fra en kopi i `$RUNNER_TEMP`. **`ai/regler.md`:** `scripts/second_opinion.py` og `scripts/billeder.py` føjes til grundloven eller klasse H.
4. `kontrollant.yml` (H2): testjob uden hemmeligheder, fjern `actions: write`, `persist-credentials: false`.
5. `privatlivspolitik.html` (M4, N3): Anthropic, GitHub, Google Fonts og jsDelivr (indtil de er fjernet); synkroniseres husstand eller budget til brugeren, skal det stå under "Dine valg på siden"; ny dato.
6. `feedback-product-owner.yml` (M5, L3): afvis links og telefonnumre; fast Supabase-adresse.
7. `ai/agenter/ejer.md` og `kontrollant.md` (M5): krav fra feedback må ikke tilføje eksterne adresser/scripts uden sikkerhedsgennemsyn.
8. Alle workflows (L2): SHA-fastlåsning, faste npm-/pip-versioner, Dependabot for `github-actions`.
9. `auth.js` (M3): "mindst 8 tegn", når Supabase-indstillingen er hævet.
10. Supabase (M2, M3, M4): MFA for admin, beskyttelse mod lækkede adgangskoder, mindst 8 tegn, kør de nye SQL-filer, når de er skrevet.
11. **NY** `privatlivspolitik.html` (L6): "Favoritter (retter, du har gemt med stjernen) gemmes kun i din browser og sendes ikke til os. Du kan rydde dem under 'Mine favoritter'." Tages sammen med punkt 5, så datoen kun skiftes én gang.

## Kontrol
`python -I scripts/tests/kontrol.py` på main aaf1e20 → `RESULTAT: BESTÅET (0 fejl, 12 advarsler)`. Ingen kode ændret.
