# Backlog (øverst = først)

Ejeren vedligeholder listen. Format (se `agenter/ejer.md`): `- [ ] [UX|DATA|TEST] [A|H] Titel`, med Krav, Hvorfor, Accept og Ikke-mål. UX-udvikleren tager det øverste punkt, som kan gøres på én dag.

## Fra brugerne
(klistr feedback ind her)

## Åbne krav
- [ ] [UX] [A] Forside: "Nye tilbud siden dit sidste besøg" – forsøg 4 som nyt krav (Ejer 2026-11-30; gren ai/2026-11-29-ux var AFVIST og PARKERET efter tre forsøg: linjen var 109 px i værste tilfælde og flyttede #sim-plads for meget, se ai/rapporter/2026-11-29-kontrol.md, kørsel 2). Start fra main; grenen kan genbruges. (AFVIST 2026-11-30 kørsel 2 af kontrollanten, forsøg 1 på det nye krav: ai/2026-11-30-ux – testen fejler med maskinens reserveskrift (3 tekstlinjer), kontrol.py FEJLET; se ai/rapporter/2026-11-30-kontrol.md, kørsel 2)
  Krav: en bruger, der kommer igen efter en ny tilbudsuge, ser øverst en lille, lukkebar linje, fx "Nye tilbud siden sidst: X nye retter hos dine butikker". Dato og antal gemmes kun i `localStorage` (intet i Supabase, ingen cookies, intet bruger-id). Første besøg viser intet. Knappen "Se ugens forslag" fra trin 2–5 går til forsiden og #sim-plads (ikke til trin 6). Linjen står ikke på den udskrevne indkøbsseddel.
  Hvorfor: tilbud skifter ugentligt; en tilbagevendende bruger får i dag samme forside som en ny. HYPOTESE: det øger genbesøg; kan først måles med hændelsesmålingen.
  Accept: (1) første besøg: ingen linje; (2) andet besøg efter nye retter: linjen vises og kan lukkes, og lukningen huskes til næste nye uge; (3) tallet kommer fra `retter.json` (`genereret` og retternes `navn` pr. butik, aldrig id-numre), aldrig opfundet; (4) virker uændret, hvis `localStorage` er blokeret; (5) OMFORMULERET: linjen er højst to tekstlinjer og højst 110 px høj ved 390 px i det værste tilfælde (Kvickly / SuperBrugsen, Min Købmand, tre butikker, tocifret antal – testen skal selv bygge det tilfælde), og #sim-plads flyttes højst linjens egen højde (ingen ekstra margen); (6) "Se ugens forslag" virker fra trin 2, 3, 4 og 5 (Chromium-test); (7) linjen er skjult i print; (8) kontrol.py BESTÅET; regression og før/efter-tal for 9 butikker uændrede.
  Ikke-mål: prisalarmer, e-mail, ændring af ugeforslagets beregning.
- [ ] [UX] [H] Kost: "Uden svinekød" og "Ingen kød eller fisk" som første trin af fravalg (Ejer 2026-11-30; ROADMAP 3; afløser den parkerede gren ai/2026-11-15-fravalg-budget, som ramte for bredt)
  Krav: i "Dine valg" kan man slå to kostvalg til: "Uden svinekød" og "Ingen kød eller fisk". Ugeforslag, "Vælg selv" og Byt respekterer valget. Valget gemmes lokalt. Er der under 5 retter tilbage i en butik, siger siden det ærligt og viser dem, der er.
  Hvorfor: mange familier kan ikke bruge et forslag med svinekød (religion, smag); uden kostvalg er forslaget ubrugeligt for dem. Svinekød og vegetar er de to valg, der kan afgøres sikkert ud fra ingredienserne.
  Accept: (1) ingen ret, der vises eller foreslås, har en ingrediens med svin, gris, flæsk, bacon, skinke, medister, pølse, frikadelle, hakket svin/kalv eller leverpostej i navnet, når "Uden svinekød" er slået til (listen står i én fil; testes i regression for 9 butikker × 3 husstande); (2) "Ingen kød eller fisk" fjerner alt med kød, fjerkræ, fisk og skaldyr, men beholder æg og mejeri; (3) mayonnaise, remoulade og pesto fjernes ikke ved en fejl (det var fejlene i den parkerede gren) – testes; (4) et kostvalg uden nok retter giver en tydelig besked, ikke et tomt forslag; (5) uden valg er alt uændret: regression og før/efter-tal for 9 butikker (ugepris, antal retter, linjer); (6) Chromium-test af begge valg ved 390 px; (7) designfil fra UX-designeren først.
  Ikke-mål: allergi-garantier (siden må aldrig love, at noget er allergensikkert); løg, laktose, fisk alene (senere trin); login-koden.
- [ ] [UX] [A] Favoritter: gem retter med en stjerne (ROADMAP 5, trin 1; Ejer 2026-11-30)
  Krav: i "Vælg selv" har hvert retkort en stjerne, der gemmer retten som favorit. Øverst i listen kan man vise "Mine favoritter". Favoritter gemmes lokalt på enheden og kræver ikke konto.
  Hvorfor: giver grund til at komme igen og spare tid på at finde den ret, familien kan lide. HYPOTESE: favoritter øger genbesøg; kan først måles med hændelsesmålingen. Gemte madplaner og forslag, der foretrækker favoritter, er senere trin.
  Accept: (1) stjernen har tryk-flade mindst 44 px og virker med ét tryk; (2) favoritterne huskes efter genindlæsning; (3) "Mine favoritter" viser kun favoritter, og en tom liste siger, hvordan man får dem; (4) en favorit, som ikke findes i denne uges butik, vises ikke i listen, men "Mine favoritter" siger i én linje, hvor mange gemte retter der ikke er med denne uge – de glemmes ikke; (4b) favoritter gemmes med rettens `navn`, ikke id-nummer (id'er er positionelle); (5) ugeforslag, priser og indkøbsliste er uændrede (regression og før/efter-tal); (6) blokeret `localStorage` giver ingen fejl; (7) rører ikke `auth.js`; (8) Chromium-test; (9) designfil først.
  Ikke-mål: match af retter, der skifter navn; eksport/QR mellem enheder; konto-synkronisering, "foreslå favoritter oftere" (rører ugeforslaget, eget H-krav).
- [ ] [DATA] [A] Flere vegetarretter, så en kødfri uge kan laves (ROADMAP 15; Ejer 2026-11-30)
  Krav: hver butik har mindst 12 aftensretter uden kød og fisk (kun med den butiks egne tilbud og ærlige priser). Groft talt har bilka 6, 365discount 7, netto 9 og Min Købmand 10 i dag (Ejerens ordsøgning, ikke en kontrol).
  Hvorfor: uden nok vegetarretter kan "Ingen kød eller fisk" ikke give et forslag i alle butikker; vegetar er også en vækstgruppe.
  Accept: (1) mindst 12 vegetarretter pr. butik, optalt af kontrol.py med samme ordliste som kostvalget; (2) hver ny ret er mættende aftensmad til 4, børnevenlig, med mindst tre friske farver og et andet køkken end de andre nye; (3) ingen ret over 450 kr, mindst 40 retter pr. butik; (4) før/efter-tal for 9 butikker; (5) kontrol.py BESTÅET; billeder tager billedhandlingen.
  Ikke-mål: retter med kød, ændre byggerlogik.
- [ ] [TEST] [A] Mål, om ugeforslaget bliver dyrere, når der kommer en ret til (Ejer 2026-11-23; fra kontrollantens opfølgning d) (AFVIST 2026-11-26 af kontrollanten, forsøg 1: ai/2026-11-26-monotoni – målingen genbruger id, og den konstruerede ret er ikke billigere i ugePris; se ai/rapporter/2026-11-26-kontrol.md)
  Krav: en måling (advarsel, ikke fejl) der sammenligner hver butiks ugepris for 2+0, 2+2 og 6+4, før og efter at en ny billig ret lægges til, og viser tilfælde, hvor prisen stiger.
  Hvorfor: kontrollanten fandt, at minkoebmand 6+4 steg 147 kr (1154,5 → 1301,5), da en billig ret kom til – ugeforslaget er grådigt, ikke monotont. Brugeren oplever det som et dårligere forslag.
  Accept: (1) scriptet kan køres med `python -I` og skriver en tabel for 9 butikker × 3 husstande; (2) en konstrueret billig ret, der får prisen til at stige, vises som advarsel; (3) ingen ændring i ugeforslagets algoritme; (4) kontrol.py BESTÅET.
  Ikke-mål: rette algoritmen (eget BACKEND/H-krav, hvis målingen viser et reelt problem).
  Ejer 2026-11-30: forsøg 2 bruger retternes `navn` som nøgle (id-numrene er positionelle) og skal vise, at den konstruerede ret faktisk er billigere i `ugePris`, før den bruges som test.
- [ ] [UX] [A] Gode tilbud: småting efter udgivelsen (Ejer 2026-11-22; fra kontrollantens bemærkninger 2026-11-21)
  Krav: knappen hedder "Vis 1 mere" (ikke "Vis 1 flere"), når kun én række er skjult; en afkrydset vare uden for de første 4 står sidst i den foldede gruppe, og det er ok, men teksten må ikke virke tilfældig (tjek i browseren).
  Hvorfor: små sproglige fejl dræner tilliden til en side, der ellers skal føles rolig og pæn.
  Accept: (1) "Vis 1 mere" ved præcis én skjult række og "Vis N flere" ellers; (2) tilbudsgrupper.js dækker det; (3) regression og facit uændrede.
  Ikke-mål: titel-felt fra tilbud.py (eget DATA/H-krav, først når toppen er ren).
- [ ] [DATA] [A] Farverige, spændende aftensretter med blikfang
  Krav: de mest brugte brune retter (pølseret, spanske kødboller, frikadeller, carbonara, hakkebøf) får et friskt tilbehør (råkost, salat, grønt) i opskrift og ingrediensliste; 365discount får mindst 4 vegetarretter; Min Købmand får 2–3 børnevenlige retter i et nyt køkken.
  Hvorfor: ugeforslaget må ikke være fire brune kartoffelretter; farver og variation er forsidens blikfang.
  Accept: (1) alle ændrede retter består `kontrol.py`, (2) hver ændret ret har mindst tre friske farver i ingredienserne, (3) forsidens ugeforslag for 365discount og Min Købmand har mindst tre forskellige køkkener, (4) nye retter har en engelsk billedbeskrivelse i `billedprompts.json`, (5) svinekød udgør højst 35 % af retterne hos Min Købmand og Spar (i dag 24 af 45 og 24 af 53), og suppe-retter (fx pastinaksuppe) har så mættende tilbehør, at de er et hovedmåltid til 4.
  Ikke-mål: ugeforslagets algoritme.
- [ ] [SEO] [A] Opskriftssider: forsiden linker til dem og SEO-detaljer (opfølgning på 384f5d1)
  Krav: forsiden har et synligt link til /opskrifter/, hver opskriftsside linker tilbage til forsiden og til oversigten, og robots.txt peger på sitemap.xml.
  Hvorfor: Google finder siderne via links; kun sitemap giver svag indeksering.
  Accept: (1) link fra forsiden, (2) brødkrumme/tilbage-link på alle 193 sider, (3) robots.txt indeholder Sitemap-linjen, (4) kontrollen tjekker (2) og (3), (5) ingen priser på siderne.
  Ikke-mål: ændre appen eller prisberegningen.
- [ ] [SEO] [A] Opskriftssider: titler under 60 tegn og beskrivelser 70–160 tegn (SEO/vækst 2026-11-19, uge 47)
  Krav: byg-scriptet (`scripts/byg_sider.py`) skriver titler på formen "Navn | Måltidsjagten" (eller kortere), højst 60 tegn, og beskrivelser på 70–160 tegn. Bevar unikke titler og beskrivelser.
  Hvorfor: 171 af 193 titler er over 60 tegn (længste 99), og 13 beskrivelser er under 70, så søgeresultater afkortes. Effekten på placering er en hypotese; ingen placering lovet.
  Accept: (1) alle 193 titler ≤ 60 tegn, alle beskrivelser 70–160 tegn, (2) ingen dubletter af titel eller beskrivelse, (3) kontrollen tjekker (1) og (2), (4) `kontrol.py` BESTÅET, (5) ingen priser og ingen opfundet tekst på siderne.
  Ikke-mål: ændre opskrifter, billeder eller forsiden.
- [ ] [SEO] [A] Forside: synlig overskrift, ens butikstal og tekst uden JavaScript (SEO/vækst 2026-11-19)
  Krav: (a) Ejeren afgør butikstallet (9 eller 10) og meta-beskrivelse, `og:description`, JSON-LD og opskriftssidernes tekst bruger samme tal og samme liste; (b) forsiden får en synlig `<h1>` med søgeord (fx "Ugens madplan ud fra tilbud") uden at forskubbe "hele forsiden på én skærm" (UX-designeren vurderer), og logoet bliver ikke-overskrift; (c) `<noscript>` forklarer kort, hvad siden gør, og linker til `/opskrifter/`.
  Hvorfor: forsidens indhold bygges i JavaScript; uden overskrift og ens tal er siden svagere for søgemaskiner og mindre ærlig. Betydningen er en hypotese, ikke målt.
  Accept: (1) kun ét tal for antal butikker i `index.html` og i opskriftssiderne, (2) `<h1>` indeholder synlig tekst, (3) 390 × 844 px: butiksvalg, ugens retter og "Brug forslaget" er stadig synlige uden scroll (browsertesten), (4) `kontrol.py` BESTÅET, (5) ingen ændring af priser eller beregning.
  Ikke-mål: nye landingssider; ændre `simuleringHtml()`.
- [ ] [SEO] [A] Anonym hændelsesmåling uden persondata (SEO/vækst 2026-11-19; ROADMAP 16)
  Krav: Ejeren afklarer, om Vercel Web Analytics' egne hændelser kan bruges (holdet kan ikke se abonnementet); hvis ja, tælles `butik_valgt`, `forslag_brugt`, `seddel_aabnet`, `liste_delt` og `opskrift_til_forside` uden bruger-id, indkøbsindhold eller tekstfelter. Rør ikke `auth.js`/`feedback.js`.
  Hvorfor: ingen kan i dag se, hvor i flowet brugerne falder fra; fastholdelse og søgetrafik kan ikke vurderes uden måling.
  Accept: (1) hændelser sender kun navnet på hændelsen (ingen parametre med persondata eller indkøbsvarer), (2) siden virker uændret, hvis scriptet er blokeret, (3) browsertesten viser 0 JavaScript-fejl, (4) privatlivspolitikken dækker det; mener Ejeren, at den skal ændres, skrives forslaget til Jonas (grundlov), og kravet venter, (5) `kontrol.py` BESTÅET.
  Ikke-mål: cookies, bruger-id, tredjepartsværktøjer, egen tabel i Supabase.
- [ ] [UX] [A] Opskriftsside: tydelig overgang til ugens tilbud (SEO/vækst 2026-11-26, uge 48; hypotese)
  Krav: knappen nederst på opskriftssiderne forklarer værdien, fx "Se hvilke butikker der har tilbud til denne ret i denne uge", og linker til forsiden. Byg-scriptet (`scripts/byg_sider.py`) skriver den ens på alle 193 sider.
  Hvorfor: søgetrafik lander på opskriften og forlader den, hvis næste skridt er uklart. HYPOTESE: tydeligere værdi giver flere klik; kan først vurderes med målingen.
  Accept: (1) alle 193 sider har den nye tekst, (2) ingen priser eller tilbud på siderne, (3) titler, beskrivelser og markup uændrede, (4) `kontrol.py` BESTÅET.
  Ikke-mål: ændre forsiden, tilføje priser, ændre opskrifterne.
- [ ] [UX] [H] Banner "Du ser en gemt kopi"
  Krav: når siden er vist fra service workerens cache og ikke fra nettet, forklarer et lille, roligt banner det, med en knap der prøver igen.
  Hvorfor: på netværk, hvor siden er blokeret, ser brugeren forældede data uden at vide det.
  Accept: (1) vises kun ved cache-visning, (2) forsvinder, når frisk data er hentet, (3) rører ikke cache-strategien for billeder, (4) regressionstest består.
  Ikke-mål: ændre hvad der caches.
- [ ] [TEST] [A] Tre små kontrol-forbedringer samlet (Ejer 2026-11-22; slår tre punkter sammen, originalerne ligger i arkivet nederst)
  Krav: (a) `scripts/_tjek_fund.json` er i `.gitignore`; (b) `kontrol.py` fejler på en opskriftsside, hvis ingredienser/trin ikke svarer til `opskrifter.json`, og på mapper i `opskrift/` uden opskrift; (c) `regression.py` viser `FEJL:`-linjen i stedet for 'Node.js v…'.
  Hvorfor: fejl skal fanges automatisk og kunne læses.
  Accept: (1) `git status` ren efter kontrol.py; (2) ændret ingrediens uden genbygning og forældreløs mappe giver hver FEJLET; (3) ødelagt fixtur giver læsbar fejltekst; (4) kontrol.py BESTÅET.
  Ikke-mål: ændre siderne eller facit.
- [ ] [TEST] [H] Små rettelser til kontrollen (Ejer 2026-11-30; samler kontrollantens opfølgning 2026-11-24/25/29)
  Krav: (a) forbudt-par-tjekket (ris → kiks) dækker også risnudler, rispapir og risotto og er med i byggertesten; (b) kommentaren i `scripts/tests/pool_pris.js` beskriver, hvad testen faktisk gør (live data, 40 × mængder med `--kunstig`); (c) kontrol.py advarer, når en butik har under 12 vegetarretter.
  Hvorfor: en test, der er beskrevet forkert, vildleder den næste, der skal rette den; hullerne i ris/kiks-tjekket er kendte.
  Accept: (1) en ris-ingrediens koblet til en kiksvare fejler, også for risnudler; (2) kommentaren er rettet; (3) advarslen i (c) vises; (4) kontrol.py BESTÅET.
  Ikke-mål: ændre priser, kobling eller 450 kr-grænsen.
  Ejer 2026-12-01: klassen er rettet til H (rører byg_retter.py). Rapporten skal have ugepris og indkøbslinjer for de 9 butikker (kontrollen afviste sidst kun på det).
  Kontrol 2026-11-30: ai/2026-11-30-kontrol-rettelser AFVIST, procedural (før/efter-tal mangler i rapporten). Klassen er H (rører byg_retter.py), ikke A. Se ai/rapporter/2026-11-30-kontrol.md.

## Venter på Jonas / sikkerhedsagenten (tæller ikke med i de 15 åbne)
Sikkerhedskravene ligger uændrede her. Kun klasse A-kontrollerne (L1, kontrollen i M5) kan holdet tage uden Jonas.

- [ ] [SIKKERHED] [H] Høj: Supabase-biblioteket fra egen server med fast version (H1)
  Krav: `index.html` og `admin.html` henter ikke længere `supabase-js@2` fra jsDelivr uden fast version; en bestemt version ligger i repoet (fx `vendor/`) eller hentes med præcis version + `integrity` + `crossorigin`.
  Hvorfor: en kompromitteret eller ny 2.x-udgivelse kører i dag uden test med fuld adgang til login-sessioner og til admin-siden med feedback-e-mails.
  Accept: (1) `grep -n 'supabase-js@2"' *.html` giver intet; (2) scriptet har enten egen sti eller præcis version med `integrity="sha384-…"`; (3) en kontrol i `kontrol.py` fejler, hvis et `<script src="http…">` mangler `integrity` (undtagen `/_vercel/insights`); (4) login, log ud, gem/hent brugerdata og feedback virker i Browser-QA; (5) `VERSION` i `sw.js` er hævet; (6) kontrol.py BESTÅET.
  Ikke-mål: ændre `auth.js` eller login-flowet.
- [ ] [SIKKERHED] [H] Høj: Kontrollant-workflowet adskiller grenens kode fra hemmelighederne (H2 – GRUNDLOV, kun Jonas)
  Krav: grenens tests kører i et job uden `CLAUDE_CODE_OAUTH_TOKEN` og med `permissions: contents: read`; `actions: write` fjernes eller begrundes; `persist-credentials: false` hvor der ikke pushes; grenbeskyttelse på `main` (ingen force-push/sletning).
  Hvorfor: i dag kan kode på en `ai/**`-gren læse Jonas' private Claude-token og et GitHub-token med skriveadgang.
  Accept: (1) intet job, der kører grenens kode, har en hemmelighed i miljøet (læses i workflowet); (2) kontrollanten kører stadig alle tests og kan slå sammen; (3) `main` afviser force-push.
  Ikke-mål: ændre kontrollantens instruks. Forslaget står i rapporten under "Forslag til grundloven"; Ejeren/Sekretæren sender det til Jonas.
- [ ] [SIKKERHED] [H] Høj: Hemmeligheder må ikke stå i miljøet, mens agent-redigerbar kode kører (N1, uge 48 – workflows og regler er GRUNDLOV, kun Jonas; kontrollen kan holdet tage)
  Krav: (a) Jonas: i `billeder.yml` har kun trinnet, der kører `scripts/billeder.py`, `CLOUDFLARE_API_TOKEN`; byg og `kontrol.py` kører i et trin uden nøglen. I `anden-mening.yml` begrænses `Write`/`Edit` til `ai/rapporter/**`, og `second_opinion.py` køres fra en kopi lavet før agenten starter. `scripts/second_opinion.py` og `scripts/billeder.py` føjes til grundloven eller klasse H. (b) Holdet (klasse A): en kontrol i `kontrol.py` fejler, hvis en fil under `scripts/` uden for en tilladt liste bruger netværk (`urllib`, `http.client`, `socket`, `requests`, `curl`/`wget`) eller læser miljøvariabler med `TOKEN`, `KEY` eller `SECRET` i navnet.
  Hvorfor: i dag kører `kontrol.py` og testene (klasse A) med Cloudflare-nøglen i miljøet, og anden-mening-agenten kan ændre det script, den kører med Jonas' Claude-token og Cloudflare-nøglen.
  Accept: (1) intet trin i `.github/workflows/`, der kører `byg_*.py`, `kontrol.py` eller tests, har en hemmelighed i `env` (læses i filerne); (2) anden-mening-agentens skriveværktøjer har en sti-begrænsning; (3) kontrollen fejler på en ny fil `scripts/x.py` med `import urllib.request` og på `os.environ['NOGET_TOKEN']`, og består på main; (4) den tilladte liste står ét sted; (5) kontrol.py BESTÅET.
  Ikke-mål: ændre billedgenereringen eller anden-mening-flowet i øvrigt.
- [ ] [SIKKERHED] [H] Middel: Ruleset på `main` mod force-push og sletning (N2, uge 48 – GitHub-indstilling, kun Jonas)
  Krav: et ruleset på `main` (Settings → Rules → Rulesets), der forbyder force-push og sletning. Ingen krav om PR eller status-tjek (det ville stoppe holdets direkte push af `ai/`-filer og kontrollantens sammenlægninger).
  Hvorfor: GitHub-API'et viser `protected: false` og ingen rulesets; et lækket token (H2, N1) kan omskrive eller slette historikken, og Vercel udgiver straks.
  Accept: (1) `GET repos/…/rulesets` viser et aktivt ruleset for `main` med `non_fast_forward` og `deletion`; (2) agenternes næste direkte push til `ai/` og kontrollantens næste sammenlægning lykkes.
  Ikke-mål: krav om PR-gennemsyn.
- [ ] [SIKKERHED] [H] Middel: Sikkerhedshoveder via `vercel.json` (M1)
  Krav: en `vercel.json` med `Content-Security-Policy` (først evt. `-Report-Only`), `X-Frame-Options: DENY`/`frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`; `/admin.html` får også `X-Robots-Tag: noindex` og `Cache-Control: no-store`.
  Hvorfor: login og admin kan i dag indlejres i fremmede sider, og intet begrænser, hvilke scripts der må køre.
  Accept: (1) Browser-QA (eller curl i GitHub) viser alle hoveder på `/`, `/admin.html` og en opskriftsside; (2) ingen CSP-fejl i konsollen ved forside, login, feedback, opskriftsside og Vercel Insights; (3) billeder fra Tjek vises; (4) kontrol.py BESTÅET.
  Tilføjet uge 48 efter anden mening (2026-11-18-anden-mening-2.md): CSP får `upgrade-insecure-requests`; hovederne gælder også `/sw.js` og manifestet; `connect-src` har databasen og Vercel Insights, `img-src` Tjek-billederne, `font-src`/`style-src` følger M4. Report-Only afleveres først; en senere gren skifter til håndhævelse, når Browser-QA har gennemgået forside, login, log ud, feedback, opskriftsside, admin og offline-genstart med service worker uden CSP-fejl i konsollen.
  Ikke-mål: fjerne `'unsafe-inline'` (eget, senere krav), rapport-adresse (report-uri), HSTS-preload, nonces.
- [ ] [SIKKERHED] [H] Middel: Feedback-tabellen får grænser på serveren (M2)
  Krav: ny SQL-fil (fx `scripts/feedback_graenser.sql`, som Jonas kører) med check-regler: `pg_column_size(kontekst) <= 4000`, `jsonb_typeof(kontekst) = 'object'`, `type` i de 5 kendte typer, formattjek af e-mail; en hastighedsgrænse på serveren (trigger, der afviser mere end fx 30 rækker pr. minut i alt). `admin.html` tåler rækker med forkert form (`Array.isArray` før `.join`).
  Hvorfor: grænsen på 5 beskeder i timen findes kun i browseren; hvem som helst kan fylde tabellen via REST med den offentlige nøgle, og én misdannet række får admin-listen til at gå ned.
  Accept: (1) SQL'en kan køres flere gange; (2) eksisterende gyldige rækker overholder reglerne (forespørgsel i SQL-filen tjekker det, før reglerne lægges på); (3) `feedback.js` sender stadig gyldige beskeder (testet med samme felter som i dag); (4) admin viser en række med `valgte_retter: "x"` uden at gå ned; (5) kontrol.py BESTÅET.
  Tilføjet 2026-11-19 efter anden mening: grænsen er global (ikke pr. IP), tæller med `pg_advisory_xact_lock`, afviser med tydelig fejl (aldrig falsk succes), afvisninger tælles i en lille logtabel; kendt afvejning: en angriber kan fylde grænsen og blokere feedback (rammer ikke madplanen); check-regler lægges på `NOT VALID` og valideres, når gamle rækker er rene; ekstra accept (6): 40 hurtige indsættelser slipper højst grænsen igennem, resten får læsbar afvisning.
  Ikke-mål: ændre `feedback.js` (grundlov).
- [ ] [SIKKERHED] [H] Middel: Admin kræver 2-trinsbekræftelse og fast bruger-id (M3)
  Krav: admin-politikkerne og `admin_statistik()` kræver `aal2` og sammenligner med admin-kontoens `auth.uid()` i stedet for e-mailen (ny SQL-fil, som Jonas kører); `admin.html` tilbyder TOTP-tilmelding og -kode ved login; Jonas slår MFA, "Leaked password protection" og mindst 8 tegn til i Supabase.
  Hvorfor: i dag beskytter kun en adgangskode (mindst 6 tegn) alle feedback-e-mails, og admin-e-mailen er offentlig.
  Accept: (1) uden MFA giver admin-siden "ikke tilladt" fra databasen; (2) med MFA vises statistik og beskeder; (3) e-mailadressen står ikke længere i `admin.html` eller den nye SQL-fil; (4) kontrol.py BESTÅET.
  Ikke-mål: MFA for almindelige brugere; ændre `auth.js` (teksten "mindst 6 tegn" er et forslag til grundloven).
- [ ] [SIKKERHED] [H] Middel: Færre tredjeparter og sletning efter 12 måneder (M4; politikteksten er GRUNDLOV)
  Krav: Inter-fonten hentes fra egen server (ikke fonts.googleapis.com/gstatic.com); et ugentligt job (`pg_cron` i ny SQL-fil) sletter feedback ældre end 12 måneder. Politikteksten om Anthropic, GitHub og evt. Google/jsDelivr opdateres af Jonas.
  Hvorfor: privatlivspolitikken nævner kun Supabase og Vercel, men besøgendes IP går til Google og jsDelivr, AI'en læser feedback, og løftet om "højst 12 måneder" håndhæves ikke.
  Accept: (1) `grep -rn 'fonts.googleapis\|fonts.gstatic' --include=*.html .` giver intet; (2) fonten ser ens ud (Browser-QA før/efter-skærmbilleder); (3) SQL'en planlægger sletningen og kan køres flere gange; (4) `VERSION` i `sw.js` er hævet, hvis fonte caches; (5) kontrol.py BESTÅET.
  Ikke-mål: ændre `privatlivspolitik.html` (grundlov – forslaget står i rapporten).
- [ ] [SIKKERHED] [H] Middel: Værn mod styring via anonym feedback (M5 – workflow og instrukser er GRUNDLOV)
  Krav: commit-tjekket i feedback-workflowet afviser også links og telefonnumre; Ejerens og kontrollantens instrukser siger, at krav fra feedback ikke må tilføje eksterne adresser/scripts eller røre login uden sikkerhedsagentens gennemsyn. Det, holdet selv kan gøre nu: en kontrol i `kontrol.py`, der fejler, hvis HTML/JS indeholder et eksternt domæne, som ikke står på en tilladt liste i testen.
  Hvorfor: anonym tekst går automatisk gennem fire AI-led, før den kan blive til kode.
  Accept: (1) kontrollen fejler på et nyt `<script src="https://ukendt.example">` og består på main; (2) listen over tilladte domæner står ét sted; (3) kontrol.py BESTÅET.
  Ikke-mål: blokere feedback.
- [ ] [SIKKERHED] [A] Lav: Escaping af alle datafelter og kontrol af datafilerne (L1)
  Krav: `kontrol.py` fejler, hvis `retter.json`, `opskrifter.json` eller `tilbudsliste.json` indeholder `<`, `>` eller `javascript:`. (Skabelonerne i `index.html` får `esc()` på `ing.navn`, `r.navn`, butiksnavne m.fl. som eget H-krav, fordi de rører indkøbslisten.)
  Hvorfor: tilbudstekster kommer fra en tredjepart og sættes enkelte steder ind i `innerHTML` uden escaping.
  Accept: (1) en datafil med `<b>` giver FEJLET; (2) main giver BESTÅET.
  Ikke-mål: ændre datafilerne.
- [ ] [SIKKERHED] [H] Lav: `.vercelignore` så kun selve siden udgives (L4)
  Krav: en `.vercelignore` med `ai/`, `scripts/`, `.github/` og `*.md`.
  Hvorfor: i dag udgives hele repoet, også SQL-filer, testdata og agentrapporter.
  Accept: (1) Vagtposten og Browser-QA er grønne efter udgivelsen (forside, opskriftssider, billeder, manifest, sw.js); (2) `/ai/STATUS.md` og `/scripts/admin.sql` giver 404 på den udgivne side; (3) kontrol.py BESTÅET.
  Ikke-mål: ændre repoets synlighed.
- [ ] [SIKKERHED] [H] Lav: Fastlåste versioner og fast Supabase-adresse i workflows (L2, L3 – GRUNDLOV, kun Jonas)
  Krav: `uses:` fastlåses til commit-SHA, `@anthropic-ai/claude-code` og `playwright` til præcise versioner; feedback-workflowet sender kun hemmeligheden til en fast `…supabase.co`-adresse (variabel eller tjek), ikke til hvad der står i `auth.js`. Jonas bruger GitHubs noreply-adresse i commits (L5).
  Accept: (1) ingen `@v4`/`@v5`/`@v7` uden SHA i `.github/workflows/`; (2) en ændret URL i `auth.js` får workflowet til at stoppe uden at sende hemmeligheden.

## Afvist / parkeret
- [ ] [UX] [H] Én regel for to butikker (UDGIVET 2026-11-16 i 090801b; RULLET TILBAGE af kontrollanten 2026-11-17 sammen med "Ét kort" – se dér) (Jonas 2026-11-16: "Vælger man flere butikker skal det jo gerne blive billigere"; afløser (11)'s del (a) i "Sammenlign butikker". Bygges oven på "Ét kort")
  Krav: kortets to-butiks-forslag og boksen "Hvor mange butikker" bruger samme regel: to butikker anbefales, når deres fælles billigste uge (én samlet indkøbsliste over begge, egne tilbud) er mindst ANBEFAL_SPAR (30 kr) billigere end den billigste enkeltbutiks uge. Begge uger er 7 aftensmåltider til husstanden med samme portioner. Fravalgt: at prissætte parrets retter i én butik (urimeligt over for butikker uden tilbud på retterne, Jonas' pointe).
  Hvorfor: kortet anbefalede ikke Netto + Lidl (367 kr mod Lidls 421 kr), mens boksen gjorde. Brugeren sparer reelt 54 kr ved at handle i begge, uden at få mindre mad.
  Accept: (1) kortet viser kombinationen, når (enkeltbutikkens uge − parrets uge) ≥ ANBEFAL_SPAR, regnet på præcise tal som boksens `anbefaletAntal`; blandt flere vises den billigste uge; (2) vælger man kortets par, anbefaler boksen 2 butikker, og madplanen koster præcis kortets pris (automatisk test for 2+2, 2+0, 1+0); (3) teksten viser parrets pris og enkeltbutikkens pris, besparelsen = forskellen på de viste tal, og at transport og ekstra tid ikke er regnet med; (4) sammenlign.js og browsertesten er opdateret og består; mutationsprøve af reglen; (5) regression og budget uændrede; før/efter-tal.
- [ ] [UX] [H] Ét kort: "Hvor handler du?" (UDGIVET 2026-11-16 i 090801b på Jonas' ordre; RULLET TILBAGE af kontrollanten 2026-11-17 (4aab106), forsøg 1: kontrol.py FEJLET på main i Chromium – sammenlign_browser.py går ned (TypeError), fordi sammenlign_side.js nu lægger tal/tekst i `maal` (enSkaerm, madplanTop390 …); selve sidens tjek gav fejl = []. Ret runneren (fx som i ai/2026-11-17-browsertest-sky), kør kontrol.py med Playwright, og indsend igen som gren; flueben-CSS'en (4661112) med) – listen er butiksvalget, flere butikker med et tryk (Jonas godkendte 2026-11-16; revideret samme dag efter Jonas: "Kunderne skal have mulighed for at vælge mere end en butik bare ved at trykke på en butik mere … pænt, simpelt og logisk"; designfil ai/design/2026-11-16-hvor-handler-du-samlet.md). Omfatter også "Én regel for to butikker" (samme gren).
  Krav: forsiden har ét kort om butiksvalg. Listen over de 9 butikker (hver butiks billigste uge ud fra egne tilbud) er afkrydsning: et tryk sætter/fjerner fluebenet, gerne flere butikker. Logo-gitteret og "Vælg selv flere butikker" findes ikke. "Hvor mange butikker" vises under listen, når der er valgt mere end én butik.
  Hvorfor: siden stillede samme spørgsmål to gange med samme logoer og tal; at skulle finde en særskilt knap for at vælge en butik mere er hverken simpelt eller logisk.
  Accept: (1) kun ét kort om butiksvalg: ingen "Sammenlign butikker"-overskrift, intet logo-gitter, ingen særskilt knap for flere butikker; (2) alle tal og accept (1)–(12) for "Sammenlign butikker" gælder (sammenlign.js og browsertesten består), dog med to-butiks-reglen fra "Én regel for to butikker"; (3) et tryk på en række sætter/fjerner fluebenet med samme funktion som det gamle butiksvalg (skiftButik: bekræftelse, hvis valgte retter fjernes); (4) et tryk på en butik mere giver flueben på begge, "Hvor mange butikker" vises med 1/2 butikker, madplanen har 7 dage; et tryk igen fjerner butikken og "Hvor mange butikker"; en valgt butik skjules aldrig af "Vis alle"; (5) madplanen (#sim-plads) starter mindst 300 px højere på 390 px end på main, målt uden et eventuelt to-butiks-forslag; (6) rundvisningens trin peger på synlige områder (trin 2 = listen; "Hvor mange butikker" springes over ved én butik); (7) regression og budget.js uændrede; 390 px uden vandret scroll; tryk-flader ≥ 44 px; (8) teksten siger, at man kan trykke på flere butikker, og at prisen er hver butiks billigste uge ud fra egne tilbud, til den valgte husstand; (9) (1), (3), (4), (5) og (6) testes automatisk i Chromium (scripts/tests); (10) før/efter-tal for alle 9 butikker; (11) uden priser (fejl) vises listen stadig, så man kan vælge butikker. (12) **hele forsiden på én skærm på telefon** (Jonas 2026-11-16: "på telefonen kan se hele forsiden på én side uden at scroll"): på 390 × 844 px er butiksvalget, ugens retter og "Brug forslaget" synlige uden at scrolle – med én butik, med to butikker og med en valgt butik, der ikke bruges; testet automatisk. (13) en valgt butik, som madplanen ikke bruger, siger det selv ("Ikke med") og står forrest i rækken på telefonen; under listen står én sætning med begrundelsen.
  **Undtagelse (Jonas 2026-11-16, "ja og lig den online"):** denne gren må slås sammen i dag, selv om dagens tre H-pladser er brugt. Al øvrig validering gælder fuldt; kun loftet over antal H pr. dag er hævet for netop denne gren.
  Ikke-mål: ændre priser, ugeforslag eller boksens regel; "samme madplan i alle butikker" (fravalgt).
- [ ] [UX] [A] Mobil: tryk-flader og luft (ROADMAP 2) (AFVIST forsøg 1 2026-11-15; AFVIST forsøg 2 2026-11-16 og PARKERET hos Ejeren: "Om Måltidsjagten" i sidefoden 95 × 14 px, accept (4) billeder ikke gjort – foreslås flyttet til eget H-krav)
  Krav: alle knapper og links på forsiden, retter og indkøbsliste er mindst 44 × 44 px på telefon (i dag er 25–27 elementer under 32 px).
  Hvorfor: siden bruges mest på telefon i butikken, og små knapper giver forkerte tryk.
  Accept: (1) måling i CDP-audit viser 0 elementer under 40 px på 390 px bredde (undtagen tekstlinks i brødtekst), (2) intet vandret scroll på 360 px, (3) designfil med før/efter.
  Ikke-mål: nyt design.
  Tilføjet af Ejeren 2026-11-16: slår "Tilgængelighed og hastighed" sammen hertil – også (4) ingen billeder over 160 KB, (5) alle billeder har alt, (6) UX-designeren laver designfilen FØR udvikleren bygger (afvist sidst fordi den manglede).

## Udført (arkiv, ryddet 2026-11-30)
- [x] [DATA] [H] HASTER (SLÅET SAMMEN 2026-11-29 af kontrollanten: ai/2026-11-29-backend, merge 4670326, forsøg 3 – main grøn igen; se ai/rapporter/2026-11-29-kontrol.md) (ai/2026-11-27-dyre-retter AFVIST 2026-11-27, forsøg 1: spar-andelår stadig koblet til Landand/Andebryststeg P29 – fjern de to spar-retter i stedet; se ai/rapporter/2026-11-27-kontrol.md) (ai/2026-11-28-dyre-retter AFVIST 2026-11-28, forsøg 2: spar-delen er i orden, men bilka viser stadig 4 biblioteksretter over 450 kr i "Vælg selv" (mix-133/134/135/172, roastbeef/mørbrad koblet til B162 Oksemørbrad 429 kr) – bilkas egne retter blev aldrig vist; rettelsen kræver biblioteksopskrifterne, så Ejeren bør omformulere accept (5); se ai/rapporter/2026-11-28-kontrol.md): main er rød efter uge 49-aviserne – fire retter over 450 kr (Ejer 2026-11-27)
  Krav: de fire retter, som de nye aviser (dc0d0ec, 2026-11-27) gør for dyre, fjernes eller laves billigere, så `python -I scripts/tests/kontrol.py` igen slutter med BESTÅET: bilka "Mørbrad af okse med flødesauce og ovnkartofler" (478,8 kr), bilka "Wraps med roastbeef, avocado og creme fraiche" (505,5 kr), spar "Andelår i fad med æbler, svesker og kartofler" (498,0 kr), spar "Sprøde andelår med flødekartofler og rødkål" (514,5 kr). Tjek samtidig, om priserne er rigtige (fx mængde mod pakke), og ret koblingen frem for blot at slette, hvis det er en fejlkobling.
  Hvorfor: tillid – en aftensret til 4 til over 450 kr er enten en fejl eller urealistisk, og den ligger nu på den udgivne side. Samme mønster som 2026-11-20: hver ny avis kan gøre main rød, fordi tilbudsrutinen ikke kører kontrollen før commit (forslag ligger hos Jonas).
  Accept: (1) kontrol.py BESTÅET på grenen; (2) ingen ret over 450 kr i nogen butik; (3) før/efter-tal for 9 butikker (ugepris 2+2, antal retter, antal indkøbslinjer) i rapporten; (4) mindst 40 retter pr. butik; (5) rørt kun retter/biblioteksopskrifter/data for bilka og spar – biblioteksopskrifterne (`scripts/bibliotek_*.py`, mix-133/134/135/172) må rettes eller fjernes, fordi bilkas egne retter erstattes af dem i "Vælg selv" (Ejer 2026-11-29, omformuleret efter kontrollantens forsøg 2-afvisning); (6) ingen ret over 450 kr i "Vælg selv" for bilka, også biblioteksretterne – tjekkes af kontrolløren med eget udtræk, hvis kontrol.py ikke ser dem. Tredje forsøg: enkleste vej er at fjerne de to spar-retter og de fire bilka-retter (eller sætte roastbeef/mørbrad-koblingen til en rimelig vare), så der ikke sker flere afvisninger på formalia.
  Ikke-mål: ændre 450 kr-grænsen eller byggerlogikken.
- [x] [DATA] [H] Rema: "ris" må ikke give riskiks på indkøbslisten (Ejer 2026-11-24; fra kontrollantens opfølgning a, 2026-11-23) (SLÅET SAMMEN 2026-11-24 af kontrollanten: ai/2026-11-24-rema-ris, merge 2604467 – 12 retter, ikke 6. Opfølgning: risnudler/rispapir/risotto fanges ikke af forbudt-par-reglen; byggertesten bør også dække forbudt-par-tjekket; se ai/rapporter/2026-11-24-kontrol.md)
  Krav: de seks rema-retter, der bruger ris/jasminris (rema-33, -40, -42, -43, -44, -48), kobles til en rigtig risvare eller uden tilbud, og aldrig til R101 "Nordthy Mini ris- eller majskiks"; byggeren afviser, at en ris-ingrediens kobles til en kiksvare.
  Hvorfor: vælger man en af dem i "Vælg selv", står riskiks på indkøbslisten i stedet for ris – en forkert vare er værre end en manglende (tillid).
  Accept: (1) ingen ingrediens med "ris" i navnet er koblet til et tilbud med "kiks" i titlen (test i kontrol.py, rød-hold: R101 sat tilbage skal give fejl); (2) de seks retter viser ris eller ingen tilbudslinje for ris på indkøbslisten; (3) før/efter-tal for alle 9 butikker; (4) kontrol.py BESTÅET.
  Ikke-mål: ændre 20 %-reglen eller `tilbudVariant()`; stk-mod-g-hullet (eget krav, hvis det viser sig i data).
- [x] [UX] [A] Søg i "Vælg selv": ental/flertal og småfejl (Ejer 2026-11-23; fra kontrollantens opfølgning 2026-11-22 kørsel 2) (SLÅET SAMMEN 2026-11-26 af kontrollanten: ai/2026-11-25-ux, merge c63c07c, forsøg 3. Opfølgning: "æggene" → æg og "kødet" → kød forenes ikke; se ai/rapporter/2026-11-26-kontrol.md, kørsel 2) (gren ai/2026-11-23-ux AFVIST forsøg 1 2026-11-23: "rejer" finder ikke længere kutterrejer-retten, og "hvide" rammer "hvidløg" – se ai/rapporter/2026-11-23-kontrol.md, kørsel 2) (gren ai/2026-11-24-ux AFVIST forsøg 2 2026-11-24: søgningen er i orden, men kontrol.py mister afsnit 7a – 20 %-testen køres ikke længere; før/efter-tal mangler; ét forsøg tilbage – se ai/rapporter/2026-11-24-kontrol.md, kørsel 2)
  Krav: søger man "kartoffel", finder man også retter med "kartofler" (og omvendt: "kartofler" finder "kartoffel"); der vises kun én "Din uge"-overskrift; søgetesten kan køres, hvor kun Python-Playwright findes (som de øvrige Chromium-tests).
  Hvorfor: i dag giver "kartoffel" 11 retter og "kartofler" 72 – brugeren tror, der ikke er flere. Brugerne skriver begge former.
  Accept: (1) "kartoffel" og "kartofler" giver samme antal retter; tilsvarende for mindst to andre par (fx "gulerod"/"gulerødder", "løg"/"løgene" må ikke give falske træffere som midt-i-ord "ris" i "tomatris"); (2) "ris" og "ost" matcher stadig ikke midt i ord; (3) kun én "Din uge"-overskrift i Chromium; (4) søgetesten kører og består i kontrol.py i GitHub-miljøet uden node-Playwright; (5) priser, madplan, indkøbsliste uændrede (regression og før/efter-tal for 9 butikker).
  Skærpet 2026-11-25 (efter kontrollantens afvisning og anden mening): (6) kontrol.py skal beholde ALLE eksisterende afsnit, især 7a (20 %-testen/daekning.py) – start fra main, læg kun søge-afsnittet til; (7) "rejer" finder stadig "kutterrejer", "hvide bønner" rammer ikke "hvidløg"; (8) ental/flertal virker begge veje, også "pære/pærer", "lime/limer", "nudel/nudler", "reje/rejer" og bestemte former ("kartoflerne", "gulerødderne"); (9) rapporten har før/efter-tabel for 9 butikker (priser, antal retter, linjer på indkøbslisten) og en liste over de ordpar, som den nye regel forener. Sidste forsøg (forsøg 3). (gren ai/2026-11-25-ux AFVIST 2026-11-25 kørsel 2 – procedural, tæller ikke: indholdet består alle tjek og accept 1–8, men rapporten mangler før/efter-tabel med ugepris og indkøbslinjer, accept 9. Ret kun rapporten – se ai/rapporter/2026-11-25-kontrol.md, kørsel 2)
  Ikke-mål: ændre kategorier eller ugeforslag; stavefejlstolerance.
  Opdatering Ejer 2026-11-26: grenen ai/2026-11-25-ux (191394a) består alt indholdsmæssigt; den er kun afvist på rapporten (procedural, tæller ikke). Ret KUN rapporten: tilføj ugepris og antal indkøbslinjer for de 9 butikker (kontrollantens tal i ai/rapporter/2026-11-25-kontrol.md er byte-identiske med main). Ingen kodeændring. Brugerne kan ikke finde fx retter med porre via ingrediens (feedback 2026-11-25) – porre er i 47 retter.
- [x] [BACKEND] [H] Stop fejlkoblinger ved kilden: 20 %-regel og tjek før udgivelse (Ejer 2026-11-23; udskilt fra "Ret kendte datafejl" – opfølgning fra kontrollanten 2026-11-22) (SLÅET SAMMEN 2026-11-23 af kontrollanten: ai/2026-11-23-backend, merge 2aa01e8. Opfølgning: rema-33/40/42/43/44/48 kobler "ris" til R101 "Nordthy Mini ris- eller majskiks" (22,5 %, fanges ikke af reglen), test af selve byggeren mangler, stk mod g er stadig åbent; se ai/rapporter/2026-11-23-kontrol.md)
  Krav: `byg_retter.py` afviser en kobling, hvor tilbuddets mængde er under 20 % af ingrediensens mængde; tilbudsrutinen tjekker "ingen ret over 450 kr" og "mindst 40 retter pr. butik" før udgivelse, så en ny avis aldrig gør main rød; bilka-15 "Helstegt and med æbler, svesker og rødkål" (hel and koblet til andebryst B80) rettes eller fjernes.
  Hvorfor: samme fejltype (B80/X17/P94) er kommet igen tre gange; nu hvor over 450 kr er en FEJL i kontrollen, kan næste avis ellers gøre siden rød.
  Accept: (1) en kobling på 19 % afvises og en på 20 % accepteres (test); (2) bilka-15 viser en and/andebryst-mængde, som tilbuddet faktisk dækker, eller er væk; (3) tilbudsrutinens instruks-tjek er beskrevet i rapporten (selve RUTINE.md er grundlov – forslag til Jonas, hvis den skal ændres); (4) før/efter-tal for alle 9 butikker; (5) kontrol.py BESTÅET; rød-hold: mindst tre egne forsøg.
  Ikke-mål: ændre `tilbudVariant()`; de 18 manglende `ty` hos rema og lidl (eget DATA-krav bagefter).
- [x] [TEST] [A] Test af selve byggeren: en kilde med 10 % dækning skal stoppe bygget (Ejer 2026-11-24; kontrollantens opfølgning b) (SLÅET SAMMEN 2026-11-25 af kontrollanten: ai/2026-11-25-byggertest, 70dd54e (lineær). Opfølgning: byggertesten dækker ikke forbudt-par-tjekket ris → kiks; se ai/rapporter/2026-11-25-kontrol.md)
  Krav: en automatisk test kører `byg_retter.py` på en lille konstrueret kilde med en kobling på 10 % og kræver exit 1 uden at skrive retter.json; samme test med tjekket slået fra skal fejle.
  Hvorfor: i dag testes kun funktionen `daekning()`, ikke at byggeren kalder den – kontrollantens rød-hold 3 slap igennem.
  Accept: (1) testen i kontrol.py består på main; (2) `if False:` omkring tjekket i `main()` gør kontrol.py rød; (3) retter.json og opskrifter.json uændrede efter testen.
  Ikke-mål: ændre reglen eller data.
- [x] [TEST] [A] Kontrollen ser også biblioteksretter over 450 kr i "Vælg selv" (Ejer 2026-11-29; fundet af kontrollanten 2026-11-28) (SLÅET SAMMEN 2026-11-29 med ai/2026-11-29-backend, merge 4670326: scripts/tests/pool_pris.js, kontrol.py afsnit 7c. Opfølgning: hovedkommentaren i pool_pris.js er kopieret fra regression.js og passer ikke)
  Krav: `kontrol.py` beregner prisen for de retter, som "Vælg selv" faktisk viser (inkl. biblioteksopskrifter, der erstatter butikkens egne), og fejler, hvis en koster over 450 kr for 4.
  Hvorfor: bilka viser 4 biblioteksretter over 450 kr, som kontrollen i dag ikke kan se; kontrollen kaldte dem "i orden" ved en fejl.
  Accept: (1) med de nuværende data fejler kontrollen på mix-133/134/135/172; (2) efter rettelsen af HASTER-kravet er den grøn; (3) rød-hold: en kunstig ret til 500 kr i et bibliotek fanges; (4) ingen ændring af priser eller byggerlogik.
  Ikke-mål: ændre 450 kr-grænsen.
- [x] [DATA] [H] Ret kendte datafejl (SLÅET SAMMEN 2026-11-22 af kontrollanten: ai/2026-11-22-datafejl, bd889a0; opfølgning: bilka-15 'Helstegt and' kobler hel and til B80 andebryst – samme fejltype – fanges af 20 %-reglen nedenfor; se ai/rapporter/2026-11-22-kontrol.md) (gren ai/2026-11-16-datafejl AFVIST forsøg 1 2026-11-16: klasse H, før/efter mangler ugepris og indkøbslinjer for 9 butikker, 16 ty-advarsler tilbage; se kontrolrapporten. ai/2026-11-19-datafejl AFVIST 2026-11-19 uden nyt forsøg: kode uændret, accept (1) stadig 16 ty-advarsler; ai/2026-11-20-datafejl AFVIST forsøg 2 2026-11-20: ny type hakket_kod rammer også rent okse-/grisekød, så en overskrift med rent og blandet fars vises i hele sin længde – ét forsøg tilbage, se kontrolrapporten kørsel 2; ai/2026-11-21-backend AFVIST 2026-11-21 – procedural, tæller ikke: indholdet består, men før/efter-forklaringen for minkoebmand er forkert, en 6. slettet ret (spar-10) er ikke nævnt, og antal retter/listelinjer mangler – ret rapporten, se ai/rapporter/2026-11-21-kontrol.md)
  Krav: Kvickly "Svinemørbrad med svampesauce og kartoffelmos" får svinemørbrad som ingrediens; `ty`-oplysning for ingredienser med tilbud, der mangler den (kontrollen tæller dem; mango, majs, salsa, parmigiano, rygeost m.fl.) via `bibliotek_typer.py`, uden at ramme ikke-mad; dyre andretter (over 450 kr for hele retten) vurderes og fjernes eller laves billigere.
  Hvorfor: tillid til indkøbslisten og et ugeforslag uden urealistisk dyre retter.
  Opdatering Ejer 2026-11-20: efter aviserne uge 48 er problemet vokset: netto har nu 25 ty-advarsler (var 16), og 5 nye retter er over 450 kr (bilka-andelår 773,5 og 732 kr, minkoebmand 494 og 512,5 kr, spar helstegt and 567 kr). Næste forsøg skal tage højde for nye data, ikke kun de gamle 16 – og udelukke 'Jalapeño ost', 'Mayonnaise med mango' og blandingsfars (kontrollantens rød-hold). Kvickly/meny-svinemørbraden: Ejeren accepterer, at kontrollen tæller 'mørbrad af gris' som svinemørbrad, hvis ingrediensen ellers passer.
  Opdatering Ejer 2026-11-22: grenen ai/2026-11-21-backend (1d621b2) er afvist KUN på rapporten (procedural, tæller ikke som forsøg; indholdet bestod alle kontrollantens tjek). Udvikleren skal ikke ændre koden, men rette rapporten: (a) minkoebmands fald (611,5 → 564 kr i 2+2) skyldes den nye Frikadeller-ret (75 kr), ikke de fjernede andretter; (b) 6 retter slettes, ikke 5 (også spar-10 'Helstegt and', fejlkoblet til 300 g andebryst); (c) tabel med antal retter og linjer på indkøbslisten for alle 9 butikker (kontrollantens tal: retter bilka 83→81, spar 73→71, minkoebmand 41→40; linjer minkoebmand 24→28). Nyt om data efter uge 48 (rema, lidl): 18 ingredienser uden `ty` hos hver; rema mangler billede på 32 retter og lidl på 36 (billedhandlingen tager dem). Tag tallene med i en senere gren, ikke i denne.
  Opfølgning (samme tema, eget lille krav bagefter): `byg_retter.py` afviser en kobling, hvor tilbuddets mængde er under 20 % af ingrediensens (ellers skriver tilbudsrutinen de samme fejl som B80/X17/P94 igen), og tilbudsrutinen tjekker 'over 450 kr' og 'mindst 40 retter' før udgivelse, så main ikke bliver rød af en ny avis.
  Accept: (1) kontrollens advarsler om disse punkter er væk, (2) ingen ret på forsiden koster over 450 kr, (3) indkøbslisten viser kun den vare, retten bruger, for de rettede ingredienser.
  Ikke-mål: ændre `tilbudVariant()`.
- [x] [UX] [A] Søg i "Vælg selv" (ROADMAP 10; Ejer 2026-11-22) (SLÅET SAMMEN 2026-11-22 af kontrollanten: ai/2026-11-22-soeg-vaelg-selv, 8ea3f25 (lineær); før/efter for 9 butikker genskabt af kontrollanten (identisk). Opfølgning: "kartoffel" finder ikke "kartofler", dobbelt "Din uge"-overskrift, søgetesten kører ikke uden node-Playwright; se ai/rapporter/2026-11-22-kontrol.md, kørsel 2)
  Krav: på siden med alle retter kan man skrive i et søgefelt (fx "kylling" eller "pasta") og straks se kun de retter, hvis navn eller ingredienser passer; ét tryk rydder søgningen.
  Hvorfor: listen er meget lang på telefon (ROADMAP: ca. 63.000 px); at finde en bestemt ret uden søgning er det, der får folk til at give op.
  Accept: (1) søgefeltet er synligt øverst uden at scrolle på 390 px, og tryk-fladen er mindst 44 px; (2) søgning på ret og på ingrediens, uden at skelne store/små bogstaver og med æ/ø/å; (3) 0 træffere giver en venlig besked og et tryk, der rydder søgningen; (4) en valgt ret forsvinder aldrig fra madplanen, fordi den er filtreret væk; (5) priser, madplan og indkøbsliste er uændrede (regression og før/efter-tal for 9 butikker, selv om det er en visningsændring); (6) automatisk test i Chromium; (7) designfil fra UX-designeren først.
  Ikke-mål: ændre kategorierne eller ugeforslaget.

## Udført / udskudt (arkiv, ryddet 2026-11-22)
- [x] [TEST] [A] Browsertesten kan køres i skyen (Ejer 2026-11-17) (SLÅET SAMMEN 2026-11-18, 91d8dc5..3b28eb5, forsøg 2; gren ai/2026-11-17-browsertest-sky AFVIST forsøg 1 2026-11-17: node-reserven melder sidefejl som "IKKE KØRT" (exit 3 → kun advarsel); se kontrolrapporten)
  Krav: `sammenlign_browser.py` og `kontrol.py` kører Chromium-testen, hvor Chromium findes, i stedet for at springe den over med en advarsel.
  Hvorfor: `python -I` ser ikke Playwright; Ejeren måtte køre `sammenlign_side.js` via node for at efterprøve "Hvor handler du?". Ellers er "hele forsiden på én skærm" aldrig automatisk bevist.
  Accept: (1) kontrol.py siger ikke "IKKE kørt" i et miljø med /opt/pw-browsers (node-Playwright som reserve, `executablePath` til den installerede Chromium); (2) ved manglende Chromium er advarslen uændret; (3) kontrol.py BESTÅET.
  Ikke-mål: ændre testens målinger.
- [x] [UX] [A] Mobil: 'Om Måltidsjagten' og sidefod som tryk-flader (afløser delen af mobil-tryk-flader, der blev parkeret) (SLÅET SAMMEN 2026-11-18 af kontrollanten, 3104489, forsøg 2; accept (3) vurderet efter hensigt – Ejeren 2026-11-19: accept er omformuleret til 'intet sidefodselement under 44 px på 390 px' – opfølgningskrav kommer, når 'Hvor handler du?' er genindsendt; opfølgning: 'Om' 39 px på desktop, ubetingede hover-regler, sidefod_browser.py uden node-reserve) (gren ai/2026-11-17-sidefod-tryk-flader AFVIST forsøg 1 2026-11-17: opacity 0.9 tilbage ved åben/fokus, desktop-ikon løsrevet; accept (3) bør omformuleres – basis 23 forsvandt med tilbagerulningen, main er nu 33)
  Krav: alle links i sidefoden er mindst 44 px høje på 390 px.
  Hvorfor: 'Om Måltidsjagten' er 95 × 14 px og det sidste, som holdt tryk-flader afvist.
  Accept: (1) ingen sidefodslinks under 40 px højde; (2) 390 px uden vandret scroll; (3) browser_tjek viser færre små tryk-flader end 23.
  Ikke-mål: billeder (eget krav).

- [x] [UX] [H] Budget: "Højst X kr for ugen" (ROADMAP 3) (SLÅET SAMMEN 2026-11-16 af kontrollanten, f1c3024, forsøg 3; opfølgning: beskeden "600 kr – 1 kr over 600 kr" bør vise øre, designfilens chips er ikke bygget, et budget over ugens pris kan ændre ugen ved flere butikker) (gren ai/2026-11-16-budget AFVIST forsøg 1 2026-11-16: "billigste uge" efter Byt; AFVIST forsøg 2 2026-11-16: budget.js fejler i node – `sb is not defined`, kontrol.py rød; ét forsøg tilbage) (gren ai/2026-11-15-fravalg-budget PARKERET 2026-11-16 sammen med fravalg; budgetdelen er i orden – 8/9 butikker under 600 kr – og bør bygges som egen gren)
  Krav: brugeren kan skrive et ugebudget (fx 600 kr), og ugeforslaget holder sig under det, hvis det kan lade sig gøre; ellers fortæller siden ærligt, hvad den billigste mulighed koster.
  Hvorfor: familier tænker i kroner pr. uge, ikke i kroner pr. ret. Det er den funktion, konkurrenter fremhæver mest.
  Accept: (1) budgetfelt i husstandslinjen på forsiden, (2) ugeforslaget overholder budgettet i mindst 7 af 9 butikker ved 600 kr, (3) uopnåeligt budget giver en klar besked med billigste pris, (4) regressionstest uændret for brugere uden budget, (5) før/efter-tal for alle 9 butikker; (6) **grænsetilfælde** (Jonas 2026-11-16) testes for alle 9 butikker og 2+2, 2+0 og 1+0: budget præcis lig ugeprisen, 1 kr under og 1 kr over, meget lavt budget (1 kr og 50 kr), og ændring af familiestørrelse efter budgettet er tastet (budgettet bevares, ugen regnes igen for den nye husstand og følger stadig reglerne); (7) budgetfunktionen afhænger ikke af fravalg; (8) testene er automatiske og gentagelige: `scripts/tests/budget.js` (node, frossen datakopi) kører fra `kontrol.py`, og to kørsler giver samme resultat.
  Ikke-mål: ændre prisregler.
- [ ] [UX] [H] Motoren i trin: del `simFraButikker` op (Ejer 2026-11-16, fundet under sammenlign-butikker; IKKE påbegyndt, lav prioritet)
  Krav: én beregning af én uge kan i dag tage 60–280 ms i ét stræk (GC-pauser), også på main uden nye funktioner. Del den i trin med pause imellem uden at ændre resultatet.
  Accept: (1) regression.py, budget.js og sammenlign.js uændrede; (2) ingen opgave over 100 ms i sammenlign_browser.py over 5 kørsler; (3) før/efter-tal for alle 9 butikker.
- [x] [UX] [A] Gode tilbud-grupperne nederst på indkøbslisten (slået sammen 2026-11-21 af kontrollanten som H, forsøg 3, merge 10e1bd7; accept 1–3 målt af kontrollanten, 400 og 320 px i Chromium. Opfølgning: titel-felt fra tilbud.py, så varetypen ikke forsvinder ved afkortning; "Vis 1 flere" → "Vis 1 mere")
  Krav: gruppetekster er korte og viser det, man kan købe (højst ca. 40 tegn pr. vare), og listen er hurtig at skimme på mobil.
  Hvorfor: de lange gruppetekster ("A, B eller C") forvirrer i butikken.
  Accept: (1) ingen vare i grupperne har tekst over 45 tegn, (2) 400 px bredde uden vandret scroll, (3) designfil med valgt løsning.
  Ikke-mål: ændre hvilke tilbud der vælges.
- [x] [UX] [H] Indkøbsliste: tydelige rækker (slået sammen 2026-11-16 af kontrollanten, 8c2e4a7; alle fire accept målt af kontrollanten)
  Krav: hver vare på indkøbslisten er en tydelig række med varenavn, mængde og pris, og kan afkrydses med ét tryk på telefon i butikken.
  Hvorfor: listen er det, brugeren bruger i butikken; den skal kunne skimmes og afkrydses med én hånd.
  Accept: (1) tryk-flade mindst 44 px pr. række, (2) afkrydsning huskes ved genindlæsning, (3) summer og linjer uændrede: regressionstest og før/efter-tal for alle 9 butikker, (4) 360 px uden vandret scroll.
  Ikke-mål: ændre hvilke varer eller priser listen viser.

- [ ] [TEST] [A] Hold genererede filer ude af commits
  Krav: `scripts/_tjek_fund.json` (skrives af `tjek_opskrifter.py`) kommer i `.gitignore`.
  Hvorfor: den kom med i en commit ved et uheld 2026-11-15.
  Accept: (1) filen er ignoreret, (2) `git status` er ren efter en kørsel af `kontrol.py`.
  Ikke-mål: røre andre filer.
- [ ] [TEST] [A] Kontrollen opdager forældede og forældreløse opskriftssider (forslag fra kontrollanten)
  Krav: `kontrol.py` sammenligner Recipe-JSON-LD's ingredienser og trin med `opskrifter.json` og fejler på mapper i `opskrift/` uden en opskrift.
  Hvorfor: rød-hold 2026-11-15 viste, at en ændret opskrift uden ny kørsel af `byg_sider.py` og en forældreløs side begge giver BESTÅET.
  Accept: (1) ændret ingrediens uden genbygning giver FEJLET, (2) forældreløs mappe giver FEJLET, (3) slug-funktionen findes ét sted (importeres fra `byg_sider.py`).
  Ikke-mål: ændre siderne.
- [ ] [TEST] [A] Bedre fejltekst når regression.js crasher (forslag fra kontrollanten)
  Krav: `regression.py` viser selve fejlbeskeden (linjen med `FEJL:`) i stedet for stderr's sidste linje (`Node.js v…`).
  Hvorfor: ved en ødelagt fixtur 2026-11-15 sagde fejlen kun "Node.js v22.23.4".
  Accept: (1) en bevidst ødelagt fixtur giver en læsbar fejltekst, (2) kontrol.py er BESTÅET.
  Ikke-mål: ændre facit.

(udskudt lav prioritet 2026-11-22)
- [ ] [SEO] [A] Tjek næringsdata i opskrifterne (SEO/vækst 2026-11-19; hypotese)
  Krav: 5 opskriftssider angiver over 1000 kcal pr. portion (fx 1354 kcal for æbleflæsk). Udvikleren genberegner dem og retter beregningen eller teksten, så tallet er rimeligt og tydeligt mærket.
  Hvorfor: forkerte tal i `Recipe`-markup og på siden skader tilliden; det er uafklaret, om tallene er forkerte.
  Accept: (1) de 5 sider forklaret eller rettet med bevis (ingrediensliste, regnestykke), (2) kontrollen advarer ved over 1000 kcal pr. portion uden forklaring, (3) `kontrol.py` BESTÅET.
  Ikke-mål: ændre priser.
(udskudt lav prioritet 2026-11-22)
- [ ] [DATA] [H] Næring pr. voksen i Fitness
  Krav: kategorien Fitness regner næring pr. voksen i stedet for pr. gennemsnitsportion (børn spiser mindre).
  Hvorfor: tallene skal passe til, hvad en voksen faktisk spiser.
  Accept: (1) forklaret i teksten på siden, (2) regressionstest og før/efter-tal, (3) `naering.json` bygges med den nye regel.
  Ikke-mål: ændre andre kategorier.

