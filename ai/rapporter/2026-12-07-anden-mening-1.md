# Anden mening 2026-12-07 (kørsel 1)

Ændring siden sidst (`git diff HEAD~1 HEAD`): ét nyt afsnit i `ai/BACKLOG.md`, Ejer 2026-12-07, forsøg 6 på kostkravet ("Uden svinekød" / "Ingen kød eller fisk"). Ingen ændringer i `ai/design/`. Derfor ét emne (Product Owner). Der er brugt 2 af 3 kald; intet opfølgningskald, da svaret var tydeligt nok.

## Emne 1: Kostfilter, forsøg 6 (Product Owner)

**Spørgsmål:** Hvordan gør vi ordlisten pålidelig, så ingen ret med svin/kød/fisk vises under et kostvalg, uden at puljen under 5 retter pr. butik?

### Idéer (runde 1, kreativ)
| # | Idé | Valgt/afvist |
|---|-----|--------------|
| 1 | Ord-token-matching i stedet for delstrenge | **Valgt, delvist**: kun for korte, tvetydige ord (`lam`); se nedenfor |
| 2 | Brugeren godkender/afviser konfliktretter, lokal white/blacklist | Afvist: lægger ansvar for korrekthed på brugeren; ukendt kødvare skal fanges af holdet |
| 3 | Crowdsourcede tags fra butikker/brugere | Afvist: kræver server og moderation, og butikkernes tags findes ikke i Tjek-data |
| 4 | Spil med point for at rette klassificering | Afvist: passer ikke til en rolig side |
| 5 | Tre håndkuraterede menuer pr. butik | Afvist: tilbud skifter ugentligt, kan ikke vedligeholdes |
| Skør | Kamera/billedgenkendelse af kød | Afvist: upålideligt, tungt, privatliv |
| På hovedet | Brugeren vælger ingredienser, ikke fravalg | Afvist som erstatning (nyt valg, ikke kostfilter); idéen om "positiv tilladt-liste" gemmes som mulig senere løsning |

Valgt idé (1) er allerede i Ejerens krav (a); den blev skærpet i runde 2.

### Modellens kritik (runde 2, kritisk), omskrevet
- "Lam som ordstart" rammer også *lampe*, *lambrusco*, og "hele tokens" misser sammensatte ord som *svinefrikadeller*, *kødbøf*, *fiskefilet*.
- Varianter mangler: *gelatin*, *ansjovis*/*ansjoser*, *Worcestershire*, *baconbits*.
- Foreslår normalisering af bindestreg/store bogstaver, flere varianter i listen og en negativ undtagelsesliste for `lam`.

### Min vurdering
- **Delvist enig, sammensatte ord:** Danske sammensætninger har oftest kødordet først (*svinefrikadelle*, *kødbøf*, *fiskefilet*), men også sidst (*hakkekød*, *flæskesvær*). Token-matching må derfor kun gælde for de få korte, tvetydige ord (`lam`); `svin`, `kød`, `fisk`, `bacon` osv. skal fortsat matche som delstreng. Modellens indvending gælder kun, hvis token-reglen bruges bredt, og det foreslås ikke i kravet, men det skal stå tydeligt.
- **Enig, `lam`:** Ordstart-reglen i kravet er faktisk selvmodsigende: `Lammefjordskartofler` starter med `lamme`, og `lampe`/`lambrusco` starter med `lam`. Løsning er en positiv liste over kødord (`lam`, `lammekød`, `lammekølle`, `lammesteg`, `lammekotelet`, `lammeskank`, `lammefars`, `lammebov`) i stedet for en generel ordstart, plus udtrykkelig undtagelse for `lammefjord`.
- **Enig, stavevarianter:** tilføj *gelatin*, *ansjovis*, *ansjoser*, *worcestershire*, *baconbits*/*bacon-bits*. Normalisér til små bogstaver og behandl bindestreg som mellemrum.
- **Ny og god pointe, "kødfri":** et filter på `kød` ville ramme *kødfri bouillon*, *svinekødsfri* og lignende og skjule gode retter. Kravet mangler en undtagelse for `kødfri`, `uden kød`, `vegetar`.
- **Uenig:** "pesto med bacon slipper igennem". Det gør den ikke, `bacon` står på listen. Modellen misforstod kravet.
- **Uenig:** brugerstyret white/blacklist og crowdsourcing (se tabellen).
- Generelle råd uden indhold (ingen) er ikke taget med.

### Foreslået ændring af kravet (tekst til Ejeren)
Tilføj til forsøg 6, punkt (a): "`lam` matches ikke som ordstart men via en liste: `lam`, `lammekød`, `lammekølle`, `lammesteg`, `lammekotelet`, `lammeskank`, `lammefars`, `lammebov`; `lampe`, `lambrusco`, `lammefjord…` og `Änglamark` skal stå som negative test-eksempler. Ordgrænse-matching gælder kun `lam`; `svin`, `kød`, `fisk`, `bacon` m.fl. matches fortsat som delstreng i små bogstaver, med bindestreg behandlet som mellemrum."
Tilføj: "Ord med `kødfri`, `uden kød`, `vegetar` eller `svinekødsfri` i navnet udløser ikke kødordene (test: 'kødfri bouillon' skjules ikke under 'Ingen kød eller fisk' alene på grund af ordet kød; den er stadig en tvivlsvare, hvis angivelsen mangler)."
Tilføj til listerne: gelatin, ansjovis, ansjoser, worcestershire, baconbits.

Nyttigt: delvist (`lam`-ordstart-selvmodsigelsen, `kødfri`-undtagelsen og stavevarianterne havde jeg/Ejeren ikke set; resten var generelt eller forkert).
