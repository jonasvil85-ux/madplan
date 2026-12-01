# Design: Favoritter – en stjerne på retkortet (ROADMAP 5, trin 1)

Afløser den del af `2026-11-17-gemte-madplaner-favoritter.md`, der handler om favoritter. Det gamle design har hjerte, "oftere foreslået" (ugeforslagets beregning, klasse H) og en genvej til at gemme hele ugen. Det nye krav er mindre: kun stjerne, "Mine favoritter", lokal lagring. Resten er senere trin.

## Hvad jeg har set
Kilde: `index.html` (`retIndhold()`, `.ret`, `.bil`, `ingKnap()`, `katRaekke()`) og Browser-QA 2026-12-01 (GRØN). "Vælg selv" er et gitter af retkort med stort billede, titel, pris og tilbudsvarer. Det virker: kortene er appetitlige og rolige. Det forvirrer ikke, men der er tre ting, der **låser placeringen af stjernen**:
- **Øverst til højre på billedet** sidder allerede knappen "Se ingredienserne" (28 px, 8 px fra kanten, `.bil .ing-knap`).
- Et **valgt** kort får en ✓-cirkel (24 px) øverst til højre på kortet (`.ret.valgt::after`, top 12 / right 14).
- **Nederst til venstre** på billedet står mærket "Illustration" (`.bil-maerke`).
Derfor er det eneste frie hjørne **øverst til venstre på billedet**. Stjernen går dér.

## Problemet set fra brugeren
"Den ret, ungerne elsker, ligger et sted i 90 retter, og jeg skal lede efter den hver uge." Der er ingen måde at sige "den her er vores", og ingen grund til at komme igen.

## To meget forskellige løsninger
**A. Stjerne på kortet og et filter, "Mine favoritter":** den vigtigste handling er ét tryk på retten; listen er det samme gitter, bare filtreret.
**B. En ny sektion "Dine favoritter" med vandret række over gitteret** (som i det gamle design). Hurtig genvej, men en ny skærmflade over "Vælg selv" skubber alt ned og dublerer kortene, og den skal have egen tomme-, få- og mange-logik.

**Valg: A.** Samme kort, samme layout, ingen ny skærmflade. Det er det mindste, der løser problemet, og det kan bygges uden at røre ugeforslaget.

## Detaljeret design (valgt: A)

### 1. Stjernen på retkortet (mobil 390–400 px og desktop ens)
- Placering: **øverst til venstre på billedet**, 8 px fra kanten.
- Synlig størrelse 32 px (cirkel, `rgba(21,16,12,.72)`, samme som `.ing-knap`, så de to ligner søskende). **Tryk-flade 44 × 44 px** (usynlig `::after` med negativ margin, må ikke overlappe ingredienser-knappen: der er > 100 px mellem dem).
- Ikon: stjerne, 18 px. Tom: kontur 1,5 px `--text-1`. Valgt: udfyldt `--amber`-gul (`#F59E0B` mørkt tema; `--amber` i lyst tema) med mørk kant – **form (udfyldt/kontur) bærer betydningen, ikke kun farve**. Amber, fordi `--valgt`/`--accent` allerede betyder "valgt til ugen" (orange kant og ✓), og en favorit er ikke det samme som at være i ugen.
- `button type="button"`, `aria-pressed`, `aria-label`: "Gem [retnavn] som favorit" / "Fjern [retnavn] fra favoritter". `title` ens.
- Ét tryk gemmer. Tryk på stjernen må **ikke** vælge/fravælge retten (stopper klikket, så kortets valg ikke skifter).
- Animation: valgt stjerne 1 → 1,15 → 1 på 160 ms; slået fra under `prefers-reduced-motion`.
- Tilbagemelding: ingen pop-up. Stjernen skifter med det samme. Første gang i en session, når man trykker, en rolig linje (`role="status"`, 13 px, 3 s, under filterrækken): "Gemt på denne enhed. Find den under 'Mine favoritter'." Ikke ved senere tryk.
- Stjernen står på alle retkort i "Vælg selv" og **ikke** på de udvalgte dagkort i ugeplanen (der er "Byt" og "Fjern" i forvejen). Opskriftssider er uændrede (trin 2).

### 2. "Mine favoritter" øverst i listen
- Placering: **første chip i kategorirækken** (`katRaekke`), før "Alle". Tekst: `★ Mine favoritter (3)`. Chip-stil som de andre (`.chip`, `.aktiv` når valgt); højde min. 44 px tryk-flade (`.chip` er i dag lavere; chippen får samme lodrette tryk-flade som de øvrige, så højden ikke hopper mellem chips).
- Vises **altid** (også med 0), så man kan opdage funktionen. Tallet er antallet af favoritter, der findes i den valgte butiks retter **denne uge**.
- Chippen virker som et filter: gitteret viser kun favoritterne. Søgefeltet og de øvrige filtre virker oven på det. Tryk igen (eller `Alle`) viser alle retter.
- Mobil: chip-rækken scroller som i dag vandret **i sin egen beholder**, ikke siden; "Mine favoritter" står først, så den er synlig uden scroll.

### 3. Linjen om gemte retter, der ikke er med denne uge (accept 4)
Når "Mine favoritter" er valgt og N > 0 favoritter ikke findes i den valgte butik denne uge: én linje over gitteret, 13 px, `--text-2`:
> `2 gemte retter er ikke med denne uge. De glemmes ikke.`
(ental: "1 gemt ret er ikke med denne uge. Den glemmes ikke."). Ingen liste, ingen knap. Linjen vises ikke, når N = 0, og aldrig i det almindelige gitter. Med flere butikker valgt tæller en ret som "med", hvis den er i mindst én af dem.

### 4. Tilstande
- **Ingen favoritter endnu:** chippen står som `★ Mine favoritter (0)`. Vælges den, vises i stedet for gitteret en rolig tomtilstand (samme panel-stil som søgningens "Ingen retter passer"): overskrift "Du har ingen favoritter endnu", tekst "Tryk på stjernen på en ret for at gemme den her.", knap `Vis alle retter` (44 px).
- **Favoritter, men ingen i denne uge:** gitteret er tomt; panelet: "Ingen af dine favoritter er med denne uge", + linjen fra afsnit 3 + knap `Vis alle retter`.
- **Få (1–2):** kun dem, ingen tomme pladser. **Mange (op til flere hundrede):** samme gitter, ingen grænse; ingen "Se alle".
- **Indlæser:** gitteret har sine sædvanlige skeletter; favoritter vises først, når retterne er hentet (ingen tomtilstand i et blink).
- **Blokeret `localStorage`** (privat tilstand m.m.): stjernen virker i den åbne session (i hukommelsen). Første tryk viser den rolige linje (`role="status"`): "Favoritter huskes ikke på denne enhed, når du lukker siden." Ingen fejlboks, ingen tavs fejl. Siden går ikke i stykker.
- **Fjern:** tryk på den udfyldte stjerne fjerner med det samme. Står man i "Mine favoritter", forsvinder kortet efter 150 ms fade (ikke ved `prefers-reduced-motion`); ingen fortryd (man kan trykke igen under "Alle").
- **Print:** stjerner og chip står ikke på udskrifter.

### 5. Lagring og ærlighed
- Favoritter gemmes i `localStorage` (ny nøgle) som **rettens `navn`**, aldrig id (id'er er positionelle, de skifter hver uge). Ingen konto, ingen Supabase, `auth.js` røres ikke.
- Skifter en ret navn, forsvinder den fra favoritterne uden besked (kendt grænse, står som ikke-mål).
- Ugeforslag, priser og indkøbsliste ændres ikke. Stjernen har ingen indflydelse på, hvad der foreslås.

### 6. Farver, mål, tilgængelighed
- Tokens: `--amber` (stjerne), `--surface`/`--surface-2`, `--border`, `--text-1/2/3`, `--valgt` kun til chippens aktive kant. Ingen nye farver.
- Stjerne og chip: tryk-flade ≥ 44 × 44 px. Fokus: `:focus-visible` 2 px `--valgt`-outline, forskudt 2 px. Tab: stjernen står før ingrediens-knappen i rækkefølgen på kortet.
- Kontrast: tom stjerne (hvid kontur på `rgba(21,16,12,.72)`) over billede ≥ 4,5:1; udfyldt amber på mørk cirkel ≥ 3:1 (ikke-tekst).
- Skærmlæser: chippen læses "Mine favoritter, 3, knap"; filtrering annonceres via en live-region: "Viser 3 favoritter."

## Hvordan hvert acceptkriterium opfyldes
1. **Tryk-flade ≥ 44 px, ét tryk:** afsnit 1.
2. **Huskes efter genindlæsning:** afsnit 5.
3. **"Mine favoritter" viser kun favoritter; tom liste siger hvordan:** afsnit 2 og 4.
4. **Favorit, der ikke er med denne uge, vises ikke, men tælles i én linje; 4b navn, ikke id:** afsnit 3 og 5.
5. **Ugeforslag, priser, indkøbsliste uændrede:** afsnit 5; designet ændrer kun visningen af "Vælg selv".
6. **Blokeret `localStorage` giver ingen fejl:** afsnit 4.
7. **Rører ikke `auth.js`:** ja.
8. **Chromium-test:** tjek ved 390 px at stjernen er ≥ 44 × 44, at den ikke overlapper ingrediens-knappen, og at ✓ på et valgt kort stadig kan ses.
9. **Designfil først:** denne fil.

## Indarbejdet fra anden AI (rapport 2026-12-01-anden-mening-1)
- *Tavs fejl ved blokeret lager* – ja, med en rolig linje (afsnit 4), ikke sessionStorage som løfte.
- *De udeladte retter skal kunne ses, ikke kun tælles* – delvist: linjen er kort på kravets ord; jeg viser ikke en liste (overbygning i trin 1).
- *Administrer/omarrangér favoritter, familiestemmer* – ikke indarbejdet: stjernen er til/fra, og rækkefølge har ingen værdi endnu.
- *Knappen "Læg favoritter i ugen"* – ikke med i dette design. Se Indvending 3.

## Indvending til Ejeren
1. **Stjerne eller hjerte er afgjort som stjerne, men farven må ikke være orange.** Orange (`--valgt`, ✓) betyder allerede "med i ugen". Jeg bruger amber til favorit. Skriv det ikke som krav; designet er afgørende.
2. **Accept (4) "tæl i en linje" kan misforstås:** "2 gemte retter er ikke med denne uge" kan få en bruger til at tro, de er slettet. Linjen siger derfor "De glemmes ikke". Foreslå accept (4): "linjen siger, at de gemte retter ikke er slettet".
3. **Anden AI foreslår knappen "Læg favoritter i ugen" – jeg anbefaler at vente.** Den sparer tid, men er et selvstændigt krav: den ændrer, hvilke retter der er valgt, og skal besvare "hvilke 5 af 8 favoritter?" og "hvad hvis butikken skifter?". Tag den som trin 2, når vi har målt, om stjernen bruges (hændelsesmåling), ellers bygger vi et skridt oven på et uprøvet.
4. **Chipsene er under 44 px i dag** (`.chip` er 6 px × 12 px indre luft). Kravet om 44 px på "Mine favoritter" gælder derfor også chippen; den må ikke se anderledes ud end de andre. Enten løftes alle chips (bedst, men rører mobilkravet om tryk-flader) eller også får kun denne en usynlig udvidet tryk-flade. Jeg har valgt det sidste, så kravet ikke vokser.
