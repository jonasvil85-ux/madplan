# Anden mening 2026-12-27 (kørsel 1)

Udløst af en ændring i `ai/BACKLOG.md` (`git diff HEAD~1 HEAD`): to nye krav fra Ejeren (søndagsgennemgang og uge 52-stikprøve). Ingen nye designfiler. Model: gpt-oss-120b (rådgiver). 3 kald brugt: 1 kreativ + 1 kritisk på emne 1, 1 kritisk på emne 2. Der blev ikke sendt personoplysninger, kode eller feedback.

## Emne 1: Kvickly: "bacon" må ikke kobles til tournedos til 299 kr (DATA, H)

**Spørgsmål:** Hvordan forhindrer man generelt, at en ingrediens matches til et tilbud, der kun nævner ingrediensen som biord ("tournedos med bacon")?

### Idéer (kreativ runde)
1. **Kerne/biord-filter (match kun på tilbuddets hovedvare):** **valgt**. Det er kernen i kravet; en test over alle tilbudsnavne i alle 9 butikker er den konkrete udgave.
2. **Scorekort med maskinlæring:** afvist. Uforklarligt og svært at teste; en pris- eller varefejl er værre end en manglende funktion.
3. **Vend processen om (tilbud → retter, kun "rene" tilbud):** afvist. Ændrer ugeforslagets beregning (klasse H og et ikke-mål).
4. **QR-spil i butikken:** afvist. Uden for produktet.
5. **Admin-tjekboks "kun rene varenavne":** afvist som funktion (der er ingen admin pr. butik), men den enkle tanke bruges: en lille, synlig udelukkelsesliste (`ikke-hovedvare`) i data-bygningen for navne, hvor hovedvaren er noget andet.

### Modellens kritik (kort) og min vurdering
- **Split på "med/og/i/m." er for simpel (forkortelser, flere konnektorer, bindestreger, "Bacon-pakke"):** delvist enig. Reglen bør kun bruges som *udelukkelse* ("bacon efter med/m./og/i i tilbudsnavnet → intet match"), ikke som en fuld parser. Det er mindre skrøbeligt, fordi et tilbud, hvor reglen ikke rammer, opfører sig som i dag.
- **Normalisering af store/små bogstaver og diakritik:** enig, og billigt (`PremiuM` i tilbudsnavnet viser, at stavemåden svinger).
- **"Kylling med karry → bacon-behov afvises":** uenig. Det er ikke en fejl; kylling med karry skal netop ikke matche bacon. Modellens eksempler er fejlagtige eller tomme ("Røget laks med citron" er ikke en bacon-sag). Ingen konkrete danske tilbudsnavne kom frem; svaret blev desuden klippet midt i en tabel.
- **Fallback, når ingen hovedvare findes ("Bacon-pakke 2-i-1"):** delvist enig. Skal give normalpris, ikke fejl.
- **Test for øvrige 8 butikker og normalpris:** allerede i accept (2) og (4); ingen ny viden.

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til accept:
- "(6) Reglen er en udelukkelse: et tilbud, hvis navn (efter små bogstaver og uden diakritik) har ingrediensnavnet efter `med`, `m.`, `og`, `i` eller `+`, matches ikke på ingrediensen. Ellers uændret match."
- "(7) Positiv test: mindst ét ægte baconstilbud i en anden butik (navn, hvor bacon er hovedvaren, fx 'Bacon i skiver') matcher stadig; testen lister alle tilbudsnavne, reglen udelukker, så en falsk udelukkelse ses."
- "(8) Ingen match efter reglen giver normalpris (som i dag), aldrig en fejl i byggeren."

## Emne 2: To retter, der ligner frokost (DATA, A)

**Spørgsmål:** Hvordan afgør man objektivt, om en salat er "mættende aftensmad", så vurderingen ikke bliver skøn? (Kun kritisk runde, som reglerne foreskriver ved flere emner.)

### Modellens kritik (kort) og min vurdering
- **Ingen præcis definition af "mættende aftensmad":** enig. Kravet siger kun "mættende hovedmåltid" og "fx varm kartoffel/ris/pasta og protein".
- **"Kold pastasalat", "grøntsagssalat med quinoa" glemt:** enig; accept (1) dækker allerede "alle retter med salat i navnet", men ikke retter uden "salat" i navnet, som alligevel er kolde (fx wraps). Udvid til retter uden varm komponent, ikke kun navnet.
- **Mangler enhed, kilde til næringsdata:** delvist enig. Jeg har ikke tjekket, om repoet har næringsdata pr. ret (ikke verificeret); er der ingen, bør reglen ikke bygge på kcal.
- **Foreslået regel: bestå, hvis mindst ÉN af ≥ 450 kcal, ≥ 20 g protein eller varm komponent:** uenig i "mindst én". 20 g protein pr. portion klares af mange frokostsalater (tunsalaten med 4 dåser tun ville bestå), så kriteriet ville lade netop de to retter blive. Jeg tager i stedet idéen om en fast, målbar regel, men med **og** i stedet for **eller**.
- **Beslutningslog (hvorfor accepteret/fjernet):** enig; rapporten i accept (1) kan være loggen.
- **Manuel godkendelse ved ét opfyldt kriterium:** uenig; der er ingen menneskelig godkendelse bag A-opgaver, og det flytter skønnet til et tilfældigt sted.

### Foreslået ændring af kravet (konkret tekst til Ejeren)
Tilføj til Krav og accept:
- "Fast regel: en ret med kold hovedkomponent (navnet har 'salat', eller opskriften har ingen opvarmning) er kun aftensmad, hvis den (a) har en **varm** kulhydratkilde (kartoffel, ris, pasta, kogt korn; brød/baguette tæller ikke) **og** (b) en proteinkilde, der kan dække 4 portioner (fx kød, fisk, æg, bælgfrugter i mængder, som opskriften angiver). Ellers er den frokost og tages ud af ugeforslaget eller rettes."
- "(5) Rapporten lister for hver vurderet ret, hvilket af (a)/(b) der mangler, så beslutningen kan efterprøves."
- "(6) Er retten fjernet, tæller den ikke med i de 40, og kontrol.py skal stadig bestå for den butik (Min Købmand har 46)."

## Samlet
Modellens svar var mest generelle; emne 1 gav en brugbar tilføjelse (positiv test og udelukkelses-formulering), emne 2 gav idéen om en fast, målbar regel, men med forkert logik (eller i stedet for og).

Nyttigt: delvist
