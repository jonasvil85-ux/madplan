# Anden mening 2026-12-21 (kørsel 1)

Udløst af ændringen i `ai/BACKLOG.md` (commit 7931739): to præciseringer 2026-12-21. Modellen: gpt-oss-120b, 3 kald (1 kreativ, 2 kritiske). Ikke set i kode eller browser; kun kravene er vurderet.

## Emne 1: Ugeforslaget må ikke blive en kartoffeluge ([H], præcisering 6-9)
Spørgsmål: Hvordan bliver ugen varieret uden at blive dyrere, og hvor er hullerne i bytte-trinnet?

### Idéer (kreativ runde)
1. **Filter før pris** (kun uge-kandidater der opfylder kategorierne, så billigste plan): **afvist.** Kravet "ugeprisen må ikke stige i forhold til i dag" kan ikke garanteres, når kandidatmængden indskrænkes før optimeringen. Bytte-trinnet med pristjek gør det.
2. **Kredit-balancering** (spare-kroner betaler for variation): afvist. Skjuler prisen bag en ny valuta; strider mod "ærlige tal".
3. **Kostplan-Bingo** (gamificeret oversigt): afvist. Pynt, ikke løsning; siden skal være rolig.
4. **Bruger vælger hovedkulhydrater**: afvist som kernen (nyt valg til brugeren, og vi har ingen præferencer at gemme). Kan overvejes senere som UX-idé, ikke i dette krav.
5. **Lotteri-ret af sparede kroner**: afvist. Uærlig/forvirrende prismodel, ikke børnevenlig i samme forstand som produktet.
Ingen idé valgt; det eksisterende krav står.

### Modellens kritik (kritisk runde, omskrevet)
- "Kartoffelret" er ikke præcist defineret ("i tvivl = kartoffelret" kan overklassificere).
- Bytte-trinnets rækkefølge og tie-break (pris, ret-id) skal være fuldt fastlagt for at være deterministisk.
- Prisreglen "må ikke stige" kan blive så streng, at ingen bytte sker; foreslår 2 % tolerance og en "accepter prisstigning"-knap.
- Noten ("mangler fisk") kan læses som en fejl og koste tillid; vis hvorfor et bytte blev afvist.
- Glemt: allergier/kostpræferencer, fallback når alle tilbud er kartoffelretter.
- Generelle råd (næringsfordeling-oversigt, flere dashboards): ikke konkret nok.

### Min vurdering
- **Delvist enig, definition af kartoffelret:** en vægtgrænse (>50 %) er ikke egnet; opskrifterne har ikke pålidelige vægtandele, og "ingredienser" er ikke gramtal. Behold reglen "kartoffel er hovedkulhydrat", men kræv at de, der klassificerer, bruger en fast liste i koden (ret-id'er/ingrediens-tags), og at tvivlsfald tælles og rapporteres, så overklassificering er synlig.
- **Enig, determinisme:** ret-id er allerede en fast tie-break; modellens UUID-bekymring gælder ikke her. Men rækkefølgen "dyrest først" skal også have ret-id som tie-break, og kategorien der mangler, skal tages i fast rækkefølge (fisk, kødfri, ris/pasta). Det står ikke i kravet.
- **Uenig, pris-tolerance:** kravet siger udtrykkeligt, at en lille meromkostning ikke afgøres her; Ejeren/Jonas afgør det. En "accepter prisstigning"-knap er en ny funktion og et prisvalg, ikke et fund. Afvist her; kan stå som et åbent spørgsmål til Jonas som bruger.
- **Enig, afvisningsårsag/note:** noten skal være formuleret som tilbudsbaseret ("ugens tilbud har ingen fiskeret til denne pris"), ikke som en mangel ved siden.
- **Uenig, allergi/præferencer:** uden for dette krav (ikke-mål); produktet har ingen præferenceprofil.
- **Nyt, det modellen ikke fik sagt, men jeg tilføjer:** bytte-trinnet kan fjerne et tilbud, der var grunden til den billige uge; prisreglen fanger det, men afviste bytter bør tælles, så vi kan se, om reglen næsten aldrig rammer (accept 1 og 8 dækker det delvist).

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj til præciseringen: "(10) Rækkefølge er fastlagt: overskydende kartoffelretter behandles dyrest først, ved lige pris laveste ret-id først; manglende kategorier tages i rækkefølgen fisk, kødfri, ris/pasta; mellem kandidater: billigst, derefter laveste ret-id. (11) Klassificeringen af kartoffelret ligger som fast liste i koden; antal tvivlsfald (klassificeret som kartoffelret pga. 'i tvivl') rapporteres pr. butik. (12) Noten ved uopfyldt kategori formuleres ud fra tilbuddene, fx 'Ugens tilbud har ingen fiskeret, der ikke gør ugen dyrere', og tæller som afvist bytte i rapporten. (13) Rapporten tæller også uger, hvor intet bytte skete på grund af prisreglen, så Ejeren kan vurdere, om reglen er for streng, og lægge et prisspørgsmål (evt. 5 kr/3 %) til Jonas."

## Emne 2: Andelår må ikke vises som and-tilbud ([A]/[H], præcisering 6-8)
Spørgsmål: Hvad er svagt i kravet om at fjerne både tilbudskobling og `ty: and`, og hvordan fanger kontrollen hele fejlklassen? (Kun kritisk runde; emnet er teknisk, kreative idéer ville ikke tilføje noget.)

### Modellens kritik (omskrevet)
- "Helt ord" er ikke defineret på dansk (sammensatte ord, bindestreg, flertal, genitiv).
- Andre del-strenge har samme risiko (kalkun/kalkunfilet).
- Når en direkte kobling fjernes, bør typen slettes automatisk; kontrollen skal tjekke hele klassen (alle par ingrediens/tilbud/type), ikke kun andelår, med tests på del-strenge.
- Logning af afviste koblinger; format på før/efter-tabellen er uklart.
- Foreslår `\b(and|kalkun)\b`, en dansk morfologileksikon og et natligt dashboard.

### Min vurdering
- **Enig i kernen:** kontrollen skal fange klassen "type eller tilbudstekst matcher kun som del af et længere ord", ikke bare andelår. Konkret: for hver ret, ingrediens og butik, hvor `ty` eller et koblet tilbud giver en vare på listen, skal typen/nøgleordet matche som helt ord i tilbudsteksten; lav en liste over korte typer (and, ål, ris, lam, fisk, ost osv.) og test dem mod alle tilbudstekster med kendte sammensætninger (andelår, andebryst, rispapir, lammeskank, ostehaps).
- **Uenig, `\b`:** regler.md forbyder `\b` med æøå; brug `(?<![a-zæøå])…(?![a-zæøå])`. Danske sammensætninger (andebryst) er netop et eksempel på, at hel-ord-grænsen er rigtig, og et leksikon er overkill.
- **Uenig, dashboard og natlig scan:** ny infrastruktur; kontrol.py på hver kørsel er nok.
- **Enig, auto-sletning af type:** typen bør rydes samtidig med koblingen (krav 6), ellers gentages fejlen; foretræk en kontrol, der fejler, hvis en ingrediens uden koblet tilbud har en `ty`, hvis tilbuddet ikke matcher som helt ord.
- **Delvist, før/efter-format:** tabel i rapporten (markdown): butik, ret-id, ingrediens, før (tilbud/pris), efter. Mere formelt format ikke nødvendigt.

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj: "(9) Kontrollen i kontrol.py dækker klassen, ikke kun andelår: for alle retter i alle butikker skal hver `ty`-kobling og hver direkte tilbudskobling matche som helt ord i tilbudsteksten (regex `(?<![a-zæøå])ord(?![a-zæøå])`); testen indeholder mindst disse kendte sammensætninger som negative eksempler: and/andelår, and/andebryst, lam/lammeskank, ris/rispapir (kun de der faktisk findes i data). (10) Før/efter-tabel i markdown: butik, ret-id, ingrediens, før (tilbud, pris), efter. Typen rydes sammen med koblingen."
 Bemærk til Ejeren: `and`/`andebryst` er korrekt match i en and-ret; negative eksempler gælder kun, hvor ingrediensen er en anden vare.

## Hvad jeg ikke gjorde
Ingen kald om andre emner (ingen nye designfiler, ingen nye [SIKKERHED]-krav i diffen). Ingen filer ændret ud over denne rapport.

Nyttigt: delvist. Den kreative runde gav intet, der slog det eksisterende krav. Kritikken bekræftede, at determinisme-rækkefølgen og kontrollens klasse-dækning manglede i teksten; det havde jeg ikke selv skrevet ud. Resten var generel eller uden for kravets rækkevidde.
