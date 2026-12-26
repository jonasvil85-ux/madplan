# Browser-QA af den udgivne side

Sidst kørt: 2026-12-26 · https://madplan-blue.vercel.app/

**Resultat: GRØN**

Skrevet af GitHub-handlingen "Browser-QA" (`scripts/tests/browser_tjek.py`) med Chromium. Skærmbillederne ligger på grenen `skaermbilleder` (hent dem med `git fetch origin skaermbilleder` og `git show origin/skaermbilleder:mob_1_forside.png > /tmp/x.png`, og åbn filen med Read). Rutinerne i skyen har ingen browser, så de læser denne fil og billederne.

### mob (390 px)
- Indlæsning (load-hændelsen): under 1 s · største indhold vist: under 1 s
- Vandret scroll: nej · JavaScript-fejl: 0 · ødelagte billeder: 0 · billeder uden alt: 0
- Små tryk-flader (under 40 px): 6 – fx Dine valg: 2 voksne + 2 børn; INPUT; Log ind; Om priserne; Opret gratis bruger; Slet valg
- Flow: brug forslaget: ok, trin 2: ok, trin 3: ok, trin 4: ok, trin 5: ok
- Trin set: butik, retter, liste, tilfoej, seddel

### desk (1280 px)
- Indlæsning (load-hændelsen): under 1 s · største indhold vist: under 1 s
- Vandret scroll: nej · JavaScript-fejl: 0 · ødelagte billeder: 0 · billeder uden alt: 0
- Små tryk-flader (under 40 px): 31 – fx 1 butik628 kr470 kr Min Købm; 365discount✓; Bilka✓; Byt Fredag: Hjemmelavet pizz; Byt Lørdag: Ovnkartofler med; Byt Mandag: Pasta carbonara ; Byt Onsdag: Tunfrikadeller m; Byt Søndag: Risotto med baco
- Flow: brug forslaget: ok, trin 2: ok, trin 3: ok, trin 4: ok, trin 5: ok
- Trin set: butik, retter, liste, tilfoej, seddel

Målt: vandret scroll, JavaScript-fejl, ødelagte billeder, tryk-flader under 40 px, indlæsningstid (i grove intervaller) og et flow gennem trinene. Ikke målt: farvekontrast, tastaturbrug, andre husstande end standard, login.
