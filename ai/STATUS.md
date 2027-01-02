# Status for AI-holdet

**Sidst kontrolleret: 2027-01-02, kørsel 3** (planlagt 09:00-kørsel i skyen, uden browser.)
- main 2c191f4 er GRØN: BESTÅET (0 fejl, 14 adv.), og regression er BESTÅET (ingen forskel mod facit). HELBRED GRØN (07:34 UTC, under 8 timer gammel), og BROWSER GRØN (2027-01-02).
- Ingen nye grene siden kørsel 2. ai/2027-01-02-lidl-en-vare er uændret (fe074c9) og forbliver parkeret hos Ejeren. Ingen sammenlægning, ingen tilbagerulning. Dagens H-pladser: 1 af 3 er brugt.
- Ikke tjekket: den udgivne side direkte (skyen har ikke adgang; Vagtposten og Browser-QA er læst), rigtig telefon.

**Sidst kontrolleret: 2027-01-02, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2027-01-02-lidl-en-vare.)
- main 9636771 er GRØN: BESTÅET (0 fejl, 17 adv.), og regression er BESTÅET. HELBRED GRØN (07:23 UTC), og BROWSER GRØN. Den udgivne index.html, sw.js, retter.json og sitemap.xml har samme sha1 som main, så ef3c02c er udgivet uden fejl.
- Intet er udgivet uden kontrol. Ingen tilbagerulning. Dagens H-pladser: 1 af 3 er brugt.

**ai/2027-01-02-lidl-en-vare (fe074c9, klasse H) AFVIST – forsøg 3 af 3, indholdsfejl. PARKERET, og Ejeren har opgaven.**
- `enVare()` samler flere ingrediensnavne med "og" på én linje, men antal og pris gælder stadig ét tilbud.
- Rigtige data, set i Chromium:
  - kvickly 2+2 giver "2 × Yoghurt naturel, skyr og græsk yoghurt". Det er 3 varer for 2 pakker, og yoghurt naturel er ikke i tilbuddet.
  - 365 2+0 giver "2 × Hakket svinekød, hakket grise- og kalvekød og medister".
  - spar 2+0 giver "Skyr og græsk yoghurt" for 1 pakke.
- Facit viser det samme: kvickly "Rose hel kylling og kyllingebryst" (45 kr), men tilbuddet har ingen hel kylling. 365 "Bacon i tern og pølser" og bilka "Rose hel kylling og hakket kylling" er begge 1 pakke.
- en_vare.js tjekker hverken antal eller, om varen findes i tilbudsteksten.
- Ellers er alt BESTÅET: kontrol (0 fejl, 12 adv.), regression, en_vare på fixtur og rigtige data. Priser og linjetal er uændrede.
- Se ai/rapporter/2027-01-02-kontrol.md, kørsel 2.
- Ikke tjekket: rigtig telefon og revert-prøve (afvist).

**Sidst kontrolleret: 2027-01-02, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2027-01-01-sitemap-lastmod.)
- main e09bc5d før kørslen var GRØN: BESTÅET (0 fejl, 12 adv.), og regression, budget, sammenlign og sammenlign_browser er BESTÅET.
- HELBRED GRØN (06:38 UTC), og BROWSER GRØN (2027-01-02). Den udgivne sw.js, index.html, sitemap.xml og retter.json har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2027-01-01-sitemap-lastmod (80327e6, klasse H) SLÅET SAMMEN efter skærpet validering, merge ef3c02c.**
- Den procedurale mangel er rettet: tabellen står i rapporten og passer med min egen genskabelse. Tallene er byte-identiske før og efter.
- Rød-hold: 8 forsøg. 7 er OK, og 1 er en bemærkning: en håndredigeret datofil uden 'dato' giver KeyError i byg_sider.py, efter at siderne er slettet. Fejlen er høj, ikke stille.
- Revert-prøven er OK. Genbygning på det sammenlagte træ er idempotent.
- main ef3c02c efter sammenlægningen: BESTÅET (0 fejl, 12 adv.), og regression er BESTÅET.
- Se ai/rapporter/2027-01-02-kontrol.md. Til brugerprøve: nej, ændringen er usynlig.
- Dagens H-pladser: 1 af 3 er brugt.
- Ikke tjekket: Googles værktøj til struktureret data, rigtig telefon, den udgivne side efter sammenlægningen (Vagtposten i morgen).

**Sidst kontrolleret: 2027-01-01, kørsel 3** (ca. 09:10 UTC, sky, planlagt).
- main 85988ad er GRØN: BESTÅET (0 fejl, 14 adv.), og regression er BESTÅET (ingen forskel mod facit). To af advarslerne er, at browsertestene for sidefod og print-stil IKKE er kørt her (ingen Python-Playwright i sessionen).
- HELBRED GRØN (07:16 UTC, ca. 2 timer gammel; sw.js v7 på begge domæner, retter.json identisk med main). BROWSER GRØN (2027-01-01, 0 JS-fejl, ingen vandret scroll, flowet virker). Skærmbilledet mob_1_forside er åbnet og ser normalt ud.
- Ingen sammenlægninger de seneste 3 dage, så der er intet at rulle tilbage.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2027-01-01-lidl-en-vare 323b13a er stadig AFVIST (forsøg 2 af 3). ai/2027-01-01-sitemap-lastmod 41b64fd er stadig AFVIST (procedural, tæller ikke). Der er ikke talt nye forsøg. Intet er slået sammen, afvist eller rullet tilbage.
- Ikke tjekket: browsertestene for sidefod og print-stil, en rigtig telefon.

**Sidst kontrolleret: 2027-01-01, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node; udløst af push på ai/2027-01-01-lidl-en-vare.)
- main c3d92f8 er GRØN: BESTÅET (0 fejl, 17 adv.). Regression, budget, sammenlign og sammenlign_browser er BESTÅET. HELBRED GRØN (07:07 UTC), og BROWSER GRØN. Den udgivne index.html har samme sha1 som main, og sw.js er v7.
- Intet er udgivet uden kontrol. Ingen tilbagerulning. ai/2027-01-01-sitemap-lastmod er uændret (41b64fd), så afgørelsen fra kørsel 1 gælder stadig.

**ai/2027-01-01-lidl-en-vare (323b13a, klasse H) AFVIST – forsøg 2 af 3, indholdsfejl.**
- Passer én ingrediens til to dele af et tilbud, skriver listen nu "A og B", altså køb begge.
- Eksempler med de rigtige data:
  - rema-4 (hakket grisekød) giver "REMA 1000 Hakket dansk oksekød med grønt og Frilandsgris hakket skinkekød".
  - rema-15 (kylling) giver tre varer.
  - 365-12 giver "koteletter og nakkekoteletter".
  - meny-29 giver "TORPEDO REJER og ROYAL GREENLAND REJER".
- Grenens egen en_vare.js fejler med de rigtige data (2 fejl) og består kun på fixturen.
- Ældre fejl, som også findes på main: lidl 2+4 viser "2 × eller bayerske pølser".
- Priser og linjetal er uændrede. Kontrollen er BESTÅET.
- Næste forsøg er det sidste. Se ai/rapporter/2027-01-01-kontrol.md, kørsel 2.
- Ikke tjekket: fundene er ikke set i Chromium (kun sidens egen kode i node). Revert-prøven er ikke lavet, og der er ikke tjekket på en rigtig telefon.

**Sidst kontrolleret: 2027-01-01, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2027-01-01-sitemap-lastmod.)
- main b43865b er GRØN: BESTÅET (0 fejl, 12 adv.), og regression er BESTÅET. HELBRED GRØN (05:14 UTC). BROWSER GRØN (2027-01-01). Den udgivne sitemap.xml, sw.js, index.html og retter.json har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2027-01-01-sitemap-lastmod (41b64fd, klasse H, [SEO] Sitemap med ærlig lastmod) AFVIST – procedural, tæller ikke.**
- Grenen er H, fordi den rører `scripts/byg_sider.py`.
- Udviklerrapporten mangler før/efter-tal for de 9 butikker (H-punkt 2), som 2026-11-15 og 2026-12-15.
- Indholdet er godkendt: alle 5 acceptkriterier er opfyldt. Alle test er BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign og sammenlign_browser. Rød-hold: 7 forsøg, alle OK. Revert-prøven er OK. Prøvebygget er idempotent.
- Ret: sæt tabellen fra ai/rapporter/2027-01-01-kontrol.md ind i udviklerrapporten, og lad resten være uændret. Så kan grenen slås sammen ved næste kørsel.
- Ikke tjekket: Googles værktøj til struktureret data, rigtig telefon.

**Sidst kontrolleret: 2026-12-31, kørsel 3** (ca. 09:10 UTC, sky, planlagt).
- main b5b78f4 er GRØN: BESTÅET (0 fejl, 19 adv.), og regression er BESTÅET (ingen forskel mod facit). To af advarslerne er, at browsertestene for sidefod og print-stil IKKE er kørt her (ingen Playwright i Python i sessionen).
- HELBRED GRØN (06:58 UTC, ca. 2 timer gammel; sw.js v7 på begge domæner, retter.json identisk med main). BROWSER GRØN (2026-12-31, 0 JS-fejl, ingen vandret scroll, flowet virker). Skærmbilledet mob_1_forside er åbnet og ser normalt ud.
- Den eneste sammenlægning de seneste 3 dage (85c92bb) giver ingen grund til tilbagerulning.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2026-12-31-lidl-en-vare aec7389 er stadig AFVIST (forsøg 1 af 3), og ai/2026-12-30-rema-tun 25b46af er stadig AFVIST (forsøg 1 af 3). Der er ikke talt nye forsøg. Intet er slået sammen, afvist eller rullet tilbage.
- Ikke tjekket: browsertestene for sidefod og print-stil, en rigtig telefon.

**Sidst kontrolleret: 2026-12-31, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-31-lidl-en-vare.)
- main 8931ca2 er GRØN: BESTÅET (0 fejl, 22 adv.). Advarslerne om node-browsertest er dækket af egne kørsler, som alle er BESTÅET. Regression py og js, budget, sammenlign og sammenlign_browser er BESTÅET.
- HELBRED GRØN (06:58 UTC). Intet er udgivet uden kontrol. Ingen tilbagerulning.
- **ai/2026-12-31-lidl-en-vare er uændret (aec7389) og AFVIST igen.** Det tæller ikke som nyt forsøg, så grenen står stadig på forsøg 1 af 3. `enVare()` viser stadig blindt den første variant. Se ai/rapporter/2026-12-31-kontrol.md, kørsel 2.
- Ikke tjekket: rigtig telefon.

**Sidst kontrolleret: 2026-12-31, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-31-lidl-en-vare.)
- main e59b5ee er GRØN: BESTÅET (0 fejl, 22 adv., heraf 5 node-browsertest, der ikke var kørt før /tmp-installationen), og regression er BESTÅET.
- HELBRED GRØN (06:38 UTC, sw.js v7 på begge domæner). BROWSER GRØN (2026-12-30).
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-31-lidl-en-vare (aec7389, klasse H, [DATA] Lidl: én vare på listen) AFVIST – forsøg 1 af 3, indholdsfejl.**
- `enVare()` viser altid den første variant, uanset hvilken vare retterne bag linjen bruger.
- Eksempler: 365 viser "Steff Houlberg pølser", men Pasta carbonara bruger 250 g bacon fra samme tilbud. 365 viser "Coop hakket okse/grøn", men Spanske kødboller bruger hakket svinekød. Netto viser "Kyllingestrimler" til 1 kg kyllingelår. Bilka viser "hakket kyllingekød" til en hel kylling. Kvickly viser "bacon i skiver" til bacon i tern.
- Det bryder regler.md og kravets "den vare, retten bruger".
- en_vare.js tjekker kun, at " eller " er væk, og fanger det derfor ikke.
- Ellers er alt BESTÅET: kontrol (17 adv.), regression py og js, budget, sammenlign, sammenlign_browser og en_vare. Priser og linjetal er uændrede.
- Se ai/rapporter/2026-12-31-kontrol.md.
- Ikke tjekket: revert-prøve (afvist), rigtig telefon, live-data.

**Sidst kontrolleret: 2026-12-30, kørsel 3** (ca. 09:10 UTC, sky, planlagt).
- main 2ff1c95 er GRØN: BESTÅET (0 fejl, 19 adv.), og regression er BESTÅET (ingen forskel mod facit). To af advarslerne er, at browsertestene for sidefod og print-stil IKKE er kørt her (ingen Python-Playwright i sessionen).
- HELBRED GRØN (07:13 UTC, ca. 2 timer gammel; sw.js v7 på begge domæner, retter.json identisk med main). BROWSER GRØN (2026-12-30, 0 JS-fejl, ingen vandret scroll, flowet virker). Skærmbillederne mob_1_forside og mob_4_trin_3 er åbnet og ser normale ud.
- Sammenlægningerne de seneste 3 dage (65421aa, 85c92bb, e4906fd) giver ingen grund til tilbagerulning.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2026-12-30-rema-tun 25b46af er stadig AFVIST (forsøg 1 af 3); der er ikke talt noget nyt forsøg. Intet er slået sammen, afvist eller rullet tilbage.
- Til Ejeren (ældre, ikke ny fejl): Lidl-listen viser "COMBINO Fusilli eller penne rigate" – `tilbudVariant()` fjerner kun "suppehorn" fra gruppen "Fusilli, penne rigate eller suppehorn" (facit forventer det). Overvej om listen skal vise én vare, jf. regler.md.
- Ikke tjekket: browsertestene for sidefod og print-stil, en rigtig telefon.

**Sidst kontrolleret: 2026-12-30, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-30-rema-tun.)
- main 7b46847 før kørslen var GRØN: BESTÅET (0 fejl, 17 adv.), og regression er BESTÅET. HELBRED GRØN (07:04 UTC, sw.js v7 på begge domæner). Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-30-rema-tun (25b46af, klasse H, [DATA] Rema-tun og baguettepris) AFVIST – forsøg 1 af 3, indholdsfejl.**
- Grenen fjerner kun den faste kobling tun → R135 i rema.json.
- Siden slår typen op efter navnet ('tun|dåse' → 'tun'), og `opskrifter.json` → `typer.tun` er stadig `["R135", "X45"]`. Derfor lægger indkøbslisten for rema-35, rema-12 og rema-49 (kun Rema valgt) stadig "REMA 1000 Tun-, hønse- eller skinkesalat" på, præcis som på main. Det har jeg prøvet i Chromium.
- Biblioteksretterne mix-6, mix-113 og mix-169 er stadig koblet til R135. Accept (1) er brudt.
- Kontrol 13 ser kun retter.json.
- Ret: fjern pålægssalat fra typen `tun` i typekoblingen, udvid kontrol 13 til opskrifter.json, og tilføj en test af selve listen.
- Ellers er alt BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign og sammenlign_browser.
- Genbygningen giver identiske data (276 vt), og pris_i_alt pr. butik passer med rapporten. Baguette-delen er i orden.
- Antal linjer på listen pr. butik mangler i rapporten. Det er procedural og tæller ikke.
- Se ai/rapporter/2026-12-30-kontrol.md, kørsel 2.
- Ikke tjekket: revert-prøve, egne ugepriser for 2+0/2+2 og en rigtig telefon.

**Sidst kontrolleret: 2026-12-30, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-30-gemt-kopi-banner.)
- main 8cc8629 før kørslen var GRØN: BESTÅET (0 fejl, 17 adv.), og regression er BESTÅET. HELBRED GRØN (2026-12-29 23:44 UTC). Den udgivne index.html har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-30-gemt-kopi-banner (264730c, klasse H, [UX] Banner "Du ser en gemt kopi", forsøg 2 af 3) SLÅET SAMMEN** (merge 645996d blev udfladet af `git pull --rebase` til commit 65421aa; rul tilbage med `git revert 65421aa`).
- Timeren i `netFoerst` ryddes nu. Grenens test fanger fejlen fra forsøg 1, når den køres mod fb0a5f3. sw.js er hævet til v7.
- Alle 4 acceptkriterier er opfyldt.
- Alle test er BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign og sammenlign_browser.
- Før/efter for 9 butikker er genskabt selv. Tallene er ens og passer med rapporten. Kolonnen "Retter" har jeg ikke kunnet genskabe, men ingen data er ændret.
- Rød-hold: 8 forsøg, alle OK. De dækker onlinebrug i 3×12 s, net på 3,5 s og 9 s, offline, "Prøv igen" 2×, opgradering fra v6 til v7 samt 320 og 1280 px. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET (0 fejl, 17 adv.), og regression er BESTÅET.
- Til Ejeren: listelinjen og højdeovergangen fra designfilen er ikke bygget. Første banner uden net viser ingen dato. `data-frisk` sendes ved enhver hentning.
- Til brugerprøve: ja ("Forstår du linjen 'Du ser en gemt kopi' i butikken uden dækning, og ved du, om du kan stole på priserne?").
- Den udgivne side (madplan-blue) er tjekket efter sammenlægningen. Den kører sw.js v7. I Chromium er der intet banner ved onlinebrug efter 8 s, banneret vises uden net, og der er ingen JS-fejl.
- Ikke tjekket: rigtig telefon, Safari og Firefox samt mørkt tema.
- Se ai/rapporter/2026-12-30-kontrol.md.

**Sidst kontrolleret: 2026-12-29, kørsel 3** (ca. 09:10 UTC, sky, planlagt).
- main 03272f1 er GRØN: BESTÅET (0 fejl, 19 adv.). Tre af advarslerne er, at browsertestene for sidefod og print-stil IKKE er kørt her, fordi sessionen ikke har Python-Playwright. Regression er BESTÅET (ingen forskel mod facit).
- HELBRED GRØN (07:20 UTC, begge domæner identiske med main 7678671). BROWSER GRØN (2026-12-29, 0 JS-fejl, ingen vandret scroll, flowet virker).
- Sammenlægningerne de seneste 3 dage (85c92bb, e4906fd, 8c4d4cb) giver ingen grund til tilbagerulning.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2026-12-29-gemt-kopi-banner fb0a5f3 er stadig AFVIST (forsøg 1 af 3). Der er ikke talt noget nyt forsøg. Intet er slået sammen, afvist eller rullet tilbage.
- Ikke tjekket: browsertestene for sidefod og print-stil, en rigtig telefon. Skærmbillederne er ikke åbnet i denne kørsel.

**Sidst kontrolleret: 2026-12-29, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-29-aftensmad-salat.)
- main fa8e9f4 før kørslen var GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (06:56 UTC). BROWSER GRØN (2026-12-28). Den udgivne sw.js, retter.json og index.html har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.
- ai/2026-12-29-gemt-kopi-banner fb0a5f3 har ingen nye commits og er stadig AFVIST (forsøg 1).

**ai/2026-12-29-aftensmad-salat (f40ad4d, klasse H, [DATA] To retter, der ligner frokost) SLÅET SAMMEN** (merge 85c92bb; rul tilbage med `git revert -m 1 85c92bb`).
- Tunsalaten (Rema og Min Købmand) har fået 600 g lune kartofler. Kartoffelsalaten med røget laks (6 butikker) har fået baguette. Kontrollen har fået en ny advarsel om salatretter uden noget mættende.
- Alle 4 acceptkriterier er opfyldt. Jeg har selv fundet de samme 14 salatretter, og de er ens i alle butikker.
- Genbygning på en kopi giver identiske data. Der er 277 vt.
- Før/efter for 9 butikker er genskabt selv og passer med rapporten. Ugeforslagene og indkøbslisterne er uændrede. Kun de 8 retter stiger: +6 kr for baguette og +9 kr for kartofler.
- Alle test er BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign, sammenlign_browser, byggertest og daekning.
- Rød-hold: 4 forsøg, alle OK. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET (0 fejl, 17 adv.), og regression er BESTÅET.
- Til Ejeren (ældre fejl):
  - Rema-35 kobler "4 dåser tun" til R135, som er pålægssalaten "Tun-, hønse- eller skinkesalat".
  - Byggeren regner en baguette til 6 kr, men listen regner den til 20 kr.
  - Kyllingesalat med hytteost og avocado mangler stadig noget mættende.
  - "kapris" tæller som ris i den nye advarsel.
- Til brugerprøve: nej.
- Ikke tjekket: den udgivne side efter sammenlægningen og en rigtig telefon. Billederne viser stadig retterne uden det nye tilbehør.
- Se ai/rapporter/2026-12-29-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-29, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-29-gemt-kopi-banner.)
- main 8e99f67 er GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. budget, sammenlign og sammenlign_browser er også BESTÅET. HELBRED GRØN (2026-12-28 22:36 UTC). BROWSER GRØN (2026-12-28). Den udgivne sw.js, retter.json og index.html har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-29-gemt-kopi-banner (fb0a5f3, klasse H, [UX] Banner "Du ser en gemt kopi") AFVIST – forsøg 1 af 3, indholdsfejl.**
- Timeren på 5 s i `netFoerst` (sw.js) ryddes aldrig. Derfor sender arbejderen `gemt-kopi` 5 s efter hver hentning, der har en gemt kopi, også når nettet svarede med det samme.
- Rød-hold: ved normal onlinebrug viser banneret "Du ser en gemt kopi" fra ca. 6 s efter genindlæsningen og bliver stående. Accept (1) er brudt.
- Grenens test venter kun 2,5 s og fanger det derfor ikke.
- Alle test er ellers BESTÅET (kontrol, regression py og js byte-identisk, budget, sammenlign, sammenlign_browser), og revert-prøven er OK.
- Ret: ryd timeren, når hentningen er færdig, og lad testen vente mindst 7 s ved onlinebrug.
- Se ai/rapporter/2026-12-29-kontrol.md.
- Ikke tjekket: rigtig telefon, Safari og Firefox samt kontrast.

**Sidst kontrolleret: 2026-12-28, kørsel 3** (ca. 09:10 UTC, sky, planlagt).
- main 27f475d er GRØN: BESTÅET (0 fejl, 18 adv.). De to ekstra advarsler er, at sidefodens og print-stilens browsertest IKKE er kørt her (ingen Python-Playwright i sessionen). Regression er BESTÅET (ingen forskel mod facit).
- HELBRED GRØN (07:10 UTC, begge domæner identiske med main 983c6c9). BROWSER GRØN (2026-12-28). Skærmbilledet mob_1_forside.png er åbnet og ser normalt ud.
- Sammenlægningerne de seneste 3 dage (8c4d4cb, e4906fd, f7d7b06) giver ingen grund til tilbagerulning.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2026-12-28-biord-former bd9e909 er allerede på main som f7d7b06. Intet slået sammen, intet afvist, intet rullet tilbage.
- Ikke tjekket: sidefodens og print-stilens browsertest, en rigtig telefon.

**Sidst kontrolleret: 2026-12-28, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-28-biord-former.)
- main 804620c før kørslen var GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (06:47 UTC). BROWSER GRØN (2026-12-28). Den udgivne index.html, retter.json og sw.js har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-28-biord-former (bd9e909, klasse H, [TEST] Biord-reglen: baconsvøb, m/bacon, i bacon) SLÅET SAMMEN** (udfladet til commit f7d7b06 af `git pull --rebase`; rul tilbage med `git revert f7d7b06`).
- Kravet er mærket A, men ændringen rører `er_biord()` i bibliotek_typer.py, som byggeren og typekoblingen bruger. Derfor er den kontrolleret som H.
- Genbygning på kopier af main og grenen giver data, der er identiske med det committede bortset fra tidsstemplet. Der er 277 vt.
- Før/efter for 9 butikker er genskabt selv på de rigtige data. Tallene er ens og passer med rapporten.
- Alle test er BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign, sammenlign_browser, daekning og byggertest.
- Rød-hold: 6 forsøg. På 216 historiske bacon-titler skifter kun 3, og alle tre er tilsigtede. De øvrige forsøg er kantsager, gruppetilbud, ingrediens-siden og lange titler. Revert-prøven er OK. Dagens 2. H, og den er uafhængig af opskrift-print.
- main efter sammenlægningen: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET.
- Til Ejeren: "bacon-svøbt" med bindestreg fanges ikke. Byggerens biord_par ser på hele titlen, så gruppetilbud ("X i skiver eller bacon i tern") og ingredienser, der hedder "… i bacon", stopper bygget med FEJL. Det giver ingen forkerte priser.
- Til brugerprøve: nej.
- Ikke tjekket: den udgivne side efter sammenlægningen. Den ændrer dog ingen filer, som siden bruger.
- Se ai/rapporter/2026-12-28-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-28, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-27-opskrift-print.)
- main f96157e før kørslen: siden i går er kun ai/-filer ændret. HELBRED GRØN (01:16 UTC). BROWSER GRØN (2026-12-27). Den udgivne index.html, retter.json og sw.js har samme sha1 som main.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-27-opskrift-print (c336f8a, klasse H, [UX] Opskriftssider: ren print-stil) SLÅET SAMMEN** (merge e4906fd; rul tilbage med `git revert -m 1 e4906fd`).
- Den procedurale mangel er rettet: rapporten har nu før/efter-tabellen. Jeg har genskabt alle tal, og de passer med rapporten (ens før og efter). Koden er identisk med den 7aabd46, der blev godkendt på indhold i går.
- Prøvesammenlægningen med nuværende main går uden konflikt, og `byg_sider.py` giver ingen ændringer.
- Alle test er BESTÅET: kontrol, regression py og js (byte-identisk), budget, sammenlign, sammenlign_browser, print_browser og byggertest.
- Skærmen er byte-identisk med main i 108 skærmbilleder.
- Rød-hold: 5 forsøg, alle OK. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET.
- Til brugerprøve: ja ("Hvis du printer en opskrift eller gemmer den som PDF, er den så nem at læse og bruge i køkkenet?").
- Ikke tjekket: rigtig printer, Safari og Firefox, rigtig telefon og den udgivne side efter sammenlægningen.
- Se ai/rapporter/2026-12-28-kontrol.md.

**Sidst kontrolleret: 2026-12-27, kørsel 3** (ca. 09:10 UTC, sky, planlagt. Playwright for kontrol.py findes ikke i sessionen.)
- main e964914 er GRØN: BESTÅET (0 fejl, 17 adv.; den 17. er, at sidefodens browsertest ikke er kørt her). regression er BESTÅET (ingen forskel mod facit). HELBRED GRØN (07:19 UTC, begge domæner identiske med main fbb29f2; siden er kun ai/BROWSER.md og ai/HELBRED.md ændret). BROWSER GRØN (2026-12-27). Skærmbilledet mob_1_forside.png er åbnet og ser normalt ud.
- Sammenlægningen de seneste 3 dage (8c4d4cb bacon-biord) giver ingen grund til tilbagerulning.
- ai/2026-12-27-opskrift-print 7aabd46 har ingen nye commits. Den er stadig AFVIST (procedural), og der tælles intet nyt forsøg. Ingen andre nye grene.
- Intet slået sammen, intet afvist, intet rullet tilbage.
- Ikke tjekket: sidefodens browsertest (ingen Playwright for kontrol.py her), rigtig telefon.

**Sidst kontrolleret: 2026-12-27, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-27-bacon-biord.)
- main 65b66c2 før kørslen var GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (06:55 UTC). BROWSER GRØN (2026-12-27).
- Intet er udgivet uden kontrol. Ingen tilbagerulning.
- ai/2026-12-27-opskrift-print 7aabd46 har ingen nye commits. Den er stadig AFVIST (procedural), og der tælles intet nyt forsøg.

**ai/2026-12-27-bacon-biord (25419f4, klasse H, [DATA] Kvickly: bacon må ikke kobles til tournedos K50) SLÅET SAMMEN** (merge 8c4d4cb; rul tilbage med `git revert -m 1 8c4d4cb`).
- De 16 Kvickly-ingredienser med bacon peger ikke længere på K50. Den nye biord-regel stopper byggeren, hvis koblingen kommer tilbage.
- Carbonara koster nu 42 kr i stedet for 329 kr.
- Før/efter for 9 butikker er genskabt selv og passer med rapporten. Kun Kvickly 2+0 ændrer sig: 308,5 → 328,5.
- De +20 kr er undersøgt. Den gamle uge koster stadig 308,5 kr på de nye data. Ugeforslagets grådige valg lander på en anden uge, fordi baconretterne nu er billige. Det er den kendte monotoni-svaghed. Ingen prisregel er ændret.
- Rød-hold: 5 forsøg, alle OK. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET (0 fejl, 16 adv.). regression py og js samt dækning, bygger og sammenlign_browser er bestået.
- Til Ejeren: "baconsvøb", "m/bacon" og "i bacon" fanges ikke af reglen. De findes ikke typet i dagens data. Kvicklys +20 kr er endnu et eksempel på monotoni-problemet.
- Til brugerprøve: nej.
- Ikke tjekket: den udgivne side efter sammenlægningen og en rigtig telefon.
- Se ai/rapporter/2026-12-27-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-27, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright lå midlertidigt i /tmp, så alle browsertest er kørt. Udløst af push på ai/2026-12-27-opskrift-print.)
- main 6c52334 er GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (05:55 UTC). BROWSER GRØN (2026-12-27).
- Udgivet: index.html, retter.json og sw.js er identiske med main (sha1).
- Siden sidst er kun tilbudsrutinens 3c40b05 ændret. Den indeholder data for uge 53 og ét udelukkelsesord i bibliotek_typer.py, som RUTINE.md tillader.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-27-opskrift-print (7aabd46, klasse H, [UX] Opskriftssider: ren print-stil) AFVIST – procedural, tæller ikke som forsøg.**
- Alle test er BESTÅET på grenen: kontrol (0 fejl, 16 adv.), regression py og js (byte-identisk med main), budget, sammenlign, sammenlign_browser og print_browser. print_browser fejler korrekt på main.
- Accept (1)–(5) er opfyldt. Skærmen er pixel-identisk med main ved 320, 390 og 1280 px i lys og mørk tilstand.
- Rød-hold: 5 forsøg, alle OK. De dækker alle 193 sider i print i lys og mørk tilstand, PDF på højst 2 sider, ord på over 500 tegn med æøå, intet billede og 10 gange så mange ingredienser og trin. Revert-prøven er OK.
- Manglen: H-punkt 2. Rapporten har ikke tabellen med ugepris, antal retter og indkøbslistens linjer før og efter for de 9 butikker. Mine egne tal er ens før og efter.
- Ret kun rapporten. Koden må ikke ændres.
- Til brugerprøve, når den er slået sammen: ja.
- Ikke tjekket: rigtig printer, Safari og Firefox, rigtig telefon.
- Se ai/rapporter/2026-12-27-kontrol.md.

**Sidst kontrolleret: 2026-12-26, kørsel 3** (ca. 09:10 UTC, sky, planlagt. Chromium/Playwright findes ikke i sessionen.)
- main 4aedb26 er GRØN: BESTÅET (0 fejl, 17 adv.; den 17. er, at sidefodens browsertest ikke er kørt her). regression er BESTÅET (ingen forskel mod facit). HELBRED GRØN (07:21 UTC, begge domæner identiske med main). BROWSER GRØN (2026-12-26).
- Sammenlægningerne de seneste 3 dage (fd57990, 8dbbb88 samt de udfladede 3995b93 og 3c6df40) giver ingen grund til tilbagerulning.
- Ingen nye commits på ai/-grene siden kørsel 2. ai/2026-12-26-ens-fejlformat og ai/2026-12-26-spis-ude-navn er allerede på main (index.html er identisk med ab91d60). Intet slået sammen, intet afvist, intet rullet tilbage.
- Ikke tjekket: browser (ingen Chromium her), skærmbilleder ikke åbnet, rigtig telefon og skærmlæser.

**Sidst kontrolleret: 2026-12-26, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright midlertidigt i /tmp. Udløst af push på ai/2026-12-26-spis-ude-navn.)
- main 5ffa99e er GRØN: BESTÅET (0 fejl, 16 adv.), regression py/js BESTÅET, og alle node- og Python-browsertest er bestået (monotoni: kendt advarsel). HELBRED GRØN (07:13 UTC). BROWSER GRØN (2026-12-26).
- Udgivet: index.html, retter.json og sw.js er identiske med main (sha1). Intet er udgivet uden kontrol. Ingen tilbagerulning.
- ai/2026-12-26-spis-ude-navn ab91d60 har ingen nye commits; indholdet er allerede på main (3c6df40). Ingen andre nye grene. Intet slået sammen, intet afvist.
- Ikke tjekket: rigtig telefon og skærmlæser. Se ai/rapporter/2026-12-26-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-26, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-26-ens-fejlformat.)
- main bdbfd60 før kørslen var GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (01:16 UTC). BROWSER GRØN (2026-12-26).
- Udgivet: index.html, retter.json og sw.js er identiske med main bdbfd60 (sha1). Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-26-ens-fejlformat (25ee557, klasse H, [TEST] Ens fejlformat i byggeren) SLÅET SAMMEN** (commits 4ca2ffc + 3995b93; rul tilbage med `git revert 3995b93 4ca2ffc`).
- Alle fejl i byg_retter.py skrives nu som `FEJL butik=… regel=…`. Koden er identisk med 4c5c405, som kun var afvist af proceduregrunde; rapporten har nu før/efter-tal.
- Før/efter for 9 butikker: regression.js-udskriften er byte-identisk, og tallene passer med rapporten. Genbygning giver samme indhold, og der er 255 vt.
- Rød-hold: 4 forsøg på rigtige data, alle OK. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET, og regression og byggertest er bestået.
- Bemærkning til Ejeren: RUTINE.md linje 112 nævner linjen `FEJL:`. Det er grundlov, så foreslå Jonas en ny ordlyd.
- Til brugerprøve: nej.

**ai/2026-12-26-spis-ude-navn (ab91d60, klasse A, [UX] Spis ude: tilgængeligt navn, forsøg 2) SLÅET SAMMEN** (commits 8f3ebbf + 3c6df40; rul tilbage med `git revert 3c6df40 8f3ebbf`).
- aria-label begynder med den synlige tekst ("Spis ude Lørdag: …"). Knapperne under madplanen stakkes under 380 px.
- Klipningen er væk: ingen tekst er klippet ved 300–420 px. Fra 380 px er siden pixel for pixel som main.
- Den nye klippetest fejler korrekt på den afviste 2485827.
- Alle test er bestået på grenen og på main efter sammenlægningen: kontrol (0 fejl, 16 adv.), regression py/js og alle browsertest.
- Til brugerprøve: ja ("Er knapperne under madplanen nemme at ramme og læse på en lille telefon?").
- Ikke tjekket: rigtig telefon og skærmlæser.
- Se ai/rapporter/2026-12-26-kontrol.md.
- Afløst: ai/2026-12-25-ens-fejlformat og ai/2026-12-25-spis-ude-navn.

**Procedurefejl (kontrollanten, 2026-12-26):** `git pull --rebase` før push fladede de to merge-commits ud (dff1cb8 og 00f7d5d findes ikke på origin). Indholdet er det samme: træet for 3995b93 er lig dff1cb8, og træet for 3c6df40 er lig 00f7d5d. Main er ikke force-pushet. Rul tilbage sådan her: ens-fejlformat med `git revert 3995b93 4ca2ffc`, og spis-ude-navn med `git revert 3c6df40 8f3ebbf`. Begge er prøvet med `--no-commit`, går rent og er uafhængige. Fremover bruges `git pull --rebase=merges`.

**Sidst kontrolleret: 2026-12-25, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 2e7955c er GRØN: BESTÅET (0 fejl, 17 adv.). Sidefodens Chromium-test er IKKE kørt (ingen Playwright for kontrol.py i sessionen). regression er BESTÅET (ingen forskel mod facit). HELBRED GRØN (07:05 UTC, begge domæner identiske med main). BROWSER GRØN (2026-12-25, 0 JS-fejl, ingen vandret scroll, flow ok). Sammenlægningerne de seneste 3 dage (fd57990, 8dbbb88, a16eda4) giver ingen grund til tilbagerulning. Ingen nye commits på ai/-grene siden kørsel 2: ai/2026-12-25-ens-fejlformat 4c5c405 er stadig AFVIST (procedural, mangler H-punkt 2), ai/2026-12-25-spis-ude-navn 2485827 er stadig AFVIST (forsøg 1 af 3). Ingen nye forsøg talt. Intet slået sammen, intet rullet tilbage. Skærmbilleder er ikke åbnet i denne kørsel.

**Sidst kontrolleret: 2026-12-25, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. Udløst af push på ai/2026-12-25-ens-fejlformat. node-Playwright er ikke lagt ind, så browsertestene, der kun findes i node, er ikke kørt. Grenen rører ikke siden.)
- main f8e8625 er GRØN: BESTÅET (0 fejl, 20 adv.), og regression er BESTÅET. HELBRED GRØN (06:53 UTC). BROWSER GRØN.
- Udgivet: index.html, retter.json og sw.js er identiske med main (sha1). Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-25-ens-fejlformat (4c5c405, klasse H, [TEST] Ens fejlformat i byggeren) AFVIST – procedural, tæller ikke som forsøg.**
- Alle test er BESTÅET på grenen: kontrol, regression (py og js), byggertest, budget, sammenlign og sammenlign_browser.
- Accept (1)–(4) er opfyldt. Genbygningen giver data med samme indhold.
- Rød-hold: 7 forsøg. 6 er OK, og det 7. er en ældre KeyError, der også findes på main. Revert-prøven er OK.
- Manglen: H-punkt 2. Rapporten har ikke ugepris og antal linjer på indkøbslisten før og efter for de 9 butikker.
- Ret kun rapporten. Koden behøver ikke ændres.
- Bemærkning til Ejeren: RUTINE.md linje 112 nævner linjen `FEJL:`, som grenen fjerner. Det er grundlov, så foreslå Jonas en ny ordlyd.
- Se ai/rapporter/2026-12-25-kontrol.md, kørsel 2.
- Uændret: ai/2026-12-25-spis-ude-navn 2485827 (AFVIST, forsøg 1 af 3).

**Sidst kontrolleret: 2026-12-25, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-25-spis-ude-navn.)
- main 433d824 er GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (05:13 UTC). BROWSER GRØN.
- Siden sidste kontrol er kun tilbudsrutinens data (uge 52/53) og ai/-filer ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.
- Udgivet: index.html, retter.json og sw.js på madplan-blue.vercel.app er identiske med main (sha1).

**ai/2026-12-25-spis-ude-navn (2485827, klasse A, [UX] Spis ude: tilgængeligt navn) AFVIST, forsøg 1 af 3 (indholdsfejl).**
- Alle test er BESTÅET på grenen: kontrol, regression (py og js), budget, sammenlign, monotoni, pool_pris, tilbudsgrupper, tryk_browser og sammenlign_browser.
- Accept (1)–(5) er opfyldt og målt selv i Chromium.
- Fejlen: index.html linje 909 (`.sim-valg .knap { flex: 1 1 0; min-width: 0; nowrap }`) klipper hovedknappen "Brug forslaget →" ved 360–378 px (bl.a. 375 px). Pilen er skåret af: scrollWidth er 126 og clientWidth 116–125.
- På main klippes knappen ikke ved nogen bredde fra 355 til 399 px. Rapportens påstand "samme bredde som før" passer ikke.
- Klipningen er flyttet fra "Vælg selv" til hovedknappen. Ret stak-grænsen, så ingen `.sim-valg`-tekst klippes ved 320–400 px, og tilføj en browsertest, der fejler, når det sker.
- Se ai/rapporter/2026-12-25-kontrol.md.

**Sidst kontrolleret: 2026-12-24, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 0ab837b er GRØN: BESTÅET (0 fejl, 14 adv.). Sidefodens Chromium-test er IKKE kørt, fordi Playwright/Chromium ikke findes for kontrol.py i sessionen. regression er BESTÅET (ingen forskel mod facit). HELBRED er GRØN (07:15 UTC, main e5bf54e, begge domæner identiske med main). BROWSER er GRØN (2026-12-24, 0 JS-fejl, ingen vandret scroll, flow ok). Sammenlægningerne de seneste 3 dage (fd57990, 8dbbb88, a16eda4, a317f25) giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene siden kørsel 2. Alle uafsluttede ai/-grene er allerede afgjort (afløst, dublet eller afvist), bl.a. ai/2026-12-16-byg-graenser e001cb1, som er afløst af den sammenlagte 12-24-gren. Intet er slået sammen, intet afvist og intet rullet tilbage. Skærmbilleder er ikke åbnet i denne kørsel.

**Sidst kontrolleret: 2026-12-24, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-24-byg-graenser.)
- main før kørslen var GRØN. HELBRED GRØN (06:55 UTC). BROWSER GRØN.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-24-byg-graenser (3e2b250, klasse H, [BACKEND] Byggeren stopper dårlige data, forsøg 3 af 3) SLÅET SAMMEN** (merge fd57990; rul tilbage med `git revert -m 1 fd57990`).
- byg_retter.py stopper nu med `FEJL butik=… regel=min40|ugyldigt_id|maxpris` og exit 1, før retter.json skrives. Grænserne står i scripts/graenser.py.
- Før/efter for 9 butikker er genskabt ved genbygning: retter.json og opskrifter.json er identiske, og tallene passer med rapporten.
- Rød-hold: 9 egne forsøg på rigtige data, alle OK (tom butik, 39/40 retter, × 1000 mængde med æøå, ugyldigt alternativ-id, butik uden snapshot, forkert avis, slettet kildefil, flere fejl samtidig). Revert-prøven er OK. Dagens 1. H.
- main fd57990 efter sammenlægningen: BESTÅET (0 fejl, 13 adv.), og regression er BESTÅET.
- Bemærkning: ældre fejltyper har stadig formatet `butik: …`. Det er forslag til et lille opfølgningskrav.
- Se ai/rapporter/2026-12-24-kontrol.md, kørsel 2.
- Til brugerprøve: nej.
- ai/2026-12-15-byg-graenser og ai/2026-12-16-byg-graenser er afløst.

**Sidst kontrolleret: 2026-12-24, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-24-mobil-tryk-byt-butik.)
- main 0cfe7d1 er GRØN: BESTÅET (0 fejl), og regression er BESTÅET. HELBRED GRØN (05:15 UTC). BROWSER GRØN.
- Siden sidste kontrol er kun tilbudsrutinens data (uge 53), billeder og ai/-filer ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-24-mobil-tryk-byt-butik (cf3decc, klasse A, [UX] Mobil: Byt ret og butiksvalg for små) SLÅET SAMMEN** (merge 8dbbb88; rul tilbage med `git revert -m 1 8dbbb88`).
- Alle test er BESTÅET på grenen og på main: kontrol, regression, budget, sammenlign, den nye tryk_browser og alle andre browsertest i node og Python. tryk_browser fejler korrekt på main.
- Accept (1)–(5) er opfyldt og målt selv i Chromium:
  - browser_tjek på grenen viser på mob ingen Byt eller butiksvalg blandt de små flader (6, før 30).
  - Flowet gennem de 5 trin er ok på mob og desk.
  - Ingen vandret scroll og 0 JS-fejl.
- Desktop (1280 px) er pixel for pixel som på main.
- Rød-hold: 5 forsøg, OK. Revert-prøven er OK.
- main efter sammenlægningen: BESTÅET (0 fejl, 13 adv.), og regression er BESTÅET.
- Bemærkninger (blokerer ikke):
  - `aria-label` "Fjern … – spiser ude" indeholder ikke den synlige tekst "Spis ude" (WCAG 2.5.3).
  - "Vælg selv" er klippet ved 320 px (det gælder også på main).
  - Se ai/rapporter/2026-12-24-kontrol.md.
- Til brugerprøve: ja.
- Uændret: ai/2026-12-16-byg-graenser e001cb1 (AFVIST, forsøg 2 af 3).
- Udgivet: index.html på madplan-blue.vercel.app er identisk med main og viser "Spis ude" (curl ca. 2 min efter push). Browser-målingen af den udgivne side står til Vagtpost/Browser-QA.

**Sidst kontrolleret: 2026-12-23, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main d1bd1ad er GRØN: BESTÅET (0 fejl, 14 adv.); sidefodens Chromium-test er IKKE kørt (Playwright/Chromium findes ikke for kontrol.py i sessionen). regression BESTÅET (ingen forskel mod facit). HELBRED GRØN (07:13 UTC, main 6ffcb6b, dvs. efter a16eda4; begge domæner identiske med main). BROWSER GRØN (2026-12-23, 0 JS-fejl, ingen vandret scroll, flow ok). Siden kørsel 2 er kun ai/-filer ændret (sikkerhed uge 52, anden mening, BACKLOG, HELBRED, BROWSER). Sammenlægningerne de seneste 3 dage (a16eda4, a317f25, 05ea5ae) giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3); ai/2026-12-22-kort-liste-samme-vare 58b39eb og ai/2026-12-22-forside-overskrift 23c41b2 er afløst. Intet slået sammen, intet afvist, ingen tilbagerulning. Skærmbilleder er ikke åbnet i denne kørsel.

**Sidst kontrolleret: 2026-12-23, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-23-kvickly-andelaar.)
- main 5738445 er GRØN: BESTÅET (0 fejl), og regression er BESTÅET. HELBRED GRØN (06:53 UTC). BROWSER GRØN. Siden kørsel 1 er kun HELBRED.md ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-23-kvickly-andelaar (91e2e86, klasse H, [DATA] Kvickly-42 kort og liste samme vare, forsøg 2) SLÅET SAMMEN** (merge a16eda4; rul tilbage med `git revert -m 1 a16eda4`).
- Byggerens kræv-par accepterer nu "berberiandelår", og kvickly-42 er koblet til K32.
- Kortet viser 138 kr (132 tilbud). Listen viser 105 + 12 + 15 = 132. Begge bruger samme vare. Målt med sidens kode.
- Før/efter for 9 butikker er genskabt og identisk med rapporten. Ugeforslagene er uændrede.
- Kun kvickly-42 ændrer sig blandt 15 andelårsretter (45 målinger).
- Rød-hold: 4 forsøg, OK. Revert-prøven er OK. Dagens 1. H.
- main efter sammenlægningen: BESTÅET (0 fejl, 13 adv.). Regression, daekning, budget, sammenlign og sammenlign_browser er BESTÅET.
- Bemærkninger til Ejeren:
  - Tilbuddet (105 kr) er dyrere end normalpris-skønnet (ca. 54 kr). Skal det vælges?
  - `(?<!g)` afviser "Pekingandelår". Et sådant tilbud ville gøre main rød via 9c.
  - 9c fanger ikke en ingrediens uden `ty`.
  - Se ai/rapporter/2026-12-23-kontrol.md, kørsel 2.
- Til brugerprøve: nej.
- Udgivet: retter.json på madplan-blue.vercel.app er identisk med main (curl ca. 3 min efter push, sw.js v6). kvickly-42 andelår er koblet til K32. Browser-målingen står til Vagtpost/Browser-QA.
- ai/2026-12-22-kort-liste-samme-vare (58b39eb) er afløst. Uændret: ai/2026-12-16-byg-graenser e001cb1 (AFVIST, forsøg 2 af 3).

**Sidst kontrolleret: 2026-12-23, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-test er kørt. Udløst af push på ai/2026-12-23-forside-overskrift.)
- main e2d2887 er GRØN: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET. HELBRED GRØN (05:14 UTC). BROWSER GRØN.
- Siden sidste kontrol er kun tilbudsrutinens data (365discount uge 51) og ai/-filer ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-23-forside-overskrift (b0b16b8, klasse A, [SEO] Forside: synlig overskrift, butikstal 9) SLÅET SAMMEN** (merge a317f25; rul tilbage med `git revert -m 1 a317f25`).
- Alle test er BESTÅET på grenen og på main: kontrol, regression, budget, sammenlign, sammenlign_browser (py og node), nyt, gruppe, favoritter, søg (node og py) og sidefod.
- Accept (1)–(5) og krav (c) er opfyldt.
- Ejerens accept (3) er målt selv i Chromium ved 390 × 844: headeren er +16,0 px (64,5 → 80,5, præcis på grænsen), og butiksvalget står på 259–597 px, så det er synligt uden scroll.
- Rød-hold af den nye kontrol: 7 af 8 fanget. Hul: en h1, der skjules via CSS-klassen, og "N butikker" fanges ikke. Det blokerer ikke.
- main efter sammenlægningen: BESTÅET (0 fejl, 16 adv.), og regression er BESTÅET.
- Bemærkning: meta-description og sidefoden nævner Kvickly og SuperBrugsen hver for sig (10 navne) ved siden af "9 supermarkeder". Se ai/rapporter/2026-12-23-kontrol.md.
- Til brugerprøve: ja.
- ai/2026-12-22-forside-overskrift (23c41b2) er afløst.
- Uændret: ai/2026-12-22-kort-liste-samme-vare 58b39eb (AFVIST, forsøg 1 af 3) og ai/2026-12-16-byg-graenser e001cb1 (AFVIST, forsøg 2 af 3).
- Udgivet: madplan-blue.vercel.app viser h1 "Ugens madplan ud fra tilbud" og "9 supermarkeder" (curl ca. 2 min efter push). Browser-målingen af den udgivne side står til Vagtpost/Browser-QA.

**Sidst kontrolleret: 2026-12-22, kørsel 3** (ca. 09:15 UTC, sky, planlagt). main ec4c8d6 er GRØN: BESTÅET (0 fejl, 13 adv.); sidefodens Chromium-test er IKKE kørt (Playwright/Chromium findes ikke for kontrol.py i sessionen). regression BESTÅET. HELBRED GRØN (07:02 UTC, main 169a1da; siden da kun ai/-filer). BROWSER GRØN (2026-12-22); mob_1_forside er åbnet og ser normal ud. Ingen sammenlægninger de seneste 3 dage giver grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-22-kort-liste-samme-vare er stadig 58b39eb (AFVIST, forsøg 1 af 3), ai/2026-12-22-forside-overskrift er stadig 23c41b2 (AFVIST procedural, venter på Ejeren), ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen, intet nyt afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-22, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright var ikke installeret, så tre node-Chromium-test er IKKE kørt. Udløst af push på ai/2026-12-22-kort-liste-samme-vare.)
- main 8e6cce7 er GRØN: BESTÅET (0 fejl, 15 adv.), og regression er BESTÅET. HELBRED GRØN (06:55 UTC). BROWSER GRØN. Udgivet opskrifter.json er identisk med main (curl, sw.js v6). Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-22-kort-liste-samme-vare (58b39eb, klasse A, kun test, [DATA] Kvickly-42 kort og liste samme vare) AFVIST – indholdsfejl, forsøg 1 af 3.**
- Kontrollen på grenen er BESTÅET (0 fejl, 16 adv.).
- Accept (1) er ikke opfyldt. Fejlen er der stadig på main og på den udgivne side: kortet viser 81 kr, men `byggListe()` vælger K32 "Irma fritgående berberiandelår" (3 × 35 = 105 kr). Det er målt med sidens egen kode på dagens data.
- K32 står stadig i opskrifter.json (`tilbud` og `typer.andelaar`/`typer.and`), og listen vælger derfra. Rapportens "K32 findes ikke længere" gælder kun retter.json.
- Den nye kontrol læser kun retter.json og fanger derfor ikke fejlen.
- Se ai/rapporter/2026-12-22-kontrol.md, kørsel 2.
- ai/2026-12-22-forside-overskrift er stadig 23c41b2 (AFVIST procedural, venter på Ejeren). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet er slået sammen.

**Sidst kontrolleret: 2026-12-22, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-22-forside-overskrift.)
- main 3b3ae9c er GRØN: BESTÅET (0 fejl, 12 adv.), og regression er BESTÅET. HELBRED GRØN (02:42 UTC). BROWSER GRØN. Udgivet retter.json og index.html er identiske med main (curl, sw.js v6). Siden sidste kontrol er kun ai/-filer ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-22-forside-overskrift (23c41b2, klasse A, [SEO] Forside: synlig overskrift) AFVIST – procedural, tæller ikke.**
- Alle test er BESTÅET på grenen: kontrol (0 fejl, 12 adv.), regression, budget, sammenlign, sammenlign_browser, sidefod og søg.
- Rød-hold af den nye h1/noscript-kontrol er OK. Revert-prøven er OK. Accept (1), (2), (4), (5) og krav (c) er opfyldt.
- Mangel (a): Ejeren har ikke afgjort, om der er 9 eller 10 butikker. Udvikleren har antaget 10.
- Mangel (3): Ugens retter og "Brug forslaget" ligger allerede under folden på main ved 390×844 (1133/1391 px), så "stadig synlige uden scroll" kan ikke opfyldes. Grenen skubber dem 16 px længere ned. UX-designerens vurdering mangler.
- Ejeren skal afgøre butikstallet og omformulere accept (3), så den kan måles (fx "header højst +16 px, butiksvalget synligt"). Så kan grenen slås sammen uden kodeændring.
- Se ai/rapporter/2026-12-22-kontrol.md.
- ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen.

**Sidst kontrolleret: 2026-12-21, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 0842aee er GRØN: BESTÅET (0 fejl, 13 adv.); sidefodens Chromium-test er IKKE kørt (Playwright/Chromium findes ikke for kontrol.py i sessionen). regression BESTÅET. HELBRED GRØN (07:21 UTC, main 941be69 = efter begge dagens H-sammenlægninger). BROWSER GRØN (2026-12-21); mob_1_forside (07:21) er åbnet og ser normal ud. Dagens sammenlægninger (05ea5ae seo-titler, ba0a083+6db1bc8 andelår) giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-21-andelaar er patch-identisk med main (git cherry), ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen, intet nyt afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-21, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-21-andelaar.)
- main 44f8928 er GRØN: BESTÅET, og regression er BESTÅET. HELBRED GRØN (07:02 UTC). BROWSER GRØN. Udgivet retter.json er identisk med main (curl, sw.js v6). Intet er udgivet uden kontrol. Ingen tilbagerulning.
- **ai/2026-12-21-andelaar (0cded19, klasse H, [DATA] Andelår må ikke vises som and-tilbud, forsøg 2) SLÅET SAMMEN** (commits ba0a083 + 6db1bc8 på main; rul tilbage med `git revert --no-commit 6db1bc8 ba0a083 && git commit`, se note om rebase i rapporten).
  - Begge fund fra 12-20 er rettet. Typen `and` matcher ikke længere andelår, og der er en ny type `andelaar`. "Andelår i ovn" er kun koblet til R7, K32 og L14. Byggeren stopper ved andelår → and-tilbud.
  - Indkøbslisten er kørt med `byggListe()` på de rigtige data. spar-38, minkoebmand-67, bilka-31 og meny-49 (og andelårsretterne -2/-3/-4/-12/-16) har intet and-tilbud mere. Andelår står til normalpris.
  - Accept (1)–(8) er opfyldt.
  - Før/efter for alle 9 butikker er identisk med udviklerens tabel. Ugeforslagene er uændrede.
  - Rød-hold er OK (4 forsøg).
  - Revert-prøven er OK.
  - main efter sammenlægningen: BESTÅET (0 fejl, 12 adv.). Regression, daekning, budget, sammenlign og sammenlign_browser er BESTÅET.
  - H-sammenlægning nr. 2 i dag, uafhængig af seo-titler.
  - Bemærkninger, blokerer ikke: kvickly-42 har kort 81 kr (normalpris), men listen vælger K32 berberiandelår (105 kr). Typen `and` matcher stadig K32. `andelaar` udelukker ikke "confit". Se ai/rapporter/2026-12-21-kontrol.md, kørsel 2.
  - Til brugerprøve: nej.
- ai/2026-12-20-andelaar (ac13846) er afløst. ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3).

**Sidst kontrolleret: 2026-12-21, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-20-seo-titler.)
- main f759bdf er GRØN: BESTÅET, og regression er BESTÅET. HELBRED GRØN (00:27 UTC). BROWSER GRØN. Udgivet retter.json er identisk med main (curl, sw.js v6). Intet er udgivet uden kontrol. Ingen tilbagerulning.
- **ai/2026-12-20-seo-titler (ab132a0, klasse H, [SEO] titler ≤60 og beskrivelser 70–160) SLÅET SAMMEN** (merge 05ea5ae; rul tilbage med `git revert -m 1 05ea5ae`).
  - Siden afvisningen er kun rapporten ændret. Den har nu en målt før/efter-tabel, og den er identisk med mine egne tal for alle 9 butikker (regression.js er byte-identisk).
  - Accept (1)–(5) er opfyldt.
  - Alle test er BESTÅET.
  - Rød-hold er OK (3 forsøg fanget).
  - Revert-prøven er OK.
  - main efter sammenlægningen: BESTÅET (0 fejl, 12 adv.), og regression er BESTÅET.
  - Bemærkning, blokerer ikke: `lav_beskrivelse` afkorter ikke tekster over ca. 145 tegn. Kontrollen fanger det. Se ai/rapporter/2026-12-21-kontrol.md.
  - Til brugerprøve: nej.
- ai/2026-12-20-andelaar er stadig ac13846 (AFVIST, forsøg 1 af 3). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). ai/2026-12-19-seo-titler er afløst.

**Sidst kontrolleret: 2026-12-20, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 25e6b15 er GRØN: BESTÅET (0 fejl, 13 adv.); sidefodens Chromium-test er IKKE kørt (Playwright/Chromium findes ikke for kontrol.py i sessionen). regression BESTÅET. HELBRED GRØN (06:58 UTC, main 54d4d0c; siden da kun ai/-filer). BROWSER GRØN (2026-12-20); skærmbilleder ikke åbnet i denne kørsel. Ingen sammenlægninger siden 12-19 (70f297d, 432adf1) giver grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-20-seo-titler er stadig a0830dd (AFVIST procedural, mangler kun før/efter-tabel i rapporten), ai/2026-12-20-andelaar er stadig ac13846 (AFVIST, forsøg 1 af 3), ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen, intet nyt afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-20, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-20-seo-titler.)
- main fbc6146 er GRØN: BESTÅET (0 fejl, 12 adv.), og regression er BESTÅET.
- HELBRED GRØN (06:48 UTC). BROWSER GRØN. Udgivet retter.json er identisk med main (curl, sw.js v6).
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-20-seo-titler (a0830dd, klasse H fordi den rører byg_sider.py, [SEO] titler ≤60 og beskrivelser 70–160) AFVIST – procedural, tæller ikke.**
- Konflikten fra 12-19 er løst. Alle disse er BESTÅET: kontrollen (0 fejl, 12 adv.), regression, regression.js, budget, sammenlign og sammenlign_browser.
- Indholdet er godkendt:
  - Kun title/description/og:* er ændret på de 193 sider.
  - Accept (1)–(5) er opfyldt.
  - Genbygningen er identisk.
  - Rød-hold er OK.
  - Revert-prøven er OK.
  - Mine egne før/efter-tal er identiske i alle 9 butikker.
- Mangler: udviklerrapporten har stadig ingen målte før/efter-tal for de 9 butikker (H-punkt 2). Den skriver kun "pr. konstruktion" og "ikke målt af mig".
- Ret kun rapporten (tabellen i ai/rapporter/2026-12-20-kontrol.md, kørsel 2, kan bruges som facit), så slås grenen sammen uden et nyt forsøg.
- ai/2026-12-19-seo-titler (d99c709) er afløst af denne gren.

ai/2026-12-20-andelaar er stadig ac13846 (AFVIST, forsøg 1 af 3). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet er slået sammen.

**Sidst kontrolleret: 2026-12-20, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-20-andelaar.)
- main bf87e1d er GRØN: BESTÅET (0 fejl), og regression er BESTÅET.
- HELBRED GRØN (05:13 UTC). BROWSER GRØN; mob_1_forside er åbnet og ser normal ud. Udgivet retter.json er identisk med main (curl, sw.js v6).
- Siden sidst er kun tilbudsrutinens data, billeder og ai/-filer ændret. Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-20-andelaar (ac13846, klasse H fordi den ændrer byg_retter.py og priser, [DATA] Andelår må ikke vises som and-tilbud) AFVIST – indholdsfejl, forsøg 1 af 3.**
- Kontrollen er BESTÅET på grenen (0 fejl, 12 adv.), og alle test er BESTÅET. Genbygningen er identisk (272 vt).
- Fejl 1: grenen tømmer `tilbud`, men lader `ty: ["and"]` stå. Derfor vælger `typFor()`/`byggListe()` stadig and-tilbuddet på indkøbslisten. Det gælder spar-38 (P17 Landand/Andebryststeg), minkoebmand-67 (X15), bilka-31 (B25 pekingand) og meny-49 (M72 hel and). Kortet viser normalpris, men listen sælger en anden vare. Det er samme mekanisme som i afvisningen 12-18.
- Fejl 2: biblioteksopskriften "Andelår i ovn" (Vælg selv) har stadig "andelår" koblet til and/andebryst i 8 af 9 butikker. Det bryder accept (1) "ingen ret i nogen butik".
- Procedural, tæller ikke: før/efter-tabellen for alle 9 butikker mangler (H-punkt 2).
- Se ai/rapporter/2026-12-20-kontrol.md.

ai/2026-12-19-seo-titler er stadig d99c709 (AFVIST procedural, venter på rebase og før/efter-tabel). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet er slået sammen.

**Sidst kontrolleret: 2026-12-19, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 167e449 er GRØN: BESTÅET (0 fejl, 15 adv.); sidefodens Chromium-test er IKKE kørt (Playwright/Chromium findes ikke for kontrol.py i sessionen). regression BESTÅET. HELBRED GRØN (07:25 UTC, main 3d06634; siden da kun ai/-filer). BROWSER GRØN (2026-12-19); mob_1_forside er åbnet og ser normal ud. Dagens sammenlægninger 70f297d og 432adf1 giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-19-seo-titler er stadig d99c709 (AFVIST procedural, venter på rebase og før/efter-tabel), ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen, intet nyt afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-19, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright 1.66.1 lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-19-seo-titler.)
- main 9d217f2 er GRØN: BESTÅET (0 fejl, 14 adv.), og regression er BESTÅET.
- HELBRED GRØN (07:03 UTC). BROWSER GRØN. Skærmbilleder er ikke åbnet.
- Intet er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-19-seo-titler (d99c709, klasse H fordi den rører byg_sider.py, [SEO] titler ≤60 og beskrivelser 70–160) AFVIST – procedural, tæller ikke.**
- (1) Grenen har merge-konflikt med main i scripts/tests/kontrol.py. Den støder sammen med SEO-link-kontrollen fra 432adf1. Rebase, og behold begge kontroller. OK-linjen skal også tage `seo_fejl` med.
- (2) Før/efter-tabellen for alle 9 butikker mangler (H-punkt 2). Jeg har målt den selv: regression.js er byte-identisk, så alt er uændret.
- (3) Revert-prøven er ikke mulig, før konflikten er løst.
- Indholdet er godkendt i en samlet arbejdskopi:
  - Kontrollen er BESTÅET (0 fejl, 14 adv.), og regression, budget, sammenlign og sammenlign_browser er BESTÅET.
  - Genbygningen er identisk.
  - Siderne har 193 titler, den længste på 60 tegn, og beskrivelser på 70–150 tegn uden dubletter.
  - Rød-hold er OK.
- Indholdet skal ikke ændres. Ret kun (1) og (2), så slås grenen sammen uden et nyt forsøg.
- Se ai/rapporter/2026-12-19-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-19, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright 1.66.1 lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-19-minkoebmand-andelaar.)
- **main er GRØN igen.** Før var main f31237f FEJLET (2 fejl: de samme Minkøbmand-andelår). Efter er main 432adf1: **BESTÅET (0 fejl, 14 adv.)**. Disse er også BESTÅET: regression, budget, sammenlign og sammenlign_browser.
- HELBRED GRØN (05:23 UTC). BROWSER GRØN (2026-12-19). Skærmbilleder er ikke åbnet. Udgivet retter.json er identisk med main 70f297d (curl, sw.js v6).
- **Udgivet uden kontrol:** d5b832c (tilbudsrutinen) ændrede `scripts/bibliotek_typer.py`: typen `and` udelukker nu `bistronne|dyb-frost`. Den er efterprøvet som H og HOLDER: kun rutinens hjælpescripts bruger den, den kobler færre varer, og den 3 kg frosne pekingand var ikke andebryst. Ingen tilbagerulning.

**ai/2026-12-19-minkoebmand-andelaar (3def977, klasse A, [DATA] HASTER Minkøbmand-andelår) SLÅET SAMMEN** (merge 70f297d; rul tilbage med `git revert -m 1 70f297d`).
- Grenen fjerner minkoebmand-10 og -13. Minkøbmand har nu 69 retter, og den dyreste koster 383,95 kr.
- Accept (1)–(5) er opfyldt.
- Genbygningen er identisk (278 vt). Retter sammenlignet på navn: kun de 2 er fjernet.
- Egen før/efter for alle 9 butikker (ugepris 2+2/2+0, ugeforslag og indkøbsliste) er identisk.
- Id-forskydningen er uskadelig, fordi favoritter og den gemte plan gemmes på navn.
- Revert-prøven er OK. Lille formfejl: filens afsluttende linjeskift er fjernet.
- Til brugerprøve: nej.

**ai/2026-12-18-seo-opskriftslinks (95c82b6, klasse A, kun test) SLÅET SAMMEN** (merge 432adf1; rul tilbage med `git revert -m 1 432adf1`). Grenen er uændret siden godkendelsen 12-18. Kontrollen er BESTÅET oven på den grønne main, rød-hold af robots.txt er OK, og revert-prøven er OK. Til brugerprøve: nej.

**ai/2026-12-18-minkoebmand-andelaar (0b3944a) er LUKKET SOM AFLØST** af 12-19-grenen (procedural). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Ingen tilbagerulning.

**Til Ejeren:** minkoebmand-67 "Andelår i ovn" er stadig koblet til X15 Andebryststeg/Landand. Det er en ældre fejl på main og bør blive et lille DATA-krav. Se ai/rapporter/2026-12-19-kontrol.md.

**Sidst kontrolleret: 2026-12-18, kørsel 3** (ca. 09:06 UTC, sky, planlagt). main 753b790 er stadig RØD: FEJLET (2 fejl, 16 adv.), de samme 2 Minkøbmand-fejl (minkoebmand-10 487 kr, -13 503,5 kr). Årsagen er tilbudsrutinens data, ikke en sammenlægning; ingen tilbagerulning. regression BESTÅET. Chromium-testene er kørt i denne session. HELBRED GRØN (07:09 UTC, main 6a66d2a; siden da kun ai/-filer). BROWSER GRØN (2026-12-18); skærmbilleder ikke åbnet i denne kørsel. Ingen nye eller ændrede grene siden kørsel 2: ai/2026-12-18-minkoebmand-andelaar er stadig 0b3944a (AFVIST, forsøg 1 af 3), ai/2026-12-18-seo-opskriftslinks er stadig 95c82b6 (venter på grøn main, procedural), ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet slået sammen, intet nyt afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-18, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright 1.66.0 lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-18-minkoebmand-andelaar.)
- **main c888d5a er stadig RØD: FEJLET (2 fejl, 15 adv.).** Det er de samme 2 Minkøbmand-fejl som i kørsel 1. Årsagen er tilbudsrutinens data, ikke en sammenlægning. Ingen tilbagerulning. regression BESTÅET.
- HELBRED GRØN (06:55 UTC). BROWSER GRØN (2026-12-18). Udgivet retter.json er identisk med main (curl, sw.js v6). Ingen ændringer er udgivet uden kontrol.

**ai/2026-12-18-minkoebmand-andelaar (0b3944a, klasse A, [DATA] HASTER Minkøbmand-andelår) AFVIST – indholdsfejl, forsøg 1 af 3.**
- Kontrollen er BESTÅET på grenen (0 fejl, 13 adv., alle Chromium-tests er kørt). Genbygningen er identisk (292 vt).
- Ugeforslag og indkøbslister er identiske i alle 9 butikker, målt på live-data.
- Fejl 1: minkoebmand-69 viser stadig "Julius Andebryststeg 110 kr" på indkøbslisten. Årsagen er typekoblingen `ty: and`, som virker selv om `tilbud` er tom. Kortet viser 113 kr, men listen koster ca. 154 kr.
- Fejl 2: minkoebmand-10 og -13 regner 4 friske andelår til 40 kr. Det er billigere end ugens billigste tilbud (Netto 25 kr pr. stk.). Kortet viser 87 og 103,50 kr, men listen koster ca. 159 og 158 kr.
- Forslag: fjern de tre retter (så har Minkøbmand 68 retter), eller giv dem en ærlig grampris uden typekoblingen `and`.

ai/2026-12-18-seo-opskriftslinks (95c82b6) er uændret og venter, indtil main er grøn (procedural, tæller ikke). ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet er slået sammen, og der er ingen tilbagerulning. Se ai/rapporter/2026-12-18-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-18, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright 1.66.0 lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-18-seo-opskriftslinks.)
- **main c403e8d er RØD: FEJLET (2 fejl, 15 adv.).** minkoebmand-10 koster 487 kr og minkoebmand-13 koster 503,5 kr, begge over 450 kr.
  - Årsagen er tilbudsrutinens 4a9b80a (uge 52), ikke en sammenlægning. Derfor er der ingen tilbagerulning.
  - HASTER-kravet står øverst i backloggen.
- Disse er BESTÅET: regression, regression.js, budget, sammenlign og sammenlign_browser.
- HELBRED GRØN (05:14 UTC). BROWSER GRØN (2026-12-18); mob_1_forside er åbnet og ser normal ud.
- Udgivet retter.json er identisk med main (curl, sw.js v6).
- **Udgivet uden kontrol:** 4a9b80a ændrede scripts/byg_retter.py (klasse H, `hamburger(?!ryg)`). Jeg har efterprøvet den, og den HOLDER:
  - Den lader kun Menys bacon-tilbud M82 (meny-34) igennem. Retten blev før fejlagtigt stoppet som færdigvare.
  - Genbygningen er identisk (292 vt), og regression er BESTÅET.
  - Rød-hold af regexen er OK. Lille hul: "hamburgerrygsalat" passerer.
  - Ingen tilbagerulning.

**ai/2026-12-18-seo-opskriftslinks (95c82b6, klasse A, kun test, [SEO] forsiden linker til opskriftssiderne) AFVIST – procedural, tæller ikke.**
- Kontrollen er FEJLET på grenen, men kun med main's 2 Minkøbmand-fejl. Grenen giver ingen nye fejl.
- Accept (1)–(5) er opfyldt. Rød-hold: 3 af 4 forsøg fanges. Det fjerde fanges ikke: en brødkrumme uden links, når siden har links andre steder. Det er en anbefaling, ikke et krav. Revert-prøven er OK.
- Grenen skal ikke ændres. Den slås sammen uændret, så snart main er grøn og en ny kontrol på grenen er BESTÅET.

Intet er slået sammen, og der er ingen tilbagerulning. ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Se ai/rapporter/2026-12-18-kontrol.md.

**Sidst kontrolleret: 2026-12-17, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 73101eb BESTÅET (0 fejl, 15 adv.). Sidefodens Chromium-test er IKKE kørt, fordi Python-Playwright mangler i sessionen. regression BESTÅET. HELBRED GRØN (07:01 UTC, main ee6ac99; siden da kun ai/-filer ændret). BROWSER GRØN (2026-12-17); skærmbilleder ikke åbnet i denne kørsel. Dagens sammenlægning ef2e379 og 3501688 (12-16) giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-17-ux (6b6219c) er stadig lukket som dublet, og ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Intet nyt forsøg er talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-17, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-17-ux.)
- main e144e92: BESTÅET (0 fejl, 14 adv.), og regression BESTÅET.
- Disse er også BESTÅET: regression.js, budget, sammenlign og sammenlign_browser.
- HELBRED GRØN (06:54 UTC). BROWSER GRØN (2026-12-17); mob_1_forside er åbnet og ser normalt ud.
- Udgivet retter.json er identisk med main (curl, sw.js v6). Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.

**ai/2026-12-17-ux (6b6219c) er uændret og stadig LUKKET SOM DUBLET** – procedural, tæller ikke. 365.json er identisk med main.

Intet er slået sammen, intet er afvist, og der er ikke talt et nyt forsøg. ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3). Se ai/rapporter/2026-12-17-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-17, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-17-365-doede-id.)
- main 597bb80 før: **FEJLET (3 fejl: 365 D41/D53/D57)**. Fejlen kom fra tilbudsrutinens 70f478e, ikke fra en sammenlægning, så der er ingen tilbagerulning. regression BESTÅET.
- HELBRED GRØN (06:07 UTC). BROWSER GRØN (2026-12-17; skærmbillederne er ikke åbnet). Ingen ændringer er udgivet uden kontrol.

**ai/2026-12-17-365-doede-id (a99d51f, klasse A, [DATA] HASTER 365 døde id) SLÅET SAMMEN** (merge ef2e379; rul tilbage med `git revert -m 1 ef2e379`). **main er GRØN igen:** BESTÅET (0 fejl, 14 adv.), og regression BESTÅET.
- Accept (1)–(5) er opfyldt.
- Genbygningen er identisk (272 vt).
- Egen før/efter på live-data er identisk for alle 9 butikker og passer med rapportens tabel.
- budget, sammenlign, regression.js og sammenlign_browser er BESTÅET. Revert-prøven er OK.
- Udgivet: retter.json på madplan-blue.vercel.app er identisk med ef2e379 (målt med curl, sw.js v6).
- Til brugerprøve: nej.

**ai/2026-12-17-ux (6b6219c) LUKKET SOM DUBLET** – procedural, tæller ikke. Den har samme 365.json-rettelse, som nu er på main.

ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3), og der er ikke talt et nyt forsøg. Se ai/rapporter/2026-12-17-kontrol.md.

**Sidst kontrolleret: 2026-12-16, kørsel 3** (ca. 09:12 UTC, sky, planlagt). main 93c47c8 BESTÅET (0 fejl, 12 adv.). Sidefodens Chromium-test er IKKE kørt, fordi Playwright mangler i sessionen; de øvrige Chromium-tests er kørt via node. regression BESTÅET. HELBRED GRØN (07:03 UTC, main 881c13d; siden da kun ai/-filer ændret). BROWSER GRØN (2026-12-16); skærmbilledet mob_1_forside er åbnet og ser normalt ud. Dagens sammenlægning 3501688 giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-16-byg-graenser er stadig e001cb1 (AFVIST, forsøg 2 af 3; forsøg 3 er det sidste). Intet nyt forsøg er talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-16, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-16-byg-graenser.) main 50aa6b2: BESTÅET (0 fejl, 11 adv.), og regression BESTÅET. HELBRED GRØN (06:51 UTC, main ea48d11; udgivet sw.js v6). BROWSER GRØN (2026-12-15; skærmbilleder ikke åbnet). Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-16-byg-graenser (e001cb1, klasse H, [BACKEND] Byggeren stopper dårlige data) AFVIST – indholdsfejl (accept 7), forsøg 2 af 3.** Fundet fra forsøg 1 er rettet: en manglende kildefil giver `FEJL butik=… regel=min40 antal=0`. Men accept (7) kræver, at alle regelbrud skrives som `FEJL butik=… regel=…`, og det gør kun min40 og maxpris:
- Et ugyldigt tilbuds-id (regel 2) skrives som `minkoebmand: '…' bruger ugyldigt tilbuds-id X9999` (RH-C).
- Forkert avis-id og en butik, der mangler i øjebliksbilledet, giver exit 1, men uden `FEJL butik=` og uden antal (RH-A/RH-E).
Ret i forsøg 3, som er det sidste: regel 2 og de to butiks-spring skal skrives i `FEJL butik=<butik> regel=…`-formatet (spring med antal=0), og byggertest skal tjekke formatet med rød-hold.
Resten er bestået:
- Kontrol BESTÅET (0 fejl, 11 adv.). regression, regression.js (identisk), budget, sammenlign, sammenlign_browser og byggertest BESTÅET.
- Genbygningen er identisk (266 vt). Før/efter er selv genskabt for alle 9 butikker (retter, højeste ret-pris, ugepris 2+2/2+0) og er identisk.
- RH-B (365 uden fil) og RH-D (spar med tom liste) er OK. Revert-prøven er OK.
Se ai/rapporter/2026-12-16-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-16, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node 20; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-15-opskriftsside-overgang.) main 4ab1f97 før: BESTÅET (0 fejl), og regression BESTÅET. HELBRED GRØN (2026-12-16 05:59 UTC, main deac2b4). BROWSER GRØN (2026-12-15; skærmbilleder ikke åbnet). Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-15-opskriftsside-overgang (13bb2fe, klasse H fordi den rører byg_sider.py, kun tekst) SLÅET SAMMEN** (merge 3501688; rul tilbage med `git revert -m 1 3501688`). Den proceduremæssige mangel er rettet: rapporten har før/efter-tabellen. Ud over rapporten er intet ændret siden 2aec6de. H-punkterne 1–6 er opfyldt: regression BESTÅET, og regression.js er byte-identisk før/efter, så tabellen passer for alle 9 butikker. 5 nye rød-hold er OK: æøå-navn, ændret overskrift, gammel tekst i en kommentar, genbygning identisk og Chromium 320/390/1280. Kontrol på grenen og på main efter er BESTÅET (0 fejl, 11 adv.), og budget, sammenlign og sammenlign_browser er BESTÅET. Revert-prøven er OK. Dagens første H. Til brugerprøve: ja ("Når du har læst en opskrift, er det så tydeligt, hvad du får ud af at trykke på knappen nederst?"). Udgivet: pasta-carbonara viser den nye tekst (målt med curl, sw.js v6). Den er ikke klikket igennem i browser. ai/2026-12-15-byg-graenser er stadig 8c4f2b2 (AFVIST, forsøg 1 af 3), og der er ikke talt et nyt forsøg. Se ai/rapporter/2026-12-16-kontrol.md.

**Sidst kontrolleret: 2026-12-15, kørsel 3** (ca. 09:12 UTC, sky, planlagt). main ba48baa BESTÅET (0 fejl, 12 adv.). Sidefodens Chromium-test er IKKE kørt, fordi Playwright mangler i sessionen; de øvrige Chromium-tests er kørt via node. regression BESTÅET. HELBRED GRØN (07:07 UTC, main 930464e; siden da kun ai/-filer ændret). BROWSER GRØN (2026-12-15; skærmbilleder ikke åbnet). Ingen sammenlægninger siden 2026-12-14 (0bcf8a9, eed3192), og de giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-15-byg-graenser er stadig 8c4f2b2 (AFVIST, forsøg 1 af 3), og ai/2026-12-15-opskriftsside-overgang er stadig 2aec6de (AFVIST, procedural, tæller ikke). Intet nyt forsøg er talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

**Sidst kontrolleret: 2026-12-15, kørsel 2** (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-15-opskriftsside-overgang.) main d1ee490 BESTÅET (0 fejl, 11 adv.), regression BESTÅET. HELBRED GRØN (06:50 UTC, main 872ce1c). Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-15-opskriftsside-overgang (2aec6de, klasse H fordi den rører byg_sider.py, [UX] Opskriftsside: overgang til ugens tilbud) AFVIST – procedural (H-punkt 2), tæller ikke.** Rapporten skriver "Før/efter-tal: Ikke relevant", men instruksen kræver tabellen. Alt andet er bestået: kontrol BESTÅET (0 fejl, 11 adv.), regression, budget, sammenlign og sammenlign_browser BESTÅET. regression.js er byte-identisk med main. De 193 sider har præcis de 3 nye linjer, og genbygningen er identisk. Rød-hold RH1–RH5 er OK (også Chromium 360/390/1280 og at teksten er sand mod forsiden). Revert-prøven er OK. Ret KUN rapporten: tilføj tabellen fra ai/rapporter/2026-12-15-kontrol.md (kørsel 2). Så slås grenen sammen uden et nyt forsøg.

**Kørsel 1:** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-15-byg-graenser.)
**HELBRED.md er mere end 8 timer gammel** (2026-12-14 14:22 UTC, GRØN). Egen måling ca. 06:45 UTC i stedet: udgivet sw.js v6, og retter.json og index.html er identiske med main 6401d6c. Ingen ændringer er udgivet uden kontrol (billedhandlingens 64924e5 er normal drift; to billeder er åbnet og ser fine ud). BROWSER GRØN (2026-12-14). main 6401d6c: BESTÅET (0 fejl, 11 adv.). regression BESTÅET. Ingen tilbagerulning.
**ai/2026-12-15-byg-graenser (8c4f2b2, klasse H, [BACKEND] Byggeren stopper dårlige data) AFVIST – indholdsfejl (rød-hold), forsøg 1 af 3.** Når en butiks kildefil mangler (`scripts/retter/rema.json` slettet), bygger byg_retter.py med exit 0. retter.json skrives da helt uden Rema og uden `FEJL … regel=min40`, fordi `if butik not in kilder: continue` springer min40-tjekket over. kontrol.py fanger det kun indirekte (gruppe-browsertesten fejler uden et butiksnavn). Accept (1) er derfor kun delvist opfyldt. Ret: en butik i BUTIKKER uden kildefil skal give en fejl med butiksnavn og antal=0, plus en byggertest med rød-hold.
Resten er bestået:
- Kontrol BESTÅET (0 fejl, 11 adv.). regression, regression.js (identisk), budget, sammenlign og sammenlign_browser BESTÅET.
- Genbygningen er identisk (266 vt), og antal retter og højeste pris pr. butik passer med rapporten.
- RH2 (ugyldigt alternativ-id), RH3 (39 retter og 100 kg samlet i én fejlliste) og RH4 (præcis 40) er OK. Revert-prøve er gjort.
Ordmatch som advarsel i stedet for fejl (accept 3) er procedural og tæller ikke: kravet er selvmodsigende med accept (5), og Ejeren skal afgøre det. Til Ejeren: advarslen fandt spar laksefilet → P117 (kæledyrssnacks) og flere andelår/andebryst-fejlkoblinger. ai/2026-12-15-opskriftsside-overgang (2aec6de) er IKKE kontrolleret i denne kørsel. Se ai/rapporter/2026-12-15-kontrol.md.

**Sidst kontrolleret: 2026-12-14, kørsel 3** (ca. 09:15 UTC, sky, planlagt). main 0de59c6 BESTÅET (0 fejl, 14 adv.). Sidefodens Chromium-test er IKKE kørt, fordi Playwright mangler i sessionen. De øvrige Chromium-tests er kørt via node, også "favoritter i Chromium". regression BESTÅET. HELBRED GRØN (07:03 UTC, main 3dc255b, som indeholder dagens to sammenlægninger eed3192 og 0bcf8a9; siden da kun ai/-filer ændret), så favoritterne er udgivet korrekt. BROWSER GRØN (2026-12-14). Skærmbilledet mob_1_forside er åbnet og ser normalt ud. Dagens sammenlægninger giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-12-netto-doed-kobling (54808c2) og ai/2026-12-13-rema-retter-backend (b7a900c) er uændrede og lukket som dubletter. Intet nyt forsøg er talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-14-favoritter.)
HELBRED GRØN (06:48 UTC). Egen måling: den udgivne sw.js (v6), retter.json og index.html er identiske med main 59cba74, så Rema-sammenlægningen eed3192 er udgivet korrekt. Ingen ændringer er udgivet uden kontrol. main før: BESTÅET (0 fejl, 13 adv.). regression BESTÅET.
**ai/2026-12-14-favoritter (714461f, klasse A, [UX] Favoritter med stjerne) SLÅET SAMMEN** (merge 0bcf8a9; rul tilbage med `git revert -m 1 0bcf8a9`).
- Kontrol på grenen (flettet med main) og på main efter: BESTÅET (0 fejl, 13 adv.), inkl. den nye "favoritter i Chromium". Disse er også BESTÅET: regression, budget, sammenlign og sammenlign_browser.
- Accept (1)–(9) er opfyldt. Egen før/efter: regressionsudtrækket for 9 butikker er byte-identisk. Udviklerrapporten manglede tabellen, men kriteriet er "uændret" og bevist af mig. Begrundelsen står i rapporten.
- 7 rød-hold-forsøg er OK. Revert-prøve er gjort. Kun Chromium 390 px er set.
- Til brugerprøve: ja. Se ai/rapporter/2026-12-14-kontrol.md, kørsel 2.

**Sidst kontrolleret: 2026-12-14, kørsel 1** (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-14-rema-retter.)
**HELBRED.md er mere end 8 timer gammel** (2026-12-13 21:50 UTC, GRØN). Egen måling 06:40 UTC i stedet: udgivet sw.js v6, og retter.json og index.html er identiske med main c0ffe83. Ingen ændringer er udgivet uden kontrol. BROWSER GRØN (2026-12-13; skærmbilleder ikke åbnet). main c0ffe83 før: FEJLET (`rema: kun 39 retter`, data 3a44972, ingen tilbagerulning). regression BESTÅET.
**ai/2026-12-14-rema-retter (36df97c, klasse A, [DATA] HASTER Rema 39) SLÅET SAMMEN** (merge eed3192; rul tilbage med `git revert -m 1 eed3192`). **main er GRØN igen.**
- Data er byte-identiske med den godkendte 582f9fb. Kun rapporterne med før/efter-tabellen er nye, så der er ikke talt et nyt forsøg.
- Kontrol på grenen og på main efter: BESTÅET (0 fejl, 13 adv.). Disse er også BESTÅET: regression, budget, sammenlign, tilbudsgrupper, pool_pris, sammenlign_browser og sidefod_browser.
- Genbygningen er identisk (266 vt).
- Egen før/efter passer med rapporten: kun Rema 2+0 ændres (253,50 → 193,50). Rema har nu 43 retter.
- Accept (1)–(5) er opfyldt. Revert-prøve er gjort.

**ai/2026-12-13-rema-retter-backend (b7a900c) LUKKET SOM DUBLET** – procedural, tæller ikke. Kravet er løst af eed3192, og grenen skal ikke rettes. ai/2026-12-13-rema-retter (582f9fb) er indeholdt i eed3192. Til brugerprøve: nej. Se ai/rapporter/2026-12-14-kontrol.md.

**Sidst kontrolleret: 2026-12-13, kørsel 3** (ca. 09:12 UTC, sky, planlagt). **main fa79c13 er stadig RØD: FEJLET (1 fejl: `rema: kun 39 retter`, 14 adv.)** pga. tilbudsrutinens uge 51-data (3a44972), ikke en sammenlægning, så der er ingen tilbagerulning. Sidefodens Chromium-test er IKKE kørt (Playwright mangler i sessionen), men de øvrige browsertests er kørt via node. regression BESTÅET. HELBRED GRØN (07:01 UTC, main 003078b; siden da kun ai/-filer ændret). BROWSER GRØN (skærmbilleder ikke åbnet). Ingen nye eller ændrede grene: begge Rema-grene er uændrede (582f9fb og b7a900c) og stadig AFVIST som i kørsel 2. Intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning. Main bliver grøn, når én af Rema-grenene er rettet.

Kørsel 2: (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-13-rema-retter-backend.) **main 444389e er stadig RØD: FEJLET (1 fejl: `rema: kun 39 retter`)** pga. tilbudsrutinens uge 51-data (3a44972), ikke en sammenlægning, så der er ingen tilbagerulning. regression BESTÅET. HELBRED GRØN (06:48 UTC, main b43533a). BROWSER GRØN (skærmbilleder ikke åbnet). Egen måling: udgivet sw.js v6, og retter.json er identisk med main. Ingen ændringer er udgivet uden kontrol.
**ai/2026-12-13-rema-retter-backend (b7a900c, klasse A, [DATA] HASTER Rema 39 retter) AFVIST – indholdsfejl, forsøg 1 af 3.** R8 "Paradiso Asparges" er hvide asparges på glas/dåse (avisbilledet: "Asparges snitter – fine hvide"). rema-41 (rejer) og rema-42 (pasta, som er med i Remas 2+2-ugeforslag) lover "grønne asparges" og steger dem 4 minutter. Ret: skriv retterne om til hvide glasasparges, eller fjern koblingen til R8 og brug friske asparges til normalpris. Mindre: rema.json mangler linjeskift til sidst, og rejeretten er let (285 g drænet).
Resten er bestået:
- Kontrol på grenen BESTÅET (0 fejl, 13 adv.).
- regression, budget, sammenlign, tilbudsgrupper, pool_pris og sammenlign_browser BESTÅET.
- Genbygningen er identisk (266 vt). Kun Rema er ændret (39 → 45, fisk 2 → 4, vegetar 2 → 6).
- Ugepriserne passer med rapporten. Rema 2+2 går fra 428 til 422,50 kr og 2+0 fra 253,50 til 222,50 kr; de 8 andre butikker er identiske.

**ai/2026-12-13-rema-retter (582f9fb) er uændret og stadig AFVIST – procedural, tæller ikke.** Den hurtigste vej til en grøn main er at tilføje før/efter-tabellen fra kontrolrapportens kørsel 1 til udviklerrapporten. Kun én af de to grene kan slås sammen; den anden lukkes derefter som dublet. Se ai/rapporter/2026-12-13-kontrol.md, kørsel 2.

Kørsel 1: (GitHub Actions med Chromium, Python-Playwright og node. node-Playwright lå midlertidigt i /tmp, så alle Chromium-tests er kørt. Udløst af push på ai/2026-12-13-rema-retter.) **main d8320cb er RØD: FEJLET (1 fejl: `rema: kun 39 retter`).** Fejlen kommer fra tilbudsrutinens uge 51-data (3a44972), ikke fra en sammenlægning, så der er ingen tilbagerulning. regression BESTÅET. HELBRED GRØN (05:59 UTC, main 98ba2c3; siden da kun ai/-filer ændret). BROWSER GRØN (skærmbilleder ikke åbnet). Egen måling: udgivet sw.js v6, og retter.json er identisk med main. Ingen ændringer er udgivet uden kontrol.
**ai/2026-12-13-rema-retter (582f9fb, klasse A, [DATA] HASTER Rema 39 retter) AFVIST – procedural, tæller ikke: acceptkriterium (5) mangler.** Udviklerens rapport har ikke ugepris 2+2/2+0 før/efter for de 9 butikker ("ikke målt separat"). Indholdet er godkendt:
- Kontrol på grenen BESTÅET (0 fejl, 13 adv., alle Chromium-tests kørt).
- regression, budget, sammenlign, tilbudsgrupper, pool_pris og sammenlign_browser BESTÅET.
- Genbygningen er identisk (266 vt).
- Accept (1)–(4) er opfyldt: Rema 43 retter, fisk 2→4, vegetar 2→3. Alle koblinger er gyldige i Uge 51A. Indkøbslisten viser "REMA 1000 Dansk kyllingebrystfilet" og "Bähncke sennep".
- Live før/efter: 8 butikker er identiske. Rema 2+2 er uændret (428 kr), og Rema 2+0 går fra 253,50 til 193,50 kr (gulerodscurryen afløser rema-2). Tabellen står i kontrolrapporten.

Ret KUN udviklerrapporten (tilføj tabellen). Så slås grenen sammen uden et nyt forsøg, og main bliver grøn. Bemærkninger til Ejeren (ingen betingelse): "madlavning" har intet næringsopslag; rejeretten er let (1 glas rejer til 4). Se ai/rapporter/2026-12-13-kontrol.md.

**Sidst kontrolleret: 2026-12-12, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main b85169b BESTÅET (0 fejl, 13 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest, nyt_browser og gruppe_browser kørt via node), regression BESTÅET. HELBRED GRØN (07:00 UTC, main a1213e8; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-12; skærmbilleder ikke åbnet). Dagens sammenlægning 869d731 giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-12-netto-doed-kobling stadig 54808c2 (afvist i kørsel 2), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-12-netto-doed-kobling). main 2302958 BESTÅET (0 fejl, 12 adv.), regression, budget, sammenlign, tilbudsgrupper og sammenlign_browser BESTÅET. HELBRED GRØN (06:50 UTC, main 2f5af3a), BROWSER GRØN (skærmbilleder ikke åbnet). Ingen ændringer udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-12-netto-doed-kobling (54808c2, klasse A) AFVIST – procedural, tæller ikke: dublet.** Samme rettelse (N10 fjernet fra netto-13) er allerede på main via ai/2026-12-12-netto-laks (869d731). netto.json er byte-identisk med main, og data er identiske bortset fra tidsstempler. En sammenlægning giver kun konflikter i tidsstempler. Kontrol og regression på grenen BESTÅET. Intet nyt forsøg er nødvendigt; grenen kan lukkes. Til Ejeren: byg_retter.py:296-298 lægger kun det første tilbud i `tilbud`, så alternativer mangler i retter.json (den egentlige årsag til den røde main), og to udviklere tog samme HASTER-krav. Se ai/rapporter/2026-12-12-kontrol.md, kørsel 2.

Kørsel 1: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-12-netto-laks). main 53cbe02 før: FEJLET (1 fejl, 12 adv.: netto røget laks peger på N10 efter tilbudsrutinens uge 51-data f819a17, ikke en sammenlægning, ingen tilbagerulning), regression BESTÅET. HELBRED GRØN (05:14 UTC, main f819a17), BROWSER GRØN (2026-12-12; skærmbilleder ikke åbnet). Ingen ændringer udgivet uden kontrol.
**ai/2026-12-12-netto-laks (01222f6, klasse A, [DATA] HASTER Netto røget laks) SLÅET SAMMEN (merge 869d731; rul tilbage med `git revert -m 1 869d731`) – main er GRØN igen.** Kun N10 fjernet fra netto-13's "røget laks" (N97 Premieur laks 55 kr bevaret). Kontrol på grenen og på main efter BESTÅET (0 fejl, 12 adv., 0 × IKKE KØRT); regression, budget, sammenlign, tilbudsgrupper, pool_pris og sammenlign_browser BESTÅET. Genbygning identisk (284 vt). Live-før/efter: ugepris 2+2/2+0, retter og indkøbslinjer identiske i alle 9 butikker. Accept (1)–(5) opfyldt; 0 døde koblinger i alle butikker. Revert-prøve gjort. Opfølgning til Ejeren: byg_retter.py bør advare om døde tilbuds-id'er ved bygning. Til brugerprøve: nej. Se ai/rapporter/2026-12-12-kontrol.md.

**Sidst kontrolleret: 2026-12-11, kørsel 3** (ca. 09:13 UTC, sky, planlagt). main 0436351 BESTÅET (0 fejl, 12 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest, nyt_browser og gruppe_browser kørt via node), regression BESTÅET. HELBRED GRØN (07:06 UTC, main 56d63f1, som indeholder begge dagens sammenlægninger 18e8752 og 156b79e; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-11; skærmbilleder ikke åbnet). Dagens to sammenlægninger giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: alle uafgjorte ai/-grene er uændrede siden deres afgørelse – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt, også gruppe_browser.js; udløst af push på ai/2026-12-10-ux). main 4b9e278 før: BESTÅET (0 fejl), regression BESTÅET. HELBRED GRØN (06:50 UTC, main d774775; siden da kun ai/-filer), BROWSER GRØN (2026-12-11; skærmbilleder ikke åbnet). Ingen ændringer udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-10-ux (f8b9c15, klasse A, [UX] Gode tilbud: småting, forsøg 3 af 3) SLÅET SAMMEN (merge 156b79e; rul tilbage med `git revert -m 1 156b79e`).** Grenen alene FEJLET (1 fejl: gruppe_browser "ingen foldede grupper" for bilka/minkoebmand – grenens gamle data fra 12-10 med udløbne aviser, ikke koden); prøve-sammenlægning og main efter BESTÅET (0 fejl, 11 adv.). Regression, budget, sammenlign, sammenlign_browser, tilbudsgrupper, gruppe_browser BESTÅET. Accept (1)–(3) og Ejerens (1)–(4) opfyldt. Rød-hold: M4 (fanget af tilbudsgrupper.js), M5 rækken hopper (fanget af begge), M6 "Vis 1 flere" (fanget), neutral mutation uden falsk alarm, kantsager med æøå/500 rækker/tom liste. Revert-prøve gjort. Opfølgning til Ejeren: gruppe_browser.js bliver rød, når en butiks avis er udløbet (bør sige det tydeligt eller være advarsel); kopieret kommentar i filhovedet. Til brugerprøve: ja ("Bliver tingene stående, hvor du forventer, når du sætter flueben i en udfoldet 'Gode tilbud'-gruppe?"). Se ai/rapporter/2026-12-11-kontrol.md, kørsel 2.

Kørsel 1: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-11-spar-andelaar). main b8b23e8 før: FEJLET (2 fejl, 14 adv.: spar-andelår 498 og 517,5 kr fra tilbudsrutinens uge 51-data c507d78, ikke en sammenlægning, ingen tilbagerulning), regression BESTÅET. HELBRED GRØN (05:57 UTC, main f36ac55), BROWSER GRØN (2026-12-11; skærmbilleder ikke åbnet). Egen måling: sw.js v6, udgivet retter.json identisk med main b8b23e8. Ingen ændringer udgivet uden kontrol.
**ai/2026-12-11-spar-andelaar (269cd02, klasse A, [DATA] HASTER spar-andelår) SLÅET SAMMEN (merge 18e8752; rul tilbage med `git revert -m 1 18e8752`) – main er GRØN igen.** Kontrol på grenen BESTÅET (0 fejl, 12 adv.), på main efter BESTÅET (0 fejl, 11 adv.); regression, budget, sammenlign, tilbudsgrupper, pool_pris (alle tre tilstande), nyt_browser, soeg_browser, sammenlign_browser og sidefod_browser BESTÅET. Data genskabt (byg_retter → byg_opskrifter: indholdsmæssigt identisk, 281 vt); kun spar 67→65, de 8 andre butikker uændrede. Accept (1)–(4) opfyldt. Revert-prøve gjort. Opfølgning til Ejeren: P17 er "Anton Landand eller Julius Andebryststeg", ikke andelår – spar-29 "Andelår i ovn med rødkål og kartofler" har samme fejlkobling (under 450 kr); byg_retter.py bør afvise retter over 450 kr. Til brugerprøve: nej. Se ai/rapporter/2026-12-11-kontrol.md.

**Sidst kontrolleret: 2026-12-10, kørsel 3** (ca. 09:10 UTC, sky, planlagt). main 6bc8c71 BESTÅET (0 fejl, 14 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:12 UTC, main 31404dc; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-10; skærmbilleder ikke åbnet). Seneste egne sammenlægning (ai/2026-12-10-monotoni, 493ab04^..898bc57) giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-10-ux stadig 585c5d1 (afvist i kørsel 2), ai/2026-12-09-ux, ai/2026-12-09-monotoni og ai/2026-12-08-kost-trin1 uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright 1.65.2 midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-10-ux). main 4d23b57 BESTÅET (0 fejl, 13 adv.), regression BESTÅET. HELBRED GRØN (06:57 UTC, main d9259ff; siden da kun ai/-filer), BROWSER GRØN (2026-12-10; skærmbilleder ikke åbnet). Egen måling: sw.js v6, og retter.json og index.html er identiske med main. Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-10-ux (585c5d1, klasse A, [UX] Gode tilbud: småting, forsøg 2 af 3) AFVIST – indholdsfejl (Ejerens acceptkriterium (2) er brudt).** Kontrol på grenen er BESTÅET (0 fejl, 12 adv.), og prøve-sammenlægningen med main er BESTÅET (0 fejl, 13 adv.). Regression, tilbudsgrupper, gruppe_browser (Chromium), budget, sammenlign og sammenlign_browser er BESTÅET. Selve rettelsen virker: i Chromium hopper rækker hverken ved afkrydsning i en åben gruppe eller ved fold ud/ind (bilka, rema, netto). Men mutationen M4 fanges stadig ikke (`renderListe` viser `linjer` i stedet for `udfoldet`): både tilbudsgrupper.js og gruppe_browser.js består. Med M4 hopper en afkrydset række fra nr. 5 til nr. 7, når gruppen foldes ud. Ret kun testene: tjek fold ud med en række, der allerede er afkrydset, og tjek rækkens plads (ikke kun antallet) i gruppe_browser.js. Vis derefter, at M4 gør testene røde. Én rettelse tilbage. Se ai/rapporter/2026-12-10-kontrol.md, kørsel 2.

Kørsel 1: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-10-monotoni). main 3459497 BESTÅET (0 fejl, 13 adv.), regression BESTÅET. HELBRED GRØN (05:15 UTC, main 45bb605; siden da kun ai/-filer), BROWSER GRØN (2026-12-10; skærmbilleder ikke åbnet). Egen måling: sw.js v6, retter.json identisk med main. Ingen ændringer udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-10-monotoni (898bc57, klasse A, [TEST] monotoni-måling, forsøg 3 af 3) SLÅET SAMMEN (lineær på main: 493ab04, 8b5bedf, 898bc57 – pull --rebase fladede merge-committen ud; tilbagerulning: git revert 493ab04^..898bc57).** Kontrol på grenen BESTÅET (0 fejl, 14 adv.; den nye advarsel er målingen selv: lidl 2+0 +45,30 kr). Regression, budget, sammenlign, tilbudsgrupper, pool_pris og sammenlign_browser BESTÅET. Accept (1)–(4) og Ejerens punkt (1)–(5) er opfyldt. Netto 2+0 +2,25 kr vises nu. Rød-hold: uden rettelsen afviger normal og omvendt rækkefølge i 5 felter; en roteret rækkefølge giver samme tabel; et crash viser beskeden; uden node: "IKKE MÅLT". Efter sammenlægningen på main: kontrol BESTÅET (0 fejl, 14 adv.), regression BESTÅET, nyt_browser og soeg_browser BESTÅET. Til brugerprøve: nej. Se ai/rapporter/2026-12-10-kontrol.md.

Kørsel 3: 2026-12-09, kørsel 3 (ca. 09:12 UTC, sky, planlagt). main ce5362b BESTÅET (0 fejl, 14 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:05 UTC, main 7585d18; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-09; skærmbilleder ikke åbnet). Seneste egne sammenlægning 9290924 giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-09-ux stadig a823035 og ai/2026-12-09-monotoni stadig 4dd4463 (begge afvist i dag), ai/2026-12-08-kost-trin1 stadig fa07db3 (parkeret), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-09, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright 1.65.2 midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-09-ux). main 6d52a73 BESTÅET (0 fejl, 14 adv.), regression BESTÅET. HELBRED GRØN (06:56 UTC, main 1449594; siden da kun ai/-filer), BROWSER GRØN (2026-12-09; skærmbilleder ikke åbnet). Ingen ændringer er udgivet uden kontrol. Ingen tilbagerulning.
**ai/2026-12-09-ux (a823035, klasse A, [UX] Gode tilbud: småting, forsøg 1 af 3) AFVIST – indholdsfejl.** Kontrol på grenen er BESTÅET (0 fejl, 13 adv.). Regression, budget, sammenlign, tilbudsgrupper, nyt_browser, soeg_browser, sammenlign_browser og sidefod_browser er BESTÅET. "Vis 1 mere" er korrekt (rema morgenmad, 5 rækker), og fold ud/ind holder rækkefølgen i Chromium. Fejlen: i en udfoldet gruppe flytter en række, man krydser af, straks fra nr. 7 til nr. 5, og nabo-rækken glider ind under fingeren. Fjerner man fluebenet, flytter den tilbage. Det sker i bilka og rema, og på main sker det ikke. Det bryder designets "ingen række hopper", og et dobbelttryk rammer den forkerte vare. Ret: rækkefølgen i den udfoldede visning må ikke ændre sig ved afkrydsning (fx husk den foldede rækkefølge fra, da gruppen blev foldet ud), plus en test i renderListe. Mindre: testen opdager ikke, hvis renderListe holder op med at bruge `udfoldet` (mutation M4 består). Se ai/rapporter/2026-12-09-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-09, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-09-monotoni). main b2fe346 BESTÅET (0 fejl, 13 adv.), regression BESTÅET. HELBRED GRØN (05:52 UTC, main 5219201; siden da kun ai/-filer), BROWSER GRØN (2026-12-08; skærmbilleder ikke åbnet). Egen måling 06:55 UTC: sw.js v6, index.html og retter.json er identiske med main. Ingen tilbagerulning.
**ai/2026-12-09-monotoni (4dd4463, klasse A, [TEST] monotoni-måling, forsøg 2 af 3) AFVIST – indholdsfejl.** Kontrol på grenen er BESTÅET (0 fejl, 14 adv.). Regression, budget, sammenlign og sammenlign_browser er BESTÅET, og tabellen kan genskabes. Id-lækagen fra forsøg 1 er væk, og alle kopier er billigere. Fejlen: `donorer(b)` vælger efter `smagScore`, som afhænger af `state.boern` fra den forrige butiks sidste kørsel. Med omvendt rækkefølge af husstandene ændres 5 af 27 felter, og netto 2+0 +2,25 kr (kopi af netto-24, 20 kr mod 59 kr, brugt i ugen) overses. Accept (2) er derfor brudt. Ret: fast husstand før donorvalget eller donorer pr. husstand, plus et tjek af omvendt rækkefølge. Mindre: fejltekst ved node-fejl, "IKKE MÅLT" ved én ikke-billigere kopi, donor bør vises med navn. Én rettelse tilbage. Se ai/rapporter/2026-12-09-kontrol.md.

Kørsel 3: 2026-12-08, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main da8d203 BESTÅET (0 fejl, 14 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:07 UTC, main edac215; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-08; skærmbilleder ikke åbnet). Seneste egne sammenlægning 9290924 giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-08-kost-trin1 stadig fa07db3 (afvist i kørsel 2, parkeret), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-08, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-08-kost-trin1). main 9a244ce BESTÅET (0 fejl, 13 adv.), regression BESTÅET. HELBRED GRØN (06:53 UTC), BROWSER GRØN (skærmbilleder ikke åbnet). Ingen tilbagerulning.
**ai/2026-12-08-kost-trin1 (fa07db3, klasse H, kost trin 1 "Uden svinekød", forsøg 7) AFVIST – indholdsfejl → stadig PARKERET, Ejeren har kravet.** Grenen BESTÅET (0 fejl, 13 adv.), og prøve-sammenlægningen med main er også BESTÅET. Uden valg er alle 36 kombinationer identiske med main, og rapportens tabel passer. Ordlisten er i orden: der er ingen lækager med en bredere liste i 9 butikker, 36 par og Byt. Fejlene: (R1) hele gruppeteksten i et tilbud testes, så 89 retter uden svin fjernes (bl.a. MENY M91 → "Helstegt kylling" og alle oksekødsretter, M63 → alle torskeretter, Bilka B26/Netto N37 → bolognese, lasagne, chili). Rapportens forklaring af prisspringet ("svinekød er billigst") passer derfor ikke: uden gruppetekst er Netto 639 i stedet for 840 og MENY 664 i stedet for 893. (R3) `start()`/`gendan()` filtrerer ikke gemte valgte retter: med "Uden svinekød" og en gemt eller sky-tilstand med netto-4 står "Stegt flæsk" på planen og "2 × Flæsk i skiver" på indkøbslisten. Procedural: konflikt med main i scripts/tests/kontrol.py. Se ai/rapporter/2026-12-08-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-08, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-08-kontrol-forbedringer). main 5c0b8c0 før: BESTÅET, regression BESTÅET. HELBRED GRØN (04:27 UTC), BROWSER GRØN (skærmbilleder ikke åbnet). Egen måling: udgivet sw.js v6, og retter.json og index.html er identiske med main. Ingen tilbagerulning.
**ai/2026-12-08-kontrol-forbedringer (0058aae, klasse A, forsøg 2) SLÅET SAMMEN** (merge 9290924; rul tilbage med `git revert -m 1 9290924`). Kontrol på grenen og på main efter: BESTÅET (0 fejl, 13 adv.). Regression, budget, sammenlign og sammenlign_browser.py er BESTÅET. Accept (1)–(4) og Ejerens tillæg er opfyldt. Rød-hold R1–R7 er bestået: ingrediens, trin og forældreløs mappe med æøå fanges; synkron throw, ødelagt fixtur og TypeError giver læselig tekst; en mutation af fejltekst() fanges af det nye afsnit 10. Revert-prøve gjort. Opfølgning: `Error [ERR_…]:` matches ikke. Til brugerprøve: nej. Afløser ai/2026-12-07-kontrol-forbedringer. Se ai/rapporter/2026-12-08-kontrol.md.

Kørsel 3: 2026-12-07, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 116cc0a BESTÅET (0 fejl, 14 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:12 UTC, main d9a9d88; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-07; skærmbilleder ikke åbnet). Seneste egne sammenlægning 526befc giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-07-ux stadig 3fb4f44 (afvist i kørsel 2, parkeret), ai/2026-12-07-kontrol-forbedringer stadig 7f57c86 (afvist i kørsel 1), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-07, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-07-ux). main 9581da7 BESTÅET (0 fejl, 13 adv., alle Chromium-tests kørt), regression BESTÅET, sammenlign_browser BESTÅET. HELBRED GRØN (06:59 UTC), BROWSER GRØN (2026-12-06; skærmbilleder ikke åbnet). Egen måling: sw.js v6, retter.json og index.html identiske med main. Ingen tilbagerulning.
**ai/2026-12-07-ux (3fb4f44, klasse H, kostvalg forsøg 6) AFVIST – indholdsfejl → stadig PARKERET, Ejeren har kravet.** Uden kostvalg er alt byte-identisk med main (46 butiksvalg × 4 husstande, live-data), og kontrol på grenen er BESTÅET (0 fejl, 13 adv.). Fejlene: (1) `steg` som delstreng rammer MENY's gulerodstilbud M15 ("kan spises rå, stegte …"), så 4 af 6 vegetarretter fjernes og MENY's veg-pulje falder til 2 (bryder Ejerens (b)). (2) "pulled pork" fanges ikke. rema-17 holdes kun ude, fordi tilbud R84 nævner "Frilandsgris"; uden det ord vises retten under begge valg og kommer i veg-ugeforslaget, og kost.js er stadig BESTÅET (samme fejltype som forsøg 4). (3) Med to butikker, fx MENY + Bilka under veg, har puljen 7 retter, men ugeforslaget kun 1–2, og der kommer ingen besked (12 af 36 par). (4) "Sammenlign butikker" viser "Min Købmand – Billigst – 0 kr" for 0 retter. Procedural: før/efter-tabel med ugepris og linjer mangler (genskabt i rapporten). Pesto som tvivlsvare er ikke gjort; Ejeren afgør det. Se ai/rapporter/2026-12-07-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-07, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-07-kontrol-forbedringer). main d6932ee BESTÅET (0 fejl, 14 adv.), regression BESTÅET. HELBRED GRØN (2026-12-07 00:20 UTC), BROWSER GRØN (2026-12-06; skærmbilleder ikke åbnet). Egen måling: begge domæner sw.js v6, retter.json og index.html identiske med main. Ingen tilbagerulning.
**ai/2026-12-07-kontrol-forbedringer (7f57c86, klasse A) AFVIST – indholdsfejl, forsøg 1 af 3.** Kontrol-delen (b) er god: grenen BESTÅET (0 fejl, 13 adv., alle Chromium-tests), og rød-hold R1–R6 (ændret ingrediens/trin/mængde, forældreløse mapper) fanges uden falsk alarm. Men `fejltekst()` i regression.py viser kildekodelinjen i stedet for beskeden ved synkron `throw`: to scripts i index.html giver "…if (scripts.length !== 1) throw new Error('forventede ét …' + scripts.length);" i stedet for "Error: … fandt 2". Ret: foretræk en linje, der begynder med `XxxError: `. Mindre: "opskriftssider i orden" vises også, når de nye fejl findes. Se ai/rapporter/2026-12-07-kontrol.md.

HELBRED.md: GRØN (2026-12-06 06:49 UTC, begge domæner, main 7b7c669). BROWSER.md: GRØN (2026-12-06). **main er GRØN igen** efter sammenlægningen af ai/2026-12-04-pris-loft (merge 526befc): kontrol.py BESTÅET (0 fejl, 17 adv.), regression BESTÅET. mix-128 (565 kr) holdes nu ude af minkoebmands "Vælg selv" med en advarsel. Kostvalg forsøg 5 (ai/2026-12-06-ux) er AFVIST i kørsel 2, fordi `lam` rammer "Änglamark" og fjerner æggeretter. Ifølge Ejerens regel tæller det ikke som et forsøg.

**Sidst kontrolleret: 2026-12-06, kørsel 3** (sky, planlagt: main BESTÅET, regression BESTÅET, ingen nye grene). Kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, alle Chromium-tests kørt; udløst af push på ai/2026-12-06-ux). main 686d45e BESTÅET (0 fejl, 17 adv.), regression BESTÅET. HELBRED GRØN (06:49 UTC, main 7b7c669), BROWSER GRØN; udgivet index.html identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-06-ux (cbf15d4, klasse H, kostvalg forsøg 5) AFVIST – accept (2) brudt; tæller ikke som indholdsfejl efter Ejerens regel 2026-12-06.** Ordlisten er nu i orden: egen bred kontrolliste over 9 butikker, 36 butikspar og alle butikker under begge valg fandt ingen svin/kød/fisk (retnavn, ingredienser og tilbudstekst), og to mutationer blev fanget. Men `lam` i KOST_KOED.del rammer "Änglamark" (Coop: 365, Kvickly, Meny) og "Lammefjordskartofler" (Lidl). Æggeretter som "Rösti med spejlæg og spinat" fjernes derfor under "Ingen kød eller fisk", og puljen falder til 365: 1 og kvickly: 2 (4 og 7 med `lam` i ordstart). Procedural: konflikt med main i index.html ved pool() (pris-loft), før/efter-tabel for 9 butikker mangler, kontrol på grenen FEJLET (kun mains gamle mix-128). Se ai/rapporter/2026-12-06-kontrol.md, kørsel 2.

Kørsel 3: 2026-12-06, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 736566c BESTÅET (0 fejl, 18 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt via node), regression BESTÅET. HELBRED GRØN (07:43 UTC, main bd9d81e; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-06; skærmbilleder ikke åbnet i denne kørsel). Seneste egne sammenlægning 526befc giver ingen grund til tilbagerulning. Ingen nye eller ændrede grene: ai/2026-12-06-ux stadig cbf15d4 (afvist i kørsel 2), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 1: (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp, alle Chromium-tests kørt; udløst af push på ai/2026-12-04-pris-loft). main 6da5737 før: FEJLET (1 fejl, 16 adv.; samme datafejl mix-128, ikke en sammenlægning), regression BESTÅET. HELBRED GRØN, BROWSER GRØN. Ingen tilbagerulning.
**ai/2026-12-04-pris-loft (19a8673, klasse H) SLÅET SAMMEN** (merge 526befc, dagens 1. H – rul tilbage med `git revert -m 1 526befc`). Tabellen er nu rettet og passer med de genskabte tal på grenens data (164f31e). På dagens data (nye rema/lidl-aviser) er 52 tilfælde (9 butikker + 4 kombinationer × 2+2/2+0/6+4/1+0) identiske i ugeforslag, ugepris og indkøbslinjer; kun minkoebmands pulje 57→56 (mix-128). Rød-hold R1–R6 (gemt udelukket ret, to mutationer fanget, 45 butiksvalg × 3 husstande uden ret over 450 kr, æøå/0 børn), revert-prøve gjort. Kontrol på prøvesammenlægning og main efter: BESTÅET (0 fejl, 17 adv.); regression, budget, sammenlign, sammenlign_browser.py BESTÅET. Accept (1)–(6) opfyldt. Til brugerprøve: nej. Se ai/rapporter/2026-12-06-kontrol.md.

Kørsel 4: 2026-12-05, kørsel 4 (ca. 09:10 UTC, sky, planlagt). main bd4dc53 FEJLET (1 fejl, 14 adv.: samme datafejl – minkoebmand mix-128 565 kr i "Vælg selv", fra tilbudsrutinens data, ikke en sammenlægning, ingen tilbagerulning; sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:57 UTC), BROWSER GRØN (2026-12-05). Ingen nye eller ændrede grene: ai/2026-12-04-pris-loft stadig 4c6f1d9 og ai/2026-12-05-ux stadig 03efc1a (begge afvist i dag), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 3: 2026-12-05, kørsel 3 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright 1.65.2 midlertidigt i /tmp, så alle Chromium-tests er kørt; udløst af push på ai/2026-12-05-ux). main 13716f2 FEJLET (1 fejl, 14 adv.; samme datafejl), regression BESTÅET. HELBRED GRØN, BROWSER GRØN. Egen måling: udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-05-ux (03efc1a, klasse H, kostvalg forsøg 4 = Ejerens ekstra forsøg) AFVIST – indholdsfejl → PARKERET, Ejeren har kravet.** Ordlisten i kategorier.js fanger ikke "pepperoni" (heller ikke gyros, scampi og serrano under "Ingen kød eller fisk"). 365-13 "Pizza med pepperoni" holdes i dag kun ude, fordi tilbud D142 tilfældigvis siger "skinkestrimler eller Coop pepperoni". Med D142 = "Coop pepperoni" bliver retten vist og foreslået i ugeforslaget under begge kostvalg (accept (1) og (2) er brudt). Privatlivet er bestået (egne Chromium-forsøg med falsk Supabase, sky-husstand og sky-række med kost: intet sendes, skyen ændrer aldrig valget). Uden kostvalg er 180 ugeforslag og alle indkøbslinjer identiske med main. Procedural: kontrol.py FEJLET (mains datafejl; grenen skal ligge oven på pris-loft, og prøve-sammenlægningen giver konflikt i index.html ved pool()), og før/efter-tabellen bruger fixturtal og "grupper", ikke indkøbslinjer (rigtige tal står i rapporten). Se ai/rapporter/2026-12-05-kontrol.md, kørsel 3.

Kørsel 2: 2026-12-05, kørsel 2 (GitHub Actions med Chromium og Python-Playwright; node-Playwright ikke installeret, så nyt_browser.js er IKKE kørt; udløst af push på ai/2026-12-04-pris-loft). main b37795a FEJLET (1 fejl, 14 adv.; samme datafejl), regression BESTÅET. HELBRED GRØN (06:50 UTC), BROWSER GRØN. Egen måling: udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-04-pris-loft (4c6f1d9, klasse H) AFVIST – procedural, tæller ikke (forsøg 1 stadig ubrugt; 3. procedurale afvisning; grenen er ikke ændret ud over rapporten).** 4c6f1d9 retter kun backtick-teksten. Tabellen er uændret: "Retter i planen 5 → 5" (rigtigt: 7) og "Linjer i liste 3 → 3" (regressionens prøveliste, ikke indkøbslistens 33–43 linjer). Koden er byte-identisk med 121b213. Kontrol på grenen BESTÅET (0 fejl, 15 adv.), og regression, budget, sammenlign, sammenlign_browser.py og pool_pris (alle tre tilstande) er BESTÅET. Se ai/rapporter/2026-12-05-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-05, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-04-pris-loft). main 164f31e FEJLET (1 fejl, 13 adv., alle Chromium-tests kørt; samme datafejl), regression BESTÅET. HELBRED GRØN (05:15 UTC), BROWSER GRØN (mob_1_forside.png set); egen måling: udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-04-pris-loft (121b213, klasse H) AFVIST – procedural, tæller ikke (forsøg 1 stadig ubrugt; 2. procedurale afvisning).** Rapportens nye tabel passer ikke med de genskabte tal: "Retter i planen 5 → 5" (rigtigt: 7) og "Linjer 3 → 3" er regressionens prøveliste, ikke indkøbslistens linjer (rigtigt: 33–43). Backtick-tekst er spist af skallen. Ugepriserne passer. Indholdet er bestået: kontrol på grenen BESTÅET (0 fejl, 14 adv., alle Chromium-tests), regression, budget, sammenlign, sammenlign_browser.py, pool_pris (alle tre tilstande); 180 ugeforslag og alle indkøbslinjer identiske, kun puljen minkoebmand 57→56 og lidl+minkoebmand 207→206; rød-hold R1–R5 (gårsdagens nedbrudshul i --uden-loft er lukket), revert-prøve gjort. **Ret kun tabellen** (de rigtige tal står i ai/rapporter/2026-12-05-kontrol.md). Se ai/rapporter/2026-12-05-kontrol.md.

Kørsel 3: 2026-12-04, kørsel 3 (ca. 09:15 UTC, sky, planlagt). main 5c46823 FEJLET (1 fejl, 13 adv.: samme datafejl – minkoebmand mix-128 565 kr i "Vælg selv", fra uge 50-data a18b61b, ikke en sammenlægning, ingen tilbagerulning; sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:01 UTC, begge domæner, retter.json identisk med main, sw.js v6), BROWSER GRØN (2026-12-04; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-12-04-pris-loft stadig d03f5a0 og ai/2026-12-04-ux stadig fe0b607 (begge afvist i dag), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-04, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-04-ux). main f3b11af FEJLET (1 fejl, 12 adv., alle Chromium-tests kørt; samme datafejl), regression BESTÅET. Intet slået sammen, ingen tilbagerulning.
**ai/2026-12-04-ux (fe0b607, klasse H, kostvalg) AFVIST – indholdsfejl, forsøg 3 af 3 → PARKERET, Ejeren har kravet.** Privatlivet er rettet: intet `kost` i upsert eller updateUser (Chromium, falsk Supabase). Men `start()` bruger `anvendHusstand(brugerH || lokalH)`, så for en logget ind bruger tages husstanden fra skyen: kostvalget glemmes ved genindlæsning (lokal "svin" → "alt", og det lokale valg overskrives med "alt"), og en gammel sky-husstand med `kost` slår igennem (lokal "svin" → "veg"; ny enhed → "veg"). Bryder "Valget gemmes lokalt" og N3 (2), (3), (4). Procedural: kontrol.py FEJLET (main's datafejl), før/efter-tabel mangler. Bestået: regression, kost.js, kost_browser.js, budget, sammenlign (fingeraftryk = main), sammenlign_browser.py. Se ai/rapporter/2026-12-04-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-04, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-04-pris-loft). main d71a366 FEJLET (1 fejl, 13 adv., se ovenfor), regression BESTÅET. Egen måling: udgivet side = main (sw.js v6, retter.json identisk). Intet slået sammen, ingen tilbagerulning.
**ai/2026-12-04-pris-loft (d03f5a0, klasse H) AFVIST – procedural, tæller ikke (forsøg 1 stadig ubrugt).** Rapporten mangler ugepris og indkøbslinjer før/efter for de 9 butikker (H-punkt 2, accept 4); kun antal retter er med. Indholdet er bestået: kontrol på grenen BESTÅET (0 fejl, 13 adv., alle Chromium-tests kørt), regression, budget, sammenlign, sammenlign_browser.py, nyt_browser; 180 ugeforslag (45 butiksvalg × 4 husstande) identiske; kun puljen minkoebmand 57→56 og lidl+minkoebmand 207→206; rød-hold 5 mutationer, revert-prøve gjort. **Ret kun rapporten** (tabellen står i ai/rapporter/2026-12-04-kontrol.md) – så kan grenen slås sammen uden kodeændring, og main bliver grøn. Bemærkninger: `--uden-loft` tæller et nedbrud som bestået rød-hold; advarslen dækker ikke butikspar. Se ai/rapporter/2026-12-04-kontrol.md.

Kørsel 3: 2026-12-03, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main b19c2f4 BESTÅET (0 fejl, 12 adv. – sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:11 UTC, main 01a03d8; siden da kun ai/-filer ændret), BROWSER GRØN (2026-12-03; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-12-03-ux stadig 8c7329c (afvist i kørsel 2), øvrige uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-03, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-03-ux). main 51a0dba BESTÅET (0 fejl, 11 adv., alle Chromium-tests kørt), regression BESTÅET. HELBRED GRØN (06:45 UTC), BROWSER GRØN. Ingen tilbagerulning.
**ai/2026-12-03-ux (8c7329c, klasse H, kostvalg) AFVIST – indholdsfejl, forsøg 2 af 3.** `gemHusstand()` er rettet, men `kost` ligger nu i `state`, og `gemSky()` sender hele `state` til Supabase-tabellen `brugerdata` (index.html ca. linje 1080); ved login gendanner `gendan()` det igen fra skyen. Gentaget med falsk Supabase: upsert brugerdata `{"kost":"svin"}`. Bryder "gemmes lokalt" og Sikkerhed N3 (1), (3), (4). Procedural (tæller ikke): grenen mangler 11d670e (alene FEJLET på søgetesten); før/efter-tabel mangler i rapporten. Bestået: prøve-sammenlægning BESTÅET (0 fejl, 13 adv.), regression, kost.js, kost_browser.js, budget, sammenlign, tilbudsgrupper, pool_pris, sammenlign_browser.py; uden kostvalg identisk i 9 butikker × 3 husstande; bred ordliste og indkøbslister under begge valg: 0 rigtige træffere; 3 mutationer fanget. Se ai/rapporter/2026-12-03-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-03, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-03-soegetest). main 2e8c75e før: FEJLET (2 fejl: søgetesten "pølse"/"pølser" 0/0 efter uge 49-data fra 365, 186d381 – tilbudsrutinen, ikke en sammenlægning, ingen tilbagerulning), regression BESTÅET. Egen måling: udgivet retter.json identisk med main, sw.js v6.
**ai/2026-12-03-soegetest (A, c7b3a62) SLÅET SAMMEN** (merge 11d670e – rul tilbage med `git revert -m 1 11d670e`). Kontrol på grenen og på main efter: BESTÅET (0 fejl, 11 adv.; begge søgetest kørt i Chromium). Regression BESTÅET. Accept (1)–(4) opfyldt; index.html og data urørt. Rød-hold 4/4 mutationer af søgningen fanget i både Python og node (bl.a. brudt pølse/pølser, som ikke findes i butikken i dag). Revert-prøve gjort. Til brugerprøve: nej. main er GRØN igen. Se ai/rapporter/2026-12-03-kontrol.md.

Kørsel 3: 2026-12-02, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main e63343b BESTÅET (0 fejl, 9 adv. – sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; sammenlign_browser, søgetest og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:18 UTC, begge domæner, retter.json identisk med main, sw.js v6), BROWSER GRØN (2026-12-02; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-12-02-ux stadig 3e3dbf6 og ai/2026-12-02-vegetar stadig 923763d (begge afvist i dag), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-02, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-02-ux). main 65d27ef BESTÅET (0 fejl, 8 adv., alle Chromium-tests kørt), regression BESTÅET. HELBRED GRØN (06:58 UTC), BROWSER GRØN. Ingen tilbagerulning. ai/2026-12-02-vegetar uændret (923763d) – intet nyt forsøg.
**ai/2026-12-02-ux (3e3dbf6, klasse H, kostvalg) AFVIST – indholdsfejl, forsøg 1 af 3.** (1) Ved "Uden svinekød" står "Krondyrgryde med rodfrugter" i puljen hos lidl (også netto+lidl, meny+lidl+bilka), og indkøbslisten viser "DELUXE Vildtsalami" (L378). `kostPasser()` tjekker kun ingrediensnavne, ikke det tilbud, der vises. (2) `gemHusstand()` sender `kost` til Supabase; kravet siger "gemmes lokalt" (bekræfter Sikkerhed N3). Bestået: kontrol (0 fejl, 10 adv.), regression, regression.js byte-identisk med main (9 butikker), budget, sammenlign, tilbudsgrupper, pool_pris, sammenlign_browser, kost.js og kost_browser.js; ordlisterne mod alle retter, kantsager. Se ai/rapporter/2026-12-02-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-02, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-02-vegetar). main f431676 BESTÅET (0 fejl, 9 adv.), regression BESTÅET. HELBRED GRØN, BROWSER GRØN; egen måling: udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning. Til tilbudsrutinen: main's opskrifter.json har to udløbne tilbud (L19 Lidl-mælk 8 kr, udløb 2026-12-01; D22 365-bacon, udløb 2026-11-30) – forsvinder ved næste genbygning.
**ai/2026-12-02-vegetar (923763d, klasse H – rører scripts/byg_bibliotek4.py og ændrer ugeforslaget; rapporten siger A) AFVIST – indholdsfejl, forsøg 1 af 3.** (1) netto: hytteost → N89 "Tjia hytteostsalat"; netto-51 kommer i 2+0-ugeforslaget med "2 × Tjia hytteostsalat" på listen. (2) Rå rødkålssalat ("Snit rødkålen helt fint") kobles til syltet "Beauvais Herregårdsrødkål" hos meny, bilka og minkoebmand – i 2+0-forslaget alle tre. (3) rema-61: rugbrød → "Rugbrødssnacks". Accept (1) (meny 9, rema 4, 365 10) og (2) (køkkener) er ikke opfyldt. Procedural: rapportens "indkøbslinjer 5→5" er antal nøgler, ikke linjer (rigtige tal 15–28). Bestået: kontrol (0 fejl, 12 adv.), regression, budget, sammenlign, tilbudsgrupper, pool_pris, sammenlign_browser, nyt_browser, genbygning identisk, ugepriser passer med rapporten; lidls +4 kr er forklaret (udløbet L19, ikke de nye retter). Se ai/rapporter/2026-12-02-kontrol.md.

Kørsel 3: 2026-12-01, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 9d682bd BESTÅET (0 fejl, 9 adv. – sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; søgetest, sammenlign_browser og nyt_browser kørt), regression BESTÅET. HELBRED GRØN (07:12 UTC, begge domæner, retter.json identisk med main, sw.js v6), BROWSER GRØN (2026-12-01; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-12-01-ux (41bed67) er allerede på main som 8c2dbdc + 98910d6 (forskellen er kun den senere H-sammenlægning 3b5455b, som grenen er ældre end); øvrige grene uændrede og allerede afgjort – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-12-01, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node; node-Playwright midlertidigt i /tmp; udløst af push på ai/2026-12-01-ux). main d5f3d79 før: BESTÅET (0 fejl, 8 adv.), regression BESTÅET. HELBRED GRØN (06:52 UTC), BROWSER GRØN; udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-01-ux (A, forsøg 2 på Ejerens nye krav "Nye tilbud siden sidst") SLÅET SAMMEN** (lineært som 8c2dbdc + 98910d6 – rul tilbage med `git revert --no-commit 8c2dbdc^..98910d6 && git commit`). nyt_browser.js er faktisk kørt: værste tilfælde er 96,9 px og 1 tekstlinje ved 390/360/320 px. Prøve-sammenlægningen og main efter er BESTÅET (0 fejl, 8 adv.). Regression, budget, sammenlign og sammenlign_browser er BESTÅET, og regression.js-udskriften er byte-identisk med main (9 butikker uændrede). Accept (1)–(8) er opfyldt. Rød-hold 4/4 (Inter/DejaVu/serif/monospace, ny uge efter luk, skrald i lager, skærmbilleder 320/390). Revert er prøvet. Til brugerprøve: ja. Ikke tjekket: mørk tilstand, iOS Safari. Se ai/rapporter/2026-12-01-kontrol.md, kørsel 2.

Kørsel 1: 2026-12-01, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node, udløst af push på ai/2026-12-01-kontrol-rettelser). main d2e26e2 før: BESTÅET (0 fejl, 1 adv., alle Chromium-tests kørt), regression BESTÅET. Egen måling: udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-12-01-kontrol-rettelser (H, forsøg 2) SLÅET SAMMEN** (merge 3b5455b, dagens 1. H – rul tilbage med `git revert -m 1 3b5455b`). Kontrol på grenen og på main efter: BESTÅET (0 fejl, 8 adv.; 7 er de nye vegetar-advarsler). Regression, byggertest, daekning, budget, sammenlign, tilbudsgrupper, pool_pris (også --kunstig) og sammenlign_browser er BESTÅET. Før/efter er genskabt: regression.js er byte-identisk på main og grenen, og genbygningen er identisk. Rød-hold: 21 kantsager, 2 mutationer fanget, og live-genbygningen går igennem. Revert er prøvet. Accept (1)–(4) er opfyldt. Bemærkning: sammensatte former ("risnudelsalat") fanges ikke. Til brugerprøve: nej. Se ai/rapporter/2026-12-01-kontrol.md.

**2026-11-29: main er GRØN igen.** ai/2026-11-29-backend (H, forsøg 3 på "dyre retter") er slået sammen (merge 4670326 – rul tilbage med `git revert -m 1 4670326`). De 6 dyre/fejlkoblede retter (bilka 2, spar 4) er væk, bilkas fire biblioteksretter over 450 kr i "Vælg selv" er rettet (roastbeef-typen matcher ikke længere B162 Oksemørbrad), og kontrol.py fanger nu også retter over 450 kr i "Vælg selv" (pool_pris.js). (Main var rød 2026-11-27 – 2026-11-29 af uge 49-aviserne, ikke af en sammenlægning.)

**2026-11-17: "Hvor handler du?" (090801b) og flueben-CSS'en (4211735) er RULLET TILBAGE** – main var rød (kontrol.py FEJLET i Chromium: sammenlign_browser.py går ned på de nye målinger fra sammenlign_side.js). Siden er tilbage på butiksvalget fra før 2026-11-16 kl. 14.

Kørsel 3: 2026-11-30, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main b5cff61 BESTÅET (0 fejl, 2 adv. – sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; søgetesten og sammenlign_browser kørt via node), regression BESTÅET. HELBRED GRØN (07:00 UTC, begge domæner, retter.json identisk med main, sw.js v6), BROWSER GRØN (2026-11-30; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-11-30-ux stadig c4672c0 og ai/2026-11-30-kontrol-rettelser stadig 113a999 (begge afvist i dag), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-30, kørsel 2 (GitHub Actions med Chromium, Python-Playwright og node, node-Playwright installeret midlertidigt i /tmp, udløst af push på ai/2026-11-30-ux). main f13d29a BESTÅET (0 fejl, 1 adv.), regression BESTÅET. HELBRED GRØN (06:51 UTC), BROWSER GRØN. Ingen tilbagerulning.
**ai/2026-11-30-ux (A, c4672c0, "Nye tilbud siden sidst", Ejerens nye krav) AFVIST – indholdsfejl, forsøg 1 af 3 på det nye krav:** grenens egen test nyt_browser.js fejler, når den faktisk kører, så kontrol.py er FEJLET (1 fejl): "værste tilfælde (390 px): 90 px, 3 tekstlinjer". Testen blokerer Google Fonts og måler med maskinens reserveskrift. Med Inter er det 74 px og 2 linjer, men med reserveskrift ved 390 px og med Inter ved 360 px er det 3 linjer (4 ved 320 px). Rapportens "BESTÅET" er fra en kørsel, hvor testen var IKKE KØRT. Logikken er ellers bestået: accept (1)–(4), (6) og (7), regression, og "Se ugens forslag" fra alle trin. Se ai/rapporter/2026-11-30-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-30, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node, udløst af push på ai/2026-11-30-kontrol-rettelser). main d5c5350 BESTÅET (0 fejl, 1 adv., alle Chromium-tests kørt), regression BESTÅET. HELBRED og BROWSER er GRØNNE. Egen måling: den udgivne retter.json er identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-11-30-kontrol-rettelser (H, 113a999) AFVIST – procedural, tæller ikke (stadig forsøg 1):** rapporten mangler ugepris og indkøbslinjer for de 9 butikker (H-punkt 2). Indholdet er bestået i alle tjek: kontrol (0 fejl, 8 adv.), regression, byggertest, daekning, budget, sammenlign, tilbudsgrupper, pool_pris (også --kunstig), sammenlign_browser og accept (1)–(4). Genbygningen er identisk, før/efter er genskabt og uændret i 9 butikker, og revert-prøve er gjort. 3 mutationer er fanget. Bemærkning (ikke indholdsfejl, men bør rettes nu): "risnudel" i ental, "risnudlerne", "rispapirark" og "risottoen" fanges ikke af ris → kiks-tjekket. Backloggen mærker kravet [A], men det er H. Se ai/rapporter/2026-11-30-kontrol.md.

Kørsel 3: **2026-11-29, kørsel 3** (ca. 09:15 UTC, sky, planlagt). main 4de8509 BESTÅET (0 fejl, 6 adv. – sidefodens Chromium-test IKKE kørt, Python-Playwright mangler i sessionen; søgetesten kørt via node), regression BESTÅET. HELBRED GRØN (07:37 UTC, begge domæner, retter.json identisk med main, sw.js v6), BROWSER GRØN (2026-11-29; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-11-29-ux stadig ca10f72 (parkeret i kørsel 2), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-29, kørsel 2 (GitHub Actions med Chromium, Python- og node-Playwright, udløst af push på ai/2026-11-29-ux). main df05ddd BESTÅET (0 fejl, 5 adv.), regression BESTÅET; HELBRED GRØN (06:57 UTC), BROWSER GRØN; udgivet retter.json identisk med main, sw.js v6. Ingen tilbagerulning.
**ai/2026-11-29-ux (A) AFVIST – indholdsfejl, forsøg 3 af 3 → PARKERET, Ejeren har "Nye tilbud siden sidst".** Accept (5) er brudt: linjen er 109 px på 390 px (grænse 90) for Kvickly / SuperBrugsen, Min Købmand, alle valg med 2+ butikker og tocifrede antal (teksten brydes, og knapperne ryger på 3. linje). Testen måler kun 1 butik med 5 nye (præcis 90 px). Linjen flytter også #sim-plads 12 px mere end sin højde. Rettelsen af "Se ugens forslag" (går til forsiden) er i orden. Prøve-sammenlægning med main: kontrol BESTÅET, regression, budget, sammenlign, sammenlign_browser og nyt_browser er BESTÅET, og rød-hold 1–4 er bestået. Se ai/rapporter/2026-11-29-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-29, kørsel 1 (GitHub Actions med Chromium, Python-Playwright og node, udløst af push på ai/2026-11-29-backend). main c39aa2a før: FEJLET (de samme 4 fejl fra uge 49-data, ingen tilbagerulning), regression BESTÅET. HELBRED GRØN (05:16 UTC, begge domæner, retter.json identisk med main), BROWSER GRØN (2026-11-29; mob_1_forside.png set og i orden).
**ai/2026-11-29-backend (H, forsøg 3) SLÅET SAMMEN** (merge 4670326, dagens 1. H). Kontrol på grenen og på main efter: BESTÅET (0 fejl, 5 adv., alle Chromium-tests kørt). Regression, budget, sammenlign, sammenlign_browser og den nye pool_pris er BESTÅET. Genbygningen er identisk. Før/efter er genskabt: ugepris, ugeforslag og indkøbslister er uændrede i 9 butikker, og kun bilka 82→80 og spar 92→88 retter ændres. Rød-hold 5/5: gammel regel → fanges, gamle spar-retter → fanges, 36 butikspar → ingen over 450 kr, forældede id'er → ingen fejl, kunstig ret → fanges. Revert er prøvet. Accept (1)–(6) og [TEST]-kravets (1)–(4) er opfyldt. Bemærkning: hovedkommentaren i pool_pris.js er forkert (kopieret fra regression.js) – lille [TEST]-opfølgning. Til brugerprøve: nej. Se ai/rapporter/2026-11-29-kontrol.md.

Kørsel 3: 2026-11-28, kørsel 3 (sky, planlagt). main 0a9c8d3 FEJLET (de samme 4 fejl fra uge 49-data: bilka og spar over 450 kr – ikke en sammenlægning, ingen tilbagerulning; 6 adv., sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:57 UTC, begge domæner, retter.json identisk med main), BROWSER GRØN (2026-11-28; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene: ai/2026-11-28-ux stadig e78c43c, ai/2026-11-28-dyre-retter stadig e69a2de (begge afvist i dag), øvrige uændrede – intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-28, kørsel 2 (GitHub Actions med Chromium og Python- og node-Playwright, udløst af push på ai/2026-11-28-ux). main 2a4201f er FEJLET med de samme 4 fejl fra uge 49-data. Det skyldes ikke en sammenlægning, så der er ingen tilbagerulning. Regression er BESTÅET. HELBRED er GRØN (06:48 UTC), og BROWSER er GRØN.
**ai/2026-11-28-ux (A) AFVIST – indholdsfejl, forsøg 2 på "Nye tilbud siden sidst":** linjen vises på alle trin. Fra trin 2–5 sætter "Se ugens forslag" `state.trin = 'plan'` uden om `trinLaast` (index.html ca. linje 1396). Brugeren får så en tom trin 6-side, eller i produktion login-væggen "Din madplan er klar", selvom der ingen plan er. Print-rettelsen er korrekt og testet (mutation fanges). Bestået: kontrol på grenen (0 nye fejl, 5 adv.), regression, budget, sammenlign, tilbudsgrupper, soeg_browser, nyt_browser, sammenlign_browser, sidefod_browser, accept (1)–(5) og (7) samt rød-hold 1–8. Procedural (tæller ikke): accept (6) afventer, at main er grøn. Se ai/rapporter/2026-11-28-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-28, kørsel 1 (GitHub Actions med Chromium, Python- og node-Playwright, udløst af push på ai/2026-11-28-dyre-retter). main dc9e7ed FEJLET (de samme 4 fejl fra uge 49-data, ingen tilbagerulning), regression BESTÅET, alle Chromium-tests i kontrollen kørt. HELBRED GRØN (05:17 UTC, begge domæner, retter.json identisk med main), BROWSER GRØN.
**ai/2026-11-28-dyre-retter (H) AFVIST – indholdsfejl, forsøg 2:** accept (2) er ikke opfyldt. Bilkas to egne retter blev aldrig vist, fordi `pool()` erstatter dem med biblioteksopskrifterne af samme navn. Bilka viser derfor stadig 4 retter over 450 kr i "Vælg selv" (mix-133 521, mix-134 503, mix-135 490, mix-172 506 kr; roastbeef/mørbrad af okse koblet til B162 Oksemørbrad 429 kr). Kontrollen 2026-11-27 kaldte bilka-delen "i orden" ved en fejl, så Ejeren bør vurdere at give et ekstra forsøg. Procedural (tæller ikke): antal indkøbslinjer mangler i rapporten.
Bestået: kontrol på grenen (0 fejl, 5 adv.), regression, budget, sammenlign, tilbudsgrupper og sammenlign_browser. Genbygningen er identisk, og før/efter er genskabt (ugeforslag og indkøbslister uændrede i 9 butikker). Rød-hold 1–3 (forældede gemte id'er, æøå og 0 personer) er bestået. Spar-delen er korrekt. Intet slået sammen, ingen tilbagerulning. Se ai/rapporter/2026-11-28-kontrol.md.

Kørsel 3: 2026-11-27, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 972d782 FEJLET (de samme 4 fejl fra uge 49-data: bilka og spar over 450 kr, ingen tilbagerulning – ikke en sammenlægning; 5 adv., sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:01 UTC, begge domæner, retter.json identisk med main), BROWSER GRØN (2026-11-27). Ingen nye eller ændrede grene: ai/2026-11-27-dyre-retter stadig 96e609b, ai/2026-11-27-nye-tilbud stadig ed18dce, ai/2026-11-26-monotoni stadig d7b47f2 – alle allerede afvist, intet nyt forsøg talt. Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-27, kørsel 2 (GitHub Actions med Chromium, Python- og node-Playwright, udløst af push på ai/2026-11-27-nye-tilbud). main df7f62f FEJLET (de samme 4 fejl fra uge 49-data, ingen tilbagerulning), regression BESTÅET, HELBRED GRØN (06:51 UTC), BROWSER GRØN, udgivet retter.json identisk med main (sw.js v6). **ai/2026-11-27-nye-tilbud (A) AFVIST – indholdsfejl, forsøg 1:** linjen "N nye retter … Se ugens forslag ×" kommer med på den udskrevne indkøbsseddel (`@media print` skjuler `#uge-besked`, men ikke `#nyt-siden-sidst`). Procedural (tæller ikke): kontrol.py er FEJLET af de ældre datafejl (accept 6), og accept (3) "id" og (5) "uden scroll" skal omformuleres af Ejeren (id'erne er positionelle; (5) er ikke opfyldt på main). Ellers bestået: nyt_browser.js, regression, budget, sammenlign, sammenlign_browser og 7 rød-hold-forsøg (to butikker, scroll-knap, fuldt lager, skrald i lager, stille opdatering, samme uge, 320 px). Se ai/rapporter/2026-11-27-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-27, kørsel 1 (GitHub Actions med Chromium og node, udløst af push på ai/2026-11-27-dyre-retter). main 4c6678c FEJLET (4 fejl, 4 adv.: retter over 450 kr fra dc0d0ec), regression BESTÅET. HELBRED og BROWSER er GRØNNE, og den udgivne retter.json er identisk med main (sw.js v6). **ai/2026-11-27-dyre-retter (H) AFVIST – indholdsfejl, forsøg 1:** de to spar-andelårsretter er stadig koblet til P29 "Anton Landand eller Julius Andebryststeg" (spar har intet andelårstilbud). 4 → 1 pakke gør dem billige (168/184,5 kr), men indkøbslisten viser "Julius Andebryststeg". Kontrol (0 fejl), regression, node-tests og sammenlign_browser er ellers BESTÅET, genbygningen er identisk, og ugeforslag og lister er uændrede i 9 butikker. Ingen sammenlægning, ingen tilbagerulning. Se ai/rapporter/2026-11-27-kontrol.md.

Kørsel 3: 2026-11-26, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 4ceffe3 BESTÅET (0 fejl, 5 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (06:57 UTC), BROWSER GRØN. Ingen nye eller ændrede grene (ai/2026-11-26-monotoni stadig d7b47f2, allerede afvist – intet nyt forsøg talt). Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-26, kørsel 2 (GitHub Actions med Chromium, Python- og node-Playwright, udløst af push på ai/2026-11-25-ux). main 5419fc3 BESTÅET (0 fejl, 5 adv.), regression BESTÅET; HELBRED GRØN (05:16 UTC), BROWSER GRØN; udgivet retter.json identisk med main, sw.js v6. **ai/2026-11-25-ux (A, forsøg 3) SLÅET SAMMEN** (merge c63c07c – rul tilbage med `git revert -m 1 c63c07c`). Kun rapporten var ændret siden den procedurale afvisning. Kontrol på grenen, prøve-sammenlægningen og main efter er BESTÅET (0 fejl, 4 adv., søgetest bestået med både Python og node). Regression, budget, sammenlign, tilbudsgrupper og sammenlign_browser er bestået. Accept (1)–(9) er opfyldt. Før/efter er byte-identisk på dagens live data. Ved rød-hold over 60 søgeord × 9 butikker forsvinder kun mains falske træffere ("sorte" → sort peber, "hvide bønner" → hvidløg). Revert-prøve er gjort. Til brugerprøve: ja. Ingen tilbagerulning. Se ai/rapporter/2026-11-26-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-26, kørsel 1 (GitHub Actions med Chromium og node-Playwright i /tmp, udløst af push på ai/2026-11-26-monotoni). main ebf86ca BESTÅET (0 fejl, 5 adv.; søgetesten kørt for sig: BESTÅET), regression BESTÅET; udgivet retter.json identisk med main, sw.js v6. **ai/2026-11-26-monotoni (A) AFVIST – indholdsfejl, forsøg 1:** målingen genbruger id'et `<butik>-9999` for alle konstruerede retter, så de id-cachede SIM_MAERKER/SIM_FARVE_ANTAL i index.html giver senere kopier den første donors mærker; netto 2+0 +26,75 kr forsvinder med unikt id (365 2+0 bliver +4). Desuden er den "billige" ret ikke billig: ugePris regnes fra ingredienser, så kopien koster det samme som donoren uanset faktor. Kontrol, regression, browser- og søgetest ellers bestået. Ingen sammenlægning, ingen tilbagerulning. Se ai/rapporter/2026-11-26-kontrol.md.

Kørsel 3: 2026-11-25, kørsel 3 (ca. 09:10 UTC, sky, planlagt). main 5abc003 BESTÅET (0 fejl, 4 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (08:45 UTC, begge domæner), BROWSER GRØN (2026-11-25). ai/2026-11-25-ux er stadig på 191394a (uændret) og er afvist igen. Det tæller ikke som et nyt forsøg. Intet slået sammen, ingen tilbagerulning.

Kørsel 2: 2026-11-25, kørsel 2 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-25-ux). main 9c31d33 BESTÅET (0 fejl, 4 adv. – søgetesten uden node-Playwright), regression BESTÅET. HELBRED GRØN (2026-11-25 06:52 UTC), BROWSER GRØN (2026-11-25); udgivet retter.json identisk med main, sw.js v6. **ai/2026-11-25-ux (A) AFVIST – procedural, tæller ikke (stadig forsøg 3):** indholdet består alt (kontrol 0 fejl, også efter prøve-sammenlægning med byggertesten; Python- og node-søgetest; accept 1–8; 7/7 rød-hold; før/efter byte-identisk på live data). Accept (9) mangler: rapporten har ingen ugepris og ingen indkøbslinjer for de 9 butikker. Ret kun rapporten. Ingen sammenlægning, ingen tilbagerulning. Se ai/rapporter/2026-11-25-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-25, kørsel 1 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-25-byggertest). main cf807d4 BESTÅET (0 fejl, 4 adv.; søgetesten kørt for sig med node-Playwright: BESTÅET), regression BESTÅET. HELBRED GRØN (2026-11-24 23:56 UTC), BROWSER GRØN; egen måling: den udgivne retter.json er identisk med main, sw.js v6. **ai/2026-11-25-byggertest (A) SLÅET SAMMEN** (70dd54e, lineær – rul tilbage med `git revert 70dd54e` uden -m); main efter: kontrol BESTÅET (0 fejl, 3 adv.), regression BESTÅET. 8 rød-hold-mutationer af byg_retter.py fanget. Ingen afvisning, ingen tilbagerulning. Se ai/rapporter/2026-11-25-kontrol.md.

**Kørsel 3: 2026-11-24, kørsel 3** (ca. 09:15 UTC, sky, planlagt). main 7da8def BESTÅET (0 fejl, 4 adv. – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:02 UTC, begge domæner, retter.json identisk med main), BROWSER GRØN (2026-11-24; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene (ai/2026-11-24-ux stadig 4eae9cd, allerede afvist i kørsel 2 – intet nyt forsøg talt). Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-24, kørsel 2 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-24-ux). main 766f9c1 BESTÅET (0 fejl, 3 adv. med node-Playwright), regression BESTÅET; udgivet retter.json identisk med main, sw.js v6. **ai/2026-11-24-ux (A) AFVIST – indholdsfejl, forsøg 2:** grenen sletter afsnit 7a i scripts/tests/kontrol.py, så 20 %-testen (daekning.py) ikke længere køres (filen er hentet fra den afviste a24774b, ældre end 2aa01e8); ikke nævnt i rapporten. Søgningen selv består alle tests og 5 rød-hold-forsøg. Procedural: før/efter-tal for 9 butikker mangler. Ingen sammenlægning, ingen tilbagerulning. Se ai/rapporter/2026-11-24-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-24, kørsel 1 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-24-rema-ris). main 6346516 BESTÅET (0 fejl, 4 adv. – søgetesten bestod separat med node-Playwright), regression BESTÅET. HELBRED GRØN (02:16 UTC), BROWSER GRØN (2026-11-24). **ai/2026-11-24-rema-ris (H) SLÅET SAMMEN** (merge 2604467, dagens 1. H); main efter: kontrol BESTÅET (0 fejl, 3 adv.), regression og sammenlign_browser BESTÅET. Ingen afvisning, ingen tilbagerulning. Se ai/rapporter/2026-11-24-kontrol.md.

Kørsel 3: 2026-11-23 (ca. 09:15 UTC, sky, planlagt). main f68a4fb BESTÅET (0 fejl, 4 advarsler – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression BESTÅET. HELBRED GRØN (07:13 UTC), BROWSER GRØN (08:09 UTC; mob_1_forside.png set og i orden). Ingen nye eller ændrede grene (ai/2026-11-23-ux stadig a24774b, allerede afvist i kørsel 2 – intet nyt forsøg talt). Intet slået sammen, intet afvist, ingen tilbagerulning.

Kørsel 2: 2026-11-23, kørsel 2 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-23-ux). main 6ae7a3f BESTÅET (0 fejl, 4 adv. – uden node-Playwright), regression bestået; udgivet retter.json identisk med main. **ai/2026-11-23-ux (A) AFVIST – indholdsfejl, forsøg 1:** "rejer" finder ikke længere "Røget laks og kutterrejer…" (5 butikker; Netto 6 → 5 retter), og "hvide bønner" rammer retter med hvidløg (Netto 1 → 5, fx chili con carne med sorte bønner). Kontrol, regression og alle Chromium-/node-tests er ellers bestået. Ingen sammenlægning, ingen tilbagerulning. Se ai/rapporter/2026-11-23-kontrol.md, kørsel 2.

Kørsel 1: 2026-11-23 kørsel 1 (GitHub Actions med Chromium og node-Playwright, udløst af push på ai/2026-11-23-backend). main c45746e BESTÅET (0 fejl, 3 advarsler) inkl. alle tre Chromium-tests; regression bestået. ai/2026-11-23-backend (H) SLÅET SAMMEN (merge 2aa01e8, dagens 1. H); main efter: kontrol BESTÅET (0 fejl, 3 adv.), regression BESTÅET. Ingen tilbagerulning. **Nyt fund på main (ikke fra grenen):** 6 rema-retter kobler "ris"/"jasminris" til R101 "Nordthy Mini ris- eller majskiks" (22,5 %, 20 %-reglen fanger det ikke). De er ikke med i noget ugeforslag, men kan vælges i "Vælg selv". Det er til Ejeren som DATA-krav. Se ai/rapporter/2026-11-23-kontrol.md.

Kørsel 3 (2026-11-22 ca. 09:15 UTC, sky): main 6ae3ab5 BESTÅET (0 fejl, 7 advarsler – sidefodens Chromium-test IKKE kørt, Playwright mangler i sessionen), regression bestået. HELBRED GRØN (07:03 UTC), BROWSER GRØN. Ingen nye eller ændrede grene – intet slået sammen, intet afvist, ingen tilbagerulning.
Sidst kontrolleret før det: 2026-11-22, kørsel 2 (GitHub Actions med Chromium, udløst af push på ai/2026-11-22-soeg-vaelg-selv). Main 39333fa BESTÅET (0 fejl, 6 advarsler) før; efter sammenlægningen 8ea3f25 (lineær) BESTÅET (0 fejl, 6 advarsler) inkl. søgetesten i Chromium, regression BESTÅET. Ingen tilbagerulning.
I dag: ai/2026-11-22-datafejl (H) SLÅET SAMMEN (kørsel 1, dagens 1. H); ai/2026-11-22-soeg-vaelg-selv (A) SLÅET SAMMEN (kørsel 2). Se ai/rapporter/2026-11-22-kontrol.md.
Bemærk: søgetesten (soeg_browser.js) kræver node-Playwright; uden den giver kontrol.py kun en advarsel "IKKE KØRT" (sådan er det på GitHub-maskinen – kontrollanten installerede den midlertidigt).

## Udgivet uden forudgående kontrol – SKAL efterprøves ved næste kørsel
(ingen – 090801b og 4211735 efterprøvet og rullet tilbage 2026-11-17)

## Afvist – udvikleren retter
- ai/2026-12-30-rema-tun (25b46af, forsøg 1 af 3, klasse H, [DATA] Rema-tun og baguettepris): AFVIST 2026-12-30 kørsel 2 – indholdsfejl. Listen køber stadig R135 "Tun-, hønse- eller skinkesalat" til rema-12, rema-35 og rema-49 via typen `tun` (`typFor` → `MIXTYPER.tun` = R135, X45). Biblioteksretterne mix-6, mix-113 og mix-169 er stadig koblet til R135. Ret typekoblingen, og test opskrifter.json og selve listen. Antal linjer pr. butik mangler (procedural, tæller ikke).
- ai/2026-12-29-gemt-kopi-banner (fb0a5f3, forsøg 1 af 3, klasse H, [UX] Banner "Du ser en gemt kopi"): AFVIST 2026-12-29 kørsel 1 – indholdsfejl. Timeren i `netFoerst` (sw.js) ryddes ikke, så banneret vises ved normal onlinebrug ca. 5 s efter hver indlæsning. Accept (1) er brudt. Ret: `clearTimeout`, når hentningen er færdig, og lad gemt_kopi_browser.js vente mindst 7 s ved onlinebrug.
- ai/2026-12-25-spis-ude-navn (2485827, forsøg 1 af 3, klasse A, [UX] Spis ude: tilgængeligt navn): AFVIST 2026-12-25 kørsel 1 – indholdsfejl. "Brug forslaget →" klippes ved 360–378 px, fordi `.sim-valg .knap` har `flex: 1 1 0; min-width: 0` (index.html:909). Det sker ikke på main. Accept (1)–(5) er ellers opfyldt.
- ai/2026-12-15-opskriftsside-overgang (2aec6de, klasse H, [UX] Opskriftsside: overgang til ugens tilbud): AFVIST 2026-12-15 kørsel 2 – procedural, tæller ikke (før/efter-tabellen mangler i rapporten). Indholdet er godkendt; tilføj kun tabellen.
- ai/2026-12-10-ux (585c5d1, forsøg 2 af 3, klasse A, [UX] Gode tilbud: småting): AFVIST 2026-12-10 kørsel 2 – indholdsfejl (Ejer (2)). Mutationen M4 (`renderListe` viser `linjer` i stedet for `udfoldet`) fanges ikke af tilbudsgrupper.js eller gruppe_browser.js. Med M4 hopper en afkrydset række fra nr. 5 til nr. 7 ved fold ud. Koden er korrekt; kun testene skal rettes. Én rettelse tilbage.
- ai/2026-12-09-ux (a823035, forsøg 1 af 3, klasse A, [UX] Gode tilbud: småting) – AFLØST af ai/2026-12-10-ux (forsøg 2, afvist). Oprindeligt: AFVIST 2026-12-09 kørsel 2 – indholdsfejl. I en udfoldet gruppe flytter en række ved afkrydsning (nr. 7 → nr. 5), og nabo-rækken glider ind under fingeren. Det sker ikke på main. Ret: rækkefølgen må ikke ændre sig ved afkrydsning i en udfoldet gruppe, og det skal testes gennem renderListe.
- ai/2026-12-09-monotoni (4dd4463, forsøg 2 af 3, klasse A, [TEST] monotoni-måling) – AFLØST: forsøg 3 (ai/2026-12-10-monotoni) slået sammen 2026-12-10 (lineær på main: 493ab04, 8b5bedf, 898bc57 – pull --rebase fladede merge-committen ud; tilbagerulning: git revert 493ab04^..898bc57). Oprindeligt AFVIST 2026-12-09 kørsel 1 – indholdsfejl. Donorvalget afhænger af tilstand fra den forrige butik (`smagScore` og `state.boern`), så netto 2+0 +2,25 kr overses, og 5 af 27 felter ændres, når rækkefølgen byttes om. Ret: fast husstand før `donorer()` eller donorer pr. husstand, plus en test af omvendt rækkefølge. Afløser ai/2026-11-26-monotoni.
- ai/2026-12-07-kontrol-forbedringer (7f57c86, forsøg 1, klasse A) – AFLØST: forsøg 2 (ai/2026-12-08-kontrol-forbedringer) slået sammen 2026-12-08 (merge 9290924).
- ai/2026-12-04-pris-loft – AFLØST: 19a8673 slået sammen 2026-12-06 (merge 526befc) efter tre procedurale afvisninger (kun rapportens tabel).
- ai/2026-12-03-ux (8c7329c, forsøg 2 af 3, klasse H, kostvalg) – AFLØST af ai/2026-12-04-ux (forsøg 3, afvist og parkeret 2026-12-04). Oprindeligt: AFVIST 2026-12-03 kørsel 2 – `kost` sendtes til Supabase via `gemSky()`.
- ai/2026-12-02-ux (3e3dbf6, forsøg 1 af 3, klasse H, kostvalg) – AFLØST af ai/2026-12-03-ux (forsøg 2, afvist). Oprindeligt: AFVIST 2026-12-02 kørsel 2 – indholdsfejl. (1) "Uden svinekød": lidl-retten Krondyrgryde giver "DELUXE Vildtsalami" på indkøbslisten – filtrér også på de tilbud, retten bruger, og lad kost.js tjekke indkøbslisten. (2) `kost` må kun ligge i localStorage, ikke i husstanden, der synkroniseres til Supabase (Sikkerhed N3). Bemærkning: `KOST_OK` bør kun undtage selve bouillon/fond-ordet. Til tilbudsrutinen: krondyr ↔ L378 Vildtsalami er en datafejl (også på main).
- ai/2026-12-02-vegetar (923763d, forsøg 1 af 3, klasse H): AFVIST 2026-12-02 – indholdsfejl. Fejlkoblede varer: hytteost → "Tjia hytteostsalat" (netto-51, netto-53; i netto 2+0-forslaget), rå rødkålssalat → syltet "Beauvais Herregårdsrødkål" (meny, bilka, minkoebmand; i 2+0-forslaget), rugbrød → "Rugbrødssnacks" (rema-61). Accept (1) og (2) ikke opfyldt – Ejeren bør afgøre (1) for rema/meny/365 (for få vegetartilbud) og om retterne skal i biblioteket. Procedural (tæller ikke): indkøbslinjer pr. butik skal være de rigtige tal, og prisstigningerne på 2+0 (365 +33,5, netto +21,95, meny +36,05, minkoebmand +17) skal begrundes. Mindre: rødløg → gule løg, "bouillon" bør være grøntsagsbouillon.
- ai/2026-11-30-ux (c4672c0, forsøg 1 af 3 på Ejerens nye krav "Nye tilbud siden sidst", klasse A) – AFLØST: forsøg 2 (ai/2026-12-01-ux) slået sammen 2026-12-01 kørsel 2 (8c2dbdc + 98910d6, lineært). Oprindeligt: AFVIST 2026-11-30 kørsel 2 – indholdsfejl. nyt_browser.js fejler på GitHub-maskinen (3 tekstlinjer med reserveskrift), så kontrol.py er FEJLET. Ret: gør testen uafhængig af maskinens skrifttyper (fx Inter lokalt), og giv teksten plads, så den holder 2 linjer også med reserveskrift og ved 360 px. Citér kontrol.py fra en kørsel, hvor testen faktisk kører.
- ai/2026-11-30-kontrol-rettelser (113a999, forsøg 1, klasse H) – AFLØST: forsøg 2 (ai/2026-12-01-kontrol-rettelser) slået sammen 2026-12-01 (merge 3b5455b). Oprindeligt: AFVIST 2026-11-30 – procedural, tæller ikke. Rapporten skal have ugepris 2+2, antal retter og indkøbslinjer før/efter for de 9 butikker (tal i ai/rapporter/2026-11-30-kontrol.md). Anbefalet i samme omgang: udvid suffikset i `forbudt_par` til ental og bøjede former (risnudel, risnudlerne, rispapirark, risottoen) med test. Indholdet er ellers bestået.
- ai/2026-11-28-dyre-retter (e69a2de, forsøg 2, klasse H) – AFLØST: forsøg 3 (ai/2026-11-29-backend) slået sammen 2026-11-29 (merge 4670326).
- ai/2026-11-28-ux (e78c43c, forsøg 2 på "Nye tilbud siden sidst", klasse A) – AFLØST af ai/2026-11-29-ux (forsøg 3, afvist og parkeret 2026-11-29). Oprindeligt: AFVIST 2026-11-28 kørsel 2 – indholdsfejl, ét forsøg tilbage.
  - Reserven i "Se ugens forslag" (`else { state.trin = 'plan'; render(); }`) sender brugeren fra trin 2–5 til et låst trin 6 med tom side eller login-væg.
  - Ret: gå til forsiden (`trin 'butik'`) og scroll til `#sim-plads`. Test knappen fra et andet trin i nyt_browser.js.
  - Procedural (tæller ikke): kontrol.py skal være BESTÅET.
  - Print-rettelsen og alt andet er bestået. Afløser ai/2026-11-27-nye-tilbud.
- ai/2026-11-27-nye-tilbud (ed18dce, forsøg 1, klasse A) – AFLØST af ai/2026-11-28-ux. Oprindeligt: AFVIST 2026-11-27 kørsel 2 – indholdsfejl, to forsøg tilbage. Linjen "Nye tilbud siden sidst" udskrives på indkøbssedlen: tilføj `#nyt-siden-sidst` til `@media print`-listen (index.html ca. linje 926), gerne med et print-tjek i nyt_browser.js. Procedural (tæller ikke): kontrol.py skal være BESTÅET (afventer [DATA]-rettelsen), og Ejeren omformulerer accept (3) og (5). Bestået: logik, luk, genindlæsning, blokeret og fuldt lager, "Se ugens forslag" og alle test.
- ai/2026-11-27-dyre-retter (96e609b, forsøg 1, klasse H) – AFLØST: forsøg 3 (ai/2026-11-29-backend) slået sammen 2026-11-29. Oprindeligt: AFVIST 2026-11-27 – indholdsfejl, to forsøg tilbage. spar "Andelår i fad …" og "Sprøde andelår …" er stadig fejlkoblet til P29 Landand/Andebryststeg, og indkøbslisten viser "Julius Andebryststeg" til en andelårsret. Ret: fjern de to spar-retter, eller kobl dem uden tilbud; mængden må ikke bruges til at sænke prisen. Procedural (tæller ikke): rapportens "Tilbudslinjer" og bilkas 572,1→440,3 kan ikke genskabes. Brug sidens 2+2 ugepris og antal indkøbslinjer (fx bilka 548 kr, 10 linjer). Bilka-delen (to retter fjernet) er i orden. Bestået: kontrol (0 fejl, 4 adv.), regression, budget, sammenlign, tilbudsgrupper, sammenlign_browser, genbygning og accept (1), (2), (4) og (5).
- ai/2026-11-26-monotoni (d7b47f2, forsøg 1, klasse A): AFVIST 2026-11-26 – indholdsfejl, to forsøg tilbage. (1) Genbrugt id `<butik>-9999` → id-cachede mærker/farver (SIM_MAERKER, SIM_FARVE_ANTAL) arves fra forrige donor; netto 2+0 +26,75 kr er en målefejl (unikt id: 0 kr). (2) Skalering af pris-felterne gør ikke retten billigere i ugePris (ingrediensbaseret); kopien kan stå i ugen ved siden af originalen. Ret måleren, tilføj en selvtest for rækkefølge, ret rapport og BACKLOG-noten. Bestået: kontrol (0 fejl, 6 adv.), regression, sammenlign_browser, soeg_browser, accept (1), (3), (4).
- ai/2026-11-24-ux (4eae9cd, forsøg 2, klasse A): AFVIST 2026-11-24 kørsel 2 – ét forsøg tilbage. Indholdsfejl: kontrol.py mister afsnit 7a (20 %-reglen/daekning.py køres ikke længere; prøve-sammenlægning bekræfter det). Procedural (tæller ikke): før/efter-tal for 9 butikker mangler. Bestået: kontrol (0 fejl, 3 adv.), regression, soeg_browser.py og .js, sammenlign_browser.py; accept (1)–(4); rød-hold 5/5. Ret: tag kontrol.py fra main og læg kun søge-afsnittet ind. Afløser a24774b.
- ai/2026-11-23-ux (a24774b, forsøg 1, klasse A): AFVIST 2026-11-23 – indholdsfejl (rød-hold). (1) "rejer"/"reje" mister "Røget laks og kutterrejer med lun kartoffelsalat" (stammen "reje" står ikke i "kutterrej"; samme fejl for "olie" i "olivenolie"). (2) "hvide" → "hvid" rammer "hvidløg": "hvide bønner" giver chili con carne med sorte bønner. (3) Bemærkning: fingr→finger virker kun den ene vej. Procedural (tæller ikke): før/efter-tabel for 9 butikker mangler. Bestået: kontrol (0 fejl, 3 adv.), regression, budget, sammenlign, tilbudsgrupper, soeg_browser.py og .js, sammenlign_browser.py; accept (1) kartoffel/kartofler 57/57, (2), (3) og (4).
- ai/2026-11-21-backend (1d621b2, klasse H, datafejl) – AFLØST: ai/2026-11-22-datafejl slået sammen 2026-11-22. Oprindeligt: AFVIST 2026-11-21 – **procedural, tæller ikke**; forsøg 3 er stadig ubrugt. (1) Forklaringen er forkert: minkoebmands uge for 2+2 indeholdt ingen andret. Faldet på 47,5 kr kommer fra den nye Frikadeller-ret (75 kr), der erstatter Oksegryde og Skipperlabskovs. (2) Der slettes 6 retter, ikke 5: spar-10 "Helstegt and med æbler, svesker og rødkål" (141,5 kr, fejlkoblet til 300 g andebryst) er ikke nævnt. (3) Tabellen mangler antal retter og antal linjer på indkøbslisten. Indholdet er bestået i alle tjek. Rettes kun rapporten, kan grenen godkendes uden kodeændring. Afløser ai/2026-11-20-datafejl.
- ai/2026-11-20-datafejl (881b85f, forsøg 2 – udvikleren kalder det 3, men 2026-11-19 talte ikke; klasse H): AFVIST 2026-11-20 – ét forsøg tilbage. Indholdsfejl (rød-hold): `bibliotek_typer.py` hakket_kod (`hakket (?:dansk )?(?:okse|gris|svine)[a-zæøå -]*kød`) rammer også rent kød; "hakket oksekød" får ty [hakket_okse, hakket_kod], og overskriften "Dansk hakket oksekød 4-7% eller dansk hakket grise- og oksekød 8-12%" vises i hele sin længde (main: kun oksekødet). Bestået: kontrol (0 fejl, 3 adv.), regression, budget, sammenlign, Chromium, genbygning, før/efter genskabt (meny −3, lidl +4,9, minkoebmand −47,5 kr i 2+2; øvrige uændrede), accept (1) og (2), alle 1499 eksisterende listevisninger uændrede. Afløser ai/2026-11-19-datafejl og ai/2026-11-16-datafejl.
- ai/2026-11-19-gode-tilbud-grupper (8ca3ab7, forsøg 2) – AFLØST: forsøg 3 (ai/2026-11-21-ux) slået sammen 2026-11-21.
- ai/2026-11-17-sidefod-tryk-flader (8fa5c7d, forsøg 1, klasse A) – AFLØST: forsøg 2 (ai/2026-11-18-sidefod-tryk-flader) slået sammen 2026-11-18.
- ai/2026-11-17-browsertest-sky (0b558ff, forsøg 1, klasse A) – AFLØST: forsøg 2 (ai/2026-11-18-browsertest-sky) slået sammen 2026-11-18. Oprindelig afvisning: node-reserven gør enhver fejl efter opstart (timeout, side der ikke bliver klar, undtagelse i testen) til "IKKE KØRT" exit 3, som kontrol.py kun giver en advarsel for – en ødelagt forside giver BESTÅET i skyen. Gentaget: `SAMM` omdøbt i en kopi → exit 3 (Python-Playwright: exit 1). Kun manglende playwright/Chromium må give exit 3. Resten bestået (kontrol BESTÅET, accept 1–3, tekstmutation fanges).
- "Hvor handler du?" (090801b + 4661112, forsøg 1, klasse H): rullet tilbage, se øverst. Selve sidens tjek gav fejl = []; ret runneren (eller tag den med fra browsertest-sky, når den er rettet) og indsend som gren. Kontrol.py skal være BESTÅET med Playwright.
- ai/2026-11-19-datafejl (24ca7f3, klasse H) – AFVIST 2026-11-19, tæller IKKE som nyt forsøg (stadig forsøg 1 brugt): koden i scripts/ er byte-identisk med 4f2dd38; kun data genbygget og før/efter-tal tilføjet (H-punkt 2 nu opfyldt – før/efter genskabt af kontrollanten, identiske priser og linjer i 9 butikker). Mangler: accept (1) – 16 ty-advarsler hos Netto (mayonnaise, remoulade, risottoris, tacoskaller, pizzasauce, sild m.fl.). Rød-hold: "Jalapeño ost", "Mayonnaise med mango" og "Hakket svinekød og kalv" får forkert type. Afløser grenen nedenfor.
- ai/2026-11-16-datafejl (4f2dd38, forsøg 1, klasse H; uændret også 2026-11-17 – intet nyt forsøg): før/efter-tal mangler ugepris og indkøbslinjer for de 9 butikker (H-punkt 2); dagens H-plads var brugt (H-punkt 5); accept (1) kun delvist (16 ty-advarsler tilbage). Bygget korrekt (kun tidsstempel ændres ved genbygning).

## Parkeret – Ejeren har dem (to forsøg brugt)
- ai/2027-01-02-lidl-en-vare (fe074c9, forsøg 3 af 3, klasse H, [DATA] Lidl: én vare på listen): PARKERET 2027-01-02 kørsel 2 – indholdsfejl. "og"-linjer nævner flere varer end antallet dækker, og nogle varer er ikke i tilbuddet (kvickly skyr/yoghurt naturel, 365 medister, kvickly hel kylling). Afløser ai/2027-01-01-lidl-en-vare (forsøg 2) og ai/2026-12-31-lidl-en-vare (forsøg 1). Forslag: kun varer fra tilbudsteksten, én linje pr. del med eget antal, eller "eller" med en forklaring. Testen skal tjekke antal og tilbudstekst.
- ai/2026-12-08-kost-trin1 (fa07db3, forsøg 7 på kostvalget, trin 1 "Uden svinekød", klasse H): AFVIST 2026-12-08 kørsel 2 – indholdsfejl, stadig parkeret. Gruppetilbud ("oksekød, hamburgerryg eller hel kylling") fjerner 89 retter uden svin, og gemte valgte retter med svin filtreres ikke ved genindlæsning (`start()`/`gendan()`). Ret: test kun den variant, retten bruger (`tilbudVariant`), og filtrér valgte i `start()`. Afløser ai/2026-12-07-ux.
- ai/2026-12-07-ux (3fb4f44, forsøg 6 på kostvalget, klasse H): AFVIST 2026-12-07 kørsel 2 – indholdsfejl, parkeret igen. `steg` rammer avistekst ("stegte") og fjerner MENY-vegetarretter, "pulled pork" fanges ikke (rema-17), og en uge med to butikker får færre retter end puljen uden besked. Afløser ai/2026-12-06-ux og ai/2026-12-05-ux.
- ai/2026-12-05-ux (03efc1a, forsøg 4 på kostvalget = Ejerens ekstra forsøg, klasse H): PARKERET 2026-12-05 kørsel 3. Indholdsfejl: "pepperoni" (og gyros, scampi, serrano) mangler i ordlisterne i kategorier.js. 365-13 "Pizza med pepperoni" bliver vist og foreslået under begge kostvalg, så snart tilbuddets tekst ikke tilfældigvis nævner "skinke". Privatlivet (egen nøgle madplan-kost, intet til Supabase, skyen ændrer aldrig valget) er bestået, og det samme gælder resten. Forslag til Ejeren: et forsøg 5 med kun ordlisterne udvidet og kost.js tjekket uden tilbudstekst. Det skal bygges oven på main efter pris-loft, med før/efter-tal fra live-data. Afløser ai/2026-12-04-ux.
- ai/2026-12-04-ux (fe0b607, forsøg 3 af 3 på kostvalget, klasse H): PARKERET 2026-12-04 kørsel 2. Kostvalget sendes ikke længere til Supabase, men for loggede ind brugere tages husstanden fra `user_metadata` i `start()` (index.html ca. linje 1330), så kostvalget glemmes ved genindlæsning, og en gammel sky-husstand med `kost` overskriver det lokale valg (N3 (2)–(4)). Filter, tilbudstjek og besked er ellers bestået. Forslag til Ejeren: nyt forsøg, hvor kostvalget altid læses fra `madplan-husstand` på enheden, med en test af hele `start()` med en falsk logget ind bruger. Afløser ai/2026-12-03-ux og ai/2026-12-02-ux.
- ai/2026-11-29-ux (ca10f72, forsøg 3 af 3 på "Nye tilbud siden sidst", klasse A): PARKERET 2026-11-29. Accept (5) er brudt: linjen er 109 px på 390 px (grænse 90), når teksten er længere end "5 nye retter hos Netto …" (Kvickly / SuperBrugsen, Min Købmand, 2+ butikker, tocifret antal), og den flytter #sim-plads sin højde + 12 px. Alt andet er bestået: knappen "Se ugens forslag", print, blokeret lager, første besøg, luk. Afløser ai/2026-11-28-ux og ai/2026-11-27-nye-tilbud.
- ai/2026-11-15-fravalg-budget (7ad8866, klasse H): fravalg lader stadig igennem: mayonnaise/remoulade under "Æg" (6 butikker), pesto under "Mælkeprodukter", "hakket kød 8-12%" (svin+kalv) under "Okse og kalv". Budgetdelen er i orden (8/9 under 600 kr) – foreslås bygget som egen gren.
- ai/2026-11-16-mobil-tryk-flader (cccb0f6, klasse A): forsiden 36 → 1 element under 40 px, men "Om Måltidsjagten" i sidefoden er 95 × 14 px, og accept (4) (madplan-hero.png 405 KB) er ikke gjort. Forslag: flyt (4) til eget H-krav. Erstatter ai/2026-11-15-mobil-tryk-flader.

## Rullet tilbage
- 2026-11-17: 4211735 (flueben, e202c61) og 090801b "Hvor handler du?" (4aab106), udgivet 2026-11-16 uden forudgående kontrol. Årsag: kontrol.py FEJLET på main (TypeError i sammenlign_browser.py linje 46; før 090801b bestået). Efter tilbagerulning: BESTÅET. Se ai/rapporter/2026-11-17-kontrol.md.

## Seneste sammenlægninger
- 2026-12-12: ai/2026-12-12-netto-laks (A, merge 869d731): Nettos røget laks-ret uden død tilbudskobling N10; main grøn igen. Til brugerprøve: nej.
- 2026-12-10: ai/2026-12-10-monotoni (A, lineær på main: 493ab04, 8b5bedf, 898bc57 – pull --rebase fladede merge-committen ud; tilbagerulning: git revert 493ab04^..898bc57, forsøg 3): måling (kun advarsel) af, om ugeforslaget bliver dyrere, når en billig ret kommer til. 9 butikker × 3 husstande, tjek af omvendt rækkefølge og afsnit 7b2 i kontrol.py. Viser i dag 3 stigninger (lidl 2+0 +45,30, spar 2+0 +8,55, netto 2+0 +2,25). Til brugerprøve: nej.
- 2026-12-08: ai/2026-12-08-kontrol-forbedringer (A, merge 9290924, forsøg 2): kontrol.py fejler, når en opskriftsside ikke svarer til opskrifter.json (ingredienser/trin), og ved mapper i opskrift/ uden opskrift. "i orden" vises kun uden fejl. regression.py viser selve fejlbeskeden (`FEJL:`/`XxxError:`) i stedet for "Node.js v…" og har en selvtest. Til brugerprøve: nej.
- 2026-12-06: ai/2026-12-04-pris-loft (H, merge 526befc): `pool()` holder retter over 450 kr ude af "Vælg selv" (PRIS_LOFT) og kontrol.py skriver en advarsel med navn og pris; pool_pris.js har rød-hold (`--kunstig`, `--uden-loft`) og kræver mindst 40 retter pr. butik. main grøn igen. Opfølgning: advarslen dækker ikke butikspar; fejlkoblingen hel and → dyr and i avisen er skjult, ikke rettet i data. Til brugerprøve: nej.
- 2026-12-03: ai/2026-12-03-soegetest (A, merge 11d670e): søgetesten tester ental/flertal på konstruerede prøveretter; 0 træffere i butikken er kun en advarsel. Gør main grøn igen efter 365-data. Til brugerprøve: nej.
- 2026-11-26: ai/2026-11-25-ux (A, merge c63c07c, forsøg 3): søgning i "Vælg selv" forener ental og flertal begge veje (kartoffel/kartofler/kartoflerne, gulerod/gulerødder, løg/løgene, pære/pærer, nudel/nudler, reje/rejer). Den almindelige søgning kører uændret først, så der aldrig kommer færre rigtige træffere. Der er kun én "Din uge"-overskrift under søgning, og en ny Python-søgetest (soeg_browser.py) ligger i kontrol.py. Før/efter er byte-identisk for 9 butikker, rød-hold er gjort i Chromium, og revert-prøve er gjort. Opfølgning: "æggene" og "kødet" forenes ikke. Til brugerprøve: ja.
- 2026-11-25: ai/2026-11-25-byggertest (A, 70dd54e, lineær – `git pull --rebase` fladede merge-commit'en ud; rul tilbage med `git revert 70dd54e` uden -m): ny test scripts/tests/byggertest.py (kaldt fra kontrol.py, afsnit 7a2) kører en kopi af byg_retter.py på en konstrueret kilde. 10 % og 19 % dækning stopper bygget (exit 1, ingen retter.json), 20 % og fuld dækning bygger, og testen har sit eget rød-hold. Accept (1)–(3) er opfyldt, 8 rød-hold-mutationer fanget, revert-prøve gjort. Opfølgning: forbudt-par-tjekket (ris → kiks) er ikke dækket af byggertesten. Til brugerprøve: nej.
- 2026-11-24: ai/2026-11-24-rema-ris (H, merge 2604467): 12 rema-retter kobler ikke længere ris/jasminris til R101 "Nordthy Mini ris- eller majskiks" (ris prissættes nu som almindelig vare; hver ret −42,5 kr), forbudt-par-tjek (ris → kiks) i byg_retter.py for alle tilbud på ingrediensen, test i daekning.py. Skærpet validering bestået: før/efter genskabt for 9 butikker (ugeforslag og indkøbslister uændrede; kun de 12 retters priser), 5 rød-hold-forsøg, genbygning identisk, revert-prøve. Medfølger: genbygning fjerner udløbne Kvickly K31/K32 fra opskrifter.json. Opfølgning: risnudler/rispapir/risotto fanges ikke, byggertest, rigtig risvare når Rema har en. Til brugerprøve: nej.
- 2026-11-23: ai/2026-11-23-backend (H, merge 2aa01e8): 20 %-regel i byg_retter.py (bygget stopper, hvis det første tilbuds pakke dækker under 20 % af ingrediensens mængde), ny test daekning.py i kontrol.py, tre fejlkoblede retter fjernet (bilka-15, 365-40 helstegt and; rema-34 laks). Skærpet validering bestået: før/efter genskabt for 9 butikker (priser og indkøbslister ens; retter 365/bilka/rema −1), 6 rød-hold-forsøg, genbygning identisk, revert-prøve. Opfølgning: rema-riskiks-koblingen (R101), test af selve byggeren (reglen kan slås fra, uden at kontrol.py opdager det), stk mod g og dl/spsk mod ml sammenlignes ikke, forslag om RUTINE.md til Jonas. Til brugerprøve: nej.
- 2026-11-22: ai/2026-11-22-soeg-vaelg-selv (A, 8ea3f25, lineær – `git pull --rebase` fladede merge-commit'en ud; rul tilbage med `git revert 8ea3f25` uden -m): søgefelt øverst i trin 2 "Retter" – søger i ret og ingrediens (ordbegyndelse, fra 4 tegn inde i sammensatte ord, æ/ø/å), tom-tilstand med "Vis alle retter", "Din uge" foldes under søgning, valgte retter bevares med note; ny Chromium-test soeg_browser.js. Før/efter for 9 butikker genskabt af kontrollanten: byte-identisk. 6 rød-hold-forsøg, revert-prøve. Opfølgning: "kartoffel" finder ikke "kartofler", dobbelt "Din uge"-overskrift udfoldet, testen kører ikke uden node-Playwright. Til brugerprøve: ja.
- 2026-11-22: ai/2026-11-22-datafejl (H, bd889a0): 6 fejlkoblede andretter fjernet (bilka 2, spar 2, minkoebmand 2), ny ret "Frikadeller med broccoli og kartofler" hos Min Købmand (75 kr), kontrol.py fejler nu ved ret over 450 kr, "mørbrad af gris" tæller som svinemørbrad. Skærpet validering bestået: før/efter genskabt for 9 butikker (kun minkoebmand ændrer pris: 2+2 611,5 → 564 kr), 5 rød-hold-forsøg, genbygning identisk, revert-prøve. Opfølgning: bilka-15 hel and → andebryst B80 (samme fejltype), 20 %-regel og 450/40-tjek i tilbudsrutinen, billede til Frikadeller, ugeforslaget ikke monotont (6+4 minkoebmand +147 kr). Til brugerprøve: nej.
- 2026-11-21: ai/2026-11-21-ux (H, merge 10e1bd7, forsøg 3): "Gode tilbud"-grupperne har korte titler, der afkortes ved helt ord og er avisens egen tekst, og grupperne er foldet til 4 rækker med "Vis N flere"/"Vis færre" (virker også med afkrydsede varer). Skærpet validering bestået: facit ændret kun i 39 titler, før/efter identisk for 9 butikker, 4 rød-hold-forsøg i Chromium ved 400 og 320 px, revert-prøve. Opfølgning: titel-felt fra tilbud.py, "Vis 1 flere". Til brugerprøve: ja. Se ai/rapporter/2026-11-21-kontrol.md, kørsel 2.
- 2026-11-18: ai/2026-11-18-sidefod-tryk-flader (A, merge 3104489, forsøg 2): sidefoden på mobil er en rolig liste med 48 px rækker, 15 px tekst, uden opacity; +/– ved teksten på desktop; ny Chromium-test sidefod_browser.py i kontrol.py. Accept (3) "færre end 23" vurderet efter hensigt (basis forsvandt med tilbagerulningen; 33 → 30) – Ejeren bør omformulere. Opfølgning: "Om" 39 px på desktop, ubetingede hover-regler, testen har ingen node-reserve. Til brugerprøve: ja. Se ai/rapporter/2026-11-18-kontrol.md, kørsel 2.
- 2026-11-18: ai/2026-11-18-browsertest-sky (A, 3b28eb5, forsøg 2; lineær – se rapporten): browsertesten kører i skyen med node-Playwright som reserve; kun manglende Playwright/Chromium giver IKKE KØRT, sidefejl giver FEJLET. 6 rød-hold-forsøg, revert-prøve. Se ai/rapporter/2026-11-18-kontrol.md.
- 2026-11-16: ai/2026-11-16-budget (H, f1c3024, forsøg 3): budget for ugens aftensmad i Dine valg. Skærpet validering bestået (før/efter identisk uden budget for 9 butikker × 3 husstande, 7/9 under 600 kr, 5 rød-hold-forsøg, revert-prøve). Dagens 3. H. Opfølgning: "600 kr – 1 kr over 600 kr"-beskeden, afvigelse fra designfilens chips, "højt budget ændrer intet" gælder kun én butik.
- 2026-11-16: ai/2026-11-16-sammenlign-butikker (H, 25d3cb7, forsøg 2): rangeret liste over 9 butikker og ærligt to-butiks-forslag. Skærpet validering bestået (før/efter byte-identisk for 9 butikker × 3 husstande, 6 rød-hold-forsøg, revert-prøve). Dagens 2. H.
- 2026-11-16: ai/2026-11-15-indkoebsliste-raekker (H, 8c2e4a7): korte rækker med Detaljer-link. Skærpet validering bestået (linjer og summer uændrede i alle 9 butikker, rød-hold, revert-prøve).
- 2026-11-15: ai/2026-11-15-opskriftssider (H, 384f5d1): 193 opskriftssider, oversigt og sitemap. Skærpet validering bestået (før/efter byte-identisk for alle 9 butikker, rød-hold, revert-prøve).
- 2026-11-15: ai/2026-11-15-regressionstest (A, kun test): regression.py/.js + facit + frossen datakopi; kaldes af kontrol.py. Klasse H kan nu valideres efter den skærpede proces.
- 2026-11-15: ai/2026-11-15-kontrol-jsonld (A, kun test): kontrol.py springer JSON-LD-blokke over i JS-tjekket.

## Kendte begrænsninger
- Kontrollantens sky-session har lokal Chromium (Playwright via node) og kan måle en gren mod en lokal server; eksterne billeder (butikslogoer, tilbudsbilleder) blokeres dér.
- Skyen har ingen browser. Browser-QA (GitHub) måler og tager skærmbilleder af siden (`ai/BROWSER.md`, grenen `skaermbilleder`), men klikker kun et fast flow.
- Regressionstesten dækker ikke DOM/udseende, simByt, andre husstande end 2+2/2+0 eller live-data (se udviklerrapporten 2026-11-15).
- Brugerfeedback (Supabase) kan holdet ikke læse.
- Skyrutinerne kan ikke hente den udgivne side (netværkspolitikken afviser den). Vagtposten er derfor flyttet til GitHub-handlingen "Vagtpost", som skriver `ai/HELBRED.md`; rutinerne læser den fil.
- Skyrutinerne kan ikke slette grene på GitHub; Vagtposten rydder sammenlagte `ai/*`-grene.
