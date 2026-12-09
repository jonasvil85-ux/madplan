# Sikkerhed – uge 50 (2026-12-09)

Fjerde ugentlige gennemgang. Forrige rapport: `ai/rapporter/2026-uge-49-sikkerhed.md`.
Gennemgået: de 115 commits på `main` siden sidste gennemgang (65d27ef..6d52a73), alle commits på tværs af grene siden 2. dec. (129, efter `git fetch --unshallow`), alle 33 fjerngrene (med særligt blik på grundlovens filer og `sw.js`), ændringerne i `index.html` (pris-loft i `pool()`), `kontrol.py`, `soeg_browser.py`, `udvid_retter.py`, kostgrenen `ai/2026-12-08-kost-trin1` (lagring af kostvalget), `scripts/*.sql`, `feedback.js`, `privatlivspolitik.html`, alle workflows (uændrede) og repoets GitHub-indstillinger (kun læsning via API).
Kontrol: `python -I scripts/tests/kontrol.py` → `RESULTAT: BESTÅET (0 fejl, 14 advarsler)` (main 6d52a73; ingen kode ændret).

**Ikke tjekket** (ærligt):
- Den udgivne side: proxyen i skyen afviste igen forbindelsen (403). HTTP-hovederne og om `/ai/` og `/scripts/` udgives, er ikke målt.
- Supabase-projektet selv (indstillinger, om SQL-filerne er kørt, MFA, adgangskodelængde).
- GitHub Actions-tilladelser, samarbejdspartnere og hemmelighedsscanningens alarmer: API'et afviste adgangen fra skyen. Dependabot-alarmer er stadig slået fra ("disabled").
- Kostgrenen er kun læst, ikke kørt i en browser.

## Resumé
| Alvor | Antal | Heraf nye |
|---|---|---|
| Kritisk | 0 | 0 |
| Høj | 3 | 0 |
| Middel | 7 | 0 (N3 rettet i grenen, ikke på main endnu) |
| Lav | 5 | 0 |

Ingen nye fund i denne uge. Ugens 115 commits er data, billeder, tests og et pris-loft i `index.html`; ingen rører login, Supabase, workflows eller grundloven.

**Ingen af de 12 `[SIKKERHED]`-krav er taget, nu for fjerde uge i træk.** Ingen af de berørte filer (`.github/`, `scripts/*.sql`, `auth.js`, `feedback.js`, `admin.html`, `privatlivspolitik.html`, `scripts/second_opinion.py`, `scripts/billeder.py`) er ændret siden 17. nov. Der findes stadig ingen `vercel.json` eller `.vercelignore`. `main` er stadig ubeskyttet (`protected: false`, 0 rulesets). De tre klasse A-kontroller, som holdet kan tage uden Jonas (L1, M5-domænekontrol, N1 (b)), ligger stadig urørte.

Ingen nye hemmeligheder: den eneste JWT i træet er stadig Supabase-nøglen i `auth.js`, og dens rolle er `anon` (tjekket ved at afkode feltet `role`, ikke selve nøglen). Ingen service-nøgle, GitHub-, Anthropic-, Cloudflare-, AWS-, Slack- eller private nøgler i nye commits på nogen gren. Alle 129 nye commits har noreply-adresser (48 Anthropic, 81 GitHub). E-mailadresser i træet: kun de kendte (L5) og eksempeladressen i `feedback.js`.

---

## Middel – status på N3 (kostvalget og Supabase)
**Bevis:** grenen `origin/ai/2026-12-08-kost-trin1`, `index.html` linje 1077–1079 og 2141: kostvalget har nu sin egen nøgle `madplan-kost` i `localStorage`, valideres mod en fast liste (kun `'svin'`, ellers `'alt'`), og `gemHusstand()` (linje 1834–1840) sender ikke `kost` med til `updateUser`. `gemSky()`/`gendan()` rører det ikke. Kostgrenens tekster i `innerHTML` bruger faste tekster (`KOST_NAVN`) og butiksnavne fra data (som L1).
**Vurdering:** N3 er rettet i grenen, som Ejeren krævede 2026-12-05. Grenen er afvist af andre grunde (ordliste og gemte valg) og ikke slået sammen. Kravet lukkes, når grenen er på main.
**Til kontrollanten:** når trin 2 ("Ingen kød eller fisk", `'veg'`) kommer, skal `laesKost()` udvides med samme faste liste, og samme privatlivsregel gælder.

## Høj (alle uændrede)
- **N1** hemmeligheder i miljøet, mens agent-redigerbar kode kører (`billeder.yml`, `anden-mening.yml`). Ugens nye tests (pris-loftets rød-hold, `regression.fejltekst`, søgetesten, `kost*.js` og `monotoni.*` i grene) bruger ingen netværk ud over `127.0.0.1` og læser ingen hemmeligheder. Eneste testfil med netværk er stadig `scripts/tests/live_tjek.py` (uændret siden 15. nov., kendt, kun GET mod siden selv).
- **H1** Supabase-biblioteket fra jsDelivr som `supabase-js@2` uden fast version og `integrity` (`index.html`, `admin.html`). Ingen CSP.
- **H2** kontrollant-workflowet kører grenenes kode med Bash og hemmeligheder i samme job; `main` ubeskyttet.

## Middel (uændrede)
- **N2** `main` uden ruleset: `GET …/branches/main` → `protected: false`; `…/rulesets` → `[]`. Det billigste værn (2 minutter i GitHub).
- **M1** ingen `vercel.json` med sikkerhedshoveder.
- **M2** feedback-tabellen uden grænser på serveren.
- **M3** admin uden 2-trinsbekræftelse.
- **M4** privatlivspolitikken (stadig "Sidst opdateret: 3. november 2026") nævner ikke Anthropic, GitHub, Google Fonts eller jsDelivr.
- **M5** styring via anonym feedback; intet maskinelt filter for links og telefonnumre.
- **N3** se ovenfor (rettet i grenen).

## Lav (uændrede)
- **L1** escaping: pris-loftet (`DYRE`) gemmer kun retnavne til kontrollens advarsler og sættes ikke ind i siden. De gamle steder uden `esc()` står stadig; kontrollen af datafilerne er ikke bygget.
- **L2** flydende versioner i workflows; Dependabot slået fra.
- **L3** feedback-workflowet sender sin hemmelighed til adressen i `auth.js`.
- **L4** ingen `.vercelignore` (ikke målt, proxy).
- **L5** admin-e-mailen i `admin.html`, `scripts/admin.sql`, `feedback.js` og `privatlivspolitik.html` (lovpligtig dér). Ikke gengivet her.

## Observation (intet krav)
33 fjerngrene ligger stadig, de ældste fra 15. nov.; Vagtposten skulle rydde dem. Ingen af dem rører grundlovens filer (kun `sw.js`-versionen i UX-grenene), og grenen `skaermbilleder` indeholder kun 24 PNG-filer og én md-fil. Ingen sikkerhedsrisiko i sig selv, men færre gamle grene giver mindre at gennemgå.

## Hvad der er i orden (bekræftet i uge 50)
- Ingen hemmeligheder i nye commits eller grene; kun noreply-forfattere.
- Ingen gren ændrer grundlovens filer.
- Ingen nye tredjepartsdomæner i HTML/JS (eget domæne, Supabase, jsDelivr, Google Fonts, schema.org, Bilka To Go, Datatilsynet, vercel.com/supabase.com-links).
- Ingen inline-hændelser; alle `target="_blank"` har `rel="noopener"`.
- Kostvalget ligger kun lokalt i kostgrenen og valideres mod en fast liste.

## Til Ejeren (prioritering, ikke grundlov)
Fjerde uge uden at et sikkerhedskrav er taget. Jeg foreslår, at **L1-kontrollen** (klasse A, ét tjek i `kontrol.py`, ca. 10 linjer) kommer i top 5 nu; den er den mindste og beskytter mod ondsindet tilbudstekst fra tredjepart. Dernæst M5-domænekontrollen.

## Til Sekretæren
Tag **N2 (ruleset på `main`)** med til Jonas igen; det er stadig det billigste og hurtigste værn og kræver ingen kode.

## Forslag til grundloven (kun Jonas kan gennemføre)
Uændrede fra uge 49:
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

## Kontrol
`python -I scripts/tests/kontrol.py` på main 6d52a73 → `RESULTAT: BESTÅET (0 fejl, 14 advarsler)`. Ingen kode ændret.
