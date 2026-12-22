# Anden mening 2026-12-22 (kørsel 1)

Nyt siden sidste commit: ét nyt krav i `ai/BACKLOG.md` (Kvickly-42: kort og liste viser forskellig vare/pris, Ejer 2026-12-22). Ingen ændring i `ai/design/`. Ét emne, 2 kald brugt af 3 (kreativ + kritisk).

## Emne 1: [DATA] Kvickly-42, kort og indkøbsliste skal vise samme vare og pris
**Spørgsmål:** Hvordan sikrer vi, at retskort og indkøbsliste altid aflæser samme vare og pris, uden at løsne and/andelår-typerne?

### Idéer (kreativ runde)
1. Én kilde, vare-id gemt ét sted: kort og liste aflæser samme valgte vare. **Valgt**, det er kernen i kravet og passer til "ærlige tal".
2. Live-validator med pop-up, der bytter vare ved mismatch. **Afvist:** en pop-up er uroligt, og den skjuler fejlen i stedet for at rette årsagen.
3. QR-kode pr. opskrift, der henter vare fra butikkens server. **Afvist:** vi har ingen adgang til butikkernes servere (kun Tjek-data), og det er unødigt besværligt.
4. Indkøbslisten styrer retten (rettens navn følger varen). **Afvist:** vender om på produktet (retten skal være børnevenlig aftensmad, ikke følge et tilbud).
5. Fjern prisen fra kortet. **Afvist:** radikalt enkelt, men skjuler forbrugsprisen, som er et kerneløfte. Bruges ikke.

### Modellens kritik (kritisk runde, omskrevet)
- Uklart, hvornår kontrollen køres og hvad der sker ved fejl.
- Glemt: varianter/størrelser, mængderabatter, udsolgt/manglende tilbud (fallback til normalpris), enhed ignoreret i sammenligningen.
- Forslag: entydig butiks-SKU som nøgle, validering ved valg med tydelig besked, fallback til normalpris markeret begge steder.

### Min vurdering
- **Enig:** kontrollen skal sammenligne vare, **enhed/mængde** og pris, ikke kun pris. Ellers kan en mindre pakke slippe igennem til samme pris.
- **Delvist:** fallback til normalpris, når tilbuddet mangler, er allerede kravets udgangspunkt (kortet viser normalpris 81 kr). Det nye er kun, at det skal gælde begge steder og kunne ses i kontrollen. Jeg tager den del.
- **Uenig:** "butiks-SKU", pop-up/fejlbesked til brugeren og realtidsvalidering. Kontrollen er en test i `kontrol.py` (kører før sammenlægning), ikke en funktion på siden, og vi har ikke SKU'er, kun Tjek-tilbud og vare-typer. Mængderabatter og tidsstyrede priser findes ikke i vores data og er ikke i opgaven. Kritikken var for en stor del generel.
- Jeg har ikke selv set koden eller data; forslaget om at gemme ét varevalg pr. ret og butik skal Ejer/udvikler tjekke mod den faktiske opbygning (`tilbudVariant()` og typematch). Det kan vise sig at være H.

### Foreslået ændring af kravet (konkret tekst til Accept)
Tilføj til accept i `ai/BACKLOG.md`, punkt Kvickly-42:
> (5) Ny kontrol i `kontrol.py`: for hver ret i hver af de 9 butikker er kortets vare og listens vare samme vare (samme type), med samme enhed/mængde og pris; fejler ellers. Når intet tilbud passer, vises normalpris begge steder. (6) Kontrollen fanger kvickly-42 før rettelsen (rød-hold).

Valgfrit for udvikleren: lad kort og liste aflæse samme valgte vare i stedet for at vælge to gange, hvis det kan gøres uden at røre ugeforslagets beregning (ellers lav kun kontrollen og ret typematchet).

Nyttigt: delvist (idé 1 og enhedspunktet bekræftede kravet og gav en konkret kontrol; resten var kendt eller generelt).
