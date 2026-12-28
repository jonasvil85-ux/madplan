# Dagsrapport 2026-12-28
**Siden i dag:** sund. Vagtpost GRØN (07:10 UTC, begge domæner identiske med main 983c6c9), Browser-QA GRØN (2026-12-28), `kontrol.py` på main er BESTÅET (0 fejl, 18 advarsler).
## Ændret på siden (slået sammen)
- Opskriftssider: ren print-stil, så en opskrift er nem at læse, hvis den printes eller gemmes som PDF. Klasse H; kontrollanten slog sammen (merge e4906fd, gren ai/2026-12-27-opskrift-print) efter før/efter for 9 butikker (ens), regression py/js, 5 rød-hold-forsøg og revert-prøve. Skærmudseendet er byte-identisk med før i 108 skærmbilleder.
- Byggeren: biord-reglen fanger nu også baconsvøb, m/bacon og i bacon, så bacon ikke fejlkobles til andre varer (f7d7b06). Klasse H; kontrollanten: alle test bestået, før/efter for 9 butikker ens, 6 rød-hold-forsøg. Ændrer ingen filer, som siden bruger.
- Kilde: ai/rapporter/2026-12-28-kontrol.md.
## Afvist eller rullet tilbage
- Intet. (Opskrift-print var afvist i går på en procedurefejl; rapporten er rettet og den er nu sammenlagt.)
## Data
- Retter i alt 653 (retter.json): Netto 73, Meny 82, Bilka 84, Rema 55, Kvickly 80, Lidl 82, 365discount 78, Spar 73, Min Købmand 46. Uændret siden i går.
- Retter uden udfyldt billedfelt: 0 (om filerne findes, har jeg ikke tjekket; Browser-QA: 0 ødelagte billeder). Ingen nye aviser/retter fra tilbudsrutinen i de seneste 24 timer i git-loggen.
- Feedback fra brugerne: ingen nye beskeder (seneste i ai/FEEDBACK.md er 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig): BESTÅET (0 fejl, 18 adv.). Udgivet side: nået (Vagtpost 07:10; matcher main 983c6c9, siden er kun ai/-filer ændret). Browser-QA GRØN: ingen vandret scroll, 0 JS-fejl, 0 ødelagte billeder, 6 små tryk-flader på mobil (31 på computer), flowet ok.
- Advarsler af betydning: kun 2–9 vegetarretter pr. butik (mål 12; Rema og Min Købmand 2); 809 ubrugte billeder; fem retter over 450 kr holdt ude af "Vælg selv"; monotoni: 3 af 27 felter bliver dyrere (størst Lidl 2+0 +45,30 kr).
- Ikke tjekket: sidefodens og print-stilens browsertest (Playwright mangler her; kontrollanten kørte dem i GitHub), rigtig printer, rigtig telefon, udseende, trafik.
## I morgen
- Øverste åbne krav: [BACKEND][H] Ugeforslaget må ikke blive en kartoffeluge (Backend-udvikleren), derefter [DATA][A] to retter, der ligner frokost.
## Til prøve hos Jonas
- Opskrift-print: "Hvis du printer en opskrift eller gemmer den som PDF, er den så nem at læse og bruge i køkkenet?" Find den ved at åbne en opskrift og vælge print/gem som PDF. Er det intuitivt, og er noget forvirrende?
## Til Jonas
- Gentaget: `scripts/RUTINE.md` (ca. linje 112) nævner `FEJL:`, som nu er `FEJL butik=… regel=…`; kun du kan ændre den.
