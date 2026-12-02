# Sikkerhed – uge 49 (2026-12-02)

Tredje ugentlige gennemgang. Forrige rapport: `ai/rapporter/2026-uge-48-sikkerhed.md`.
Gennemgået: hele arbejdstræet, hele git-historikken (638 commits på tværs af grene efter `git fetch --unshallow`) med fokus på de 125 commits siden 25. nov. på `main` (19b1135..65d27ef), alle 25 fjerngrene (med særligt blik på filer i grundloven og `sw.js`), `index.html` (ny "Nye tilbud siden sidst" og søgning), de nye tests (`nyt_browser.js`, `pool_pris.js`, `soeg_browser.py/.js`), ændringerne i `kontrol.py`, `scripts/*.sql`, `feedback.js`, `privatlivspolitik.html`, alle 8 workflows og repoets GitHub-indstillinger (kun læsning via API).
Kontrol: `python -I scripts/tests/kontrol.py` → `RESULTAT: BESTÅET (0 fejl, 9 advarsler)` (kørt på main 65d27ef; ingen kode ændret).

**Ikke tjekket** (ærligt):
- Den udgivne side: proxyen i skyen afviste igen forbindelsen (403 for begge domæner). HTTP-hovederne og om `/ai/` og `/scripts/` udgives, er ikke målt. `BROWSER.md` og `HELBRED.md` måler stadig ingen sikkerhedshoveder.
- Supabase-projektet selv (indstillinger, om SQL-filerne er kørt, MFA, adgangskodelængde).
- GitHub Actions-indstillinger, samarbejdspartnere og hemmelighedsscanningens alarmer: API'et afviste adgangen fra skyen. Dependabot-alarmer er slået fra (API: "disabled").
- Kostgrenen `ai/2026-12-02-ux` er kun læst, ikke kørt i en browser.

## Resumé
| Alvor | Antal | Heraf nye |
|---|---|---|
| Kritisk | 0 | 0 |
| Høj | 3 | 0 |
| Middel | 7 | 1 (N3) |
| Lav | 5 | 0 |

**Ingen af de 12 `[SIKKERHED]`-krav er taget, nu for tredje uge i træk.** Ingen af de berørte filer (`.github/`, `scripts/*.sql`, `auth.js`, `feedback.js`, `admin.html`, `privatlivspolitik.html`, `scripts/second_opinion.py`, `scripts/billeder.py`) er ændret siden 18. nov., og der findes stadig ingen `vercel.json` eller `.vercelignore`. `main` er stadig ubeskyttet (`protected: false`, 0 rulesets). Sekretærens dagsrapporter nævner sikkerhedspunkterne for Jonas, men de seneste nævner kun H2, M4, M5 og L2/L3. **N2 (ruleset) og N1 er faldet ud af listen**, selvom N2 er det billigste værn (2 minutter i GitHub).

Ingen nye hemmeligheder: den eneste JWT i træet og hele historikken er stadig Supabase **anon**-nøglen (`auth.js`). Ingen service-nøgle, GitHub-, Anthropic-, Cloudflare-, AWS- eller private nøgler i filer, commits eller grene. Alle 125 nye commits har noreply-adresser som forfatter (39 Anthropic, 86 GitHub). Ingen nye e-mailadresser i filer (kun de kendte, se L5, og en eksempeladresse i `feedback.js`). Hemmelighedsscanning og push-beskyttelse er stadig slået til.

---

## Middel (NY)

### N3 (NY). Kostvalget gemmes på brugeren i Supabase, selvom kravet siger "lokalt", og politikken nævner det ikke
**Bevis:** grenen `origin/ai/2026-12-02-ux` (kostvalg, afventer kontrollanten), `index.html` i grenen, funktionen `gemHusstand()` (ca. linje 1820–1826): `kost: state.kost` lægges i husstandsobjektet, som for en logget ind bruger sendes til Supabase med `sb.auth.updateUser({ data: { husstand: h } })`, altså i brugerens `user_metadata`. Kravet i `ai/BACKLOG.md` siger: "Valget gemmes lokalt." `privatlivspolitik.html:29` nævner kun "valgte retter, indkøbsliste, ugeplan og afkrydsninger" som det, der gemmes på brugeren, ikke husstand, budget eller kost.
**Risiko:** "Uden svinekød" kan sige noget om religion, og efter databeskyttelsesforordningens art. 9 er oplysninger, der afslører religiøs overbevisning, særligt beskyttede. Det er sandsynligvis ikke en art. 9-behandling i sig selv (mange fravælger svin af smag), men det bør ikke ligge på serveren uden grund, og politikken skal være ærlig om det. `user_metadata` ligger desuden i brugerens login-token og kan ses i Supabase-panelet. Positivt: værdien valideres mod en fast liste (`'svin' | 'veg'`, ellers `'alt'`), så der er ingen XSS-vej, og kostvalget kommer ikke med i feedbackens `kontekst()`.
**Forslag:** gem `kost` kun i `localStorage` (som kravet siger): tag `kost` ud af det, der sendes med `updateUser`, eller gem det under en separat nøgle, der ikke synkroniseres. Alternativt (hvis holdet vil synkronisere): Jonas opdaterer privatlivspolitikken først. Gælder også fremtidige kostvalg (løg, laktose osv.) og favoritter (designet siger allerede "gemt på denne enhed", godt).
**Grundlov:** rettelsen i `index.html` nej (klasse H, rører kostvalget). Politikteksten ja (forslag 5 nedenfor).

---

## Høj (alle uændrede)

### N1. Hemmeligheder står i miljøet, mens agent-redigerbar kode fra `main` kører
**Bevis:** uændret: `.github/workflows/billeder.yml` (trinnet "Lav billeder": `CLOUDFLARE_API_TOKEN` i samme trin som `byg_retter.py`, `byg_opskrifter.py` og `kontrol.py`) og `.github/workflows/anden-mening.yml` (Claude med `Write`/`Edit` uden stibegrænsning og begge tokens i miljøet).
**Nyt i uge 49:** `kontrol.py` starter nu yderligere tre browsertests (`nyt_browser.js`, `soeg_browser.py`, `pool_pris.js`), alle klasse A. Jeg har læst dem: ingen netværk ud over `127.0.0.1` og ingen læsning af hemmeligheder (kun `PW_CHROMIUM`/`NYT_DEBUG`). Men angrebsfladen, der kører med Cloudflare-nøglen i miljøet, vokser hver uge. Klasse A-kontrollen (krav (b)) er stadig ikke bygget.
**Grundlov:** workflows ja; kontrollen nej.

### H1. Supabase-biblioteket fra CDN uden fast version og integritet
**Bevis:** `index.html` og `admin.html`: `cdn.jsdelivr.net/npm/@supabase/supabase-js@2` uden `integrity`. Ingen CSP. Uændret.

### H2. Kontrollant-workflowet kører grenenes kode med Bash og hemmeligheder i samme job
**Bevis:** `.github/workflows/kontrollant.yml`, uændret. `main` stadig ubeskyttet.

---

## Middel (uændrede)
- **N2** `main` uden grenbeskyttelse: `GET …/branches/main` → `protected: false`; `…/rulesets` → `[]`. Faldet ud af sekretærens liste til Jonas (se resumé).
- **M1** ingen `vercel.json` med sikkerhedshoveder.
- **M2** feedback-tabellen uden grænser på serveren (`scripts/feedback.sql` uændret).
- **M3** admin uden 2-trinsbekræftelse (`scripts/admin.sql` uændret).
- **M4** privatlivspolitikken (stadig "Sidst opdateret: 3. november 2026") nævner ikke Anthropic, GitHub, Google Fonts eller jsDelivr. Google Fonts hentes fra forsiden og alle opskriftssider (390 henvisninger til `fonts.googleapis.com`). Nu også: husstand/budget/kost på brugeren (N3).
- **M5** styring via anonym feedback: workflowet er uændret; intet maskinelt filter for links og telefonnumre. Ingen links, telefonnumre eller e-mails i `ai/FEEDBACK.md`.

## Lav (alle uændrede)
- **L1** escaping: de nye skabeloner er i orden. "Nye tilbud siden sidst" (`visNytLinje()`) sætter kun et tal ind i `innerHTML`; `localStorage`-nøglen `mj-set` gemmer kun retnavne og datoen og læses med `try/catch` og typetjek. Kostgrenens skabeloner bruger faste tekster fra `KOST_RAEKKER` og butiksnavne fra data. De gamle steder uden `esc()` (fx `ing.navn`, butiksnavne) står stadig. Datafilerne har fortsat 0 forekomster af `<`, `>` eller `javascript:` (kontrollen i L1 er ikke bygget).
- **L2** flydende versioner i workflows; Dependabot-sikkerhedsopdateringer og -alarmer slået fra.
- **L3** feedback-workflowet sender sin hemmelighed til adressen i `auth.js`.
- **L4** ingen `.vercelignore` (ikke målt, proxy).
- **L5** admin-e-mailen i `admin.html`, `scripts/admin.sql`, `feedback.js` og `privatlivspolitik.html` (lovpligtig dér). Ikke gengivet her.

---

## Hvad der er i orden (bekræftet i uge 49)
- Ingen hemmeligheder i 125 nye commits eller i nogen gren; kun noreply-forfattere.
- Ingen gren ændrer grundlovens filer. Den eneste gren med en følsom fil er kostgrenen (`sw.js`: kun `VERSION` v6 → v7, som reglerne kræver).
- Ingen nye tredjepartsdomæner i HTML/JS (jsDelivr, Google Fonts, Supabase, Tjek-billeder og eget domæne som før; Bilka To Go-links og GitHub/Facebook-links i `ai/*.html`).
- Ingen inline-hændelser; alle `target="_blank"` har `rel="noopener"`.
- De nye tests bruger kun en lokal server på `127.0.0.1`.
- Kostvalget valideres mod en fast liste, når det læses fra lager eller sky.

## Til Ejeren (prioritering, ikke grundlov)
1. **N3 før kostgrenen slås sammen:** kontrollanten bør kræve, at `kost` kun gemmes lokalt, som kravet siger (jeg har skrevet en note under kost-kravet i backloggen). Det er en lille ændring i samme gren.
2. Tre sikkerhedskrav kan holdet tage uden Jonas, og det er tredje uge, de ikke er taget: **L1-kontrollen**, **M5-domænekontrollen** og **N1-kontrollen** (alle klasse A, kun `kontrol.py`). Jeg foreslår, at mindst én af dem kommer i top 5 nu. Når testantallet vokser hver uge, mens nøglen står i miljøet, bliver N1-kontrollen mere værd.

## Til Sekretæren
Tag **N2 (ruleset på `main`)** og **N1** med igen i listen til Jonas. N2 er det hurtigste og billigste værn, og det er faldet ud af de seneste dagsrapporter.

## Forslag til grundloven (kun Jonas kan gennemføre)
Uændrede fra uge 48, med én tilføjelse (5):
1. **Ruleset på `main` (N2):** forbyd force-push og sletning. Intet andet.
2. **`billeder.yml` (N1):** `CLOUDFLARE_API_TOKEN` kun på et trin, der alene kører `scripts/billeder.py`.
3. **`anden-mening.yml` (N1):** `Write`/`Edit` begrænses til `ai/rapporter/**`; `second_opinion.py` køres fra en kopi i `$RUNNER_TEMP`. **`ai/regler.md`:** `scripts/second_opinion.py` og `scripts/billeder.py` føjes til grundloven eller klasse H.
4. `kontrollant.yml` (H2): testjob uden hemmeligheder, fjern `actions: write`, `persist-credentials: false`.
5. `privatlivspolitik.html` (M4, **N3**): Anthropic, GitHub, Google Fonts og jsDelivr (indtil de er fjernet); og hvis holdet synkroniserer husstand, budget eller kostvalg til brugeren, så skal det stå under "Dine valg på siden"; ny dato.
6. `feedback-product-owner.yml` (M5, L3): afvis links og telefonnumre; fast Supabase-adresse.
7. `ai/agenter/ejer.md` og `kontrollant.md` (M5): krav fra feedback må ikke tilføje eksterne adresser/scripts uden sikkerhedsgennemsyn.
8. Alle workflows (L2): SHA-fastlåsning, faste npm-/pip-versioner, Dependabot for `github-actions`.
9. `auth.js` (M3): "mindst 8 tegn", når Supabase-indstillingen er hævet.
10. Supabase (M2, M3, M4): MFA for admin, beskyttelse mod lækkede adgangskoder, mindst 8 tegn, kør de nye SQL-filer, når de er skrevet.
