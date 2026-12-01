# Anden mening 2026-12-01 (kørsel 1)

Nyt i `git diff HEAD~1 HEAD`: kun `ai/BACKLOG.md` (ingen designfiler). To ændrede krav:
- **Favoritter** (UX, A, nr. 3 af de åbne) – valgt (emne 1).
- **Små rettelser til kontrollen** (klasse A → H, plus krav om før/efter-tal) – ikke valgt: rent proceduremæssig ændring, ikke blandt de 5 øverste og intet for en anden model at validere.

Kaldt modellen 2 gange af 3 (kreativ, kritisk).

## Emne 1: Favoritter (Product Owner)
**Spørgsmål:** Hvordan gøres favoritter nyttigere for en travl familie, og hvad er svagt ved kravet?

### Idéer (kreativ runde)
1. *Favorit-tjek med tilgængelighedsmærke / vent-liste* – **afvist:** dækkes allerede af krav (4) (linjen om retter, der ikke er med i ugen); "kommer igen om 1-2 uger" kan vi ikke vide, og det ville være en opfundet forudsigelse.
2. *Familie-stemning (thumbs pr. familiemedlem, score)* – **afvist:** kræver personprofiler/mere UI, bryder "rolig side", og at score prioriterer i madplanen rører ugeforslaget (H).
3. *NFC-mærke ved køkkenbordet (skør)* – **afvist:** hardware, uden for målgruppens hverdag og produktets omfang.
4. *Manglende favoritter som inspiration (foreslå erstatninger fra andre butikker)* – **afvist nu:** rører ugeforslag/Byt-logik og blander butikker; kan blive et eget krav senere ("lignende retter", H).
5. *Radikalt enklere: ét tryk lægger alle tilgængelige favoritter i ugen* – **valgt** (med begrænsninger): sparer mest tid for en travl familie, passer til "Vælg selv"-mekanikken og kræver ikke ændret beregning.

### Modellens kritik (kort omskrevet)
- Antal retter er uklart (5 eller 7), og "de første" favoritter har ingen sorteringsnøgle.
- Det er ikke beskrevet, hvad knappen overfører til "Vælg selv".
- Glemt: rydde/administrere favoritter; localStorage-kvote; match, når en ret findes i flere butikker.
- Risiko: "X retter ikke med"-linjen kan skabe mistillid, hvis den er kryptisk; blokeret localStorage kan få knappen til at fejle uden feedback.
- Foreslår: fast antal måltider, entydig sortering + liste over udeladte, fallback til sessionStorage/gæstetilstand, "Administrer favoritter".

### Min vurdering
- **Enig:** antal retter og rækkefølge skal præciseres; knappen må ikke fejle tavst ved blokeret `localStorage`; de udeladte retter bør kunne ses, ikke kun tælles.
- **Delvist:** fallback ved blokeret lager – ja til midlertidig hukommelse i sessionen og en rolig besked ("Favoritter huskes ikke på denne enhed"); nej til sessionStorage som løfte om, at de huskes.
- **Uenig:** "Administrer/omarrangér favoritter" – stjernen er allerede til/fra, og rækkefølge har ingen værdi i trin 1 (overbygning). localStorage-kvote er irrelevant (kun rettens navn, få hundrede tegn). Flere butikker: siden vælger én butik ad gangen (efter min læsning af kravet, ikke tjekket i koden – udvikleren bør verificere); knappen virker kun på den aktive butik.
- Modellen var ellers generel ("kravet er solidt, men uklarheder skal adresseres"); kun de første to punkter var konkrete nok til at ændre noget.

### Foreslået ændring af kravet (tilføjelse til Favoritter, Product Owner indarbejder)
> Krav (tilføjelse): i "Mine favoritter" er der knappen "Læg favoritter i ugen". Den lægger de favoritter, der findes i den valgte butiks tilbud i denne uge, i ugens valgte retter via den eksisterende "Vælg selv"-mekanik; ugeforslagets beregning, priser og indkøbsliste er uændrede. Højst 5 retter (hverdage); er der flere, tages de senest gemte først, og siden siger i én linje, hvor mange der ikke kom med, og hvilke. Knappen er skjult, når ingen favorit er med denne uge. Ved blokeret `localStorage` virker stjernen i den åbne session, og en rolig linje siger, at favoritter ikke huskes på enheden; knappen fejler ikke tavst.
> Accept (tilføjelse): (10) knappen lægger netop de tilgængelige favoritter (max 5) i valget, og indkøbslisten viser kun deres varer; (11) over 5 favoritter: linjen om de udeladte vises; (12) før/efter-tal for ugeforslag, priser og indkøbsliste er uændrede for 9 butikker (ingen knaptryk); (13) blokeret `localStorage` giver en besked, ingen fejl.
> Ikke-mål (tilføjelse): "Administrer/omarrangér favoritter", at favoritter foreslås på tværs af butikker, familiestemmer.

**Nyttigt:** delvist (knap-idéen og præciseringerne af antal, rækkefølge og tavs fejl var ikke i kravet; resten var enten allerede dækket eller overbygning).
