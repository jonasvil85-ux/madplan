# Anden mening 2026-12-31 (kørsel 1)

Rolle: Product Owner. Nyt i diff HEAD~1..HEAD: ét nyt krav i `ai/BACKLOG.md` (Lidl-pasta, "eller" på indkøbslisten). Ingen ændringer i `ai/design/`. Ét emne, 2 kald brugt af 3.

## Emne 1: [DATA] [A] Lidl: listen skal vise én vare, ikke "Fusilli, penne rigate eller suppehorn"

Spørgsmål: hvordan vælger og viser man bedst den ene vare, når et tilbud dækker flere varianter?

### Idéer (kreativ runde)
1. **Variant-tagging i data** (tilbudsteksten deles i varianter; retten slår sin variant op): **valgt.** Passer til reglen om at vise den vare, retten bruger, og kan testes over alle butikker.
2. Klikbar variantvælger på listen: afvist. Kræver ny UI og gør siden mindre rolig; kravet er en dataretning (klasse A, ingen funktion).
3. AI/historik-match på familiens tidligere køb: afvist. Kræver login og persondata, uden for mål og for skrøbeligt.
4. "Tilbudspuzzle" (spil): afvist. Strider mod rolig, pæn side.
5. Kun pris + butik uden varenavn: afvist. Fjerner det, listen skal vise, og er mindre ærligt.
6. QR-kode-overraskelse: afvist. Skørt, løser intet og kan give forkert vare.

### Modellens kritik (kritisk runde, på kravet med idé 1)
- Opdelingen er uspecificeret: kommaer, "eller", "/", parenteser, flere "eller" i samme tekst.
- Uklart, hvor rettens foretrukne variant vedligeholdes.
- Andre gruppetilbud end pasta (fx "kyllingfilet eller -lår", "0,5 l eller 1 l") er glemt.
- Fallback "Pasta" kan se ud, som om varen er i tilbud.
- Risiko for forkert variant/pris på sedlen; testen skal også fange rester af "/" mv.

### Min vurdering
- Opdeling af separatorer, flere "eller", parenteser og andre gruppetilbud: **enig.** Testen over alle 9 butikker skal gælde alle tilbudsnavne, ikke kun pasta, og skal have enhedstest for kanttilfælde (flere "eller", parentes, stort/småt).
- Foretrukken variant pr. ret i en tabel i data/bygge-scriptet (ikke ny konfigurationsfil): **enig**, men kun hvor en ret faktisk bruger en bestemt variant. Er der ingen forskel for retten, er det nok at vise første variant.
- Fallback-forslag "Pasta (ikke i tilbud – standardpris X kr.)": **uenig.** En standardpris ville være en opfunden pris (strider mod regler.md). **Delvist enig** i bekymringen: fallback må ikke vise en tilbudspris for en vare, der ikke er i tilbud. Findes rettens variant ikke i tilbuddet, skal retten ikke matche dette tilbud, eller listen viser den første variant, som tilbuddet faktisk dækker.
- "Pris-konflikt mellem butikker": **uenig**, ikke et problem. Hver butik har sit eget tilbud, og gruppetilbuddet har én pris for alle varianter.
- Versionering af variant-tabel, log-monitorering, generisk "group-offer-handler": **uenig**, overkill for en klasse A-rettelse. Bevares enkelt.

### Foreslået ændring af kravet (konkret tekst)
Tilføj til Accept i det nye Lidl-krav:
- (5) Testen "ingen listelinje indeholder ' eller ' fra et tilbudsnavn" gælder alle tilbud i alle 9 butikker (ikke kun pasta), og samme test tjekker, at hverken " / " eller "(…)" fra tilbudsnavnet står tilbage.
- (6) Enhedstest for opdelingen: flere "eller", komma + "eller", parentes, stort/småt.
- (7) Findes rettens variant ikke i tilbuddet, vises aldrig en tilbudspris for en anden vare; retten matcher ikke tilbuddet, eller listen viser en variant, tilbuddet faktisk dækker. Ingen opfundne priser.
- Præciser: berørte retter registrerer deres variant kun der, hvor varianten har betydning for retten.

Nyttigt: delvist (idé 1 og kanttilfælde med flere separatorer/andre gruppetilbud var nyttige skærpelser; resten var generelt eller i strid med reglerne).
