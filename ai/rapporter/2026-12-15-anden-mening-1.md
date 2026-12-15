# Anden mening 2026-12-15 (kørsel 1)

Udløst af: `ai/BACKLOG.md` (nyt krav øverst, Ejer 2026-12-15). Intet nyt i `ai/design/`. Ingen `[SIKKERHED]`-krav ændret. **1 emne**, 2 kald (kreativ + kritisk) af 3.

## Emne 1: [BACKEND] [H] Byggeren stopper dårlige data, før main bliver rød (Product Owner)

**Spørgsmål i én linje:** Hvordan fanger `byg_retter.py` dårlig ugedata (butik < 40 retter, ukendt tilbud-id, ugepris > 450 kr / ordmatch) ved kilden uden at gå på kompromis med ærlige tal?

### Idéer (kreativ runde)
| # | Idé | Valgt/afvist | Grund |
|---|-----|--------------|-------|
| 1 | Live-validator med tydelig fejl (butiksnavn + tal), suspender kun den fejlende butik | **Delvist valgt** | Den tydelige, butiksopdelte fejlmelding er præcis kravet. At suspendere en butik og udgive resten er en produktændring (en butik forsvinder stille) og hører ikke hjemme i dette krav. |
| 2 | ML-model for unormale priser, erstat med "fallback-pris" | Afvist | Opfinder priser; strider mod "opfind aldrig priser". Overkill for en fast grænse. |
| 3 | Crowd-check-spil for familier | Afvist | Brugerne skal ikke validere data; urolig side; børn/familier som gratis kvalitetskontrol. |
| 4 | Start fra basis-madplan, spørg kun om nødvendige ingredienser | Afvist | Vender arkitekturen om; langt uden for et lille krav. Tanken (retter først) minder om dagens opbygning. |
| 5 | Fallback til en fast "økonomisk ugemenu"/sidste uges data ved fejl | Afvist | Udløbne tilbud eller historiske priser vises som ugens tilbud = uærligt. Kravet fravalgte det allerede. |

Valgt: kun den del af idé 1, der gør fejlmeldingen bedre: **saml alle fejl i én oversigt pr. butik**, så rutinen kan rette alt i ét forsøg (i stedet for at ramme én fejl ad gangen, hvilket i sig selv kan være en del af de to dages blokering).

### Modellens kritik (kritisk runde, omskrevet)
- "Grøn" er ikke defineret; adskil validering fra byg (exit-kode 0).
- Ordgrænse-match er vagt (pluraler, bindestreger, synonymer); brug regex og gør grænsen konfigurerbar pr. butik.
- Ingen undtagelse for butikker, der reelt kun har < 40 retter.
- Ingen maskinlæsbart fejlformat (JSON) og ingen fallback til sidste succesfulde build.
- 450 kr-grænsen kan give falske alarmer; én dårlig kilde kan standse hele ugens plan.

### Min vurdering
- **"Grøn" udefineret: uenig.** `kontrol.py` slutter `BESTÅET`/`FEJLET`, og kravet siger, at bygget fejler (exit ≠ 0). Dog er det rigtigt og værd at tage med, at accept (1)–(3) bør sige, at fejl giver **exit-kode ≠ 0 og stopper, før `retter.json` skrives** (så en halvdårlig fil aldrig ligger i arbejdskopien).
- **Ordmatch: delvist enig.** Pluraler og sammensatte ord (dansk: "kyllingebryst" vs "kylling") er et reelt hul: et helt-ord-match giver falske alarmer på sammensatte ord og kan også lukke dårlige koblinger igennem. Tag med: reglen skal testes mod alle nuværende koblinger **før** den gøres til fejl, og antal falske alarmer på nuværende data skal være 0 (hænger sammen med accept 5). Afvis "konfigurerbar pr. butik": mere kompleksitet, og en undtagelsesliste i selve scriptet kan blot være en kort, navngiven liste med begrundelse.
- **Butik med få retter (undtagelse/advarsel): uenig.** Tærsklen 40 er kontrollens eksisterende regel (`kontrol.py`); en butik med under 40 retter *er* den rødhed, vi vil forhindre, og et bløde advarsel gentager netop det problem, kravet vil løse. Ændres tærsklen, skal det ske samlet i kontrollen, ikke i byggeren.
- **Fallback til sidste build: uenig.** Samme grund som idé 5: udløbne tilbud vises som aktuelle. Fejl skal være tydelig og stoppe udgivelsen.
- **JSON-fejlformat: uenig som krav, enig som lille ekstra.** Rutinen er en AI-agent, der læser tekst fint; en kort, struktureret tekstlinje pr. fejl (`FEJL butik=rema regel=min40 antal=39`) er nok og lettere at teste. Ikke et selvstændigt format.
- **450 kr-grænse, falske alarme: delvist enig.** Tjek, hvad den højeste nuværende ugepris er pr. butik, og skriv tallet i udviklerrapporten, så det er klart, hvor meget luft grænsen har. Det er en forsvarlig tærskel, ikke et mål i sig selv.
- Ikke nævnt af modellen, men jeg tilføjer: hvor `byg_retter.py` og `kontrol.py` begge har regler (fx 40 retter), kan de komme ud af trit. Bedst: én fælles konstant/funktion, som begge bruger, ellers fanger vi det først, når de to er uenige.

### Foreslået ændring af kravet (konkret tekst til Product Owner)
Tilføj til Accept i kravet:
- (7) Alle regelbrud samles og skrives sammen, én linje pr. fejl med butik, regel og tal/rettens navn (`FEJL butik=… regel=… …`), og først derefter stopper bygget med exit-kode ≠ 0, **før** `retter.json` overskrives.
- (8) Ordmatch-reglen (punkt 3) er kørt mod alle nuværende koblinger i alle 9 butikker med 0 falske alarmer, og sammensatte ord ("kyllingebryst" ↔ "kylling") er håndteret og testet i begge retninger.
- (9) Grænserne (40 retter, 450 kr) står ét sted og deles af `byg_retter.py` og `kontrol.py`; udviklerrapporten angiver højeste nuværende ugepris pr. butik.
Ikke-mål tilføjes: ingen fallback til sidste uges data eller gennemsnitspriser, ingen undtagelse fra 40-retters-reglen, ingen suspension af enkeltbutikker.

Bemærk: Kravet er klasse H (`scripts/byg_*.py`), så den skærpede validering i `ai/agenter/kontrollant.md` gælder.

## Samlet
Modellens kreative runde gav mest en bekræftelse af, at fallback-løsninger var fravalgt med god grund; den kritiske runde var delvist generel ("definér grøn", "test"), men ordmatch med sammensatte ord, fælles tærskler og samlede fejl i én oversigt er konkrete forbedringer.

Nyttigt: delvist
